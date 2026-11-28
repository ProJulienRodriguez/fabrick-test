import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_BANQUES (« Fiche banques »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesBanquesFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_compteurjdb", () => sysCompteurJDB.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function premier() {
    // À reprendre : appel Premier
    setMessage("« Premier » : à réaliser.");
  }

  async function precedent() {
    // À reprendre : appel Precedent
    setMessage("« Precedent » : à réaliser.");
  }

  async function imprimer() {
    // À reprendre : dialogue info
    // À reprendre : appel RADImprime
    setMessage("« Imprimer » : à réaliser.");
  }

  async function suivant() {
    // À reprendre : appel Suivant
    setMessage("« Suivant » : à réaliser.");
  }

  async function dernier() {
    // À reprendre : appel Dernier
    setMessage("« Dernier » : à réaliser.");
  }

  async function nouveauIns() {
    // À reprendre : appel Validation_Creation_Cascade
    setMessage("« Nouveau (Ins.) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel Annulation
    setMessage("« Fermer » : à réaliser.");
  }

  async function okF5() {
    // À reprendre : appel Validation
    setMessage("« OK (F5) » : à réaliser.");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R1] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R2] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R3] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R4] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : appel Modifier
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  async function cpEtVille() {
    setMessage("« * CP et Ville : » : à réaliser.");
  }

  return (
    <Dialogue titre={"Fiche banques"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_BANQUES"}>
      <h1>{"Fiche banques"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Titulaire du compte :"}</span>
          <input data-testid={"T4RIBTITU"} value={values["T4RIBTITU"] ?? ''} onChange={(event) => change("T4RIBTITU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° ordre :"}</span>
          <input data-testid={"T4RIBNO"} value={values["T4RIBNO"] ?? ''} onChange={(event) => change("T4RIBNO", event.target.value)} />
        </label>
        <label className="field">
          <span>{"RUM"}</span>
          <input data-testid={"T4RUM"} value={values["T4RUM"] ?? ''} onChange={(event) => change("T4RUM", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"T4FRST"} checked={values["T4FRST"] === 'true'} onChange={(event) => change("T4FRST", String(event.target.checked))} />
          {"T4FRST"}
        </label>
        <label className="field">
          <span>{"Nom banque :"}</span>
          <input data-testid={"T4RIBNOMBANQ"} value={values["T4RIBNOMBANQ"] ?? ''} onChange={(event) => change("T4RIBNOMBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de compte :"}</span>
          <input data-testid={"T4RIBCPTE"} value={values["T4RIBCPTE"] ?? ''} onChange={(event) => change("T4RIBCPTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse banque :"}</span>
          <input data-testid={"T4RIBADRBANQ"} value={values["T4RIBADRBANQ"] ?? ''} onChange={(event) => change("T4RIBADRBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code banque :"}</span>
          <input data-testid={"T4RIBBANQ"} value={values["T4RIBBANQ"] ?? ''} onChange={(event) => change("T4RIBBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code guichet :"}</span>
          <input data-testid={"T4RIBGUI"} value={values["T4RIBGUI"] ?? ''} onChange={(event) => change("T4RIBGUI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date RUM"}</span>
          <input data-testid={"T4RUMDATE"} value={values["T4RUMDATE"] ?? ''} onChange={(event) => change("T4RUMDATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Clé R.I.B. :"}</span>
          <input data-testid={"T4RIBCLE"} value={values["T4RIBCLE"] ?? ''} onChange={(event) => change("T4RIBCLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: Branch Code"}</span>
          <input data-testid={"T4BICBranchCode"} value={values["T4BICBranchCode"] ?? ''} onChange={(event) => change("T4BICBranchCode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC : Localisation"}</span>
          <input data-testid={"T4BICLocalisation"} value={values["T4BICLocalisation"] ?? ''} onChange={(event) => change("T4BICLocalisation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: Code Pays"}</span>
          <input data-testid={"T4BICCodeIsoPays"} value={values["T4BICCodeIsoPays"] ?? ''} onChange={(event) => change("T4BICCodeIsoPays", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN: Clé"}</span>
          <input data-testid={"T4IBANCle"} value={values["T4IBANCle"] ?? ''} onChange={(event) => change("T4IBANCle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: code banque"}</span>
          <input data-testid={"T4BICCodeBANQ"} value={values["T4BICCodeBANQ"] ?? ''} onChange={(event) => change("T4BICCodeBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN : Code Pays"}</span>
          <input data-testid={"T4IBANCodePays"} value={values["T4IBANCodePays"] ?? ''} onChange={(event) => change("T4IBANCodePays", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN: BBAN"}</span>
          <input data-testid={"T4IBANBBAN"} value={values["T4IBANBBAN"] ?? ''} onChange={(event) => change("T4IBANBBAN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN : BBAN"}</span>
          <input data-testid={"SAI_BBAN"} value={values["SAI_BBAN"] ?? ''} onChange={(event) => change("SAI_BBAN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° cpte comptable :"}</span>
          <input data-testid={"NUM_CPT"} value={values["NUM_CPT"] ?? ''} onChange={(event) => change("NUM_CPT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Journal comptable :"}</span>
          <input data-testid={"CODE_JOURNAL_CPT"} value={values["CODE_JOURNAL_CPT"] ?? ''} onChange={(event) => change("CODE_JOURNAL_CPT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Préfixe comptable"}</span>
          <input data-testid={"PREFIXE_CPT"} value={values["PREFIXE_CPT"] ?? ''} onChange={(event) => change("PREFIXE_CPT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Compteur comptable"}</span>
          <input data-testid={"COMPTEUR_CPT"} value={values["COMPTEUR_CPT"] ?? ''} onChange={(event) => change("COMPTEUR_CPT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input data-testid={"FicheMere_DateMaj"} value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Pays :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CBO_Pays"} value={values["CBO_Pays"] ?? ''} onChange={(event) => change("CBO_Pays", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"COMBO_ZCODESPOSTAUX"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_ZCODESPOSTAUX"} value={values["COMBO_ZCODESPOSTAUX"] ?? ''} onChange={(event) => change("COMBO_ZCODESPOSTAUX", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_CODEPOSTAL"}</span>
          <input data-testid={"SAI_CODEPOSTAL"} value={values["SAI_CODEPOSTAL"] ?? ''} onChange={(event) => change("SAI_CODEPOSTAL", event.target.value)} />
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
        <button type="button" data-testid={"Premier"} onClick={() => void premier()}>
          {"Premier"}
        </button>
        <button type="button" data-testid={"Precedent"} onClick={() => void precedent()}>
          {"Precedent"}
        </button>
        <button type="button" data-testid={"Btn_Imprimer_Fiche"} onClick={() => void imprimer()}>
          {"Imprimer"}
        </button>
        <button type="button" data-testid={"Suivant"} onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" data-testid={"Dernier"} onClick={() => void dernier()}>
          {"Dernier"}
        </button>
        <button type="button" data-testid={"Creation_Suivante"} onClick={() => void nouveauIns()}>
          {"Nouveau (Ins.)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan2"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void okF5()}>
          {"OK (F5)"}
        </button>
        <button type="button" data-testid={"Btn_Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"* CP et Ville :"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
