import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { AutorisationPort } from '../../../core/securite/autorisation';
import { JournalPort, ParametresPort } from '../../../core/socle/ports-du-socle';
import { ClockPort } from '../../../core/time/clock';
import type { Apports } from '../domain/apports';
import { NIVEAU_PROTEGE } from '../domain/rules/autorisation';
import { CLEF_DEPOT_DRM, FAMILLE_OPTIONS } from '../domain/rules/drm';
import {
  annulation,
  controleAvantModifications,
  etapesAvertissement,
  etatDeSelection,
  exigerEtape,
  MESSAGE_ENREGISTREMENT_BLOQUE,
  MESSAGE_ENREGISTREMENT_SUPPRIME,
  messageContratBloque,
  messageEchecEcriture,
  questionFinale,
  refuserApportsEnTransfert,
  verifierSelectionNonVide,
  type ConfirmationsSuppressionApports,
  type EtapeSuppression,
} from '../domain/rules/suppression-apports';
import { dateDuJour, demanderAutorisation } from './demande-autorisation';
import { ApportsRepository } from './ports/apports.repository';
import { LiensApportsPort } from './ports/liens-apports.port';
import { VerrouEnregistrementPort } from './ports/verrou-enregistrement.port';

/** Corps de POST /api/apports/supprimer (CONTRAT.md). */
export interface DemandeSuppressionApports extends ConfirmationsSuppressionApports {
  ids: ReadonlyArray<number | string>;
  /** bAdminSuppr : Vrai depuis le menu « Administrateur » (suppression), Faux depuis « Supprimer » (annulation). */
  admin: boolean;
  motDePasse?: string;
}

/** Compte rendu d'un traitement de lignes : lignes écrites, messages « info » de l'origine dans l'ordre. */
export interface CompteRenduTraitement {
  traites: number;
  messages: string[];
}

/** Libellé de l'action au journal (DEC-39) : texte de la cible, l'origine ne journalise pas cette suppression. */
export const ACTION_JOURNAL_SUPPRESSION = "Suppression d'un apport préfacturé ou facturé";

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));
const positif = (v: unknown): boolean => Number(v ?? 0) > 0;

/**
 * Liste des apports › Supprimer (annulation) et menu contextuel › Administrateur (suppression) : procédure locale
 * Supprimer() de Liste des apports (docs/origine/table_apports.md l. 515-780).
 *
 * Règles d'origine traduites (domain/rules/suppression-apports.ts) :
 * - [APP-R34] sélection vide : « Aucune ligne sélectionnée dans la liste en cours » (contrôlé d'abord : sans sélection,
 *   aucun des dialogues qui le précèdent à l'origine ne peut s'ouvrir).
 * - [APP-R29] [APP-R30] [APP-R31] dialogues (facturés / préfacturés, régie, répartition), chacun suivi de
 *   [COM-R6] Demande_Autorisation(3) ; [APP-R32] apports affectés aux transferts : suppression impossible ;
 *   [APP-R33] DRM déposée : dialogue puis [COM-R6]. Le dernier dépôt est lu par le port « paramètres » du cœur
 *   ([COM-R3] [COM-R4] [COM-R5] [COM-R7] appliqués par Parametre_Lit du socle).
 * - Confirmation finale (« Confirmez vous la suppression… (admin) ? » / « Marquer… comme annulées ? »).
 * - [APP-R35] Controle_Avant_Modifications(APPORTS, …) : aucun contrôle ne vise APPORTS ([COM-R37], [COM-R38], [COM-R1],
 *   [COM-R2] visent PARTS_HISTORIQUE_MVT et APPORT_TRANSFERT, sans objet ici) : jamais bloquant.
 * - [APP-R36] contrat de l'apport bloqué par un autre poste : message d'origine, arrêt (RepriseSaisie) ; les lignes déjà
 *   traitées le restent, comme à l'origine (pas de transaction). Bloque_Enregistrement(contrat) passe par
 *   VerrouEnregistrementPort (convention commune demandée au lead back).
 * - [COM-R9] [COM-R10] Bloque_Enregistrement(APPORTS) en échec : message d'origine (bAfficheMessage par défaut), ligne
 *   sautée (VerrouEnregistrementPort) ; apport disparu depuis la sélection : message [COM-R10] (déduction).
 * - Échec d'écriture : Info « La suppression a échoué. » / « L'annulation de la ligne a échoué. » et le motif, puis SORTIR.
 * - DEC-39 : la suppression (admin) d'un apport préfacturé ou facturé est inscrite au journal de bord.
 */
