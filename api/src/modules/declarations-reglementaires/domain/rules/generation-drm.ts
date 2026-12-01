import { anneeEtMois, joursDansMois, secondeAvant, valeurNumerique } from './mois';

/*
 * Génération de la DRM : Cl_DRM_ENTETE.Genere_DRM et ses procédures (docs/origine/procedures.md l. 297-349,
 * procedures-3.md l. 1379-1567, 1569-1804, 1806-2244, 2286-2347). Fonctions pures : les données sont lues par les ports.
 *
 * Hypothèse du référent (consigne de l'équipe, option (b) ; hypothèse StockAu, DECISIONS.md) — SQL des .WDR absent :
 * (1) stock de début = Req_Stock_AU au dernier jour du mois précédent 23:59:59 (site, sous-entrepositaire ou tous) ;
 * (2) Req_Mouvements_Sur_Un_Mois déduite : lignes des opérations du site (et du sous-entrepositaire s'il est donné),
 *     DATE_MVT du 1er à 00:00:00 au dernier jour à 23:59:59 inclus, inventaires inclus ; tri DATE_MVT,
 *     IDOPERATIONS_ENTETES, IDOPERATIONS_LIGNES (LIBELLE_PRODUIT, IDPRODUITS en tête pour le type 3) ;
 * (3) Req_Max_Index_Compteurs_Alcool déduite : en-têtes du site et du mois (AAAAMM) avec IDCOMPTEURS_ALCOOL <> 0,
 *     regroupés par IDCOMPTEURS_ALCOOL et NUM_COMPTEUR, MAX(INDEX_VOLUME_APRES) et MAX(INDEX_ALCOOL_APRES).
 * Revue : expert WinDev à réception des .WDR, atelier métier pour les bornes et le MAX des index.
 *
 * Constantes : types d'opération relevés dans le code d'origine (procedures-6.md l. 781-791) ; types de sortie et de
 * régie selon l'hypothèse provisoire du registre (« tTab_TypeSortie / tTab_TypeRegie », à remplacer par
 * Tables_Memoires.wdg) ; TypeMLV selon la décision du lot L1 (M, L, V, F, S ; liquide = ni M ni S).
 * À reprendre (valeurs absentes des documents) : catégories de produit nCategorieProduit_* (filtres et branches
 * inactifs tant qu'elles manquent, comme le lot L2), type de sortie « consommation familiale » nTYPE_SORTIE_CF,
 * nombre de décimales de volume Gestion_Stocks.nNbreDecimale_Volume (aucun arrondi ajouté, DEC-33), propriété
 * Cl_DRM_ENTETE.DRM_LiesVin_En_ALCP (source de la valeur inconnue), ordre d'édition m_ORDRE_REGIE (tri sans lui),
 * contrôle du produit douane de Cl_DRM_PRODUIT.IDPRODUITS_DOUANES (tout produit douane est accepté), code de
 * catégorie (tTab_CategorieProduit : l'identifiant est rendu) et détail par opération (tTabDRM_PRODUITS_DETAILS,
 * utilisé par l'impression Etat_DRM, elle-même À reprendre : port « produire un document », DEC-16).
 */

export const TYPE_OPERATION_DRM = {
  Inventaire: 1,
  Apport: 2,
  Achat: 3,
  Distillation: 5,
  Repasse: 6,
  Vente: 11,
} as const;

/** Hypothèse provisoire (registre) : seul type de sortie connu, « Vente » = 1 ; « consommation familiale » inconnue. */
export const TYPE_SORTIE_VENTE = 1;
export const TYPE_SORTIE_CF: number | undefined = undefined;

/** Hypothèse provisoire (registre) : types de régie 1 à 4. */
export const TYPE_REGIE = { DaeCarburation: 1, DaeSortieBouche: 2, Dsae: 3, DemiTarif: 4 } as const;

/** Catégories de produit (PRODUITS_DOUANES.ID_CATEGORIE_PRODUIT) : valeurs inconnues, branches inactives. */
export const CATEGORIE_PRODUIT: { MatierePremiere?: number; Alcool?: number; ProduitFini?: number } = {};

