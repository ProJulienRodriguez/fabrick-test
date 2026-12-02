/*
 * États France Agrimer (liste et fiche) : règles d'écran pures, appelées par EtatsFranceAgrimer.tsx et
 * EtatsFranceAgrimerFiche.tsx. Sources : docs/origine/table_etat_fragrimer_entete.md,
 * docs/origine/fiche_etat_fragrimer_entete.md, CONTRAT-LOT.md.
 * À revoir par un expert avant mise en production.
 */
import type { EtatFragrimerEntete } from '../../../entities/etat-fragrimer-entete';

/** Adresse de la page liste et clé du dialogue de la fiche (app/routes.ts, DIALOGUES). */
export const PAGE_ETATS_FRANCE_AGRIMER = 'etats-france-agrimer';
export const FICHE_ETATS_FRANCE_AGRIMER = 'etats-france-agrimer-fiche';

/** Liste paginée : 50 lignes au plus par page (consigne du 01/12). */
export const LIGNES_PAR_PAGE = 50;

/** Valeur « Tous » de la liste des types d'état (Variables.sTous, code "0" : RAD_AFFICHE l. 170 et l. 184). */
export const TYPE_ETAT_TOUS = '0';

// ——— Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg ———
// Consigne de l'équipe (option c) : codes et libellés des types d'état et des modes de calcul absents de l'espace
// (Tables_Memoires.tTab_TypeEtatFrAgrimer, tTab_ModeCalculFrAgrimer, constantes sFrAgrimer*, nModeCalculFrAgri_*,
// sTypeProduitMLVA_*). Valable pour L0, L3 (front et back, fiche-etat-fragrimer.ts aligné) et les éditions de L20.
// Revue obligatoire avant toute reprise de données. À revoir par un expert avant mise en production.

/** Codes des types d'état (sFrAgrimer*). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TYPE_ETAT_ENMARCS = 'ENMARCS';
export const TYPE_ETAT_ENLIES = 'ENLIES';
export const TYPE_ETAT_EMOVIN = 'EMOVIN';
export const TYPE_ETAT_DISTICRISE = 'DISTICRISE';
export const TYPE_ETAT_DPLC = 'DPLC';
export const TYPE_ETAT_DIVERS = 'DIVERS';

/** tTab_TypeEtatFrAgrimer (sCode, sLibelle). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TYPES_ETAT: ReadonlyArray<{ code: string; libelle: string }> = [
  { code: TYPE_ETAT_ENMARCS, libelle: 'Etat Nominatif des Marcs' },
  { code: TYPE_ETAT_ENLIES, libelle: 'Etat Nominatif des Lies' },
  { code: TYPE_ETAT_EMOVIN, libelle: 'E.M.O. des vins' },
  { code: TYPE_ETAT_DISTICRISE, libelle: 'Distillations de crise' },
  { code: TYPE_ETAT_DPLC, libelle: 'E.M.O. des D.P.L.C.' },
  { code: TYPE_ETAT_DIVERS, libelle: 'E.M.O. Contrats divers' },
];

/** Modes de calcul (nModeCalculFrAgri_*). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const MODE_CALCUL_AUCUN = 0;
export const MODE_CALCUL_POIDS = 1;
export const MODE_CALCUL_VOLUME = 2;
export const MODE_CALCUL_ALCP = 3;
export const MODE_CALCUL_OBTENU = 4;
export const MODE_CALCUL_COEF = 5;

/** tTab_ModeCalculFrAgrimer (+ Variables.sAucun pour 0). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const MODES_CALCUL: ReadonlyArray<{ code: number; libelle: string }> = [
  { code: MODE_CALCUL_AUCUN, libelle: 'Aucun' },
  { code: MODE_CALCUL_POIDS, libelle: 'Poids à affecter' },
  { code: MODE_CALCUL_VOLUME, libelle: 'Volume à affecter' },
  { code: MODE_CALCUL_ALCP, libelle: 'Alcool puissance à affecter' },
  { code: MODE_CALCUL_OBTENU, libelle: 'Alcool obtenu à affecter' },
  { code: MODE_CALCUL_COEF, libelle: "Coefficient d'obtention" },
];

/** Types M L V (sTypeProduitMLVA_*, DECISIONS.md). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TYPE_MLV_MARCS = 'M';
export const TYPE_MLV_LIES = 'L';
export const TYPE_MLV_VINS = 'V';

/** Libellé d'un type d'état (TableauCherche sur sCode) ; `undefined` si le code est inconnu. */
export function libelleTypeEtat(code: string | undefined): string | undefined {
  return TYPES_ETAT.find((type) => type.code === code)?.libelle;
}

