import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_APPLIQUER_BONIF_DEGRE (« FEN_APPLIQUER_BONIF_DEGRE »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function AppliquerBonifDegre() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/societe", () => societe.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function valider() {
    // Règle d'origine : [clBonificationsApports/ValiderBonif/R1] si tabApporteursBonif..Occurrence <= 0 → le message « Aucune bonification à appliquer » est affiché
    // Règle d'origine : [clBonificationsApports/ValiderBonif/R2] si ouinon("Appliquer les bonifications à " + tabApporteursBonif..Occurrence + " apporteurs, sur " + nNbApports + " apports?") <> oui → le message « Appliquer les bonifications à [tabApporteursBonif..Occurrence] apporteurs, sur [nNbApports] apports? » est affiché
    // Règle d'origine : [clBonificationsApports/ValiderBonif/R3] si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // Règle d'origine : [clBonificationsApports/ValiderBonif/R4] si PAS monApport:m_FLAGANALYSE ET PAS (ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, monApport:m_IDAPPORTS)) → `monObjetBonif:ValiderBonif` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clApporteurBonif/ADesRepartitions/R1] si :tabApports..Occurrence = 0 → `monApporteur:ADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `monRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : création HISTO_BONIFICATION (ligne ou valeurs à déterminer)
    // À reprendre : modification HISTO_BONIFICATION (ligne ou valeurs à déterminer)
    // À reprendre : dialogue info
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_VALIDE
    fermer();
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
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R1] si PAS bControleMin → le message « Il faut saisir un degré minimum » est affiché
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R2] si PAS bControleMax → le message « Il faut saisir un degré maximum » est affiché
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R3] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMin _ET_ Table_tabApporteurs[nLigne].rALCPMin > Table_tabApporteurs[nLigne].rALCPBonif → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié inférieur au seuil de contrôle » est affiché
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R4] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMax _ET_ Table_tabApporteurs[nLigne].rALCPMax < Table_tabApporteurs[nLigne].rALCPBonif → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié supérieur au seuil de contrôle » est affiché
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R5] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET monObjetBonif:ApporteurADesRepartitions(Table_tabApporteurs[nLigne].m_IDAPPORTEURS) → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE]: il y a des apports répartis, vous devrez procéder à une répartition » est affiché
    // Règle d'origine : [FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R6] si PAS bUneBonifSaisie → le message « Aucune bonification saisie » est affiché
    // Règle d'origine : [clBonificationsApports/ApporteurADesRepartitions/R1] si TableauCherche(:tabApporteurs, tcLinéairePremier, "m_IDAPPORTEURS", nIdApporteur) <= 0 → `monObjetBonif:ApporteurADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_APPLIQUER_BONIF_DEGRE"}>
      <h1>{"FEN_APPLIQUER_BONIF_DEGRE"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Degré maximum :"}</span>
          <input data-testid={"SAI_DegreMaxi"} value={values["SAI_DegreMaxi"] ?? ''} onChange={(event) => change("SAI_DegreMaxi", event.target.value)} />
        </label>
        <label className="field">
          <span>{"m_IDAPPORTEURS"}</span>
          <input data-testid={"m_IDAPPORTEURS"} value={values["m_IDAPPORTEURS"] ?? ''} onChange={(event) => change("m_IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"m_CODE_APPORTEUR"} value={values["m_CODE_APPORTEUR"] ?? ''} onChange={(event) => change("m_CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"m_RAISON_SOCIALE"} value={values["m_RAISON_SOCIALE"] ?? ''} onChange={(event) => change("m_RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb."}</span>
          <input data-testid={"nNbapportsTotal"} value={values["nNbapportsTotal"] ?? ''} onChange={(event) => change("nNbapportsTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. P."}</span>
          <input data-testid={"rALCPTotal"} value={values["rALCPTotal"] ?? ''} onChange={(event) => change("rALCPTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen"}</span>
          <input data-testid={"rDegreMoyen"} value={values["rDegreMoyen"] ?? ''} onChange={(event) => change("rDegreMoyen", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb Non Ana."}</span>
          <input data-testid={"nNbNonAnalyses"} value={values["nNbNonAnalyses"] ?? ''} onChange={(event) => change("nNbNonAnalyses", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. P. Non Ana."}</span>
          <input data-testid={"rALCPNonAnalyse"} value={values["rALCPNonAnalyse"] ?? ''} onChange={(event) => change("rALCPNonAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Minimum"}</span>
          <input data-testid={"rALCPMin"} value={values["rALCPMin"] ?? ''} onChange={(event) => change("rALCPMin", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Maximum"}</span>
          <input data-testid={"rALCPMax"} value={values["rALCPMax"] ?? ''} onChange={(event) => change("rALCPMax", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Bonifié"}</span>
          <input data-testid={"rALCPBonif"} value={values["rALCPBonif"] ?? ''} onChange={(event) => change("rALCPBonif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Bonifié"}</span>
          <input data-testid={"rDegreBonifMoyen"} value={values["rDegreBonifMoyen"] ?? ''} onChange={(event) => change("rDegreBonifMoyen", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré minimum :"}</span>
          <input data-testid={"SAI_DegreMini"} value={values["SAI_DegreMini"] ?? ''} onChange={(event) => change("SAI_DegreMini", event.target.value)} />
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
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
