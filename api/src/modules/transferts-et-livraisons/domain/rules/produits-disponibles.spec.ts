import { produitsDisponibles, type ApportLu, type ProduitLu, type TransfertLu } from './produits-disponibles';

const produits: ProduitLu[] = [
  { IDPRODUITS: 1, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc', TypeMLV: 'M' },
  { IDPRODUITS: 2, CODE_PRODUIT: 'VIN', LIBELLE: 'Vin', TypeMLV: 'V' },
];

const apports: ApportLu[] = [
  { CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 1, IDPRODUITS: 1, POIDSNET: 10000, VOLUME: 0 },
  { CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 1, IDPRODUITS: 1, POIDSNET: 5000, VOLUME: 0 },
  { CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 1, IDPRODUITS: 2, POIDSNET: 0, VOLUME: '20.5' },
  { CAMPAGNE: 2024, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 1, IDPRODUITS: 1, POIDSNET: 99999, VOLUME: 0 },
  { CAMPAGNE: 2025, IDAPPORT_TYPE: 2, IDSITES_DISTILLERIES: 1, IDPRODUITS: 1, POIDSNET: 99999, VOLUME: 0 },
  { CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES: 2, IDPRODUITS: 1, POIDSNET: 99999, VOLUME: 0 },
];

const transferts: TransfertLu[] = [
  { IDAPPORT_TRANSFERT: 100, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDPRODUITS: 1, POIDSNET: 4000, VOLUME: 0 },
  { IDAPPORT_TRANSFERT: 101, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 2, IDPRODUITS: 1, POIDSNET: 3000, VOLUME: 0 },
  { IDAPPORT_TRANSFERT: 102, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDPRODUITS: 2, POIDSNET: 0, VOLUME: '5.25' },
];

const critere = { campagne: 2025, idApportType: 1, idSiteOrigine: 1 };

describe('REQ_ProduitsPoidsVolumeDispo reconstituée (décision du registre L1)', () => {
  it('une ligne par produit apporté : apports moins transferts depuis le site, triée par libellé', () => {
    expect(produitsDisponibles(critere, apports, transferts, produits)).toEqual([
      { IDPRODUITS: 1, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc', TypeMLV: 'M', POIDSNET: 11000, VOLUME: 0 },
      { IDPRODUITS: 2, CODE_PRODUIT: 'VIN', LIBELLE: 'Vin', TypeMLV: 'V', POIDSNET: 0, VOLUME: 15.25 },
    ]);
  });

  it('le transfert en cours de modification n’est pas retranché', () => {
    const lignes = produitsDisponibles({ ...critere, idTransfert: 100, idProduit: 1 }, apports, transferts, produits);
    expect(lignes).toEqual([expect.objectContaining({ IDPRODUITS: 1, POIDSNET: 15000 })]);
  });

  it('un produit non apporté au site pour ce type d’apport ne donne aucune ligne', () => {
    expect(produitsDisponibles({ ...critere, idProduit: 3 }, apports, transferts, produits)).toEqual([]);
    expect(produitsDisponibles({ ...critere, idApportType: 9 }, apports, transferts, produits)).toEqual([]);
  });
});
