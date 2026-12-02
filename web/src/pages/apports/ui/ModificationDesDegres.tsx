import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Modification des degrés (« Modification des degrés »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ModificationDesDegres() {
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

  async function appliquer() {
    // Règle d'origine : [APP-R50] si TableSelect(Table_REQ_ApportSaisieDegres) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [COM-R6] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [COM-R12] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : appel Affecter_Degre_Selection
    setMessage("« Appliquer » : à réaliser.");
  }

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    setMessage("« Valider » : à réaliser.");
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
    <section className="screen" data-page={"modification-des-degres"}>
      <h1>{"Modification des degrés"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de APPORTS"}</span>
          <input value={values["COL_IDAPPORTS"] ?? ''} onChange={(event) => change("COL_IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          <input value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'apport"}</span>
          <input value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["RAISON_SOCIALE_APPORTEUR"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Grp."}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["CODE_Groupement"] ?? ''} onChange={(event) => change("CODE_Groupement", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Groupement"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["RAISON_SOCIALE_Groupement"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_Groupement", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type d'apport"}</span>
          <input value={values["LIBELLE_APPORT_TYPE"] ?? ''} onChange={(event) => change("LIBELLE_APPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type produit"}</span>
          <input value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analyse"}
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input value={values["COL_DEGRE"] ?? ''} onChange={(event) => change("COL_DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DegreOrgine"}</span>
          <input value={values["COL_DegreOrgine"] ?? ''} onChange={(event) => change("COL_DegreOrgine", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input value={values["COL_PoidsNet"] ?? ''} onChange={(event) => change("COL_PoidsNet", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input value={values["COL_Volume"] ?? ''} onChange={(event) => change("COL_Volume", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool"}</span>
          <input value={values["COL_ALCP"] ?? ''} onChange={(event) => change("COL_ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ALCPOrigine"}</span>
          <input value={values["COL_ALCPOrigine"] ?? ''} onChange={(event) => change("COL_ALCPOrigine", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lieu de transfert"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["COL_SiteDest"] ?? ''} onChange={(event) => change("COL_SiteDest", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type produit"}</span>
          <input value={values["TypeMLV_TEXTE"] ?? ''} onChange={(event) => change("TypeMLV_TEXTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°CVI (EVV)"}</span>
          <input value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_MasquerDegre"] === 'true'} onChange={(event) => change("INT_MasquerDegre", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_MasquerAnalyse"] === 'true'} onChange={(event) => change("INT_MasquerAnalyse", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Appliquer le degré ci-contre à tous les éléments sélectionnés de la table"}</span>
          <input value={values["SAI_Degre"] ?? ''} onChange={(event) => change("SAI_Degre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel_Fictif"] ?? ''} onChange={(event) => change("Sel_Fictif", event.target.value)}>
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
        <button type="button" onClick={() => void appliquer()}>
          {"Appliquer"}
        </button>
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
