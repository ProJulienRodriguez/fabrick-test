import type { ApportTransfertRepartition } from '../apport-transfert-repartition';
import {
  type ApportSource,
  agregerApports,
  alcpDuTransfert,
  calculerAlcool,
  calculerApporteur,
  chargerApurement,
  controlerAlcoolObtenu,
  controlerTransfertsDuSens,
  degresAffectesSiteMlv,
  estUnLiquide,
  rechercherApportsAffectables,
  resteApport,
  selectionnerDonnees,
  type SourcesApurementSv8,
  type TransfertSource,
} from './calculs-apurement-sv8';

const apport = (id: number, modifs: Partial<ApportSource> = {}): ApportSource => ({
  IDAPPORTS: id,
  NUM_APPORT: `A-${id}`,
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

const transfert = (id: number, modifs: Partial<TransfertSource> = {}): TransfertSource => ({
  IDAPPORT_TRANSFERT: id,
  LIBELLE: `Transfert ${id}`,
  DATE_MVT: '2025-10-15T00:00:00.000Z',
  IDSITES_DISTILLERIES_ORIGINE: 1,
  IDSITES_DISTILLERIES_DESTINATION: 2,
  IDPRODUITS: 5,
  TypeMLV: 'M',
  POIDSNET: 600,
  VOLUME: 0,
  ALCP: 0.3,
  ...modifs,
});

const rep = (id: number, idTransfert: number, idApport: number, modifs: Partial<ApportTransfertRepartition> = {}): ApportTransfertRepartition => ({
  IDAPPORT_TRANSFERT_REPARTITION: id,
  IDAPPORT_TRANSFERT: idTransfert,
  IDAPPORTS: idApport,
  POIDSNET: 0,
  VOLUME: 0,
  ALCP: 0,
  ALCOOLOBTENU: 0,
  ...modifs,
});

const sources = (modifs: Partial<SourcesApurementSv8> = {}): SourcesApurementSv8 => ({
  apports: [],
  transferts: [],
  sommesSv8: [],
  apporteurs: [],
  sites: [
    { IDSITES_DISTILLERIES: 1, LIBELLE: 'Site un' },
    { IDSITES_DISTILLERIES: 2, LIBELLE: 'Site deux' },
    { IDSITES_DISTILLERIES: 3, LIBELLE: 'Site trois' },
  ],
  ...modifs,
});

describe('Calculs de la lecture de l\'apurement SV8 (Charger_Objet)', () => {
  it('Renvoyer_Produit_Est_un_Liquide : marcs et autres solides au poids, le reste (et un type vide) au volume', () => {
    expect([estUnLiquide('M'), estUnLiquide('S'), estUnLiquide('L'), estUnLiquide('V'), estUnLiquide('F'), estUnLiquide('')]).toEqual([
      false,
      false,
      true,
      true,
      true,
      true,
    ]);
  });

  it('Calculer_Alcool : volume × degré / 100 pour un liquide, poids × degré / 10 000 sinon, arrondi à 4 décimales', () => {
    expect(calculerAlcool('V', 10, 2.5, 0)).toBe(0.25);
    expect(calculerAlcool('M', 5.5, 0, 1234)).toBe(0.6787);
  });

  it('Charger_DonnesGlobales : apports répartis ou fictifs dans le global, apports de groupement à part', () => {
    const s = sources({ apports: [apport(1), apport(2, { ID_REPARTION: 9, FLAG_FICTIF: true }), apport(3, { ID_REPARTION: 9 })] });
    const selection = selectionnerDonnees(s, 0, []);
    expect(selection.apportsGlobal.map((a) => a.IDAPPORTS)).toEqual([1, 2]);
    expect(selection.apportsGroupement.map((a) => a.IDAPPORTS)).toEqual([3]);
  });

  it('Charger_DonnesGlobales : un site choisi garde ses transferts, les sites de ces transferts et les apports qui y sont liés', () => {
    const s = sources({
      apports: [apport(1, { IDSITES_DISTILLERIES: 1 }), apport(2, { IDSITES_DISTILLERIES: 3 }), apport(3, { IDSITES_DISTILLERIES: 3 })],
      transferts: [transfert(1, { IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2 }), transfert(2, { IDSITES_DISTILLERIES_ORIGINE: 3, IDSITES_DISTILLERIES_DESTINATION: 3 })],
    });
    const selection = selectionnerDonnees(s, 2, [rep(1, 1, 3), rep(2, 2, 2)]);
    expect(selection.transferts.map((t) => t.IDAPPORT_TRANSFERT)).toEqual([1]);
    expect(selection.apportsGlobal.map((a) => a.IDAPPORTS)).toEqual([1, 3]);
    expect(selection.repartitions.map((r) => r.IDAPPORT_TRANSFERT_REPARTITION)).toEqual([1]);
  });

  it('DonneQteReste : poids (ou volume si liquide) de l\'apport moins ses répartitions', () => {
    expect(resteApport(apport(1), [rep(1, 1, 1, { POIDSNET: 400 }), rep(2, 2, 2, { POIDSNET: 100 })])).toBe(600);
    expect(resteApport(apport(2, { TypeMLV: 'V', VOLUME: 10 }), [rep(1, 1, 2, { VOLUME: 2.5, POIDSNET: 999 })])).toBe(7.5);
  });

  it('DegresAffectesSiteMLV : faux dès qu\'un apport, ou un apport de groupement, du site et du type est sans degré', () => {
    expect(degresAffectesSiteMlv(1, 'M', { apportsGlobal: [apport(1)], apportsGroupement: [] })).toBe(true);
    expect(degresAffectesSiteMlv(1, 'M', { apportsGlobal: [apport(1, { DEGRE: 0 })], apportsGroupement: [] })).toBe(false);
    expect(degresAffectesSiteMlv(1, 'M', { apportsGlobal: [], apportsGroupement: [apport(2, { DEGRE: 0 })] })).toBe(false);
    expect(degresAffectesSiteMlv(1, 'L', { apportsGlobal: [apport(1, { DEGRE: 0 })], apportsGroupement: [] })).toBe(true);
  });

  it('Ctrl_transfertIn / Out : -1 sans transfert, 0 si tout est affecté, 1 affectable, 2 si degré obtenu nul ou degrés du site d\'origine non affectés', () => {
    const base = { apportsGlobal: [apport(1)], apportsGroupement: [], transferts: [], repartitions: [] as ApportTransfertRepartition[] };
    const t = transfert(1);
    expect(controlerTransfertsDuSens([], () => 5, base)).toBe(-1);
    expect(controlerTransfertsDuSens([t], () => 5, { ...base, repartitions: [rep(1, 1, 1, { POIDSNET: 600 })] })).toBe(0);
    expect(controlerTransfertsDuSens([t], () => 5, base)).toBe(1);
    expect(controlerTransfertsDuSens([t], () => 0, base)).toBe(2);
    expect(controlerTransfertsDuSens([t], () => 5, { ...base, apportsGlobal: [apport(1, { DEGRE: 0 })] })).toBe(2);
  });

  it('Ctrl_AlcoolObtenuOK : -1 sans apport ni transfert, 0 si reste et obtenu hors transport ne concordent pas ou si l\'obtenu doit être affecté, 1 sinon', () => {
    expect(controlerAlcoolObtenu([], 0, false, [])).toBe(-1);
    expect(controlerAlcoolObtenu([apport(1)], 0, false, [])).toBe(0);
    expect(controlerAlcoolObtenu([apport(1, { ALCOOLOBTENUHorsTransport: 0.4 })], 0, true, [])).toBe(0);
    expect(controlerAlcoolObtenu([apport(1, { ALCOOLOBTENUHorsTransport: 0.4 })], 0, false, [])).toBe(1);
    expect(controlerAlcoolObtenu([apport(1, { ALCOOLOBTENUHorsTransport: 0.4 })], 0, false, [rep(1, 1, 1, { POIDSNET: 1000 })])).toBe(0);
  });

  it('agrégats d\'une ligne (déduits des noms des colonnes) : sommes, analysés, sans degré, répartis, groupements', () => {
    const agregats = agregerApports(
      [apport(1), apport(2, { FLAGANALYSE: false, ALCP: 0.2 }), apport(3, { DEGRE: 0, ALCP: 0 }), apport(4, { DEGRE: 0, ID_REPARTION: 7, ALCP: 0 })],
      [apport(5, { DEGRE: 0 }), apport(6, { FLAGANALYSE: false })],
    );
    expect(agregats).toEqual({
      KgApport: 4000,
      VolApport: 0,
      AlcpApport: 0.7,
      AlcpApportAnalyse: 0.5,
      AlcpApportNonAnalyse: 0.2,
      NbApportSansDegre: 1,
      NbApportNonAnalyse: 1,
      GPSansDeg: 1,
      GPNonAnalyse: 1,
      RepSansDeg: 1,
    });
  });

  it('DonneALCP : alcool des apports liés recalculé au degré de l\'apport, sinon ALCP du transfert', () => {
    const t = transfert(1);
    expect(alcpDuTransfert(t, [], [])).toBe(0.3);
    expect(alcpDuTransfert(t, [rep(1, 1, 1, { POIDSNET: 600 })], [apport(1, { DEGRE: 5 })])).toBe(0.3);
    expect(alcpDuTransfert(t, [rep(1, 1, 1, { POIDSNET: 400 })], [apport(1, { DEGRE: 5 })])).toBe(0.2);
  });

  it('calculer_totaux : ALCP et obtenu par M/L/V, obtenu des répartitions compris, écarts au SV8', () => {
    const apporteur = calculerApporteur(
      { IDAPPORTEURS: 10, RAISON_SOCIALE: 'Apporteur essai', CODE_APPORTEUR: 'AP10' },
      1,
      [apport(1, { ALCP: 0.5, ALCOOLOBTENUHorsTransport: 0.3 }), apport(2, { TypeMLV: 'V', ALCP: 0.25, ALCOOLOBTENUHorsTransport: 0.1 })],
      [rep(1, 1, 1, { ALCOOLOBTENU: 0.2 })],
    );
    expect(apporteur).toMatchObject({ rALCP_M: 0.5, rALCP_V: 0.25, rALCP_L: 0, rALCP_total: 0.75, rALCObtenu_M: 0.5, rALCObtenu_V: 0.1, rSV8: 1 });
    expect(apporteur.rDiffALCP_SV8).toBeCloseTo(-0.25, 10);
    expect(apporteur.rDiffObtenu_SV8).toBeCloseTo(-0.4, 10);
  });

  it('RechercheApportsAffectables : même site et produit, date au plus tard celle du transfert (sauf PasCtrlDateApport ou apport réparti), classés selon le degré cible', () => {
    const apports = [
      apport(1, { DEGRE: 7 }),
      apport(2, { DEGRE: 4 }),
      apport(3, { DEGRE: 0 }),
      apport(4, { DATE: '2025-11-01' }),
      apport(5, { DATE: '2025-11-01', ID_REPARTION: 3 }),
      apport(6, { IDPRODUITS: 9 }),
      apport(7, { IDSITES_DISTILLERIES: 2 }),
    ];
    expect(rechercherApportsAffectables(transfert(1), apports, 5, false)).toEqual({ superieurs: [1], inferieurs: [2, 5], tous: [1, 2, 3, 5] });
    expect(rechercherApportsAffectables(transfert(1), apports, 5, true).tous).toEqual([1, 2, 3, 4, 5]);
    expect(rechercherApportsAffectables(transfert(1, { IDSITES_DISTILLERIES_ORIGINE: 3 }), apports, 5, false).tous).toEqual([]);
  });

  it('Charger_Objet : trois lignes M/L/V par site ayant un apport ou un transfert, totaux et contrôles calculés', () => {
    const s = sources({
      apports: [apport(1, { ALCOOLOBTENUHorsTransport: 0.2 })],
      transferts: [transfert(1)],
      apporteurs: [{ IDAPPORTEURS: 10, RAISON_SOCIALE: 'Apporteur essai', CODE_APPORTEUR: 'AP10' }],
      sommesSv8: [{ IDAPPORTEURS: 10, ALCLIV: 0.4 }],
    });
    const lecture = chargerApurement(s, {
      idSiteTravail: 0,
      alcoolObtenu: [{ IDALCOOL_OBTENU: 1, CAMPAGNE: 2025, IDSITES_DISTILLERIES: 2, TypeMLV: 'M', HLAlcoolObtenu: 0.3, DegreObtenu: 5, DegreObtenuNonarrondi: 5.02, DoitEtreAffecte: true }],
      repartitions: [rep(1, 1, 1, { POIDSNET: 600 })],
      pasCtrlDateApport: false,
    });
    expect(lecture.lignes.map((l) => `${l.IDSITES_DISTILLERIES}${l.TypeMLV}`)).toEqual(['1M', '1L', '1V', '2M', '2L', '2V']);
    const [m1, , , m2] = lecture.lignes;
    expect(m1).toMatchObject({ libelleSite: 'Site un', KgTotal: 400, ALCPTotal: 0.2, controleTransfertsOut: 0, controleAlcoolObtenu: 1 });
    expect(m2).toMatchObject({ KgTotal: 600, ALCPTotal: 0.3, HLAlcoolObtenu: 0.3, controleTransfertsIn: 0, controleAlcoolObtenu: 0 });
    expect(lecture.transferts[0]).toMatchObject({ degreCible: 5, degreCibleNonArrondi: 5.02, apportsLies: [{ IDAPPORTS: 1, POIDSNET: 600 }] });
    expect(lecture.apports[0]).toMatchObject({ IDAPPORTS: 1, reste: 400, apporteur: { IDAPPORTEURS: 10 } });
    expect(lecture.apporteurs).toHaveLength(1);
  });
});
