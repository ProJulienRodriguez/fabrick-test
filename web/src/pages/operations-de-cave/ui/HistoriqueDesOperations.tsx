import { useEffect, useState } from 'react';
import { produitsGateway } from '../../../entities/produits';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway } from '../../../entities/sous-entrepositaires';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { produitsDouanesGateway } from '../../../entities/produits-douanes';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Table_OPERATIONS_LIGNES (« Historique des opérations »), lot L2 — Opérations de cave.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function HistoriqueDesOperations() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const produits = useGateway(produitsGateway);
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);
  const sousEntrepositaires = useGateway(sousEntrepositairesGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const produitsDouanes = useGateway(produitsDouanesGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/produits", () => produits.list()], ["/sites_distilleries", () => sitesDistilleries.list()], ["/sous_entrepositaires", () => sousEntrepositaires.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/produits_douanes", () => produitsDouanes.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function toutDevelopper() {
    setMessage("« Tout développer » : à réaliser.");
  }

  async function toutReplier() {
    setMessage("« Tout replier » : à réaliser.");
  }

  async function imprimerLHistorique() {
    // À reprendre : appel imprimer
    setMessage("« bouton « Imprimer (Ctrl+P) » › Imprimer l'historique » : à réaliser.");
  }

  async function imprimerLOperationSelectionnee() {
    // À reprendre : dialogue Info
    // À reprendre : appel Imprimer_Operation
    setMessage("« bouton « Imprimer (Ctrl+P) » › Imprimer l'opération sélectionnée » : à réaliser.");
  }

  async function modifier() {
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R1] si PAS HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, Table.IDOPERATIONS_ENTETES) OU PAS HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, Table.IDOPERATIONS_ENTETES) OU OPERATIONS_ENTETES.IDOPERATIONS_ENTETES <> Table.IDOPERATIONS_ENTETES → le message « [MaFenêtre..Nom] L'opération a été supprimé sur un autre poste. » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R2] si table.IDTYPE_OPERATION = nOperation_Inventaire → le message « [MoiMême..nom] Le type de mouvement Manquant/Inventaire ne peut pas être modifié. Veuillez passer par la saisie des manquants/inventaire. » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R3] si PAS (table.IDTYPE_OPERATION = nOperation_Inventaire) ET PAS (table.IDTYPE_OPERATION = nOperation_Apport) ET PAS (table.IDTYPE_OPERATION = nOperation_Achat) ET PAS (table.IDTYPE_OPERATION = nOperation_Relogement_Entree) ET PAS (table.IDTYPE_OPERATION = nOperation_Distillation) ET PAS (table.IDTYPE_OPERATION = nOperation_Repasse) ET PAS (table.IDTYPE_OPERATION = nOperation_Dilution_alcoolique) ET PAS (table.IDTYPE_OPERATION = nOperation_Embouteillage) ET PAS (table.IDTYPE_OPERATION = nOperation_Regularisation) ET PAS (table.IDTYPE_OPERATION = nOperation_Relogement_Sortie) ET PAS (table.IDTYPE_OPERATION = nOperation_Vente) → le message « Ce type de mouvement est inconnu. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : appel erreur
    // À reprendre : appel Erreur
    // À reprendre : appel MDIOuvre_OU_Active
    // À reprendre : appel MDIActive
    setMessage("« Modifier » : à réaliser.");
  }

  async function administrateur() {
    setMessage("« menu contextuel « MCTX modif » › Administrateur » : à réaliser.");
  }

  async function nouveauInser() {
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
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
    setMessage("« Nouveau (Inser) » : à réaliser.");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Gestion_Operations/Supprime_Operation/R1] si (bSilencieux _OU_ Gestion_Niveau_Securite.Demande_Autorisation(3, "Suppression d'une opération")) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, nIDOPERATIONS_ENTETES) ET Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) ET ((OPERATIONS_ENTETES.IDTYPE_OPERATION DANS (nOperation_Distillation, nOperation_Repasse)) = Faux _OU_ bSilencieux _OU_ ouinon(non, "Les opérations de distillation et de repasse modifient les compteurs alcooliques.", "Leur suppression entraine un decalage entre l'index du compteur et le volume d'alcool produit.", "Vous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.", "Confirmez-vous la suppression ?")) ET (bSilencieux _OU_ ouinon(non, "Confirmez-vous la suppression complète de l'opération N° " + OPERATIONS_ENTETES.NUM_OPERATION + " ?", "L'intégralité de l'opération sera supprimée.") = Oui) ET (bSilencieux _OU_ ouinon(non, "La suppression de l'opération N° " + OPERATIONS_ENTETES.NUM_OPERATION + " est irréversible et supprimera l'intégralité de l'opération.", "Confirmez-vous la suppression complète de l'opération N° " + OPERATIONS_ENTETES.NUM_OPERATION + " ?")) ET PAS (bRetour) → le message « Suppression d'opération [sErreur] » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // Règle d'origine : [Gestion_Stocks/Recalcule_Stocks/R3] si HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS) → le message « Suppression des lignes de stocks échouées, opération abandonnée [sErreur] » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression OPERATIONS_LIGNES (ligne ou valeurs à déterminer)
    // À reprendre : suppression OPERATIONS_ENTETES (ligne ou valeurs à déterminer)
    // À reprendre : suppression STOCKS_PRODUITS (ligne ou valeurs à déterminer)
    // À reprendre : création STOCKS_PRODUITS (ligne ou valeurs à déterminer)
    // À reprendre : suppression sNomFic (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : appel Supprime_Operation
    // À reprendre : appel RAD_AFFICHE
    // À reprendre : appel Supprimer
    setMessage("« Supprimer (Suppr) » : à réaliser.");
  }

  async function imprimerCtrlP() {
    // À reprendre : dialogue Info
    // À reprendre : appel Imprimer_Operation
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
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_OPERATIONS_LIGNES/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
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
    <section className="screen" data-ecran={"Table_OPERATIONS_LIGNES"}>
      <h1>{"Historique des opérations"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de OPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de MOUVEMENTS"}</span>
          <input data-testid={"IDOPERATIONS_ENTETES"} value={values["IDOPERATIONS_ENTETES"] ?? ''} onChange={(event) => change("IDOPERATIONS_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro"}</span>
          <input data-testid={"NUM_OPERATION"} value={values["NUM_OPERATION"] ?? ''} onChange={(event) => change("NUM_OPERATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE_MVT"} value={values["DATE_MVT"] ?? ''} onChange={(event) => change("DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE_OPERATION"} value={values["LIBELLE_OPERATION"] ?? ''} onChange={(event) => change("LIBELLE_OPERATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type mouvement"}</span>
          <input data-testid={"CODE_TYPE_MOUVEMENT"} value={values["CODE_TYPE_MOUVEMENT"] ?? ''} onChange={(event) => change("CODE_TYPE_MOUVEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site distillerie"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_SITE"} value={values["LIBELLE_SITE"] ?? ''} onChange={(event) => change("LIBELLE_SITE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sous entrepositaire"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_SOUS_ENTREPOSITAIRE"} value={values["LIBELLE_SOUS_ENTREPOSITAIRE"] ?? ''} onChange={(event) => change("LIBELLE_SOUS_ENTREPOSITAIRE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro de timbre"}</span>
          <input data-testid={"NUM_TIMBRE"} value={values["NUM_TIMBRE"] ?? ''} onChange={(event) => change("NUM_TIMBRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"NUM_DOC_ACCOMPAGNEMENT"} value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de laissez passer"}</span>
          <input data-testid={"NUM_LAISSEZ_PASSER"} value={values["NUM_LAISSEZ_PASSER"] ?? ''} onChange={(event) => change("NUM_LAISSEZ_PASSER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fournisseur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"RAISON_SOCIALE_FOURNISSEUR"} value={values["RAISON_SOCIALE_FOURNISSEUR"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_FOURNISSEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site distillerie externe"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_SITE_EXTERNE"} value={values["LIBELLE_SITE_EXTERNE"] ?? ''} onChange={(event) => change("LIBELLE_SITE_EXTERNE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sous entrepositaire externe"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE"} value={values["LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE"] ?? ''} onChange={(event) => change("LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type de sortie"}</span>
          <input data-testid={"CODE_TYPE_SORTIE"} value={values["CODE_TYPE_SORTIE"] ?? ''} onChange={(event) => change("CODE_TYPE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de régie"}</span>
          <input data-testid={"CODE_TYPE_REGIE"} value={values["CODE_TYPE_REGIE"] ?? ''} onChange={(event) => change("CODE_TYPE_REGIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit douane"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_PRODUIT_DOUANE"} value={values["LIBELLE_PRODUIT_DOUANE"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT_DOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Catégorie"}</span>
          <input data-testid={"CODE_CATEGORIE_PRODUIT"} value={values["CODE_CATEGORIE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_CATEGORIE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de droit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_TYPE_DROIT"} value={values["LIBELLE_TYPE_DROIT"] ?? ''} onChange={(event) => change("LIBELLE_TYPE_DROIT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Unité"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_UNITE_1"} value={values["LIBELLE_UNITE_1"] ?? ''} onChange={(event) => change("LIBELLE_UNITE_1", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Unité piquette"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_UNITE_2"} value={values["LIBELLE_UNITE_2"] ?? ''} onChange={(event) => change("LIBELLE_UNITE_2", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Famille"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"LIBELLE_FAMILLE"} value={values["LIBELLE_FAMILLE"] ?? ''} onChange={(event) => change("LIBELLE_FAMILLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Capacité bouteille (l)"}</span>
          <input data-testid={"CAPACITE_BOUTEILLE"} value={values["CAPACITE_BOUTEILLE"] ?? ''} onChange={(event) => change("CAPACITE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"PRODUIT_ENTREE"} checked={values["PRODUIT_ENTREE"] === 'true'} onChange={(event) => change("PRODUIT_ENTREE", String(event.target.checked))} />
          {"Produit en entrée"}
        </label>
        <label className="field">
          <span>{"Qté entrée"}</span>
          <input data-testid={"QTE_ENTREE"} value={values["QTE_ENTREE"] ?? ''} onChange={(event) => change("QTE_ENTREE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté piquette entrée"}</span>
          <input data-testid={"QTE_PIQUETTE_ENTREE"} value={values["QTE_PIQUETTE_ENTREE"] ?? ''} onChange={(event) => change("QTE_PIQUETTE_ENTREE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté sortie"}</span>
          <input data-testid={"QTE_SORTIE"} value={values["QTE_SORTIE"] ?? ''} onChange={(event) => change("QTE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté piquette sortie"}</span>
          <input data-testid={"QTE_PIQUETTE_SORTIE"} value={values["QTE_PIQUETTE_SORTIE"] ?? ''} onChange={(event) => change("QTE_PIQUETTE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Compteur alcoolique"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"NUM_COMPTEUR"} value={values["NUM_COMPTEUR"] ?? ''} onChange={(event) => change("NUM_COMPTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Index volume avant"}</span>
          <input data-testid={"INDEX_VOLUME_AVANT"} value={values["INDEX_VOLUME_AVANT"] ?? ''} onChange={(event) => change("INDEX_VOLUME_AVANT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Index volume après"}</span>
          <input data-testid={"INDEX_VOLUME_APRES"} value={values["INDEX_VOLUME_APRES"] ?? ''} onChange={(event) => change("INDEX_VOLUME_APRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Index alcool avant"}</span>
          <input data-testid={"INDEX_ALCOOL_AVANT"} value={values["INDEX_ALCOOL_AVANT"] ?? ''} onChange={(event) => change("INDEX_ALCOOL_AVANT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Index alcool après"}</span>
          <input data-testid={"INDEX_ALCOOL_APRES"} value={values["INDEX_ALCOOL_APRES"] ?? ''} onChange={(event) => change("INDEX_ALCOOL_APRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Client"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"RAISON_SOCIALE_CLIENT"} value={values["RAISON_SOCIALE_CLIENT"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_CLIENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Qté constatée"}</span>
          <input data-testid={"QTE_CONSTATEE"} value={values["QTE_CONSTATEE"] ?? ''} onChange={(event) => change("QTE_CONSTATEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté piquette constatée"}</span>
          <input data-testid={"QTE_PIQUETTE_CONSTATEE"} value={values["QTE_PIQUETTE_CONSTATEE"] ?? ''} onChange={(event) => change("QTE_PIQUETTE_CONSTATEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPE_OPERATION"}</span>
          <input data-testid={"IDTYPE_OPERATION"} value={values["IDTYPE_OPERATION"] ?? ''} onChange={(event) => change("IDTYPE_OPERATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Cuve"}</span>
          <input data-testid={"LIBELLE_CUVE"} value={values["LIBELLE_CUVE"] ?? ''} onChange={(event) => change("LIBELLE_CUVE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date début"}</span>
          <input data-testid={"DATE_DEBUT"} value={values["DATE_DEBUT"] ?? ''} onChange={(event) => change("DATE_DEBUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool puissance entrée"}</span>
          <input data-testid={"ALCOOL_PUISSANCE_ENTREE"} value={values["ALCOOL_PUISSANCE_ENTREE"] ?? ''} onChange={(event) => change("ALCOOL_PUISSANCE_ENTREE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool puissance sortie"}</span>
          <input data-testid={"ALCOOL_PUISSANCE_SORTIE"} value={values["ALCOOL_PUISSANCE_SORTIE"] ?? ''} onChange={(event) => change("ALCOOL_PUISSANCE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool puissance constaté"}</span>
          <input data-testid={"QTE_ALCOOL_CONSTATEE"} value={values["QTE_ALCOOL_CONSTATEE"] ?? ''} onChange={(event) => change("QTE_ALCOOL_CONSTATEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Destinataire"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"RAISON_SOCIALE_DESTINATAIRE"} value={values["RAISON_SOCIALE_DESTINATAIRE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_DESTINATAIRE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Du"}</span>
          <input data-testid={"Sai_Du"} value={values["Sai_Du"] ?? ''} onChange={(event) => change("Sai_Du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au"}</span>
          <input data-testid={"Sai_Au"} value={values["Sai_Au"] ?? ''} onChange={(event) => change("Sai_Au", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_periode"} value={values["Sel_periode"] ?? ''} onChange={(event) => change("Sel_periode", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Interr_masquerrupture"} checked={values["Interr_masquerrupture"] === 'true'} onChange={(event) => change("Interr_masquerrupture", String(event.target.checked))} />
          {"Ne pas afficher les ruptures par numéro d'opération"}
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
        <button type="button" data-testid={"Btn_Developper"} onClick={() => void toutDevelopper()}>
          {"Tout développer"}
        </button>
        <button type="button" data-testid={"Btn_Replier"} onClick={() => void toutReplier()}>
          {"Tout replier"}
        </button>
        <button type="button" data-testid={"Imprimer_l_historique"} onClick={() => void imprimerLHistorique()}>
          {"bouton « Imprimer (Ctrl+P) » › Imprimer l'historique"}
        </button>
        <button type="button" data-testid={"Imprimer_l_opération_sélectionnée"} onClick={() => void imprimerLOperationSelectionnee()}>
          {"bouton « Imprimer (Ctrl+P) » › Imprimer l'opération sélectionnée"}
        </button>
        <button type="button" data-testid={"Modifier_operation"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"MCTX_suppr"} onClick={() => void administrateur()}>
          {"menu contextuel « MCTX modif » › Administrateur"}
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