/** Cl_DRM_ENTETE.DRM_LiesVin_En_ALCP : À reprendre (source inconnue) ; faux, aucune ligne en alcool pur. */
export const DRM_LIES_VIN_EN_ALCP = false;

/** Rubriques d'une ligne de DRM : quantité, piquette et alcool puissance (QTE_x, QTE_PIQUETTE_x, ALCOOL_PUISSANCE_x). */
export const RUBRIQUES_DRM = [
  'STOCK_DEBUT',
  'ACHAT',
  'APPORT',
  'MISE_EN_OEUVRE_ENTREE',
  'DIVERS_ENTREE',
  'ENTREE',
  'MISE_EN_OEUVRE_SORTIE',
  'DAA_DAEE_DAC_SORTIE',
  'DSA_SORTIE',
  'CF_SORTIE',
  'DEMIDROIT_SORTIE',
  'DIVERS_SORTIE',
  'SORTIE',
  'STOCK_FIN',
  'MANQUANT',
] as const;
export type RubriqueDrm = (typeof RUBRIQUES_DRM)[number];

export interface QuantitesDrm {
  qte: number;
  piquette: number;
  alcoolPuissance: number;
}

/** Ligne de la DRM (Cl_DRM_PRODUIT), une par produit douane. */
export interface LigneDrm {
  IDPRODUITS_DOUANES: number;
  IDFAMILLES_PRODUITS_DOUANES: number;
  LIBELLE_PRODUITS_DOUANES: string;
  ID_CATEGORIE_PRODUIT: number;
  LIBELLE_UNITE_1: string;
  TypeMLV: string;
  DRM_LiesVin_En_ALCP: boolean;
  quantites: Record<RubriqueDrm, QuantitesDrm>;
}

/** Produit lu pour une ligne de stock (PRODUITS, PRODUITS_DOUANES, UNITES_STOCKAGES). */
export interface ProduitDrm {
  IDPRODUITS: number;
  TypeMLV: string;
  IDPRODUITS_DOUANES: number;
  IDFAMILLES_PRODUITS_DOUANES: number;
  LIBELLE_PRODUIT_DOUANE: string;
  ID_CATEGORIE_PRODUIT: number;
  LIBELLE_UNITE_1: string;
  CAPACITE_BOUTEILLE: number;
  /** Degré de la ligne d'opération : PRODUITS.DEGRE_BOUTEILLE (Actualise_Valeurs_Operation, déduction). */
  DEGRE: number;
}

/** Ligne de Req_Stock_AU (stock de début). */
export interface LigneStockDrm {
  IDPRODUITS: number;
  QTE: number;
  QTE_PIQUETTE: number;
  QTE_ALCOOL_PUISSANCE: number;
}

/** Ligne d'opération lue (OPERATIONS_LIGNES). */
export interface LigneOperationDrm {
  IDOPERATIONS_LIGNES: number;
  IDPRODUITS: number;
  LIBELLE_PRODUIT: string;
  IDPRODUITS_DOUANES: number;
  LIBELLE_PRODUIT_DOUANE: string;
  IDFAMILLES_PRODUITS_DOUANES: number;
  ID_CATEGORIE_PRODUIT: number;
  LIBELLE_UNITE_1: string;
  DROIT_CIRCULATION: number;
  DROIT_SECU: number;
  DEGRE: number;
  CAPACITE_BOUTEILLE: number;
  PRODUIT_ENTREE: boolean;
  QTE_ENTREE: number;
  QTE_PIQUETTE_ENTREE: number;
  QTE_ALCOOL_ENTREE: number;
  QTE_SORTIE: number;
  QTE_PIQUETTE_SORTIE: number;
  QTE_ALCOOL_SORTIE: number;
  QTE_CONSTATEE: number;
  QTE_PIQUETTE_CONSTATEE: number;
  QTE_ALCOOL_CONSTATEE: number;
  /** PRODUITS.TypeMLV et PRODUITS_DOUANES.DEGRE, lus avec la ligne. */
  TypeMLV: string;
  DEGRE_PRODUIT_DOUANE: number;
}

