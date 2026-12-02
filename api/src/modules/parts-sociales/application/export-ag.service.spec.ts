import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { ApporteurExport, ContactApporteur } from '../domain/rules/export-ag';
import { ContextePartsEnMemoire } from '../infrastructure/persistence/contexte-parts.adapter';
import { LecturesExportAgEnMemoire } from '../infrastructure/persistence/lectures-export-ag.adapter';
import { InMemoryPartsHistoriqueMvtRepository } from '../infrastructure/persistence/parts-historique-mvt.repository';
import {
  CLEF_DATE_CLOTURE_PART,
  CLEF_TYPE_APPORT,
  ExportAgService,
  FAMILLE_APUREMENT_SV8,
  FAMILLE_DOSSIER_PREFERENCES,
} from './export-ag.service';

const apporteur = (id: number, code: string, raison: string, estInactif = false): ApporteurExport => ({
  idApporteur: id,
  estInactif,
  codeApporteur: code,
  raisonSociale: raison,
  numMandat: '',
  nom: 'Essai',
  prenom: `Apporteur ${id}`,
  adresse1: 'Adresse masquée',
  adresse2: '',
  codePostal: '99999',
  ville: "Commune d'essai",
  adresseEmail: '',
});

const contact = (idApporteur: number, idContact: number, invitationAg: boolean): ContactApporteur => ({
  idApporteur,
  idContact,
  invitationAg,
  nom: 'Fictif',
  prenom: `Contact ${idContact}`,
  libelleFonction: '',
  telephonePortable: '06 •• •• •• ••',
  adresse1: '',
  adresse2: '',
  codePostal: '',
  ville: '',
  adresseEmail: '',
});

const PARAMETRES_DEFINIS: ReadonlyArray<[string, string, string]> = [
  [FAMILLE_DOSSIER_PREFERENCES, CLEF_DATE_CLOTURE_PART, '20240831'],
  [FAMILLE_APUREMENT_SV8, CLEF_TYPE_APPORT, '3300'],
];

async function preparer(parametres = new ParametresEnMemoire(PARAMETRES_DEFINIS)) {
  const mouvements = new InMemoryPartsHistoriqueMvtRepository();
  // ESS-100 : 10 parts en 2024, 2 cédées en 2025 ; ESS-101 : 3 parts en 2025 ; ESS-102 (inactif) : 1 part en 2024.
  await mouvements.create({ IDPARTS_HISTORIQUE: 100, CAMPAGNE: 2024, IDAPPORTEURS: 100, DEBIT: 10, CREDIT: 0 });
  await mouvements.create({ IDPARTS_HISTORIQUE: 101, CAMPAGNE: 2025, IDAPPORTEURS: 100, DEBIT: 0, CREDIT: 2 });
  await mouvements.create({ IDPARTS_HISTORIQUE: 102, CAMPAGNE: 2025, IDAPPORTEURS: 101, DEBIT: 3, CREDIT: 0 });
  await mouvements.create({ IDPARTS_HISTORIQUE: 103, CAMPAGNE: 2024, IDAPPORTEURS: 102, DEBIT: 1, CREDIT: 0 });
  const lectures = new LecturesExportAgEnMemoire(mouvements, {
    apporteurs: [apporteur(100, 'ESS-100', 'EARL Essai Alpha'), apporteur(101, 'ESS-101', 'SCEA Essai Beta'), apporteur(102, 'ESS-102', 'GAEC Essai Inactif', true), apporteur(104, 'ESS-104', 'Abbaye Essai')],
    apports: [
      { idApporteur: 100, campagne: 2025, typeApport: 3300, poidsNet: 4200, volumeLies: 1.5, volumeVins: 12 },
      { idApporteur: 101, campagne: 2025, typeApport: 9999, poidsNet: 999, volumeLies: 9, volumeVins: 9 },
    ],
    contacts: [contact(100, 1, true), contact(100, 2, false), contact(100, 3, true)],
  });
  const service = new ExportAgService(lectures, new ContextePartsEnMemoire({ campagne: 2025 }), parametres);
  return { service, lectures };
}

