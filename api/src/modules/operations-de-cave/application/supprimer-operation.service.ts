import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { AutorisationPort } from '../../../core/securite/autorisation';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { OperationsEntetes } from '../domain/operations-entetes';
import type { OperationsLignes } from '../domain/operations-lignes';
import { erreurDeSuppression, verifierOperationNonModifiee } from '../domain/rules/concurrence-operation';
import { CLEF_DEPOT_DRM, FAMILLE_OPTIONS } from '../domain/rules/parametre-lu';
import {
  exigerConfirmationsSuppression,
  exigerMotDePasse,
  mouvementDeSuppression,
  NIVEAU_SUPPRESSION,
  verifierDrmPourSuppression,
  verifierNiveauAccorde,
  type ConfirmationsSuppression,
} from '../domain/rules/suppression-operation';
import { lireParametre } from './lecture-parametre';
import { MouvementsStockService } from './mouvements-stock.service';
import { OperationsEntetesRepository } from './ports/operations-entetes.repository';
import { OperationsLignesRepository } from './ports/operations-lignes.repository';
import { StockAuPort } from './ports/stock-au.port';

/** Corps de POST /api/operations_entetes/:id/supprimer (CONTRAT.md). */
export interface DemandeSuppression extends ConfirmationsSuppression {
  motDePasse?: string;
}

type MouvementLigne = { ligne: OperationsLignes; mouvement: ReturnType<typeof mouvementDeSuppression> };

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));

/**
 * Gestion_Operations.Supprime_Operation (docs/origine/procedures-3.md l. 727-907).
 *
 * Règles d'origine :
 * - [COM-R6] Demande_Autorisation(3, "Suppression d'une opération"), hors mode silencieux.
 * - [COM-R107] Contrôles dans l'ordre : opération trouvée, DRM du mois non déposée, confirmations (compteurs,
 *   suppression, irréversible). Ensuite, les lignes sont supprimées avec la ventilation inverse des stocks,
 *   puis l'en-tête. Un échec d'écriture annule tout : « Suppression d'opération↵[sErreur] » (l. 876-888).
 * - [COM-R9] [COM-R10] / ZErreurBlocage (l. 755-757) : une ligne ou un en-tête qui n'existe plus au moment de le
 *   supprimer (supprimé ou modifié sur un autre poste) refuse la suppression en conflit (409), tout est annulé.
 * - [COM-R108] Suppression d'un inventaire : Recalcule_Stocks(DateHeureSys(), Vrai) après la suppression (l. 875).
 *   Traduit dans MouvementsStockService.recalculer, avec la lecture de Req_Stock_AU par StockAuPort (lecture déduite,
 *   hypothèse du référent : SQL des trois requêtes absent de docs/origine). Les erreurs de lecture sont ignorées en
 *   silence, comme à l'origine. Écarts assumés : le recalcul est joué dans la même transaction que la suppression
 *   (l'origine le joue après HTransactionFin) ; HBloqueFichier(STOCKS_PRODUITS) n'est pas reproduit (la transaction
 *   de la base protège les lignes supprimées).
 * - À reprendre : Lance_Edition_Operation (impression de l'opération avant suppression). Le port « produire un
 *   document » (DEC-16) n'est pas fourni.
 * - Transaction (HTransactionDébut/Fin/Annule) : TransactionPort du cœur ; jointe à celle de la validation quand
 *   la suppression est silencieuse (modification).
 */
@Injectable()
export class SupprimerOperationService {
  constructor(
    private readonly entetes: OperationsEntetesRepository,
    private readonly lignes: OperationsLignesRepository,
    private readonly parametres: ParametresPort,
    private readonly autorisation: AutorisationPort,
    private readonly stocks: MouvementsStockService,
    private readonly transaction: TransactionPort,
    private readonly stockAu: StockAuPort,
  ) {}

