import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Gestion_Niveau_Securite.Demande_Autorisation (docs/origine/procedures-3.md l. 1491-1588), selon
 * l'hypothèse du référent sur [COM-R6] (DECISIONS.md, « Pour [COM-R6] … ») : la liste de niveaux
 * (tListeNiveau) est un réglage du coffre, les mots de passe temporaires sont calculés sur la date du serveur.
 */

/** Code renvoyé quand le mot de passe n'a pas été saisi : l'interface pose la question, puis renvoie la demande. */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';

export function messageAccesRefuse(niveauDemande: number): string {
  return `Accès protégé niveau ${niveauDemande} refusé.`;
}

/** Question d'origine : « Mot de passe : » + RC + complément de question. */
export function questionMotDePasse(complementQuestion: string): string {
  return complementQuestion === '' ? 'Mot de passe :' : `Mot de passe :\n${complementQuestion}`;
}

/** SansEspace(sMotDePasse) <> "" : un mot de passe vide ferme la saisie sans message. */
export function motDePasseSaisi(motDePasse: string | undefined): motDePasse is string {
  return (motDePasse ?? '').trim() !== '';
}

/**
 * Mot de passe vide : la demande revient à l'interface avec la question d'origine (code
 * « autorisation_requise »), sans message de refus.
 */
export function exigerMotDePasse(motDePasse: string | undefined, complementQuestion: string): asserts motDePasse is string {
  if (!motDePasseSaisi(motDePasse)) {
    throw new BusinessError('conflict', questionMotDePasse(complementQuestion), CODE_AUTORISATION_REQUISE);
  }
}

function chiffres(date: Date): { jjmmaaaa: number; mmjj: number } {
  const deux = (n: number): string => String(n).padStart(2, '0');
  const jour = deux(date.getDate());
  const mois = deux(date.getMonth() + 1);
  return { jjmmaaaa: Number(`${jour}${mois}${date.getFullYear()}`), mmjj: Number(`${mois}${jour}`) };
}

/**
 * Mots de passe temporaires (entiers WinDev, partie entière) : niveau 2 = JJMMAAAA / MMJJ,
 * niveau 3 = JJMMAAAA / 7654, sur la date du serveur reçue en paramètre.
 */
export function motsDePasseTemporaires(dateServeur: Date): { niveau2: string; niveau3: string } {
  const { jjmmaaaa, mmjj } = chiffres(dateServeur);
  return { niveau2: String(Math.trunc(jjmmaaaa / mmjj)), niveau3: String(Math.trunc(jjmmaaaa / 7654)) };
}

/** Niveau accordé par un mot de passe temporaire (comparaison exacte de chaînes, niveau 2 d'abord), 0 sinon. */
export function niveauParMotDePasseTemporaire(motDePasse: string, dateServeur: Date): number {
  const { niveau2, niveau3 } = motsDePasseTemporaires(dateServeur);
  if (motDePasse === niveau2) return 2;
  if (motDePasse === niveau3) return 3;
  return 0;
}

/**
 * [COM-R6] SI Saisie(…, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET
 * PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → « Accès protégé niveau [nNiveauDemande] refusé. »
 */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) {
    throw new BusinessError('invalid', messageAccesRefuse(niveauDemande));
  }
}
