/*
 * Modèle de la page « Paramètres » (lot L4) : construction de la table des paramètres, valeurs
 * affichées et mémorisées, liste des modifications à enregistrer. Fonctions pures, sans accès aux données.
 *
 * Sources : docs/origine/fen_parametrage.md ; docs/origine/procedures-2.md (classe de configuration des
 * paramètres : Charge_Table_Parametres l. 1083-1176, Construit_Arbre_Parametres l. 1178-1246,
 * Enregistre_Ligne_Table_Parametres l. 1248-1299, Selectionne_Valeur_Parametre l. 1301-1404,
 * Valide_Enregistrement_Parametres l. 1406-1491, Remet_Valeur_Par_Defaut l. 1520-1582,
 * Supprime_Valeur l. 1584-1635) ; docs/origine/procedures-3.md (Parametre_Lit l. 1-140,
 * Parametre_Renvoie_Liste_Famille l. 212-300, Parametre_Renvoie_Liste_Cle l. 302-404,
 * Parametre_Renvoie_Tableau_Liste_Valeurs_Possibles l. 482-609, Parametre_Renvoie_Valeur_Affichee
 * l. 611-656, Ajout_Ligne_Table_Parametres l. 1261-1373).
 */
import type { SysParamsDefinitions } from '../../../entities/sys-params-definitions';
import type { SysParamsValeurs } from '../../../entities/sys-params-valeurs';
import { formatDate } from '../../../shared/ui';

/** « Type de paramètres » : rang du sélecteur d'origine → type de paramètre (Sel_Type_Param, à chaque modification). */
export const TYPES_PARAMETRE: ReadonlyArray<{ rang: string; code: string; libelle: string }> = [
  { rang: '1', code: 'G', libelle: 'Paramètres de la société' },
  { rang: '2', code: 'U', libelle: "Paramètres de l'utilisateur" },
  { rang: '3', code: 'P', libelle: 'Paramètres du poste' },
  // À reprendre : le libellé du 4e choix d'origine (tous les types) n'est pas relevé ; libellé descriptif.
  { rang: '4', code: '', libelle: 'Tous les paramètres' },
];

/** Fin d'initialisation d'origine : « Sel_Type_Param=4 ». */
export const TYPE_PARAMETRE_INITIAL = '4';

export function codeDuType(rang: string): string {
  return TYPES_PARAMETRE.find((type) => type.rang === rang)?.code ?? '';
}

/** Aide à la saisie d'une ligne (bouton placé à côté de la valeur), d'après la liste des valeurs possibles. */
export type Selecteur = 'repertoire' | 'fichier' | 'couleur' | 'imprimante' | 'ecran' | 'liste' | 'date' | 'aucun';