/** Opération lue (OPERATIONS_ENTETES) et ses lignes. */
export interface OperationDrm {
  IDOPERATIONS_ENTETES: number;
  AAAAMM: string;
  DATE_MVT: string;
  IDTYPE_OPERATION: number;
  IDSITES_DISTILLERIES: number;
  IDSOUS_ENTREPOSITAIRES: number;
  IDTYPE_SORTIE: number;
  IDTYPE_REGIE: number;
  IDCOMPTEURS_ALCOOL: number;
  NUM_COMPTEUR: string;
  INDEX_VOLUME_APRES: number;
  INDEX_ALCOOL_APRES: number;
  lignes: LigneOperationDrm[];
}

/** Ligne de Req_Mouvements_Sur_Un_Mois : en-tête et ligne d'opération réunies. */
export type MouvementDrm = Omit<OperationDrm, 'lignes'> & LigneOperationDrm;

/** Ligne de Req_Max_Index_Compteurs_Alcool. */
export interface IndexCompteurDrm {
  IDCOMPTEURS_ALCOOL: number;
  NUM_COMPTEUR: string;
  INDEX_VOLUME: number;
  INDEX_ALCOOL: number;
}

/** Options de l'écran : type de DRM (Sel_Detaillee), format (Combo_format), interrupteurs « Masquer ». */
export interface OptionsDrm {
  typeDrm: number;
  typeEtat: number;
  masquerMatierePremiere: boolean;
  masquerAlcool: boolean;
  masquerProduitFini: boolean;
}

/** Cumuls des droits (RAZ_Calcul_Des_Droits / Ventile_Mois_EnCours) : base, tarif et total de chaque droit. */
export interface DroitsDrm {
  SS_HLAP: { base: number; tarif: number; total: number };
  DC_HLAP: { base: number; tarif: number; total: number };
  DC_HL: { base: number; tarif: number; total: number };
  DC_HLAP_Demi_Droit: { base: number; tarif: number; total: number };
}

/** Arrondi(x, n) : n décimales (n = 0 par défaut, comme WinDev). */
export function arrondi(valeur: number, decimales = 0): number {
  const facteur = 10 ** decimales;
  return Math.round(valeur * facteur) / facteur;
}

/** Précision de stockage NUMERIC(24, 6) (DEC-33) : évite le bruit des nombres flottants dans les cumuls. */
const precision = (valeur: number): number => arrondi(valeur, 6);

const deux = (n: number): string => String(n).padStart(2, '0');

/** Bornes du mois : début (1er 00:00:00), fin (dernier jour 23:59:59), veille (dernier jour du mois précédent 23:59:59). */
export function bornesMoisDrm(aaaamm: string): { debut: string; fin: string; veille: string } {
  const { annee, mois } = anneeEtMois(aaaamm);
  const debut = `${annee}-${deux(mois)}-01T00:00:00`;
  return {
    debut,
    fin: `${annee}-${deux(mois)}-${deux(joursDansMois(annee, mois))}T23:59:59`,
    veille: secondeAvant(debut),
  };
}

/** Date-heure comparable (texte AAAA-MM-JJTHH:MM:SS, heure locale ; les millisecondes sont ignorées). */
export function instantLocal(valeur: string): string {
  return valeur.replace(' ', 'T').slice(0, 19);
}

const memeSousEntrepositaire = (a: number, b: number | undefined): boolean => b === undefined || (a || 0) === (b || 0);

/** Req_Mouvements_Sur_Un_Mois (déduite, hypothèse (2)). `sousEntrepositaire` undefined : tous. */
export function mouvementsDuMois(
  operations: readonly OperationDrm[],
  aaaamm: string,
  site: number,
  sousEntrepositaire: number | undefined,
  typeDrm: number,
): MouvementDrm[] {
  const { debut, fin } = bornesMoisDrm(aaaamm);
  const mouvements: MouvementDrm[] = [];
  for (const { lignes, ...entete } of operations) {
    const instant = instantLocal(entete.DATE_MVT);
    const retenue = entete.IDSITES_DISTILLERIES === site && memeSousEntrepositaire(entete.IDSOUS_ENTREPOSITAIRES, sousEntrepositaire);
    if (!retenue || instant < debut || instant > fin) continue;
    for (const ligne of lignes) mouvements.push({ ...entete, ...ligne });
  }
  return [...mouvements].sort((a, b) => comparerMouvements(a, b, typeDrm));
}

