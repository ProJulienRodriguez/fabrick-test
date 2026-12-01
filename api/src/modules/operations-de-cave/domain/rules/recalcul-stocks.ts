import { BusinessError } from '../../../../core/errors/business-error';
import { mouvementDeValidation, type LigneAValider } from './mouvements-validation';
import { TYPE_OPERATION } from './types-operation';

/*
 * Gestion_Stocks.Recalcule_Stocks(sDateHeureRecalcul, bSilencieux) (docs/origine/procedures-4.md l. 1261-1342),
 * appelée en silence par Supprime_Operation après la suppression d'un inventaire (procedures-3.md l. 875).
 *
 * Partie traduite : tout STOCKS_PRODUITS est supprimé (HSupprimeTout), puis une ligne est créée par ligne de
 * Req_Stock_AU (QTE, QTE_PIQUETTE, QTE_ALCOOL = QTE_ALCOOL_PUISSANCE).
 *
 * Lecture de Req_Stock_AU (stockAu ci-dessous) : hypothèse du référent (carnet des décisions, à valider), le SQL de
 * Req_Constate_Dernier_Inventaire, Req_Mouvement_Depuis_Dernier_Inventaire et Req_Stock_AU (.WDR) étant absent de
 * docs/origine. Déduite des paramètres (PIDPRODUITS, PIDSITES_DISTILLERIES, PIDSOUS_ENTREPOSITAIRES, PINVENTAIRE_AU,
 * PSTOCK_AU) et des colonnes lues (QTE, QTE_PIQUETTE, QTE_ALCOOL_PUISSANCE, QTE_OP, ALCOOL_OP) :
 * (1) dernier inventaire par clé produit / site / sous-entrepositaire, DATE_MVT <= PINVENTAIRE_AU, à date égale le plus
 *     grand IDOPERATIONS_ENTETES, quantités constatées ;
 * (2) mouvements des opérations hors inventaire, DATE_MVT > date de ce dernier inventaire (borne stricte, comme
 *     Renvoi_Inventaire_Postérieur_Existe ; aucune borne basse sans inventaire) et <= PSTOCK_AU, quantités de la table
 *     de la validation (mouvementDeValidation, inverse de Supprime_Operation) ;
 * (3) une ligne par clé (union des clés), constaté + somme des mouvements, même à zéro.
 * Date vide (dDateHeure non affecté à l'origine) : aucune borne haute (déduction).
 * Revue : expert WinDev à réception des .WDR, atelier métier pour les bornes de date.
 */

/** Ligne d'une opération lue pour Req_Stock_AU (colonnes de OPERATIONS_LIGNES). */
export interface LignePourStock extends LigneAValider {
  IDPRODUITS?: number | string | null;
}

/** Opération lue pour Req_Stock_AU (colonnes de OPERATIONS_ENTETES) et ses lignes. */
export interface OperationPourStock {
  IDOPERATIONS_ENTETES?: number | string | null;
  IDTYPE_OPERATION?: number | string | null;
  IDSITES_DISTILLERIES?: number | string | null;
  IDSOUS_ENTREPOSITAIRES?: number | string | null;
  DATE_MVT?: unknown;
  lignes: readonly LignePourStock[];
}

/** Filtres facultatifs PIDPRODUITS, PIDSITES_DISTILLERIES, PIDSOUS_ENTREPOSITAIRES. */
export interface FiltresStockAu {
  produit?: number | string;
  site?: number | string;
  sousEntrepositaire?: number | string;
}

interface Retenue {
  op: OperationPourStock;
  ligne: LignePourStock;
  cle: string;
  instant: number;
}

interface Quantites {
  qte: number;
  qteAlcool: number;
  qtePiquette: number;
}

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));
const n = (v: number | string | null | undefined): number => Number(v ?? 0);

/** Instant d'une date-heure (texte ISO ou Date lue en base). */
function instantDe(v: unknown): number {
  return v instanceof Date ? v.getTime() : Date.parse(texte(v));
}

function retenir(operations: readonly OperationPourStock[], f: FiltresStockAu): Retenue[] {
  const retenues: Retenue[] = [];
  for (const op of operations) {
    for (const ligne of op.lignes) {
      const garde =
        (f.produit === undefined || texte(f.produit) === texte(ligne.IDPRODUITS)) &&
        (f.site === undefined || texte(f.site) === texte(op.IDSITES_DISTILLERIES)) &&
        (f.sousEntrepositaire === undefined || texte(f.sousEntrepositaire) === texte(op.IDSOUS_ENTREPOSITAIRES));
      if (garde) {
        const cle = `${texte(ligne.IDPRODUITS)}|${texte(op.IDSITES_DISTILLERIES)}|${texte(op.IDSOUS_ENTREPOSITAIRES)}`;
        retenues.push({ op, ligne, cle, instant: instantDe(op.DATE_MVT) });
      }
    }
  }
  return retenues;
}

const estInventaire = (op: OperationPourStock): boolean => Number(op.IDTYPE_OPERATION ?? 0) === TYPE_OPERATION.Inventaire;

/** (1) Req_Constate_Dernier_Inventaire : instant et identifiant du dernier inventaire de chaque clé. */
function derniersInventaires(retenues: readonly Retenue[], borne: number): Map<string, { instant: number; id: number }> {
  const derniers = new Map<string, { instant: number; id: number }>();
  for (const r of retenues) {
    if (!estInventaire(r.op) || !(r.instant <= borne)) continue;
    const id = Number(r.op.IDOPERATIONS_ENTETES ?? 0);
    const courant = derniers.get(r.cle);
    if (!courant || r.instant > courant.instant || (r.instant === courant.instant && id > courant.id)) derniers.set(r.cle, { instant: r.instant, id });
  }
  return derniers;
}

