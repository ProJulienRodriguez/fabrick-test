import { CampagneEnCoursEnMemoire } from '../infrastructure/persistence/campagne-en-cours.adapter';
import { DonneesApurementSv8EnMemoire } from '../infrastructure/persistence/donnees-apurement-sv8.adapter';
import type { LigneDetailMlvSite } from '../domain/rules/controles-apurement-sv8';
import { LECTURE_APUREMENT_VIDE } from '../domain/rules/lecture-apurement-sv8';
import { LectureApurementSv8Service } from './lecture-apurement-sv8.service';

const ligne = (site: number, type: string): LigneDetailMlvSite => ({
  IDSITES_DISTILLERIES: site,
  libelleSite: `Site ${site}`,
  TypeMLV: type,
  KgTotal: 0,
  HLTotal: 0,
  HLAlcoolObtenu: 0,
  ALCPTotal: 0,
  NbApportSansDegre: 0,
  GPSansDeg: 0,
  RepSansDeg: 0,
  NbApportNonAnalyse: 0,
  GPNonAnalyse: 0,
  controleTransfertsIn: -1,
  controleTransfertsOut: -1,
  controleAlcoolObtenu: -1,
});

const apporteur = (id: number, raison: string) => ({
  IDAPPORTEURS: id,
  RAISON_SOCIALE: raison,
  CODE_APPORTEUR: `A${id}`,
  rSV8: 0,
  rDiffALCP_SV8: 0,
  rDiffObtenu_SV8: 0,
  rAffectable: 0,
  apports: [],
});

describe('LectureApurementSv8Service (Charger_Objet)', () => {
  it('sans apport ni transfert pour la campagne, la lecture est vide', async () => {
    const service = new LectureApurementSv8Service(new DonneesApurementSv8EnMemoire(), new CampagneEnCoursEnMemoire(2025));
    expect(await service.lire(0)).toEqual(LECTURE_APUREMENT_VIDE);
  });

  it('lignes triées par site puis M/L/V, apporteurs par raison sociale, transferts par type, destination, origine', async () => {
    const donnees = new DonneesApurementSv8EnMemoire({
      lignes: [ligne(2, 'M'), ligne(1, 'V'), ligne(1, 'L')],
      apporteurs: [apporteur(1, 'Zéphyr'), apporteur(2, 'Abeille')],
      transferts: [
        { IDAPPORT_TRANSFERT: 1, IDSITES_DISTILLERIES_ORIGINE: 2, IDSITES_DISTILLERIES_DESTINATION: 1, TypeMLV: 'V', apportsLies: [] },
        { IDAPPORT_TRANSFERT: 2, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2, TypeMLV: 'M', apportsLies: [] },
        { IDAPPORT_TRANSFERT: 3, IDSITES_DISTILLERIES_ORIGINE: 3, IDSITES_DISTILLERIES_DESTINATION: 1, TypeMLV: 'V', apportsLies: [] },
      ],
      apports: [],
    });
    const lecture = await new LectureApurementSv8Service(donnees, new CampagneEnCoursEnMemoire(2025)).lire(0);
    expect(lecture.lignes.map((l) => `${l.IDSITES_DISTILLERIES}${l.TypeMLV}`)).toEqual(['1L', '1V', '2M']);
    expect(lecture.apporteurs.map((a) => a.IDAPPORTEURS)).toEqual([2, 1]);
    expect(lecture.transferts.map((t) => t.IDAPPORT_TRANSFERT)).toEqual([2, 1, 3]);
  });
});