/** Libellé d'un mode de calcul ; vide si le code est inconnu. */
export function libelleModeCalcul(code: number | undefined): string {
  return MODES_CALCUL.find((mode) => mode.code === code)?.libelle ?? '';
}

/**
 * Type d'état reçu par la page (contrat avec L0 : `#/etats-france-agrimer?type=<code>`, équivalent du paramètre
 * sTypeEtat de la liste d'origine). Sans paramètre ou avec un code inconnu : « Tous » ("0"), comme à l'origine.
 */
export function typeEtatDeAdresse(hash: string): string {
  const requete = hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '';
  const code = (new URLSearchParams(requete).get('type') ?? '').trim().toUpperCase();
  return libelleTypeEtat(code) === undefined ? TYPE_ETAT_TOUS : code;
}

/** Remplir_ComboModeCalcul (fiche l. 1408-1417) : options du mode de calcul selon le type d'état. */
export function modesCalculDuType(typeEtat: string | undefined): ReadonlyArray<{ code: number; libelle: string }> {
  const etatNominatifOuVins = typeEtat === TYPE_ETAT_ENMARCS || typeEtat === TYPE_ETAT_ENLIES || typeEtat === TYPE_ETAT_EMOVIN;
  const codes = [
    MODE_CALCUL_AUCUN,
    ...(typeEtat === TYPE_ETAT_ENMARCS ? [MODE_CALCUL_POIDS] : []),
    ...(typeEtat === TYPE_ETAT_ENLIES ? [MODE_CALCUL_VOLUME] : []),
    MODE_CALCUL_ALCP,
    etatNominatifOuVins ? MODE_CALCUL_OBTENU : MODE_CALCUL_COEF,
  ];
  return codes.map((code) => ({ code, libelle: libelleModeCalcul(code) }));
}

/** RADAffiche_Local l. 775-794 : type M L V posé en création selon le type d'état. */
export function typeMlvDuType(typeEtat: string): string {
  switch (typeEtat) {
    case TYPE_ETAT_ENMARCS:
      return TYPE_MLV_MARCS;
    case TYPE_ETAT_ENLIES:
      return TYPE_MLV_LIES;
    case TYPE_ETAT_EMOVIN:
    case TYPE_ETAT_DISTICRISE:
    case TYPE_ETAT_DPLC:
      return TYPE_MLV_VINS;
    default:
      return '';
  }
}

/**
 * RADAffiche_Local l. 848-860 : pour les états nominatifs (marcs, lies) et l'E.M.O. des vins, la liste des types
 * d'apport se limite au type paramétré (= paramètre), proposé en création ; pour les autres, elle l'exclut (≠ paramètre).
 */
export function typeApportLimiteAuParametre(typeEtat: string | undefined): boolean {
  return typeEtat === TYPE_ETAT_ENMARCS || typeEtat === TYPE_ETAT_ENLIES || typeEtat === TYPE_ETAT_EMOVIN;
}

/** RADAffiche_Local l. 769 et l. 807 : erreur en deux lignes (jointes par une espace), puis fermeture de la fiche. */
export function messageCodeEtatInconnu(code: string | undefined): string {
  return `Fiche Etat France Agrimer Code état ${code ?? ''} inconnu`;
}

// ——— Messages d'origine ———

/** [DR-R10] Ouvre_Fiche l. 417 : info en deux lignes, jointes par une espace dans un même texte. */
export const TYPE_APPORT_NON_PARAMETRE =
  "Le type d'apport pour les états France Agrimer n'est pas paramétré (Dans Etats France Agrimer / paramètres / préférences)";
/** [DR-R11] Supprimer l. 485. */
export const AUCUNE_LIGNE_SELECTIONNEE = 'Aucune ligne sélectionnée dans la liste en cours';
/** [DR-R12] Supprimer l. 473 : question de confirmation (Dialogue « Supprimer » / « Ne pas supprimer »). */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
/** Supprimer l. 513 : refus de la suppression, suivi du détail technique (message de l'API tel quel). */
export const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';
export const ENREGISTRE = 'Enregistré.';