function comparerMouvements(a: MouvementDrm, b: MouvementDrm, typeDrm: number): number {
  if (typeDrm === 3) {
    const parLibelle = a.LIBELLE_PRODUIT.localeCompare(b.LIBELLE_PRODUIT);
    if (parLibelle !== 0) return parLibelle;
    if (a.IDPRODUITS !== b.IDPRODUITS) return a.IDPRODUITS - b.IDPRODUITS;
  }
  const parDate = instantLocal(a.DATE_MVT).localeCompare(instantLocal(b.DATE_MVT));
  if (parDate !== 0) return parDate;
  if (a.IDOPERATIONS_ENTETES !== b.IDOPERATIONS_ENTETES) return a.IDOPERATIONS_ENTETES - b.IDOPERATIONS_ENTETES;
  return a.IDOPERATIONS_LIGNES - b.IDOPERATIONS_LIGNES;
}

/** Req_Max_Index_Compteurs_Alcool (déduite, hypothèse (3)). */
export function maxIndexCompteurs(operations: readonly OperationDrm[], site: number, aaaamm: string): IndexCompteurDrm[] {
  const parCompteur = new Map<string, IndexCompteurDrm>();
  for (const op of operations) {
    if (op.IDSITES_DISTILLERIES !== site || op.AAAAMM !== aaaamm || !op.IDCOMPTEURS_ALCOOL) continue;
    const cle = `${op.IDCOMPTEURS_ALCOOL}|${op.NUM_COMPTEUR}`;
    const courant = parCompteur.get(cle);
    parCompteur.set(cle, {
      IDCOMPTEURS_ALCOOL: op.IDCOMPTEURS_ALCOOL,
      NUM_COMPTEUR: op.NUM_COMPTEUR,
      INDEX_VOLUME: Math.max(courant?.INDEX_VOLUME ?? Number.NEGATIVE_INFINITY, op.INDEX_VOLUME_APRES),
      INDEX_ALCOOL: Math.max(courant?.INDEX_ALCOOL ?? Number.NEGATIVE_INFINITY, op.INDEX_ALCOOL_APRES),
    });
  }
  return [...parCompteur.values()];
}

/**
 * Actualise_Valeurs_Compteurs_Alcool_Mensuel : on actualise si la DRM n'est pas déposée, ou si elle est déposée, qu'il y
 * a des compteurs sur le mois et aucune ligne mensuelle (réédition d'une DRM déposée avant ce fonctionnement).
 */
export function doitActualiserCompteurs(drmDeposee: boolean, nombreIndex: number, lignesMensuellesExistent: boolean): boolean {
  return !drmDeposee || (nombreIndex > 0 && !lignesMensuellesExistent);
}

const estLiquide = (typeMlv: string): boolean => typeMlv !== 'M' && typeMlv !== 'S';
const estLiesOuVin = (typeMlv: string): boolean => typeMlv === 'L' || typeMlv === 'V';
const estCategorie = (categorie: number, attendue: number | undefined): boolean => attendue !== undefined && categorie === attendue;

/** Produits masqués par les interrupteurs « Masquer » (catégories inconnues : aucun produit masqué). */
export function estMasque(categorie: number, options: OptionsDrm): boolean {
  return (
    (options.masquerMatierePremiere && estCategorie(categorie, CATEGORIE_PRODUIT.MatierePremiere)) ||
    (options.masquerAlcool && estCategorie(categorie, CATEGORIE_PRODUIT.Alcool)) ||
    (options.masquerProduitFini && estCategorie(categorie, CATEGORIE_PRODUIT.ProduitFini))
  );
}

/** Bouteilles : quantité en hl (capacité en litres), puis en hl d'alcool pur si un degré existe (hors produit fini). */
export function quantiteBouteille(qte: number, capacite: number, degre: number, categorie: number): number {
  if (capacite <= 0) return qte;
  const enHl = (qte * capacite) / 100;
  return degre > 0 && !estCategorie(categorie, CATEGORIE_PRODUIT.ProduitFini) ? (enHl * degre) / 100 : enHl;
}

