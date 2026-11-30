import type { DetailTvaPrefacture, PrefactureAFacturer } from '../prefacture-a-facturer';

/*
 * Cl_Prefacture_Entete.Controle_Prefacture (docs/origine/procedures.md l. 424-519) : chaque contrôle allume un feu
 * (maGestionFeux:Ajouter_Element(clé, niveau, message…)) ; niveau 2 = rouge (bloquant), niveau 1 = orange
 * (avertissement). Fonctions pures : les lectures (TVA_TAUX, FACTURES_ENTETES) sont reçues en paramètre.
 */

export type NiveauFeu = 1 | 2;

/** Un feu allumé : clé d'origine (premier paramètre d'Ajouter_Element), niveau et message. */
export interface Feu {
  cle: string;
  niveau: NiveauFeu;
  message: string;
}

/**
 * Constantes Cl_Prefacture_Entete::nTypeFacture_Collecte, _Apport, _Manuel, _Regroupement, reçues en paramètre
 * (valeurs de l'application : application/types-prefacture.ts).
 */
export interface TypesPrefacture {
  collecte: number;
  apport: number;
  manuel: number;
  regroupement: number;
}

/** Lectures faites par Controle_Prefacture, reçues en paramètre. */
export interface ContexteControlePrefacture {
  types: TypesPrefacture;
  /** TVA_TAUX.TAUX par IDTVA_TAUX (HLitRecherchePremier(TVA_TAUX, IDTVA_TAUX, …)) ; absent : taux introuvable. */
  tauxEnVigueur: ReadonlyMap<number, number>;
  /** :Est_Facture() : la facture de la préfacture est chargée (MaFacture_Entete:IDFACTURES_ENTETES > 0). */
  estFacture: boolean;
  /** HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES) trouve une facture. */
  factureEnBase: boolean;
}

export const MESSAGES_CONTROLE_PREFACTURE = {
  type: 'Type de préfacture non renseigné',
  campagne: 'Campagne non renseignée',
  date: 'Date de préfacture non renseignée',
  apporteur: 'Apporteur non renseigné',
  lignes: 'Aucune ligne de produit dans la préfacture',
  tva: 'Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA',
  montantTtc: 'Montant TTC à 0',
  collecteDejaPrefacturee: 'La collecte a déjà générée une préfacture',
  dejaFacturee: 'La préfacture a déjà été facturée',
} as const;

/** [COM-R301] « Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]) ». */
export function messageMontantCollecte(montantHt: number, montantCollecte: number): string {
  return `Montant HT (${montantHt}) différent du montant collecte (${montantCollecte})`;
}

