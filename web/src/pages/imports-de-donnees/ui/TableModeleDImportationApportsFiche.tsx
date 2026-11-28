import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_MODELE_IMPORTAPPORT_ENTETE (« Fiche modèle d'importation apports »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function TableModeleDImportationApportsFiche() {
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

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → le message « Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2] si monDetail:bObligatoire ET PAS monDetail:DoitExister() → le message « Paramétrage du champ [monDetail:slibellechamp] obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3] si nNbApporteur = 0 → le message « Identification de l'apporteur (code ou CVI) obligatoire » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4] si nNbApporteur = 2 → le message « Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut] → le message « Le poids brut est paramétré mais pas la tare » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7] si (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut] → le message « La tare est paramétrée mais pas le poids brut » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8] si PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister() → le message « Aucun poids, ni le volume ne sont paramétrés » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9] si :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= "") ET val(monDetailNumero:m_ValeurDefaut) <= 0 → le message « Le numéro par défaut doit être supérieur à 0 ! » est affiché
    // Règle d'origine : [clMODELE_IMPORTAPPORT_ENTETE_BDD/Donne_ElementDetail/R1] si PAS (TableauCherche(:tabDetail, tccSansCasse + tcLinéaire, "m_NomChamp", sNomChamp) > 0) → `:Donne_ElementDetail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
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
    <Dialogue titre={"Fiche modèle d'importation apports"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_MODELE_IMPORTAPPORT_ENTETE"}>
      <h1>{"Fiche modèle d'importation apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Code"}</span>
          <input data-testid={"CODE"} value={values["CODE"] ?? ''} onChange={(event) => change("CODE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Format"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_Format"} value={values["CMB_Format"] ?? ''} onChange={(event) => change("CMB_Format", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Séparateur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_Separateur"} value={values["SEL_Separateur"] ?? ''} onChange={(event) => change("SEL_Separateur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* valeur"}</span>
          <input data-testid={"SAI_AutreSeparateur"} value={values["SAI_AutreSeparateur"] ?? ''} onChange={(event) => change("SAI_AutreSeparateur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Format Date"}</span>
          <input data-testid={"SAI_FormatDate"} value={values["SAI_FormatDate"] ?? ''} onChange={(event) => change("SAI_FormatDate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lignes Entête"}</span>
          <input data-testid={"NbLigneEntete"} value={values["NbLigneEntete"] ?? ''} onChange={(event) => change("NbLigneEntete", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé du champ"}</span>
          <input data-testid={"sLibelleChamp"} value={values["sLibelleChamp"] ?? ''} onChange={(event) => change("sLibelleChamp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Position début"}</span>
          <input data-testid={"m_PositionDebut"} value={values["m_PositionDebut"] ?? ''} onChange={(event) => change("m_PositionDebut", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Longueur"}</span>
          <input data-testid={"m_Longueur"} value={values["m_Longueur"] ?? ''} onChange={(event) => change("m_Longueur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Valeur par défaut"}</span>
          <input data-testid={"m_ValeurDefaut"} value={values["m_ValeurDefaut"] ?? ''} onChange={(event) => change("m_ValeurDefaut", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"m_ASaisir"} checked={values["m_ASaisir"] === 'true'} onChange={(event) => change("m_ASaisir", String(event.target.checked))} />
          {"Doit être saisi"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"bPasSaisie"} checked={values["bPasSaisie"] === 'true'} onChange={(event) => change("bPasSaisie", String(event.target.checked))} />
          {"bPasSaisie"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"bPasDefaut"} checked={values["bPasDefaut"] === 'true'} onChange={(event) => change("bPasDefaut", String(event.target.checked))} />
          {"bPasDefaut"}
        </label>
        <label className="field">
          <span>{"* Coef. poids"}</span>
          <input data-testid={"CoefPoids"} value={values["CoefPoids"] ?? ''} onChange={(event) => change("CoefPoids", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Coef. volume"}</span>
          <input data-testid={"CoefVolume"} value={values["CoefVolume"] ?? ''} onChange={(event) => change("CoefVolume", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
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
