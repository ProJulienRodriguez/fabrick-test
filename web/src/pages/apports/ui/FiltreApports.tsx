import { useEffect, useState } from 'react';
import { typeApporteurGateway } from '../../../entities/type-apporteur';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FENPopup_FiltreApports (« FENPopup_FiltreApports »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FiltreApports() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const typeApporteur = useGateway(typeApporteurGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/type_apporteur", () => typeApporteur.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function valider() {
    // À reprendre : appel Valider_Filtre
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function rAZ() {
    // À reprendre : appel monFiltreLocal:RAZ_Filtre
    // À reprendre : appel afficher_Filtre
    setMessage("« R.A.Z. » : à réaliser.");
  }

  async function btnSelection() {
    // À reprendre : appel Selectionner_SurListe
    navigate("liste-des-types-d-apport");
  }

  async function importerDepuisLaListe() {
    // À reprendre : appel Recuperer_SelectionFenListe
    setMessage("« Importer depuis la liste » : à réaliser.");
  }

  async function mctxActualiserListe() {
    setMessage("« MCTX_ActualiserListe » : à réaliser.");
  }

  async function btnSelection2() {
    // À reprendre : appel Selectionner_SurListe
    navigate("liste-des-types-d-apport");
  }

  async function importerDepuisLaListe2() {
    // À reprendre : appel Recuperer_SelectionFenListe
    setMessage("« Importer depuis la liste » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FENPopup_FiltreApports"}>
      <h1>{"FENPopup_FiltreApports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Distillerie de l'apporteur"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"COL_Sel"} checked={values["COL_Sel"] === 'true'} onChange={(event) => change("COL_Sel", String(event.target.checked))} />
          {"Sel."}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Marcs"} checked={values["INT_Marcs"] === 'true'} onChange={(event) => change("INT_Marcs", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Lies"} checked={values["INT_Lies"] === 'true'} onChange={(event) => change("INT_Lies", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Vins"} checked={values["INT_Vins"] === 'true'} onChange={(event) => change("INT_Vins", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_fluides"} checked={values["INT_fluides"] === 'true'} onChange={(event) => change("INT_fluides", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Solides"} checked={values["INT_Solides"] === 'true'} onChange={(event) => change("INT_Solides", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_TousMLV"} checked={values["INT_TousMLV"] === 'true'} onChange={(event) => change("INT_TousMLV", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Identifiant de TYPE_APPORTEUR"}</span>
          <input data-testid={"IDTYPE_APPORTEUR"} value={values["IDTYPE_APPORTEUR"] ?? ''} onChange={(event) => change("IDTYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apporteur"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"COL_Sel"} checked={values["COL_Sel"] === 'true'} onChange={(event) => change("COL_Sel", String(event.target.checked))} />
          {"Sel."}
        </label>
        <label className="field">
          <span>{"Du"}</span>
          <input data-testid={"SAI_DateDu"} value={values["SAI_DateDu"] ?? ''} onChange={(event) => change("SAI_DateDu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au"}</span>
          <input data-testid={"SAI_DateAu"} value={values["SAI_DateAu"] ?? ''} onChange={(event) => change("SAI_DateAu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Fictif"} value={values["Sel_Fictif"] ?? ''} onChange={(event) => change("Sel_Fictif", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BtnRAZFiltre"} onClick={() => void rAZ()}>
          {"R.A.Z."}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void btnSelection()}>
          {"BTN_Selection"}
        </button>
        <button type="button" data-testid={"BTN_ImportListe"} onClick={() => void importerDepuisLaListe()}>
          {"Importer depuis la liste"}
        </button>
        <button type="button" data-testid={"MCTX_ActualiserListe"} onClick={() => void mctxActualiserListe()}>
          {"MCTX_ActualiserListe"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void btnSelection2()}>
          {"BTN_Selection"}
        </button>
        <button type="button" data-testid={"BTN_ImportListe"} onClick={() => void importerDepuisLaListe2()}>
          {"Importer depuis la liste"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
