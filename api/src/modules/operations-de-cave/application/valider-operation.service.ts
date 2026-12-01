import { Injectable } from '@nestjs/common';
import { liaisonVersBase } from '../../../core/conversions';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { NumerotationPort, ParametresPort } from '../../../core/socle/ports-du-socle';
import { verifierOperationNonModifiee } from '../domain/rules/concurrence-operation';
import type { OperationsEntetes } from '../domain/operations-entetes';
import type { OperationsLignes } from '../domain/operations-lignes';
import { controlerOperation, type Feu, type LigneSaisie, type OperationSaisie } from '../domain/rules/controle-operation';
import { aaaammDe } from '../domain/rules/date-operation';
import { CLEF_DATE_MANQUANT, CLEF_DEPOT_DRM, FAMILLE_OPTIONS, FAMILLE_PREFERENCES } from '../domain/rules/parametre-lu';
import { TYPE_OPERATION } from '../domain/rules/types-operation';
import { exigerConfirmationValidation, exigerFeuxPourValidation, formaterNumeroOperation } from '../domain/rules/validation-operation';
import { mouvementDeValidation } from '../domain/rules/mouvements-validation';
import { lireParametre } from './lecture-parametre';
import { MouvementsStockService } from './mouvements-stock.service';
import { CompteursAlcoolRepository } from './ports/compteurs-alcool.repository';
import { OperationsEntetesRepository } from './ports/operations-entetes.repository';
import { OperationsLignesRepository } from './ports/operations-lignes.repository';
import { SupprimerOperationService } from './supprimer-operation.service';

export type LigneDemandee = Partial<OperationsLignes> & LigneSaisie;

/** Corps de POST /api/operations_entetes/controler et /valider (CONTRAT.md). */
export interface DemandeOperation {
  /** En-tête saisi ; IDOPERATIONS_ENTETES renseigné : modification d'une opération existante. */
  entete: Partial<OperationsEntetes>;
  lignesEntrees: LigneDemandee[];
  lignesSorties: LigneDemandee[];
  CODE_SOUS_ENTREPOSITAIRE?: string;
  CODE_SOUS_ENTREPOSITAIRE_EXTERNE?: string;
  GENERATION_RELOGEMENT_ENTREE?: boolean;
  /** Oui à « Il y a des avertissements. Valider ? ». */
  confirmeAvertissements?: boolean;
  /** Oui à « Confirmez-vous la validation de l'opération ? ». */
  confirme?: boolean;
}

export interface OperationValidee {
  entete: OperationsEntetes;
  lignes: OperationsLignes[];
}

/** Compteur de COMPTEURS utilisé par Genere_Num_Operation (rubrique COMPTEUR_OPERATION). */
export const COMPTEUR_OPERATION = 'COMPTEUR_OPERATION';

const LIAISONS_ENTETE: ReadonlyArray<keyof OperationsEntetes & string> = [
  'IDSITES_DISTILLERIES', 'IDSOUS_ENTREPOSITAIRES', 'IDCOMPTEURS_ALCOOL', 'IDFOURNISSEURS', 'IDSITES_DISTILLERIES_EXTERNE',
  'IDSOUS_ENTREPOSITAIRES_EXTERNE', 'IDCLIENTS', 'IDTRANSPORTEURS',
];
const LIAISONS_LIGNE: ReadonlyArray<keyof OperationsLignes & string> = [
  'IDPRODUITS', 'IDPRODUITS_DOUANES', 'IDTYPES_DROITS', 'IDFAMILLES_PRODUITS_DOUANES', 'IDUNITES_STOCKAGES_1',
  'IDUNITES_STOCKAGES_2', 'IDFAMILLES_PRODUITS', 'IDCUVES',
];

function avecLiaisonsNulles<T extends object>(ligne: T, liaisons: readonly string[]): T {
  const copie = { ...ligne } as Record<string, unknown>;
  for (const p of liaisons) if (p in copie) copie[p] = liaisonVersBase(copie[p]);
  return copie as T;
}

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));