/** Alcool puissance d'un mouvement hors inventaire (lies et vins en alcool pur seulement). */
export function alcoolPuissance(qte: number, alcool: number, degre: number, categorie: number, typeMlv: string): number {
  if (estCategorie(categorie, CATEGORIE_PRODUIT.Alcool)) return alcool === 0 ? qte : alcool;
  if (degre === 0 || qte === 0) return 0;
  if (alcool !== 0) return alcool;
  return estLiquide(typeMlv) ? arrondi((qte * degre) / 100, 4) : arrondi((qte * degre) / 10, 4);
}

function quantitesVides(): Record<RubriqueDrm, QuantitesDrm> {
  return Object.fromEntries(RUBRIQUES_DRM.map((r) => [r, { qte: 0, piquette: 0, alcoolPuissance: 0 }])) as Record<RubriqueDrm, QuantitesDrm>;
}

function ajouter(ligne: LigneDrm, rubrique: RubriqueDrm, q: QuantitesDrm, signe = 1): void {
  const cible = ligne.quantites[rubrique];
  cible.qte = precision(cible.qte + signe * q.qte);
  cible.piquette = precision(cible.piquette + signe * q.piquette);
  cible.alcoolPuissance = precision(cible.alcoolPuissance + signe * q.alcoolPuissance);
}

type EnteteLigneDrm = Omit<LigneDrm, 'quantites' | 'DRM_LiesVin_En_ALCP'>;

/** Ajoute_Ligne_DRM : ligne du produit douane, créée au premier mouvement. */
function ligneDuProduitDouane(lignes: Map<number, LigneDrm>, entete: EnteteLigneDrm): LigneDrm {
  const existante = lignes.get(entete.IDPRODUITS_DOUANES);
  if (existante) return existante;
  const ligne: LigneDrm = { ...entete, DRM_LiesVin_En_ALCP: false, quantites: quantitesVides() };
  lignes.set(entete.IDPRODUITS_DOUANES, ligne);
  return ligne;
}

/**
 * Charge_ET_Ventile_Mois_Precedent : stock de début par produit douane (stock de fin = stock de début), puis retrait des
 * produits douane dont la quantité et la piquette de début sont nulles.
 */
export function ventilerStockDebut(
  stock: readonly LigneStockDrm[],
  produits: ReadonlyMap<number, ProduitDrm>,
  options: OptionsDrm,
  liesVinEnAlcp = DRM_LIES_VIN_EN_ALCP,
): Map<number, LigneDrm> {
  const lignes = new Map<number, LigneDrm>();
  for (const s of stock) {
    const p = produits.get(s.IDPRODUITS);
    if (!p || estMasque(p.ID_CATEGORIE_PRODUIT, options)) continue;
    const ligne = ligneDuProduitDouane(lignes, {
      IDPRODUITS_DOUANES: p.IDPRODUITS_DOUANES,
      IDFAMILLES_PRODUITS_DOUANES: p.IDFAMILLES_PRODUITS_DOUANES,
      LIBELLE_PRODUITS_DOUANES: p.LIBELLE_PRODUIT_DOUANE,
      ID_CATEGORIE_PRODUIT: p.ID_CATEGORIE_PRODUIT,
      LIBELLE_UNITE_1: p.LIBELLE_UNITE_1,
      TypeMLV: p.TypeMLV,
    });
    const enAlcp = liesVinEnAlcp && estLiesOuVin(p.TypeMLV);
    if (enAlcp) ligne.DRM_LiesVin_En_ALCP = true;
    const qte = quantiteBouteille(s.QTE, p.CAPACITE_BOUTEILLE, p.DEGRE, p.ID_CATEGORIE_PRODUIT);
    const q = {
      qte,
      piquette: s.QTE_PIQUETTE,
      alcoolPuissance: enAlcp ? alcoolPuissance(qte, s.QTE_ALCOOL_PUISSANCE, p.DEGRE, p.ID_CATEGORIE_PRODUIT, p.TypeMLV) : 0,
    };
    ajouter(ligne, 'STOCK_DEBUT', q);
    ajouter(ligne, 'STOCK_FIN', q);
  }
  for (const [id, ligne] of lignes) {
    if (ligne.quantites.STOCK_DEBUT.qte === 0 && ligne.quantites.STOCK_DEBUT.piquette === 0) lignes.delete(id);
  }
  return lignes;
}

