import { useEffect, useState } from 'react';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Compte (fiche) (« Compte (fiche) »), lot L13 — Factures d'achat.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function CompteFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/societe", () => societe.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function modifier() {
    // Règle d'origine : [FAC-R1] si PAS (sModeAppel = "Création") ET PAS (sModeAppel = "Modif") ET PAS (sModeAppel = "Consultation") → le message « Mode d'appel de fenêtre incorrect: [sModeAppel] » est affiché
    // Règle d'origine : [COM-R141] si ErreurDétectée → le message « [ErreurInfo(errComplet)] » est affiché
    // Règle d'origine : [COM-R142] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [COM-R143] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [COM-R144] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [COM-R145] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [COM-R146] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [COM-R147] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [COM-R148] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [COM-R149] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [COM-R150] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [COM-R151] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_RELIT_ENREG
    fermer();
  }

  async function annule() {
    // À reprendre : appel ferme
    fermer();
  }

  async function okEntree() {
    // Règle d'origine : [FAC-R2] si RAD_CONTROLE() = Faux → `RAD_VALIDE` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R142] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [COM-R143] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [COM-R144] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [COM-R145] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [COM-R146] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [COM-R147] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [COM-R148] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [COM-R149] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [COM-R150] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [COM-R151] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // À reprendre : création DF_COMPTE (table absente du modèle)
    // À reprendre : création DF_COMPTE_SOCIETE (table absente du modèle)
    // À reprendre : modification sNomFic (table absente du modèle)
    // À reprendre : suppression DF_USER (table absente du modèle)
    // À reprendre : création DF_USER (table absente du modèle)
    // À reprendre : modification DF_USER (table absente du modèle)
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel RAD_VALIDE
    // À reprendre : appel Ecrans.Raffraichie_Liste
    // À reprendre : appel Ferme
    fermer();
  }

  async function controleDeValiditeDeCompte() {
    // Règle d'origine : [COM-R152] si PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401 ET balerte → le message « 401 Connexion à Bee-Fact refusée » est affiché
    // Règle d'origine : [COM-R153] si Wlib10 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10] » est affiché
    // Règle d'origine : [COM-R154] si Wlib9 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] » est affiché
    // Règle d'origine : [COM-R155] si Wlib8 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] » est affiché
    // Règle d'origine : [COM-R156] si Wlib7 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] » est affiché
    // Règle d'origine : [COM-R157] si Wlib6 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] » est affiché
    // Règle d'origine : [COM-R158] si Wlib5 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] » est affiché
    // Règle d'origine : [COM-R159] si Wlib4 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] [Wlib4] » est affiché
    // Règle d'origine : [COM-R160] si Wlib3 <> "" → le message « [Wlib1] [Wlib2] [Wlib3] » est affiché
    // Règle d'origine : [COM-R161] si Wlib2 <> "" → le message « [Wlib1] [Wlib2] » est affiché
    // Règle d'origine : [COM-R162] si Wlib1 <> "" → le message « [Wlib1] » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Info
    // À reprendre : appel gestion_beefact.GBEEFACT_IN_Validite_Compte
    // À reprendre : appel zinfo
    setMessage("« Contrôle de validité de compte » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"compte-fiche"}>
      <h1>{"Compte (fiche)"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Nom"}</span>
          <input value={values["SAI_Nom"] ?? ''} onChange={(event) => change("SAI_Nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant"}</span>
          <input value={values["SAI_Identifiant1"] ?? ''} onChange={(event) => change("SAI_Identifiant1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Secret"}</span>
          <input value={values["SAI_Secret"] ?? ''} onChange={(event) => change("SAI_Secret", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IP publique"}</span>
          <input value={values["SAI_IP_publique"] ?? ''} onChange={(event) => change("SAI_IP_publique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Login"}</span>
          <input value={values["Login"] ?? ''} onChange={(event) => change("Login", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Associe"] === 'true'} onChange={(event) => change("Associe", String(event.target.checked))} />
          {"Associe"}
        </label>
        <label className="field">
          <span>{"Identifiant de RELEVE_ASSOCIATION"}</span>
          <input value={values["Id_gpw"] ?? ''} onChange={(event) => change("Id_gpw", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SansNom1"}</span>
          <input value={values["IdCompte"] ?? ''} onChange={(event) => change("IdCompte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SansNom1"}</span>
          <input value={values["COL_ID_USER"] ?? ''} onChange={(event) => change("COL_ID_USER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fréquence Alerte facture (en minutes)"}</span>
          <input value={values["COL_FqcFact"] ?? ''} onChange={(event) => change("COL_FqcFact", event.target.value)} />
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
        <button type="button" onClick={() => void modifier()}>
          {"Modifier..."}
        </button>
        <button type="button" onClick={() => void annule()}>
          {"ANNULE"}
        </button>
        <button type="button" onClick={() => void okEntree()}>
          {"OK (Entrée)"}
        </button>
        <button type="button" onClick={() => void controleDeValiditeDeCompte()}>
          {"Contrôle de validité de compte"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
