import { useEffect, useState } from 'react';
import { sv8ZoneViticoleProduitGateway } from '../../../entities/sv8-zone-viticole-produit';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_ZONE_VITICOLE (« Fiche zone viticole »), lot L5 — Apporteurs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesZonesViticolesFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sv8ZoneViticoleProduit = useGateway(sv8ZoneViticoleProduitGateway);
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sv8_zone_viticole_produit", () => sv8ZoneViticoleProduit.list()], ["/sys_compteurjdb", () => sysCompteurJDB.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function ajouter() {
    // À reprendre : appel Ajouter_Selection
    setMessage("« Ajouter » : à réaliser.");
  }

  async function enlever() {
    // Règle d'origine : [Fiche_ZONE_VITICOLE/Supprimer_Selection/R1] si OuiNon("Supprimer ce enregistrement ?") <> Oui → le message « Supprimer ce enregistrement ? » est affiché
    // À reprendre : dialogue OuiNon
    // À reprendre : appel Supprimer_Selection
    setMessage("« Enlever » : à réaliser.");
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
    <Dialogue titre={"Fiche zone viticole"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_ZONE_VITICOLE"}>
      <h1>{"Fiche zone viticole"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Code :"}</span>
          <input data-testid={"CODE"} value={values["CODE"] ?? ''} onChange={(event) => change("CODE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Libellé :"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit SV8"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSV8_PRODUIT"} value={values["IDSV8_PRODUIT"] ?? ''} onChange={(event) => change("IDSV8_PRODUIT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone viticole"}</span>
          <input data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux"}</span>
          <input data-testid={"TAUX"} value={values["TAUX"] ?? ''} onChange={(event) => change("TAUX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone prodouane :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONEPRODOUANE"} value={values["IDZONEPRODOUANE"] ?? ''} onChange={(event) => change("IDZONEPRODOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"Btn_Ajouter_SOUS_ENTREPOSITAIRES"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Btn_EnleverSOUS_ENTREPOSITAIRES"} onClick={() => void enlever()}>
          {"Enlever"}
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
