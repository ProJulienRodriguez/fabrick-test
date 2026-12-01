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
    // - [COM-R41] TableauOccurrence(:ttabelements) > 0 → MonRejet:RejetFin renvoie Faux : rejetFin
    //   (passage-en-factures.ts), l'état des rejets devient la liste des rejets jointe au refus du passage en factures.
    // - [COM-R304] bBloqueOp ET PAS bLectureOK → Charge_Prefacture renvoie Faux : chargement-prefacture.ts, verrou nommé
    //   commun du cœur (VerrouPort) pris par FacturationService.passerEnFactures (Charge_Prefacture avec bBloqueOp = Vrai).
    // - [COM-R305] PAS bBloqueOp ET PAS HLitRecherchePremier(PREFACTURES_ENTETES, …) → Charge_Prefacture renvoie Faux :
    //   préfacture introuvable → 404 (FacturationService.generer).
    // - [COM-R127] à [COM-R138] contrôles de Parametre_Ecrit (mémorisation de la sélection d'édition) : traduits et testés
    //   par le socle (socle/public/ecriture-parametre.ts) ; la facturation n'écrit aucun paramètre.
    //
    // Non traduites ici, chacune précédée de sa raison (décision de l'équipe, option (a) : L8 ne construit pas
    // d'opération d'édition ; édition, sélection d'état, RGPD et courriel construits une seule fois derrière le port
    // « produire un document » de DEC-16, lot L20 ; aucune ne porte sur le calcul de la facturation) :
    // - À reprendre : mécanique des éditions (filtre HFiltre de la table de l'état), lot L20 — [COM-R190] … sReference …
    //   HFiltre(maSelection_etat:sTable, …) = "" → « [HErreur] »
    // - À reprendre : relève des éditions des apports (AP_LC_005, FA_IF_001, FA_IF_002, Apports_GP_Caves_nonRepartis),
    //   pas d'édition dans L8 — [COM-R191] (AP_LC_005, FA_IF_001, FA_IF_002) ET Apports_GP_Caves_nonRepartis(…) > 0 →
    //   Controle_edition_valide renvoie Faux
    // - À reprendre : aiguillage des références d'état, lot L20 — [COM-R192] PAS (bOk) → « Référence : [sReference] inconnue ! »
    // - À reprendre : remplissage de la fenêtre de sélection d'impression par famille d'états, lot L20 — [COM-R193]
    //   Remplir_Selection_Impression_* renvoie Faux pour une référence d'état d'une autre famille
    // - À reprendre : même raison — [COM-R194] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : même raison — [COM-R195] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : même raison — [COM-R197] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : même raison — [COM-R198] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : même raison — [COM-R199] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : même raison — [COM-R200] Remplir_Selection_Impression_* renvoie Faux (autre famille)
    // - À reprendre : fenêtre de sélection d'état Sélection, lot L20 — [COM-R111] PAS Ouvre(Sélection, …) →
    //   maSelection_etat:Selectionner renvoie Faux
    // - À reprendre : choix multiples de la fenêtre de sélection d'état, lot L20 — [COM-R207] PAS TableauCherche(
    //   :tChoixMultiple, …) > 0 → Get_ValeurChoixMultiple renvoie Faux
    // - À reprendre : filtre individuel de l'envoi par courriel des éditions, lot L20 — [COM-R214] nTotalListe > 0 ET
    //   SelectionRecue:bEtatFichier ET HFiltre(…) = "" → « [HErreur] »
    // - À reprendre : Composant_RGPD (protection d'une édition par mot de passe) absent des documents de l'espace, édition
    //   confiée au lot L20 — [COM-R201] Variables.bRGP_ACTIF ET Renvoi_Protection_Active(sValEdition) ET PAS
    //   Demande_Saisie_MDP_Utilisateur(…) → « Mot de passe RGPD incorrect »
    // - À reprendre : envoi des éditions par courriel (sortie 2), lot L20 — [COM-R208] adresse e-mail invalide ET
    //   nTypeSortie = 2 → « [sLibelle] E-Mail : [sValeurAVerifier] »
    // - À reprendre : hors périmètre, système de fichiers du poste sans objet quand le document est produit par
    //   l'application (DECISIONS.md, « Périmètre du lot L8 » ; DEC-15, DEC-16) — [COM-R209] dossier « Mailing »
    //   impossible à supprimer
    // - À reprendre : même raison — [COM-R210] création du dossier « Mailing » échouée
    // - À reprendre : même raison — [COM-R211] dossier « _SM » impossible à supprimer
    // - À reprendre : même raison — [COM-R212] création du dossier « _SM » échouée
    // - À reprendre : même raison — [COM-R213] création du fichier Detail_Mailing.txt échouée
    // - À reprendre : sans objet, pas de fenêtres MDI dans l'application web (DEC-30) — [COM-R8] sAlias = "" →
    //   MDIFenetre_En_Cours renvoie Faux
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
