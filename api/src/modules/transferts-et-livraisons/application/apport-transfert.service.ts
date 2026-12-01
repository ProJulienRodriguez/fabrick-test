import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { ApportTransfert } from '../domain/apport-transfert';
import { feuxDuTransfert, verifierTransfert, type ContexteProduit, type ElementFeu } from '../domain/rules/controle-transfert';
import { modificationImpacteApurementSv8, QUESTION_LIAISON_SV8 } from '../domain/rules/liaison-sv8';
import {
  CLEF_DEPOT_DRM,
  CLEF_TRANSFERT_RELOGEMENT_PROD,
  FAMILLE_OPTIONS,
  transfertAvecRelogementProd,
  verifierSuppressionTransfert,
} from '../domain/rules/suppression-transfert';
import { ApportTransfertRepository } from './ports/apport-transfert.repository';
import {
  ApurementSv8Port,
  ContexteTransfertPort,
  ProduitsDisponiblesPort,
  type CritereProduitsDisponibles,
  type ProduitDisponible,
} from './ports/contexte-transfert.port';

/**
 * Cas d'usage de la ressource APPORT_TRANSFERT (Liste des transferts d'apports, Fiche transfert d'apports). Les règles sont dans
 * domain/rules/ ; elles lèvent une BusinessError, traduite en statut HTTP par le filtre du socle.
 *
 * Règles d'origine :
 * - Fiche transfert d'apports.Actualiser_Feux / Controle_Fiche_Local : feux rouges bloquants à la création (`creer`) et à
 *   la modification (`modifier`) depuis la fiche (controle-transfert.ts, type-produit.ts), feux rouges débloquables
 *   levés par `deverrouille`, feux orange affichés seulement (`controler`). Disponible lu par ProduitsDisponiblesPort
 *   (REQ_ProduitsPoidsVolumeDispo, reconstituée d'après la décision du registre L1 : produits-disponibles.ts).
 *   Les écritures génériques `create` / `update` du contrat généré restent sans règle (DEC-26, comme le lot L2).
 * - Fiche transfert d'apports.Validation_Local l. 23 : confirmation avant de défaire la liaison à l'apurement SV8 (liaison-sv8.ts).
 * - [COM-R1] [COM-R2] BDD.Controle_Avant_Modifications (suppression d'un transfert) : suppression-transfert.ts.
 * - À reprendre : RADAffiche_Local l. 1128-1146 — en modification avec Transfert_Avec_Relogement_Prod(), le groupe
 *   GP_ADMIN passe en affichage seul (sans opération de sortie, ou mois de DRM clôturé : « Transfert N° …
 *   La modification du transfert d'apport n'est pas possible : mois de DRM clôturé ») ; les champs de GP_ADMIN ne sont
 *   pas décrits dans l'espace, donc on ne sait pas quelles modifications refuser.
 * - À reprendre : RADApres_Enregistrement (l. 1263-1318) — génération ou régénération des opérations de relogement
 *   (MonOperation:Valide_Operation, Supprime_Operation) et édition « AP-TR-001 » : écritures du lot propriétaire des
 *   opérations (DEC-32), sans surface publique dans l'espace ; impression par le port « produire un document » (DEC-16).
 */
@Injectable()
export class ApportTransfertService {
  constructor(
    private readonly repository: ApportTransfertRepository,
    private readonly contexte: ContexteTransfertPort,
    private readonly apurementSv8: ApurementSv8Port,
    private readonly parametres: ParametresPort,
    private readonly transaction: TransactionPort,
    private readonly produits: ProduitsDisponiblesPort,
  ) {}

  list(): Promise<ApportTransfert[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApportTransfert> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
    return row;
  }

  /**
   * Feux de la fiche pour une saisie (Actualiser_Feux) : ce que l'écran affiche, sans rien enregistrer.
   * `saisie.IDAPPORT_TRANSFERT` présent = transfert en modification (P_IDAPPORT_TRANSFERT de la requête).
   */
  async controler(saisie: Partial<ApportTransfert>): Promise<ElementFeu[]> {
    return feuxDuTransfert(saisie, await this.contexteProduit(saisie, this.idSaisi(saisie)));
  }

  /** Table des produits disponibles de la fiche (Actualiser_tableProduitsDispo) ; `undefined` : disponible inconnu. */
  produitsDisponibles(critere: CritereProduitsDisponibles): Promise<ProduitDisponible[] | undefined> {
    return this.produits.lister(critere);
  }