/** Paramètre du type d'apport des états (Ouvre_Fiche l. 415 ; Déclarations globales de la fiche l. 25). */
export const FAMILLE_TYPE_APPORT = 'Apports[ApurementSV8]';
export const CLEF_TYPE_APPORT = 'TypeApport';

/** [COM-R5] Composant_Parametres.Parametre_Lit : paramètre absent des définitions. */
export function messageParametreNonDefini(famille: string, clef: string): string {
  return `Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`;
}

/** Message de refus d'une suppression (Supprimer l. 513) : « La suppression a été refusé. » puis le détail de l'API. */
export function messageSuppressionRefusee(detail: string): string {
  return `${SUPPRESSION_REFUSEE} Détail technique du refus : ${detail}`;
}

// ——— Paramètre du type d'apport ([COM-R5], [DR-R10]) ———

interface DefinitionParametre {
  IDSYS_PARAMS_DEFINITIONS?: number;
  Famille?: string;
  Clef?: string;
  Valeur_Par_Defaut?: string;
}

interface ValeurParametre {
  IDSYS_PARAMS_DEFINITIONS?: number;
  Utilisateurs?: string;
  Valeur?: string;
}

/** Valeur lue d'un paramètre ; `defini` faux si la paire (famille, clé) est absente des définitions ([COM-R7]). */
export interface ParametreLu {
  defini: boolean;
  valeur: string;
}

/**
 * Lecture d'un paramètre (Composant_Parametres.Parametre_Lit, source absente).
 * Hypothèse (registre, lecture de paramètre selon l'utilisateur, DECISIONS.md l. 570) : ligne de l'utilisateur, puis
 * ligne « TOUS », puis valeur par défaut de la définition. À reprendre : l'utilisateur de la session n'est pas connu
 * de l'interface (lot L19, connexion) : seule la ligne « TOUS » est lue ; la campagne et la société ne sont pas
 * filtrées (règle de déploiement absente). Lecture à remplacer par le port « paramètres » du socle (DEC-13).
 */
export function lireParametre(
  definitions: readonly DefinitionParametre[],
  valeurs: readonly ValeurParametre[],
  famille: string,
  clef: string,
): ParametreLu {
  // [COM-R7] HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef]) faux → paramètre non valide.
  const definition = definitions.find((d) => d.Famille === famille && d.Clef === clef);
  if (definition === undefined) return { defini: false, valeur: '' };
  const lignes = valeurs.filter((v) => v.IDSYS_PARAMS_DEFINITIONS === definition.IDSYS_PARAMS_DEFINITIONS);
  // Ligne commune d'un paramètre général (Utilisateurs vide : socle, api/src/core/socle/parametre-lit.ts,
  // utilisateursCherches, type « G »), sinon ligne « TOUS » (DECISIONS.md l. 570), sinon valeur par défaut.
  const commune = lignes.find((v) => (v.Utilisateurs ?? '').trim() === '') ?? lignes.find((v) => (v.Utilisateurs ?? '').trim().toUpperCase() === 'TOUS');
  return { defini: true, valeur: commune?.Valeur ?? definition.Valeur_Par_Defaut ?? '' };
}

/** Val() de WinDev : nombre en tête du texte, 0 sinon. */
function valeurNumerique(texte: string): number {
  const nombre = Number.parseFloat(texte.trim().replace(',', '.'));
  return Number.isFinite(nombre) ? nombre : 0;
}

/**
 * Contrôles d'Ouvre_Fiche en création (table_etat_fragrimer_entete.md l. 411-419), dans l'ordre d'origine. Rend les
 * messages à afficher ; une liste vide laisse la fiche s'ouvrir.
 * - [DR-R9] BDD.Controle_Avant_Modifications(ETAT_FRAGRIMER_ENTETE, "", 1) : aucun cas pour cette table
 *   (procedures.md, cas PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES seulement) : jamais interrompue.
 * - [COM-R5] paramètre absent des définitions → « Le paramètre … n'est pas défini comme un paramètre valide » ; la
 *   lecture rend alors une valeur vide (déduction : Val("") = 0), d'où aussi [DR-R10].
 * - [DR-R10] valeur ≤ 0 ou type d'apport introuvable dans APPORT_TYPE → message, la fiche ne s'ouvre pas.
 */
