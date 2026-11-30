import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { FacturesEntetes } from '../domain/factures-entetes';
import { FacturesEntetesRepository } from './ports/factures-entetes.repository';

/**
 * Cas d'usage de la ressource FACTURES_ENTETES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class FacturesEntetesService {
  constructor(private readonly repository: FacturesEntetesRepository) {}

  list(): Promise<FacturesEntetes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<FacturesEntetes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `FACTURES_ENTETES ${id} introuvable`);
    return row;
  }

  create(input: Partial<FacturesEntetes>): Promise<FacturesEntetes> {
    // Règles d'origine relevées sur les écrans : toutes portent sur « Edition facture » de la fiche préfacture. À
    // l'origine, une facture n'est créée que par Genere_Facture (aucun écran ne crée FACTURES_ENTETES directement) :
    // la cible les applique dans FacturationService (POST /factures_entetes/generer et /generer-lot, CONTRAT.md) ;
    // cette création CRUD reste celle du contrat (openapi.json, test e2e du lot).
    //
    // Traduites (domain/rules/, appelées par FacturationService avant l'enregistrement de la facture) :
    // - [COM-R294] Type de préfacture non renseigné ; [COM-R295] Campagne non renseignée ; [COM-R296] Date de préfacture
    //   non renseignée ; [COM-R297] Apporteur non renseigné ; [COM-R298] Aucune ligne de produit dans la préfacture ;
    //   [COM-R299] Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA ; [COM-R300] Montant
    //   TTC à 0 ; [COM-R301] Montant HT (…) différent du montant collecte (…) ; [COM-R302] La collecte a déjà générée une
    //   préfacture ; [COM-R303] La préfacture a déjà été facturée — Controle_Prefacture (controle-prefacture.ts).
    // - [FR-R6] SI PAS FeuxTricolores.Controle_Feux(Faux, Faux) → arrêt de l'édition de la facture (feux-facturation.ts).
    // - [COM-R3] [COM-R4] [COM-R5] Parametre_Lit("Comptabilité[Préférences]", "Prefixe_Fact") de Genere_Num_Facture :
    //   appliquées par le port « paramètres » du cœur (src/core/socle/parametre-lit.ts), appelé par la numérotation.
    // - [COM-R202] confirmation des totaux, [COM-R203] [COM-R204] rejets par préfacture, [COM-R205] « Présence
    //   d'anomalie(s)… Traitement annulé. », [COM-R206] « Aucune Préfacture ne correspond à la sélection » : passage en
    //   factures « CO-FA-02 » (passage-en-factures.ts).
    //
    // - [COM-R190] … sReference … HFiltre(maSelection_etat:sTable, …) = "" → « [HErreur] »
    // - [COM-R191] (AP_LC_005, FA_IF_001, FA_IF_002) ET Apports_GP_Caves_nonRepartis(…) > 0 → Controle_edition_valide renvoie Faux
    // - [COM-R192] PAS (bOk) → « Référence : [sReference] inconnue ! »
    // - [COM-R193] [COM-R194] [COM-R195] [COM-R197] [COM-R198] [COM-R199] [COM-R200] Remplir_Selection_Impression_* renvoie Faux
    //   pour une référence d'état d'une autre famille
    // - [COM-R111] PAS Ouvre(Sélection, …) → maSelection_etat:Selectionner renvoie Faux
    // - [COM-R207] PAS TableauCherche(:tChoixMultiple, …) > 0 → Get_ValeurChoixMultiple renvoie Faux
    // - [COM-R214] nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(…) = "" → « [HErreur] »
    // - [COM-R41] TableauOccurrence(:ttabelements) > 0 → MonRejet:RejetFin renvoie Faux
    //   À reprendre : mécanique des éditions de l'origine (fenêtre de sélection Sélection, états, filtres HFiltre sur
    //   la table de l'état, état des rejets Etat_REJETSIMPORTS) ; la production du document de la facture (PDF, DEC-16)
    //   n'a pas de port dans le cœur : à traiter avec le service d'édition, pas dans la création d'une facture.
    // - [COM-R201] Variables.bRGP_ACTIF ET Renvoi_Protection_Active(sValEdition) ET PAS Demande_Saisie_MDP_Utilisateur(…)
    //   → « Mot de passe RGPD incorrect »
    //   À reprendre : Composant_RGPD (protection d'une édition par mot de passe) absent des documents de l'espace.
    // - [COM-R208] adresse e-mail invalide ET nTypeSortie = 2 → « [sLibelle] E-Mail : [sValeurAVerifier] »
    //   À reprendre : envoi des éditions par courriel (sortie 2), lot des courriers (EMAILING_*), pas de la facturation.
    // - [COM-R209] [COM-R210] [COM-R211] [COM-R212] [COM-R213] répertoires et fichiers du poste
    //   À reprendre : hors périmètre décidé (DECISIONS.md, « Périmètre du lot L8 »), système de fichiers du poste.
    // - [COM-R127] à [COM-R138] contrôles de Parametre_Ecrit (mémorisation de la sélection d'édition)
    //   À reprendre : écritures de paramètres faites par la fenêtre de sélection d'état ; contrôles fournis par le socle
    //   (socle/public/ecriture-parametre.ts) pour le jour où l'édition sera branchée ; la facturation n'écrit aucun paramètre.
    // - [COM-R8] sAlias = "" → MDIFenetre_En_Cours renvoie Faux
    //   À reprendre : fenêtres MDI du poste, sans objet dans l'application web (DEC-30).
    // - [COM-R304] bBloqueOp ET PAS bLectureOK → Charge_Prefacture renvoie Faux
    // - [COM-R305] PAS bBloqueOp ET PAS HLitRecherchePremier(PREFACTURES_ENTETES, …) → Charge_Prefacture renvoie Faux
    //   Traduites pour la part « lecture » : préfacture introuvable → 404 (FacturationService). À reprendre : le blocage
    //   d'enregistrement (bBloqueOp, Bloque_Enregistrement) est remplacé par la transaction de Genere_Facture.
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<FacturesEntetes>): Promise<FacturesEntetes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `FACTURES_ENTETES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `FACTURES_ENTETES ${id} introuvable`);
  }
}