/**
 * Valider (BtnOK › RAD_VALIDE) des écrans Fen_Operation_* : Cl_Operation_Generique.Controle_Operation puis
 * Valide_Operation (docs/origine/procedures.md l. 745-806, 891-1208).
 *
 * Règles d'origine (traduites dans domain/rules) : [COM-R3] à [COM-R5], [COM-R48] à [COM-R106], et pour chaque
 * écran les trois règles de RAD_VALIDE (feux, confirmation, suppression préalable en modification) :
 * achat [OPE-R67] [OPE-R68] [OPE-R69], apport [OPE-R40] [OPE-R41] [OPE-R42], dilution [OPE-R48] [OPE-R49] [OPE-R50],
 * distillation [OPE-R62] [OPE-R63] [OPE-R64], embouteillage [OPE-R11] [OPE-R12] [OPE-R13], inventaire [OPE-R51] [OPE-R52],
 * régularisation [OPE-R2] [OPE-R3] [OPE-R4], relogement entrée [OPE-R44] [OPE-R45] [OPE-R46],
 * relogement sortie [OPE-R58] [OPE-R59] [OPE-R60], repasse [OPE-R33] [OPE-R34] [OPE-R35], vente [OPE-R7] [OPE-R8] [OPE-R9].
 *
 * À reprendre :
 * - mouvements de stock des lignes validées : la source (Valide_Operation_Ligne_En_Entree / _En_Sortie) est
 *   absente (DEC-11). Ils sont écrits selon l'hypothèse (c) du référent, l'inverse exact de Supprime_Operation
 *   (voir domain/rules/mouvements-validation.ts), à revoir par l'expert WinDev ;
 * - contrôles de ligne (Controle_Operation_Ligne_En_Entree / _En_Sortie) : sources absentes (DEC-11), non inventés ;
 * - Genere_Operation_Entree (relogement entrée généré depuis un relogement sortie) et Edite_Operation
 *   (impression automatique, Int_Impression) : non traduits dans ce lot ;
 * - inventaire en modification (reprise de saisie) : RAD_VALIDE de Opération de manquant/inventaire n'appelle pas
 *   Supprime_Operation ; Valide_Operation modifie l'en-tête (wl.hmodifie) et laisse les lignes à
 *   Valide_Operation_Ligne_En_Sortie, absente (DEC-11). La cible passe encore par la suppression silencieuse
 *   (avec Recalcule_Stocks, [COM-R108]) puis le réenregistrement : écart à l'origine, à revoir avec la source ;
 * - AAAAMM déduit de DATE_MVT (m_AAAAMM, affecté dans Cree_Operation dont le détail n'a pas été relu) : déduction.
 */
@Injectable()
export class ValiderOperationService {
  constructor(
    private readonly entetes: OperationsEntetesRepository,
    private readonly lignes: OperationsLignesRepository,
    private readonly compteurs: CompteursAlcoolRepository,
    private readonly parametres: ParametresPort,
    private readonly numerotation: NumerotationPort,
    private readonly suppression: SupprimerOperationService,
    private readonly stocks: MouvementsStockService,
    private readonly transaction: TransactionPort,
  ) {}

  /** Feux allumés par Controle_Operation (Btn_Detail, « Actualiser ») : lecture calculée, sans écriture. */
  async controler(demande: DemandeOperation): Promise<Feu[]> {
    const op = this.operationSaisie(demande);
    const drmDeposeeAAAAMM = await lireParametre(this.parametres, FAMILLE_OPTIONS, CLEF_DEPOT_DRM);
    const inventaire = Number(op.IDTYPE_OPERATION ?? 0) === TYPE_OPERATION.Inventaire;
    const dateManquant = inventaire ? await lireParametre(this.parametres, FAMILLE_PREFERENCES, CLEF_DATE_MANQUANT) : undefined;
    const site = texte(op.IDSITES_DISTILLERIES);
    const siteAUnCompteur = (await this.compteurs.findAll()).some((c) => texte(c.IDSITES_DISTILLERIES) === site);
    return controlerOperation(op, { drmDeposeeAAAAMM, dateManquant, siteAUnCompteur });
  }

  async valider(demande: DemandeOperation): Promise<OperationValidee> {
    exigerFeuxPourValidation(await this.controler(demande), demande.confirmeAvertissements === true);
    exigerConfirmationValidation(demande.confirme === true);

    const { IDOPERATIONS_ENTETES: idExistant, ...entete } = demande.entete;
    // QUAND EXCEPTION DANS HTransactionDébut() … HTransactionFin() (procedures.md l. 748-802) : tout ou rien, y compris
    // la numérotation (Genere_Num_Operation, jointe à cette transaction) et la suppression préalable en modification.
    return this.transaction.executer(async () => this.enregistrer(entete, await this.numeroOuReprise(idExistant), demande));
  }

