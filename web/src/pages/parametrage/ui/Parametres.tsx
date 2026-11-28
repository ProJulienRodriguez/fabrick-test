import { useEffect, useState } from 'react';
import { societeGateway } from '../../../entities/societe';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine Fen_Parametrage (« Paramètres »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Parametres() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const societe = useGateway(societeGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/societe", () => societe.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function selecteurRepertoire() {
    // À reprendre : appel Gestion_Param:Selectionne_Valeur_Parametre
    ouvrir("choix-imprimante");
  }

  async function ok() {
    // Règle d'origine : [WCP2_CWD_Parametres_Configuration/Valide_Enregistrement_Parametres/R1] si TableauInfo(:tParametre_Configuration_Modifies, tiNombreLignes) > 0 ET bContinue ET PAS Fonctions_Internes.Verifier_Valeur_Parametre(sFamille, sClef, sValeur) → le traitement est interrompu
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « Famille : [sFamille] Cle : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Cle : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Cle : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R4] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R5] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1) » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R6] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R7] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale] » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET Val(sValeur) < Val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET Val(sValeur) > Val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R10] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET Val(sValeur) < Val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Fonctions_Internes/Verifier_Valeur_Parametre/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET Val(sValeur) > Val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R1] si taille(sFamille) = 0 OU taille(sFamille) > 50 → le message « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R3] si Taille(sValeur) > 255 → le message « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R8] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R9] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "N" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R11] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> "" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Ecrit/R12] si bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = "D" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> "" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max) → le message « Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)] » est affiché
    // À reprendre : modification SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_PARAMS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Gestion_Param:Valide_Enregistrement_Parametres
    // À reprendre : appel Ferme
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function valeurParDefaut() {
    // À reprendre : appel Gestion_Param:Remet_Valeur_Par_Defaut
    setMessage("« Valeur par défaut » : à réaliser.");
  }

  async function detailDuParametre() {
    ouvrir("detail-du-parametre");
  }

  return (
    <section className="screen" data-ecran={"Fen_Parametrage"}>
      <h1>{"Paramètres"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Clef"}</span>
          <input data-testid={"Famille"} value={values["Famille"] ?? ''} onChange={(event) => change("Famille", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type_De_Valeur"}</span>
          <input data-testid={"Clef"} value={values["Clef"] ?? ''} onChange={(event) => change("Clef", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Valeur_Mem"}</span>
          <input data-testid={"Titre"} value={values["Titre"] ?? ''} onChange={(event) => change("Titre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Image"}</span>
          <input data-testid={"Valeur"} value={values["Valeur"] ?? ''} onChange={(event) => change("Valeur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Titre"}</span>
          <input data-testid={"Type_De_Valeur"} value={values["Type_De_Valeur"] ?? ''} onChange={(event) => change("Type_De_Valeur", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Selecteur_Repertoire"} checked={values["Selecteur_Repertoire"] === 'true'} onChange={(event) => change("Selecteur_Repertoire", String(event.target.checked))} />
          {"Selecteur_Repertoire"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Selecteur_Fichier"} checked={values["Selecteur_Fichier"] === 'true'} onChange={(event) => change("Selecteur_Fichier", String(event.target.checked))} />
          {"Selecteur_Fichier"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Selecteur_Couleur"} checked={values["Selecteur_Couleur"] === 'true'} onChange={(event) => change("Selecteur_Couleur", String(event.target.checked))} />
          {"Selecteur_Couleur"}
        </label>
        <label className="field">
          <span>{"Valeur"}</span>
          <input data-testid={"Valeur_Mem"} value={values["Valeur_Mem"] ?? ''} onChange={(event) => change("Valeur_Mem", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Selecteur_Imprimante"} checked={values["Selecteur_Imprimante"] === 'true'} onChange={(event) => change("Selecteur_Imprimante", String(event.target.checked))} />
          {"Selecteur_Imprimante"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Affiche_Ecran"} checked={values["Affiche_Ecran"] === 'true'} onChange={(event) => change("Affiche_Ecran", String(event.target.checked))} />
          {"Affiche_Ecran"}
        </label>
        <label className="field">
          <span>{"RTF"}</span>
          <input data-testid={"RTF"} value={values["RTF"] ?? ''} onChange={(event) => change("RTF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de paramètres"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type_Param"} value={values["Sel_Type_Param"] ?? ''} onChange={(event) => change("Sel_Type_Param", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"Image"} onClick={() => void selecteurRepertoire()}>
          {"Selecteur_Repertoire"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void ok()}>
          {"OK"}
        </button>
        <button type="button" data-testid={"Btn_Fermer"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Btn_Valeur_Par_Defaut"} onClick={() => void valeurParDefaut()}>
          {"Valeur par défaut"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void detailDuParametre()}>
          {"Détail du paramètre"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
