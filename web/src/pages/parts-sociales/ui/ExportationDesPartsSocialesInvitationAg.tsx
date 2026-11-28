import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Parts_Export_AG (« Exportation des parts sociales Invitation AG »), lot L11 — Parts sociales.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ExportationDesPartsSocialesInvitationAg() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function visualiser() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel RAD_AFFICHE
    setMessage("« Visualiser » : à réaliser.");
  }

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    setMessage("« Valider » : à réaliser.");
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
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Parts_Export_AG"}>
      <h1>{"Exportation des parts sociales Invitation AG"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"NIDAPPORTEURS"}</span>
          <input data-testid={"nIDAPPORTEURS"} value={values["nIDAPPORTEURS"] ?? ''} onChange={(event) => change("nIDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"sCodeApporteur"} value={values["sCodeApporteur"] ?? ''} onChange={(event) => change("sCodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"sRAISON_SOCIALE"} value={values["sRAISON_SOCIALE"] ?? ''} onChange={(event) => change("sRAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts n-1"}</span>
          <input data-testid={"nNbreParts"} value={values["nNbreParts"] ?? ''} onChange={(event) => change("nNbreParts", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies"}</span>
          <input data-testid={"mVolumelies"} value={values["mVolumelies"] ?? ''} onChange={(event) => change("mVolumelies", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume vin"}</span>
          <input data-testid={"mVolumevins"} value={values["mVolumevins"] ?? ''} onChange={(event) => change("mVolumevins", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Matricule"}</span>
          <input data-testid={"sNUM_MANDAT"} value={values["sNUM_MANDAT"] ?? ''} onChange={(event) => change("sNUM_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"sNom"} value={values["sNom"] ?? ''} onChange={(event) => change("sNom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"sPRENOM"} value={values["sPRENOM"] ?? ''} onChange={(event) => change("sPRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"sAdresse1"} value={values["sAdresse1"] ?? ''} onChange={(event) => change("sAdresse1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"sAdresse2"} value={values["sAdresse2"] ?? ''} onChange={(event) => change("sAdresse2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"sCodePostal"} value={values["sCodePostal"] ?? ''} onChange={(event) => change("sCodePostal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"sVille"} value={values["sVille"] ?? ''} onChange={(event) => change("sVille", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse EMail"}</span>
          <input data-testid={"sAdresseEMail"} value={values["sAdresseEMail"] ?? ''} onChange={(event) => change("sAdresseEMail", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poid Marc"}</span>
          <input data-testid={"nPoidMarc"} value={values["nPoidMarc"] ?? ''} onChange={(event) => change("nPoidMarc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fonction"}</span>
          <input data-testid={"sFonctionContact1"} value={values["sFonctionContact1"] ?? ''} onChange={(event) => change("sFonctionContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"sNomContact1"} value={values["sNomContact1"] ?? ''} onChange={(event) => change("sNomContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"sPRENOMContact1"} value={values["sPRENOMContact1"] ?? ''} onChange={(event) => change("sPRENOMContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"sAdresse1Contact1"} value={values["sAdresse1Contact1"] ?? ''} onChange={(event) => change("sAdresse1Contact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"sAdresse2Contact1"} value={values["sAdresse2Contact1"] ?? ''} onChange={(event) => change("sAdresse2Contact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"sCodePostalContact1"} value={values["sCodePostalContact1"] ?? ''} onChange={(event) => change("sCodePostalContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"sVilleContact1"} value={values["sVilleContact1"] ?? ''} onChange={(event) => change("sVilleContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse EMail"}</span>
          <input data-testid={"sAdresseEMailContact1"} value={values["sAdresseEMailContact1"] ?? ''} onChange={(event) => change("sAdresseEMailContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel"}</span>
          <input data-testid={"sTelContact1"} value={values["sTelContact1"] ?? ''} onChange={(event) => change("sTelContact1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fonction"}</span>
          <input data-testid={"sFonctioncontact2"} value={values["sFonctioncontact2"] ?? ''} onChange={(event) => change("sFonctioncontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"sNomcontact2"} value={values["sNomcontact2"] ?? ''} onChange={(event) => change("sNomcontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"sPRENOMcontact2"} value={values["sPRENOMcontact2"] ?? ''} onChange={(event) => change("sPRENOMcontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"sAdresse1contact2"} value={values["sAdresse1contact2"] ?? ''} onChange={(event) => change("sAdresse1contact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"sAdresse2contact2"} value={values["sAdresse2contact2"] ?? ''} onChange={(event) => change("sAdresse2contact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"sCodePostalcontact2"} value={values["sCodePostalcontact2"] ?? ''} onChange={(event) => change("sCodePostalcontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"sVillecontact2"} value={values["sVillecontact2"] ?? ''} onChange={(event) => change("sVillecontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse EMail"}</span>
          <input data-testid={"sAdresseEMailcontact2"} value={values["sAdresseEMailcontact2"] ?? ''} onChange={(event) => change("sAdresseEMailcontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel"}</span>
          <input data-testid={"sTelcontact2"} value={values["sTelcontact2"] ?? ''} onChange={(event) => change("sTelcontact2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fonction"}</span>
          <input data-testid={"sFonctioncontact3"} value={values["sFonctioncontact3"] ?? ''} onChange={(event) => change("sFonctioncontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"sNomcontact3"} value={values["sNomcontact3"] ?? ''} onChange={(event) => change("sNomcontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"sPRENOMcontact3"} value={values["sPRENOMcontact3"] ?? ''} onChange={(event) => change("sPRENOMcontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"sAdresse1contact3"} value={values["sAdresse1contact3"] ?? ''} onChange={(event) => change("sAdresse1contact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"sAdresse2contact3"} value={values["sAdresse2contact3"] ?? ''} onChange={(event) => change("sAdresse2contact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"sCodePostalcontact3"} value={values["sCodePostalcontact3"] ?? ''} onChange={(event) => change("sCodePostalcontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"sVillecontact3"} value={values["sVillecontact3"] ?? ''} onChange={(event) => change("sVillecontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse EMail"}</span>
          <input data-testid={"sAdresseEMailcontact3"} value={values["sAdresseEMailcontact3"] ?? ''} onChange={(event) => change("sAdresseEMailcontact3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tel"}</span>
          <input data-testid={"sTelcontact3"} value={values["sTelcontact3"] ?? ''} onChange={(event) => change("sTelcontact3", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"bInActif"} checked={values["bInActif"] === 'true'} onChange={(event) => change("bInActif", String(event.target.checked))} />
          {"Inactif"}
        </label>
        <label className="field">
          <span>{"Date de clôture des parts :"}</span>
          <input data-testid={"Sai_Date_Cloture"} value={values["Sai_Date_Cloture"] ?? ''} onChange={(event) => change("Sai_Date_Cloture", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne :"}</span>
          <input data-testid={"Sai_campagne"} value={values["Sai_campagne"] ?? ''} onChange={(event) => change("Sai_campagne", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Voir"} onClick={() => void visualiser()}>
          {"Visualiser"}
        </button>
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
