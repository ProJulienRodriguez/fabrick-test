import { useEffect, useState } from 'react';
import { journalDeBordGateway } from '../../../entities/journal-de-bord';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Fiche_JournalDeBord (« Ligne de journal de bord »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function LigneDeJournalDeBord() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const journalDeBord = useGateway(journalDeBordGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/journal_de_bord", () => journalDeBord.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function valider() {
    // Règle d'origine : [Fiche_JournalDeBord/Valider/R1] si bCreation ET Libelle_Action = "" → le message « Action obligatoire » est affiché
    // Règle d'origine : [SQLInterface/HAJOUTE/R2] si :nModeSourceDeDonnees <> hModifieFichier → le message « SQLInterface Source de données [:sAlias] ouverte en lecture seule ! Modification d'enregistrement annulée ! » est affiché
    // À reprendre : modification JOURNAL_DE_BORD (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_CompteurJDB (ligne ou valeurs à déterminer)
    // À reprendre : suppression SYS_CompteurJDB (ligne ou valeurs à déterminer)
    // À reprendre : dialogue info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Valider
    try {
      await journalDeBord.create({ "NumAction": values["NumAction"], "Utilisateur": values["Utilisateur"], "NomMachine": values["Poste"], "Version": values["Version"], "DateHeureLocale": values["DateHeureLocale"], "DateHeureServeur": values["DateHeureServeur"], "Libelle_Action": values["Libelle_Action"], "Etape": values["Etape"], "Divers1": values["Divers_1"], "Divers2": values["Divers_2"], "CheminAssocie": values["Chemin_associe"], "Commentaire": values["Commentaire"] });
    } catch (cause) {
      setMessage((cause as Error).message);
      return;
    }
    setMessage('Enregistré.');
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function voirLeFichierOuLeRepertoire() {
    setMessage("« Voir le fichier ou le répertoire » : à réaliser.");
  }

  async function parcourirEtAffecterUnDossier() {
    setMessage("« Parcourir et affecter un dossier » : à réaliser.");
  }

  async function parcourirEtAffecterUnFichier() {
    setMessage("« Parcourir et affecter un fichier » : à réaliser.");
  }

  async function effacerLeCheminSaisi() {
    setMessage("« Effacer le chemin saisi » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fiche_JournalDeBord"}>
      <h1>{"Ligne de journal de bord"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"N° d'action :"}</span>
          <input data-testid={"NumAction"} value={values["NumAction"] ?? ''} onChange={(event) => change("NumAction", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Utilisateur"}</span>
          <input data-testid={"Utilisateur"} value={values["Utilisateur"] ?? ''} onChange={(event) => change("Utilisateur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poste :"}</span>
          <input data-testid={"Poste"} value={values["Poste"] ?? ''} onChange={(event) => change("Poste", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Version :"}</span>
          <input data-testid={"Version"} value={values["Version"] ?? ''} onChange={(event) => change("Version", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date sur le poste :"}</span>
          <input data-testid={"DateHeureLocale"} value={values["DateHeureLocale"] ?? ''} onChange={(event) => change("DateHeureLocale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date sur le serveur :"}</span>
          <input data-testid={"DateHeureServeur"} value={values["DateHeureServeur"] ?? ''} onChange={(event) => change("DateHeureServeur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Action :"}</span>
          <input data-testid={"Libelle_Action"} value={values["Libelle_Action"] ?? ''} onChange={(event) => change("Libelle_Action", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Etape :"}</span>
          <input data-testid={"Etape"} value={values["Etape"] ?? ''} onChange={(event) => change("Etape", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Divers 1 :"}</span>
          <input data-testid={"Divers_1"} value={values["Divers_1"] ?? ''} onChange={(event) => change("Divers_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Divers 2 :"}</span>
          <input data-testid={"Divers_2"} value={values["Divers_2"] ?? ''} onChange={(event) => change("Divers_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Chemin associe :"}</span>
          <input data-testid={"Chemin_associe"} value={values["Chemin_associe"] ?? ''} onChange={(event) => change("Chemin_associe", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Commentaire"}</span>
          <input data-testid={"Commentaire"} value={values["Commentaire"] ?? ''} onChange={(event) => change("Commentaire", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_voir"} onClick={() => void voirLeFichierOuLeRepertoire()}>
          {"Voir le fichier ou le répertoire"}
        </button>
        <button type="button" data-testid={"BTN_rep"} onClick={() => void parcourirEtAffecterUnDossier()}>
          {"Parcourir et affecter un dossier"}
        </button>
        <button type="button" data-testid={"BTN_fichier"} onClick={() => void parcourirEtAffecterUnFichier()}>
          {"Parcourir et affecter un fichier"}
        </button>
        <button type="button" data-testid={"BTN_effacer"} onClick={() => void effacerLeCheminSaisi()}>
          {"Effacer le chemin saisi"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
