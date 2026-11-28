import { useState } from 'react';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FENBEEFACT_Compte_Tab (« Liste de comptes »), lot L13 — Factures d'achat.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDeComptes() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function consultation() {
    // À reprendre : appel Liste_Action
    navigate("compte-fiche");
  }

  async function modifier() {
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R1] si {sChampTable, indchamp}..Vide → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R2] si HNumEnr(sNomFic) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R3] si HNumEnr(sNomFic) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Procedures_Internes/Zinfo/R1] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R2] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R3] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R4] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R5] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R6] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R7] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R8] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R9] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R10] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // Règle d'origine : [Ecrans/Zdebloquenumenr/R1] si HErreurBlocage() ET z = 5 → le message « Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Deuxième tentative. » est affiché
    // Règle d'origine : [Ecrans/Zdebloquenumenr/R2] si HErreurBlocage() ET z = 10 → le message « Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icones. » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RADBloque
    // À reprendre : appel RADDebloque
    // À reprendre : appel Liste_Action
    navigate("compte-fiche");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [FENBEEFACT_Compte_Tab/SUPPRIME.Clic/R1] si Zouinon(non, sMessageSuppression) ET HErreurIntegrite() → le message « [HErreurInfo()] » est affiché
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R1] si {sChampTable, indchamp}..Vide → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R2] si HNumEnr(sNomFic) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FENBEEFACT_Compte_Tab/RADBLOQUE/R3] si HNumEnr(sNomFic) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Procedures_Internes/Zinfo/R1] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R2] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R3] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R4] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R5] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R6] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R7] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R8] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R9] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R10] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R1] si Wlib10 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9, Wlib10) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R2] si Wlib9 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R3] si Wlib8 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R4] si Wlib7 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R5] si Wlib6 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R6] si Wlib5 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R7] si Wlib4 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R8] si Wlib3 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R9] si Wlib2 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R10] si Wlib1 <> "" ET PAS (ouinon(Wouinon2, Wlib1) = oui) → le message « [Wouinon2] [Wlib1] » est affiché
    // Règle d'origine : [Ecrans/Zdebloquenumenr/R1] si HErreurBlocage() ET z = 5 → le message « Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Deuxième tentative. » est affiché
    // Règle d'origine : [Ecrans/Zdebloquenumenr/R2] si HErreurBlocage() ET z = 10 → le message « Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icones. » est affiché
    // À reprendre : suppression sNomFic (table absente du modèle)
    // À reprendre : suppression DF_COMPTE_SOCIETE (table absente du modèle)
    // À reprendre : dialogue Info
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel RADBloque
    // À reprendre : appel Zouinon
    // À reprendre : appel HSupprime
    // À reprendre : appel RAD_SUPPRIME
    // À reprendre : appel RADDebloque
    // À reprendre : appel Erreur
    fermer();
  }

  async function nouveauInser() {
    // À reprendre : appel RAD_AFFICHE
    navigate("compte-fiche");
  }

  async function synchronisation() {
    // Règle d'origine : [Procedures_Internes/Get_Info_UserCourant/R1] si bUser_existe = Faux _ET_ bMultiSociete ET HLitRecherchePremier(DF_COMPTE_SOCIETE, CLE, NomLogiciel) ET bChangementSociete ET PAS (Zouinon(Faux, "Vous n'avez pas de compte dans cette société " + NomLogiciel, "Vous voulez utiliser un compte existant de cette société ?")) → le message « Veuillez associer votre profil à un compte de cette société [NomLogiciel]. » est affiché
    // Règle d'origine : [Procedures_Internes/Get_Info_UserCourant/R2] si bUser_existe = Faux _ET_ bMultiSociete ET PAS (HLitRecherchePremier(DF_COMPTE_SOCIETE, CLE, NomLogiciel)) ET bChangementSociete → le message « Aucun compte n’a été créé pour cette société. » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R1] si Wlib10 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9, Wlib10) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R2] si Wlib9 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R3] si Wlib8 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R4] si Wlib7 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R5] si Wlib6 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R6] si Wlib5 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R7] si Wlib4 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R8] si Wlib3 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R9] si Wlib2 <> "" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2) = oui) → le message « [Wouinon2] [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zouinon/R10] si Wlib1 <> "" ET PAS (ouinon(Wouinon2, Wlib1) = oui) → le message « [Wouinon2] [Wlib1] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R1] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R2] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R3] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R4] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R5] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R6] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R7] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R8] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R9] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zinfo/R10] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R1] si bGenerationNouveauToken ET PAS GBEEFACT_IN_Genere_Token() → `GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405 → le message « 405 Requête refusée par Bee-Fact » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429 → le message « 429 Dépassement du nombre de requêtes envoyées par minute » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Genere_Token/R1] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401 → le message « 401 Connexion à Bee-Fact refusée » est affiché
    // À reprendre : modification req_bannette (table absente du modèle)
    // À reprendre : création DF_BANNETTE (table absente du modèle)
    // À reprendre : création DF_BANNETTE_SOCIETE (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : dialogue ToastAffiche
    // À reprendre : appel Get_Info_UserCourant
    // À reprendre : appel synchroniesebannette
    setMessage("« Synchronisation » : à réaliser.");
  }

  async function sortirEchap() {
    // À reprendre : appel Ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FENBEEFACT_Compte_Tab"}>
      <h1>{"Liste de comptes"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"col_nom"} value={values["col_nom"] ?? ''} onChange={(event) => change("col_nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de RELEVE_ASSOCIATION"}</span>
          <input data-testid={"IDDF_COMPTE"} value={values["IDDF_COMPTE"] ?? ''} onChange={(event) => change("IDDF_COMPTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"NomDoc"} value={values["NomDoc"] ?? ''} onChange={(event) => change("NomDoc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"UUID"}</span>
          <input data-testid={"UIID_DOC"} value={values["UIID_DOC"] ?? ''} onChange={(event) => change("UIID_DOC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Type_DOc"} value={values["Type_DOc"] ?? ''} onChange={(event) => change("Type_DOc", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de RELEVE_ASSOCIATION"}</span>
          <input data-testid={"ID_doc"} value={values["ID_doc"] ?? ''} onChange={(event) => change("ID_doc", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"CONSULTE"} onClick={() => void consultation()}>
          {"Consultation"}
        </button>
        <button type="button" data-testid={"MODIFIER"} onClick={() => void modifier()}>
          {"Modifier..."}
        </button>
        <button type="button" data-testid={"SUPPRIME"} onClick={() => void supprimerSuppr()}>
          {"Supprimer (Suppr)"}
        </button>
        <button type="button" data-testid={"NOUVEAU"} onClick={() => void nouveauInser()}>
          {"Nouveau (Inser)"}
        </button>
        <button type="button" data-testid={"BTN_Synchronisation"} onClick={() => void synchronisation()}>
          {"Synchronisation"}
        </button>
        <button type="button" data-testid={"FERMER"} onClick={() => void sortirEchap()}>
          {"Sortir (Echap)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
