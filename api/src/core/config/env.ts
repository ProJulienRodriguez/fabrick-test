/*
 * Configuration : le SEUL fichier qui lit process.env (règle « configuration-confinee » du
 * harnais). Le reste du code reçoit des valeurs typées. Aucun secret n'a de valeur par défaut :
 * sans réglage, la fonction qui en dépend reste inactive.
 */

/** Liste réglée par une variable (éléments séparés par `separateur`), vide sans réglage. */
function liste(valeur: string | undefined, separateur: RegExp): string[] {
  return (valeur ?? '')
    .split(separateur)
    .map((element) => element.trim())
    .filter((element) => element !== '');
}

/** Drapeau réglé par une variable : actif pour « 1 » ou « true », inactif sinon (défaut). */
function drapeau(valeur: string | undefined): boolean {
  return valeur === '1' || valeur?.toLowerCase() === 'true';
}

/** Compte de recette : identifiant et mot de passe lus dans l'environnement, jamais écrits dans le code. */
export interface CompteRecette {
  login: string;
  motDePasse: string;
}

function compte(login: string | undefined, motDePasse: string | undefined): CompteRecette[] {
  return login && motDePasse ? [{ login, motDePasse }] : [];
}

/**
 * Comptes de recette à amorcer au démarrage (recette seulement ; rien sans réglage) :
 * RECETTE_COMPTE_LOGIN / RECETTE_COMPTE_MOT_DE_PASSE (connexion), puis le compte dédié au
 * changement de mot de passe RECETTE_COMPTE_MDP_LOGIN / RECETTE_COMPTE_MDP_MOT_DE_PASSE.
 */
export function lireComptesRecette(source: Readonly<Record<string, string | undefined>> = process.env): CompteRecette[] {
  return [
    ...compte(source.RECETTE_COMPTE_LOGIN, source.RECETTE_COMPTE_MOT_DE_PASSE),
    ...compte(source.RECETTE_COMPTE_MDP_LOGIN, source.RECETTE_COMPTE_MDP_MOT_DE_PASSE),
  ];
}

const ENTIER = /^\d+$/;

/**
 * Entier strictement positif réglé par une variable : undefined sans réglage (aucune valeur par défaut) ;
 * une valeur illisible arrête le démarrage plutôt que de désactiver silencieusement le réglage.
 */
export function entierPositif(nom: string, valeur: string | undefined): number | undefined {
  const texte = valeur?.trim() ?? '';
  if (texte === '') return undefined;
  const nombre = ENTIER.test(texte) ? Number(texte) : Number.NaN;
  if (!Number.isSafeInteger(nombre) || nombre <= 0) throw new Error(`Réglage illisible (${nom}) : entier positif attendu.`);
  return nombre;
}

/** Groupe de recette : nom du groupe et identifiants des utilisateurs fictifs qui y sont rattachés. */
export interface GroupeRecette {
  codeGroupe: string;
  membres: string[];
}

/**
 * Groupes de recette à amorcer au démarrage (recette seulement ; rien sans réglage) : RECETTE_GROUPES,
 * groupes séparés par « ; », chacun « Nom » ou « Nom:login1,login2 » (utilisateurs fictifs rattachés).
 */
export function lireGroupesRecette(source: Readonly<Record<string, string | undefined>> = process.env): GroupeRecette[] {
  return liste(source.RECETTE_GROUPES, /;/).flatMap((entree) => {
    const separateur = entree.indexOf(':');
    const codeGroupe = (separateur < 0 ? entree : entree.slice(0, separateur)).trim();
    const membres = separateur < 0 ? [] : liste(entree.slice(separateur + 1), /,/);
    return codeGroupe === '' ? [] : [{ codeGroupe, membres }];
  });
}