export interface LigneParametre {
  id?: number;
  famille: string;
  clef: string;
  titre: string;
  typeDeValeur: string;
  commentaire: string;
  valeurParDefaut: string;
  listeValeursPossibles: string;
  niveauDeDeploiement: number;
  selecteur: Selecteur;
  /** Valeur enregistrée (Table_Param.Valeur_Mem). */
  valeurMemorisee: string;
  /** Valeur montrée (Table_Param.Valeur). */
  valeurAffichee: string;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

export function cleDe(famille: string, clef: string): string {
  return `${famille}|${clef}`;
}

/**
 * Charge_Table_Parametres : bouton affiché (bAfficheFleche) et sélecteur selon la liste des valeurs possibles.
 * Selectionne_Valeur_Parametre : sans sélecteur dédié, un type « D » ouvre le calendrier, les autres le choix d'une valeur.
 */
export function selecteurDe(liste: string, typeDeValeur: string): Selecteur {
  switch (liste.toUpperCase()) {
    case 'SELECTREP':
      return 'repertoire';
    case 'SELECTFIC':
      return 'fichier';
    case 'SELECTCOUL':
      return 'couleur';
    case 'SELECTIMPR':
      return 'imprimante';
    default:
      break;
  }
  if (liste.slice(0, 'Ecran_'.length).toLowerCase() === 'ecran_') return 'ecran';
  if (liste === '' && typeDeValeur !== 'D' && typeDeValeur !== 'B') return 'aucun';
  return typeDeValeur === 'D' ? 'date' : 'liste';
}

/** Date mémorisée AAAAMMJJ valide (DateValide d'origine). */
export function estDateMemorisee(valeur: string): boolean {
  const jour = /^(\d{4})(\d{2})(\d{2})$/.exec(valeur);
  if (!jour) return false;
  const [annee, mois, quantieme] = [Number(jour[1]), Number(jour[2]), Number(jour[3])];
  if (mois < 1 || mois > 12 || quantieme < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const jours = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return quantieme <= jours[mois - 1];
}

/** DateVersChaîne : AAAAMMJJ → JJ/MM/AAAA. */
export function dateVersChaine(valeur: string): string {
  return estDateMemorisee(valeur) ? formatDate(`${valeur.slice(0, 4)}-${valeur.slice(4, 6)}-${valeur.slice(6, 8)}`) : valeur;
}

/** ChaîneVersDate : JJ/MM/AAAA (ou JJMMAAAA du masque 99/99/9999) → AAAAMMJJ ; vide si la saisie n'est pas une date. */
export function chaineVersDate(valeur: string): string {
  const jour = /^(\d{2})\/?(\d{2})\/?(\d{4})$/.exec(valeur.trim());
  if (!jour) return '';
  const memorisee = `${jour[3]}${jour[2]}${jour[1]}`;
  return estDateMemorisee(memorisee) ? memorisee : '';
}

/** EstNumérique (déduction : signe facultatif, décimales séparées par un point ou une virgule). */
export function estNumerique(valeur: string): boolean {
  return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(valeur.trim());
}

/** Liste de valeurs fixes « Oui(1)|Non(0) » ou liste issue d'une table ou d'une requête. */
function estListeFixe(liste: string): boolean {
  const majuscules = liste.toUpperCase();
  return liste !== '' && !['SELECTREP', 'SELECTFIC', 'SELECTCOUL', 'SELECTIMPR'].includes(majuscules) && !majuscules.startsWith('_REQ_') && liste.includes('(');
}

/**
 * Parametre_Renvoie_Tableau_Liste_Valeurs_Possibles : lignes [affichée, mémorisée].
 * À reprendre : les listes issues d'une table ou d'une requête SQL (« source|champ affiché|champ mémorisé »,
 * « _REQ_… ») se lisent dans la base, côté serveur ; aucune opération de l'API ne les rend : liste vide.
 */
export function tableauValeursPossibles(liste: string): Array<{ affichee: string; memorisee: string }> {
  if (!estListeFixe(liste)) return [];
  return liste.split('|').map((morceau) => {
    const [affichee = '', reste = ''] = morceau.split('(');
    return { affichee, memorisee: reste.slice(0, -1) };
  });
}

/** Parametre_Renvoie_Valeur_Affichee : valeur affichée d'une valeur mémorisée ; la valeur elle-même sans correspondance. */
export function valeurAfficheeListe(liste: string, memorisee: string): string {
  return tableauValeursPossibles(liste).find((ligne) => ligne.memorisee === memorisee)?.affichee ?? memorisee;
}

/** Ajout_Ligne_Table_Parametres : valeur affichée (date en clair, ou libellé de la liste). */
export function valeurAffichee(typeDeValeur: string, liste: string, memorisee: string): string {
  if (typeDeValeur === 'D') return estDateMemorisee(memorisee) ? dateVersChaine(memorisee) : memorisee;
  return liste === '' ? memorisee : valeurAfficheeListe(liste, memorisee);
}

/**
 * Parametre_Lit : ligne de SYS_PARAMS_VALEURS de la définition, sinon la valeur par défaut de la définition.
 * À reprendre : l'origine choisit la ligne par utilisateur (type « U »), poste (« P »), campagne en cours
 * (niveau de déploiement 2) et société en cours ; l'interface ne connaît pas la session (lecture résolue par
 * le serveur demandée, DECISIONS.md « lecture de paramètre », l. 863-865 et 1232-1234). D'ici là, seule la ligne
 * sans utilisateur et de campagne 0 (types G et T, niveau 1) est lue ; sinon, la valeur par défaut.
 * À reprendre : pour un paramètre « SELECTIMPR », l'origine vide la valeur si l'imprimante n'est pas installée
 * sur le poste (iListeImprimante) ; sans équivalent dans le navigateur.
 */
export function valeurLue(definition: SysParamsDefinitions, valeurs: readonly SysParamsValeurs[]): string {
  const lisible = definition.Type_De_Parametre !== 'U' && definition.Type_De_Parametre !== 'P' && Number(definition.Niveau_De_Deploiement ?? 1) !== 2;
  const ligne = lisible
    ? valeurs.find(
        (valeur) =>
          valeur.IDSYS_PARAMS_DEFINITIONS === definition.IDSYS_PARAMS_DEFINITIONS && texte(valeur.Utilisateurs) === '' && Number(valeur.Campagne ?? 0) === 0,
      )
    : undefined;
  return ligne ? texte(ligne.Valeur) : texte(definition.Valeur_Par_Defaut);
}

function comparerTexte(a: string, b: string): number {
  return a.localeCompare(b, 'fr');
}

/** Définition « esclave » (type « E ») : la ligne montre le paramètre maître désigné par « famille|clé ». */
function definitionMontree(definition: SysParamsDefinitions, toutes: readonly SysParamsDefinitions[]): SysParamsDefinitions | undefined {
  if (definition.Type_De_Valeur !== 'E') return definition;
  const [famille = '', clef = ''] = texte(definition.Liste_Valeurs_Possibles).split('|');
  return toutes.find((autre) => texte(autre.Famille) === famille && texte(autre.Clef) === clef);
}

/**
 * Construit_Arbre_Parametres et Charge_Table_Parametres : paramètres non « système » du type choisi (tous pour « 4 »),
 * familles par ordre alphabétique, clés par NumOrdre puis clé.
 */
export function construireLignes(definitions: readonly SysParamsDefinitions[], valeurs: readonly SysParamsValeurs[], codeType: string): LigneParametre[] {
  const retenues = definitions
    .filter((definition) => definition.Parametre_Systeme !== true)
    .filter((definition) => codeType === '' || definition.Type_De_Parametre === codeType);
  const triees = [...retenues].sort(
    (a, b) =>
      comparerTexte(texte(a.Famille), texte(b.Famille)) || Number(a.NumOrdre ?? 0) - Number(b.NumOrdre ?? 0) || comparerTexte(texte(a.Clef), texte(b.Clef)),
  );
  const lignes: LigneParametre[] = [];
  for (const source of triees) {
    const definition = definitionMontree(source, definitions);
    if (!definition) continue;
    const typeDeValeur = texte(definition.Type_De_Valeur);
    const liste = texte(definition.Liste_Valeurs_Possibles);
    const memorisee = valeurLue(definition, valeurs);
    lignes.push({
      id: definition.IDSYS_PARAMS_DEFINITIONS,
      famille: texte(definition.Famille),
      clef: texte(definition.Clef),
      titre: texte(definition.Titre),
      typeDeValeur,
      commentaire: texte(definition.Commentaire),
      valeurParDefaut: texte(definition.Valeur_Par_Defaut),
      listeValeursPossibles: liste,
      niveauDeDeploiement: Number(definition.Niveau_De_Deploiement ?? 1),
      selecteur: selecteurDe(liste, typeDeValeur),
      valeurMemorisee: memorisee,
      valeurAffichee: valeurAffichee(typeDeValeur, liste, memorisee),
    });
  }
  return lignes;
}

/** Familles des lignes, dans l'ordre de la table (branches de l'arbre d'origine). */
export function familles(lignes: readonly LigneParametre[]): string[] {
  return [...new Set(lignes.map((ligne) => ligne.famille))];
}

/** Recherche de la page (ajoutée par la maquette) : titre, famille ou clé, sans tenir compte de la casse. */
export function filtrer(lignes: readonly LigneParametre[], famille: string, recherche: string): LigneParametre[] {
  const cherche = recherche.trim().toLowerCase();
  return lignes.filter(
    (ligne) =>
      (famille === '' || ligne.famille === famille) &&
      (cherche === '' || [ligne.titre, ligne.famille, ligne.clef].some((champ) => champ.toLowerCase().includes(cherche))),
  );
}

/**
 * Valeur — sortie du champ : contrôle de la saisie avant de l'ajouter aux modifications.
 * La règle teste la valeur saisie (Valeur_Mem = Valeur, à chaque modification).
 */
export function controleSaisie(typeDeValeur: string, saisie: string): string | null {
  if (typeDeValeur === 'D' && chaineVersDate(saisie) === '') return 'Date non valide';
  if (typeDeValeur === 'N' && !estNumerique(saisie)) return 'Numérique non valide';
  return null;
}

/**
 * Valeur mémorisée d'une saisie. Déduction : une date saisie JJ/MM/AAAA se mémorise AAAAMMJJ, comme la date
 * rendue par le calendrier (Selectionne_Valeur_Parametre) ; les autres valeurs telles quelles.
 */
export function memoriseeDeSaisie(typeDeValeur: string, saisie: string): string {
  if (typeDeValeur === 'D') return chaineVersDate(saisie) || saisie;
  return saisie;
}

/** Une modification en attente (tParametre_Configuration_Modifies : famille, clé, valeur). */
export interface Modification {
  famille: string;
  clef: string;
  valeur: string;
}

/** Enregistre_Ligne_Table_Parametres : la modification d'un paramètre déjà noté remplace la précédente. */
export function noterModification(modifications: readonly Modification[], modification: Modification): Modification[] {
  const rang = modifications.findIndex((autre) => autre.famille === modification.famille && autre.clef === modification.clef);
  if (rang < 0) return [...modifications, modification];
  return modifications.map((autre, indice) => (indice === rang ? modification : autre));
}

/** Question d'origine de Valide_Enregistrement_Parametres (texte et double espace d'origine). */
export function questionEnregistrement(nombre: number): string {
  return `Confirmez vous l'enregistrement des  ${nombre} paramètre(s) modifié(es) ?`;
}

/**
 * Remet_Valeur_Par_Defaut : valeur par défaut de la définition ; une date valide est écrite en clair
 * (DateVersChaîne), une valeur de liste par son libellé (Parametre_Renvoie_Valeur_Affichee). L'origine range
 * cette même valeur dans Valeur et Valeur_Mem : elle est notée telle quelle (voir le rapport du lot).
 */
export function valeurParDefaut(ligne: LigneParametre): string {
  if (ligne.typeDeValeur === 'D') return estDateMemorisee(ligne.valeurParDefaut) ? dateVersChaine(ligne.valeurParDefaut) : ligne.valeurParDefaut;
  if (ligne.listeValeursPossibles !== '') return valeurAfficheeListe(ligne.listeValeursPossibles, ligne.valeurParDefaut);
  return ligne.valeurParDefaut;
}

/** Supprime_Valeur (touche Retour arrière ou Suppr) : seuls une date et les sélecteurs répertoire, fichier, couleur sont vidés. */
export function valeurEffacable(ligne: LigneParametre): boolean {
  return ligne.typeDeValeur === 'D' || ['SELECTREP', 'SELECTFIC', 'SELECTCOUL'].includes(ligne.listeValeursPossibles.toUpperCase());
}

/** Couleur d'origine (entier RVB : rouge + vert × 256 + bleu × 65 536) ↔ couleur du navigateur « #rrvvbb ». */
export function couleurVersHexa(valeur: string): string {
  const entier = Number.parseInt(valeur, 10);
  if (!Number.isFinite(entier) || entier < 0) return '#000000';
  const rouge = entier % 256;
  const vert = Math.floor(entier / 256) % 256;
  const bleu = Math.floor(entier / 65536) % 256;
  return `#${[rouge, vert, bleu].map((composante) => composante.toString(16).padStart(2, '0')).join('')}`;
}

export function hexaVersCouleur(hexa: string): string {
  const morceaux = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hexa);
  if (!morceaux) return '';
  return String(Number.parseInt(morceaux[1], 16) + Number.parseInt(morceaux[2], 16) * 256 + Number.parseInt(morceaux[3], 16) * 65536);
}

/** Libellé du type de valeur (colonne « Type de valeur » de la maquette). */
export function libelleType(typeDeValeur: string): string {
  switch (typeDeValeur) {
    case 'D':
      return 'Date (D)';
    case 'N':
      return 'Numérique (N)';
    case 'B':
      return 'Booléen (B)';
    default:
      return 'Texte';
  }
}

/** Libellé de l'aide à la saisie (colonne « Aide à la saisie » de la maquette). */
export const LIBELLE_SELECTEUR: Record<Selecteur, string> = {
  repertoire: "Choix d'un répertoire",
  fichier: "Choix d'un fichier",
  couleur: "Choix d'une couleur",
  imprimante: "Choix d'une imprimante",
  ecran: "Choix dans un écran",
  liste: 'Liste de valeurs',
  date: 'Calendrier',
  aucun: 'Saisie libre',
};

/** Icône de la ligne (maquette). */
export const ICONE_SELECTEUR: Record<Selecteur, string> = {
  repertoire: 'folder',
  fichier: 'file',
  couleur: 'star',
  imprimante: 'print',
  ecran: 'list',
  liste: 'list',
  date: 'calendar',
  aucun: 'edit',
};

/** Pagination de la liste (ajoutée par la maquette). */
export const LIGNES_PAR_PAGE = 10;
