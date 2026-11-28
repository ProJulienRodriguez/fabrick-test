import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_TRANSPORTEURS (« Fiche transporteur »), lot L7 — Tiers et pays.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesTransporteursFiche() {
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

  async function cpEtVille() {
    setMessage("« CP et Ville : » : à réaliser.");
  }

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

  return (
    <Dialogue titre={"Fiche transporteur"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_TRANSPORTEURS"}>
      <h1>{"Fiche transporteur"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Raison sociale :"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom :"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom :"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1 :"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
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
        <label className="field">
          <span>{"Téléphone 1 :"}</span>
          <input data-testid={"TELEPHONE1"} value={values["TELEPHONE1"] ?? ''} onChange={(event) => change("TELEPHONE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2 :"}</span>
          <input data-testid={"TELEPHONE2"} value={values["TELEPHONE2"] ?? ''} onChange={(event) => change("TELEPHONE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone Portable :"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie :"}</span>
          <input data-testid={"TELECOPIE"} value={values["TELECOPIE"] ?? ''} onChange={(event) => change("TELECOPIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EMail :"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site internet :"}</span>
          <input data-testid={"ADRESSESITE"} value={values["ADRESSESITE"] ?? ''} onChange={(event) => change("ADRESSESITE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FACTRS"} checked={values["FACTRS"] === 'true'} onChange={(event) => change("FACTRS", String(event.target.checked))} />
          {"FACTRS"}
        </label>
        <label className="field">
          <span>{"* Code :"}</span>
          <input data-testid={"CODE"} value={values["CODE"] ?? ''} onChange={(event) => change("CODE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observations :"}</span>
          <input data-testid={"OBSERVATIONS"} value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pays :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"PAYS"} value={values["PAYS"] ?? ''} onChange={(event) => change("PAYS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro TVA"}</span>
          <input data-testid={"NUM_TVA"} value={values["NUM_TVA"] ?? ''} onChange={(event) => change("NUM_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input data-testid={"FicheMere_DateMaj"} value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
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
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"CP et Ville :"}
        </button>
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
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