/** Réglages de la connexion lus dans l'environnement (source : `source`, process.env par défaut). */
export function lireReglagesConnexion(source: Readonly<Record<string, string | undefined>> = process.env): {
  semainesValiditeMotDePasse: number | undefined;
} {
  return { semainesValiditeMotDePasse: entierPositif('CONNEXION_SEMAINES_VALIDITE_MDP', source.CONNEXION_SEMAINES_VALIDITE_MDP) };
}

/**
 * Modules actifs (Module_Actif, port ModulesActifsPort) : MODULES_ACTIFS, noms séparés par « ; », « , » ou des espaces ;
 * vide sans réglage (aucun module actif).
 */
export function lireModulesActifs(source: Readonly<Record<string, string | undefined>> = process.env): string[] {
  return liste(source.MODULES_ACTIFS, /[\s,;]+/);
}

/**
 * Coffre des secrets de service (DEC-42) : COFFRE_DOUBLURE = 1 retient la doublure en mémoire (recette seulement) ;
 * inactif par défaut, le coffre reste non branché (501) tant que celui de production n'est pas choisi.
 */
export function lireReglagesCoffre(source: Readonly<Record<string, string | undefined>> = process.env): { doublure: boolean } {
  return { doublure: drapeau(source.COFFRE_DOUBLURE) };
}

/**
 * Paramètres (port ParametresPort) sans base : PARAMETRES_DOUBLURE = 1 retient la doublure de recette en lecture seule
 * (core/socle/parametres-recette.ts, recette seulement) ; inactif par défaut, les paramètres restent non branchés (501).
 */
export function lireReglagesParametres(source: Readonly<Record<string, string | undefined>> = process.env): { doublure: boolean } {
  return { doublure: drapeau(source.PARAMETRES_DOUBLURE) };
}

/**
 * Port « courriel » (DEC-42) : COURRIEL_DOUBLURE = 1 retient la doublure sans envoi réel (recette seulement) ;
 * inactif par défaut, l'envoi passe par l'adaptateur SMTP (compte lu dans les paramètres, mot de passe au coffre).
 */
export function lireReglagesCourriel(source: Readonly<Record<string, string | undefined>> = process.env): { doublure: boolean } {
  return { doublure: drapeau(source.COURRIEL_DOUBLURE) };
}

/**
 * Adresse http(s) réglée par une variable : undefined sans réglage (aucune valeur par défaut) ; une valeur illisible
 * arrête le démarrage. Les identifiants dans l'adresse (« utilisateur:secret@ ») sont refusés : un secret va au coffre.
 */
export function adresseHttp(nom: string, valeur: string | undefined): string | undefined {
  const texte = valeur?.trim() ?? '';
  if (texte === '') return undefined;
  let adresse: URL;
  try {
    adresse = new URL(texte);
  } catch {
    throw new Error(`Réglage illisible (${nom}) : adresse http(s) attendue.`);
  }
  if (adresse.protocol !== 'https:' && adresse.protocol !== 'http:') throw new Error(`Réglage illisible (${nom}) : adresse http(s) attendue.`);
  if (adresse.username !== '' || adresse.password !== '') throw new Error(`Réglage refusé (${nom}) : identifiants interdits dans l'adresse.`);
  return texte;
}

/** Réglages de la facturation électronique Bee-Fact (port du module factures-d-achat, DEC-19). */
export interface ReglagesBeeFact {
  /** URL_BEE_FACT d'origine (BEEFACT_URL) : adresse du service ; absente, l'adaptateur HTTP reste non branché (501). */
  readonly url: string | undefined;
  /** Chemin_API d'origine (BEEFACT_CHEMIN_API) : préfixe des chemins de l'API ; vide sans réglage. */
  readonly cheminApi: string;
  /** BEEFACT_DOUBLURE = 1 retient la doublure en mémoire (recette seulement) ; inactif par défaut. */
  readonly doublure: boolean;
}