/** Rubrique de détail d'une entrée (selon le type d'opération) ; la mise en œuvre n'a pas d'alcool puissance. */
function rubriqueEntree(typeOperation: number): RubriqueDrm {
  if (typeOperation === TYPE_OPERATION_DRM.Achat) return 'ACHAT';
  if (typeOperation === TYPE_OPERATION_DRM.Apport) return 'APPORT';
  if (typeOperation === TYPE_OPERATION_DRM.Distillation || typeOperation === TYPE_OPERATION_DRM.Repasse) return 'MISE_EN_OEUVRE_ENTREE';
  return 'DIVERS_ENTREE';
}

function rubriqueRegie(typeRegie: number): RubriqueDrm {
  if (typeRegie === TYPE_REGIE.Dsae) return 'DSA_SORTIE';
  if (typeRegie === TYPE_REGIE.DemiTarif) return 'DEMIDROIT_SORTIE';
  if (typeRegie === TYPE_REGIE.DaeCarburation || typeRegie === TYPE_REGIE.DaeSortieBouche) return 'DAA_DAEE_DAC_SORTIE';
  return 'DIVERS_SORTIE';
}

/** Rubrique de détail d'une sortie (type d'opération, type de sortie, type de régie). */
function rubriqueSortie(m: MouvementDrm): RubriqueDrm {
  if (m.IDTYPE_OPERATION === TYPE_OPERATION_DRM.Distillation || m.IDTYPE_OPERATION === TYPE_OPERATION_DRM.Repasse) return 'MISE_EN_OEUVRE_SORTIE';
  if (m.IDTYPE_OPERATION !== TYPE_OPERATION_DRM.Vente) return 'DIVERS_SORTIE';
  if (TYPE_SORTIE_CF !== undefined && m.IDTYPE_SORTIE === TYPE_SORTIE_CF) return 'CF_SORTIE';
  return rubriqueRegie(m.IDTYPE_REGIE);
}

/** Rubriques sans alcool puissance à l'origine (mise en œuvre en entrée, consommation familiale, demi-droit). */
const SANS_ALCOOL: ReadonlySet<RubriqueDrm> = new Set<RubriqueDrm>(['MISE_EN_OEUVRE_ENTREE', 'CF_SORTIE', 'DEMIDROIT_SORTIE']);

/** Quantités d'un mouvement (rQTEOP, rQTE_PIQUETTEOP, rQte_ALCOOL), bouteilles et signe de l'inventaire compris. */
export function quantitesDuMouvement(m: MouvementDrm): { qte: number; piquette: number; alcool: number } {
  const entree = m.PRODUIT_ENTREE;
  let qte = quantiteBouteille(entree ? m.QTE_ENTREE : m.QTE_SORTIE, m.CAPACITE_BOUTEILLE, m.DEGRE, m.ID_CATEGORIE_PRODUIT);
  let piquette = entree ? m.QTE_PIQUETTE_ENTREE : m.QTE_PIQUETTE_SORTIE;
  if (m.IDTYPE_OPERATION === TYPE_OPERATION_DRM.Inventaire && entree) {
    qte = -qte;
    piquette = -piquette;
  }
  return { qte, piquette, alcool: entree ? m.QTE_ALCOOL_ENTREE : m.QTE_ALCOOL_SORTIE };
}

/**
 * Alcool puissance d'un mouvement (lies et vins en alcool pur). Inventaire : alcool puissance avant l'inventaire
 * (Renvoi_Stock_ALCP_PUISANCE_DEGRE_Produit_A_Date, fourni par l'appelant) moins l'alcool constaté.
 */
