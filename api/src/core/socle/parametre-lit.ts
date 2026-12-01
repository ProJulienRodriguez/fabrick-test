import { BusinessError } from '../errors/business-error';

/*
 * Composant_Parametres.Parametre_Lit (docs/origine/procedures-2.md l. 700 et suivantes, d'après la consigne du chef
 * de projet : le fichier n'est pas dans l'espace de travail). Fonctions pures : contrôles d'entrée, puis choix de la
 * ligne de SYS_PARAMS_VALEURS à lire. L'adaptateur sur base (ports-du-socle.ts) fait les lectures.
 */

/** Messages d'origine de Parametre_Lit. */
export const MESSAGES_PARAMETRE_LIT = {
  famille: 'La famille doit être compris entre 0 et 50 caractéres',
  clef: 'La clé doit être compris entre 0 et 50 caractéres',
  nonDefini: (famille: string, clef: string): string => `Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`,
};

const longueurInvalide = (texte: string): boolean => texte.length === 0 || texte.length > 50;

/**
 * [COM-R3] SI Taille(sFamille) = 0 OU Taille(sFamille) > 50 → « La famille doit être compris entre 0 et 50 caractéres »
 * [COM-R4] SI Taille(sClef) = 0 OU Taille(sClef) > 50 → « La clé doit être compris entre 0 et 50 caractéres »
 */
export function verifierFamilleEtClefLues(famille: string, clef: string): void {
  if (longueurInvalide(famille)) throw new BusinessError('invalid', MESSAGES_PARAMETRE_LIT.famille);
  if (longueurInvalide(clef)) throw new BusinessError('invalid', MESSAGES_PARAMETRE_LIT.clef);
}

/**
 * [COM-R5] SI PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → « Le paramètre [sFamille]
 * [sClef] n'est pas défini comme un paramètre valide ». Le port lit avec bSilencieuxSiParamNonDefini = Faux (valeur par
 * défaut de l'origine). À reprendre : la lecture silencieuse (bSilencieuxSiParamNonDefini = Vrai) n'est pas exposée.
 */
export function verifierParametreLuDefini(famille: string, clef: string, estDefini: boolean): void {
  if (!estDefini) throw new BusinessError('invalid', MESSAGES_PARAMETRE_LIT.nonDefini(famille, clef));
}

/** Colonnes de SYS_PARAMS_DEFINITIONS utiles au choix de la valeur. */
export interface DefinitionLue {
  id: string;
  typeDeParametre: string;
  niveauDeDeploiement: number;
  valeurParDefaut: string;
}

/**
 * Campagne de la ligne cherchée, selon SYS_PARAMS_DEFINITIONS.Niveau_De_Deploiement : 1 → 0, 2 → campagne en cours.
 * Autre niveau : undefined (à reprendre, la consigne ne décrit que 1 et 2).
 */
export function campagneCherchee(niveauDeDeploiement: number, campagneEnCours: () => Promise<number | undefined>): Promise<number | undefined> {
  if (niveauDeDeploiement === 1) return Promise.resolve(0);
  if (niveauDeDeploiement === 2) return campagneEnCours();
  return Promise.resolve(undefined);
}

/** Ligne de SYS_PARAMS_VALEURS cherchée, ou la raison pour laquelle elle ne peut pas l'être. */
export type CritereUtilisateurs = { utilisateurs: string } | { sansLigne: true } | { nonTraduit: true };

/**
 * Colonne Utilisateurs cherchée selon SYS_PARAMS_DEFINITIONS.Type_De_Parametre :
 * - « P » (poste) : à reprendre — la cible n'a pas de notion de poste (voir NomMachine, JournalSurBase) ;
 * - « U » (utilisateur) : l'identifiant de la session ; sans session, aucune ligne cherchée (déduction : valeur par défaut) ;
 * - « G » et autres : Utilisateurs vide.
 * Une seule ligne est cherchée, sans repli sur une autre valeur d'Utilisateurs : à défaut, Valeur_Par_Defaut.
 * À reprendre : repli éventuel sur la ligne « TOUS » (valeur par défaut de la colonne, schema.sql l. 30) quand la ligne
 * de l'utilisateur manque — absent de la règle citée, code de Composant_Parametres non fourni (DEC-11).
 */
export function utilisateursCherches(typeDeParametre: string, login: string | undefined): CritereUtilisateurs {
  if (typeDeParametre === 'P') return { nonTraduit: true };
  if (typeDeParametre === 'U') return login ? { utilisateurs: login } : { sansLigne: true };
  return { utilisateurs: '' };
}
