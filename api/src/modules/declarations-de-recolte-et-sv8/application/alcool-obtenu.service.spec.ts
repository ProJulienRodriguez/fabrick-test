import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { verifierFamilleEtClefLues } from '../../../core/socle/parametre-lit';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { LigneDetailMlvSite } from '../domain/rules/controles-apurement-sv8';
import { MESSAGE_ALCOOL_OBTENU_NON_MODIFIE, MESSAGE_REPARTITION_NON_MODIFIEE } from '../domain/rules/enregistrement-apurement-sv8';
import { InMemoryAlcoolObtenuRepository } from '../infrastructure/persistence/alcool-obtenu.repository';
import { CampagneEnCoursEnMemoire } from '../infrastructure/persistence/campagne-en-cours.adapter';
import {
  AlcoolObtenuService,
  CLEF_PRCT_MAX,
  CLEF_PRCT_MIN,
  type DemandeControleApurement,
  FAMILLE_APUREMENT_SV8,
  MESSAGE_AFFECTATION_NON_DISPONIBLE,
  MESSAGE_CAMPAGNE_INCONNUE,
} from './alcool-obtenu.service';

const BORNES: ReadonlyArray<[string, string, string]> = [
  [FAMILLE_APUREMENT_SV8, CLEF_PRCT_MIN, '90'],
  [FAMILLE_APUREMENT_SV8, CLEF_PRCT_MAX, '110'],
];

/** `campagne` à null : aucune campagne en cours (un undefined reprendrait la valeur par défaut). */
function service(parametres = new ParametresEnMemoire(BORNES), campagne: number | null = 2025) {
  const depot = new InMemoryAlcoolObtenuRepository();
  return {
    depot,
    parametres,
    service: new AlcoolObtenuService(depot, parametres, new TransactionEnMemoire(), new CampagneEnCoursEnMemoire(campagne ?? undefined)),
  };
}

const ligne: LigneDetailMlvSite = {
  IDSITES_DISTILLERIES: 1,
  libelleSite: 'Site essai',
  TypeMLV: 'M',
  KgTotal: 1000,
  HLTotal: 0,
  HLAlcoolObtenu: 12,
  ALCPTotal: 10,
  NbApportSansDegre: 0,
  GPSansDeg: 0,
  RepSansDeg: 0,
  NbApportNonAnalyse: 0,
  GPNonAnalyse: 0,
  controleTransfertsIn: -1,
  controleTransfertsOut: -1,
  controleAlcoolObtenu: 1,
};

const demande = (modifs: Partial<DemandeControleApurement> = {}): DemandeControleApurement => ({
  idSiteTravail: 0,
  alcoolObtenuModifie: false,
  degresModifies: false,
  transfertsModifies: false,
  lignes: [ligne],
  apporteurs: [],
  ...modifs,
});

const saisie = { IDSITES_DISTILLERIES: 1, TypeMLV: 'M', HLAlcoolObtenu: 9.5, DegreObtenu: 6.2, DegreObtenuNonarrondi: 6.21 };

