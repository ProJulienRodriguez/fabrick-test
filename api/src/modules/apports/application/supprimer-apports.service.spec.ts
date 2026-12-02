import { BusinessError } from '../../../core/errors/business-error';
import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { JournalEnMemoire, ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { FixedClock } from '../../../core/time/clock';
import {
  MESSAGE_APPORTS_EN_TRANSFERT,
  MESSAGE_ENREGISTREMENT_BLOQUE,
  questionDrm,
  questionFactures,
  questionFinale,
  questionOperation,
  questionRepartition,
} from '../domain/rules/suppression-apports';
import { InMemoryApportsRepository } from '../infrastructure/persistence/apports.repository';
import { LiensApportsEnMemoire } from '../infrastructure/persistence/liens-apports';
import { VerrouEnregistrementEnMemoire } from '../infrastructure/verrou-enregistrement';
import { ACTION_JOURNAL_SUPPRESSION, SupprimerApportsService, type DemandeSuppressionApports } from './supprimer-apports.service';

interface Options {
  depot?: string;
  facturees?: string[];
  enTransfert?: string[];
  depots?: InMemoryApportsRepository;
}

const horloge = new FixedClock(new Date(2025, 4, 2, 10, 0, 0));

async function monter(options: Options = {}) {
  const apports = options.depots ?? new InMemoryApportsRepository();
  const verrou = new VerrouEnMemoire();
  const journal = new JournalEnMemoire(horloge);
  const service = new SupprimerApportsService(
    apports,
    new LiensApportsEnMemoire(options.facturees ?? [], options.enTransfert ?? []),
    new ParametresEnMemoire([['Dossier[Options]', 'DRMDEPOTAAAAMM', options.depot ?? '202502']]),
    new AutorisationEnMemoire([['mdp-niveau-3', 3], ['mdp-niveau-4', 4]]),
    new VerrouEnregistrementEnMemoire(verrou),
    journal,
    horloge,
  );
  await apports.create({ IDAPPORTS: 100, NUM_APPORT: 'A0100', DATE: '2025-03-14', FLAGAPPORTANNULE: false });
  await apports.create({ IDAPPORTS: 101, NUM_APPORT: 'A0101', DATE: '2025-03-20', FLAGAPPORTANNULE: false });
  return { apports, service, verrou, journal };
}

const demande = (d: Partial<DemandeSuppressionApports> = {}): DemandeSuppressionApports => ({ ids: [100], admin: false, confirme: true, ...d });

describe('SupprimerApportsService (Liste des apports › Supprimer / Administrateur)', () => {
  it('[APP-R34] aucune ligne sélectionnée : refus avec le message d’origine', async () => {
    const { service } = await monter();
    await expect(service.supprimer(demande({ ids: [] }))).rejects.toMatchObject({ category: 'invalid', message: 'Aucune ligne sélectionnée dans la liste en cours' });
  });

  it('confirmation finale demandée avant d’annuler, rien n’est écrit', async () => {
    const { service, apports } = await monter();
    await expect(service.supprimer(demande({ confirme: false }))).rejects.toMatchObject({ code: 'confirmation_requise', message: questionFinale(false) });
    expect(await apports.findOne('100')).toMatchObject({ FLAGAPPORTANNULE: false });
  });

  it('annulation : l’apport est marqué annulé à la date du jour de l’horloge', async () => {
    const { service, apports } = await monter();
    await expect(service.supprimer(demande())).resolves.toEqual({ traites: 1, messages: [] });
    expect(await apports.findOne('100')).toMatchObject({ FLAGAPPORTANNULE: true, DATEANNULATION: '2025-05-02' });
  });

  it('administrateur : les apports sélectionnés sont supprimés', async () => {
    const { service, apports } = await monter();
    await service.supprimer(demande({ ids: [100, 101], admin: true }));
    expect(await apports.findAll()).toEqual([]);
  });

  it('[APP-R29] apport préfacturé : dialogue d’origine, puis mot de passe de niveau 3', async () => {
    const { service, apports } = await monter();
    await apports.update('100', { IDPREFACTURES_ENTETES: 7 });
    await expect(service.supprimer(demande({ admin: true }))).rejects.toMatchObject({ code: 'confirmation_requise', message: questionFactures(true, false) });
    await expect(service.supprimer(demande({ admin: true, confirmeFactures: true }))).rejects.toMatchObject({ code: 'autorisation_requise' });
  });

  it('[COM-R6] [APP-R29] mot de passe d’un niveau insuffisant : « Accès protégé niveau 3 refusé. »', async () => {
    const { service, apports } = await monter();
    await apports.update('100', { IDPREFACTURES_ENTETES: 7 });
    await expect(service.supprimer(demande({ admin: true, confirmeFactures: true, motDePasse: 'mdp-niveau-4' }))).rejects.toMatchObject({
      category: 'invalid',
      message: 'Accès protégé niveau 3 refusé.',
    });
    expect(await apports.findOne('100')).toBeDefined();
  });

  it('[APP-R29] apport facturé supprimé après confirmation et inscrit au journal (DEC-39)', async () => {
    const { service, apports, journal } = await monter({ facturees: ['7'] });
    await apports.update('100', { IDPREFACTURES_ENTETES: 7 });
    await expect(service.supprimer(demande({ admin: true }))).rejects.toMatchObject({ message: questionFactures(true, true) });
    await service.supprimer(demande({ admin: true, confirmeFactures: true, motDePasse: 'mdp-niveau-3' }));
    expect(await apports.findOne('100')).toBeUndefined();
    expect(journal.entrees).toEqual([expect.objectContaining({ action: ACTION_JOURNAL_SUPPRESSION, divers1: 'A0100', divers2: '100' })]);
  });

  it('[APP-R30] apport généré dans la régie : dialogue d’origine avant l’annulation', async () => {
    const { service, apports } = await monter();
    await apports.update('100', { IDOPERATIONS_LIGNES: 3 });
    await expect(service.supprimer(demande())).rejects.toMatchObject({ message: questionOperation(false) });
    await service.supprimer(demande({ confirmeOperation: true, motDePasse: 'mdp-niveau-3' }));
    expect(await apports.findOne('100')).toMatchObject({ FLAGAPPORTANNULE: true });
  });

  it('[APP-R31] apport réparti : dialogue de la répartition cave/groupement', async () => {
    const { service, apports } = await monter();
    await apports.update('100', { ID_REPARTION: 4 });
    await expect(service.supprimer(demande())).rejects.toMatchObject({ message: questionRepartition(false) });
  });

  it('[APP-R32] apport affecté aux transferts SV8 : suppression impossible, rien n’est écrit', async () => {
    const { service, apports } = await monter({ enTransfert: ['100'] });
    await expect(service.supprimer(demande({ admin: true }))).rejects.toMatchObject({ category: 'invalid', message: MESSAGE_APPORTS_EN_TRANSFERT });
    expect(await apports.findOne('100')).toBeDefined();
  });

  it('[APP-R33] DRM déposée pour le mois le plus ancien : dialogue, puis mot de passe', async () => {
    const { service, apports } = await monter({ depot: '202503' });
    await expect(service.supprimer(demande())).rejects.toMatchObject({ message: questionDrm(false, '202503') });
    await expect(service.supprimer(demande({ confirmeDrm: true }))).rejects.toMatchObject({ code: 'autorisation_requise' });
    await service.supprimer(demande({ confirmeDrm: true, motDePasse: 'mdp-niveau-3' }));
    expect(await apports.findOne('100')).toMatchObject({ FLAGAPPORTANNULE: true });
  });

  it('[APP-R35] Controle_Avant_Modifications ne bloque pas la suppression des apports', async () => {
    const { service } = await monter();
    await expect(service.supprimer(demande({ admin: true }))).resolves.toMatchObject({ traites: 1 });
  });

  it('[APP-R36] contrat bloqué par un autre poste : message d’origine, arrêt du traitement', async () => {
    const { service, apports, verrou } = await monter();
    await apports.update('101', { IDCONTRAT: 9 });
    await verrou.prendre('CONTRAT:9');
    await expect(service.supprimer(demande({ ids: [100, 101], admin: true }))).rejects.toMatchObject({
      category: 'conflict',
      message: "Le contrat associé à l'apport A0101 est bloqué par un autre poste. Le libérer pour supprimer cet apport.",
    });
    // Sans transaction à l'origine : la ligne traitée avant l'arrêt reste supprimée.
    expect(await apports.findOne('100')).toBeUndefined();
    expect(await apports.findOne('101')).toBeDefined();
  });

  it('[COM-R9] apport bloqué par un autre poste : ligne sautée avec le message d’origine', async () => {
    const { service, apports, verrou } = await monter();
    await verrou.prendre('APPORTS:100');
    await expect(service.supprimer(demande({ ids: [100, 101], admin: true }))).resolves.toEqual({ traites: 1, messages: [MESSAGE_ENREGISTREMENT_BLOQUE] });
    expect(await apports.findOne('100')).toBeDefined();
    expect(verrou.estTenu('APPORTS:101')).toBe(false);
  });

  it('[COM-R10] apport supprimé par un autre poste depuis la sélection : ligne sautée avec le message d’origine', async () => {
    const { service } = await monter();
    await expect(service.supprimer(demande({ ids: [999, 100] }))).resolves.toEqual({
      traites: 1,
      messages: ["L'enregistrement vient d'être supprimé par un autre poste."],
    });
  });

  it('échec d’écriture : « L’annulation de la ligne a échoué. » et le motif, arrêt de la boucle', async () => {
    class EnEchec extends InMemoryApportsRepository {
      async update(): Promise<undefined> {
        throw new BusinessError('invalid', 'Enregistrement refusé par la base.');
      }
    }
    const { service } = await monter({ depots: new EnEchec() });
    await expect(service.supprimer(demande({ ids: [100, 101] }))).resolves.toEqual({
      traites: 0,
      messages: ["L'annulation de la ligne a échoué.\nEnregistrement refusé par la base."],
    });
  });
});
