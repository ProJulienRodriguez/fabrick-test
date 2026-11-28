import { useState } from 'react';

/**
 * Écran d'origine Fen_Modification_Directe (« Utilisation Interne »), lot L17 — Maintenance des données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function UtilisationInterne() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function mettreAJourLaTable() {
    // Règle d'origine : [Fen_Modification_Directe/MAJ_Table/R1] si SansEspace(sFiltre) <> "" ET PAS HExécuteRequêteSQL(fic_Comptage, Fonctions_Internes.maconnexion, hRequêteSansCorrection, sRequete) → le message « Filtre erroné » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R1] si Table_Donnees..Modifié = Vrai ET bMessageConfirmation ET PAS OuiNon(oui, "Des modifications ont été apportées à la table " + sTable, "Confirmez vous l'application de ces modifications ?") → le message « Des modifications ont été apportées à la table [sTable] Confirmez vous l'application de ces modifications ? » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R2] si Table_Donnees..Modifié = Vrai ET HLitRecherchePremier(sTable, {"Table_Donnees._COL1", indChamp}..LiaisonFichier, {"Table_Donnees._COL1", indChamp}) ET bEnregModifie ET PAS HModifie(sTable) → le message « Modification refusée ligne : [nLigneEnCours] ! Détail : [HErreurInfo()] » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R3] si Table_Donnees..Modifié = Vrai ET PAS (HLitRecherchePremier(sTable, {"Table_Donnees._COL1", indChamp}..LiaisonFichier, {"Table_Donnees._COL1", indChamp})) → le message « Enregistrement non trouvé ligne : [nLigneEnCours] Validation annulée! » est affiché
    // À reprendre : modification sFichierEnCours (table absente du modèle)
    // À reprendre : modification sTable (table absente du modèle)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : dialogue Info
    // À reprendre : appel MAJ_Table
    setMessage("« Mettre a jour la table » : à réaliser.");
  }

  async function supprimer() {
    // Règle d'origine : [Fen_Modification_Directe/Supprime_Enreg/R1] si PAS OuiNon(Non, "Confirmez vous la suppression des enregistrements sélectionnés ?") → le message « Confirmez vous la suppression des enregistrements sélectionnés ? » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Supprimer_Enregistrement/R1] si nLigneEnCours < 1 → `Supprimer_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_Modification_Directe/Supprimer_Enregistrement/R2] si HLitRecherchePremier(sTable, {"Table_Donnees._COL1", indChamp}..LiaisonFichier, {"Table_Donnees._COL1", indChamp}[nLigneEnCours]) ET PAS (HSupprime(sTable)) → le message « Suppression refusée! Détail : [HErreurInfo()] » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R1] si Table_Donnees..Modifié = Vrai ET bMessageConfirmation ET PAS OuiNon(oui, "Des modifications ont été apportées à la table " + sTable, "Confirmez vous l'application de ces modifications ?") → le message « Des modifications ont été apportées à la table [sTable] Confirmez vous l'application de ces modifications ? » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R2] si Table_Donnees..Modifié = Vrai ET HLitRecherchePremier(sTable, {"Table_Donnees._COL1", indChamp}..LiaisonFichier, {"Table_Donnees._COL1", indChamp}) ET bEnregModifie ET PAS HModifie(sTable) → le message « Modification refusée ligne : [nLigneEnCours] ! Détail : [HErreurInfo()] » est affiché
    // Règle d'origine : [Fen_Modification_Directe/Controle_Valeur_Modifie/R3] si Table_Donnees..Modifié = Vrai ET PAS (HLitRecherchePremier(sTable, {"Table_Donnees._COL1", indChamp}..LiaisonFichier, {"Table_Donnees._COL1", indChamp})) → le message « Enregistrement non trouvé ligne : [nLigneEnCours] Validation annulée! » est affiché
    // À reprendre : suppression sTable (table absente du modèle)
    // À reprendre : modification sTable (table absente du modèle)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : appel Supprime_Enreg
    setMessage("« Supprimer » : à réaliser.");
  }

  async function texteClasse() {
    // À reprendre : appel Val
    // À reprendre : appel Trace
    setMessage("« Texte Classe » : à réaliser.");
  }

  async function executerLaRequete() {
    // Règle d'origine : [Fen_Modification_Directe/ExecuterLigne/R1] si sRequete = "" → `ExecuterLigne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Table/MDIOuvre_OU_Active/R1] si Fenetre_En_Cours(sAlias) ET PAS (bSilencieux) ET Dialogue("Une fenêtre ""%1"" est déjà ouverte. Voulez vous l'afficher?", {sAlias, indFenetre}..titre) = 2 → le message « Une fenêtre "[{sAlias, indFenetre}..titre]" est déjà ouverte. Voulez vous l'afficher? » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : appel ExecuterLigne
    setMessage("« Exécuter la requête » : à réaliser.");
  }

  async function supprimerLaLigne() {
    setMessage("« Supprimer la ligne » : à réaliser.");
  }

  async function detailDeLErreur() {
    setMessage("« Détail de l'erreur » : à réaliser.");
  }

  async function ouvrirUnFichier() {
    // Règle d'origine : [Fen_Modification_Directe/Ouvrir_Requete/R1] si fSélecteur("", "", "Sélectionnez un fichier...", "Fichier SQL (*.sql)" + TAB + "*.sql" + RC + "Fichier texte (*.txt)" + TAB + "*.txt" + RC + "Tous les fichiers (*.*)" + TAB + "*.*", "*.sql") <> "" ET fFichierExiste(sFichier) ET PAS (fOuvre(sFichier, foLecture) <> -1) → le traitement est interrompu
    // À reprendre : dialogue Erreur
    // À reprendre : appel Ouvrir_Requete
    setMessage("« Ouvrir un fichier » : à réaliser.");
  }

  async function enregistrerLesRequetes() {
    // Règle d'origine : [Fen_Modification_Directe/Enregistrer_Requetes/R1] si fSélecteur("", "", "Enregistrer les requêtes sous ...", "Fichier SQL (*.sql)" + TAB + "*.sql", "*.sql", fselCrée + fselExiste) <> "" ET PAS (fOuvre(sFichier, foEcriture + foCréationSiInexistant) <> -1) → le traitement est interrompu
    // À reprendre : dialogue Erreur
    // À reprendre : appel Enregistrer_Requetes
    setMessage("« Enregistrer les requêtes » : à réaliser.");
  }

  async function executerToutesLesRequetes() {
    // Règle d'origine : [Fen_Modification_Directe/ExecuterLigne/R1] si sRequete = "" → `ExecuterLigne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Table/MDIOuvre_OU_Active/R1] si Fenetre_En_Cours(sAlias) ET PAS (bSilencieux) ET Dialogue("Une fenêtre ""%1"" est déjà ouverte. Voulez vous l'afficher?", {sAlias, indFenetre}..titre) = 2 → le message « Une fenêtre "[{sAlias, indFenetre}..titre]" est déjà ouverte. Voulez vous l'afficher? » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Executer_Toutes_Les_Requetes
    setMessage("« Exécuter toutes les requêtes » : à réaliser.");
  }

  async function executerLeCode() {
    // À reprendre : dialogue info
    // À reprendre : appel Executer_Code
    setMessage("« Exécuter le code » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Modification_Directe"}>
      <h1>{"Utilisation Interne"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Filtre à utiliser :"}</span>
          <input data-testid={"SAI_FiltreMAJTable"} value={values["SAI_FiltreMAJTable"] ?? ''} onChange={(event) => change("SAI_FiltreMAJTable", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Requête"}</span>
          <input data-testid={"COL_Requete"} value={values["COL_Requete"] ?? ''} onChange={(event) => change("COL_Requete", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Erreur"}</span>
          <input data-testid={"COL_Erreur"} value={values["COL_Erreur"] ?? ''} onChange={(event) => change("COL_Erreur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code à exécuter"}</span>
          <input data-testid={"SAI_CodeAExecuter"} value={values["SAI_CodeAExecuter"] ?? ''} onChange={(event) => change("SAI_CodeAExecuter", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Résultat"}</span>
          <input data-testid={"SAI_ResultatCode"} value={values["SAI_ResultatCode"] ?? ''} onChange={(event) => change("SAI_ResultatCode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_MAJTable"} onClick={() => void mettreAJourLaTable()}>
          {"Mettre a jour la table"}
        </button>
        <button type="button" data-testid={"BTN_supprEnr"} onClick={() => void supprimer()}>
          {"Supprimer"}
        </button>
        <button type="button" data-testid={"BTN_Texte_Classe"} onClick={() => void texteClasse()}>
          {"Texte Classe"}
        </button>
        <button type="button" data-testid={"BTN_ExecuterLigne"} onClick={() => void executerLaRequete()}>
          {"Exécuter la requête"}
        </button>
        <button type="button" data-testid={"BTN_Supprimer"} onClick={() => void supprimerLaLigne()}>
          {"Supprimer la ligne"}
        </button>
        <button type="button" data-testid={"BTN_InfoErreur"} onClick={() => void detailDeLErreur()}>
          {"Détail de l'erreur"}
        </button>
        <button type="button" data-testid={"BTN_Ouvrir"} onClick={() => void ouvrirUnFichier()}>
          {"Ouvrir un fichier"}
        </button>
        <button type="button" data-testid={"BTN_Enregistrer"} onClick={() => void enregistrerLesRequetes()}>
          {"Enregistrer les requêtes"}
        </button>
        <button type="button" data-testid={"BTN_ExecuterToutes"} onClick={() => void executerToutesLesRequetes()}>
          {"Exécuter toutes les requêtes"}
        </button>
        <button type="button" data-testid={"BTN_ExecuterCode"} onClick={() => void executerLeCode()}>
          {"Exécuter le code"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