const JOURS_PAR_MOIS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const FORMAT_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const bissextile = (annee: number): boolean => (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;

/** DateValide : date AAAA-MM-JJ existante au calendrier ; vide ou impossible → faux. */
export function dateValide(date: string): boolean {
  const morceaux = FORMAT_DATE.exec(date.trim());
  if (!morceaux) return false;
  const [annee, mois, jour] = [Number(morceaux[1]), Number(morceaux[2]), Number(morceaux[3])];
  if (mois < 1 || mois > 12 || jour < 1) return false;
  const maximum = mois === 2 && bissextile(annee) ? 29 : JOURS_PAR_MOIS[mois - 1];
  return jour <= maximum;
}

// [COM-R294] SI PAS (:m_TYPE DANS (nTypeFacture_Collecte, _Apport, _Manuel, _Regroupement)) → « Type de préfacture non renseigné » (rouge)
export function feuType(p: PrefactureAFacturer, types: TypesPrefacture): Feu | undefined {
  const connus = [types.collecte, types.apport, types.manuel, types.regroupement];
  return connus.includes(p.TYPE) ? undefined : { cle: 'Pas_De_TYPE', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.type };
}

// [COM-R295] SI :m_CAMPAGNE = 0 → « Campagne non renseignée » (rouge)
export function feuCampagne(p: PrefactureAFacturer): Feu | undefined {
  return p.CAMPAGNE === 0 ? { cle: 'Pas_De_CAMPAGNE', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.campagne } : undefined;
}

// [COM-R296] SI PAS datevalide(:m_DATE_PREFACTURE) → « Date de préfacture non renseignée » (rouge)
export function feuDate(p: PrefactureAFacturer): Feu | undefined {
  return dateValide(p.DATE_PREFACTURE) ? undefined : { cle: 'Pas_De_DATE', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.date };
}

// [COM-R297] SI :m_IDAPPORTEURS = 0 → « Apporteur non renseigné » (rouge)
export function feuApporteur(p: PrefactureAFacturer): Feu | undefined {
  return p.IDAPPORTEURS === 0 ? { cle: 'Pas_De_APPORTEURS', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.apporteur } : undefined;
}

// [COM-R298] SI :tTab_Prefactures_Lignes..Occurrence = 0 → « Aucune ligne de produit dans la préfacture » (rouge)
export function feuLignes(p: PrefactureAFacturer): Feu | undefined {
  return p.nombreLignes === 0 ? { cle: 'Pas_De_Ligne', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.lignes } : undefined;
}

/** Contrôle d'une ligne d'éclaté TVA : taux introuvable ou différent de TVA_TAUX.TAUX → pas à jour. */
function tauxAJour(detail: DetailTvaPrefacture, tauxEnVigueur: ReadonlyMap<number, number>): boolean {
  const taux = tauxEnVigueur.get(detail.IDTVA_TAUX);
  return taux !== undefined && taux === detail.TVA_TAUX;
}

// [COM-R299] SI PAS (:Est_Facture()) ET PAS bOK → « Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA » (rouge)
export function feuTauxTva(p: PrefactureAFacturer, ctx: ContexteControlePrefacture): Feu | undefined {
  if (ctx.estFacture) return undefined;
  const horsDate = p.detailsTva.some((detail) => !tauxAJour(detail, ctx.tauxEnVigueur));
  return horsDate ? { cle: 'Prefacture_TVA_KO', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.tva } : undefined;
}

// [COM-R300] SI :MONTANT_TTC = 0 → « Montant TTC à 0 » (orange)
export function feuMontantTtc(p: PrefactureAFacturer): Feu | undefined {
  return p.MONTANT_TTC === 0 ? { cle: 'Prefacture_Montant_TTC_0', niveau: 1, message: MESSAGES_CONTROLE_PREFACTURE.montantTtc } : undefined;
}

const collecteEnCreation = (p: PrefactureAFacturer, types: TypesPrefacture): boolean =>
  p.IDPREFACTURES_ENTETES < 1 && p.TYPE === types.collecte;

// [COM-R301] SI :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0
//            ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT → « Montant HT (…) différent du montant collecte (…) » (orange)
export function feuMontantCollecte(p: PrefactureAFacturer, types: TypesPrefacture): Feu | undefined {
  if (!collecteEnCreation(p, types) || !(p.MONTANT_COLLECTE > 0) || p.MONTANT_COLLECTE === p.MONTANT_HT) return undefined;
  return { cle: 'Prefacture_Montant_HT_COLLECTE', niveau: 1, message: messageMontantCollecte(p.MONTANT_HT, p.MONTANT_COLLECTE) };
}

// [COM-R302] SI :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0
//            → « La collecte a déjà générée une préfacture » (orange)
export function feuCollecteDejaPrefacturee(p: PrefactureAFacturer, types: TypesPrefacture): Feu | undefined {
  if (!collecteEnCreation(p, types) || !(p.IDPREFACTURES_ENTETES_COLLECTE > 0)) return undefined;
  return { cle: 'Prefacture_EXISTE_COLLECTE', niveau: 1, message: MESSAGES_CONTROLE_PREFACTURE.collecteDejaPrefacturee };
}

// [COM-R303] SI PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, …)
//            → « La préfacture a déjà été facturée » (rouge : facturée par un autre poste)
export function feuDejaFacturee(p: PrefactureAFacturer, ctx: ContexteControlePrefacture): Feu | undefined {
  if (p.IDPREFACTURES_ENTETES < 1 || ctx.estFacture || !ctx.factureEnBase) return undefined;
  return { cle: 'Prefacture_DEJA_FACTUREE', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.dejaFacturee };
}

/**
 * Controle_Prefacture : feux dans l'ordre de l'origine. Une même clé n'allume qu'un feu (déduction : Ajouter_Element
 * remplace l'élément de même clé, comme pour Controle_Operation du lot des opérations de cave).
 * À reprendre : « SI :Desactive_Erreur ALORS RENVOYER Vrai » (membre de l'objet dont l'affectation n'est pas décrite).
 */
export function controlerPrefacture(p: PrefactureAFacturer, ctx: ContexteControlePrefacture): Feu[] {
  const feux = [
    feuType(p, ctx.types),
    feuCampagne(p),
    feuDate(p),
    feuApporteur(p),
    feuLignes(p),
    feuTauxTva(p, ctx),
    feuMontantTtc(p),
    feuMontantCollecte(p, ctx.types),
    feuCollecteDejaPrefacturee(p, ctx.types),
    feuDejaFacturee(p, ctx),
  ].filter((feu): feu is Feu => feu !== undefined);
  const parCle = new Map<string, Feu>();
  for (const feu of feux) parCle.set(feu.cle, feu);
  return [...parCle.values()];
}

/** Libellé de l'état (:m_LibEtat, fin de Controle_Prefacture) : rouge si un feu rouge, orange si un feu orange, sinon OK. */
export type EtatPrefacture = 'OK' | 'Orange' | 'Rouge';

/**
 * Donne_CouleurAAfficher n'est pas dans les documents de l'espace : déduction, la couleur est celle du feu le plus grave
 * (2 rouge, 1 orange), comme l'indiquent Controle_Feux et le SELON de fin de Controle_Prefacture.
 */
export function etatDesFeux(feux: readonly Feu[]): EtatPrefacture {
  if (feux.some((feu) => feu.niveau === 2)) return 'Rouge';
  return feux.length > 0 ? 'Orange' : 'OK';
}
