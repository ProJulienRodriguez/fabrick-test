import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Table_APPORTS (« Liste des apports »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesApports() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function administrateur() {
    // Règle d'origine : [Table_APPORTS/Supprimer/R1] si OngletTable = 1 ET (bTicketFacture OU bTicketPreFacture) ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", bTicketFacture ? "facturés" SINON "pré facturés") = 2 → le message « La sélection effectuée contient des apports [bTicketFacture ? "facturés" SINON "pré facturés"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R2] si OngletTable = 1 ET bTicketDansOperation ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", sMessageOP) = 2 → le message « La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R3] si OngletTable = 1 ET bTicketDansRepartition ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", sMessageOP) = 2 → le message « La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R4] si OngletTable = 1 ET bTicketDanstransfert → le message « Apports La sélection effectuée contient des apports qui ont déjà fait l'objet d'une affectation aux transferts dans l'apurement SV8. Suppression impossible. » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R5] si OngletTable = 1 ET DateValide(dDatePremierSel) ET PAS Gestion_DRM.Controle_DepotDRM(sDatePremierSel, Vrai, sDateDernierDepot) ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin)" SINON "marquer les lignes sélectionnées comme annulées", " pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM " + DateVersChaîne(sDateDernierDepot + "01", "MMMM AAAA") + ")") = 2 → le message « La sélection effectuée contient des apports [" pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM " + DateVersChaîne(sDateDernierDepot + "01", "MMMM AAAA") + ")"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin)" SINON "marquer les lignes sélectionnées comme annulées"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R6] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R7] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS BDD.Controle_Avant_Modifications(sNomFic, sFiltre, 4 - bAdminSuppr) → le traitement est interrompu
    // Règle d'origine : [Table_APPORTS/Supprimer/R8] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET nIdcontrat > 0 ET PAS Bloque_Enregistrement(contrat..Nom, nIdcontrat, Faux, Faux) → le message « Le contrat associé à l'apport [table.NUM_APPORT[TableSelect(sTable, nCompteur)]] est bloqué par un autre poste. Le libérer pour supprimer cet apport. » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R1] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R2] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R3] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0 → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement) » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R4] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé) » est affiché
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : appel supprimer
    setMessage("« menu contextuel « MCTX suppr » › Administrateur » : à réaliser.");
  }

  async function administrateur2() {
    // À reprendre : appel Ouvre_Fiche
    setMessage("« menu contextuel « MCTX modif » › Administrateur » : à réaliser.");
  }

  async function zoneViticole() {
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel EstVide
    // À reprendre : appel Gestion_Niveau_Securite.Demande_Autorisation
    // À reprendre : appel Genere_Filtre
    // À reprendre : appel RAD_AFFICHE
    navigate("mise-a-jour-de-la-zone");
  }

  async function miseAJourRapide() {
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R1] si TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0 ET PAS (Ouvre(Fen_MAJ, sTable, tTabLocal, sSQLSelectionAUtiliser, sPrefiltreAUtiliser, sAlias_Source)) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R2] si PAS (TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Gestion_Niveau_Securite.Demande_Autorisation
    // À reprendre : appel Composant_MAJ_Rapide.Ouvre_Ecran_MAJ
    // À reprendre : appel WCP2_Ecran::Raffraichir_TableComposant
    navigate("mise-a-jour-rapide");
  }

  async function selectionRapide() {
    // À reprendre : appel Menu_Selection_Rapide
    navigate("selection-rapide-2");
  }

  async function autresFiltres() {
    // À reprendre : appel RAD_AFFICHE
    // À reprendre : appel monFiltre:bFiltreActif
    navigate("filtre-apports");
  }

  async function nouveauInser() {
    // Règle d'origine : [Table_APPORTS/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
    // Règle d'origine : [Table_APPORTS/Ouvre_Fiche/R2] si sModeOuverture = "Création" ET PAS Ouvre(FEN_CreationApports, monApportModele, bSaisieEmpreinte) → le traitement est interrompu
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R3] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0 → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement) » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R4] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("creation-apports");
  }

  async function modifierCtrlM() {
    // À reprendre : appel Ouvre_Fiche
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_APPORTS/Supprimer/R1] si OngletTable = 1 ET (bTicketFacture OU bTicketPreFacture) ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", bTicketFacture ? "facturés" SINON "pré facturés") = 2 → le message « La sélection effectuée contient des apports [bTicketFacture ? "facturés" SINON "pré facturés"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R2] si OngletTable = 1 ET bTicketDansOperation ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", sMessageOP) = 2 → le message « La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R3] si OngletTable = 1 ET bTicketDansRepartition ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?", sMessageOP) = 2 → le message « La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R4] si OngletTable = 1 ET bTicketDanstransfert → le message « Apports La sélection effectuée contient des apports qui ont déjà fait l'objet d'une affectation aux transferts dans l'apurement SV8. Suppression impossible. » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R5] si OngletTable = 1 ET DateValide(dDatePremierSel) ET PAS Gestion_DRM.Controle_DepotDRM(sDatePremierSel, Vrai, sDateDernierDepot) ET Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", bAdminSuppr ? "suppression des lignes sélectionnées (admin)" SINON "marquer les lignes sélectionnées comme annulées", " pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM " + DateVersChaîne(sDateDernierDepot + "01", "MMMM AAAA") + ")") = 2 → le message « La sélection effectuée contient des apports [" pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM " + DateVersChaîne(sDateDernierDepot + "01", "MMMM AAAA") + ")"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin)" SINON "marquer les lignes sélectionnées comme annulées"] » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R6] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORTS/Supprimer/R7] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS BDD.Controle_Avant_Modifications(sNomFic, sFiltre, 4 - bAdminSuppr) → le traitement est interrompu
    // Règle d'origine : [Table_APPORTS/Supprimer/R8] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET nIdcontrat > 0 ET PAS Bloque_Enregistrement(contrat..Nom, nIdcontrat, Faux, Faux) → le message « Le contrat associé à l'apport [table.NUM_APPORT[TableSelect(sTable, nCompteur)]] est bloqué par un autre poste. Le libérer pour supprimer cet apport. » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R1] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R2] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R3] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0 → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement) » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R4] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé) » est affiché
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer
    setMessage("« Supprimer (Suppr) » : à réaliser.");
  }

  async function imprimerCtrlP() {
    // À reprendre : appel Imprimer
    setMessage("« Imprimer (Ctrl+P) » : à réaliser.");
  }

  async function garderCtrlG() {
    // À reprendre : appel Garder
    setMessage("« Garder (Ctrl+G) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function consulter() {
    // À reprendre : appel Ouvre_Fiche
    setMessage("« Consulter » : à réaliser.");
  }

  async function toutVoir() {
    // À reprendre : appel ToutVoir
    setMessage("« Tout Voir » : à réaliser.");
  }

  async function selectionner() {
    // À reprendre : appel Genere_Filtre
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Table_APPORTS"}>
      <h1>{"Liste des apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de APPORTS"}</span>
          <input data-testid={"IDAPPORTS"} value={values["IDAPPORTS"] ?? ''} onChange={(event) => change("IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE"} value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° apport"}</span>
          <input data-testid={"NUM_APPORT"} value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"APPORTTYPE"} value={values["APPORTTYPE"] ?? ''} onChange={(event) => change("APPORTTYPE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone viti"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTYPEVIN"} value={values["IDTYPEVIN"] ?? ''} onChange={(event) => change("IDTYPEVIN", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type M L V A"}</span>
          <input data-testid={"TYPEMLV"} value={values["TYPEMLV"] ?? ''} onChange={(event) => change("TYPEMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur"}</span>
          <input data-testid={"ALCP"} value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids brut"}</span>
          <input data-testid={"POIDSBRUT"} value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input data-testid={"TARE"} value={values["TARE"] ?? ''} onChange={(event) => change("TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré Analysé"}</span>
          <input data-testid={"DEGREA"} value={values["DEGREA"] ?? ''} onChange={(event) => change("DEGREA", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"Transport adhérent"}
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"NUM_DOC_ACCOMPAGNEMENT"} value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Départ"}</span>
          <input data-testid={"NUEMPD"} value={values["NUEMPD"] ?? ''} onChange={(event) => change("NUEMPD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Arrivé"}</span>
          <input data-testid={"NUEMPA"} value={values["NUEMPA"] ?? ''} onChange={(event) => change("NUEMPA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net réservé AF"}</span>
          <input data-testid={"NETRAF"} value={values["NETRAF"] ?? ''} onChange={(event) => change("NETRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur réservé AF"}</span>
          <input data-testid={"ALCRAF"} value={values["ALCRAF"] ?? ''} onChange={(event) => change("ALCRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net livré AF"}</span>
          <input data-testid={"NETLAF"} value={values["NETLAF"] ?? ''} onChange={(event) => change("NETLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur livré AF"}</span>
          <input data-testid={"ALCLAF"} value={values["ALCLAF"] ?? ''} onChange={(event) => change("ALCLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facturé ou soldé (Numéro Facture)"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGANALYSE"} checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analyse O/N"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGAPPORTANNULE"} checked={values["FLAGAPPORTANNULE"] === 'true'} onChange={(event) => change("FLAGAPPORTANNULE", String(event.target.checked))} />
          {"Apport annulé"}
        </label>
        <label className="field">
          <span>{"N° apport annulé"}</span>
          <input data-testid={"NUM_APPORTANNULE"} value={values["NUM_APPORTANNULE"] ?? ''} onChange={(event) => change("NUM_APPORTANNULE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date annulation apport"}</span>
          <input data-testid={"DATEANNULATION"} value={values["DATEANNULATION"] ?? ''} onChange={(event) => change("DATEANNULATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Marcs"}</span>
          <input data-testid={"POIDSNETM"} value={values["POIDSNETM"] ?? ''} onChange={(event) => change("POIDSNETM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Autres Solides"}</span>
          <input data-testid={"POIDSNETS"} value={values["POIDSNETS"] ?? ''} onChange={(event) => change("POIDSNETS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Lies"}</span>
          <input data-testid={"VOLUMEL"} value={values["VOLUMEL"] ?? ''} onChange={(event) => change("VOLUMEL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vins"}</span>
          <input data-testid={"VOLUMEV"} value={values["VOLUMEV"] ?? ''} onChange={(event) => change("VOLUMEV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Autres Fluides"}</span>
          <input data-testid={"VOLUMEF"} value={values["VOLUMEF"] ?? ''} onChange={(event) => change("VOLUMEF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Marcs"}</span>
          <input data-testid={"ALCPM"} value={values["ALCPM"] ?? ''} onChange={(event) => change("ALCPM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Lies"}</span>
          <input data-testid={"ALCPL"} value={values["ALCPL"] ?? ''} onChange={(event) => change("ALCPL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Vins"}</span>
          <input data-testid={"ALCPV"} value={values["ALCPV"] ?? ''} onChange={(event) => change("ALCPV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Fluides"}</span>
          <input data-testid={"ALCPF"} value={values["ALCPF"] ?? ''} onChange={(event) => change("ALCPF", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAG_FICTIF"} checked={values["FLAG_FICTIF"] === 'true'} onChange={(event) => change("FLAG_FICTIF", String(event.target.checked))} />
          {"Apport fictif"}
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input data-testid={"IDAPPORT_TYPE"} value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSOUS_ENTREPOSITAIRES"}</span>
          <input data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS"}</span>
          <input data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Solides"}</span>
          <input data-testid={"ALCPS"} value={values["ALCPS"] ?? ''} onChange={(event) => change("ALCPS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCOURTIERS"} value={values["IDCOURTIERS"] ?? ''} onChange={(event) => change("IDCOURTIERS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"TRANSPORTEUR"} value={values["TRANSPORTEUR"] ?? ''} onChange={(event) => change("TRANSPORTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° répartition"}</span>
          <input data-testid={"ID_REPARTION"} value={values["ID_REPARTION"] ?? ''} onChange={(event) => change("ID_REPARTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de paiement"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_PAIEMENT"} value={values["IDPRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("IDPRODUITS_PAIEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGFACTURETRANSPORTEUR"} checked={values["FLAGFACTURETRANSPORTEUR"] === 'true'} onChange={(event) => change("FLAGFACTURETRANSPORTEUR", String(event.target.checked))} />
          {"Fac. Transporteur reçue"}
        </label>
        <label className="field">
          <span>{"N° fac. transporteur"}</span>
          <input data-testid={"NUMFACTURETRANSPORTEUR"} value={values["NUMFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("NUMFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date Fac. transporteur"}</span>
          <input data-testid={"DATEFACTURETRANSPORTEUR"} value={values["DATEFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("DATEFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Obtenu"}</span>
          <input data-testid={"ALCOOLOBTENU"} value={values["ALCOOLOBTENU"] ?? ''} onChange={(event) => change("ALCOOLOBTENU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lieu de l'acquit"}</span>
          <input data-testid={"BureauAccompagnement"} value={values["BureauAccompagnement"] ?? ''} onChange={(event) => change("BureauAccompagnement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"Observation"} value={values["Observation"] ?? ''} onChange={(event) => change("Observation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° CVI (EVV)"}</span>
          <input data-testid={"NoCVI_EVV"} value={values["NoCVI_EVV"] ?? ''} onChange={(event) => change("NoCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Distillerie apporteuse"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDDISTILLERIE_APPORTEUSE"} value={values["IDDISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("IDDISTILLERIE_APPORTEUSE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGCONTRATTERMINE"} checked={values["FLAGCONTRATTERMINE"] === 'true'} onChange={(event) => change("FLAGCONTRATTERMINE", String(event.target.checked))} />
          {"Contrat terminé"}
        </label>
        <label className="field">
          <span>{"Tranche"}</span>
          <input data-testid={"TRANCHE"} value={values["TRANCHE"] ?? ''} onChange={(event) => change("TRANCHE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Fictif"} value={values["Sel_Fictif"] ?? ''} onChange={(event) => change("Sel_Fictif", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Annule"} value={values["Sel_Annule"] ?? ''} onChange={(event) => change("Sel_Annule", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      {Object.entries(lists)
        .filter(([, rows]) => rows.length > 0)
        .map(([path, rows]) => (
          <table key={path} className="table">
            <caption>{path}</caption>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {Object.keys(rows[0]).map((key) => (
                    <td key={key}>{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      <div className="actions">
        <button type="button" data-testid={"OPT_AdminSuppr"} onClick={() => void administrateur()}>
          {"menu contextuel « MCTX suppr » › Administrateur"}
        </button>
        <button type="button" data-testid={"Administrateur"} onClick={() => void administrateur2()}>
          {"menu contextuel « MCTX modif » › Administrateur"}
        </button>
        <button type="button" data-testid={"Zone_viticole"} onClick={() => void zoneViticole()}>
          {"bouton « Mise à jour rapide » › Zone viticole"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Rapide"} onClick={() => void miseAJourRapide()}>
          {"Mise à jour rapide"}
        </button>
        <button type="button" data-testid={"Btn_Selection_Rapide"} onClick={() => void selectionRapide()}>
          {"Sélection rapide"}
        </button>
        <button type="button" data-testid={"BTN_filtrer"} onClick={() => void autresFiltres()}>
          {"Autres filtres"}
        </button>
        <button type="button" data-testid={"Nouveau"} onClick={() => void nouveauInser()}>
          {"Nouveau (Inser)"}
        </button>
        <button type="button" data-testid={"Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
        <button type="button" data-testid={"Supprimer"} onClick={() => void supprimerSuppr()}>
          {"Supprimer (Suppr)"}
        </button>
        <button type="button" data-testid={"Imprimer"} onClick={() => void imprimerCtrlP()}>
          {"Imprimer (Ctrl+P)"}
        </button>
        <button type="button" data-testid={"BtnGarder"} onClick={() => void garderCtrlG()}>
          {"Garder (Ctrl+G)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Consulte"} onClick={() => void consulter()}>
          {"Consulter"}
        </button>
        <button type="button" data-testid={"BtnToutVoir"} onClick={() => void toutVoir()}>
          {"Tout Voir"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void selectionner()}>
          {"Sélectionner"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
