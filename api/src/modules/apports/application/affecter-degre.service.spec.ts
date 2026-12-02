import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { MESSAGE_NOUVELLE_REPARTITION } from '../domain/rules/affectation-degre';
import { InMemoryApportsRepository } from '../infrastructure/persistence/apports.repository';
import { VerrouEnregistrementEnMemoire } from '../infrastructure/verrou-enregistrement';
import { AffecterDegreService } from './affecter-degre.service';

async function monter() {
  const apports = new InMemoryApportsRepository();
  const verrou = new VerrouEnMemoire();
  await apports.create({ IDAPPORTS: 100, DEGRE: 10, ALCP: 5 });
  await apports.create({ IDAPPORTS: 101, DEGRE: 11, ID_REPARTION: 4, FLAG_FICTIF: false });
  const service = new AffecterDegreService(
    apports,
    new AutorisationEnMemoire([['mdp-niveau-3', 3], ['mdp-niveau-4', 4]]),
    new VerrouEnregistrementEnMemoire(verrou),
  );
  return { apports, verrou, service };
}

describe('AffecterDegreService (Modification des degrés › Appliquer)', () => {
  it('[APP-R50] aucune ligne sélectionnée : refus avec le message d’origine', async () => {
    const { service } = await monter();
    await expect(service.affecter({ ids: [], degre: 12, motDePasse: 'mdp-niveau-3' })).rejects.toMatchObject({ category: 'invalid', message: 'Aucune ligne sélectionnée' });
  });

  it('[COM-R6] sans mot de passe : la question d’origine revient à l’interface', async () => {
    const { service } = await monter();
    await expect(service.affecter({ ids: [100], degre: 12 })).rejects.toMatchObject({
      code: 'autorisation_requise',
      message: 'Mot de passe :\nAffecter le degré saisi aux lignes sélectionnées?',
    });
  });

  it('[COM-R6] niveau insuffisant : « Accès protégé niveau 3 refusé. », degré inchangé', async () => {
    const { service, apports } = await monter();
    await expect(service.affecter({ ids: [100], degre: 12, motDePasse: 'mdp-niveau-4' })).rejects.toMatchObject({ message: 'Accès protégé niveau 3 refusé.' });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10 });
  });

  it('[APP-R50] lignes sélectionnées : le degré saisi est enregistré, l’ALCP n’est pas modifié', async () => {
    const { service, apports } = await monter();
    await expect(service.affecter({ ids: [100], degre: 12, motDePasse: 'mdp-niveau-3' })).resolves.toEqual({ traites: 1, messages: [] });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 12, ALCP: 5 });
  });

  it('apport réparti modifié : message d’une nouvelle répartition à faire', async () => {
    const { service } = await monter();
    await expect(service.affecter({ ids: [100, 101], degre: 12, motDePasse: 'mdp-niveau-3' })).resolves.toEqual({ traites: 2, messages: [MESSAGE_NOUVELLE_REPARTITION] });
  });

  it('[COM-R12] apport introuvable : sauté sans message', async () => {
    const { service } = await monter();
    await expect(service.affecter({ ids: [999, 100], degre: 12, motDePasse: 'mdp-niveau-3' })).resolves.toEqual({ traites: 1, messages: [] });
  });

  it('[COM-R12] apport bloqué par un autre poste : conflit avec le message de ZRechercheAvecBlocage', async () => {
    const { service, apports, verrou } = await monter();
    await apports.update('100', { NUM_APPORT: 'A0100', DATE: '2025-03-14' });
    await verrou.prendre('APPORTS:100');
    await expect(service.affecter({ ids: [100], degre: 12, motDePasse: 'mdp-niveau-3' })).rejects.toMatchObject({
      category: 'conflict',
      message: "L'apport n° A0100 du 14/03/2025 est en cours de modification sur un autre poste",
    });
    expect(await apports.findOne('100')).toMatchObject({ DEGRE: 10 });
  });
});
