import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { VerrouPort } from '../../../core/persistence/verrou';
import { refuserVerrouillageApports } from '../domain/rules/blocage-apport';
import {
  exigerConfirmationRepartition,
  MESSAGE_GENERATION_NON_TRADUITE,
  verifierFeuxRepartition,
  type SaisieRepartition,
} from '../domain/rules/repartition-cave-groupement';

/** Corps de POST /api/apports/repartition-cave-groupement (CONTRAT.md). */
export interface DemandeRepartition extends SaisieRepartition {
  confirme?: boolean;
}

/**
 * Répartition Cave-groupement › Valider (Répartition Cave-groupement.RAD_VALIDE, docs/origine/fen_repartitioncavegroupement.md
 * l. 209-255).
 *
 * Règles d'origine traduites (domain/rules/repartition-cave-groupement.ts, blocage-apport.ts) :
 * - [APP-R46] feux rouges de controles_champs : type d'apport, aucun ticket valide, transporteur non affecté, aucun
 *   groupement sélectionné.
 * - [APP-R47] confirmation « Confirmez-Vous la génération des répartitions… ? ».
 * - [APP-R48] HBloqueFichier(APPORTS) en échec : OuiNon d'origine en conflit (verrou nommé « APPORTS » du cœur).
 *
 * À reprendre :
 * - [APP-R49] « Répartition Cave/Groupement↵Opération annulée » : la condition passe par Verifier_Groupe_Sans_FrAgri, qui lit
 *   REQ_ApportsDansEtatFRAgrimer (SQL absent de docs/origine).
 * - Génération des répartitions (l. 257 et suivantes : suppression des apports fictifs des anciennes répartitions, calcul par
 *   apporteur, arrondis, COMPTEUR_REPARTITIONS_APPORTS) : dépend des tables du lot L10 (APPORTEURS, TYPE_APPORTEUR,
 *   DECLARATION_RECOLTE), des constantes Gestion_Apporteurs.nIDTYPE_APPORTEUR_* (valeurs absentes) et des paramètres
 *   « Apports[Préférences] » RepartitionParTicket, RepartGrpApportsDirects, RepartGrpArrondiDixKilos. Refus 501.
 * - Feux « … inclue des apports ayant déjà généré des (tickets répartis et facturés | répartitions). Ces répartitions seront
 *   annulées » (débloquables) et « Présence de tickets sans alcool puissance » (orange) : sens de Controle_Feux(Vrai, Faux)
 *   pour un feu débloquable non décrit, requête sdAPPORTS_REPARTIS_DEJA_FACTURES absente.
 * - [COM-R3] [COM-R4] [COM-R5] [COM-R7] (lecture des paramètres) et [COM-R11] [COM-R12] [COM-R41] relèvent de la génération.
 */
@Injectable()
export class RepartitionCaveGroupementService {
  constructor(private readonly verrou: VerrouPort) {}

  async generer(demande: DemandeRepartition): Promise<never> {
    verifierFeuxRepartition(demande);
    exigerConfirmationRepartition(demande.confirme === true);
    if (!(await this.verrou.prendre('APPORTS'))) refuserVerrouillageApports();
    try {
      throw new BusinessError('not_implemented', MESSAGE_GENERATION_NON_TRADUITE);
    } finally {
      await this.verrou.liberer('APPORTS');
    }
  }
}