  async supprimer(id: string, demande: DemandeSuppression, silencieux: boolean): Promise<void> {
    if (!silencieux) {
      exigerMotDePasse(demande.motDePasse);
      verifierNiveauAccorde(await this.autorisation.niveauAccorde(demande.motDePasse), NIVEAU_SUPPRESSION);
    }
    // QUAND EXCEPTION DANS HTransactionDébut() … HTransactionFin() (l. 752-889) : tout ou rien.
    await this.transaction.executer(async () => {
      const entete = await this.entetes.findOne(id);
      if (!entete) throw new BusinessError('not_found', `OPERATIONS_ENTETES ${id} introuvable`);
      const num = texte(entete.NUM_OPERATION);
      verifierDrmPourSuppression(await lireParametre(this.parametres, FAMILLE_OPTIONS, CLEF_DEPOT_DRM), texte(entete.AAAAMM), num);
      exigerConfirmationsSuppression(Number(entete.IDTYPE_OPERATION ?? 0), num, demande, silencieux);

      const mouvements = await this.mouvements(id, entete);
      try {
        await this.ecrire(id, entete, mouvements);
      } catch (erreur) {
        throw erreurDeSuppression(erreur);
      }
      if (mouvements.some((m) => m.mouvement === 'recalcul')) await this.recalculerStocks();
    });
  }

  /**
   * [COM-R108] si bRecalcul_Stock alors Recalcule_Stocks(DateHeureSys(), Vrai) (procedures-3.md l. 875).
   * Fidèle à l'origine : dDateHeure n'est affecté que si sDateHeureRecalcul est vide (procedures-4.md l. 1266-1271),
   * les requêtes reçoivent donc une date-heure vide, lue comme « aucune borne haute » (déduction).
   * QUAND EXCEPTION … FAIRE (vide) : une erreur de lecture des requêtes est ignorée sans message, la suppression est
   * gardée et les stocks ne sont pas recalculés. Seul l'échec de HSupprimeTout refuse ([COM-R108]).
   */
  private async recalculerStocks(): Promise<void> {
    let stockAu: Awaited<ReturnType<StockAuPort['lire']>>;
    try {
      stockAu = await this.stockAu.lire(undefined);
    } catch {
      return;
    }
    await this.stocks.recalculer(stockAu);
  }

  /** Renvoi_Inventaire_Postérieur_Existe puis ventilation de chaque ligne de l'opération (l. 759-862). */
  private async mouvements(id: string, entete: OperationsEntetes): Promise<MouvementLigne[]> {
    const lignesOperation = (await this.lignes.findAll()).filter((l) => texte(l.IDOPERATIONS_ENTETES) === id);
    const mouvements: MouvementLigne[] = [];
    for (const ligne of lignesOperation) {
      const posterieur = await this.stocks.inventairePosterieur(ligne.IDPRODUITS, entete.IDSITES_DISTILLERIES, entete.IDSOUS_ENTREPOSITAIRES, entete.DATE_MVT);
      mouvements.push({ ligne, mouvement: mouvementDeSuppression(Number(entete.IDTYPE_OPERATION ?? 0), ligne, posterieur) });
    }
    return mouvements;
  }

  /** Genere_Mouvement_Stock puis HSupprime de chaque ligne, puis HSupprime de l'en-tête (l. 763-871). */
  private async ecrire(id: string, entete: OperationsEntetes, mouvements: readonly MouvementLigne[]): Promise<void> {
    for (const { ligne, mouvement } of mouvements) {
      if (mouvement !== undefined && mouvement !== 'recalcul') {
        await this.stocks.ajouter(ligne.IDPRODUITS, entete.IDSITES_DISTILLERIES, entete.IDSOUS_ENTREPOSITAIRES, mouvement);
      }
      verifierOperationNonModifiee(await this.lignes.remove(texte(ligne.IDOPERATIONS_LIGNES)));
    }
    verifierOperationNonModifiee(await this.entetes.remove(id));
  }
}