function alcoolDuMouvement(m: MouvementDrm, q: { qte: number; alcool: number }, alcoolAvantInventaire: number): number {
  if (m.IDTYPE_OPERATION !== TYPE_OPERATION_DRM.Inventaire) return alcoolPuissance(q.qte, q.alcool, m.DEGRE, m.ID_CATEGORIE_PRODUIT, m.TypeMLV);
  const constate = m.QTE_ALCOOL_CONSTATEE !== 0 ? m.QTE_ALCOOL_CONSTATEE : arrondi((m.QTE_CONSTATEE * m.DEGRE) / 100, 4);
  return alcoolAvantInventaire - constate;
}

/** Résultat de Ventile_Mois_EnCours. */
export interface VentilationDrm {
  lignes: LigneDrm[];
  presenceManquant: boolean;
  droits: DroitsDrm;
}

/** RAZ_Calcul_Des_Droits. */
export function droitsVides(): DroitsDrm {
  const vide = (): { base: number; tarif: number; total: number } => ({ base: 0, tarif: 0, total: 0 });
  return { SS_HLAP: vide(), DC_HLAP: vide(), DC_HL: vide(), DC_HLAP_Demi_Droit: vide() };
}

function cumulerDroit(droit: { base: number; tarif: number; total: number }, qte: number, tarif: number): void {
  droit.base = precision(droit.base + qte);
  droit.tarif = tarif;
  droit.total = arrondi(droit.base * droit.tarif);
}

/** Vente soumise au calcul des droits : catégorie alcool ou produit fini, régie DSAE ou demi-tarif, sortie « vente ». */
export function soumisAuxDroits(m: MouvementDrm): boolean {
  const categorie = estCategorie(m.ID_CATEGORIE_PRODUIT, CATEGORIE_PRODUIT.Alcool) || estCategorie(m.ID_CATEGORIE_PRODUIT, CATEGORIE_PRODUIT.ProduitFini);
  const regie = m.IDTYPE_REGIE === TYPE_REGIE.Dsae || m.IDTYPE_REGIE === TYPE_REGIE.DemiTarif;
  return m.IDTYPE_OPERATION === TYPE_OPERATION_DRM.Vente && categorie && regie && m.IDTYPE_SORTIE === TYPE_SORTIE_VENTE;
}

/** Calcul des droits d'un mouvement soumis (fin de Ventile_Mois_EnCours) : demi-droit, droit en hl ou en hl AP. */
export function cumulerDroits(droits: DroitsDrm, m: MouvementDrm, qteMouvement: number): void {
  const produitFini = estCategorie(m.ID_CATEGORIE_PRODUIT, CATEGORIE_PRODUIT.ProduitFini);
  const qte = produitFini && m.DEGRE_PRODUIT_DOUANE > 0 ? (qteMouvement * m.DEGRE_PRODUIT_DOUANE) / 100 : qteMouvement;
  if (m.IDTYPE_REGIE === TYPE_REGIE.DemiTarif) {
    cumulerDroit(droits.DC_HLAP_Demi_Droit, qte, m.DROIT_CIRCULATION / 2);
    return;
  }
  const enHl = produitFini ? m.DEGRE_PRODUIT_DOUANE === 0 : m.CAPACITE_BOUTEILLE > 0 && m.DEGRE === 0;
  if (enHl) {
    cumulerDroit(droits.DC_HL, qte, m.DROIT_CIRCULATION);
    return;
  }
  cumulerDroit(droits.SS_HLAP, qte, m.DROIT_SECU);
  cumulerDroit(droits.DC_HLAP, qte, m.DROIT_CIRCULATION);
}

/** Ventile un mouvement sur sa ligne : manquant d'inventaire à part, sinon détail, total et stock de fin. */
function ventilerMouvement(ligne: LigneDrm, m: MouvementDrm, q: QuantitesDrm): boolean {
  if (m.IDTYPE_OPERATION === TYPE_OPERATION_DRM.Inventaire) {
    ajouter(ligne, 'MANQUANT', q);
    return true;
  }
  const detail = m.PRODUIT_ENTREE ? rubriqueEntree(m.IDTYPE_OPERATION) : rubriqueSortie(m);
  ajouter(ligne, detail, SANS_ALCOOL.has(detail) ? { ...q, alcoolPuissance: 0 } : q);
  ajouter(ligne, m.PRODUIT_ENTREE ? 'ENTREE' : 'SORTIE', q);
  ajouter(ligne, 'STOCK_FIN', q, m.PRODUIT_ENTREE ? 1 : -1);
  return false;
}

