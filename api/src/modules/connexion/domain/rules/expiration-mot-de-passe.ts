import { BusinessError } from '../../../../core/errors/business-error';

/*
 * [CON-R15] Connexion.Controle_Validite_Expiration_MotPasse (appelée à la sortie de
 * Login (nom d'utilisateur) et par Maj_Histo_MotPasse) :
 *   dDateButoire = GPU_HistoMdp.Date_Maj + PG_WDGPU_WD.nNombreSemainesMotPasseValide × 7 jours
 *   SI dDateActuelle > dDateButoire (comparaison stricte) → « Votre mot de passe à expiré. Changez votre mot de passe. »
 *   SINON SI DateDifférence(dDateActuelle, dDateButoire) <= 100 → annonce « expire dans n jour(s) »
 *   pas de ligne d'historique → « tout est ok ».
 * Nombre de semaines : réglage unique (application/reglages-connexion.ts) ; non renseigné, la règle
 * n'est pas évaluée (décisions « Quelle est la valeur de PG_WDGPU_WD.nNombreSemainesMotPasseValide » et « Question L19 »).
 * Message d'origine conservé tel quel (« à expiré » : faute d'origine, signalée sans correction).
 */
export const MESSAGE_MOT_DE_PASSE_EXPIRE = 'Votre mot de passe à expiré.\nChangez votre mot de passe.';

/** Seuil d'annonce des jours restants (DateDifférence(...) <= 100, borne incluse). */
export const SEUIL_ANNONCE_JOURS = 100;

const JOUR_MS = 24 * 60 * 60 * 1000;
const DATE_ISO = /^(\d{4})-(\d{2})-(\d{2})/;

/** Numéro de jour (UTC) d'une date AAAA-MM-JJ, ou undefined si elle est vide ou illisible. */
function numeroDeJour(date: string | undefined | null): number | undefined {
  const morceaux = DATE_ISO.exec(date ?? '');
  if (!morceaux) return undefined;
  return Math.round(Date.UTC(Number(morceaux[1]), Number(morceaux[2]) - 1, Number(morceaux[3])) / JOUR_MS);
}

export interface EtatExpiration {
  /** dDateActuelle > dDateButoire. */
  expire: boolean;
  /** Jours restants, annoncés seulement s'ils sont <= 100 (sinon null). */
  joursRestants: number | null;
}

/**
 * État d'expiration d'un mot de passe.
 * @param dateMaj Date_Maj de la ligne GPU_HistoMdp du login (undefined : pas de ligne).
 * @param semaines nNombreSemainesMotPasseValide (undefined : réglage non renseigné).
 * @param aujourdhui date du jour AAAA-MM-JJ (horloge injectée).
 * À reprendre : Date_Maj vide (NULL) sur une ligne existante — la date butoir d'origine part alors d'une
 * date vide WinDev, comportement non documenté : la règle n'est pas évaluée.
 */
export function etatExpiration(dateMaj: string | undefined | null, semaines: number | undefined, aujourdhui: string): EtatExpiration {
  const debut = numeroDeJour(dateMaj);
  const jour = numeroDeJour(aujourdhui);
  if (semaines === undefined || debut === undefined || jour === undefined) return { expire: false, joursRestants: null };
  const butoire = debut + semaines * 7;
  if (jour > butoire) return { expire: true, joursRestants: null };
  const restants = butoire - jour;
  return { expire: false, joursRestants: restants <= SEUIL_ANNONCE_JOURS ? restants : null };
}

/** [CON-R15] refuse un mot de passe expiré avec le message d'origine. */
export function exigerMotDePasseNonExpire(etat: EtatExpiration): void {
  if (etat.expire) throw new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_EXPIRE);
}
