import { amorcerGroupesRecette } from './amorcage-groupes-recette';
import { InMemoryGroupeRepository } from './persistence/groupe.repository';
import { InMemoryUtilisateurRepository } from './persistence/utilisateur.repository';

describe('amorçage des groupes de recette', () => {
  it('crée les groupes puis leurs utilisateurs rattachés', async () => {
    const groupes = new InMemoryGroupeRepository();
    const utilisateurs = new InMemoryUtilisateurRepository();
    await amorcerGroupesRecette([{ codeGroupe: 'Accueil', membres: ['essai.accueil'] }, { codeGroupe: 'Essai', membres: [] }], groupes, utilisateurs);
    expect((await groupes.findAll()).map((g) => g.CodeGroupe)).toEqual(['Accueil', 'Essai']);
    expect(await utilisateurs.findOne('essai.accueil')).toMatchObject({ CodeGroupe: 'Accueil', Superviseur: false });
  });

  it('ne modifie pas un groupe existant et ne fait rien sans réglage', async () => {
    const groupes = new InMemoryGroupeRepository();
    const utilisateurs = new InMemoryUtilisateurRepository();
    await groupes.create({ CodeGroupe: 'Essai', DroitLecture: true, DroitEcriture: true, DroitSuppression: false });
    await amorcerGroupesRecette([{ codeGroupe: 'Essai', membres: [] }], groupes, utilisateurs);
    await amorcerGroupesRecette([], groupes, utilisateurs);
    expect(await groupes.findAll()).toEqual([{ CodeGroupe: 'Essai', DroitLecture: true, DroitEcriture: true, DroitSuppression: false }]);
    expect(await utilisateurs.findAll()).toEqual([]);
  });
});
