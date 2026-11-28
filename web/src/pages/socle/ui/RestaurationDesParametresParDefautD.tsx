import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine RestaureAffich (« Restauration des paramètres par défaut d'affichage »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function RestaurationDesParametresParDefautD() {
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

  async function executerF5() {
    // Règle d'origine : [RestaureAffich/BtnOK.Clic/R1] si nbMDI_OUVERT(slisteFens) > 0 → le message « Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage. » est affiché
    // Règle d'origine : [RestaureAffich/BtnOK.Clic/R2] si Dialogue(<§?183528C6017FDCC1§>) = 2 → le message « message traduit non lisible dans les sources » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : appel nbMDI_OUVERT
    // À reprendre : appel Ferme
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function importerLesAffichages() {
    // Règle d'origine : [RestaureAffich/Btn_Export1.Clic/R1] si ErreurDétectée → le traitement est interrompu
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    // À reprendre : appel ferme
    fermer();
  }

  async function exporterLesAffichages() {
    // Règle d'origine : [RestaureAffich/Btn_Export.Clic/R1] si ErreurDétectée → le traitement est interrompu
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    setMessage("« Exporter les affichages » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"RestaureAffich"}>
      <h1>{"Restauration des paramètres par défaut d'affichage"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Sélection"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sélecteur1"} value={values["Sélecteur1"] ?? ''} onChange={(event) => change("Sélecteur1", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Sel"} checked={values["Sel"] === 'true'} onChange={(event) => change("Sel", String(event.target.checked))} />
          {"Sel."}
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Nom"} value={values["Nom"] ?? ''} onChange={(event) => change("Nom", event.target.value)} />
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
        <button type="button" data-testid={"BtnOK"} onClick={() => void executerF5()}>
          {"Exécuter (F5)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Btn_Export1"} onClick={() => void importerLesAffichages()}>
          {"Importer les affichages"}
        </button>
        <button type="button" data-testid={"Btn_Export"} onClick={() => void exporterLesAffichages()}>
          {"Exporter les affichages"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
