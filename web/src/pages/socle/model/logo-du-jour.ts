/*
 * Logo du jour de la page « Entrée » : traduction de la procédure locale `Affiche_Logo_SelonDate` de
 * l'écran d'origine (docs/origine/fen_entree.md) et des contrôles de lecture d'un paramètre
 * (`Parametre_Lit`, docs/origine/procedures.md). Fonctions pures : la date du jour et les définitions
 * de paramètres sont reçues en paramètre.
 */

/** Variante du logo de l'origine (une image par variante). */
export type CleVariante =
  | 'normal'
  | 'noel'
  | 'nouvel-an'
  | 'halloween'
  | 'printemps'
  | 'ete'
  | 'saint-valentin'
  | 'automne'
  | 'hiver'
  | 'premier-avril'
  | 'paques';

/** Une variante telle que la page la liste (repli « Variantes du logo »). */
export interface VarianteLogo {
  cle: CleVariante;
  libelle: string;
  nature: string;
  icone: 'star' | 'calendar';
}

/** Ordre et libellés du prototype validé (docs/maquettes/fen_entree.html). */
export const VARIANTES_LOGO: readonly VarianteLogo[] = [
  { cle: 'automne', libelle: 'Automne', nature: 'Variante saisonnière', icone: 'star' },
  { cle: 'normal', libelle: 'Normal', nature: 'Hors période particulière', icone: 'star' },
  { cle: 'hiver', libelle: 'Hiver', nature: 'Variante saisonnière', icone: 'star' },
  { cle: 'printemps', libelle: 'Printemps', nature: 'Variante saisonnière', icone: 'star' },
  { cle: 'ete', libelle: 'Été', nature: 'Variante saisonnière', icone: 'star' },
  { cle: 'nouvel-an', libelle: 'Nouvel An', nature: 'Fête', icone: 'calendar' },
  { cle: 'saint-valentin', libelle: 'Saint-Valentin', nature: 'Fête', icone: 'calendar' },
  { cle: 'premier-avril', libelle: '1er avril', nature: 'Fête', icone: 'calendar' },
  { cle: 'paques', libelle: 'Pâques', nature: 'Fête', icone: 'calendar' },
  { cle: 'halloween', libelle: 'Halloween', nature: 'Fête', icone: 'calendar' },
  { cle: 'noel', libelle: 'Noël', nature: 'Fête', icone: 'calendar' },
];

/** Logo retenu : sa variante et sa bulle d'aide (texte d'origine, vide pour le logo normal). */
export interface LogoRetenu {
  cle: CleVariante;
  bulle: string;
}

/** Plage de jours « MMJJ » (bornes incluses, comme `cas "1222" à "1225"` de l'origine). */
interface Plage {
  du: string;
  au: string;
}

/** Cas de l'origine, dans l'ordre du `selon` (le premier qui convient l'emporte). */
const CAS_DU_SELON: ReadonlyArray<{ plages: Plage[]; logo: LogoRetenu }> = [
  { plages: [{ du: '1222', au: '1225' }], logo: { cle: 'noel', bulle: 'Joyeux Noël !' } },
  {
    plages: [
      { du: '1228', au: '1231' },
      { du: '0101', au: '0103' },
    ],
    logo: { cle: 'nouvel-an', bulle: 'Bonne année !' },
  },
  { plages: [{ du: '1025', au: '1101' }], logo: { cle: 'halloween', bulle: 'Halloween, vive les sorcières mouhahahahaa !!!' } },
  { plages: [{ du: '0318', au: '0325' }], logo: { cle: 'printemps', bulle: "Tiens tiens tiens, c'est le printemps qui vient !" } },
  { plages: [{ du: '0618', au: '0625' }], logo: { cle: 'ete', bulle: "Voilà l'été, voilà l'été !" } },
  { plages: [{ du: '0212', au: '0214' }], logo: { cle: 'saint-valentin', bulle: 'Bonne fête les amoureux !' } },
  { plages: [{ du: '0918', au: '0925' }], logo: { cle: 'automne', bulle: "C'est l'automne\nLes feuilles mortes se ramassent à la pelle..." } },
  { plages: [{ du: '1218', au: '1221' }], logo: { cle: 'hiver', bulle: "Brrr c'est l'hiver!" } },
  { plages: [{ du: '0401', au: '0401' }], logo: { cle: 'premier-avril', bulle: "POISSON D'AVRIIIIIIIIIIL !!!" } },
];

