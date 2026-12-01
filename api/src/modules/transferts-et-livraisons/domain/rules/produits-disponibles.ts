import { arrondi } from './controle-transfert';

/*
 * Reconstitution de REQ_ProduitsPoidsVolumeDispo (Fiche transfert d'apports.Actualiser_Feux l. 836-848,
 * Actualiser_tableProduitsDispo l. 920-927), dont le SQL d'origine est absent : décision du registre (DECISIONS.md,
 * « Question L1 : quelles valeurs de PRODUITS.TypeMLV… », Conseiller des arbitrages), déduction à valider.
 * - Paramètres : campagne (P_CAMPAGNE), type d'apport (P_IDAPPORT_TYPE), site d'origine (P_IDSITES_DISTILLERIES),
 *   transfert en cours hors création (P_IDAPPORT_TRANSFERT), produit (P_IDPRODUITS, pour les feux).
 * - Une ligne par produit apporté (IDPRODUITS, CODE_PRODUIT, LIBELLE, TypeMLV).
 * - POIDSNET et VOLUME : somme des apports moins somme déjà transférée depuis ce site (APPORT_TRANSFERT), sans compter
 *   le transfert en cours quand on le modifie.
 * Déduction : les transferts retranchés sont ceux de la même campagne, du même type d'apport, du même site d'origine et
 * du même produit ; une campagne inconnue (aucune société) ne filtre pas.
 */

export interface CritereDisponibles {
  campagne?: number;
  idApportType: number;
  idSiteOrigine: number;
  idTransfert?: number;
  idProduit?: number;
}

/** Ligne d'APPORTS lue par la requête. */
export interface ApportLu {
  CAMPAGNE?: number | null;
  IDAPPORT_TYPE?: number | null;
  IDSITES_DISTILLERIES?: number | null;
  IDPRODUITS?: number | null;
  POIDSNET?: number | string | null;
  VOLUME?: number | string | null;
}

/** Ligne d'APPORT_TRANSFERT lue par la requête. */
export interface TransfertLu {
  IDAPPORT_TRANSFERT?: number | null;
  CAMPAGNE?: number | null;
  IDAPPORT_TYPE?: number | null;
  IDSITES_DISTILLERIES_ORIGINE?: number | null;
  IDPRODUITS?: number | null;
  POIDSNET?: number | string | null;
  VOLUME?: number | string | null;
}

/** Ligne de PRODUITS lue par la requête. */
export interface ProduitLu {
  IDPRODUITS: number;
  CODE_PRODUIT?: string | null;
  LIBELLE?: string | null;
  TypeMLV?: string | null;
}

/** Ligne du résultat (colonnes de Table_REQ_ProduitsPoidsVolumeDispo). */
export interface LigneDisponible {
  IDPRODUITS: number;
  CODE_PRODUIT: string;
  LIBELLE: string;
  TypeMLV: string;
  POIDSNET: number;
  VOLUME: number;
}

function valeur(n: unknown): number {
  const lu = Number(n ?? 0);
  return Number.isFinite(lu) ? lu : 0;
}

function memeCampagne(campagne: number | undefined, ligne: number | null | undefined): boolean {
  return campagne === undefined || valeur(ligne) === campagne;
}

interface Cumul {
  poids: number;
  volume: number;
}

function cumuler(cumuls: Map<number, Cumul>, idProduit: number, poids: unknown, volume: unknown): void {
  const actuel = cumuls.get(idProduit) ?? { poids: 0, volume: 0 };
  cumuls.set(idProduit, { poids: actuel.poids + valeur(poids), volume: actuel.volume + valeur(volume) });
}

function retenuParProduit(critere: CritereDisponibles, idProduit: number): boolean {
  return idProduit > 0 && (critere.idProduit === undefined || idProduit === critere.idProduit);
}

function apportsRetenus(critere: CritereDisponibles, apports: readonly ApportLu[]): Map<number, Cumul> {
  const cumuls = new Map<number, Cumul>();
  for (const apport of apports) {
    const idProduit = valeur(apport.IDPRODUITS);
    const retenu =
      memeCampagne(critere.campagne, apport.CAMPAGNE) &&
      valeur(apport.IDAPPORT_TYPE) === critere.idApportType &&
      valeur(apport.IDSITES_DISTILLERIES) === critere.idSiteOrigine &&
      retenuParProduit(critere, idProduit);
    if (retenu) cumuler(cumuls, idProduit, apport.POIDSNET, apport.VOLUME);
  }
  return cumuls;
}

function transfertsRetenus(critere: CritereDisponibles, transferts: readonly TransfertLu[]): Map<number, Cumul> {
  const cumuls = new Map<number, Cumul>();
  for (const transfert of transferts) {
    const idProduit = valeur(transfert.IDPRODUITS);
    const enCours = critere.idTransfert !== undefined && valeur(transfert.IDAPPORT_TRANSFERT) === critere.idTransfert;
    const retenu =
      !enCours &&
      memeCampagne(critere.campagne, transfert.CAMPAGNE) &&
      valeur(transfert.IDAPPORT_TYPE) === critere.idApportType &&
      valeur(transfert.IDSITES_DISTILLERIES_ORIGINE) === critere.idSiteOrigine &&
      retenuParProduit(critere, idProduit);
    if (retenu) cumuler(cumuls, idProduit, transfert.POIDSNET, transfert.VOLUME);
  }
  return cumuls;
}

/** Produits disponibles et autorisés au site d'origine, triés par libellé. */
export function produitsDisponibles(
  critere: CritereDisponibles,
  apports: readonly ApportLu[],
  transferts: readonly TransfertLu[],
  produits: readonly ProduitLu[],
): LigneDisponible[] {
  const apportes = apportsRetenus(critere, apports);
  const transferes = transfertsRetenus(critere, transferts);
  const lignes: LigneDisponible[] = [];
  for (const [idProduit, apporte] of apportes) {
    const produit = produits.find((p) => valeur(p.IDPRODUITS) === idProduit);
    if (!produit) continue;
    const transfere = transferes.get(idProduit) ?? { poids: 0, volume: 0 };
    lignes.push({
      IDPRODUITS: idProduit,
      CODE_PRODUIT: produit.CODE_PRODUIT ?? '',
      LIBELLE: produit.LIBELLE ?? '',
      TypeMLV: produit.TypeMLV ?? '',
      POIDSNET: apporte.poids - transfere.poids,
      VOLUME: arrondi(apporte.volume - transfere.volume, 6),
    });
  }
  return [...lignes].sort((a, b) => a.LIBELLE.localeCompare(b.LIBELLE, 'fr'));
}
