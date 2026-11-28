import { useEffect, useState } from 'react';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Fen_TransfertBase (« Transfert de base de données »), lot L17 — Maintenance des données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function TransfertDeBaseDeDonnees() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/societe", () => societe.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function enrouleTout() {
    setMessage("« Enroule tout » : à réaliser.");
  }

  async function derouleTout() {
    setMessage("« Déroule tout » : à réaliser.");
  }

  async function sortirEchap() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnSel() {
    setMessage("« BTN_SEL » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R1] si SansEspace(sai_rep) = "" → le message « Veuillez sélectionner le répertoire ou la copie sera réalisée. » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R3] si bOk = Faux → le message « Veuillez sélectionner au moins un fichier à transférer. » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R4] si PAS (bOk = Faux) ET PAS fRepCrée(sRepTransfert) → le message « [ErreurInfo(errComplet)] » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R5] si PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET fRépertoireExiste(sCheminFichier) = Faux ET PAS frepcree(sCheminFichier) → le message « [ErreurInfo(errComplet)] » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R6] si PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET position(tH_BDD[nCompteur].Fichier, "\") > 0 ET PAS fRepCrée(sCheminFichier) → le message « [ErreurInfo(errComplet)] » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R7] si PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET PAS HCopieFichier("", ComplèteRep(sCheminFichier) + sFichier, MaConnexion, +TH_BDD[nCompteur].Fichier, nModeCopie, Jauge1) ET nCompteurEssaiCopie > 10 ET nRetour = 2 → le traitement est interrompu
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R8] si PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET PAS (TH_BDD[nCompteur].EstUnFichier) ET PAS Ouvre_Connexion(sBDD) → le traitement est interrompu
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R9] si nResultat <> 0 → le message « [zipMsgErreur(nResultat)] » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R10] si Int_TransfertICS = Vrai ET FTPConnecte("***", ICS_DECRYPTE_AES_256("***"), ICS_DECRYPTE_AES_256("***")) = 0 ET FTPFichierExiste(nResultat, "/Depot_par_le_client/" + fExtraitChemin(sFichierZip, fFichier + fExtension)) → le message « Fichier [sFichierZip] déjà présent sur le serveur. » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R11] si Int_TransfertICS = Vrai ET FTPConnecte("***", ICS_DECRYPTE_AES_256("***"), ICS_DECRYPTE_AES_256("***")) = 0 ET PAS FTPEnvoie(nResultat, sFichierZip, "/Depot_par_le_client", "Affiche_Jauge_FTP", ftpModeBinaire) → le message « [ErreurInfo(errComplet)] » est affiché
    // Règle d'origine : [Fen_TransfertBase/BTN_Transfer.Clic/R12] si Int_TransfertICS = Vrai ET PAS (FTPConnecte("***", ICS_DECRYPTE_AES_256("***"), ICS_DECRYPTE_AES_256("***")) = 0) → le message « [ErreurInfo(errComplet)] » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Info
    // À reprendre : appel Supprime_Caractere_Interdit
    // À reprendre : appel erreur
    // À reprendre : appel Erreur
    // À reprendre : appel HFichierExiste
    // À reprendre : appel TitreSuivant
    // À reprendre : appel Ouvre_Connexion
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Fen_TransfertBase"}>
      <h1>{"Transfert de base de données"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Base de données"}</span>
          <input data-testid={"COL_BDD"} value={values["COL_BDD"] ?? ''} onChange={(event) => change("COL_BDD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EstUnFichier"}</span>
          <input data-testid={"Fichier"} value={values["Fichier"] ?? ''} onChange={(event) => change("Fichier", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Sel"} checked={values["Sel"] === 'true'} onChange={(event) => change("Sel", String(event.target.checked))} />
          {"Sel"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EstUnFichier"} checked={values["EstUnFichier"] === 'true'} onChange={(event) => change("EstUnFichier", String(event.target.checked))} />
          {"EstUnFichier"}
        </label>
        <label className="field">
          <span>{"Taille (en Méga-octet Mo)"}</span>
          <input data-testid={"Taille"} value={values["Taille"] ?? ''} onChange={(event) => change("Taille", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_TransfertICS"} checked={values["Int_TransfertICS"] === 'true'} onChange={(event) => change("Int_TransfertICS", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_SuppZIP"} checked={values["Int_SuppZIP"] === 'true'} onChange={(event) => change("Int_SuppZIP", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Répertoire de la copie :"}</span>
          <input data-testid={"SAI_REP"} value={values["SAI_REP"] ?? ''} onChange={(event) => change("SAI_REP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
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
        <button type="button" data-testid={"BTN_Enroule_tout"} onClick={() => void enrouleTout()}>
          {"Enroule tout"}
        </button>
        <button type="button" data-testid={"BTN_Deroule_tout"} onClick={() => void derouleTout()}>
          {"Déroule tout"}
        </button>
        <button type="button" data-testid={"FERMER"} onClick={() => void sortirEchap()}>
          {"Sortir (Echap)"}
        </button>
        <button type="button" data-testid={"BTN_SEL"} onClick={() => void btnSel()}>
          {"BTN_SEL"}
        </button>
        <button type="button" data-testid={"BTN_Transfer"} onClick={() => void valider()}>
          {"Valider"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
