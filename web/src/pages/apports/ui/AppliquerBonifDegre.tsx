import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Appliquer la bonification de degré (« Appliquer la bonification de degré »), lot L15 — Apports.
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
    // Règle d'origine : [COM-R42] si tabApporteursBonif..Occurrence <= 0 → le message « Aucune bonification à appliquer » est affiché
    // Règle d'origine : [COM-R43] si ouinon("Appliquer les bonifications à " + tabApporteursBonif..Occurrence + " apporteurs, sur " + nNbApports + " apports?") <> oui → le message « Appliquer les bonifications à [tabApporteursBonif..Occurrence] apporteurs, sur [nNbApports] apports? » est affiché
    // Règle d'origine : [COM-R44] si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // Règle d'origine : [COM-R45] si PAS monApport:m_FLAGANALYSE ET PAS (ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, monApport:m_IDAPPORTS)) → `monObjetBonif:ValiderBonif` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R12] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R46] si :tabApports..Occurrence = 0 → `monApporteur:ADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R41] si TableauOccurrence(:ttabelements) > 0 → `monRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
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
    // Règle d'origine : [APP-R51] si PAS bControleMin → le message « Il faut saisir un degré minimum » est affiché
    // Règle d'origine : [APP-R52] si PAS bControleMax → le message « Il faut saisir un degré maximum » est affiché
    // Règle d'origine : [APP-R53] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMin _ET_ Table_tabApporteurs[nLigne].rALCPMin > Table_tabApporteurs[nLigne].rALCPBonif → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié inférieur au seuil de contrôle » est affiché
    // Règle d'origine : [APP-R54] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMax _ET_ Table_tabApporteurs[nLigne].rALCPMax < Table_tabApporteurs[nLigne].rALCPBonif → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié supérieur au seuil de contrôle » est affiché
    // Règle d'origine : [APP-R55] si PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET monObjetBonif:ApporteurADesRepartitions(Table_tabApporteurs[nLigne].m_IDAPPORTEURS) → le message « [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE]: il y a des apports répartis, vous devrez procéder à une répartition » est affiché
    // Règle d'origine : [APP-R56] si PAS bUneBonifSaisie → le message « Aucune bonification saisie » est affiché
    // Règle d'origine : [COM-R47] si TableauCherche(:tabApporteurs, tcLinéairePremier, "m_IDAPPORTEURS", nIdApporteur) <= 0 → `monObjetBonif:ApporteurADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"appliquer-bonif-degre"}>
      <h1>{"appliquer-bonif-degre"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Degré maximum :"}</span>
          <input value={values["SAI_DegreMaxi"] ?? ''} onChange={(event) => change("SAI_DegreMaxi", event.target.value)} />
        </label>
        <label className="field">
          <span>{"m_IDAPPORTEURS"}</span>
          <input value={values["m_IDAPPORTEURS"] ?? ''} onChange={(event) => change("m_IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input value={values["m_CODE_APPORTEUR"] ?? ''} onChange={(event) => change("m_CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["m_RAISON_SOCIALE"] ?? ''} onChange={(event) => change("m_RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb."}</span>
          <input value={values["nNbapportsTotal"] ?? ''} onChange={(event) => change("nNbapportsTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. P."}</span>
          <input value={values["rALCPTotal"] ?? ''} onChange={(event) => change("rALCPTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen"}</span>
          <input value={values["rDegreMoyen"] ?? ''} onChange={(event) => change("rDegreMoyen", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb Non Ana."}</span>
          <input value={values["nNbNonAnalyses"] ?? ''} onChange={(event) => change("nNbNonAnalyses", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. P. Non Ana."}</span>
          <input value={values["rALCPNonAnalyse"] ?? ''} onChange={(event) => change("rALCPNonAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Minimum"}</span>
          <input value={values["rALCPMin"] ?? ''} onChange={(event) => change("rALCPMin", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Maximum"}</span>
          <input value={values["rALCPMax"] ?? ''} onChange={(event) => change("rALCPMax", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Bonifié"}</span>
          <input value={values["rALCPBonif"] ?? ''} onChange={(event) => change("rALCPBonif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Bonifié"}</span>
          <input value={values["rDegreBonifMoyen"] ?? ''} onChange={(event) => change("rDegreBonifMoyen", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré minimum :"}</span>
          <input value={values["SAI_DegreMini"] ?? ''} onChange={(event) => change("SAI_DegreMini", event.target.value)} />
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