describe('ExportAgService (Fen_Parts_Export_AG : ouverture et « Visualiser »)', () => {
  it('la liste renvoie, triés par raison sociale, les apporteurs au solde de parts non nul de la campagne en cours', async () => {
    const { service } = await preparer();
    const lecture = await service.lire();
    expect(lecture.campagne).toBe(2025);
    expect(lecture.messages).toEqual([]);
    expect(lecture.lignes.map((l) => [l.sCodeApporteur, l.nNbreParts, l.bInActif])).toEqual([
      ['ESS-100', 8, false],
      ['ESS-102', 1, true],
      ['ESS-101', 3, false],
    ]);
  });

  it('Déclarations globales l. 75-77 : la date de clôture proposée suit la campagne en cours', async () => {
    const { service } = await preparer();
    expect((await service.lire()).dateCloture).toBe('20250831');
    expect((await service.lire(2024)).dateCloture).toBe('20250831');
  });

  it('Déclarations globales l. 75 : la campagne renvoyée à l’ouverture est la campagne en cours (Get_Campagne), pas une valeur fixe', async () => {
    const mouvements = new InMemoryPartsHistoriqueMvtRepository();
    const lectures = new LecturesExportAgEnMemoire(mouvements);
    const service = new ExportAgService(lectures, new ContextePartsEnMemoire({ campagne: 2026 }), new ParametresEnMemoire(PARAMETRES_DEFINIS));
    const lecture = await service.lire();
    expect(lecture.campagne).toBe(2026);
    expect(lecture.dateCloture).toBe('20260831');
    expect(lectures.sommesDemandees).toEqual([{ campagne: 2026, typeApport: 3300 }]);
  });

  it('Déclarations globales l. 76-77 : la date de clôture proposée est une date AAAAMMJJ valide (paramètre du jeu d’essai 20250831)', async () => {
    const { service } = await preparer(
      new ParametresEnMemoire([
        [FAMILLE_DOSSIER_PREFERENCES, CLEF_DATE_CLOTURE_PART, '20250831'],
        [FAMILLE_APUREMENT_SV8, CLEF_TYPE_APPORT, '3300'],
      ]),
    );
    const { dateCloture, messages } = await service.lire();
    expect(messages).toEqual([]);
    expect(dateCloture).toMatch(/^\d{4}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])$/);
    expect(dateCloture).toBe('20250831');
  });

  it('RAD_AFFICHE l. 362-392 : sommes des apports de la campagne pour le type d’apport du paramètre, contacts « invitation AG »', async () => {
    const { service, lectures } = await preparer();
    const [alpha, , beta] = (await service.lire()).lignes;
    expect(lectures.sommesDemandees).toEqual([{ campagne: 2025, typeApport: 3300 }]);
    expect(alpha).toMatchObject({ nPoidMarc: 4200, mVolumelies: 1.5, mVolumevins: 12, sPRENOMContact1: 'Contact 1', sPRENOMcontact2: 'Contact 3', sPRENOMcontact3: '' });
    expect(beta).toMatchObject({ nPoidMarc: 0, mVolumelies: 0, mVolumevins: 0 });
  });

  it('une campagne demandée remplace la campagne en cours pour le solde et les apports', async () => {
    const { service } = await preparer();
    const lecture = await service.lire(2024);
    expect(lecture.campagne).toBe(2024);
    expect(lecture.lignes.map((l) => [l.sCodeApporteur, l.nNbreParts])).toEqual([
      ['ESS-100', 10],
      ['ESS-102', 1],
    ]);
  });

  it('[COM-R5] un paramètre non défini affiche le message d’origine, la lecture continue avec une valeur vide', async () => {
    const { service, lectures } = await preparer(new ParametresEnMemoire());
    const lecture = await service.lire();
    expect(lecture.messages).toEqual([
      "Le paramètre Dossier[Préférences] DateCloturePart n'est pas défini comme un paramètre valide",
      "Le paramètre Apports[ApurementSV8] TypeApport n'est pas défini comme un paramètre valide",
    ]);
    expect(lecture.dateCloture).toBe('2025');
    expect(lectures.sommesDemandees).toEqual([{ campagne: 2025, typeApport: 0 }]);
    expect(lecture.lignes).toHaveLength(3);
  });
});