export function controlesAvantCreation(
  parametre: ParametreLu,
  typesApport: ReadonlyArray<{ IDAPPORT_TYPE?: number }>,
): string[] {
  const messages: string[] = [];
  // [COM-R5]
  if (!parametre.defini) messages.push(messageParametreNonDefini(FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT));
  // [DR-R10]
  const idTypeApport = valeurNumerique(parametre.valeur);
  if (idTypeApport <= 0 || !typesApport.some((t) => t.IDAPPORT_TYPE === idTypeApport)) messages.push(TYPE_APPORT_NON_PARAMETRE);
  return messages;
}

// ——— Liste (RAD_AFFICHE, Garder, ToutVoir) ———

/** Variables.nCampagneEnCours : campagne de la première société (HLitPremier(SOCIETE), plus petit identifiant). Déduction. */
export function campagneEnCours(societes: ReadonlyArray<{ IdSocieteSoc?: number; CampagneEnCours?: number }>): number | undefined {
  const premiere = societes.reduce<(typeof societes)[number] | undefined>(
    (retenue, societe) => (retenue === undefined || (societe.IdSocieteSoc ?? 0) < (retenue.IdSocieteSoc ?? 0) ? societe : retenue),
    undefined,
  );
  return premiere?.CampagneEnCours;
}

/** Filtres de la liste : campagne en cours, type d'état choisi, lignes gardées, recherche (ajout de la maquette). */
export interface FiltresListe {
  campagne?: number;
  typeEtat: string;
  gardees: ReadonlySet<number> | null;
  recherche: string;
}

/**
 * RAD_AFFICHE (l. 165-172) : P_Campagne = campagne en cours ; P_TypeEtat = type choisi sauf « Tous » ("0", valeur
 * aussi retenue sans type reçu : typeEtatDeAdresse). Garder : seules les lignes gardées
 * (P_ID_IN) jusqu'à « Tout Voir ». Recherche sur la référence ou le libellé : ajout de la maquette.
 */
export function lignesFiltrees(lignes: readonly EtatFragrimerEntete[], filtres: FiltresListe): EtatFragrimerEntete[] {
  const recherche = filtres.recherche.trim().toLowerCase();
  return lignes.filter((ligne) => {
    if (filtres.campagne !== undefined && filtres.campagne > 0 && Number(ligne.Campagne) !== filtres.campagne) return false;
    if (filtres.typeEtat !== '' && filtres.typeEtat !== TYPE_ETAT_TOUS && (ligne.TypeEtat ?? '') !== filtres.typeEtat) return false;
    if (filtres.gardees !== null && !filtres.gardees.has(Number(ligne.IDETAT_FRAGRIMER_ENTETE))) return false;
    if (recherche === '') return true;
    return String(ligne.IDETAT_FRAGRIMER_ENTETE ?? '').includes(recherche) || (ligne.LIBELLE ?? '').toLowerCase().includes(recherche);
  });
}

/** Grisage de « Nouveau » (RAD_AFFICHE l. 184) : grisé quand le type d'état choisi vaut « Tous » ("0"). */
export function nouveauGrise(typeEtat: string): boolean {
  return typeEtat === TYPE_ETAT_TOUS;
}

/** Page de lignes (rang à partir de 0) bornée au nombre de pages. */
export function pageDeLignes<T>(lignes: readonly T[], page: number): { lignes: T[]; page: number; debut: number; fin: number } {
  const derniere = Math.max(0, Math.ceil(lignes.length / LIGNES_PAR_PAGE) - 1);
  const courante = Math.min(Math.max(page, 0), derniere);
  const tranche = lignes.slice(courante * LIGNES_PAR_PAGE, (courante + 1) * LIGNES_PAR_PAGE);
  const debut = lignes.length === 0 ? 0 : courante * LIGNES_PAR_PAGE + 1;
  return { lignes: tranche, page: courante, debut, fin: courante * LIGNES_PAR_PAGE + tranche.length };
}

/** Nombre d'états affichés (badge de la carte et pied « Somme »). */
export function libelleNombreEtats(nombre: number, suffixe: string): string {
  return `${nombre} ${nombre > 1 ? 'états' : 'état'}${suffixe}`;
}

// ——— Fiche ———

/** Modes d'ouverture de la fiche (Ouvre_Fiche : « Création », « Modif », « Visu »). */
export type ModeFiche = 'Création' | 'Modif' | 'Visu';

