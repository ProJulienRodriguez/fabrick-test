import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FI_TAB_CIRCUIT_DOC (« FI_TAB_CIRCUIT_DOC »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function TabCircuitDoc() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function doc() {
    // Règle d'origine : [Fonctions_Internes/Affiche_Doc/R1] si PAS HLitRecherchePremier(GED_DOC, IDDoc, nIdDoc) → le message « Document introuvable » est affiché
    // Règle d'origine : [Fonctions_Internes/Affiche_Doc/R2] si PAS HExtraitMémo(GED_DOC, Doc_binaire, sFicDestination) → le message « Impossible de récupérer le document » est affiché
    // Règle d'origine : [Fonctions_Internes/Affiche_Doc/R3] si PAS LanceAppliAssociée(sFicDestination) → le message « Impossible d'ouvrir le document info mémo : [HInfoMémo(GED_DOC, Doc_binaire)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Fonctions_Internes.Affiche_Doc
    setMessage("« Doc » : à réaliser.");
  }

  async function nouveau() {
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/Controle_Object_ICS/R1] si nNumEnr = 0 ET ExécuteTraitement(FenEnExécution() + "." + sProcedure_Validation_Fiche_Appelante, trtProcédureProjet) → le message « Numéro d'enregistrement de la table : [sFichier] invalide » est affiché
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/Controle_Object_ICS/R2] si nNumEnr = 0 ET PAS (ExécuteTraitement(FenEnExécution() + "." + sProcedure_Validation_Fiche_Appelante, trtProcédureProjet)) → `Controle_Object_ICS` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/Controle_Object_ICS/R3] si nIDObject_ICS = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // Règle d'origine : [Agate/AjouteDoc/R2] si bAjoutHorsCircuit = Faux ET TableauCherche(Fonctions_Internes.tTabTypesDocs, tcLinéairePremier, "sTable", sFichier) < 1 → le message « Aucun type de document n'a été associé à la table : [sFichier]dans Agate » est affiché
    // Règle d'origine : [Agate/AjouteDoc/R3] si GET_idObjet(sFichier, nId) = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // À reprendre : création GED_OBJET (table absente du modèle)
    // À reprendre : création GED_DOC (table absente du modèle)
    // À reprendre : modification GED_DOC (table absente du modèle)
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : appel Controle_Object_ICS
    // À reprendre : appel AjouteDoc
    // À reprendre : appel RADFichierVersEcran
    setMessage("« Nouveau » : à réaliser.");
  }

  async function supprimer() {
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/SUPPRIME.Clic/R1] si ouinon(non, "Voulez-vous supprimer l'enregistrement ?") ET HErreurIntegrite() → le message « [HErreurInfo()] » est affiché
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R1] si TABLE_GED_CIRCUIT..Vide → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R2] si HNumEnr(GED_CIRCUIT) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R3] si HNumEnr(GED_CIRCUIT) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Agate/AjouteDoc/R2] si bAjoutHorsCircuit = Faux ET TableauCherche(Fonctions_Internes.tTabTypesDocs, tcLinéairePremier, "sTable", sFichier) < 1 → le message « Aucun type de document n'a été associé à la table : [sFichier]dans Agate » est affiché
    // Règle d'origine : [Agate/AjouteDoc/R3] si GET_idObjet(sFichier, nId) = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // À reprendre : suppression GED_CIRCUIT (table absente du modèle)
    // À reprendre : création GED_CIRCUIT (table absente du modèle)
    // À reprendre : création GED_OBJET (table absente du modèle)
    // À reprendre : création GED_DOC (table absente du modèle)
    // À reprendre : modification GED_DOC (table absente du modèle)
    // À reprendre : modification GED_OBJET (table absente du modèle)
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel RADBloque
    // À reprendre : appel hsupprime
    // À reprendre : appel Erreur
    // À reprendre : appel Fonctions_Internes.Controle_Nouvelle_Etape_A_Creer
    // À reprendre : appel Fonctions_Internes.MAj_Objet_ICS_Archive
    // À reprendre : appel RADFichierVersEcran
    setMessage("« Supprimer » : à réaliser.");
  }

  async function modifier() {
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R1] si TABLE_GED_CIRCUIT..Vide → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R2] si HNumEnr(GED_CIRCUIT) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_TAB_CIRCUIT_DOC/RADBloque/R3] si HNumEnr(GED_CIRCUIT) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fonctions_Internes/Zdebloquenumenr/R1] si HErreurBlocage() ET z = 5 → le message « Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Deuxième tentative. » est affiché
    // Règle d'origine : [Fonctions_Internes/Zdebloquenumenr/R2] si HErreurBlocage() ET z = 10 → le message « Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icônes. » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue erreur
    // À reprendre : appel RADBloque
    // À reprendre : appel RADDebloque
    // À reprendre : appel RADFichierVersEcran
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FI_TAB_CIRCUIT_DOC"}>
      <h1>{"FI_TAB_CIRCUIT_DOC"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IDObject_ICS"}</span>
          <input data-testid={"COL_IDObject_ICS"} value={values["COL_IDObject_ICS"] ?? ''} onChange={(event) => change("COL_IDObject_ICS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°"}</span>
          <input data-testid={"COL_NOLIG"} value={values["COL_NOLIG"] ?? ''} onChange={(event) => change("COL_NOLIG", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Idta_service_origine"}</span>
          <input data-testid={"COL_IDTA_SERVICE_ORIGINE"} value={values["COL_IDTA_SERVICE_ORIGINE"] ?? ''} onChange={(event) => change("COL_IDTA_SERVICE_ORIGINE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Serv. org"}</span>
          <input data-testid={"COL_SERVICE_ORIGINE"} value={values["COL_SERVICE_ORIGINE"] ?? ''} onChange={(event) => change("COL_SERVICE_ORIGINE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Idta_responsable_origine"}</span>
          <input data-testid={"COL_IDTA_RESPONSABLE_ORIGINE"} value={values["COL_IDTA_RESPONSABLE_ORIGINE"] ?? ''} onChange={(event) => change("COL_IDTA_RESPONSABLE_ORIGINE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Resp. org"}</span>
          <input data-testid={"COL_RESPONSABLE_ORIGINE"} value={values["COL_RESPONSABLE_ORIGINE"] ?? ''} onChange={(event) => change("COL_RESPONSABLE_ORIGINE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Le"}</span>
          <input data-testid={"COL_DATE_DEMANDE"} value={values["COL_DATE_DEMANDE"] ?? ''} onChange={(event) => change("COL_DATE_DEMANDE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Délai"}</span>
          <input data-testid={"COL_DELAI"} value={values["COL_DELAI"] ?? ''} onChange={(event) => change("COL_DELAI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Idta_service_destination"}</span>
          <input data-testid={"COL_IDTA_SERVICE_DESTINATION"} value={values["COL_IDTA_SERVICE_DESTINATION"] ?? ''} onChange={(event) => change("COL_IDTA_SERVICE_DESTINATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Serv. dest"}</span>
          <input data-testid={"COL_SERVICE_DESTINATION"} value={values["COL_SERVICE_DESTINATION"] ?? ''} onChange={(event) => change("COL_SERVICE_DESTINATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Idta_responsable_destination"}</span>
          <input data-testid={"COL_IDTA_RESPONSABLE_DESTINATION"} value={values["COL_IDTA_RESPONSABLE_DESTINATION"] ?? ''} onChange={(event) => change("COL_IDTA_RESPONSABLE_DESTINATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Resp. dest"}</span>
          <input data-testid={"COL_RESPONSABLE_DESTINATION"} value={values["COL_RESPONSABLE_DESTINATION"] ?? ''} onChange={(event) => change("COL_RESPONSABLE_DESTINATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Réception"}</span>
          <input data-testid={"COL_DATE_RECEPTION"} value={values["COL_DATE_RECEPTION"] ?? ''} onChange={(event) => change("COL_DATE_RECEPTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Commentaire"}</span>
          <input data-testid={"COL_COMMENTAIRE"} value={values["COL_COMMENTAIRE"] ?? ''} onChange={(event) => change("COL_COMMENTAIRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COL_STATUTS_NUM"}</span>
          <input data-testid={"COL_STATUTS_NUM"} value={values["COL_STATUTS_NUM"] ?? ''} onChange={(event) => change("COL_STATUTS_NUM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDDoc"}</span>
          <input data-testid={"COL_IDDoc"} value={values["COL_IDDoc"] ?? ''} onChange={(event) => change("COL_IDDoc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Statut"}</span>
          <input data-testid={"COL_STATUTS_LIB"} value={values["COL_STATUTS_LIB"] ?? ''} onChange={(event) => change("COL_STATUTS_LIB", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"COL_Trombone"} onClick={() => void doc()}>
          {"Doc"}
        </button>
        <button type="button" data-testid={"NOUVEAU"} onClick={() => void nouveau()}>
          {"Nouveau"}
        </button>
        <button type="button" data-testid={"SUPPRIME"} onClick={() => void supprimer()}>
          {"Supprimer"}
        </button>
        <button type="button" data-testid={"MODIFIER"} onClick={() => void modifier()}>
          {"Modifier..."}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
