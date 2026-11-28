import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_SR_Apporteurs (« Sélection rapide %1 »), lot L5 — Apporteurs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SelectionRapide() {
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

  async function selectionSurApporteurs() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTEURS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-apporteurs");
  }

  async function selectionHistoriquePartsSociales() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_PARTS_HISTORIQUE_MVT_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-de-l-historique-des-parts");
  }

  async function selectionApports() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTS_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-apports");
  }

  async function selectionRib() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_CCCAVET4_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-rib-iban");
  }

  async function simulation() {
    // À reprendre : appel Simuler
    setMessage("« Simulation » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_SR_Apporteurs/Applique_Filtre_A_Liste/R1] si PAS (sFiltre <> "") → le message « Aucun enregistrement ne correspond à cette sélection. » est affiché
    // À reprendre : dialogue ToastAffiche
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
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_SR_Apporteurs"}>
      <h1>{"Sélection rapide %1"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_1"} checked={values["Int_Ens_1"] === 'true'} onChange={(event) => change("Int_Ens_1", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_AvecEmail"} value={values["Sel_AvecEmail"] ?? ''} onChange={(event) => change("Sel_AvecEmail", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_2"} checked={values["Int_Ens_2"] === 'true'} onChange={(event) => change("Int_Ens_2", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Histo_CS"} checked={values["Int_Histo_CS"] === 'true'} onChange={(event) => change("Int_Histo_CS", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_3"} checked={values["Int_Ens_3"] === 'true'} onChange={(event) => change("Int_Ens_3", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_4"} checked={values["Int_Ens_4"] === 'true'} onChange={(event) => change("Int_Ens_4", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_APPORTS"} checked={values["Int_APPORTS"] === 'true'} onChange={(event) => change("Int_APPORTS", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_5"} checked={values["Int_Ens_5"] === 'true'} onChange={(event) => change("Int_Ens_5", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_RIB"} checked={values["Int_RIB"] === 'true'} onChange={(event) => change("Int_RIB", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Oui_Non"} value={values["Sel_Oui_Non"] ?? ''} onChange={(event) => change("Sel_Oui_Non", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SEL_Operateur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_Operateur"} value={values["SEL_Operateur"] ?? ''} onChange={(event) => change("SEL_Operateur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Inv_Sel"} checked={values["Int_Inv_Sel"] === 'true'} onChange={(event) => change("Int_Inv_Sel", String(event.target.checked))} />
          {"Interrupteur"}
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
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurApporteurs()}>
          {"Sélection sur apporteurs"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionHistoriquePartsSociales()}>
          {"Sélection historique parts sociales"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionApports()}>
          {"Sélection apports"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionRib()}>
          {"Sélection RIB"}
        </button>
        <button type="button" data-testid={"Btn_Simulation"} onClick={() => void simulation()}>
          {"Simulation"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
