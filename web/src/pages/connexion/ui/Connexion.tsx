import { useEffect, useState } from 'react';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FEN_GPU_WD_Login (« Connexion »), lot L19 — Connexion.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Connexion() {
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

  async function sInscrire() {
    // À reprendre : appel ChangePlan
    setMessage("« S'inscrire » : à réaliser.");
  }

  async function connexionAvec() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function connexionAvec2() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function connexionAvec3() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function connexionAvec4() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function connexionAvec5() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function connexionAvec6() {
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/OAuthConnecte/R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel OAuthConnecte
    fermer();
  }

  async function seConnecter() {
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R1] si goUtilisateur.MotDePasseASaisir ET PAS SAI_MotPasse.EstValide → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R2] si clUtilisateur.DoubleAuthentification = 1 → le traitement est interrompu
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R3] si bConnexionOk _ET_ clUtilisateur.DoubleAuthentification = 2 → le traitement est interrompu
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R4] si PAS bConnexionOk ET nCode = gpwErreur → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R5] si PAS bConnexionOk ET (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Connexion.Clic/R6] si PAS bConnexionOk ET PAS (nCode = gpwErreur) ET PAS (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « Erreur de connexion [ErreurInfo(errRésumé)] » est affiché
    // À reprendre : création GPU_HistoMdp (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel ChangePlan
    // À reprendre : appel Erreur
    // À reprendre : appel Cree_Histo_MotPasse
    // À reprendre : appel OnAuthentificationOK
    fermer();
  }

  async function btnFermer() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function jeNAiPasDeCodeDAuthentification() {
    setMessage("« Je n'ai pas de code d'authentification » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_Se_connecter1.Clic/R1] si Taille(bufToken) = 0 _OU_ ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    // À reprendre : appel OnAuthentificationOK
    fermer();
  }

  async function activerLaDoubleAuthentification() {
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_ACTIVER2FA.Clic/R1] si PAS COL_GPU_WD.bRecupInfoDoubleAuthentification(sCleTOTP, sLien, sErreur) → le message « [message traduit non lisible dans les sources] [sErreur] » est affiché
    // Règle d'origine : [COL_GPU_WD/bRecupInfoDoubleAuthentification/R1] si gProcRecupInfoDoubleAuth = Null → `COL_GPU_WD.bRecupInfoDoubleAuthentification` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel COL_GPU_WD.bRecupInfoDoubleAuthentification
    // À reprendre : appel Erreur
    // À reprendre : appel ChangePlanDebut
    // À reprendre : appel ChangePlanFin
    setMessage("« Activer la double authentification » : à réaliser.");
  }

  async function validerEtSeConnecter() {
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_VALIDER2FA.Clic/R1] si PAS DoubleAuthVérifieCode(nCode, sCleTOTP) → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_VALIDER2FA.Clic/R2] si PAS COL_GPU_WD.bActiveDoubleAuthentification(sCleTOTP, sErreur) → le message « [sErreur] » est affiché
    // Règle d'origine : [COL_GPU_WD/bActiveDoubleAuthentification/R1] si gProcActiveDoubleAuthentification = Null → `COL_GPU_WD.bActiveDoubleAuthentification` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    // À reprendre : appel COL_GPU_WD.bActiveDoubleAuthentification
    // À reprendre : appel OnAuthentificationOK
    fermer();
  }

  async function xxxxXxxxXxxxXxxx() {
    setMessage("« XXXX XXXX XXXX XXXX » : à réaliser.");
  }

  async function valider2() {
    // À reprendre : appel AfficheInformation
    setMessage("« Valider » : à réaliser.");
  }

  async function annuler() {
    // À reprendre : appel ChangePlan
    setMessage("« Annuler » : à réaliser.");
  }

  async function reinitialiserLeMotDePasse() {
    // À reprendre : appel AfficheInformation
    setMessage("« Réinitialiser le mot de passe » : à réaliser.");
  }

  async function annuler2() {
    // À reprendre : appel ChangePlan
    setMessage("« Annuler » : à réaliser.");
  }

  async function enregistrerLeMotDePasse() {
    // Règle d'origine : [FEN_GPU_WD_Login/Controle_Validite_Expiration_MotPasse/R1] si HLitRechercheDernier(GPU_HistoMdp, Login, SAI_Login) ET dDateActuelle > dDateButoire → le message « Votre mot de passe à expiré. Changez votre mot de passe. » est affiché
    // À reprendre : création GPU_HistoMdp (ligne ou valeurs à déterminer)
    // À reprendre : modification GPU_HistoMdp (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue ToastAffiche
    // À reprendre : appel Controle_Validite_Redondance_MotPasse
    // À reprendre : appel Maj_Histo_MotPasse
    // À reprendre : appel ChangePlan
    setMessage("« Enregistrer le mot de passe » : à réaliser.");
  }

  async function annuler3() {
    // À reprendre : appel ChangePlan
    setMessage("« Annuler » : à réaliser.");
  }

  async function validation() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function ok() {
    // À reprendre : appel ChangePlan
    setMessage("« Ok » : à réaliser.");
  }

  async function motDePasseOublie() {
    // Règle d'origine : [FEN_GPU_WD_Login/BTN_MotPasseOublie.Clic/R1] si PAS (gbModeBaaS) ET SAI_Login = "" → le message « message traduit non lisible dans les sources » est affiché
    // À reprendre : dialogue ToastAffiche
    // À reprendre : appel ChangePlan
    setMessage("« Mot de passe oublié ? » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_GPU_WD_Login"}>
      <h1>{"Connexion"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant"}</span>
          <input data-testid={"SAI_Login"} value={values["SAI_Login"] ?? ''} onChange={(event) => change("SAI_Login", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Confiance"} checked={values["INT_Confiance"] === 'true'} onChange={(event) => change("INT_Confiance", String(event.target.checked))} />
          {"INT_Confiance"}
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"SAI_Code2FA"} value={values["SAI_Code2FA"] ?? ''} onChange={(event) => change("SAI_Code2FA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"SAI_Code2FA1"} value={values["SAI_Code2FA1"] ?? ''} onChange={(event) => change("SAI_Code2FA1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mot de passe"}</span>
          <input data-testid={"SAI_MotPasse1"} value={values["SAI_MotPasse1"] ?? ''} onChange={(event) => change("SAI_MotPasse1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom d'utilisateur (optionnel)"}</span>
          <input data-testid={"SAI_Login1"} value={values["SAI_Login1"] ?? ''} onChange={(event) => change("SAI_Login1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email"}</span>
          <input data-testid={"SAI_Email"} value={values["SAI_Email"] ?? ''} onChange={(event) => change("SAI_Email", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email"}</span>
          <input data-testid={"SAI_Email_MDP"} value={values["SAI_Email_MDP"] ?? ''} onChange={(event) => change("SAI_Email_MDP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ancien mot de passe"}</span>
          <input data-testid={"SAI_AncienMotPasse"} value={values["SAI_AncienMotPasse"] ?? ''} onChange={(event) => change("SAI_AncienMotPasse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nouveau mot de passe"}</span>
          <input data-testid={"SAI_NouveauMotPasse"} value={values["SAI_NouveauMotPasse"] ?? ''} onChange={(event) => change("SAI_NouveauMotPasse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_Action"} value={values["SEL_Action"] ?? ''} onChange={(event) => change("SEL_Action", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Mot de passe"}</span>
          <input data-testid={"SAI_MotPasse"} value={values["SAI_MotPasse"] ?? ''} onChange={(event) => change("SAI_MotPasse", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_ConnexionAuto"} checked={values["INT_ConnexionAuto"] === 'true'} onChange={(event) => change("INT_ConnexionAuto", String(event.target.checked))} />
          {"Interrupteur"}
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
        <button type="button" data-testid={"BTN_CreationCompte"} onClick={() => void sInscrire()}>
          {"S'inscrire"}
        </button>
        <button type="button" data-testid={"BTN_Connexion_1"} onClick={() => void connexionAvec()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion_2"} onClick={() => void connexionAvec2()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion_3"} onClick={() => void connexionAvec3()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion_4"} onClick={() => void connexionAvec4()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion_5"} onClick={() => void connexionAvec5()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion_6"} onClick={() => void connexionAvec6()}>
          {"Connexion avec ..."}
        </button>
        <button type="button" data-testid={"BTN_Connexion"} onClick={() => void seConnecter()}>
          {"Se connecter"}
        </button>
        <button type="button" data-testid={"BTN_Fermer"} onClick={() => void btnFermer()}>
          {"BTN_Fermer"}
        </button>
        <button type="button" data-testid={"BTN_PasDeCode"} onClick={() => void jeNAiPasDeCodeDAuthentification()}>
          {"Je n'ai pas de code d'authentification"}
        </button>
        <button type="button" data-testid={"BTN_Se_connecter1"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_ACTIVER2FA"} onClick={() => void activerLaDoubleAuthentification()}>
          {"Activer la double authentification"}
        </button>
        <button type="button" data-testid={"BTN_VALIDER2FA"} onClick={() => void validerEtSeConnecter()}>
          {"Valider et se connecter"}
        </button>
        <button type="button" data-testid={"BTN_CleTOTP"} onClick={() => void xxxxXxxxXxxxXxxx()}>
          {"XXXX XXXX XXXX XXXX"}
        </button>
        <button type="button" data-testid={"BTN_Inscription"} onClick={() => void valider2()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_ReinitMotPasse"} onClick={() => void reinitialiserLeMotDePasse()}>
          {"Réinitialiser le mot de passe"}
        </button>
        <button type="button" data-testid={"BTN_Annuler1"} onClick={() => void annuler2()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_ModifMotPasse"} onClick={() => void enregistrerLeMotDePasse()}>
          {"Enregistrer le mot de passe"}
        </button>
        <button type="button" data-testid={"BTN_Annuler2"} onClick={() => void annuler3()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_Validation"} onClick={() => void validation()}>
          {"Validation"}
        </button>
        <button type="button" data-testid={"BTN_RetourMessage"} onClick={() => void ok()}>
          {"Ok"}
        </button>
        <button type="button" data-testid={"BTN_MotPasseOublie"} onClick={() => void motDePasseOublie()}>
          {"Mot de passe oublié ?"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