/**
 * Ventile_Mois_EnCours : chaque mouvement du mois s'ajoute à la ligne de son produit douane (créée au besoin), puis
 * les lignes sont triées (catégorie sauf au format 2, famille du produit douane, libellé ; m_ORDRE_REGIE À reprendre).
 * `alcoolAvantInventaire` : alcool puissance du produit juste avant chaque inventaire, par IDOPERATIONS_LIGNES.
 */
export function ventilerMoisEnCours(
  lignesDebut: Map<number, LigneDrm>,
  mouvements: readonly MouvementDrm[],
  options: OptionsDrm,
  alcoolAvantInventaire: ReadonlyMap<number, number> = new Map(),
  liesVinEnAlcp = DRM_LIES_VIN_EN_ALCP,
): VentilationDrm {
  const droits = droitsVides();
  let presenceManquant = false;
  for (const m of mouvements) {
    if (estMasque(m.ID_CATEGORIE_PRODUIT, options)) continue;
    const ligne = ligneDuProduitDouane(lignesDebut, {
      IDPRODUITS_DOUANES: m.IDPRODUITS_DOUANES,
      IDFAMILLES_PRODUITS_DOUANES: m.IDFAMILLES_PRODUITS_DOUANES,
      LIBELLE_PRODUITS_DOUANES: m.LIBELLE_PRODUIT_DOUANE,
      ID_CATEGORIE_PRODUIT: m.ID_CATEGORIE_PRODUIT,
      LIBELLE_UNITE_1: m.LIBELLE_UNITE_1,
      TypeMLV: m.TypeMLV,
    });
    const enAlcp = liesVinEnAlcp && estLiesOuVin(m.TypeMLV);
    if (enAlcp) ligne.DRM_LiesVin_En_ALCP = true;
    const brutes = quantitesDuMouvement(m);
    const alcool = enAlcp ? alcoolDuMouvement(m, brutes, alcoolAvantInventaire.get(m.IDOPERATIONS_LIGNES) ?? 0) : 0;
    presenceManquant = ventilerMouvement(ligne, m, { qte: brutes.qte, piquette: brutes.piquette, alcoolPuissance: alcool }) || presenceManquant;
    if (soumisAuxDroits(m)) cumulerDroits(droits, m, brutes.qte);
  }
  return { lignes: trierLignesDrm([...lignesDebut.values()], options.typeEtat), presenceManquant, droits };
}

/** Tri final des lignes de la DRM (m_ORDRE_REGIE inconnu : non utilisé). */
export function trierLignesDrm(lignes: readonly LigneDrm[], typeEtat: number): LigneDrm[] {
  return [...lignes].sort(
    (a, b) =>
      (typeEtat === 2 ? 0 : a.ID_CATEGORIE_PRODUIT - b.ID_CATEGORIE_PRODUIT) ||
      a.IDFAMILLES_PRODUITS_DOUANES - b.IDFAMILLES_PRODUITS_DOUANES ||
      a.LIBELLE_PRODUITS_DOUANES.localeCompare(b.LIBELLE_PRODUITS_DOUANES),
  );
}

/** Options reçues (valeurs de l'écran) ; valeurs par défaut de l'ouverture : type 1, format 1, rien de masqué. */
export function optionsDrm(entree: Partial<Record<keyof OptionsDrm, unknown>>): OptionsDrm {
  return {
    typeDrm: valeurNumerique(entree.typeDrm) || 1,
    typeEtat: valeurNumerique(entree.typeEtat) || 1,
    masquerMatierePremiere: entree.masquerMatierePremiere === true,
    masquerAlcool: entree.masquerAlcool === true,
    masquerProduitFini: entree.masquerProduitFini === true,
  };
}