/** Valeurs d'ouverture transmises par la liste à la fiche (`ouvrir(FICHE, …)`). */
export interface OuvertureFiche {
  mode: ModeFiche;
  /** Identifiants parcourus par Premier / Précédent / Suivant / Dernier (lignes choisies, sinon la liste affichée). */
  ids: number[];
  /** Rang de l'état affiché dans `ids`. */
  rang: number;
  /** Type d'état transmis (Combo_tTab_TypeEtatFrAgrimer), vide si aucun. */
  typeEtat: string;
}

/** Lecture des valeurs reçues par la fiche ; mode « Modif » par défaut (paramètre d'origine sModeOuverture="Modif"). */
export function lireOuverture(valeurs: Readonly<Record<string, unknown>>): OuvertureFiche {
  const mode: ModeFiche = valeurs.mode === 'Création' || valeurs.mode === 'Visu' ? valeurs.mode : 'Modif';
  const ids = String(valeurs.ids ?? '')
    .split('|')
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0);
  const rang = Math.min(Math.max(Number(valeurs.rang ?? 0) || 0, 0), Math.max(ids.length - 1, 0));
  return { mode, ids, rang, typeEtat: typeof valeurs.typeEtat === 'string' ? valeurs.typeEtat : '' };
}

/** Parcours des fiches (gclFiche:premier, precedent, suivant, dernier) : rang suivant, borné à la liste. */
export function rangParcouru(action: 'premier' | 'precedent' | 'suivant' | 'dernier', rang: number, total: number): number {
  if (total === 0) return 0;
  switch (action) {
    case 'premier':
      return 0;
    case 'precedent':
      return Math.max(rang - 1, 0);
    case 'suivant':
      return Math.min(rang + 1, total - 1);
    default:
      return total - 1;
  }
}

/**
 * Fiche vierge en création (RADAffiche_Local l. 762-795) : campagne en cours, type d'état transmis, libellé proposé
 * « <libellé du type> - <campagne> », type M L V selon le type. Pour les marcs, « Collecte par le distillateur » est
 * mise à -1 à l'origine (SEL_Collecte = -1, aucune option choisie) : laissée non renseignée, la saisie est exigée
 * au solde (SolderCochable l. 25). Le type d'apport proposé (nIdTypeApportFrAgrimer) est posé par la fiche, qui lit
 * le paramètre. `undefined` si le code d'état est inconnu (la fiche affiche alors messageCodeEtatInconnu et se ferme).
 */
export function ficheVierge(campagne: number | undefined, typeEtat: string): EtatFragrimerEntete | undefined {
  const libelle = libelleTypeEtat(typeEtat);
  if (libelle === undefined) return undefined;
  return {
    Campagne: campagne,
    TypeEtat: typeEtat,
    LIBELLE: `${libelle} - ${campagne ?? ''}`,
    TypeMLV: typeMlvDuType(typeEtat),
    SoldeAnnexe: false,
    ModeCalcul: MODE_CALCUL_AUCUN,
  };
}

/**
 * Colonnes écrites par la fiche et leur type (schéma ETAT_FRAGRIMER_ENTETE d'openapi.json, « colonnes de la ressource »
 * des cas d'usage creer et :id/modifier, CONTRAT-LOT.md). L'identifiant (readOnly) et la date de mise à jour, posés par
 * le serveur, n'en font pas partie ; aucune autre propriété (colonne jointe, champ d'écran) n'est envoyée.
 */
const COLONNES_FICHE = {
  TypeEtat: 'texte',
  LIBELLE: 'texte',
  OBSERVATIONS: 'texte',
  Commentaire: 'texte',
  TypeMLV: 'texte',
  TypeDeVin: 'texte',
  DateEtat: 'date',
  DebutPeriode: 'date',
  FinPeriode: 'date',
  DateExport: 'date',
  DateLivraison: 'date',
  ALCPAAffecter: 'decimal',
  VOLUMEAAffecter: 'decimal',
  CoefObtentionAlcool: 'decimal',
  AlcoolAObtenir: 'decimal',
  AlcoolLivre: 'decimal',
  PDSAAffecter: 'entier',
  Campagne: 'entier',
  ModeCalcul: 'entier',
  IDAPPORT_TYPE: 'entier',
  IDSITES_DISTILLERIES_Apport: 'entier',
  IDSITES_DISTILLERIES_Annexe: 'entier',
  IDTYPE_ALCOOL: 'entier',
  AideDistillation: 'booleen',
  Experimentation: 'booleen',
  Collecte: 'booleen',
  SoldeAnnexe: 'booleen',
  Redistillation: 'booleen',
  AideCarbuIndustrie: 'booleen',
} as const satisfies Partial<Record<keyof EtatFragrimerEntete, 'texte' | 'date' | 'decimal' | 'entier' | 'booleen'>>;

