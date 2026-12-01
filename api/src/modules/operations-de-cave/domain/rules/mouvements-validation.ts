import type { LigneASupprimer, Mouvement } from './suppression-operation';
import { TYPE_OPERATION as T } from './types-operation';

/*
 * Ventilation des stocks à la validation d'une ligne (Cl_OPERATION_LIGNE_Generique.Genere_Mouvement_Stock_En_Entree /
 * _En_Sortie, code absent des documents).
 *
 * Hypothèse du référent (option (c), carnet des décisions, à valider) : chaque ligne applique l'inverse exact de
 * la ventilation de Supprime_Operation (docs/origine/procedures-3.md l. 759-862), par
 * Genere_Mouvement_Stock(bInventaire = Faux). Pour l'inventaire, il s'agit d'une déduction :
 * Genere_Mouvement_Stock(bInventaire = Vrai) avec les quantités constatées.
 * Revue : expert WinDev quand les sources seront fournies, atelier métier pour l'inventaire.
 *
 * À reprendre : sources absentes (DEC-11). Contrôles de chaque ligne (Controle_Operation_Ligne_En_Entree / _En_Sortie)
 * non traduits, aucun contrôle inventé.
 */

/** Ligne validée : quantités saisies, y compris les quantités constatées (inventaire). */
export interface LigneAValider extends LigneASupprimer {
  QTE_CONSTATEE?: number | string | null;
  QTE_PIQUETTE_CONSTATEE?: number | string | null;
  QTE_ALCOOL_CONSTATEE?: number | string | null;
}

/** Mouvement d'inventaire : le stock prend les quantités constatées (bInventaire = Vrai). */
export interface MouvementInventaire {
  inventaire: true;
  qte: number;
  qteAlcool: number;
  qtePiquette: number;
}

const n = (v: number | string | null | undefined): number => Number(v ?? 0);

/** Entrée : piquette reportée (vrai) ou mise à 0 (faux) ; absent : aucun mouvement (relogement sortie, vente). */
const PIQUETTE_EN_ENTREE: Readonly<Record<number, boolean>> = {
  [T.Achat]: true,
  [T.RelogementEntree]: true,
  [T.DilutionAlcoolique]: true,
  [T.Regularisation]: true,
  [T.Apport]: false,
  [T.Distillation]: false,
  [T.Repasse]: false,
  [T.Embouteillage]: false,
};

/** Sortie : piquette reportée (vrai) ou mise à 0 (faux) ; absent : aucun mouvement (relogement entrée, apport, achat). */
const PIQUETTE_EN_SORTIE: Readonly<Record<number, boolean>> = {
  [T.Distillation]: true,
  [T.DilutionAlcoolique]: true,
  [T.Regularisation]: true,
  [T.RelogementSortie]: true,
  [T.Vente]: true,
  [T.Repasse]: false,
  [T.Embouteillage]: false,
};

/**
 * Mouvement de stock d'une ligne validée (hypothèse (c)). Il n'y a aucun mouvement s'il existe un inventaire
 * postérieur (Renvoi_Inventaire_Postérieur_Existe, appelé avant chaque ligne). Entrée : + quantités entrées ;
 * sortie : − quantités sorties ; inventaire : quantités constatées.
 */
export function mouvementDeValidation(typeOperation: number, ligne: LigneAValider, inventairePosterieur: boolean): Mouvement | MouvementInventaire | undefined {
  if (inventairePosterieur) return undefined;
  if (typeOperation === T.Inventaire) {
    return { inventaire: true, qte: n(ligne.QTE_CONSTATEE), qteAlcool: n(ligne.QTE_ALCOOL_CONSTATEE), qtePiquette: n(ligne.QTE_PIQUETTE_CONSTATEE) };
  }
  if (ligne.PRODUIT_ENTREE === true) {
    const piquette = PIQUETTE_EN_ENTREE[typeOperation];
    if (piquette === undefined) return undefined;
    return { qte: n(ligne.QTE_ENTREE), qteAlcool: n(ligne.QTE_ALCOOL_ENTREE), qtePiquette: piquette ? n(ligne.QTE_PIQUETTE_ENTREE) : 0 };
  }
  const piquette = PIQUETTE_EN_SORTIE[typeOperation];
  if (piquette === undefined) return undefined;
  return { qte: -n(ligne.QTE_SORTIE), qteAlcool: -n(ligne.QTE_ALCOOL_SORTIE), qtePiquette: piquette ? -n(ligne.QTE_PIQUETTE_SORTIE) : 0 };
}

/**
 * Genere_Mouvement_Stock(bInventaire = Vrai) (procedures-4.md l. 1209-1220) : le stock prend les quantités reçues.
 * Une quantité et une piquette à 0 suppriment la ligne de stock existante (« supprimer »), sans en créer.
 */
export function stockApresInventaire(m: MouvementInventaire): { QTE: number; QTE_ALCOOL: number; QTE_PIQUETTE: number } | 'supprimer' {
  if (m.qte === 0 && m.qtePiquette === 0) return 'supprimer';
  return { QTE: m.qte, QTE_ALCOOL: m.qteAlcool, QTE_PIQUETTE: m.qtePiquette };
}
