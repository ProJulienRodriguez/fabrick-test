import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_VIREMENTS (« Fiche virement »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesVirementsFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/sys_compteurjdb", () => sysCompteurJDB.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function sel() {
    // À reprendre : appel gclFiche:sRenvoyerModeFenetre
    // À reprendre : appel Menu_CCCAVET4_Modal
    navigate("liste-des-rib-iban");
  }

  async function ok() {
    // À reprendre : appel Validation
    setMessage("« OK » : à réaliser.");
  }

  async function btnSel() {
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function selectionSurFactures() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_PREFACTURES_ENTETES_MODAL
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Affiche_Facture
    navigate("liste-des-prefactures");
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
    <Dialogue titre={"Fiche virement"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_VIREMENTS"}>
      <h1>{"Fiche virement"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Date du virement :"}</span>
          <input data-testid={"DATE_VIREMENT"} value={values["DATE_VIREMENT"] ?? ''} onChange={(event) => change("DATE_VIREMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Banque:"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDBANQUES"} value={values["IDBANQUES"] ?? ''} onChange={(event) => change("IDBANQUES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de PREFACTURES_ENTETES"}</span>
          <input data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro préfacture"}</span>
          <input data-testid={"NUM_PREFACTURE"} value={values["NUM_PREFACTURE"] ?? ''} onChange={(event) => change("NUM_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro facture"}</span>
          <input data-testid={"NUM_FACTURE"} value={values["NUM_FACTURE"] ?? ''} onChange={(event) => change("NUM_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A"}</span>
          <input data-testid={"MONTANT_tva"} value={values["MONTANT_tva"] ?? ''} onChange={(event) => change("MONTANT_tva", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C"}</span>
          <input data-testid={"MONTANT_ttc"} value={values["MONTANT_ttc"] ?? ''} onChange={(event) => change("MONTANT_ttc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date préfacture"}</span>
          <input data-testid={"DATE_PREFACTURE"} value={values["DATE_PREFACTURE"] ?? ''} onChange={(event) => change("DATE_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture"}</span>
          <input data-testid={"DATE_FACTURE"} value={values["DATE_FACTURE"] ?? ''} onChange={(event) => change("DATE_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"Raison_sociale"} value={values["Raison_sociale"] ?? ''} onChange={(event) => change("Raison_sociale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCCCAVET4"}</span>
          <input data-testid={"IDCCCAVET4"} value={values["IDCCCAVET4"] ?? ''} onChange={(event) => change("IDCCCAVET4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDFACTURES_ENTETES"}</span>
          <input data-testid={"IDFACTURES_ENTETES"} value={values["IDFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"OK"} checked={values["OK"] === 'true'} onChange={(event) => change("OK", String(event.target.checked))} />
          {"OK"}
        </label>
        <label className="field">
          <span>{"TYPE"}</span>
          <input data-testid={"TYPE"} value={values["TYPE"] ?? ''} onChange={(event) => change("TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"TITRE"} value={values["TITRE"] ?? ''} onChange={(event) => change("TITRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sel"}</span>
          <input data-testid={"RIB"} value={values["RIB"] ?? ''} onChange={(event) => change("RIB", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Mode règlement :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDMODE_REGLEMENT"} value={values["IDMODE_REGLEMENT"] ?? ''} onChange={(event) => change("IDMODE_REGLEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date facture du :"}</span>
          <input data-testid={"Sai_Du"} value={values["Sai_Du"] ?? ''} onChange={(event) => change("Sai_Du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Au :"}</span>
          <input data-testid={"Sai_Au"} value={values["Sai_Au"] ?? ''} onChange={(event) => change("Sai_Au", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Répertoire d'export :"}</span>
          <input data-testid={"SAI_REP"} value={values["SAI_REP"] ?? ''} onChange={(event) => change("SAI_REP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type"} value={values["Sel_Type"] ?? ''} onChange={(event) => change("Sel_Type", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Génération du fichier XML"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Gen_XML"} value={values["Sel_Gen_XML"] ?? ''} onChange={(event) => change("Sel_Gen_XML", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Génération du fichier XML"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Edition_Liste_Virements"} value={values["Sel_Edition_Liste_Virements"] ?? ''} onChange={(event) => change("Sel_Edition_Liste_Virements", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Génération du fichier XML"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Edition_Liste_Pointage"} value={values["Sel_Edition_Liste_Pointage"] ?? ''} onChange={(event) => change("Sel_Edition_Liste_Pointage", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Libellé :"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          <input data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'apport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Site_Apport"} value={values["Cmb_Site_Apport"] ?? ''} onChange={(event) => change("Cmb_Site_Apport", event.target.value)}>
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
        <button type="button" data-testid={"Sel"} onClick={() => void sel()}>
          {"Sel"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void ok()}>
          {"OK"}
        </button>
        <button type="button" data-testid={"BTN_SEL"} onClick={() => void btnSel()}>
          {"BTN_SEL"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurFactures()}>
          {"Sélection sur factures"}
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