  private idSaisi(saisie: Partial<ApportTransfert>): number | undefined {
    const id = Number(saisie.IDAPPORT_TRANSFERT ?? 0);
    return Number.isFinite(id) && id > 0 ? id : undefined;
  }

  /**
   * RecupererProduit (type du produit) puis REQ_ProduitsPoidsVolumeDispo filtrée sur le produit (Actualiser_Feux
   * l. 836-845), seulement si un produit est choisi. Aucune ligne → null ; requête non traduite → undefined.
   */
  private async contexteProduit(saisie: Partial<ApportTransfert>, idTransfert: number | undefined): Promise<ContexteProduit> {
    const idProduit = Number(saisie.IDPRODUITS ?? 0);
    if (!Number.isFinite(idProduit) || idProduit <= 0) return {};
    const typeMLV = await this.contexte.typeMLVProduit(idProduit);
    const lignes = await this.produits.lister({
      idApportType: Number(saisie.IDAPPORT_TYPE ?? 0) || 0,
      idSiteOrigine: Number(saisie.IDSITES_DISTILLERIES_ORIGINE ?? 0) || 0,
      idTransfert,
      idProduit,
    });
    if (lignes === undefined) return { typeMLV };
    return { typeMLV, disponible: lignes[0] ?? null };
  }

  /** Écriture générique du contrat (openapi.json), sans règle de la fiche : la fiche passe par `creer` (DEC-26). */
  create(input: Partial<ApportTransfert>): Promise<ApportTransfert> {
    return this.repository.create(input);
  }

  /** Écriture générique du contrat (openapi.json), sans règle de la fiche : la fiche passe par `modifier` (DEC-26). */
  async update(id: string, input: Partial<ApportTransfert>): Promise<ApportTransfert> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
    return row;
  }

  /**
   * Création depuis la fiche (OK, Nouveau) : feux rouges bloquants avant l'enregistrement ; `deverrouille` lève les feux
   * rouges débloquables (« Déverrouiller les erreurs bloquantes »).
   */
  async creer(input: Partial<ApportTransfert>, deverrouille = false): Promise<ApportTransfert> {
    verifierTransfert(input, await this.contexteProduit(input, undefined), deverrouille);
    return this.repository.create(input);
  }

  /**
   * Modification depuis la fiche. Ordre d'origine : Validation_Local pose d'abord la question de la liaison à
   * l'apurement SV8 (`confirme`), puis gclFiche:Validation contrôle les feux (`deverrouille` pour les débloquables).
   */
  async modifier(id: string, input: Partial<ApportTransfert>, confirme: boolean, deverrouille = false): Promise<ApportTransfert> {
    const enregistre = await this.get(id);
    const idTransfert = Number(enregistre.IDAPPORT_TRANSFERT ?? id);
    const defaireLiaison = modificationImpacteApurementSv8(enregistre, input) && (await this.apurementSv8.liaisonsExistent(idTransfert));
    if (defaireLiaison) exigerConfirmation(confirme, QUESTION_LIAISON_SV8);
    const complet = { ...enregistre, ...input };
    verifierTransfert(complet, await this.contexteProduit(complet, idTransfert), deverrouille);
    return this.transaction.executer(async () => {
      if (defaireLiaison) await this.apurementSv8.supprimerLiaisons(idTransfert);
      const row = await this.repository.update(id, input);
      if (!row) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
      return row;
    });
  }

  async remove(id: string): Promise<void> {
    const enregistre = await this.get(id);
    const relogementProd = await transfertAvecRelogementProd(await this.contexte.moduleProductionActif(), () =>
      this.parametres.lire(FAMILLE_OPTIONS, CLEF_TRANSFERT_RELOGEMENT_PROD),
    );
    const idOperationSortie = Number(enregistre.IDOPERATIONS_ENTETES_SORTIE ?? 0) || 0;
    const aaaamm = relogementProd && idOperationSortie > 0 ? await this.contexte.aaaammOperation(idOperationSortie) : undefined;
    const drmDeposee = aaaamm === undefined ? undefined : await this.parametres.lire(FAMILLE_OPTIONS, CLEF_DEPOT_DRM);
    verifierSuppressionTransfert({
      idTransfert: enregistre.IDAPPORT_TRANSFERT ?? id,
      relogementProd,
      idOperationSortie,
      aaaammOperationSortie: aaaamm,
      drmDeposeeAAAAMM: drmDeposee,
    });
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORT_TRANSFERT ${id} introuvable`);
  }
}