const LOGO_NORMAL: LogoRetenu = { cle: 'normal', bulle: '' };

const JOUR_ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Numéro de jour (jours depuis l'origine UTC) d'une date « AAAA-MM-JJ ». */
function numeroDeJour(annee: number, mois: number, jour: number): number {
  return Math.round(Date.UTC(annee, mois - 1, jour) / 86_400_000);
}

/** Dimanche de Pâques (calendrier grégorien) de l'année : [mois, jour] (fonction `Pâques` du langage d'origine). */
export function paques(annee: number): [number, number] {
  const a = annee % 19;
  const b = Math.floor(annee / 100);
  const c = annee % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31);
  const jour = ((h + l - 7 * m + 114) % 31) + 1;
  return [mois, jour];
}

/**
 * Logo d'une date « AAAA-MM-JJ » quand le logo évènementiel est recherché (`bChercherLogo` vrai).
 * Règle d'origine (Affiche_Logo_SelonDate) : si 0 <= DateDifférence(date, Pâques(année)) <= 5, logo de
 * Pâques (« Joyeuses Pâques ! ») ; sinon, selon le jour « MMJJ », cas de `CAS_DU_SELON` ; autre cas :
 * logo normal. Une date illisible donne le logo normal.
 * DateDifférence(date de début, date de fin) rend « fin − début » (déduction d'après le langage
 * d'origine) : l'écart est donc Pâques − date, et le logo de Pâques couvre les 5 jours qui précèdent
 * Pâques et Pâques même. À valider par l'équipe (la consigne parle de « 0 à 5 jours après Pâques »).
 */
export function logoDeLaDate(dateIso: string): LogoRetenu {
  const jour = JOUR_ISO.exec(dateIso);
  if (!jour) return LOGO_NORMAL;
  const [annee, mois, quantieme] = [Number(jour[1]), Number(jour[2]), Number(jour[3])];
  const [moisPaques, jourPaques] = paques(annee);
  const ecart = numeroDeJour(annee, moisPaques, jourPaques) - numeroDeJour(annee, mois, quantieme);
  if (ecart >= 0 && ecart <= 5) return { cle: 'paques', bulle: 'Joyeuses Pâques !' };
  const mmjj = `${jour[2]}${jour[3]}`;
  const cas = CAS_DU_SELON.find(({ plages }) => plages.some(({ du, au }) => mmjj >= du && mmjj <= au));
  return cas ? cas.logo : LOGO_NORMAL;
}

/**
 * Règle d'origine (Affiche_Logo_SelonDate) : `bChercherLogo` = paramètre « logo évènementiel » égal à
 * « 1 », ou date demandée par l'utilisateur ; sans recherche, logo normal.
 */
export function logoAffiche(dateIso: string, parametreLogo: string, dateDemandee: boolean): LogoRetenu {
  const chercherLogo = parametreLogo === '1' || dateDemandee;
  return chercherLogo ? logoDeLaDate(dateIso) : LOGO_NORMAL;
}

/** Famille et clé du paramètre « logo évènementiel » (déclaré par `Ajoute_Parametre`, docs/origine/procedures-10.md). */
export const FAMILLE_LOGO = 'Dossier[Préférences]';
export const CLEF_LOGO = 'LogoEvenementiel';

/** Ce que la page lit d'une définition de paramètre (ligne de la ressource des définitions). */
export interface DefinitionParametre {
  IDSYS_PARAMS_DEFINITIONS?: number;
  Famille?: string;
  Clef?: string;
  Valeur_Par_Defaut?: string;
}

/** Résultat d'une lecture de paramètre : la valeur et les messages d'erreur d'origine à afficher. */
export interface LectureParametre {
  valeur: string;
  messages: string[];
}

/**
 * Lecture d'un paramètre (`Parametre_Lit`, valeur par défaut forcée vide, non silencieuse).
 * L'origine affiche chaque erreur (`Erreur`) puis poursuit : les messages s'accumulent.
 *
 * À reprendre : la valeur propre à l'utilisateur, à la campagne et à la société (recherche dans
 * SYS_PARAMS_VALEURS selon `Type_De_Parametre` et `Niveau_De_Deploiement`) dépend de la session :
 * elle viendra de la surface du lot L19 derrière le port « paramètres » (parametres.port.ts). Seule la
 * valeur par défaut de la définition est rendue ici (branche « pas de valeur enregistrée » de l'origine),
 * par l'adaptateur provisoire (parametres-provisoire.ts).
 */
