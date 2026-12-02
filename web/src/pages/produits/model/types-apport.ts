/*
 * Liste des types d'apport et fiche type d'apport : sélection des lignes, pages de la liste, parcours des fiches,
 * contrôle de la fiche, composition en produits et messages d'origine, mot pour mot
 * (docs/origine/table_apport_type.md, docs/origine/fiche_apport_type.md, CONTRAT-LOT.md).
 */
import type { ApportType } from '../../../entities/apport-type';
import type { LigneComposition, ProduitPropose } from '../../../entities/apporttype-produit-zoneviti-typevin';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeTypeApport = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (Erreur), mot pour mot. */
export const AUCUNE_LIGNE_TYPE_APPORT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer (volet « Liste »). */
export const QUESTION_SUPPRESSION_TYPE_APPORT = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Message d'origine de Supprimer quand la base refuse la suppression (Info), suivi du détail technique. */
export const SUPPRESSION_REFUSEE_TYPE_APPORT = 'La suppression a été refusé.';
export const DETAIL_REFUS_TYPE_APPORT = 'Détail technique du refus :';

/** Message d'origine du contrôle des champs obligatoires de la fiche (procedures-3.md), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_TYPE_APPORT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Question d'origine de AjouterModifier_Selection (ouinon, deux lignes). */
export const QUESTION_PRODUIT_NON_VIN = "Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin";
export const DETAIL_PRODUIT_NON_VIN = 'Ajouter le produit sans type de vin?';

/** Même question renvoyée par le serveur (409 confirmation_requise) : les deux lignes séparées par `\n` (CONTRAT-LOT.md). */
export const QUESTION_PRODUIT_NON_VIN_SERVEUR = `${QUESTION_PRODUIT_NON_VIN}\n${DETAIL_PRODUIT_NON_VIN}`;

/** Question d'origine de Supprimer_Selection (ouinon). */
export const QUESTION_ENLEVER_LIGNE = 'Supprimer la ligne sélectionnée?';

/** Message d'origine de AjouterModifier_Selection (info). */
export const LIGNE_COMPOSITION_EXISTE = 'Cette ligne existe déjà';

/** Titres d'origine de la fenêtre de sélection (maSelection:Initialise). */
export const TITRE_AJOUT_LIGNE = "Ajout d'une ligne";
export const TITRE_MODIFICATION_LIGNE = "Modification d'une ligne";
export const TITRE_IMPORT_COMPOSITION = 'Importer depuis un autre type';

/** Choix d'une liste ou d'un sélecteur de la fiche : valeur enregistrée et libellé affiché. */
export interface ChoixTypeApport {
  valeur: string;
  libelle: string;
}

/**
 * Sélecteur « Mode de calcul » (MODEECH). Déduction : « 1 » rend la date d'échéance obligatoire et « 2 » la base
 * (Controle_Fiche_Local) ; les libellés sont ceux de la maquette (docs/maquettes/table_apport_type.html).
 */
export const MODES_ECHEANCE: readonly ChoixTypeApport[] = [
  { valeur: '1', libelle: 'À date fixe' },
  { valeur: '2', libelle: 'Calculée à partir des apports' },
];

/** Sélecteur « Du » (BPDAPP), valeurs 1 et 2 (Controle_Fiche_Local) ; libellés de la maquette (déduction). */
export const BASES_APPORT: readonly ChoixTypeApport[] = [
  { valeur: '1', libelle: 'premier apport' },
  { valeur: '2', libelle: 'dernier apport' },
];

/** Listes « de la » (APPORTANNEEDEBUT, APPORTANNEEFIN) : valeurs 1 et 2 et libellés de la maquette (déduction). */
export const ANNEES_CAMPAGNE: readonly ChoixTypeApport[] = [
  { valeur: '1', libelle: 'première année de la campagne' },
  { valeur: '2', libelle: 'seconde année de la campagne' },
];

/** Libellé d'une valeur d'un choix ; la valeur brute si elle n'est pas connue, vide pour 0 ou rien. */
export function libelleChoix(choix: readonly ChoixTypeApport[], valeur: unknown): string {
  const texte = valeur === undefined || valeur === null ? '' : String(valeur);
  if (texte === '' || texte === '0') return '';
  return choix.find((candidat) => candidat.valeur === texte)?.libelle ?? texte;
}

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation (borne incluse). */
export const SEUIL_TYPES_APPORT_NOMBREUX = 1000;

/** Lignes par page de la liste (consigne : jamais plus de 50 lignes d'une table à la fois). */
export const LIGNES_PAR_PAGE_TYPES_APPORT = 50;

/**
 * Règle d'origine : [PRO-R7] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [PRO-R9].
 */
