import type { ApportTransfertRepartition } from '../apport-transfert-repartition';
import { alcpReste, chargerAjustement, remplirDetailAjustement } from './ajustement-obtenu-sv8';
import { type ApportSource, affectableDesApports, deduireMarge, donneAffectable, type SourcesApurementSv8, type TransfertSource } from './calculs-apurement-sv8';

const apport = (id: number, modifs: Partial<ApportSource> = {}): ApportSource => ({
  IDAPPORTS: id,
  DATE: '2025-10-01',
  IDAPPORTEURS: 10,
  IDSITES_DISTILLERIES: 1,
  IDPRODUITS: 5,
  TypeMLV: 'M',
  DEGRE: 5,
  POIDSNET: 1000,
  VOLUME: 0,
  ALCP: 0.5,
  FLAGANALYSE: true,
  FLAG_FICTIF: false,
  ID_REPARTION: 0,
  ALCOOLOBTENUHorsTransport: 0,
  ...modifs,
});

const transfert: TransfertSource = {
  IDAPPORT_TRANSFERT: 1,
  IDSITES_DISTILLERIES_ORIGINE: 1,
  IDSITES_DISTILLERIES_DESTINATION: 2,
  IDPRODUITS: 5,
  TypeMLV: 'M',
  POIDSNET: 400,
  VOLUME: 0,
  ALCP: 0.2,
};

const rep = (idApport: number, modifs: Partial<ApportTransfertRepartition> = {}): ApportTransfertRepartition => ({
  IDAPPORT_TRANSFERT_REPARTITION: 100 + idApport,
  IDAPPORT_TRANSFERT: 1,
  IDAPPORTS: idApport,
  POIDSNET: 400,
  VOLUME: 0,
  ALCP: 0.2,
  ALCOOLOBTENU: 0.15,
  ...modifs,
});

describe('Ajustement obtenu (RemplirDetail, CalculerValeurs) et affectable', () => {
  it('DonneAffectable (absente de l\'espace, à reprendre) vaut 0 ; l\'affectable d\'un apporteur reste donc 0', () => {
    expect(donneAffectable()).toBe(0);
    expect(affectableDesApports([apport(1, { ALCOOLOBTENUHorsTransport: 0.3 })], [rep(1)])).toBe(0);
  });

  it('déduction de 0,0001 quand la valeur atteint 0,0001, sinon valeur inchangée', () => {
    expect(deduireMarge(0.0001)).toBe(0);
    expect(deduireMarge(1)).toBeCloseTo(0.9999, 10);
    expect(deduireMarge(0.00005)).toBe(0.00005);
    expect(deduireMarge(0)).toBe(0);
  });

  it('Calculer_ALCPReste : alcool de la quantité non transférée, au degré de l\'apport', () => {
    expect(alcpReste(apport(1), [rep(1)])).toBe(0.3);
  });

  it('RemplirDetail : apport à obtenu hors transport positif sur sa ligne, répartitions sur la ligne du site destination', () => {
    const detail = remplirDetailAjustement(
      [apport(1, { IDAPPORTEURS: 20, ALCOOLOBTENUHorsTransport: 0.25 })],
      [apport(2, { ALCOOLOBTENUHorsTransport: 0.3 }), apport(3, { ALCOOLOBTENUHorsTransport: 0 })],
      { rDiffObtenu_SV8: 0.2, rALCObtenu_total: 0.4 },
      [transfert],
      [rep(2)],
    );
    expect(detail.map((d) => `${d.nIdsite}${d.sTypeMLV}`)).toEqual(['1M', '2M']);
    expect(detail[0]).toMatchObject({ rObtenuNonApure: 0.3, rALCPNonApure: 0.3, rObtenuApure: 0.25, rALCPApure: 0.5, rAffectable: 0 });
    expect(detail[1]).toMatchObject({ rObtenuNonApure: 0.15, rALCPNonApure: 0.2, rObtenuApure: 0, rDispo: 0 });
  });

  it('CalculerValeurs : rDispo = Arrondi(Division(écart SV8 de l\'apuré × obtenu apuré, obtenu total de l\'apuré), 4) − 0,0001', () => {
    const [ligne] = remplirDetailAjustement(
      [apport(1, { ALCOOLOBTENUHorsTransport: 0.25 })],
      [],
      { rDiffObtenu_SV8: 0.2, rALCObtenu_total: 0.4 },
      [],
      [],
    );
    expect(ligne.rDispo).toBeCloseTo(0.1249, 10);
    const [sansObtenu] = remplirDetailAjustement([apport(1, { ALCOOLOBTENUHorsTransport: 0.25 })], [], { rDiffObtenu_SV8: 0.2, rALCObtenu_total: 0 }, [], []);
    expect(sansObtenu.rDispo).toBe(0);
  });

  it('sans l\'un des deux apporteurs, le détail est vide', () => {
    const sources: SourcesApurementSv8 = {
      apports: [apport(1, { ALCOOLOBTENUHorsTransport: 0.3 })],
      transferts: [],
      sommesSv8: [],
      apporteurs: [{ IDAPPORTEURS: 10, RAISON_SOCIALE: 'Apporteur essai', CODE_APPORTEUR: 'AP10' }],
      sites: [{ IDSITES_DISTILLERIES: 1, LIBELLE: 'Site un' }],
    };
    const lecture = chargerAjustement(sources, { idSiteTravail: 0, alcoolObtenu: [], repartitions: [], pasCtrlDateApport: false }, 10, 0);
    expect(lecture.apporteurApure).toMatchObject({ IDAPPORTEURS: 10 });
    expect(lecture.apporteurNonApure).toBeUndefined();
    expect(lecture.detail).toEqual([]);
  });
});
