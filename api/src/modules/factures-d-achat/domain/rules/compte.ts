import { BusinessError } from '../../../../core/errors/business-error';
import type { ReponseBeeFact } from '../facture-achat';
import { MESSAGE_BEE_FACT_401, MESSAGE_BEE_FACT_INJOIGNABLE } from './reponse-bee-fact';

/*
 * Règles d'origine des comptes de facturation électronique (DF_COMPTE) :
 * Compte (fiche) (RAD_CONTROLE, RAD_AFFICHE, Contrôle de validité de compte) et Liste de comptes
 * (SUPPRIME, RADBLOQUE), docs/origine ; Gestion_BeeFact.GBEEFACT_IN_Validite_Compte, docs/origine/procedures.md.
 */

/** Saisie de la fiche (Nom, Identifiant, Secret, IP publique). */
export interface SaisieCompte {
  readonly Nom?: string;
  readonly Identifiant?: string;
  /** Secret retenu : celui saisi, ou celui déjà rangé quand la fiche n'en transmet pas (la fiche d'origine l'affiche). */
  readonly Secret?: string;
  readonly IP_publique?: string;
}

/*
 * Messages de la cible (absents de l'origine) : RAD_CONTROLE fait RepriseSaisie sur le champ vide, sans message ; le
 * web doit dire quel champ manque. Signalés au rapport.
 */
export const MESSAGE_IP_PUBLIQUE_OBLIGATOIRE = 'L’IP publique est obligatoire.';
export const MESSAGE_SECRET_OBLIGATOIRE = 'Le secret est obligatoire.';
export const MESSAGE_NOM_OBLIGATOIRE = 'Le nom est obligatoire.';
export const MESSAGE_IDENTIFIANT_OBLIGATOIRE = 'L’identifiant est obligatoire.';

const vide = (valeur: string | undefined): boolean => (valeur ?? '').trim() === '';

/**
 * Compte (fiche).RAD_CONTROLE (l. 8, 11, 14, 17), dans cet ordre : SansEspace(IP publique) = "",
 * SansEspace(Secret) = "", SansEspace(Nom) = "", SansEspace(Identifiant) = "" → la saisie est refusée.
 */
export function controlerCompte(saisie: SaisieCompte): void {
  if (vide(saisie.IP_publique)) throw new BusinessError('invalid', MESSAGE_IP_PUBLIQUE_OBLIGATOIRE);
  if (vide(saisie.Secret)) throw new BusinessError('invalid', MESSAGE_SECRET_OBLIGATOIRE);
  if (vide(saisie.Nom)) throw new BusinessError('invalid', MESSAGE_NOM_OBLIGATOIRE);
  if (vide(saisie.Identifiant)) throw new BusinessError('invalid', MESSAGE_IDENTIFIANT_OBLIGATOIRE);
}

/**
 * Compte (fiche).RAD_AFFICHE (Modif, Consultation) : compte introuvable →
 * Zinfo("Le compte du  " + SansEspace(Nom) + " n'est pas disponible.", "Non enregistré."). À l'ouverture, Nom
 * n'est pas encore rempli : le nom est vide.
 */
export function messageCompteIndisponible(nom = ''): string {
  return `Le compte du  ${nom.trim()} n'est pas disponible.\nNon enregistré.`;
}

/** Compte (fiche).RAD_AFFICHE (Modif) : HErreurBlocage() → message d'origine, repris par le contrôle de version (DEC-26). */
export const MESSAGE_COMPTE_BLOQUE = 'Fichier DF_COMPTE bloqué par un autre poste. Le libérer';

/** Liste de comptes : sMessageSuppression, posée par Zouinon(non, …) avant la suppression. */
export const QUESTION_SUPPRESSION = "Voulez-vous supprimer l'enregistrement ?";

/** Liste de comptes.RADBLOQUE (l. 19) : l'enregistrement n'existe plus. */
export const MESSAGE_SUPPRIME_PAR_AUTRE_POSTE = "L'enregistrement vient d'être supprimé par un autre poste.";

/** RADBLOQUE l. 19 : SI HNumEnr(sNomFic) > 0 ET PAS (HEtat() = HEtatActif) → refus « … supprimé par un autre poste. ». */
export function verifierCompteExistant<T>(compte: T | undefined): T {
  if (compte === undefined) throw new BusinessError('not_found', MESSAGE_SUPPRIME_PAR_AUTRE_POSTE);
  return compte;
}

/** GBEEFACT_IN_Validite_Compte : password = SansCaractère(SansEspace(SsecretCpte), tab, sscTout). */
export function secretPourBeeFact(secret: string): string {
  return secret.trim().split('\t').join('');
}

export const MESSAGE_COMPTE_ACTIF = 'Compte bien actif !';
export const MESSAGE_COMPTE_NON_VALIDE = 'Compte non valide.';

/** Résultat de « Contrôle de validité de compte » : information, jamais un refus. */
export interface ValiditeCompte {
  readonly valide: boolean;
  /** zinfo du bouton : « Compte bien actif ! » ou « Compte non valide. ». */
  readonly message: string;
  /** Zerreur affiché avant (balerte = Vrai), s'il y en a un. */
  readonly alerte?: string;
}

const contenuEnTexte = (contenu: unknown): string => {
  if (contenu === undefined || contenu === null) return '';
  return typeof contenu === 'string' ? contenu : JSON.stringify(contenu);
};

/** Alerte de GBEEFACT_IN_Validite_Compte (balerte = Vrai, bSilencieux = Faux) ; undefined si la réponse est 200. */
function alerteValidite(reponse: ReponseBeeFact): string | undefined {
  if (reponse.erreurDetectee) return MESSAGE_BEE_FACT_INJOIGNABLE;
  if (reponse.codeEtat === 200) return undefined;
  // Règle l. 41 : PAS (ErreurDétectée) ET CodeEtat = 401 ET balerte → « 401 / Connexion à Bee-Fact refusée ».
  if (reponse.codeEtat === 401) return MESSAGE_BEE_FACT_401;
  return [String(reponse.codeEtat), contenuEnTexte(reponse.contenu)].filter((l) => l !== '').join('\n');
}

/**
 * Contrôle de validité de compte : le compte est valide si /api/login_check répond 200 avec un jeton non vide
 * (renvoyer (sToken <> "")) ; « Compte bien actif ! » sinon « Compte non valide. ».
 */
export function resultatValiditeCompte(reponse: ReponseBeeFact): ValiditeCompte {
  const alerte = alerteValidite(reponse);
  const contenu = reponse.contenu;
  const jeton =
    !reponse.erreurDetectee && reponse.codeEtat === 200 && contenu !== null && typeof contenu === 'object'
      ? contenuEnTexte((contenu as { token?: unknown }).token)
      : '';
  const valide = jeton !== '';
  return { valide, message: valide ? MESSAGE_COMPTE_ACTIF : MESSAGE_COMPTE_NON_VALIDE, ...(alerte === undefined ? {} : { alerte }) };
}