export function aucunTypeChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [PRO-R8] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationTypes(nombre: number): boolean {
  return nombre >= SEUIL_TYPES_APPORT_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche ([PRO-R8]), pour `nombre` fiches sélectionnées. */
export function questionTypesNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Message d'origine du refus de suppression ([PRO-R10], Info), avec le détail rendu par l'API. */
export function messageSuppressionRefusee(detail: string): string {
  return `${SUPPRESSION_REFUSEE_TYPE_APPORT} ${DETAIL_REFUS_TYPE_APPORT} ${detail}`;
}

/** Identifiant d'une ligne de APPORT_TYPE, s'il est connu. */
export function idTypeApport(ligne: ApportType): number | undefined {
  return ligne.IDAPPORT_TYPE === undefined || ligne.IDAPPORT_TYPE === null ? undefined : Number(ligne.IDAPPORT_TYPE);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de Req_Table_APPORT_TYPE n'est pas documenté). */
export function trierTypesApport(lignes: readonly ApportType[]): ApportType[] {
  return [...lignes].sort((a, b) => (idTypeApport(a) ?? 0) - (idTypeApport(b) ?? 0));
}

/** Sélection d'une table multisélection : un clic choisit la seule ligne ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerTypeApport(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (ce sont les fiches que la fiche parcourt). */
export function typesChoisisDansLOrdre(lignes: readonly ApportType[], selection: Iterable<number>): number[] {
  const choisis = new Set<number>(selection);
  return lignes.map(idTypeApport).filter((id): id is number => id !== undefined && choisis.has(id));
}

/** Rang borné dans une suite (Premier, Précédent, Suivant, Dernier, pages) ; -1 pour une suite vide. */
export function rangBorne(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/** Nombre de pages de la liste (au moins une). */
export function nombrePagesTypes(total: number): number {
  return Math.max(1, Math.ceil(total / LIGNES_PAR_PAGE_TYPES_APPORT));
}

/** Bornes (rangs à partir de 1) de la page `page` (à partir de 0) ; 0 et 0 pour une liste vide. */
export function bornesPageTypes(page: number, total: number): { debut: number; fin: number } {
  if (total === 0) return { debut: 0, fin: 0 };
  const debut = page * LIGNES_PAR_PAGE_TYPES_APPORT + 1;
  return { debut, fin: Math.min(debut + LIGNES_PAR_PAGE_TYPES_APPORT - 1, total) };
}

/** Lignes de la page `page` (à partir de 0) : 50 au plus. */
export function lignesDeLaPage<T>(lignes: readonly T[], page: number): T[] {
  const debut = page * LIGNES_PAR_PAGE_TYPES_APPORT;
  return lignes.slice(debut, debut + LIGNES_PAR_PAGE_TYPES_APPORT);
}

/** Libellé du nombre de types (colonne « Somme » du pied de table, badge de la carte). */
export function libelleNombreTypes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} type${nombre > 1 ? 's' : ''}`;
}

/** Saisies de la fiche soumises au contrôle de Controle_Fiche_Local. */
export interface SaisiesControlees {
  CODE: string;
  LIBELLE: string;
  IDAPPORT_FAMILLE: string;
  CodeFrAgriMer: string;
  MODEECH: string;
  DTECH: string;
  BPDAPP: string;
}

function vide(valeur: string): boolean {
  return valeur.trim() === '';
}

/** Mode « 2 » : la base du premier ou du dernier apport doit valoir 1 ou 2 (SEL_BDPAPP dans (1,2)). */
function baseIncorrecte(base: string): boolean {
  return base !== '1' && base !== '2';
}

/**
 * Règles d'origine (Fiche type d'apport.Controle_Fiche_Local, l. 24 à 32, sans identifiant) : code, libellé, famille
 * d'apport et code France AgriMer obligatoires ; selon le mode de calcul : « 1 » → date d'échéance obligatoire,
 * « 2 » → base 1 ou 2 obligatoire, autre valeur → erreur. Vrai si la fiche est incorrecte.
 */
export function ficheTypeApportIncorrecte(saisies: SaisiesControlees): boolean {
  if (vide(saisies.CODE) || vide(saisies.LIBELLE) || vide(saisies.IDAPPORT_FAMILLE) || vide(saisies.CodeFrAgriMer)) return true;
  if (saisies.MODEECH === '1') return vide(saisies.DTECH);
  if (saisies.MODEECH === '2') return baseIncorrecte(saisies.BPDAPP);
  return true;
}

/** Liaison d'une ligne de composition : `null`, vide ou absente vaut 0 (« aucun », CONTRAT-LOT.md). */
export function liaison(valeur: number | string | null | undefined): number {
  const nombre = Number(valeur ?? 0);
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Clé d'une ligne de composition : type de vin, produit, zone. */
export interface CleComposition {
  IDTYPEVIN: number;
  IDPRODUITS: number;
  IDZONE_VITICOLE: number;
}

/** Clé d'une ligne, liaisons « aucun » à 0. */
export function cleDe(ligne: LigneComposition): CleComposition {
  return { IDTYPEVIN: liaison(ligne.IDTYPEVIN), IDPRODUITS: liaison(ligne.IDPRODUITS), IDZONE_VITICOLE: liaison(ligne.IDZONE_VITICOLE) };
}

/**
 * Recherche d'origine (AjouterModifier_Selection l. 1013, TableauCherche sur « m_IDTYPEVIN;m_IDPRODUITS;m_IDZONE_VITICOLE ») :
 * rang de la ligne de même clé, -1 sinon. Comme à l'origine, la ligne modifiée compte aussi : garder sa clé telle
 * quelle donne « Cette ligne existe déjà ».
 */
export function rangMemeCle(lignes: readonly LigneComposition[], cle: CleComposition): number {
  return lignes.findIndex((ligne) => {
    const autre = cleDe(ligne);
    return autre.IDTYPEVIN === cle.IDTYPEVIN && autre.IDPRODUITS === cle.IDPRODUITS && autre.IDZONE_VITICOLE === cle.IDZONE_VITICOLE;
  });
}

/** Comparaison d'origine `PRODUITS.TypeMLV ~= "V"` : sans tenir compte de la casse ni des espaces. */
export function estProduitVin(typeMLV: string | null | undefined): boolean {
  return (typeMLV ?? '').replace(/\s/g, '').toUpperCase() === 'V';
}

/**
 * Règle d'origine : [PRO-R37] AjouterModifier_Selection : un type de vin choisi (> 0) avec un produit retrouvé dont le
 * TypeMLV n'est pas « V » → question « produit non vin » ; Oui → type de vin à 0, Non → RETOUR. Produit introuvable :
 * la règle ne s'applique pas.
 */
export function demandeProduitNonVin(cle: CleComposition, produits: readonly ProduitPropose[]): boolean {
  if (cle.IDTYPEVIN <= 0) return false;
  const produit = produits.find((candidat) => Number(candidat.IDPRODUITS) === cle.IDPRODUITS);
  return produit !== undefined && !estProduitVin(produit.TypeMLV);
}

/** Le message d'une erreur de l'API est la question « produit non vin » du serveur (409, CONTRAT-LOT.md). */
export function estQuestionProduitNonVin(message: string): boolean {
  return message.trim() === QUESTION_PRODUIT_NON_VIN_SERVEUR;
}

/** Libellé d'origine d'un produit dans la sélection : « Code - Libellé ( TypeMLV ) ». */
export function libelleProduitPropose(produit: ProduitPropose): string {
  return `${produit.CODE_PRODUIT ?? ''} - ${produit.LIBELLE ?? ''} ( ${produit.TypeMLV ?? ''} )`;
}

/**
 * Valeurs rendues par le dialogue de sélection (Valeur_Combo(1), Valeur_Combo(2)…), dans l'ordre de ses listes ;
 * `undefined` si la sélection est abandonnée. À reprendre : contrat de retour du dialogue `selection` (lot L20), qui
 * ne rend encore aucune valeur ; un tableau de valeurs est attendu.
 */
export function valeursSelection(resultat: unknown): number[] | undefined {
  if (!Array.isArray(resultat)) return undefined;
  return resultat.map((valeur) => liaison(valeur as number | string | null));
}

/**
 * Valeur décimale de l'API (« 5.500000 », DEC-33) proposée à la saisie, sans arrondi : virgule décimale, zéros
 * inutiles retirés (« 5,5 »).
 */
export function decimalEditable(valeur: unknown): string {
  if (valeur === undefined || valeur === null) return '';
  let texte = String(valeur);
  if (!texte.includes('.')) return texte;
  while (texte.endsWith('0')) texte = texte.slice(0, -1);
  if (texte.endsWith('.')) texte = texte.slice(0, -1);
  return texte.replace('.', ',');
}

/** Date de l'API (« AAAA-MM-JJ… ») pour un champ `type="date"` ; vide sinon. */
export function dateEditable(valeur: unknown): string {
  const texte = typeof valeur === 'string' ? valeur : '';
  return /^\d{4}-\d{2}-\d{2}/.test(texte) ? texte.slice(0, 10) : '';
}

/** Décimal saisi (« 7,5 ») pour l'API : point décimal ; vide → 0, valeur par défaut du schéma (openapi.json). */
export function decimalSaisi(texte: string): number | string {
  const propre = texte.trim().replace(',', '.');
  if (propre === '') return 0;
  const nombre = Number(propre);
  return Number.isFinite(nombre) ? nombre : propre;
}

/** Degré saisi d'une ligne de composition, transmis en chaîne (DEC-33) ; vide → « 0 ». */
export function degreSaisi(texte: string): string {
  const propre = texte.trim().replace(',', '.');
  return propre === '' ? '0' : propre;
}
