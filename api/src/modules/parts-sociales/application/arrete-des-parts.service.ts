import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import { ecrireParametre } from '../../socle/public/ecriture-parametre';
import {
  dateArrete,
  mouvementsAValider,
  questionArrete,
  questionArreteAnterieur,
  valeurDateDernierArrete,
} from '../domain/rules/arrete-des-parts';
import { CLEF_DATE_DERNIER_ARRETE, FAMILLE_PARTS, lireParametre } from './lecture-parametre';
import { PartsHistoriqueMvtRepository } from './ports/parts-historique-mvt.repository';

/** Corps de POST /api/parts_historique_mvt/arreter (CONTRAT.md). */
export interface DemandeArrete {
  date: string;
  /** [COM-R237] Oui à « Confirmez-vous l'arrêté… ». */
  confirme: boolean;
  /** [COM-R238] Oui à « Le dernier arrété des parts… est postérieur… ». */
  confirmeAnterieur: boolean;
}

/** Réponse de l'arrêté : nombre de mouvements passés à validés. */
export interface ResultatArrete {
  mouvementsValides: number;
}

/**
 * Écran principal › « Utilitaires parts » › Arrêté des parts sociales (Gestion_Parts_Sociales.Arrete_Parts_Sociales,
 * code absent de l'espace ; traitement selon la mise en œuvre standard décidée par le référent, à relire par l'atelier
 * métier, le PO et le lead back).
 *
 * Règles d'origine :
 * - [COM-R237] Dialogue de confirmation de l'arrêté à la date choisie (réponse 2 → abandon).
 * - [COM-R3] [COM-R4] [COM-R5] [COM-R7] Parametre_Lit de la date du dernier arrêté (contrôles du cœur), lue dans
 *   Parts[Préférences] / DateDernierArrete comme la fiche mouvement (fiche_parts_historique_mvt.md l. 881).
 * - [COM-R238] Dernier arrêté postérieur ou égal à la date choisie : OuiNon(Non, …) ; l'arrêté reste possible après
 *   confirmation (DEC-41). Ordre [COM-R237] puis [COM-R238] : déduction (ordre des identifiants).
 * - Traitement, dans une transaction : MOUVEMENT_VALIDE à vrai pour tous les mouvements datés au plus tard du jour choisi
 *   (tous les apporteurs : l'écran de sélection [COM-R111] est inconnu) ; un arrêté antérieur ne dévalide rien.
 * - [COM-R127] à [COM-R136] Écriture de la date dans Parts[Préférences] / DateDernierArrete par le port « paramètres »,
 *   avec les contrôles d'écriture du socle (socle/public/ecriture-parametre.ts). Un refus annule toute la transaction.
 *   À reprendre (dans le socle, pas dans ce module) : [COM-R133], [COM-R137] et [COM-R138] ne sont pas appliqués par
 *   verifierEcritureParametre (calcul de NombreDecimale et conversion val() d'une date non décrits,
 *   socle/domain/rules/parametre-ecriture.ts) ; l'arrêté les recevra quand le socle les appliquera.
 */
@Injectable()
export class ArreteDesPartsService {
  constructor(
    private readonly repository: PartsHistoriqueMvtRepository,
    private readonly parametres: ParametresPort,
    private readonly transaction: TransactionPort,
  ) {}

  async arreter(demande: DemandeArrete): Promise<ResultatArrete> {
    const jour = dateArrete(demande.date);
    exigerConfirmation(demande.confirme, questionArrete(jour));
    const dernier = await lireParametre(this.parametres, FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE);
    const question = questionArreteAnterieur(dernier, jour);
    if (question !== undefined) exigerConfirmation(demande.confirmeAnterieur, question);

    return this.transaction.executer(async () => {
      const ids = mouvementsAValider(await this.repository.findAll(), jour);
      for (const id of ids) {
        if (!(await this.repository.update(id, { MOUVEMENT_VALIDE: true }))) {
          throw new BusinessError('not_found', `PARTS_HISTORIQUE_MVT ${id} introuvable`);
        }
      }
      await ecrireParametre(this.parametres, FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, valeurDateDernierArrete(jour));
      return { mouvementsValides: ids.length };
    });
  }
}
