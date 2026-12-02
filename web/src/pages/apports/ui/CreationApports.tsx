import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Création d'apports (« Création d'apports »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function CreationApports() {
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

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [APP-R1] si gauche(Date, 6) <> gauche(gdate, 6) → le message « Le mois et l'année de l'apport ne correspond au mois et année en cours » est affiché
    // Règle d'origine : [APP-R2] si SCMB_SiteDisti <= 0 → le message « Site d'apport obligatoire » est affiché
    // Règle d'origine : [APP-R3] si SCMB_ApportType <= 0 → le message « Type d'apport obligatoire » est affiché
    // Règle d'origine : [APP-R4] si PAS (SCMB_ApportType <= 0) ET PAS (Autres fluides DANS ("M", "L", "V", "S", "F")) → le message « Type de produit obligatoire » est affiché
    // Règle d'origine : [APP-R5] si PAS (SCMB_ApportType <= 0) ET renvoi_periode_apport_valide(SCMB_ApportType.Combo_MC, Date) = Faux → le message « Date d'apport en dehors des périodes paramétrées dans le type d'apport » est affiché
    // Règle d'origine : [APP-R6] si PAS DateValide(Date) → le message « Date d'apport obligatoire » est affiché
    // Règle d'origine : [COM-R33] si PAS htrouve(sdreq) OU HEnDehors(sdreq) → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R34] si PAS (PAS htrouve(sdreq) OU HEnDehors(sdreq)) ET DateValide(ddatedebut) ET ddate < ddatedebut → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R35] si PAS (PAS htrouve(sdreq) OU HEnDehors(sdreq)) ET DateValide(ddatefin) ET ddate > ddatefin → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R36] si position({sChampLib, indChamp}..Libellé, "*") <= 0 → le message « Le libellé ne contient pas "*" ! » est affiché
    // À reprendre : dialogue info
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"creation-apports"}>
      <h1>{"creation-apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"*Site d'apport"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"*Type d'apport"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Type de produit :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_TypeMLV"] ?? ''} onChange={(event) => change("SEL_TypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_SaisieEmpreinte"] === 'true'} onChange={(event) => change("INT_SaisieEmpreinte", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"*Date"}</span>
          <input value={values["SAI_Dateapport"] ?? ''} onChange={(event) => change("SAI_Dateapport", event.target.value)} />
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
        <button type="button" onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" onClick={() => void btnDetail()}>
          {"Détail des messages"}
        </button>
        <button type="button" onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
