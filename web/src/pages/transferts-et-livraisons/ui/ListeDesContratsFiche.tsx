import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_CONTRAT (« Fiche contrat »), lot L1 — Transferts et livraisons.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesContratsFiche() {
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

  return (
    <Dialogue titre={"Fiche contrat"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_CONTRAT"}>
      <h1>{"Fiche contrat"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_MC"} value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Apporteur :"}</span>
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
          <span>{"* Zone viticole :"}</span>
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
          <span>{"* Type de vin :"}</span>
          <input data-testid={"Saisie_MC"} value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Numéro de contrat :"}</span>
          <input data-testid={"SAI_NUMC"} value={values["SAI_NUMC"] ?? ''} onChange={(event) => change("SAI_NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date d'agrément"}</span>
          <input data-testid={"DATEC"} value={values["DATEC"] ?? ''} onChange={(event) => change("DATEC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input data-testid={"LIBELLE_ZONEVITI"} value={values["LIBELLE_ZONEVITI"] ?? ''} onChange={(event) => change("LIBELLE_ZONEVITI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Vin"}</span>
          <input data-testid={"LIBELLE_TYPEVIN"} value={values["LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D°max."}</span>
          <input data-testid={"DEGMAXI"} value={values["DEGMAXI"] ?? ''} onChange={(event) => change("DEGMAXI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Min."}</span>
          <input data-testid={"DEGMINI"} value={values["DEGMINI"] ?? ''} onChange={(event) => change("DEGMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLMin"}</span>
          <input data-testid={"VOLMin"} value={values["VOLMin"] ?? ''} onChange={(event) => change("VOLMin", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLMax"}</span>
          <input data-testid={"VOLMax"} value={values["VOLMax"] ?? ''} onChange={(event) => change("VOLMax", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"DEGMin"} value={values["DEGMin"] ?? ''} onChange={(event) => change("DEGMin", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"DEGMax"} value={values["DEGMax"] ?? ''} onChange={(event) => change("DEGMax", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APMin"} value={values["APMin"] ?? ''} onChange={(event) => change("APMin", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APMax"} value={values["APMax"] ?? ''} onChange={(event) => change("APMax", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Type de produit :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_MLV"} value={values["CMB_MLV"] ?? ''} onChange={(event) => change("CMB_MLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Site_Apport"} value={values["Cmb_Site_Apport"] ?? ''} onChange={(event) => change("Cmb_Site_Apport", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"SAI_APS"} value={values["SAI_APS"] ?? ''} onChange={(event) => change("SAI_APS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"SAI_DEGS"} value={values["SAI_DEGS"] ?? ''} onChange={(event) => change("SAI_DEGS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume souscrit"}</span>
          <input data-testid={"SAI_VOLS"} value={values["SAI_VOLS"] ?? ''} onChange={(event) => change("SAI_VOLS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume souscrit"}</span>
          <input data-testid={"SAI_VOLSI"} value={values["SAI_VOLSI"] ?? ''} onChange={(event) => change("SAI_VOLSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"SAI_DEGSI"} value={values["SAI_DEGSI"] ?? ''} onChange={(event) => change("SAI_DEGSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"SAI_APSI"} value={values["SAI_APSI"] ?? ''} onChange={(event) => change("SAI_APSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tranche :"}</span>
          <input data-testid={"SAI_TRANCHE"} value={values["SAI_TRANCHE"] ?? ''} onChange={(event) => change("SAI_TRANCHE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"AVANCE"} checked={values["AVANCE"] === 'true'} onChange={(event) => change("AVANCE", String(event.target.checked))} />
          {"AVANCE"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APURE"} checked={values["APURE"] === 'true'} onChange={(event) => change("APURE", String(event.target.checked))} />
          {"APURE"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_APURECONF"} checked={values["INT_APURECONF"] === 'true'} onChange={(event) => change("INT_APURECONF", String(event.target.checked))} />
          {"INT_APURECONF"}
        </label>
        <label className="field">
          <span>{"Date limite de paiement"}</span>
          <input data-testid={"DATEECHP"} value={values["DATEECHP"] ?? ''} onChange={(event) => change("DATEECHP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de la facture (solde)"}</span>
          <input data-testid={"FLFACTURE"} value={values["FLFACTURE"] ?? ''} onChange={(event) => change("FLFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de la facture (Avance)"}</span>
          <input data-testid={"FLAVANCE"} value={values["FLAVANCE"] ?? ''} onChange={(event) => change("FLAVANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLMinRecap"}</span>
          <input data-testid={"VOLMinRecap"} value={values["VOLMinRecap"] ?? ''} onChange={(event) => change("VOLMinRecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLMaxRecap"}</span>
          <input data-testid={"VOLMaxRecap"} value={values["VOLMaxRecap"] ?? ''} onChange={(event) => change("VOLMaxRecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APMinRecap"} value={values["APMinRecap"] ?? ''} onChange={(event) => change("APMinRecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APMaxRecap"} value={values["APMaxRecap"] ?? ''} onChange={(event) => change("APMaxRecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLReste"}</span>
          <input data-testid={"VOLReste"} value={values["VOLReste"] ?? ''} onChange={(event) => change("VOLReste", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APReste"} value={values["APReste"] ?? ''} onChange={(event) => change("APReste", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VOLApport"}</span>
          <input data-testid={"VOLApport"} value={values["VOLApport"] ?? ''} onChange={(event) => change("VOLApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"APApport"} value={values["APApport"] ?? ''} onChange={(event) => change("APApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume souscrit"}</span>
          <input data-testid={"SAI_VOLSrecap"} value={values["SAI_VOLSrecap"] ?? ''} onChange={(event) => change("SAI_VOLSrecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"SAI_DEGSrecap"} value={values["SAI_DEGSrecap"] ?? ''} onChange={(event) => change("SAI_DEGSrecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur souscrit"}</span>
          <input data-testid={"SAI_APSrecap"} value={values["SAI_APSrecap"] ?? ''} onChange={(event) => change("SAI_APSrecap", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"SAI_DEGapport"} value={values["SAI_DEGapport"] ?? ''} onChange={(event) => change("SAI_DEGapport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date du premier apport"}</span>
          <input data-testid={"SAI_premierApport"} value={values["SAI_premierApport"] ?? ''} onChange={(event) => change("SAI_premierApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date du dernier apport"}</span>
          <input data-testid={"SAI_dernierApport"} value={values["SAI_dernierApport"] ?? ''} onChange={(event) => change("SAI_dernierApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"OBSERVATION"} value={values["OBSERVATION"] ?? ''} onChange={(event) => change("OBSERVATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'apport"}</span>
          <input data-testid={"NUM_APPORT"} value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE"} value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          <input data-testid={"LIBELLE_TYPEVIN"} value={values["LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input data-testid={"LIBELLE_ZONE"} value={values["LIBELLE_ZONE"] ?? ''} onChange={(event) => change("LIBELLE_ZONE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume récolté"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool"}</span>
          <input data-testid={"ALCP"} value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGAPPORTANNULE"} checked={values["FLAGAPPORTANNULE"] === 'true'} onChange={(event) => change("FLAGAPPORTANNULE", String(event.target.checked))} />
          {"Annulé"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGANALYSE"} checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analysé"}
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          <input data-testid={"LIBELLE_SITE"} value={values["LIBELLE_SITE"] ?? ''} onChange={(event) => change("LIBELLE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Type d'apport:"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_IDAPPORT_TYPE"} value={values["CMB_IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("CMB_IDAPPORT_TYPE", event.target.value)}>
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
