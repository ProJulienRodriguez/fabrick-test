// Écran converti du prototype (page Connexion) : balisage du prototype validé, branché sur le port GPU_HistoMdp.
import { useEffect, useState, type KeyboardEvent, type MouseEvent, type SyntheticEvent } from 'react';
import { gpuHistoMdpGateway, type EtatExpiration } from '../../../entities/gpu-histomdp';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Message, SoclePage } from '../../../shared/ui';
import './connexion.css';
import { Aide, Avis, Badge, Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Case, Champ, Choix, Erreur, GrilleFormulaire, Icone, Libelle, Saisie } from '../../../shared/ds';

/** Plans de l'écran d'origine ouverts par une action (replis de la page). */
const PLAN_MODIF_MDP = 'plan-modif-mdp';
const PLAN_MESSAGE = 'plan-message';

/**
 * Délai entre « Enregistré. » et la fermeture de l'écran après une connexion réussie : le temps de lire
 * le compte rendu de l'écriture (session ouverte, Cree_Histo_MotPasse) avant que l'écran ne se ferme.
 */
const DELAI_FERMETURE_MS = 1500;

/** Texte d'une erreur levée par le port : le message de l'API, tel quel. */
const texteErreur = (cause: unknown) => (cause instanceof Error ? cause.message : String(cause));

/**
 * Complément du lien « Mot de passe oublié ? » après le contrôle d'expiration ([CON-R15]).
 * À l'origine, le libellé devient « <texte non lisible> : mot de passe expiré » ou
 * « <texte non lisible> : expire dans n jour(s) » ; le début illisible est remplacé par le libellé actuel.
 */
function complementExpiration(etat: EtatExpiration | null): string {
  if (etat === null) return '';
  if (etat.expire) return ' : mot de passe expiré';
  if (etat.joursRestants === null) return '';
  return ` : expire dans ${etat.joursRestants} jour(s)`;
}

/**
 * Actions hors périmètre de la première version (décision « Connexion : quel périmètre ? » de
 * DECISIONS.md : fournisseur d'identité externe, double authentification, inscription libre,
 * réinitialisation par e-mail) : elles ne sont pas branchées et n'appellent aucune API.
 */
function horsPerimetre() {
  // Hors périmètre (décision Connexion) : aucune action dans cette version.
}

/**
 * Écran d'origine Connexion (« Connexion »), lot L19 — Connexion.
 * Mode classique (gbModeBaaS = Faux, CONTRAT-LOT.md) : les contrôles sont faits par le serveur,
 * l'écran affiche son message tel quel.
 */
