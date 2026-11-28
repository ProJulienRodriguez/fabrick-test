import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_EXPORTS_COMPTABLES (« Fiche extractions comptables »), lot L8 — Facturation et règlements.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesExtractionsComptablesFiche() {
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

  async function btnSel() {
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function visualiser() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Affiche_Generation_Comptable
    setMessage("« Visualiser » : à réaliser.");
  }

  async function selectionSurFactures() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_PREFACTURES_ENTETES_MODAL
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Modif_Selection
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
    <Dialogue titre={"Fiche extractions comptables"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_EXPORTS_COMPTABLES"}>
      <h1>{"Fiche extractions comptables"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"*Date de l'export :"}</span>
          <input data-testid={"DATE_EXPORT"} value={values["DATE_EXPORT"] ?? ''} onChange={(event) => change("DATE_EXPORT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"GENERATION_FACTURATION"} checked={values["GENERATION_FACTURATION"] === 'true'} onChange={(event) => change("GENERATION_FACTURATION", String(event.target.checked))} />
          {"GENERATION_FACTURATION"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"GENERATION_REGLEMENT"} checked={values["GENERATION_REGLEMENT"] === 'true'} onChange={(event) => change("GENERATION_REGLEMENT", String(event.target.checked))} />
          {"GENERATION_REGLEMENT"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type"} value={values["Sel_Type"] ?? ''} onChange={(event) => change("Sel_Type", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"nIDPREFACTURES_ENTETES"}</span>
          <input data-testid={"nIDPREFACTURES_ENTETES"} value={values["nIDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("nIDPREFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"nIDFACTURES_ENTETES"}</span>
          <input data-testid={"nIDFACTURES_ENTETES"} value={values["nIDFACTURES_ENTETES"] ?? ''} onChange={(event) => change("nIDFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Journal"}</span>
          <input data-testid={"sCodeJournal"} value={values["sCodeJournal"] ?? ''} onChange={(event) => change("sCodeJournal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Facture"}</span>
          <input data-testid={"sNumFact"} value={values["sNumFact"] ?? ''} onChange={(event) => change("sNumFact", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type facture"}</span>
          <input data-testid={"sTypeFacture"} value={values["sTypeFacture"] ?? ''} onChange={(event) => change("sTypeFacture", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          <input data-testid={"sNUMC"} value={values["sNUMC"] ?? ''} onChange={(event) => change("sNUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Cpt général"}</span>
          <input data-testid={"sNUM_CPT_General"} value={values["sNUM_CPT_General"] ?? ''} onChange={(event) => change("sNUM_CPT_General", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Cpt tiers"}</span>
          <input data-testid={"sNUM_CPT_Apporteur"} value={values["sNUM_CPT_Apporteur"] ?? ''} onChange={(event) => change("sNUM_CPT_Apporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Débit"}</span>
          <input data-testid={"mDebit"} value={values["mDebit"] ?? ''} onChange={(event) => change("mDebit", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Crédit"}</span>
          <input data-testid={"mCredit"} value={values["mCredit"] ?? ''} onChange={(event) => change("mCredit", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"sDate"} value={values["sDate"] ?? ''} onChange={(event) => change("sDate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° pièce"}</span>
          <input data-testid={"sNumPiece"} value={values["sNumPiece"] ?? ''} onChange={(event) => change("sNumPiece", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mode règlement"}</span>
          <input data-testid={"sModeReglement"} value={values["sModeReglement"] ?? ''} onChange={(event) => change("sModeReglement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"P analytique"}</span>
          <input data-testid={"sSection_Analytique"} value={values["sSection_Analytique"] ?? ''} onChange={(event) => change("sSection_Analytique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type montant"}</span>
          <input data-testid={"sTypeMontant"} value={values["sTypeMontant"] ?? ''} onChange={(event) => change("sTypeMontant", event.target.value)} />
        </label>
        <label className="field">
          <span>{"nIdLigne"}</span>
          <input data-testid={"nIdLigne"} value={values["nIdLigne"] ?? ''} onChange={(event) => change("nIdLigne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date pièce"}</span>
          <input data-testid={"sDatePiece"} value={values["sDatePiece"] ?? ''} onChange={(event) => change("sDatePiece", event.target.value)} />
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
          <span>{"Génération du fichier XML"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Edition"} value={values["Sel_Edition"] ?? ''} onChange={(event) => change("Sel_Edition", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Répertoire d'export :"}</span>
          <input data-testid={"SAI_REP"} value={values["SAI_REP"] ?? ''} onChange={(event) => change("SAI_REP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Génération du fichier XML"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Extraction"} value={values["Sel_Extraction"] ?? ''} onChange={(event) => change("Sel_Extraction", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FACTURE_DISTILLERIE"} checked={values["FACTURE_DISTILLERIE"] === 'true'} onChange={(event) => change("FACTURE_DISTILLERIE", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FACTURE_GROUPEMENT"} checked={values["FACTURE_GROUPEMENT"] === 'true'} onChange={(event) => change("FACTURE_GROUPEMENT", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Libellé comptable :"}</span>
          <input data-testid={"LIBELLE_COMPTABLE"} value={values["LIBELLE_COMPTABLE"] ?? ''} onChange={(event) => change("LIBELLE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé :"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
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
        <button type="button" data-testid={"BTN_SEL"} onClick={() => void btnSel()}>
          {"BTN_SEL"}
        </button>
        <button type="button" data-testid={"Btn_Voir"} onClick={() => void visualiser()}>
          {"Visualiser"}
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
