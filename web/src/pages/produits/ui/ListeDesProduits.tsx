import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Table_PRODUITS (« Liste des produits »), lot L14 — Produits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesProduits() {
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

  async function nouveauInser() {
    // Règle d'origine : [Table_PRODUITS/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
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
    navigate("fiche-produit");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_PRODUITS/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PRODUITS/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Table_PRODUITS/Genere_Filtre/R1] si BtnOK..Visible = Vrai ET table[nindice].ESTINACTIF = Vrai → le message « [MaFenêtre..Nom] Le produit [table[nindice].CODE_PRODUIT]-[Table[nindice].libelle] est inactif. Il n'est pas possible de le sélectionner. Suppression du produit de la sélection. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-produit");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_PRODUITS/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PRODUITS/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
    // Règle d'origine : [Table_PRODUITS/Genere_Filtre/R1] si BtnOK..Visible = Vrai ET table[nindice].ESTINACTIF = Vrai → le message « [MaFenêtre..Nom] Le produit [table[nindice].CODE_PRODUIT]-[Table[nindice].libelle] est inactif. Il n'est pas possible de le sélectionner. Suppression du produit de la sélection. » est affiché
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression sNomFic (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue erreur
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
    // Règle d'origine : [Table_PRODUITS/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_PRODUITS/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Table_PRODUITS/Genere_Filtre/R1] si BtnOK..Visible = Vrai ET table[nindice].ESTINACTIF = Vrai → le message « [MaFenêtre..Nom] Le produit [table[nindice].CODE_PRODUIT]-[Table[nindice].libelle] est inactif. Il n'est pas possible de le sélectionner. Suppression du produit de la sélection. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-produit");
  }

  async function toutVoir() {
    // À reprendre : appel ToutVoir
    setMessage("« Tout Voir » : à réaliser.");
  }

  async function selectionner() {
    // Règle d'origine : [Table_PRODUITS/Genere_Filtre/R1] si BtnOK..Visible = Vrai ET table[nindice].ESTINACTIF = Vrai → le message « [MaFenêtre..Nom] Le produit [table[nindice].CODE_PRODUIT]-[Table[nindice].libelle] est inactif. Il n'est pas possible de le sélectionner. Suppression du produit de la sélection. » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : appel Genere_Filtre
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Table_PRODUITS"}>
      <h1>{"Liste des produits"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de PRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_PRODUIT"} value={values["CODE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"Libelle"} value={values["Libelle"] ?? ''} onChange={(event) => change("Libelle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS_DOUANES"}</span>
          <input data-testid={"IDPRODUITS_DOUANES"} value={values["IDPRODUITS_DOUANES"] ?? ''} onChange={(event) => change("IDPRODUITS_DOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit douane"}</span>
          <input data-testid={"CODE_PRODUIT_DOUANE"} value={values["CODE_PRODUIT_DOUANE"] ?? ''} onChange={(event) => change("CODE_PRODUIT_DOUANE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDUNITES_STOCKAGES_1"}</span>
          <input data-testid={"IDUNITES_STOCKAGES_1"} value={values["IDUNITES_STOCKAGES_1"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité 1"}</span>
          <input data-testid={"CODE_UNITE_1"} value={values["CODE_UNITE_1"] ?? ''} onChange={(event) => change("CODE_UNITE_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDUNITES_STOCKAGES_2"}</span>
          <input data-testid={"IDUNITES_STOCKAGES_2"} value={values["IDUNITES_STOCKAGES_2"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité piquette"}</span>
          <input data-testid={"CODE_UNITE_2"} value={values["CODE_UNITE_2"] ?? ''} onChange={(event) => change("CODE_UNITE_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDFAMILLES_PRODUITS"}</span>
          <input data-testid={"IDFAMILLES_PRODUITS"} value={values["IDFAMILLES_PRODUITS"] ?? ''} onChange={(event) => change("IDFAMILLES_PRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Famille"}</span>
          <input data-testid={"CODE_FAMILLE"} value={values["CODE_FAMILLE"] ?? ''} onChange={(event) => change("CODE_FAMILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apport"}</span>
          <input data-testid={"CODE_APPORT"} value={values["CODE_APPORT"] ?? ''} onChange={(event) => change("CODE_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Capacité bouteille (l)"}</span>
          <input data-testid={"CAPACITE_BOUTEILLE"} value={values["CAPACITE_BOUTEILLE"] ?? ''} onChange={(event) => change("CAPACITE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool minimum"}</span>
          <input data-testid={"DEGRE_MIN"} value={values["DEGRE_MIN"] ?? ''} onChange={(event) => change("DEGRE_MIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool maximum"}</span>
          <input data-testid={"DEGRE_MAX"} value={values["DEGRE_MAX"] ?? ''} onChange={(event) => change("DEGRE_MAX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ID_CATEGORIE_PRODUIT"}</span>
          <input data-testid={"ID_CATEGORIE_PRODUIT"} value={values["ID_CATEGORIE_PRODUIT"] ?? ''} onChange={(event) => change("ID_CATEGORIE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Catégorie"}</span>
          <input data-testid={"CODE_CATEGORIE"} value={values["CODE_CATEGORIE"] ?? ''} onChange={(event) => change("CODE_CATEGORIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité"}</span>
          <input data-testid={"Libelle_UNITE_1"} value={values["Libelle_UNITE_1"] ?? ''} onChange={(event) => change("Libelle_UNITE_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité piquette"}</span>
          <input data-testid={"Libelle_UNITE_2"} value={values["Libelle_UNITE_2"] ?? ''} onChange={(event) => change("Libelle_UNITE_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit douane"}</span>
          <input data-testid={"LIBELLE_PRODUITS_DOUANES"} value={values["LIBELLE_PRODUITS_DOUANES"] ?? ''} onChange={(event) => change("LIBELLE_PRODUITS_DOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Famille"}</span>
          <input data-testid={"LIBELLE_FAMILLES_PRODUITS"} value={values["LIBELLE_FAMILLES_PRODUITS"] ?? ''} onChange={(event) => change("LIBELLE_FAMILLES_PRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool bouteille"}</span>
          <input data-testid={"DEGRE_BOUTEILLE"} value={values["DEGRE_BOUTEILLE"] ?? ''} onChange={(event) => change("DEGRE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"M / L / V / A"}</span>
          <input data-testid={"TypeMLV"} value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de paiement"}</span>
          <input data-testid={"LIBELLE_PRODUITS_PAIEMENT"} value={values["LIBELLE_PRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUITS_PAIEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Conditionnement"}</span>
          <input data-testid={"CONDITIONNEMENT"} value={values["CONDITIONNEMENT"] ?? ''} onChange={(event) => change("CONDITIONNEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FISCALISE"} checked={values["FISCALISE"] === 'true'} onChange={(event) => change("FISCALISE", String(event.target.checked))} />
          {"Fiscalisé"}
        </label>
        <label className="field">
          <span>{"Poids brut"}</span>
          <input data-testid={"POIDSBRUT"} value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type prodouane"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTYPEPRODUITPRODOUANE"} value={values["IDTYPEPRODUITPRODOUANE"] ?? ''} onChange={(event) => change("IDTYPEPRODUITPRODOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Catégorie prodouane"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCATEGORIEPRODUITPRODOUANE"} value={values["IDCATEGORIEPRODUITPRODOUANE"] ?? ''} onChange={(event) => change("IDCATEGORIEPRODUITPRODOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nomenclature CEE"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDNOMENCLATURE_CEE"} value={values["IDNOMENCLATURE_CEE"] ?? ''} onChange={(event) => change("IDNOMENCLATURE_CEE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Description commerciale"}</span>
          <input data-testid={"DESCRIPTION_COMMERCIALE"} value={values["DESCRIPTION_COMMERCIALE"] ?? ''} onChange={(event) => change("DESCRIPTION_COMMERCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marque commerciale"}</span>
          <input data-testid={"MARQUE_COMMERCIALE"} value={values["MARQUE_COMMERCIALE"] ?? ''} onChange={(event) => change("MARQUE_COMMERCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de stock"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_STOCK"} value={values["IDPRODUITS_STOCK"] ?? ''} onChange={(event) => change("IDPRODUITS_STOCK", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EXPORT_SORTIE"} checked={values["EXPORT_SORTIE"] === 'true'} onChange={(event) => change("EXPORT_SORTIE", String(event.target.checked))} />
          {"Exportation des sorties fichier FranceAgrimer"}
        </label>
        <label className="field">
          <span>{"Libellé exportation"}</span>
          <input data-testid={"EXPORT_LIBELLE"} value={values["EXPORT_LIBELLE"] ?? ''} onChange={(event) => change("EXPORT_LIBELLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ESTINACTIF"} checked={values["ESTINACTIF"] === 'true'} onChange={(event) => change("ESTINACTIF", String(event.target.checked))} />
          {"Inactif"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Actif"} value={values["Sel_Actif"] ?? ''} onChange={(event) => change("Sel_Actif", event.target.value)}>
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
