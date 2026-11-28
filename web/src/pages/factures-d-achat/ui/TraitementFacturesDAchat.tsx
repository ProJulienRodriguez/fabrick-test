import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FENACHAT_Traitement_Facture (« Traitement factures d'achat »), lot L13 — Factures d'achat.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function TraitementFacturesDAchat() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function visualiserF5() {
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R1] si bGenerationNouveauToken ET PAS GBEEFACT_IN_Genere_Token() → `GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405 → le message « 405 Requête refusée par Bee-Fact » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429 → le message « 429 Dépassement du nombre de requêtes envoyées par minute » est affiché
    // À reprendre : appel Affiche_Liste_Facture_Achat
    setMessage("« Visualiser (F5) » : à réaliser.");
  }

  async function importer() {
    // Règle d'origine : [FENACHAT_Traitement_Facture/Btn_Importer.Clic/R1] si Table_Facture_Achat.Select() < 0 → le message « Veuillez sélectionner une facture à importer. » est affiché
    // Règle d'origine : [FENACHAT_Traitement_Facture/Btn_Importer.Clic/R2] si Table_Facture_Achat.SelectOccurrence() > 1 → le message « Vous ne pouvez importer qu'une facture à la fois. Veuillez modifier votre sélection. » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R1] si bGenerationNouveauToken ET PAS GBEEFACT_IN_Genere_Token() → `GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405 → le message « 405 Requête refusée par Bee-Fact » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429 → le message « 429 Dépassement du nombre de requêtes envoyées par minute » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Genere_Token/R1] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401 → le message « 401 Connexion à Bee-Fact refusée » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R1] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R2] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R3] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R4] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R5] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R6] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R7] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R8] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R9] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [Procedures_Internes/Zerreur/R10] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue erreur
    // À reprendre : appel Importe_Facture
    // À reprendre : appel Ferme
    fermer();
  }

  async function bannettesATraiter() {
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R1] si bGenerationNouveauToken ET PAS GBEEFACT_IN_Genere_Token() → `GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405 → le message « 405 Requête refusée par Bee-Fact » est affiché
    // Règle d'origine : [Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429 → le message « 429 Dépassement du nombre de requêtes envoyées par minute » est affiché
    // À reprendre : appel Affiche_Liste_Facture_Achat
    setMessage("« Bannettes à traiter » : à réaliser.");
  }

  async function sortirEchap() {
    // À reprendre : appel Ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FENACHAT_Traitement_Facture"}>
      <h1>{"Traitement factures d'achat"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"N° facture"}</span>
          <input data-testid={"NOFAC"} value={values["NOFAC"] ?? ''} onChange={(event) => change("NOFAC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"UUID_FAC"}</span>
          <input data-testid={"UUID_FAC"} value={values["UUID_FAC"] ?? ''} onChange={(event) => change("UUID_FAC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fournisseur"}</span>
          <input data-testid={"FOURNISSEUR"} value={values["FOURNISSEUR"] ?? ''} onChange={(event) => change("FOURNISSEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de facture"}</span>
          <input data-testid={"DATE_FAC"} value={values["DATE_FAC"] ?? ''} onChange={(event) => change("DATE_FAC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Cycle de vie"}</span>
          <input data-testid={"CYCLE_DE_VIE"} value={values["CYCLE_DE_VIE"] ?? ''} onChange={(event) => change("CYCLE_DE_VIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Echéance"}</span>
          <input data-testid={"DATE_ECHEANCE"} value={values["DATE_ECHEANCE"] ?? ''} onChange={(event) => change("DATE_ECHEANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HT"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TTC"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SansNom1"}</span>
          <input data-testid={"UUID_BANNETTE"} value={values["UUID_BANNETTE"] ?? ''} onChange={(event) => change("UUID_BANNETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Bannette"}</span>
          <input data-testid={"BANNETTE"} value={values["BANNETTE"] ?? ''} onChange={(event) => change("BANNETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur 2 colonnes"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_Date"} value={values["SEL_Date"] ?? ''} onChange={(event) => change("SEL_Date", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Du :"}</span>
          <input data-testid={"Date_Du"} value={values["Date_Du"] ?? ''} onChange={(event) => change("Date_Du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au :"}</span>
          <input data-testid={"Date_Au"} value={values["Date_Au"] ?? ''} onChange={(event) => change("Date_Au", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fournisseur :"}</span>
          <input data-testid={"SAI_FOURNISSEUR"} value={values["SAI_FOURNISSEUR"] ?? ''} onChange={(event) => change("SAI_FOURNISSEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SIREN :"}</span>
          <input data-testid={"SIREN"} value={values["SIREN"] ?? ''} onChange={(event) => change("SIREN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Bannettes à traiter"}</span>
          <input data-testid={"SEL_JETON_BANNETTE"} value={values["SEL_JETON_BANNETTE"] ?? ''} onChange={(event) => change("SEL_JETON_BANNETTE", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"Btn_Visu"} onClick={() => void visualiserF5()}>
          {"Visualiser (F5)"}
        </button>
        <button type="button" data-testid={"Btn_Importer"} onClick={() => void importer()}>
          {"Importer"}
        </button>
        <button type="button" data-testid={"Btn_SEL_Bannette"} onClick={() => void bannettesATraiter()}>
          {"Bannettes à traiter"}
        </button>
        <button type="button" data-testid={"FERMER"} onClick={() => void sortirEchap()}>
          {"Sortir (Echap)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