@Injectable()
export class SupprimerApportsService {
  constructor(
    private readonly repository: ApportsRepository,
    private readonly liens: LiensApportsPort,
    private readonly parametres: ParametresPort,
    private readonly autorisation: AutorisationPort,
    private readonly verrou: VerrouEnregistrementPort,
    private readonly journal: JournalPort,
    private readonly clock: ClockPort,
  ) {}

  async supprimer(demande: DemandeSuppressionApports): Promise<CompteRenduTraitement> {
    const ids = demande.ids.map(texte);
    verifierSelectionNonVide(ids);
    const apports = await this.lireSelection(ids);
    const etat = etatDeSelection(
      [...apports.values()],
      await this.liens.prefacturesFacturees(this.prefactures([...apports.values()])),
      await this.liens.apportsEnTransfert([...apports.keys()]),
    );
    const depot = etat.datePremierSel === undefined ? undefined : await this.parametres.lire(FAMILLE_OPTIONS, CLEF_DEPOT_DRM);
    const etapes = etapesAvertissement(etat, demande.admin, depot, demande);
    for (const etape of etapes.avant) await this.confirmerPuisAutoriser(etape, demande.motDePasse);
    if (etapes.transfertInterdit) refuserApportsEnTransfert();
    for (const etape of etapes.apres) await this.confirmerPuisAutoriser(etape, demande.motDePasse);
    exigerConfirmation(demande.confirme === true, questionFinale(demande.admin));
    if (!controleAvantModifications('APPORTS')) return { traites: 0, messages: [] };
    return this.traiter(ids, demande.admin);
  }

  private async lireSelection(ids: readonly string[]): Promise<Map<string, Apports>> {
    const apports = new Map<string, Apports>();
    for (const id of ids) {
      const apport = await this.repository.findOne(id);
      if (apport) apports.set(id, apport);
    }
    return apports;
  }

  private prefactures(apports: readonly Apports[]): string[] {
    return apports.flatMap((a) => [a.IDPREFACTURES_ENTETES, a.IDPREFACTURES_ENTETES_GROUPEMENT]).filter(positif).map(texte);
  }

  private async confirmerPuisAutoriser(etape: EtapeSuppression, motDePasse: string | undefined): Promise<void> {
    exigerEtape(etape);
    await demanderAutorisation(this.autorisation, motDePasse, NIVEAU_PROTEGE);
  }

  /** Boucle POUR nCompteur = 1 A nNombreSelection (l. 717-757). */
  private async traiter(ids: readonly string[], admin: boolean): Promise<CompteRenduTraitement> {
    const compteRendu: CompteRenduTraitement = { traites: 0, messages: [] };
    for (const id of ids) {
      const apport = await this.repository.findOne(id);
      await this.verifierContratLibre(apport);
      if (!apport) {
        compteRendu.messages.push(MESSAGE_ENREGISTREMENT_SUPPRIME);
        continue;
      }
      if (!(await this.verrou.bloquer('APPORTS', id))) {
        compteRendu.messages.push(MESSAGE_ENREGISTREMENT_BLOQUE);
        continue;
      }
      try {
        await this.ecrire(id, apport, admin);
        compteRendu.traites += 1;
      } catch (erreur) {
        if (!(erreur instanceof BusinessError)) throw erreur;
        compteRendu.messages.push(messageEchecEcriture(admin, erreur.message));
        break;
      } finally {
        await this.verrou.debloquer('APPORTS', id);
      }
    }
    return compteRendu;
  }

  /** [APP-R36] Bloque_Enregistrement(contrat..Nom, nIdcontrat, Faux, Faux) puis DeBloque_Enregistrement. */
  private async verifierContratLibre(apport: Apports | undefined): Promise<void> {
    if (!apport || !positif(apport.IDCONTRAT)) return;
    const idContrat = texte(apport.IDCONTRAT);
    if (!(await this.verrou.bloquer('CONTRAT', idContrat))) throw new BusinessError('conflict', messageContratBloque(texte(apport.NUM_APPORT)));
    await this.verrou.debloquer('CONTRAT', idContrat);
  }

  private async ecrire(id: string, apport: Apports, admin: boolean): Promise<void> {
    if (admin) {
      if (!(await this.repository.remove(id))) throw new BusinessError('conflict', MESSAGE_ENREGISTREMENT_SUPPRIME);
      if (positif(apport.IDPREFACTURES_ENTETES) || positif(apport.IDPREFACTURES_ENTETES_GROUPEMENT)) {
        await this.journal.inscrire({ action: ACTION_JOURNAL_SUPPRESSION, divers1: texte(apport.NUM_APPORT), divers2: id });
      }
      return;
    }
    const changement = annulation(apport, dateDuJour(this.clock.now())) ?? {};
    if (!(await this.repository.update(id, changement))) throw new BusinessError('conflict', MESSAGE_ENREGISTREMENT_SUPPRIME);
  }
}