describe('AlcoolObtenuService — apurement SV8', () => {
  it('la liste renvoie les lignes de la table ALCOOL_OBTENU', async () => {
    const { depot, service: s } = service();
    await depot.create({ CAMPAGNE: 2025, IDSITES_DISTILLERIES: 1, TypeMLV: 'M', HLAlcoolObtenu: 3 });
    expect(await s.list()).toEqual([expect.objectContaining({ IDALCOOL_OBTENU: 1, HLAlcoolObtenu: 3 })]);
  });

  it('[DEC-R9] les bornes de la zone cible sont lues dans les paramètres Apports[ApurementSV8]', async () => {
    const { parametres, service: s } = service();
    const elements = await s.controlerApurementSv8(demande());
    expect(elements.map((e) => e.message)).toContain('Site essai (M) en dehors de la zone cible');
    expect(parametres.lectures.map((l) => l.clef)).toEqual([CLEF_PRCT_MIN, CLEF_PRCT_MAX]);
  });

  it('[DEC-R9] les bornes saisies à l’écran remplacent les paramètres', async () => {
    const { parametres, service: s } = service();
    const elements = await s.controlerApurementSv8(demande({ prctMin: 90, prctMax: 120 }));
    expect(elements.map((e) => e.message)).not.toContain('Site essai (M) en dehors de la zone cible');
    expect(parametres.lectures).toEqual([]);
  });

  it('[DEC-R6] le service applique les feux de l’alcool obtenu', async () => {
    const { service: s } = service();
    const elements = await s.controlerApurementSv8(demande({ prctMin: 90, prctMax: 110, lignes: [{ ...ligne, KgTotal: 0 }] }));
    expect(elements[0]).toMatchObject({ feu: 'AlcoolObtenu', niveau: 2, message: 'Site essai (M) alcool obtenu saisi sans apports' });
  });

  it('[COM-R5] [COM-R7] paramètre non défini : refus avec le message d’origine', async () => {
    const { service: s } = service(new ParametresEnMemoire());
    await expect(s.controlerApurementSv8(demande())).rejects.toThrow(
      new BusinessError('invalid', "Le paramètre Apports[ApurementSV8] CtrlPrctMinALCP n'est pas défini comme un paramètre valide"),
    );
  });

  it('[COM-R3] [COM-R4] contrôle des longueurs appelé avant la lecture : famille et clé du lot valides', () => {
    expect(() => verifierFamilleEtClefLues(FAMILLE_APUREMENT_SV8, CLEF_PRCT_MIN)).not.toThrow();
    expect(() => verifierFamilleEtClefLues('', CLEF_PRCT_MIN)).toThrow('La famille doit être compris entre 0 et 50 caractéres');
    expect(() => verifierFamilleEtClefLues(FAMILLE_APUREMENT_SV8, '')).toThrow('La clé doit être compris entre 0 et 50 caractéres');
  });

  it('Enreg_AlcoolObtenu : une saisie valide est enregistrée pour la campagne en cours (création puis modification)', async () => {
    const { depot, service: s } = service();
    await s.enregistrerAlcoolObtenu({ lignes: [{ ...saisie, modifie: true }] });
    expect(await depot.findAll()).toEqual([
      expect.objectContaining({ CAMPAGNE: 2025, IDSITES_DISTILLERIES: 1, TypeMLV: 'M', HLAlcoolObtenu: 9.5, DoitEtreAffecte: true }),
    ]);
    await s.enregistrerAlcoolObtenu({ lignes: [{ ...saisie, HLAlcoolObtenu: 10, modifie: true }] });
    expect(await depot.findAll()).toEqual([expect.objectContaining({ IDALCOOL_OBTENU: 1, HLAlcoolObtenu: 10 })]);
  });

  it('Enreg_AlcoolObtenu : aucune ligne modifiée, refus avec le message d’origine et rien d’enregistré', async () => {
    const { depot, service: s } = service();
    await expect(s.enregistrerAlcoolObtenu({ lignes: [{ ...saisie, modifie: false }] })).rejects.toThrow(MESSAGE_ALCOOL_OBTENU_NON_MODIFIE);
    expect(await depot.findAll()).toEqual([]);
  });

  it('Enreg_AlcoolObtenu : campagne en cours inconnue, refus 501 et rien d’enregistré', async () => {
    const { depot, service: s } = service(undefined, null);
    await expect(s.enregistrerAlcoolObtenu({ lignes: [{ ...saisie, modifie: true }] })).rejects.toThrow(
      new BusinessError('not_implemented', MESSAGE_CAMPAGNE_INCONNUE),
    );
    expect(await depot.findAll()).toEqual([]);
  });

  it('[DEC-R44] aucune répartition effectuée : refus avec le message d’origine', async () => {
    const { service: s } = service();
    await expect(s.enregistrerAffectationObtenu({ lignes: [{ IDSITES_DISTILLERIES: 1, TypeMLV: 'M', repartitionEffectuee: false }] })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_REPARTITION_NON_MODIFIEE),
    );
  });

  it('[DEC-R44] répartition effectuée : contrôle passé, enregistrement non disponible (501)', async () => {
    const { service: s } = service();
    await expect(s.enregistrerAffectationObtenu({ lignes: [{ IDSITES_DISTILLERIES: 1, TypeMLV: 'M', repartitionEffectuee: true }] })).rejects.toThrow(
      new BusinessError('not_implemented', MESSAGE_AFFECTATION_NON_DISPONIBLE),
    );
  });
});
