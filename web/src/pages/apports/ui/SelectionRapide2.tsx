import { useEffect, useState } from 'react';
import { typeApporteurGateway } from '../../../entities/type-apporteur';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_SR_Apports (« Sélection rapide %1 »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SelectionRapide2() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const typeApporteur = useGateway(typeApporteurGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/type_apporteur", () => typeApporteur.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function selectionApporteurs() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTeurs_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-apporteurs");
  }

  async function selectionSiteDApport() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_SITES_DISTILLERIE_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-sites-apporteurs");
  }

  async function selectionDistillerieDeLApporteur() {
    // À reprendre : appel Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_SITES_DISTILLERIE_Modal
    // À reprendre : appel SQL.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Gere_cocheOnglet
    navigate("liste-des-sites-apporteurs");
  }

  async function simulation() {
    // À reprendre : appel Simuler
    setMessage("« Simulation » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_SR_Apports/Applique_Filtre_A_Liste/R1] si PAS (sFiltre <> "") → le message « Aucun enregistrement ne correspond à cette sélection. » est affiché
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
    <section className="screen" data-ecran={"Fen_SR_Apports"}>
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
          <input type="checkbox" data-testid={"Int_APPORTEURS"} checked={values["Int_APPORTEURS"] === 'true'} onChange={(event) => change("Int_APPORTEURS", String(event.target.checked))} />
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
          <input type="checkbox" data-testid={"Int_SITE"} checked={values["Int_SITE"] === 'true'} onChange={(event) => change("Int_SITE", String(event.target.checked))} />
          {"Interrupteur"}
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
          <input type="checkbox" data-testid={"Int_DISTILLERIEAPPORTEUR"} checked={values["Int_DISTILLERIEAPPORTEUR"] === 'true'} onChange={(event) => change("Int_DISTILLERIEAPPORTEUR", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_3"} checked={values["Int_Ens_3"] === 'true'} onChange={(event) => change("Int_Ens_3", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_4"} checked={values["Int_Ens_4"] === 'true'} onChange={(event) => change("Int_Ens_4", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_TousMLV"} checked={values["INT_TousMLV"] === 'true'} onChange={(event) => change("INT_TousMLV", String(event.target.checked))} />
          {"Interrupteur"}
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
        <label className="field">
          <span>{"Identifiant de PRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"COL_Sel"} checked={values["COL_Sel"] === 'true'} onChange={(event) => change("COL_Sel", String(event.target.checked))} />
          {"Sel."}
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de TYPE_APPORTEUR"}</span>
          <input data-testid={"IDTYPE_APPORTEUR"} value={values["IDTYPE_APPORTEUR"] ?? ''} onChange={(event) => change("IDTYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"COL_Sel"} checked={values["COL_Sel"] === 'true'} onChange={(event) => change("COL_Sel", String(event.target.checked))} />
          {"Sel."}
        </label>
        <label className="field">
          <span>{"Type apporteur"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Du"}</span>
          <input data-testid={"SAI_DateDu"} value={values["SAI_DateDu"] ?? ''} onChange={(event) => change("SAI_DateDu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au"}</span>
          <input data-testid={"SAI_DateAu"} value={values["SAI_DateAu"] ?? ''} onChange={(event) => change("SAI_DateAu", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_5"} checked={values["Int_Ens_5"] === 'true'} onChange={(event) => change("Int_Ens_5", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_6"} checked={values["Int_Ens_6"] === 'true'} onChange={(event) => change("Int_Ens_6", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Ens_7"} checked={values["Int_Ens_7"] === 'true'} onChange={(event) => change("Int_Ens_7", String(event.target.checked))} />
          {"Interrupteur"}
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
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionApporteurs()}>
          {"Sélection apporteurs"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSiteDApport()}>
          {"Sélection site d'apport"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionDistillerieDeLApporteur()}>
          {"Sélection Distillerie de l'apporteur"}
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
