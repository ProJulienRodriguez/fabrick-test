import { BusinessError } from '../../../core/errors/business-error';
import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { JournalEnMemoire, ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { FixedClock } from '../../../core/time/clock';
import { CODE_AUTORISATION_REQUISE } from '../domain/rules/autorisation-niveau';
import { MESSAGE_DATE_CLOTURE_PARTS } from '../domain/rules/fin-de-campagne';
import { AutorisationEnMemoire } from '../infrastructure/autorisation-par-niveaux';
import { ClotureCampagneNonLivree, MESSAGE_CLOTURE_NON_LIVREE } from '../infrastructure/cloture-campagne-provisoire';
import { DefinitionsParametresEnMemoire } from '../infrastructure/definitions-parametres';
import { InMemorySocieteRepository } from '../infrastructure/persistence/societe.repository';
import { FinDeCampagneService, type DemandeFinDeCampagne } from './fin-de-campagne.service';
import type { ClotureCampagnePort, DemandeClotureCampagne } from './ports/cloture-campagne.port';
import { REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION, type ReglagesFinDeCampagne } from './reglages-fin-de-campagne';

/** Paire FICTIVE, valeur de test seulement (décision « Quelles famille et clé… ») : la paire réelle est inconnue. */
const CLE_TEST = { famille: 'PREFERENCES', clef: 'DATE_CLOTURE_PARTS' };
const DUREE = REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION.dureeEngagementCle;
const REGLAGES_TEST: ReglagesFinDeCampagne = { ...REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION, dateCloturePartsCle: CLE_TEST };

class ClotureEspion implements ClotureCampagnePort {
  readonly demandes: DemandeClotureCampagne[] = [];
  async cloturer(demande: DemandeClotureCampagne): Promise<void> {
    this.demandes.push(demande);
  }
}

interface Options {
  reglages?: ReglagesFinDeCampagne;
  dateCloture?: string;
  duree?: string;
  definitions?: Array<[string, string]>;
}

async function preparer(options: Options = {}) {
  const societes = new InMemorySocieteRepository();
  await societes.create({ IdSocieteSoc: 100, Nom: 'Distillerie de démonstration', CampagneEnCours: 2025 });
  const valeurs: Array<[string, string, string]> = [
    [CLE_TEST.famille, CLE_TEST.clef, options.dateCloture ?? '20250831'],
    [DUREE.famille, DUREE.clef, options.duree ?? '5'],
  ];
  const definitions = new DefinitionsParametresEnMemoire(options.definitions ?? [[CLE_TEST.famille, CLE_TEST.clef], [DUREE.famille, DUREE.clef]]);
  const cloture = new ClotureEspion();
  const service = new FinDeCampagneService(
    societes,
    new ParametresEnMemoire(valeurs),
    definitions,
    new AutorisationEnMemoire([['mdp-niveau-3', 3], ['mdp-niveau-4', 4]]),
    cloture,
    new FixedClock(new Date(2025, 8, 1)),
    options.reglages ?? REGLAGES_TEST,
  );
  return { service, cloture };
}

const COMPLETE: DemandeFinDeCampagne = {
  IdSocieteSoc: '100',
  confirme: true,
  confirmeIrreversible: true,
  motDePasse: 'mdp-niveau-3',
  confirmeRecalculEngagement: true,
  utilisateur: 'utilisateur.a',
};

describe('FinDeCampagneService (écran principal › Fin de campagne)', () => {
  it('[COM-R183] en exploitation (paire non définie), refuse avec le message d’origine sans rien appeler', async () => {
    const { service, cloture } = await preparer({ reglages: REGLAGES_FIN_DE_CAMPAGNE_EXPLOITATION });
    await expect(service.executer(COMPLETE)).rejects.toThrow(new BusinessError('invalid', MESSAGE_DATE_CLOTURE_PARTS));
    expect(cloture.demandes).toHaveLength(0);
  });

  it('[COM-R183] refuse une date de clôture des parts vide avec le message d’origine', async () => {
    const { service, cloture } = await preparer({ dateCloture: '' });
    await expect(service.executer(COMPLETE)).rejects.toThrow(MESSAGE_DATE_CLOTURE_PARTS);
    expect(cloture.demandes).toHaveLength(0);
  });

  it('[COM-R5] refuse si le paramètre de la date de clôture n’est pas défini', async () => {
    const { service } = await preparer({ definitions: [[DUREE.famille, DUREE.clef]] });
    await expect(service.executer(COMPLETE)).rejects.toThrow(
      "Le paramètre PREFERENCES DATE_CLOTURE_PARTS n'est pas défini comme un paramètre valide",
    );
  });

  it('[COM-R3] refuse une famille de paramètre de plus de 50 caractères', async () => {
    const { service } = await preparer({ reglages: { ...REGLAGES_TEST, dateCloturePartsCle: { famille: 'F'.repeat(51), clef: 'C' } } });
    await expect(service.executer(COMPLETE)).rejects.toThrow('La famille doit être compris entre 0 et 50 caractéres');
  });

  it('[COM-R4] refuse une clé de paramètre vide', async () => {
    const { service } = await preparer({ reglages: { ...REGLAGES_TEST, dateCloturePartsCle: { famille: 'PREFERENCES', clef: '' } } });
    await expect(service.executer(COMPLETE)).rejects.toThrow('La clé doit être compris entre 0 et 50 caractéres');
  });

  it('[COM-R184] demande la première confirmation d’origine', async () => {
    const { service, cloture } = await preparer();
    await expect(service.executer({ IdSocieteSoc: '100' })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Vous allez effectuer la fin de campagne.\nConfirmez-vous votre choix ?',
    });
    expect(cloture.demandes).toHaveLength(0);
  });

  it('[COM-R185] demande la deuxième confirmation (irréversible) d’origine', async () => {
    const { service } = await preparer();
    await expect(service.executer({ IdSocieteSoc: '100', confirme: true })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: 'ATTENTION : 2ème confirmation, ce choix est irréversible.\nVous allez effectuer la fin de campagne.\nConfirmez-vous votre choix ?',
    });
  });

  it('[COM-R186] demande le mot de passe de niveau 3 avec la question d’origine', async () => {
    const { service } = await preparer();
    await expect(service.executer({ ...COMPLETE, motDePasse: undefined })).rejects.toMatchObject({
      code: CODE_AUTORISATION_REQUISE,
      message: 'Mot de passe :\nSaisissez le mot de passe pour confirmer la fin de la campagne : 2025',
    });
  });

  it('[COM-R6] refuse un mot de passe de niveau insuffisant avec le message d’origine', async () => {
    const { service, cloture } = await preparer();
    await expect(service.executer({ ...COMPLETE, motDePasse: 'mdp-niveau-4' })).rejects.toThrow(
      new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'),
    );
    await expect(service.executer({ ...COMPLETE, motDePasse: 'inconnu' })).rejects.toThrow('Accès protégé niveau 3 refusé.');
    expect(cloture.demandes).toHaveLength(0);
  });

  it('[COM-R187] demande la confirmation du recalcul de la date de fin d’engagement', async () => {
    const { service } = await preparer();
    await expect(service.executer({ ...COMPLETE, confirmeRecalculEngagement: false })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message:
        "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?\nDurée d'engagement : 5 an(s)\nEngagement sera validé au 01/09/2025",
    });
  });

  it('[COM-R187] sans durée d’engagement, clôture sans recalcul ni question', async () => {
    const { service, cloture } = await preparer({ duree: '0' });
    await service.executer({ ...COMPLETE, confirmeRecalculEngagement: false });
    expect(cloture.demandes[0]).toMatchObject({ recalculEngagement: false });
  });

  it('contrôles passés : appelle la clôture de la campagne en cours de la société', async () => {
    const { service, cloture } = await preparer();
    await service.executer(COMPLETE);
    expect(cloture.demandes).toEqual([
      { idSociete: 100, campagne: 2025, dateCloturePartsValeur: '20250831', recalculEngagement: true, utilisateur: 'utilisateur.a' },
    ]);
  });

  it('signale une société introuvable', async () => {
    const { service } = await preparer();
    await expect(service.executer({ ...COMPLETE, IdSocieteSoc: '999' })).rejects.toMatchObject({ category: 'not_found' });
  });
});

describe('Clôture provisoire (en attendant L16)', () => {
  it('refuse explicitement, sans 501, et inscrit le refus au journal de bord', async () => {
    const horloge = new FixedClock(new Date(2025, 8, 1));
    const journal = new JournalEnMemoire(horloge);
    const cloture = new ClotureCampagneNonLivree(journal);
    await expect(
      cloture.cloturer({ idSociete: 100, campagne: 2025, dateCloturePartsValeur: '20250831', recalculEngagement: true }),
    ).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_CLOTURE_NON_LIVREE });
    expect(journal.entrees).toHaveLength(1);
    expect(journal.entrees[0]).toMatchObject({ action: 'Fin de campagne refusée', divers1: 'Campagne 2025' });
  });
});
