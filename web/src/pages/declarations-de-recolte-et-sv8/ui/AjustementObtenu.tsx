import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_AjustementObtenu_SV8 (« Ajustement obtenu »), lot L10 — Déclarations de récolte et SV8.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function AjustementObtenu() {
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
    // Règle d'origine : [FEN_AjustementObtenu_SV8/RAD_VALIDE/R1] si ouinon("Valider l'ajustement saisi ?") <> Oui → le message « Valider l'ajustement saisi ? » est affiché
    // À reprendre : dialogue ouinon
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R1] si monApporteurApure = Null → le message « Il faut sélectionner un apporteur qui apure » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R2] si monApporteurnonApure = Null → le message « Il faut sélectionner un apporteur qui n'apure pas » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R3] si monApporteurApure:m_IDAPPORTEURS = monApporteurNonApure:m_IDAPPORTEURS → le message « L'apporteur receveur est le même que l'apporteur donneur » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R4] si mAtransferer > mAffectable → le message « [sLibLigne] : Valeur à transférer supérieure à l'affectable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R5] si mAtransferer > mDispo → le message « [sLibLigne] : Valeur à transférer supérieure à l'attribuable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R6] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rALCP_total → le message « L'alcool obtenu serait supérieur à l'alcool puissance ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R7] si :monApporteurApure:rALCObtenu_total - :rTransfereTotal < :monApporteurApure:rSV8 → le message « L'apporteur qui apure n'apurerait plus ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R8] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8 → le message « L'apporteur pourra apurer ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R9] si PAS (:monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8) → le message « L'apporteur n'apurera pas ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R10] si PAS bSaisie → le message « Aucune valeur n'a été saisie! » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R1] si monApporteurApure = Null → le message « Il faut sélectionner un apporteur qui apure » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R2] si monApporteurnonApure = Null → le message « Il faut sélectionner un apporteur qui n'apure pas » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R3] si monApporteurApure:m_IDAPPORTEURS = monApporteurNonApure:m_IDAPPORTEURS → le message « L'apporteur receveur est le même que l'apporteur donneur » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R4] si mAtransferer > mAffectable → le message « [sLibLigne] : Valeur à transférer supérieure à l'affectable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R5] si mAtransferer > mDispo → le message « [sLibLigne] : Valeur à transférer supérieure à l'attribuable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R6] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rALCP_total → le message « L'alcool obtenu serait supérieur à l'alcool puissance ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R7] si :monApporteurApure:rALCObtenu_total - :rTransfereTotal < :monApporteurApure:rSV8 → le message « L'apporteur qui apure n'apurerait plus ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R8] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8 → le message « L'apporteur pourra apurer ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R9] si PAS (:monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8) → le message « L'apporteur n'apurera pas ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R10] si PAS bSaisie → le message « Aucune valeur n'a été saisie! » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R1] si monApporteurApure = Null → le message « Il faut sélectionner un apporteur qui apure » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R2] si monApporteurnonApure = Null → le message « Il faut sélectionner un apporteur qui n'apure pas » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R3] si monApporteurApure:m_IDAPPORTEURS = monApporteurNonApure:m_IDAPPORTEURS → le message « L'apporteur receveur est le même que l'apporteur donneur » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R4] si mAtransferer > mAffectable → le message « [sLibLigne] : Valeur à transférer supérieure à l'affectable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R5] si mAtransferer > mDispo → le message « [sLibLigne] : Valeur à transférer supérieure à l'attribuable » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R6] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rALCP_total → le message « L'alcool obtenu serait supérieur à l'alcool puissance ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R7] si :monApporteurApure:rALCObtenu_total - :rTransfereTotal < :monApporteurApure:rSV8 → le message « L'apporteur qui apure n'apurerait plus ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R8] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8 → le message « L'apporteur pourra apurer ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R9] si PAS (:monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8) → le message « L'apporteur n'apurera pas ! » est affiché
    // Règle d'origine : [clAjustementObtenuApporteur/Controler/R10] si PAS bSaisie → le message « Aucune valeur n'a été saisie! » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_AjustementObtenu_SV8"}>
      <h1>{"Ajustement obtenu"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Libelle"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"<Aucun>"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Libelle"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"<Aucun>"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SV8"}</span>
          <input data-testid={"SAI_SV8Apure"} value={values["SAI_SV8Apure"] ?? ''} onChange={(event) => change("SAI_SV8Apure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SV8"}</span>
          <input data-testid={"SAI_SV8NonApure"} value={values["SAI_SV8NonApure"] ?? ''} onChange={(event) => change("SAI_SV8NonApure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lies"}</span>
          <input data-testid={"SAI_ALCP_LnonAp"} value={values["SAI_ALCP_LnonAp"] ?? ''} onChange={(event) => change("SAI_ALCP_LnonAp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marcs"}</span>
          <input data-testid={"SAI_ALCP_MnonAp"} value={values["SAI_ALCP_MnonAp"] ?? ''} onChange={(event) => change("SAI_ALCP_MnonAp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool total"}</span>
          <input data-testid={"SAI_ALCP_totalnonAp"} value={values["SAI_ALCP_totalnonAp"] ?? ''} onChange={(event) => change("SAI_ALCP_totalnonAp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Vins"}</span>
          <input data-testid={"SAI_ALCP_VnonAp"} value={values["SAI_ALCP_VnonAp"] ?? ''} onChange={(event) => change("SAI_ALCP_VnonAp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_L"}</span>
          <input data-testid={"rALCObtenu_LNonApp"} value={values["rALCObtenu_LNonApp"] ?? ''} onChange={(event) => change("rALCObtenu_LNonApp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_M"}</span>
          <input data-testid={"rALCObtenu_MNonApp"} value={values["rALCObtenu_MNonApp"] ?? ''} onChange={(event) => change("rALCObtenu_MNonApp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_total"}</span>
          <input data-testid={"rALCObtenu_totalNonApp"} value={values["rALCObtenu_totalNonApp"] ?? ''} onChange={(event) => change("rALCObtenu_totalNonApp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_V"}</span>
          <input data-testid={"rALCObtenu_VNonApp"} value={values["rALCObtenu_VNonApp"] ?? ''} onChange={(event) => change("rALCObtenu_VNonApp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Manquant"}</span>
          <input data-testid={"rDiffObtenu_SV8NonApp"} value={values["rDiffObtenu_SV8NonApp"] ?? ''} onChange={(event) => change("rDiffObtenu_SV8NonApp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lies"}</span>
          <input data-testid={"rALCP_LApu"} value={values["rALCP_LApu"] ?? ''} onChange={(event) => change("rALCP_LApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marcs"}</span>
          <input data-testid={"rALCP_MApu"} value={values["rALCP_MApu"] ?? ''} onChange={(event) => change("rALCP_MApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool total"}</span>
          <input data-testid={"rALCP_totalApu"} value={values["rALCP_totalApu"] ?? ''} onChange={(event) => change("rALCP_totalApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Vins"}</span>
          <input data-testid={"rALCP_VApu"} value={values["rALCP_VApu"] ?? ''} onChange={(event) => change("rALCP_VApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_L"}</span>
          <input data-testid={"rALCObtenu_LApu"} value={values["rALCObtenu_LApu"] ?? ''} onChange={(event) => change("rALCObtenu_LApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_M"}</span>
          <input data-testid={"rALCObtenu_MApu"} value={values["rALCObtenu_MApu"] ?? ''} onChange={(event) => change("rALCObtenu_MApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_total"}</span>
          <input data-testid={"rALCObtenu_totalApu"} value={values["rALCObtenu_totalApu"] ?? ''} onChange={(event) => change("rALCObtenu_totalApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"rALCObtenu_V"}</span>
          <input data-testid={"rALCObtenu_VApu"} value={values["rALCObtenu_VApu"] ?? ''} onChange={(event) => change("rALCObtenu_VApu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Utilisable"}</span>
          <input data-testid={"rDiffObtenu_SV8apu"} value={values["rDiffObtenu_SV8apu"] ?? ''} onChange={(event) => change("rDiffObtenu_SV8apu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"nIdsite"} value={values["nIdsite"] ?? ''} onChange={(event) => change("nIdsite", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"M/ L /V"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"sTypeMLV"} value={values["sTypeMLV"] ?? ''} onChange={(event) => change("sTypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Puissance"}</span>
          <input data-testid={"rALCPNonApure"} value={values["rALCPNonApure"] ?? ''} onChange={(event) => change("rALCPNonApure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Obtenu"}</span>
          <input data-testid={"rObtenuNonApure"} value={values["rObtenuNonApure"] ?? ''} onChange={(event) => change("rObtenuNonApure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Puissance"}</span>
          <input data-testid={"rALCPApure"} value={values["rALCPApure"] ?? ''} onChange={(event) => change("rALCPApure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Obtenu"}</span>
          <input data-testid={"rObtenuApure"} value={values["rObtenuApure"] ?? ''} onChange={(event) => change("rObtenuApure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Attribuable"}</span>
          <input data-testid={"rDispo"} value={values["rDispo"] ?? ''} onChange={(event) => change("rDispo", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A transférer"}</span>
          <input data-testid={"rAtransfere"} value={values["rAtransfere"] ?? ''} onChange={(event) => change("rAtransfere", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Affectable"}</span>
          <input data-testid={"rAffectable"} value={values["rAffectable"] ?? ''} onChange={(event) => change("rAffectable", event.target.value)} />
        </label>
        <label className="field">
          <span>{"En cours :"}</span>
          <input data-testid={"rManquantEnCours"} value={values["rManquantEnCours"] ?? ''} onChange={(event) => change("rManquantEnCours", event.target.value)} />
        </label>
        <label className="field">
          <span>{"En cours :"}</span>
          <input data-testid={"rUtilisableEnCours"} value={values["rUtilisableEnCours"] ?? ''} onChange={(event) => change("rUtilisableEnCours", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Tous"} checked={values["INT_Tous"] === 'true'} onChange={(event) => change("INT_Tous", String(event.target.checked))} />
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