/** Quantités apportées par une ligne : constaté du dernier inventaire, ou mouvement (2) dans les bornes. */
function quantitesDe(r: Retenue, dernier: { instant: number; id: number } | undefined, borne: number): Quantites | undefined {
  if (estInventaire(r.op)) {
    if (!dernier || Number(r.op.IDOPERATIONS_ENTETES ?? 0) !== dernier.id) return undefined;
    return { qte: n(r.ligne.QTE_CONSTATEE), qteAlcool: n(r.ligne.QTE_ALCOOL_CONSTATEE), qtePiquette: n(r.ligne.QTE_PIQUETTE_CONSTATEE) };
  }
  if (r.instant > borne || (dernier && r.instant <= dernier.instant)) return undefined;
  const mouvement = mouvementDeValidation(Number(r.op.IDTYPE_OPERATION ?? 0), r.ligne, false);
  return mouvement === undefined || 'inventaire' in mouvement ? undefined : mouvement;
}

/**
 * [COM-R108] Req_Stock_AU (hypothèse du référent) : une ligne par produit / site / sous-entrepositaire, quantités
 * constatées du dernier inventaire jusqu'à `dateHeure` plus les mouvements qui le suivent jusqu'à `dateHeure`.
 */
export function stockAu(operations: readonly OperationPourStock[], dateHeure: string | undefined, filtres: FiltresStockAu = {}): LigneStockAu[] {
  const borne = dateHeure === undefined || dateHeure === '' ? Number.POSITIVE_INFINITY : instantDe(dateHeure);
  const retenues = retenir(operations, filtres);
  const derniers = derniersInventaires(retenues, borne);
  const cumuls = new Map<string, { IDPRODUITS: number; IDSITES_DISTILLERIES: number; IDSOUS_ENTREPOSITAIRES: number; QTE: number; QTE_PIQUETTE: number; QTE_ALCOOL_PUISSANCE: number }>();
  for (const r of retenues) {
    const q = quantitesDe(r, derniers.get(r.cle), borne);
    if (q === undefined) continue;
    const cumul = cumuls.get(r.cle) ?? {
      IDPRODUITS: n(r.ligne.IDPRODUITS),
      IDSITES_DISTILLERIES: n(r.op.IDSITES_DISTILLERIES),
      IDSOUS_ENTREPOSITAIRES: n(r.op.IDSOUS_ENTREPOSITAIRES),
      QTE: 0,
      QTE_PIQUETTE: 0,
      QTE_ALCOOL_PUISSANCE: 0,
    };
    cumul.QTE += q.qte;
    cumul.QTE_PIQUETTE += q.qtePiquette;
    cumul.QTE_ALCOOL_PUISSANCE += q.qteAlcool;
    cumuls.set(r.cle, cumul);
  }
  return [...cumuls.values()];
}

/** Ligne de Req_Stock_AU lue par Recalcule_Stocks (colonnes citées l. 1318-1325). */
export interface LigneStockAu {
  IDPRODUITS: number | string;
  IDSITES_DISTILLERIES: number | string;
  IDSOUS_ENTREPOSITAIRES: number | string;
  QTE?: number | string | null;
  QTE_PIQUETTE?: number | string | null;
  QTE_ALCOOL_PUISSANCE?: number | string | null;
}

/** Ligne de STOCKS_PRODUITS créée (HRAZ puis affectations, l. 1319-1326). */
export interface StockRecalcule {
  IDPRODUITS: number;
  IDSITES_DISTILLERIES: number;
  IDSOUS_ENTREPOSITAIRES: number;
  QTE: number;
  QTE_PIQUETTE: number;
  QTE_ALCOOL: number;
}

/** [COM-R108] Une ligne de stock par ligne de Req_Stock_AU, QTE_ALCOOL prenant QTE_ALCOOL_PUISSANCE. */
export function stocksRecalcules(lignes: readonly LigneStockAu[]): StockRecalcule[] {
  return lignes.map((l) => ({
    IDPRODUITS: n(l.IDPRODUITS),
    IDSITES_DISTILLERIES: n(l.IDSITES_DISTILLERIES),
    IDSOUS_ENTREPOSITAIRES: n(l.IDSOUS_ENTREPOSITAIRES),
    QTE: n(l.QTE),
    QTE_PIQUETTE: n(l.QTE_PIQUETTE),
    QTE_ALCOOL: n(l.QTE_ALCOOL_PUISSANCE),
  }));
}

export const MESSAGE_SUPPRESSION_STOCKS_ECHOUEE = 'Suppression des lignes de stocks échouées, opération abandonnée';

/**
 * [COM-R108] SI PAS HSupprimeTout(STOCKS_PRODUITS) → Erreur("Suppression des lignes de stocks échouées, opération
 * abandonnée", sErreur) puis RETOUR (l. 1306-1311). sErreur : message du refus d'écriture, sans détail technique ;
 * une erreur d'une autre nature est relayée telle quelle.
 */
export function erreurSuppressionStocks(erreur: unknown): unknown {
  if (erreur instanceof BusinessError && erreur.category === 'invalid') {
    return new BusinessError('invalid', `${MESSAGE_SUPPRESSION_STOCKS_ECHOUEE}\n${erreur.message}`);
  }
  return erreur;
}
