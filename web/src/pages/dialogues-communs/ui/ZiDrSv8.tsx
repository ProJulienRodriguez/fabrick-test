import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';

/**
 * Écran d'origine ZI_DR_SV8 (« ZI_DR_SV8 »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ZiDrSv8() {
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

  async function retour() {
    // À reprendre : appel AFFICHE_DR
    setMessage("« Retour » : à réaliser.");
  }

  async function voir() {
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // À reprendre : modification DECLARATION_RECOLTE (ligne ou valeurs à déterminer)
    // À reprendre : création DECLARATION_RECOLTE (ligne ou valeurs à déterminer)
    // À reprendre : suppression SV8_VOLUME (ligne ou valeurs à déterminer)
    // À reprendre : création SV8_VOLUME (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel VALIDE_SAISIE_DR
    // À reprendre : appel AFFICHE_DETAIL_SV8
    setMessage("« Voir » : à réaliser.");
  }

  async function supp() {
    // À reprendre : suppression DECLARATION_RECOLTE (ligne ou valeurs à déterminer)
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel ZErreurBlocage
    // À reprendre : appel hsupprime
    setMessage("« Supp » : à réaliser.");
  }

  async function supp2() {
    // À reprendre : dialogue ouinon
    setMessage("« Supp » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"ZI_DR_SV8"}>
      <h1>{"ZI_DR_SV8"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IDSV8_VOLUME"}</span>
          <input data-testid={"IDSV8_VOLUME"} value={values["IDSV8_VOLUME"] ?? ''} onChange={(event) => change("IDSV8_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"Campagne"} value={values["Campagne"] ?? ''} onChange={(event) => change("Campagne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"hectos"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux"}</span>
          <input data-testid={"TAUX"} value={values["TAUX"] ?? ''} onChange={(event) => change("TAUX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool à livrer"}</span>
          <input data-testid={"ALCLIV"} value={values["ALCLIV"] ?? ''} onChange={(event) => change("ALCLIV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSV8_PRODUIT"} value={values["IDSV8_PRODUIT"] ?? ''} onChange={(event) => change("IDSV8_PRODUIT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"hectos totaux"}</span>
          <input data-testid={"VOLUME_TOTAL"} value={values["VOLUME_TOTAL"] ?? ''} onChange={(event) => change("VOLUME_TOTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_APPORTEUR_SV8"} value={values["CODE_APPORTEUR_SV8"] ?? ''} onChange={(event) => change("CODE_APPORTEUR_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISON_SOCIALE_SV8"} value={values["RAISON_SOCIALE_SV8"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CVI"}</span>
          <input data-testid={"CVI"} value={values["CVI"] ?? ''} onChange={(event) => change("CVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de DECLARATION_RECOLTE"}</span>
          <input data-testid={"IDDECLARATION_RECOLTE"} value={values["IDDECLARATION_RECOLTE"] ?? ''} onChange={(event) => change("IDDECLARATION_RECOLTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"IDAPPORTEURS_DECLARATION"} value={values["IDAPPORTEURS_DECLARATION"] ?? ''} onChange={(event) => change("IDAPPORTEURS_DECLARATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume récolté"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume SV8"}</span>
          <input data-testid={"VOLUME_SV8"} value={values["VOLUME_SV8"] ?? ''} onChange={(event) => change("VOLUME_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RS"} value={values["RS"] ?? ''} onChange={(event) => change("RS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODEAPPORTEUR"} value={values["CODEAPPORTEUR"] ?? ''} onChange={(event) => change("CODEAPPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Surface"}</span>
          <input data-testid={"SURFACE"} value={values["SURFACE"] ?? ''} onChange={(event) => change("SURFACE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Rdt hl/ha"}</span>
          <input data-testid={"RENDEMENT"} value={values["RENDEMENT"] ?? ''} onChange={(event) => change("RENDEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool en franchise"}</span>
          <input data-testid={"ALCOOL_EN_FRANCHISE"} value={values["ALCOOL_EN_FRANCHISE"] ?? ''} onChange={(event) => change("ALCOOL_EN_FRANCHISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8"}</span>
          <input data-testid={"ALCOOL_SV8"} value={values["ALCOOL_SV8"] ?? ''} onChange={(event) => change("ALCOOL_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Rdt kg/hl"}</span>
          <input data-testid={"RENDEMENT_KG_HL"} value={values["RENDEMENT_KG_HL"] ?? ''} onChange={(event) => change("RENDEMENT_KG_HL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODEAPPORTEUR"}</span>
          <input data-testid={"CVI"} value={values["CVI"] ?? ''} onChange={(event) => change("CVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies ligne 16"}</span>
          <input data-testid={"VOLUMES_LIES"} value={values["VOLUMES_LIES"] ?? ''} onChange={(event) => change("VOLUMES_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur groupement"}</span>
          <input data-testid={"GROUPEMENT"} value={values["GROUPEMENT"] ?? ''} onChange={(event) => change("GROUPEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool apporté ailleurs"}</span>
          <input data-testid={"ALCOOL_APPORTE_AILLEURS"} value={values["ALCOOL_APPORTE_AILLEURS"] ?? ''} onChange={(event) => change("ALCOOL_APPORTE_AILLEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids bon de livraison"}</span>
          <input data-testid={"POIDSBONLIVRAISON"} value={values["POIDSBONLIVRAISON"] ?? ''} onChange={(event) => change("POIDSBONLIVRAISON", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids estimé"}</span>
          <input data-testid={"POIDSESTIME"} value={values["POIDSESTIME"] ?? ''} onChange={(event) => change("POIDSESTIME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone Viticole :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_ZONE_VITICOLE"} value={values["CMB_ZONE_VITICOLE"] ?? ''} onChange={(event) => change("CMB_ZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Campagne :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Campagne"} value={values["Cmb_Campagne"] ?? ''} onChange={(event) => change("Cmb_Campagne", event.target.value)}>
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
        <button type="button" data-testid={"Retour1"} onClick={() => void retour()}>
          {"Retour"}
        </button>
        <button type="button" data-testid={"DETAIL_SV8"} onClick={() => void voir()}>
          {"Voir"}
        </button>
        <button type="button" data-testid={"Supp_DECLARATION"} onClick={() => void supp()}>
          {"Supp"}
        </button>
        <button type="button" data-testid={"Supp_SV8"} onClick={() => void supp2()}>
          {"Supp"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
