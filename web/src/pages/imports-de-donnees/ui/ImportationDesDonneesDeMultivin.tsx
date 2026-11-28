import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Import_MultiVin (« Importation des données de MultiVin »), lot L18 — Imports de données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ImportationDesDonneesDeMultivin() {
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

  async function selRepertoire() {
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R1] si sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux → le message « Veuillez sélectionner un répertoire d'importation » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R2] si PAS (sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET PAS MonFichierLu.bFichier_Existe → le message « Le fichier : [MonFichierLu.sFichierTexte] est absent du répertoire : [sRep_Import] » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R3] si PAS (sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET MonFichierLu.bFichier_Existe ET HNbEnr(MonFichierLu.sTableHF) <> 0 → le message « La table : [MonFichierLu.sTableHF] comporte déjà des enregistrements, les enregistrements du fichier déjà présents dans la table seront ignorés. » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R4] si ListeSelect(Cmb_Campagne) < 1 → le message « La campagne d'affectation des parts sociales ,'est pas sélectionnée. » est affiché
    // À reprendre : appel MAJ_Rep_Import
    setMessage("« SelRepertoire » : à réaliser.");
  }

  async function voir() {
    // À reprendre : appel Affiche_Fichiers
    setMessage("« Voir » : à réaliser.");
  }

  async function retour() {
    setMessage("« Retour » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Import_MultiVin/RAD_VALIDE/R1] si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    // Règle d'origine : [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // À reprendre : création VITI_RECETTES_DOUANES (ligne ou valeurs à déterminer)
    // À reprendre : création ZCODESPOSTAUX (ligne ou valeurs à déterminer)
    // À reprendre : création VITI_SERVICES (ligne ou valeurs à déterminer)
    // À reprendre : création VITI_COMMUNES (ligne ou valeurs à déterminer)
    // À reprendre : création TYPE_APPORTEUR (ligne ou valeurs à déterminer)
    // À reprendre : création TRANSPORTEURS (ligne ou valeurs à déterminer)
    // À reprendre : création MODE_REGLEMENT (ligne ou valeurs à déterminer)
    // À reprendre : création SECTEUR (ligne ou valeurs à déterminer)
    // À reprendre : création DISTILLERIE_APPORTEUSE (ligne ou valeurs à déterminer)
    // À reprendre : création SITES_DISTILLERIES (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION (ligne ou valeurs à déterminer)
    // À reprendre : création CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : création APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : création RACINE_COMPTABLE (ligne ou valeurs à déterminer)
    // À reprendre : création APPORTEURS (ligne ou valeurs à déterminer)
    // À reprendre : création DECLARATION_RECOLTE (ligne ou valeurs à déterminer)
    // À reprendre : création CCCAVET4 (ligne ou valeurs à déterminer)
    // À reprendre : modification APPORTEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création PARTS_LIBELLE_MVT (ligne ou valeurs à déterminer)
    // À reprendre : création PARTS_CODEMVT (ligne ou valeurs à déterminer)
    // À reprendre : création PARTS_TYPES (ligne ou valeurs à déterminer)
    // À reprendre : création PARTS_HISTORIQUE_MVT (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue info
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
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R1] si sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux → le message « Veuillez sélectionner un répertoire d'importation » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R2] si PAS (sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET PAS MonFichierLu.bFichier_Existe → le message « Le fichier : [MonFichierLu.sFichierTexte] est absent du répertoire : [sRep_Import] » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R3] si PAS (sRep_Import = "" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET MonFichierLu.bFichier_Existe ET HNbEnr(MonFichierLu.sTableHF) <> 0 → le message « La table : [MonFichierLu.sTableHF] comporte déjà des enregistrements, les enregistrements du fichier déjà présents dans la table seront ignorés. » est affiché
    // Règle d'origine : [Fen_Import_MultiVin/controles_champs/R4] si ListeSelect(Cmb_Campagne) < 1 → le message « La campagne d'affectation des parts sociales ,'est pas sélectionnée. » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Import_MultiVin"}>
      <h1>{"Importation des données de MultiVin"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Répertoire des fichiers d'importation MultiVin:"}</span>
          <input data-testid={"Répertoire"} value={values["Répertoire"] ?? ''} onChange={(event) => change("Répertoire", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"FichierOK"}</span>
          <input data-testid={"Fichier"} value={values["Fichier"] ?? ''} onChange={(event) => change("Fichier", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FichierOK"} checked={values["FichierOK"] === 'true'} onChange={(event) => change("FichierOK", String(event.target.checked))} />
          {"Fichier présent"}
        </label>
        <label className="field">
          <span>{"Nbr Enreg"}</span>
          <input data-testid={"NbrEnreg"} value={values["NbrEnreg"] ?? ''} onChange={(event) => change("NbrEnreg", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ID"}</span>
          <input data-testid={"ID"} value={values["ID"] ?? ''} onChange={(event) => change("ID", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fichier"}</span>
          <input data-testid={"Table_HF"} value={values["Table_HF"] ?? ''} onChange={(event) => change("Table_HF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne d'affectation des parts sociales"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Campagne"} value={values["Cmb_Campagne"] ?? ''} onChange={(event) => change("Cmb_Campagne", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"SelRepertoire"} onClick={() => void selRepertoire()}>
          {"SelRepertoire"}
        </button>
        <button type="button" data-testid={"Img_Loupe"} onClick={() => void voir()}>
          {"Voir"}
        </button>
        <button type="button" data-testid={"Btn_Retour"} onClick={() => void retour()}>
          {"Retour"}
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