export default function Connexion() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'succes' | 'erreur'>('erreur');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const histoMdp = useGateway(gpuHistoMdpGateway);
  // État d'expiration du mot de passe de l'identifiant saisi ([CON-R15]) ; null : pas encore contrôlé.
  const [expiration, setExpiration] = useState<EtatExpiration | null>(null);
  // Message d'expiration renvoyé par le serveur ([CON-R15]) : à l'origine un toast (ToastAffiche) ; ici repris
  // dans l'avis du volet « Changement du mot de passe » tant que le mot de passe reste expiré.
  const [avisExpiration, setAvisExpiration] = useState('');
  // Erreur du changement de mot de passe (LIB_Erreur_ModifMDP de l'origine).
  const [erreurMdp, setErreurMdp] = useState('');
  const [plansOuverts, setPlansOuverts] = useState<Record<string, boolean>>({});
  const [enCours, setEnCours] = useState(false);
  // Connexion réussie (non superviseur) : l'écran se ferme après l'affichage de « Enregistré. ».
  const [fermeture, setFermeture] = useState(false);
  useEffect(() => {
    if (!fermeture) return undefined;
    const minuteur = window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
    return () => window.clearTimeout(minuteur);
  }, [fermeture]);
  const login = values["SAI_Login"] ?? '';
  // Mot de passe expiré : la saisie du mot de passe et « Se connecter » sont grisées.
  const grise = expiration?.expire === true;

  const basculerPlan = (plan: string, ouvert: boolean) => setPlansOuverts((current) => ({ ...current, [plan]: ouvert }));
  const suivrePlan = (plan: string) => (event: SyntheticEvent<HTMLDetailsElement>) => {
    const ouvert = event.currentTarget.open;
    basculerPlan(plan, ouvert);
  };

  function afficher(texte: string, ton: 'succes' | 'erreur') {
    setTonMessage(ton);
    setMessage(texte);
  }

  // Identifiant — sortie du champ : contrôle d'expiration du mot de passe.
  async function sortieIdentifiant() {
    // Déduction : un identifiant vide n'a pas d'utilisateur (gpwRechercheUtilisateur en erreur), donc pas de contrôle.
    if (login === '') return;
    try {
      setExpiration(await histoMdp.expiration(login));
    } catch (cause) {
      // Règle d'origine : [CON-R15] si HLitRechercheDernier(GPU_HistoMdp, Login, Identifiant) ET dDateActuelle > dDateButoire → le message « Votre mot de passe à expiré. Changez votre mot de passe. » est affiché
      // Le serveur renvoie ce message (400) ; l'écran grise alors le mot de passe et « Se connecter ».
      const texte = texteErreur(cause);
      setExpiration({ expire: true, joursRestants: null });
      setAvisExpiration(texte);
      afficher(texte, 'erreur');
    }
  }

  // Identifiant — à chaque modification : un mot de passe grisé par l'expiration est dégrisé.
  function changeIdentifiant(value: string) {
    change("SAI_Login", value);
    if (grise) {
      setExpiration(null);
      setAvisExpiration('');
    }
    // À reprendre : l'origine masque « Mot de passe oublié ? » quand l'identifiant est vide et l'affiche
    // selon gpwMode() = gpwModeGroupware (mode du groupware inconnu dans la cible) : le lien reste affiché.
  }

  async function seConnecter() {
    if (grise || enCours) return;
    // Règle d'origine : [CON-R5] si goUtilisateur.MotDePasseASaisir ET PAS Mot de passe.EstValide → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [CON-R6] si clUtilisateur.DoubleAuthentification = 1 → le traitement est interrompu
    // Règle d'origine : [CON-R7] si bConnexionOk _ET_ clUtilisateur.DoubleAuthentification = 2 → le traitement est interrompu
    // Règle d'origine : [CON-R8] si PAS bConnexionOk ET nCode = gpwErreur → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [CON-R9] si PAS bConnexionOk ET (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [CON-R10] si PAS bConnexionOk ET PAS (nCode = gpwErreur) ET PAS (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « Erreur de connexion [ErreurInfo(errRésumé)] » est affiché
    // [CON-R5], [CON-R8] à [CON-R10] et [CON-R15] sont contrôlées par le serveur (400, message affiché tel quel) ;
    // [CON-R6] et [CON-R7] (double authentification) sont hors périmètre (décision Connexion).
    // La création de la ligne GPU_HistoMdp à la première connexion (Cree_Histo_MotPasse) est faite par le serveur.
    setMessage('');
    setEnCours(true);
    try {
      const session = await histoMdp.seConnecter({ login, motDePasse: values["SAI_MotPasse"] ?? '' });
      // OnAuthentificationOK : un superviseur choisit son action (SEL_Action, puis « Validation ») ; sinon l'écran se ferme.
      // À reprendre : la mémorisation de la connexion automatique (gProcSauveUtilisateur, « Connexion automatique
      // sur ce poste ») n'a pas d'opération dans le contrat du lot.
      if (session.superviseur) {
        basculerPlan(PLAN_MESSAGE, true);
        return;
      }
      // Convention de l'application (aucun message de succès à l'origine, qui ferme la fenêtre) :
      // « Enregistré. » après l'écriture réussie, puis fermeture de l'écran comme à l'origine.
      afficher('Enregistré.', 'succes');
      setFermeture(true);
    } catch (cause) {
      afficher(texteErreur(cause), 'erreur');
    } finally {
      setEnCours(false);
    }
  }

  function toucheMotDePasse(event: KeyboardEvent<HTMLInputElement>) {
    // « Se connecter » est le bouton par défaut de l'écran d'origine : Entrée le déclenche.
    if (event.key === 'Enter') void seConnecter();
  }

  async function btnFermer() {
    // À l'origine, la fenêtre renvoie « annulation » à son appelant puis se ferme.
    fermer();
  }

  // Règle d'origine : [CON-R1] si gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
  // Règle d'origine : [CON-R2] si gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
  // Règle d'origine : [CON-R3] si PAS (gbModeBaaS) ET ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo()] » est affiché
  // Règle d'origine : [CON-R4] si PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur) → le message « [message traduit non lisible dans les sources] [ErreurInfo(errMessage)] » est affiché
  // Hors périmètre (décision Connexion) : les six « Connexion avec … » (fournisseur d'identité externe, OAuthConnecte).
  const connexionAvec = horsPerimetre;

  // Hors périmètre (décision Connexion) : inscription libre (« S'inscrire », « Valider l'inscription », « Annuler »).
  const sInscrire = horsPerimetre;
  const valider2 = horsPerimetre;
  const annuler = horsPerimetre;

  // Hors périmètre (décision Connexion) : double authentification.
  // « Je n'ai pas de code d'authentification » et la clé « XXXX XXXX XXXX XXXX » n'ont pas d'effet dans le code d'origine.
  const jeNAiPasDeCodeDAuthentification = horsPerimetre;
  const xxxxXxxxXxxxXxxx = horsPerimetre;
  // Règle d'origine : [CON-R11] si Taille(bufToken) = 0 _OU_ ErreurDétectée → le message « [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)] » est affiché
  const valider = horsPerimetre;
  // Règle d'origine : [CON-R12] si PAS COL_GPU_WD.bRecupInfoDoubleAuthentification(sCleTOTP, sLien, sErreur) → le message « [message traduit non lisible dans les sources] [sErreur] » est affiché
  // Règle d'origine : [COM-R292] si gProcRecupInfoDoubleAuth = Null → `COL_GPU_WD.bRecupInfoDoubleAuthentification` renvoie Faux (effet sur l'action à observer : l'appelant décide)
  const activerLaDoubleAuthentification = horsPerimetre;
  // Règle d'origine : [CON-R13] si PAS DoubleAuthVérifieCode(nCode, sCleTOTP) → le message « message traduit non lisible dans les sources » est affiché
  // Règle d'origine : [CON-R14] si PAS COL_GPU_WD.bActiveDoubleAuthentification(sCleTOTP, sErreur) → le message « [sErreur] » est affiché
  // Règle d'origine : [COM-R293] si gProcActiveDoubleAuthentification = Null → `COL_GPU_WD.bActiveDoubleAuthentification` renvoie Faux (effet sur l'action à observer : l'appelant décide)
  const validerEtSeConnecter = horsPerimetre;

  // Hors périmètre (décision Connexion) : réinitialisation du mot de passe par e-mail et son compte rendu (« Ok »).
  const reinitialiserLeMotDePasse = horsPerimetre;
  const annuler2 = horsPerimetre;
  const ok = horsPerimetre;

  async function enregistrerLeMotDePasse() {
    // Contrôles d'origine, dans l'ordre (Enregistrer le mot de passe.Clic, sans identifiant de règle) : critères du nouveau
    // mot de passe, nouveau égal à l'ancien, ancien incorrect, égal à l'un des trois derniers, échec de la modification.
    // Ils sont faits par le serveur, qui tient aussi l'historique (Maj_Histo_MotPasse) ; l'erreur s'affiche telle quelle.
    setErreurMdp('');
    setMessage('');
    try {
      const etat = await histoMdp.modifierMotDePasse({
        login,
        ancienMotDePasse: values["SAI_AncienMotPasse"] ?? '',
        nouveauMotDePasse: values["SAI_NouveauMotPasse"] ?? '',
      });
      setValues((current) => ({ ...current, SAI_AncienMotPasse: '', SAI_NouveauMotPasse: '' }));
      setExpiration(etat);
      if (!etat.expire) setAvisExpiration('');
      basculerPlan(PLAN_MODIF_MDP, false);
      // Le message de succès d'origine (toast) est illisible dans les sources : convention de l'application.
      afficher('Enregistré.', 'succes');
    } catch (cause) {
      const texte = texteErreur(cause);
      setErreurMdp(texte);
      afficher(texte, 'erreur');
    }
  }

  async function annuler3() {
    // Retour au plan de connexion, erreur effacée.
    setErreurMdp('');
    basculerPlan(PLAN_MODIF_MDP, false);
  }

  async function validation() {
    // Choix du superviseur (SEL_Action) : 1 lancement de l'application, 2 administration du groupware, sinon annulation ; puis fermeture.
    // À reprendre : la suite donnée à « administration du groupware » par l'appelant n'est pas décrite dans les sources.
    fermer(values["SEL_Action"] ?? '1');
  }

  function motDePasseOublie(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // Règle d'origine : [CON-R16] si PAS (gbModeBaaS) ET Identifiant = "" → le message « message traduit non lisible dans les sources » est affiché
    // À reprendre : le texte du message de [CON-R16] est illisible dans les sources ; la saisie reprend sur l'identifiant.
    if (login === '') {
      document.getElementById('cx-login')?.focus();
      return;
    }
    // Mode classique : ouverture du plan de changement du mot de passe.
    basculerPlan(PLAN_MODIF_MDP, true);
  }

  return (
      <div className="stack" data-page="connexion">
        <div className="card card--accent">
          <CarteEnTete>
            <span className="bubble" role="img" aria-label="Logo de l'application ClientX">
              <Icone nom="lock" />
            </span>
            <CarteTitre id="t-cx-appli">
              ClientX
            </CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            Distillerie coopérative · accès réservé aux utilisateurs inscrits · version 26.4
          </CarteSousTitre>
        </div>
        <div className="grid-main">
          <Carte id="plan-connexion" aria-labelledby="t-cx-connexion">
            <CarteEnTete>
              <CarteTitre id="t-cx-connexion">
                Identifiant et mot de passe
              </CarteTitre>
            </CarteEnTete>
            <fieldset className="field" aria-describedby="cx-action-aide">
              <legend className="label">
                Action
              </legend>
              <Libelle className="check">
                <Choix name="cx-action" value="1" checked={(values["SEL_Action"] ?? '1') === '1'} onChange={() => change("SEL_Action", '1')} />
                Se connecter
              </Libelle>
              <Libelle className="check">
                <Choix name="cx-action" value="2" checked={values["SEL_Action"] === '2'} onChange={() => change("SEL_Action", '2')} />
                Créer un compte
              </Libelle>
            </fieldset>
            <Aide id="cx-action-aide">
              Choix de l'action à mener sur cet écran.
            </Aide>
            <Aide>
              Les champs marqués * sont obligatoires.
            </Aide>
            <GrilleFormulaire>
              <Champ>
                <Libelle obligatoire htmlFor="cx-login">
                  Identifiant
                </Libelle>
                <Saisie id="cx-login" autoComplete="username" aria-required="true" value={login} onChange={(event) => changeIdentifiant(event.target.value)} onBlur={() => void sortieIdentifiant()} />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="cx-mdp">
                  Mot de passe
                </Libelle>
                <Saisie id="cx-mdp" type="password" autoComplete="current-password" aria-required="true" aria-describedby="cx-mdp-aide" disabled={grise} value={values["SAI_MotPasse"] ?? ''} onChange={(event) => change("SAI_MotPasse", event.target.value)} onKeyDown={toucheMotDePasse} />
                <Aide id="cx-mdp-aide">
                  Se connecter :
                  {" "}
                  <span className="kbd">
                    Entrée
                  </span>
                </Aide>
              </Champ>
              <Champ pleineLargeur>
                <Libelle className="check" htmlFor="cx-auto">
                  <Case className="switch switch--off" id="cx-auto" checked={values["INT_ConnexionAuto"] === 'true'} onChange={(event) => change("INT_ConnexionAuto", String(event.target.checked))} />
                  Connexion automatique sur ce poste
                </Libelle>
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <a href="#/connexion" onClick={motDePasseOublie}>
                Mot de passe oublié ?{complementExpiration(expiration)}
              </a>
              <span className="spacer"></span>
              <span className="muted">
                Nouvel utilisateur ?
              </span>
              <a href="#/connexion" onClick={() => sInscrire()}>
                S'inscrire
              </a>
            </div>
          </Carte>
          <Carte id="plan-oauth" aria-labelledby="t-cx-oauth">
            <CarteEnTete>
              <CarteTitre id="t-cx-oauth">
                Ou se connecter avec un autre compte
              </CarteTitre>
            </CarteEnTete>
            <div className="stack cx-oauth">
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble bubble--info" aria-hidden="true">
                  <Icone nom="user" />
                </span>
                {""}
                Connexion avec Google
              </Bouton>
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble bubble--info" aria-hidden="true">
                  <Icone nom="user" />
                </span>
                {""}
                Connexion avec Facebook
              </Bouton>
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble bubble--info" aria-hidden="true">
                  <Icone nom="user" />
                </span>
                {""}
                Connexion avec Microsoft
              </Bouton>
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble bubble--info" aria-hidden="true">
                  <Icone nom="user" />
                </span>
                {""}
                Connexion avec Salesforce
              </Bouton>
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble bubble--info" aria-hidden="true">
                  <Icone nom="user" />
                </span>
                {""}
                Connexion avec OpenID Connect
              </Bouton>
              <Bouton onClick={() => connexionAvec()}>
                <span className="bubble" aria-hidden="true">
                  <Icone nom="users" />
                </span>
                {""}
                Connexion avec un autre fournisseur d'identité
              </Bouton>
            </div>
          </Carte>
        </div>
        <details className="fold" id="plan-code">
          <summary>
            <CarteTitre id="t-cx-code">
              Code de double authentification
            </CarteTitre>
          </summary>
          <div className="fold__body">
            <Aide>
              Demandé après « Se connecter » quand la double authentification est active pour votre compte.
            </Aide>
            <GrilleFormulaire>
              <Champ>
                <Libelle obligatoire htmlFor="cx-code">
                  Code d'authentification
                </Libelle>
                <Saisie id="cx-code" inputMode="numeric" autoComplete="one-time-code" aria-required="true" aria-describedby="cx-code-aide" value={values["SAI_Code2FA"] ?? ''} onChange={(event) => change("SAI_Code2FA", event.target.value)} />
                <Aide id="cx-code-aide">
                  Code à 6 chiffres affiché par votre application d'authentification.
                </Aide>
              </Champ>
              <Champ>
                <Libelle className="check" htmlFor="cx-confiance">
                  <Case className="switch" id="cx-confiance" checked={values["INT_Confiance"] === 'true'} onChange={(event) => change("INT_Confiance", String(event.target.checked))} />
                  Faire confiance à cet appareil
                </Libelle>
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <Bouton variante="fantome" aria-describedby="t-cx-code" onClick={() => jeNAiPasDeCodeDAuthentification()}>
                Je n'ai pas de code d'authentification
              </Bouton>
              <span className="spacer"></span>
              <Bouton variante="principal" aria-describedby="t-cx-code" onClick={() => valider()}>
                <Icone nom="check" />
                Valider le code
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold" id="plan-activation">
          <summary>
            <CarteTitre id="t-cx-activ">
              Activation de la double authentification
            </CarteTitre>
          </summary>
          <div className="fold__body">
            <Aide>
              Demandée après « Se connecter » quand votre compte doit activer la double authentification.
            </Aide>
            <div className="row">
              <Bouton aria-describedby="t-cx-activ" onClick={() => activerLaDoubleAuthentification()}>
                <Icone nom="lock" />
                Activer la double authentification
              </Bouton>
            </div>
            <GrilleFormulaire>
              <Champ>
                <p className="label" id="cx-cle-lib">
                  Clé à saisir dans l'application d'authentification
                </p>
                <Bouton variante="fantome" aria-labelledby="cx-cle-lib cx-cle-val" onClick={() => xxxxXxxxXxxxXxxx()}>
                  <span id="cx-cle-val">
                    •••• •••• •••• ••••
                  </span>
                </Bouton>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="cx-code2">
                  Code de vérification
                </Libelle>
                <Saisie id="cx-code2" inputMode="numeric" autoComplete="one-time-code" aria-required="true" aria-describedby="cx-code2-aide" value={values["SAI_Code2FA1"] ?? ''} onChange={(event) => change("SAI_Code2FA1", event.target.value)} />
                <Aide id="cx-code2-aide">
                  Code à 6 chiffres affiché par l'application après l'ajout de la clé.
                </Aide>
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <span className="spacer"></span>
              <Bouton variante="principal" aria-describedby="t-cx-activ" onClick={() => validerEtSeConnecter()}>
                <Icone nom="check" />
                Valider et se connecter
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold" id="plan-inscription">
          <summary>
            <CarteTitre id="t-cx-inscr">
              Créer un compte
            </CarteTitre>
          </summary>
          <div className="fold__body">
            <Aide>
              Les champs marqués * sont obligatoires.
            </Aide>
            <GrilleFormulaire>
              <Champ pleineLargeur>
                <Libelle htmlFor="cx-login1">
                  Nom d'utilisateur (optionnel)
                </Libelle>
                <Saisie id="cx-login1" autoComplete="username" value={values["SAI_Login1"] ?? ''} onChange={(event) => change("SAI_Login1", event.target.value)} />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="cx-email">
                  Adresse e-mail
                </Libelle>
                <Saisie id="cx-email" type="email" autoComplete="email" placeholder="adresse e-mail masquée" aria-required="true" aria-invalid="true" aria-describedby="cx-email-err" value={values["SAI_Email"] ?? ''} onChange={(event) => change("SAI_Email", event.target.value)} />
                <Erreur id="cx-email-err">
                  <Icone nom="alert" role="img" aria-label="Erreur" />
                  Adresse e-mail à renseigner.
                </Erreur>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="cx-mdp1">
                  Mot de passe
                </Libelle>
                <Saisie id="cx-mdp1" type="password" autoComplete="new-password" aria-required="true" aria-invalid="true" aria-describedby="cx-mdp1-err" value={values["SAI_MotPasse1"] ?? ''} onChange={(event) => change("SAI_MotPasse1", event.target.value)} />
                <Erreur id="cx-mdp1-err">
                  <Icone nom="alert" role="img" aria-label="Erreur" />
                  Mot de passe à renseigner.
                </Erreur>
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <span className="spacer"></span>
              <Bouton variante="principal" aria-describedby="t-cx-inscr" onClick={() => valider2()}>
                <Icone nom="check" />
                Valider l'inscription
              </Bouton>
              <Bouton aria-describedby="t-cx-inscr" onClick={() => annuler()}>
                <Icone nom="x" />
                Annuler
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold" id="plan-mdp-oublie">
          <summary>
            <CarteTitre id="t-cx-oubli">
              Mot de passe oublié
            </CarteTitre>
          </summary>
          <div className="fold__body">
            <Aide>
              Les champs marqués * sont obligatoires.
            </Aide>
            <GrilleFormulaire>
              <Champ>
                <Libelle obligatoire htmlFor="cx-email-mdp">
                  Adresse e-mail
                </Libelle>
                <Saisie id="cx-email-mdp" type="email" autoComplete="email" placeholder="adresse e-mail masquée" aria-required="true" aria-invalid="true" aria-describedby="cx-email-mdp-err" value={values["SAI_Email_MDP"] ?? ''} onChange={(event) => change("SAI_Email_MDP", event.target.value)} />
                <Erreur id="cx-email-mdp-err">
                  <Icone nom="alert" role="img" aria-label="Erreur" />
                  Adresse e-mail à renseigner.
                </Erreur>
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <span className="spacer"></span>
              <a className="btn btn--primary" href="#/connexion" aria-describedby="t-cx-oubli" onClick={() => reinitialiserLeMotDePasse()}>
                <Icone nom="refresh" />
                Réinitialiser le mot de passe
              </a>
              <Bouton aria-describedby="t-cx-oubli" onClick={() => annuler2()}>
                <Icone nom="x" />
                Annuler
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold" id="plan-modif-mdp" open={plansOuverts[PLAN_MODIF_MDP] ?? false} onToggle={suivrePlan(PLAN_MODIF_MDP)}>
          <summary>
            <CarteTitre id="t-cx-modif">
              Changement du mot de passe
            </CarteTitre>
          </summary>
          <div className="fold__body">
            {grise && avisExpiration && (
              // Règle d'origine : [CON-R15] message du serveur tel quel (« à expiré », faute d'origine ; la maquette
              // l'écrit « a expiré » : écart signalé, non corrigé). Affiché seulement quand le mot de passe est expiré.
              <Avis ton="alerte">
                <Icone nom="alert" />
                <div>
                  <strong>
                    Mot de passe expiré
                  </strong>
                  {" "}
                  <span>{avisExpiration}</span>
                </div>
              </Avis>
            )}
            <Aide>
              Les champs marqués * sont obligatoires.
            </Aide>
            <GrilleFormulaire>
              <Champ>
                <Libelle obligatoire htmlFor="cx-ancien">
                  Ancien mot de passe
                </Libelle>
                <Saisie id="cx-ancien" type="password" autoComplete="current-password" aria-required="true" value={values["SAI_AncienMotPasse"] ?? ''} onChange={(event) => change("SAI_AncienMotPasse", event.target.value)} />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="cx-nouveau">
                  Nouveau mot de passe
                </Libelle>
                <Saisie id="cx-nouveau" type="password" autoComplete="new-password" aria-required="true" aria-invalid={erreurMdp ? 'true' : undefined} aria-describedby={erreurMdp ? 'cx-nouveau-aide cx-nouveau-err' : 'cx-nouveau-aide'} value={values["SAI_NouveauMotPasse"] ?? ''} onChange={(event) => change("SAI_NouveauMotPasse", event.target.value)} />
                <Aide id="cx-nouveau-aide">
                  Il doit être différent des mots de passe déjà utilisés.
                </Aide>
                {erreurMdp && (
                  <Erreur id="cx-nouveau-err">
                    <Icone nom="alert" role="img" aria-label="Erreur" />
                    {erreurMdp}
                  </Erreur>
                )}
              </Champ>
            </GrilleFormulaire>
            <div className="row">
              <span className="spacer"></span>
              <Bouton variante="principal" aria-describedby="t-cx-modif" onClick={() => void enregistrerLeMotDePasse()}>
                <Icone nom="check" />
                Enregistrer le mot de passe
              </Bouton>
              <Bouton aria-describedby="t-cx-modif" onClick={() => void annuler3()}>
                <Icone nom="x" />
                Annuler
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold" id="plan-message" open={plansOuverts[PLAN_MESSAGE] ?? false} onToggle={suivrePlan(PLAN_MESSAGE)}>
          <summary>
            <CarteTitre id="t-cx-message">
              Compte rendu de la demande
            </CarteTitre>
          </summary>
          <div className="fold__body">
            <ul className="list">
              <li className="list__item">
                <span className="bubble bubble--success" role="img" aria-label="Demande aboutie">
                  <Icone nom="check" />
                </span>
                <span className="list__main">
                  <strong>
                    Demande aboutie
                  </strong>
                  <small>
                    Inscription ou réinitialisation du mot de passe prise en compte : le message de confirmation du traitement s'affiche ici.
                  </small>
                </span>
              </li>
              <li className="list__item">
                <span className="bubble bubble--danger" role="img" aria-label="Demande refusée">
                  <Icone nom="x" />
                </span>
                <span className="list__main">
                  <strong>
                    Demande refusée
                  </strong>
                  <small>
                    Le message d'erreur renvoyé par le traitement s'affiche ici.
                  </small>
                </span>
              </li>
            </ul>
            <div className="row">
              <span className="spacer"></span>
              <Bouton variante="principal" aria-describedby="t-cx-message" onClick={() => ok()}>
                <Icone nom="check" />
                Ok
              </Bouton>
              <Bouton aria-describedby="t-cx-message" onClick={() => void validation()}>
                Validation
              </Bouton>
            </div>
          </div>
        </details>
        <details className="fold">
          <summary>
            Messages de la connexion
          </summary>
          <div className="fold__body">
            <ul className="list">
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Connexion à GPU_HistoMdp échouée. Contacter ICS. [détail de l'erreur]
                  </strong>
                  <small>
                    Ouverture · le fichier d'historique des mots de passe ne peut pas être ouvert
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Reconnexion impossible : utilisateur non identifié
                  </strong>
                  <small>
                    Ouverture · adresse e-mail et identifiant vides, ou erreur de code 44 · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Échec de l'identification auprès du service · [résumé de l'erreur]
                  </strong>
                  <small>
                    Connexion avec … · code d'autorisation ou jeton non reçu du service, ou erreur détectée · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Ajout de l'utilisateur impossible · [message d'erreur]
                  </strong>
                  <small>
                    Connexion avec … · l'utilisateur identifié par le service ne peut pas être créé · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Mot de passe non valide
                  </strong>
                  <small>
                    Se connecter · mot de passe à saisir et saisie non valide · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Identifiant inconnu ou mot de passe invalide
                  </strong>
                  <small>
                    Se connecter · utilisateur inconnu ou mot de passe invalide · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Erreur de connexion [résumé de l'erreur]
                  </strong>
                  <small>
                    Se connecter · toute autre erreur de connexion
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="info">
                  Compte rendu
                </Badge>
                <span className="list__main">
                  <strong>
                    Double authentification demandée
                  </strong>
                  <small>
                    Se connecter · compte à double authentification : la connexion s'arrête et ouvre « Activation de la double authentification » ou « Code de double authentification »
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Échec de la validation du code · [résumé de l'erreur]
                  </strong>
                  <small>
                    Valider le code · jeton non reçu ou erreur détectée · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Activation de la double authentification impossible · [erreur]
                  </strong>
                  <small>
                    Activer la double authentification · clé non obtenue · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Code d'authentification incorrect
                  </strong>
                  <small>
                    Valider et se connecter · le code ne correspond pas à la clé · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    [erreur renvoyée par l'activation]
                  </strong>
                  <small>
                    Valider et se connecter · activation refusée
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Votre mot de passe a expiré. Changez votre mot de passe.
                  </strong>
                  <small>
                    Enregistrer le mot de passe · date limite du dernier mot de passe dépassée
                  </small>
                </span>
              </li>
              <li className="list__item">
                <span className="bubble bubble--warning" role="img" aria-label="Alerte sur l'identifiant">
                  <Icone nom="alert" />
                </span>
                <span className="list__main">
                  <strong>
                    Identifiant à renseigner
                  </strong>
                  <small>
                    Mot de passe oublié ? · identifiant vide · texte d'origine non lisible dans les sources
                  </small>
                </span>
              </li>
            </ul>
          </div>
        </details>
        <Message texte={message} ton={tonMessage} />
        <SoclePage>
          <Bouton variante="principal" aria-keyshortcuts="Enter" aria-describedby="t-cx-connexion" disabled={grise || enCours} onClick={() => void seConnecter()}>
            <Icone nom="lock" />
            Se connecter
          </Bouton>
          <Bouton onClick={() => void btnFermer()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </SoclePage>
      </div>
  );
}