/** Valeur d'une colonne au type du schéma ; `undefined` si elle n'est pas renseignée ou pas convertible. */
function valeurColonne(type: (typeof COLONNES_FICHE)[keyof typeof COLONNES_FICHE], valeur: unknown): unknown {
  if (valeur === undefined || valeur === null || valeur === '') return undefined;
  switch (type) {
    case 'texte':
      return String(valeur);
    case 'date': {
      // format « date » (AAAA-MM-JJ) : une date relue avec son heure est ramenée au jour.
      const jour = /^\d{4}-\d{2}-\d{2}/.exec(String(valeur));
      return jour ? jour[0] : undefined;
    }
    case 'decimal':
      // DEC-33 : la valeur passe en chaîne décimale au point, sans arrondi ni passage par Number.
      return decimalSaisi(String(valeur));
    case 'entier': {
      // Identifiants, campagne, mode de calcul, poids (entiers) : un entier relu en texte est rendu en nombre.
      const nombre = typeof valeur === 'number' ? valeur : Number(String(valeur).trim());
      return Number.isFinite(nombre) ? nombre : undefined;
    }
    default:
      if (typeof valeur === 'boolean') return valeur;
      if (valeur === 1 || valeur === '1' || valeur === 'true') return true;
      if (valeur === 0 || valeur === '0' || valeur === 'false') return false;
      return undefined;
  }
}

/** Corps écrit par la fiche (creer, :id/modifier) : les seules colonnes de la ressource, renseignées, à leur type. */
export function corpsFiche(fiche: EtatFragrimerEntete): Record<string, unknown> {
  const corps: Record<string, unknown> = {};
  for (const [cle, type] of Object.entries(COLONNES_FICHE)) {
    const valeur = valeurColonne(type, (fiche as Record<string, unknown>)[cle]);
    if (valeur !== undefined) corps[cle] = valeur;
  }
  return corps;
}

/** Texte décimal au point (« -1840.50 ») : chiffres, point décimal facultatif. */
const TEXTE_DECIMAL = /^-?\d+(?:\.\d+)?$/;

/**
 * Saisie décimale (« 1 840,50 ») rendue en chaîne décimale au point (« 1840.50 »), sans arrondi ni passage par Number
 * (DEC-33) ; vide ou invalide : non renseigné.
 */
export function decimalSaisi(texte: string): string | undefined {
  const propre = texte.replace(/\s/g, '').replace(',', '.');
  return TEXTE_DECIMAL.test(propre) ? propre : undefined;
}

/**
 * Valeur décimale de l'API (« 1840.500000 » ou 1840.5) proposée à la saisie, sans arrondi : virgule décimale, zéros
 * de fin retirés (la valeur ne change pas).
 */
export function texteDecimalSaisie(valeur: number | string | null | undefined): string {
  if (valeur === undefined || valeur === null) return '';
  const texte = String(valeur).trim();
  if (!TEXTE_DECIMAL.test(texte)) return texte;
  const sansZeros = texte.includes('.') ? texte.replace(/0+$/, '').replace(/\.$/, '') : texte;
  return sansZeros.replace('.', ',');
}

/** Saisie numérique (« 1 840,00 ») rendue en nombre ; vide ou invalide : non renseigné. */
export function nombreSaisi(texte: string): number | undefined {
  const propre = texte.replace(/\s/g, '').replace(',', '.');
  if (propre === '') return undefined;
  const nombre = Number(propre);
  return Number.isFinite(nombre) ? nombre : undefined;
}

/**
 * Lignes de sélection d'un état (ETAT_FRAGRIMER_APPORTS / _APPORTEURS / _PRODUITS) à supprimer à l'enregistrement
 * (RADApres_Enregistrement) : celles de l'état dont l'identifiant n'est plus gardé. Sélecteur « Sel » à 1 : sélection
 * vidée, toutes ses lignes sont supprimées.
 */
export function lignesSelectionASupprimer<L>(lignes: readonly L[], idEtat: number, idEtatDe: (ligne: L) => number | undefined, garder: boolean): L[] {
  if (garder) return [];
  return lignes.filter((ligne) => idEtatDe(ligne) === idEtat);
}