/**
 * Bee-Fact : BEEFACT_URL, BEEFACT_CHEMIN_API, BEEFACT_DOUBLURE. À reprendre : sources absentes (DEC-11) : valeurs
 * d'origine de URL_BEE_FACT et Chemin_API (Composant_DematFacture) ; aucune valeur par défaut. Le compte de connexion
 * (identifiant de DF_COMPTE, secret au coffre) n'est pas un réglage.
 */
export function lireReglagesBeeFact(source: Readonly<Record<string, string | undefined>> = process.env): ReglagesBeeFact {
  return {
    url: adresseHttp('BEEFACT_URL', source.BEEFACT_URL),
    cheminApi: source.BEEFACT_CHEMIN_API?.trim() ?? '',
    doublure: drapeau(source.BEEFACT_DOUBLURE),
  };
}

export const env = {
  /** Port d'écoute de l'API (3000 par défaut). */
  port: Number(process.env.PORT ?? 3000),
  /** Adresse d'écoute : 127.0.0.1 sur le poste, 0.0.0.0 dans un conteneur. */
  host: process.env.HOST ?? '127.0.0.1',
  /** Base cible ; absente : les dépôts gardent les données en mémoire. */
  databaseUrl: process.env.DATABASE_URL || undefined,
  /** Date de recette (RECETTE_DATE, AAAA-MM-JJ ou ISO 8601) : l'horloge du socle en part ; absente : horloge du système. */
  dateRecette: process.env.RECETTE_DATE || undefined,
  /** Adresses publiques de l'interface admises en écriture (ORIGINES_AUTORISEES, séparées par des virgules ou des espaces). */
  originesAutorisees: liste(process.env.ORIGINES_AUTORISEES, /[\s,]+/),
  /** Comptes de recette (voir lireComptesRecette). */
  comptesRecette: lireComptesRecette(),
  /** Groupes de recette et leurs utilisateurs fictifs (voir lireGroupesRecette). */
  groupesRecette: lireGroupesRecette(),
  /** Connexion (décision « Question L19 ») ; voir lireReglagesConnexion. */
  connexion: {
    /**
     * [CON-R15] PG_WDGPU_WD.nNombreSemainesMotPasseValide (CONNEXION_SEMAINES_VALIDITE_MDP, entier positif, en semaines) :
     * non renseigné en production tant que la revue sécurité n'a pas fixé de durée (pas d'expiration) ; réglé en recette.
     */
    semainesValiditeMotDePasse: lireReglagesConnexion().semainesValiditeMotDePasse,
  },
  /** Modules actifs (voir lireModulesActifs) : la licence d'origine est sans objet dans la cible. */
  modulesActifs: lireModulesActifs(),
  /** Autorisation par niveaux ([COM-R6], hypothèse du référent L12). */
  autorisation: {
    /**
     * tListeNiveau rangée au coffre (AUTORISATION_NIVEAUX_EMPREINTES) : empreintes séparées par des
     * espaces ou des sauts de ligne, la position donnant le niveau. À reprendre : sources absentes (DEC-11),
     * contenu de tListeNiveau.
     */
    empreintesNiveaux: liste(process.env.AUTORISATION_NIVEAUX_EMPREINTES, /\s+/),
    /** Mots de passe temporaires de niveau (AUTORISATION_MDP_TEMPORAIRES = 1) : actifs en recette, inactifs par défaut. */
    motsDePasseTemporaires: drapeau(process.env.AUTORISATION_MDP_TEMPORAIRES),
  },
  /** Coffre des secrets de service (voir lireReglagesCoffre). */
  coffre: lireReglagesCoffre(),
  /** Paramètres sans base (voir lireReglagesParametres). */
  parametres: lireReglagesParametres(),
  /** Envoi de courriel (voir lireReglagesCourriel). */
  courriel: lireReglagesCourriel(),
  /** Facturation électronique Bee-Fact (voir lireReglagesBeeFact). */
  beeFact: lireReglagesBeeFact(),
};