export function lireParametre(definitions: readonly DefinitionParametre[], famille: string, clef: string): LectureParametre {
  const messages: string[] = [];
  // [COM-R3] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → « La famille doit être compris entre 0 et 50 caractéres »
  if (famille.length === 0 || famille.length > 50) messages.push('La famille doit être compris entre 0 et 50 caractéres');
  // [COM-R4] si Taille(sClef) = 0 OU Taille(sClef) > 50 → « La clé doit être compris entre 0 et 50 caractéres »
  if (clef.length === 0 || clef.length > 50) messages.push('La clé doit être compris entre 0 et 50 caractéres');
  // [COM-R7] Est_Parametre_Valide : faux si aucune définition (Famille, Clef).
  const definition = definitions.find((d) => d.Famille === famille && d.Clef === clef);
  if (!definition) {
    // [COM-R5] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)
    // → « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » ; renvoie la valeur par défaut forcée (vide).
    messages.push(`Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`);
    return { valeur: '', messages };
  }
  return { valeur: definition.Valeur_Par_Defaut ?? '', messages };
}

/** Ce que la page lit d'une valeur enregistrée de paramètre (ligne de la ressource des valeurs). */
export interface ValeurParametre {
  IDSYS_PARAMS_DEFINITIONS?: number;
  Valeur?: string;
}

/**
 * Lecture d'un paramètre dans les lignes déjà chargées (définitions et valeurs enregistrées) :
 * mêmes contrôles et messages que `lireParametre` ([COM-R3], [COM-R4], [COM-R5], [COM-R7]) ; si une
 * valeur est enregistrée pour la définition (même IDSYS_PARAMS_DEFINITIONS), c'est elle qui est rendue,
 * sinon la valeur par défaut de la définition.
 *
 * À reprendre : choix de la valeur selon l'utilisateur, la campagne et la société (`Type_De_Parametre`,
 * `Niveau_De_Deploiement`) : sources de Composant_Parametres absentes (DEC-11) ; la première valeur
 * enregistrée de la définition est retenue.
 */
export function lireParametreDansLignes(
  definitions: readonly DefinitionParametre[],
  valeurs: readonly ValeurParametre[],
  famille: string,
  clef: string,
): LectureParametre {
  const lecture = lireParametre(definitions, famille, clef);
  const definition = definitions.find((d) => d.Famille === famille && d.Clef === clef);
  if (definition?.IDSYS_PARAMS_DEFINITIONS === undefined) return lecture;
  const enregistree = valeurs.find((v) => v.IDSYS_PARAMS_DEFINITIONS === definition.IDSYS_PARAMS_DEFINITIONS && typeof v.Valeur === 'string');
  return enregistree?.Valeur === undefined ? lecture : { valeur: enregistree.Valeur, messages: lecture.messages };
}

/** Libellé d'une variante (repli « Variantes du logo »). */
export function libelleVariante(cle: CleVariante): string {
  return VARIANTES_LOGO.find((v) => v.cle === cle)?.libelle ?? '';
}

/** Jour local « AAAA-MM-JJ » d'un instant reçu (`Date_Actuelle` / `DateDuJour` de l'origine, poste de l'utilisateur). */
export function jourLocal(instant: Date): string {
  const deux = (n: number) => String(n).padStart(2, '0');
  return `${instant.getFullYear()}-${deux(instant.getMonth() + 1)}-${deux(instant.getDate())}`;
}

/**
 * Date choisie dans la sélection (`maSelection:Valeur_Date(1)`), renvoyée par le dialogue de sélection
 * à sa fermeture : une date « AAAA-MM-JJ », ou un objet dont la première valeur l'est ; sinon rien
 * (sélection abandonnée : l'origine sort sans changer le logo).
 * À reprendre : forme du résultat à accorder avec le dialogue de sélection (lot L20), pas encore construit.
 */
export function dateSelectionnee(resultat: unknown): string | undefined {
  if (typeof resultat === 'string') return JOUR_ISO.test(resultat) ? resultat : undefined;
  if (typeof resultat !== 'object' || resultat === null) return undefined;
  const premiere = Object.values(resultat as Record<string, unknown>)[0];
  return typeof premiere === 'string' && JOUR_ISO.test(premiere) ? premiere : undefined;
}
