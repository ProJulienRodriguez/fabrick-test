import {
  alcoolPuissance,
  bornesMoisDrm,
  cumulerDroits,
  doitActualiserCompteurs,
  droitsVides,
  maxIndexCompteurs,
  mouvementsDuMois,
  quantiteBouteille,
  soumisAuxDroits,
  TYPE_OPERATION_DRM as T,
  TYPE_REGIE,
  TYPE_SORTIE_VENTE,
  ventilerMoisEnCours,
  ventilerStockDebut,
} from './generation-drm';
import { ligneEssai, operationEssai, OPTIONS_ESSAI, PRODUIT_ESSAI } from './generation-drm.fixtures';
import { secondeAvant } from './mois';

const PRODUITS = new Map([[100, PRODUIT_ESSAI]]);
const stockDebut = (qte: number) => ventilerStockDebut([{ IDPRODUITS: 100, QTE: qte, QTE_PIQUETTE: 0, QTE_ALCOOL_PUISSANCE: 0 }], PRODUITS, OPTIONS_ESSAI);

describe('Génération de la DRM (Genere_DRM)', () => {
  it('bornes du mois : du 1er 00:00:00 au dernier jour 23:59:59 ; stock de début la veille à 23:59:59', () => {
    expect(bornesMoisDrm('202503')).toEqual({ debut: '2025-03-01T00:00:00', fin: '2025-03-31T23:59:59', veille: '2025-02-28T23:59:59' });
    expect(bornesMoisDrm('202402').fin).toBe('2024-02-29T23:59:59');
    expect(bornesMoisDrm('202401').veille).toBe('2023-12-31T23:59:59');
    expect(secondeAvant('2025-03-10T08:00:00')).toBe('2025-03-10T07:59:59');
  });

  it('Req_Mouvements_Sur_Un_Mois : bornes incluses, mois voisins, autre site et autre sous-entrepositaire exclus', () => {
    const ops = [
      operationEssai(1, '2025-02-28T23:59:59', T.Achat, [ligneEssai({ QTE_ENTREE: 1 })]),
      operationEssai(2, '2025-03-01T00:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 2 })]),
      operationEssai(3, '2025-03-31T23:59:59', T.Achat, [ligneEssai({ QTE_ENTREE: 3 })]),
      operationEssai(4, '2025-04-01T00:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 4 })]),
      operationEssai(5, '2025-03-15T10:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 5 })], { IDSITES_DISTILLERIES: 101 }),
      operationEssai(6, '2025-03-15T10:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 6 })], { IDSOUS_ENTREPOSITAIRES: 7 }),
    ];
    expect(mouvementsDuMois(ops, '202503', 100, 0, 1).map((m) => m.IDOPERATIONS_ENTETES)).toEqual([2, 3]);
    expect(mouvementsDuMois(ops, '202503', 100, undefined, 1).map((m) => m.IDOPERATIONS_ENTETES)).toEqual([2, 6, 3]);
  });

  it('Req_Mouvements_Sur_Un_Mois : tri par date, puis opération ; type 3 : libellé et produit en tête', () => {
    const ops = [
      operationEssai(9, '2025-03-02T00:00:00', T.Achat, [ligneEssai({ LIBELLE_PRODUIT: 'A' })]),
      operationEssai(8, '2025-03-05T00:00:00', T.Achat, [ligneEssai({ LIBELLE_PRODUIT: 'A' })]),
      operationEssai(7, '2025-03-05T00:00:00', T.Achat, [ligneEssai({ LIBELLE_PRODUIT: 'B' })]),
    ];
    expect(mouvementsDuMois(ops, '202503', 100, 0, 1).map((m) => m.IDOPERATIONS_ENTETES)).toEqual([9, 7, 8]);
    expect(mouvementsDuMois(ops, '202503', 100, 0, 3).map((m) => m.IDOPERATIONS_ENTETES)).toEqual([9, 8, 7]);
  });

  it('Req_Max_Index_Compteurs_Alcool : maximum des index après, par compteur, sur le site et le mois', () => {
    const avecCompteur = (id: number, date: string, volume: number, alcool: number, compteur = 110) =>
      operationEssai(id, date, T.Distillation, [], { IDCOMPTEURS_ALCOOL: compteur, NUM_COMPTEUR: 'CPT', INDEX_VOLUME_APRES: volume, INDEX_ALCOOL_APRES: alcool });
    const ops = [
      avecCompteur(1, '2025-03-02T00:00:00', 100, 40),
      avecCompteur(2, '2025-03-20T00:00:00', 150, 35),
      avecCompteur(3, '2025-04-02T00:00:00', 999, 999),
      avecCompteur(4, '2025-03-03T00:00:00', 500, 500, 0),
    ];
    expect(maxIndexCompteurs(ops, 100, '202503')).toEqual([{ IDCOMPTEURS_ALCOOL: 110, NUM_COMPTEUR: 'CPT', INDEX_VOLUME: 150, INDEX_ALCOOL: 40 }]);
  });

  it('Actualise_Valeurs_Compteurs_Alcool_Mensuel : DRM non déposée, ou déposée avec index et sans ligne mensuelle', () => {
    expect(doitActualiserCompteurs(false, 0, true)).toBe(true);
    expect(doitActualiserCompteurs(true, 1, false)).toBe(true);
    expect(doitActualiserCompteurs(true, 1, true)).toBe(false);
    expect(doitActualiserCompteurs(true, 0, false)).toBe(false);
  });

  it('Charge_ET_Ventile_Mois_Precedent : stock de fin = stock de début ; produit douane sans stock retiré', () => {
    const lignes = stockDebut(10);
    expect(lignes.get(500)?.quantites.STOCK_DEBUT.qte).toBe(10);
    expect(lignes.get(500)?.quantites.STOCK_FIN.qte).toBe(10);
    expect(stockDebut(0).size).toBe(0);
  });

  it('Ventile_Mois_EnCours : achat et apport en entrée, vente DSAE en sortie, stock de fin = début + entrées − sorties', () => {
    const ops = [
      operationEssai(1, '2025-03-02T08:00:00', T.Achat, [ligneEssai({ QTE_ENTREE: 5 })]),
      operationEssai(2, '2025-03-03T08:00:00', T.Apport, [ligneEssai({ QTE_ENTREE: 2, QTE_PIQUETTE_ENTREE: 1 })]),
      operationEssai(3, '2025-03-04T08:00:00', T.Vente, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 3 })], { IDTYPE_SORTIE: TYPE_SORTIE_VENTE, IDTYPE_REGIE: TYPE_REGIE.Dsae }),
    ];
    const { lignes, presenceManquant } = ventilerMoisEnCours(stockDebut(10), mouvementsDuMois(ops, '202503', 100, 0, 1), OPTIONS_ESSAI);
    const q = lignes[0]?.quantites;
    expect(q?.ACHAT.qte).toBe(5);
    expect(q?.APPORT).toEqual({ qte: 2, piquette: 1, alcoolPuissance: 0 });
    expect(q?.ENTREE.qte).toBe(7);
    expect(q?.DSA_SORTIE.qte).toBe(3);
    expect(q?.SORTIE.qte).toBe(3);
    expect(q?.STOCK_FIN).toEqual({ qte: 14, piquette: 1, alcoolPuissance: 0 });
    expect(presenceManquant).toBe(false);
  });

  it('Ventile_Mois_EnCours : mise en œuvre, demi-droit, DAE, divers ; inventaire en manquant, à part du stock de fin', () => {
    const vente = (id: number, regie: number) =>
      operationEssai(id, `2025-03-1${id}T08:00:00`, T.Vente, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 1 })], { IDTYPE_SORTIE: TYPE_SORTIE_VENTE, IDTYPE_REGIE: regie });
    const ops = [
      operationEssai(1, '2025-03-11T08:00:00', T.Distillation, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 2 }), ligneEssai({ QTE_ENTREE: 1 })]),
      vente(2, TYPE_REGIE.DemiTarif),
      vente(3, TYPE_REGIE.DaeCarburation),
      vente(4, 5),
      operationEssai(5, '2025-03-15T08:00:00', 4, [ligneEssai({ QTE_ENTREE: 1 })]),
      operationEssai(6, '2025-03-16T08:00:00', T.Inventaire, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 0.5 })]),
    ];
    const { lignes, presenceManquant } = ventilerMoisEnCours(stockDebut(10), mouvementsDuMois(ops, '202503', 100, 0, 1), OPTIONS_ESSAI);
    const q = lignes[0]?.quantites;
    expect(q?.MISE_EN_OEUVRE_SORTIE.qte).toBe(2);
    expect(q?.MISE_EN_OEUVRE_ENTREE.qte).toBe(1);
    expect(q?.DEMIDROIT_SORTIE.qte).toBe(1);
    expect(q?.DAA_DAEE_DAC_SORTIE.qte).toBe(1);
    expect(q?.DIVERS_SORTIE.qte).toBe(1);
    expect(q?.DIVERS_ENTREE.qte).toBe(1);
    expect(q?.MANQUANT.qte).toBe(0.5);
    expect(q?.STOCK_FIN.qte).toBe(10 + 2 - 5);
    expect(presenceManquant).toBe(true);
  });

  it('bouteilles : quantité × capacité / 100, puis × degré / 100 ; alcool puissance selon la nature du produit', () => {
    expect(quantiteBouteille(100, 70, 40, 0)).toBe(28);
    expect(quantiteBouteille(100, 70, 0, 0)).toBe(70);
    expect(quantiteBouteille(5, 0, 40, 0)).toBe(5);
    expect(alcoolPuissance(10, 0, 12.5, 0, 'V')).toBe(1.25);
    expect(alcoolPuissance(10, 0, 4, 0, 'M')).toBe(4);
    expect(alcoolPuissance(10, 3, 12.5, 0, 'V')).toBe(3);
    expect(alcoolPuissance(10, 0, 0, 0, 'V')).toBe(0);
  });

  it('droits : vente soumise inactive tant que les catégories sont inconnues ; cumul du demi-droit et du droit en hl AP', () => {
    const m = mouvementsDuMois(
      [operationEssai(1, '2025-03-02T08:00:00', T.Vente, [ligneEssai({ PRODUIT_ENTREE: false, QTE_SORTIE: 2, DROIT_CIRCULATION: 1000, DROIT_SECU: 600 })], { IDTYPE_SORTIE: 1, IDTYPE_REGIE: TYPE_REGIE.Dsae })],
      '202503', 100, 0, 1,
    )[0];
    if (!m) throw new Error('mouvement attendu');
    expect(soumisAuxDroits(m)).toBe(false);
    const droits = droitsVides();
    cumulerDroits(droits, m, 2);
    expect(droits.SS_HLAP).toEqual({ base: 2, tarif: 600, total: 1200 });
    expect(droits.DC_HLAP).toEqual({ base: 2, tarif: 1000, total: 2000 });
    cumulerDroits(droits, { ...m, IDTYPE_REGIE: TYPE_REGIE.DemiTarif }, 1.5);
    expect(droits.DC_HLAP_Demi_Droit).toEqual({ base: 1.5, tarif: 500, total: 750 });
  });

  it('tri des lignes : catégorie, famille du produit douane, libellé (sans catégorie au format 2)', () => {
    const ops = [
      operationEssai(1, '2025-03-02T08:00:00', T.Achat, [
        ligneEssai({ IDPRODUITS_DOUANES: 501, LIBELLE_PRODUIT_DOUANE: 'B', IDFAMILLES_PRODUITS_DOUANES: 50, QTE_ENTREE: 1, ID_CATEGORIE_PRODUIT: 1 }),
        ligneEssai({ IDPRODUITS_DOUANES: 502, LIBELLE_PRODUIT_DOUANE: 'A', IDFAMILLES_PRODUITS_DOUANES: 50, QTE_ENTREE: 1, ID_CATEGORIE_PRODUIT: 2 }),
      ]),
    ];
    const mouvements = mouvementsDuMois(ops, '202503', 100, 0, 1);
    expect(ventilerMoisEnCours(new Map(), mouvements, OPTIONS_ESSAI).lignes.map((l) => l.IDPRODUITS_DOUANES)).toEqual([501, 502]);
    expect(ventilerMoisEnCours(new Map(), mouvements, { ...OPTIONS_ESSAI, typeEtat: 2 }).lignes.map((l) => l.IDPRODUITS_DOUANES)).toEqual([502, 501]);
  });
});
