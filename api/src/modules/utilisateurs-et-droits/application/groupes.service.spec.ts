import { BusinessError } from '../../../core/errors/business-error';
import type { Groupe } from '../domain/groupe';
import {
  MESSAGE_ECHEC_MISE_A_JOUR_GROUPE,
  MESSAGE_GROUPE_UTILISE,
  MESSAGE_NOM_GROUPE_DEJA_UTILISE,
  MESSAGE_NOM_GROUPE_VIDE,
} from '../domain/rules/groupes';
import { InMemoryGroupeRepository } from '../infrastructure/persistence/groupe.repository';
import { InMemoryUtilisateurRepository } from '../infrastructure/persistence/utilisateur.repository';
import { GroupesService } from './groupes.service';

/** Dépôt dont la modification est refusée par la base (HModifie en échec). */
class GroupesModificationRefusee extends InMemoryGroupeRepository {
  async update(): Promise<Groupe | undefined> {
    throw new BusinessError('invalid', 'Donnée refusée par la base.');
  }
}

async function preparer(groupes = new InMemoryGroupeRepository()) {
  const utilisateurs = new InMemoryUtilisateurRepository();
  await groupes.create({ CodeGroupe: 'Comptables', DroitLecture: true, DroitEcriture: true, DroitSuppression: false });
  await groupes.create({ CodeGroupe: 'Accueil', DroitLecture: true, DroitEcriture: false, DroitSuppression: false });
  await utilisateurs.create({ Login: 'jdupont', Empreinte: '$doublure$x', Nom: 'Dupont', Prenom: 'Jean', CodeGroupe: 'Comptables', Superviseur: false });
  return { groupes, service: new GroupesService(groupes, utilisateurs) };
}

describe('GroupesService (FEN_GestionGroupes)', () => {
  it('la liste renvoie les groupes de la base, dans l’ordre du nom', async () => {
    const { service } = await preparer();
    expect((await service.lister()).map((g) => g.CodeGroupe)).toEqual(['Accueil', 'Comptables']);
  });

  it('Créer : une saisie valide est enregistrée avec ses privilèges', async () => {
    const { groupes, service } = await preparer();
    await service.creer({ CodeGroupe: 'Direction', DroitLecture: true, DroitEcriture: true, DroitSuppression: true });
    expect(await groupes.findOne('Direction')).toEqual({ CodeGroupe: 'Direction', DroitLecture: true, DroitEcriture: true, DroitSuppression: true });
  });

  it('Créer : VerifierEtatInterrupteurs, sans lecture les privilèges d’écriture et de suppression sont enregistrés à 0', async () => {
    const { groupes, service } = await preparer();
    await service.creer({ CodeGroupe: 'Stagiaires', DroitLecture: false, DroitEcriture: true, DroitSuppression: true });
    expect(await groupes.findOne('Stagiaires')).toMatchObject({ DroitEcriture: false, DroitSuppression: false });
  });

  it('[COM-R312] Créer : refuse un nom de groupe déjà utilisé, sans modifier le groupe existant', async () => {
    const { groupes, service } = await preparer();
    await expect(service.creer({ CodeGroupe: 'Accueil', DroitLecture: true, DroitEcriture: true, DroitSuppression: true })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_NOM_GROUPE_DEJA_UTILISE),
    );
    expect(await groupes.findOne('Accueil')).toMatchObject({ DroitEcriture: false });
  });

  it('Créer — nom vide : aucun enregistrement (hypothèse, DEC-11)', async () => {
    const { groupes, service } = await preparer();
    await expect(service.creer({ CodeGroupe: '', DroitLecture: true, DroitEcriture: false, DroitSuppression: false })).rejects.toThrow(
      MESSAGE_NOM_GROUPE_VIDE,
    );
    expect(await groupes.findAll()).toHaveLength(2);
  });

  it('Modifier : enregistre les trois privilèges du groupe choisi', async () => {
    const { groupes, service } = await preparer();
    await service.modifier({ CodeGroupe: 'Accueil', DroitLecture: true, DroitEcriture: true, DroitSuppression: true });
    expect(await groupes.findOne('Accueil')).toMatchObject({ DroitEcriture: true, DroitSuppression: true });
  });

  it('[COM-R311] Modifier : un refus de la base donne le message d’origine', async () => {
    const { service } = await preparer(new GroupesModificationRefusee());
    await expect(service.modifier({ CodeGroupe: 'Accueil', DroitLecture: true, DroitEcriture: true, DroitSuppression: true })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_ECHEC_MISE_A_JOUR_GROUPE),
    );
  });

  it('Modifier : un groupe inconnu est introuvable', async () => {
    const { service } = await preparer();
    await expect(service.modifier({ CodeGroupe: 'Inconnu', DroitLecture: true, DroitEcriture: false, DroitSuppression: false })).rejects.toMatchObject({
      category: 'not_found',
    });
  });

  it('[COM-R309] Supprimer : refuse un groupe auquel des utilisateurs sont associés, sans le supprimer', async () => {
    const { groupes, service } = await preparer();
    await expect(service.supprimer('Comptables')).rejects.toThrow(new BusinessError('invalid', MESSAGE_GROUPE_UTILISE));
    expect(await groupes.findOne('Comptables')).toBeDefined();
  });

  it('[COM-R309] Supprimer : supprime un groupe sans utilisateur', async () => {
    const { groupes, service } = await preparer();
    await service.supprimer('Accueil');
    expect(await groupes.findOne('Accueil')).toBeUndefined();
  });
});
