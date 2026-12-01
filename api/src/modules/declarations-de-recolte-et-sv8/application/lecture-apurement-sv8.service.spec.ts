import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { ApportSource, SourcesApurementSv8 } from '../domain/rules/calculs-apurement-sv8';
import { LECTURE_APUREMENT_VIDE } from '../domain/rules/lecture-apurement-sv8';
import { InMemoryAlcoolObtenuRepository } from '../infrastructure/persistence/alcool-obtenu.repository';
import { InMemoryApportTransfertRepartitionRepository } from '../infrastructure/persistence/apport-transfert-repartition.repository';
import { CampagneEnCoursEnMemoire } from '../infrastructure/persistence/campagne-en-cours.adapter';
import { DonneesApurementSv8EnMemoire } from '../infrastructure/persistence/donnees-apurement-sv8.adapter';
import { CLEF_PAS_CTRL_DATE_APPORT, CLEF_TYPE_APPORT, FAMILLE_APUREMENT, LectureApurementSv8Service } from './lecture-apurement-sv8.service';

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

const SOURCES: SourcesApurementSv8 = {
  apports: [apport(1), apport(2, { IDSITES_DISTILLERIES: 2, TypeMLV: 'V', VOLUME: 10, POIDSNET: 0, ALCP: 1, IDAPPORTEURS: 11 })],
  transferts: [],
  sommesSv8: [{ IDAPPORTEURS: 12, ALCLIV: 2 }],
  apporteurs: [
    { IDAPPORTEURS: 10, RAISON_SOCIALE: 'Zéphyr essai', CODE_APPORTEUR: 'Z10' },
    { IDAPPORTEURS: 11, RAISON_SOCIALE: 'Abeille essai', CODE_APPORTEUR: 'A11' },
    { IDAPPORTEURS: 12, RAISON_SOCIALE: 'Mésange essai', CODE_APPORTEUR: 'M12' },
  ],
  sites: [
    { IDSITES_DISTILLERIES: 2, LIBELLE: 'Site deux' },
    { IDSITES_DISTILLERIES: 1, LIBELLE: 'Site un' },
  ],
};

const PARAMETRES: ReadonlyArray<[string, string, string]> = [
  [FAMILLE_APUREMENT, CLEF_TYPE_APPORT, '7'],
  [FAMILLE_APUREMENT, CLEF_PAS_CTRL_DATE_APPORT, '0'],
];

async function preparer(options: { campagne?: number | null; parametres?: ParametresEnMemoire } = {}) {
  const donnees = new DonneesApurementSv8EnMemoire(SOURCES);
  const alcoolObtenu = new InMemoryAlcoolObtenuRepository();
  await alcoolObtenu.create({ CAMPAGNE: 2025, IDSITES_DISTILLERIES: 1, TypeMLV: 'M', HLAlcoolObtenu: 0.48, DegreObtenu: 4.8, DegreObtenuNonarrondi: 4.81, DoitEtreAffecte: true });
  await alcoolObtenu.create({ CAMPAGNE: 2024, IDSITES_DISTILLERIES: 1, TypeMLV: 'L', HLAlcoolObtenu: 9, DegreObtenu: 9, DegreObtenuNonarrondi: 9, DoitEtreAffecte: false });
  const service = new LectureApurementSv8Service(
    donnees,
    new CampagneEnCoursEnMemoire(options.campagne === null ? undefined : (options.campagne ?? 2025)),
    alcoolObtenu,
    new InMemoryApportTransfertRepartitionRepository(),
    options.parametres ?? new ParametresEnMemoire(PARAMETRES),
  );
  return { service, donnees };
}

describe('LectureApurementSv8Service (Initialiser_Ecran → Charger_Objet)', () => {
  it('sans campagne en cours, la lecture est vide et le port n\'est pas lu', async () => {
    const { service, donnees } = await preparer({ campagne: null });
    expect(await service.lire(0)).toEqual(LECTURE_APUREMENT_VIDE);
    expect(donnees.lectures).toEqual([]);
  });

  it('lit les données de la campagne en cours pour le type d\'apport du paramètre Apports[ApurementSV8] TypeApport', async () => {
    const { service, donnees } = await preparer();
    await service.lire(0);
    expect(donnees.lectures).toEqual([{ campagne: 2025, idTypeApport: 7 }]);
  });

  it('la liste renvoie les lignes site × M/L/V triées, avec l\'alcool obtenu de la campagne en cours (ALCOOL_OBTENU)', async () => {
    const { service } = await preparer();
    const lecture = await service.lire(0);
    expect(lecture.lignes.map((l) => `${l.IDSITES_DISTILLERIES}${l.TypeMLV}`)).toEqual(['1L', '1M', '1V', '2L', '2M', '2V']);
    expect(lecture.lignes.find((l) => l.IDSITES_DISTILLERIES === 1 && l.TypeMLV === 'M')).toMatchObject({ HLAlcoolObtenu: 0.48, KgTotal: 1000, ALCPTotal: 0.5 });
    expect(lecture.lignes.find((l) => l.IDSITES_DISTILLERIES === 1 && l.TypeMLV === 'L')).toMatchObject({ HLAlcoolObtenu: 0 });
  });

  it('les apporteurs (apports de la campagne ou SV8) sont triés par raison sociale, avec leur SV8', async () => {
    const { service } = await preparer();
    const lecture = await service.lire(0);
    expect(lecture.apporteurs.map((a) => a.IDAPPORTEURS)).toEqual([11, 12, 10]);
    expect(lecture.apporteurs.find((a) => a.IDAPPORTEURS === 12)).toMatchObject({ rSV8: 2, rDiffALCP_SV8: -2 });
  });

  it('un site choisi ne charge que ses lignes', async () => {
    const { service } = await preparer();
    const lecture = await service.lire(2);
    expect(lecture.lignes.map((l) => `${l.IDSITES_DISTILLERIES}${l.TypeMLV}`)).toEqual(['2L', '2M', '2V']);
  });

  it('Ajustement obtenu : les deux apporteurs et le détail par site × M/L/V, affectable à 0 (DonneAffectable à reprendre)', async () => {
    const { service } = await preparer();
    const lecture = await service.lireAjustement(11, 10);
    expect(lecture.apporteurApure).toMatchObject({ IDAPPORTEURS: 11, rAffectable: 0 });
    expect(lecture.apporteurNonApure).toMatchObject({ IDAPPORTEURS: 10 });
    expect(lecture.detail).toEqual([]);
  });

  it('Ajustement obtenu sans campagne en cours : aucun apporteur, détail vide', async () => {
    const { service } = await preparer({ campagne: null });
    expect(await service.lireAjustement(11, 10)).toEqual({ detail: [] });
  });

  it('[COM-R5] paramètre TypeApport non défini : le message d\'origine est rendu et la lecture continue avec le type 0', async () => {
    const { service, donnees } = await preparer({ parametres: new ParametresEnMemoire([[FAMILLE_APUREMENT, CLEF_PAS_CTRL_DATE_APPORT, '1']]) });
    const lecture = await service.lire(0);
    expect(lecture.messages).toEqual(["Le paramètre Apports[ApurementSV8] TypeApport n'est pas défini comme un paramètre valide"]);
    expect(donnees.lectures).toEqual([{ campagne: 2025, idTypeApport: 0 }]);
  });
});
