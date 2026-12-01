import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche Famille d'apport (« Fiche Famille d'apport »), lot L14 — Produits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesFamillesDApportFiche() {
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
    // Règle d'origine : [COM-R9] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R10] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R19] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R20] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R21] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R22] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : appel Modifier
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  return (
    <Dialogue titre={"Fiche Famille d'apport"} onFermer={fermer} actions={null}>
    <section className="screen" data-page={"liste-des-familles-d-apport-fiche"}>
      <h1>{"Fiche Famille d'apport"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"*Code"}</span>
          <input value={values["CODE"] ?? ''} onChange={(event) => change("CODE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Libellé"}</span>
          <input value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apuration du contrat sur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_Apuration"] ?? ''} onChange={(event) => change("SEL_Apuration", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["CVOL"] === 'true'} onChange={(event) => change("CVOL", String(event.target.checked))} />
          {"CVOL"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["CDEG"] === 'true'} onChange={(event) => change("CDEG", String(event.target.checked))} />
          {"CDEG"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["CALC"] === 'true'} onChange={(event) => change("CALC", String(event.target.checked))} />
          {"CALC"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["ABRUT"] === 'true'} onChange={(event) => change("ABRUT", String(event.target.checked))} />
          {"ABRUT"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["ATARE"] === 'true'} onChange={(event) => change("ATARE", String(event.target.checked))} />
          {"ATARE"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["ANET"] === 'true'} onChange={(event) => change("ANET", String(event.target.checked))} />
          {"ANET"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["AVOL"] === 'true'} onChange={(event) => change("AVOL", String(event.target.checked))} />
          {"AVOL"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["ADEGRE"] === 'true'} onChange={(event) => change("ADEGRE", String(event.target.checked))} />
          {"ADEGRE"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["AALC"] === 'true'} onChange={(event) => change("AALC", String(event.target.checked))} />
          {"AALC"}
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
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
        <button type="button" onClick={() => void premier()}>
          {"Premier"}
        </button>
        <button type="button" onClick={() => void precedent()}>
          {"Precedent"}
        </button>
        <button type="button" onClick={() => void imprimer()}>
          {"Imprimer"}
        </button>
        <button type="button" onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" onClick={() => void dernier()}>
          {"Dernier"}
        </button>
        <button type="button" onClick={() => void nouveauIns()}>
          {"Nouveau (Ins.)"}
        </button>
        <button type="button" onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" onClick={() => void okF5()}>
          {"OK (F5)"}
        </button>
        <button type="button" onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