  /**
   * Nouvelle opération : Genere_Num_Operation (port « numérotation » du socle).
   * Modification : [OPE-R69] [OPE-R42] [OPE-R50] [OPE-R64] [OPE-R13] [OPE-R4] [OPE-R46] [OPE-R60] [OPE-R35] [OPE-R9]
   * SI PAS (nIDOPERATIONS_ENTETES = 0) ET PAS Supprime_Operation(nIDOPERATIONS_ENTETES, Vrai) → reprise de saisie ;
   * le numéro de l'opération est conservé. Une opération lue qui n'existe plus (modifiée ou supprimée sur un autre
   * poste entre-temps) est refusée en conflit avec le message de ZErreurBlocage ([COM-R9] [COM-R10], DEC-26).
   */
  private async numeroOuReprise(idExistant: unknown): Promise<string> {
    if (idExistant === undefined || idExistant === null || Number(idExistant) < 1) {
      return formaterNumeroOperation(await this.numerotation.suivant(COMPTEUR_OPERATION));
    }
    const ancienne = await this.entetes.findOne(String(idExistant));
    verifierOperationNonModifiee(ancienne !== undefined);
    await this.suppression.supprimer(String(idExistant), {}, true);
    return texte(ancienne?.NUM_OPERATION);
  }

  /** Valide_Operation, partie écrite : compteur alcoolique, en-tête, lignes (sorties puis entrées) et stocks. */
  private async enregistrer(entete: Partial<OperationsEntetes>, numero: string, demande: DemandeOperation): Promise<OperationValidee> {
    const type = Number(entete.IDTYPE_OPERATION ?? 0);
    if ((type === TYPE_OPERATION.Distillation || type === TYPE_OPERATION.Repasse) && Number(entete.IDCOMPTEURS_ALCOOL ?? 0) > 0) {
      // Valide_Compteur_Alcoolique : l'index du compteur prend les index « après » de l'opération.
      await this.compteurs.update(String(entete.IDCOMPTEURS_ALCOOL), { INDEX_VOLUME: entete.INDEX_VOLUME_APRES, INDEX_ALCOOL: entete.INDEX_ALCOOL_APRES });
    }

    const enregistre = await this.entetes.create(
      avecLiaisonsNulles({ ...entete, NUM_OPERATION: numero, AAAAMM: aaaammDe(texte(entete.DATE_MVT)) }, LIAISONS_ENTETE),
    );
    const lignes: OperationsLignes[] = [];
    const ajouter = async (ligne: LigneDemandee, entree: boolean): Promise<void> => {
      const valeurs: Partial<OperationsLignes> & LigneSaisie = { ...ligne };
      delete valeurs.SAISIE_PAR_OPERATEUR;
      delete valeurs.IDOPERATIONS_LIGNES;
      const creee = await this.lignes.create(
        avecLiaisonsNulles({ ...valeurs, PRODUIT_ENTREE: entree, IDOPERATIONS_ENTETES: enregistre.IDOPERATIONS_ENTETES }, LIAISONS_LIGNE),
      );
      lignes.push(creee);
      await this.ventiler(type, creee, enregistre);
    };
    for (const ligne of demande.lignesSorties) await ajouter(ligne, false);
    for (const ligne of demande.lignesEntrees) await ajouter(ligne, true);
    return { entete: enregistre, lignes };
  }

  /**
   * Genere_Mouvement_Stock_En_Entree / _En_Sortie, selon l'hypothèse (c) du référent (mouvements-validation.ts).
   * Avant chaque ligne, Renvoi_Inventaire_Postérieur_Existe : s'il existe un inventaire postérieur, aucun mouvement.
   */
  private async ventiler(type: number, ligne: OperationsLignes, entete: OperationsEntetes): Promise<void> {
    const site = entete.IDSITES_DISTILLERIES;
    const sousEntrepositaire = entete.IDSOUS_ENTREPOSITAIRES;
    const posterieur = await this.stocks.inventairePosterieur(ligne.IDPRODUITS, site, sousEntrepositaire, entete.DATE_MVT);
    const mouvement = mouvementDeValidation(type, ligne, posterieur);
    if (mouvement === undefined) return;
    if ('inventaire' in mouvement) await this.stocks.constater(ligne.IDPRODUITS, site, sousEntrepositaire, mouvement);
    else await this.stocks.ajouter(ligne.IDPRODUITS, site, sousEntrepositaire, mouvement);
  }

  private operationSaisie(demande: DemandeOperation): OperationSaisie {
    return {
      ...(demande.entete as OperationSaisie),
      CODE_SOUS_ENTREPOSITAIRE: demande.CODE_SOUS_ENTREPOSITAIRE,
      CODE_SOUS_ENTREPOSITAIRE_EXTERNE: demande.CODE_SOUS_ENTREPOSITAIRE_EXTERNE,
      GENERATION_RELOGEMENT_ENTREE: demande.GENERATION_RELOGEMENT_ENTREE,
      lignesEntrees: demande.lignesEntrees,
      lignesSorties: demande.lignesSorties,
    };
  }
}
