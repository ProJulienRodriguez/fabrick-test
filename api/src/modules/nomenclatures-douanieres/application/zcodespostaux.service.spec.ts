import type { Zcodespostaux } from '../domain/zcodespostaux';
import { InMemoryZcodespostauxRepository } from '../infrastructure/persistence/zcodespostaux.repository';
import { ZcodespostauxService } from './zcodespostaux.service';

async function preparer() {
  const repository = new InMemoryZcodespostauxRepository();
  const lignes: Partial<Zcodespostaux>[] = [
    { IDZCODESPOSTAUX: 100, CodePostal: '99100', Ville: 'Essai-sur-Loire', Departement: '99' },
    { IDZCODESPOSTAUX: 101, CodePostal: '99110', Ville: 'Essai-le-Haut', Departement: '99' },
    { IDZCODESPOSTAUX: 102, CodePostal: '99110', Ville: 'Essai-le-Bas', Departement: '99' },
  ];
  for (const ligne of lignes) await repository.create(ligne);
  return { repository, service: new ZcodespostauxService(repository) };
}

describe('ZcodespostauxService (villes de Fiche_VITI_RECETTES_DOUANES)', () => {
  it('la liste des villes renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((l) => l.IDZCODESPOSTAUX)).toEqual([100, 101, 102]);
  });

  it('une ville saisie est enregistrée', async () => {
    const { service, repository } = await preparer();
    const cree = await service.create({ CodePostal: '99200', Ville: 'Nouvel-Essai', Departement: '99' });
    expect(await repository.findOne(String(cree.IDZCODESPOSTAUX))).toMatchObject({ CodePostal: '99200', Ville: 'Nouvel-Essai' });
  });

  it('une ville inconnue est introuvable (404)', async () => {
    const { service } = await preparer();
    await expect(service.get('999')).rejects.toMatchObject({ category: 'not_found' });
  });

  it('Sortie du code postal : une seule ville correspondante est sélectionnée d’office', async () => {
    const { service } = await preparer();
    const reponse = await service.villesDuCodePostal('99100');
    expect(reponse.villes.map((l) => l.IDZCODESPOSTAUX)).toEqual([100]);
    expect(reponse.selection).toMatchObject({ IDZCODESPOSTAUX: 100, Ville: 'Essai-sur-Loire' });
  });

  it('Sortie du code postal : plusieurs villes correspondantes sont proposées sans sélection', async () => {
    const { service } = await preparer();
    const reponse = await service.villesDuCodePostal('991');
    expect(reponse.villes.map((l) => l.IDZCODESPOSTAUX)).toEqual([100, 101, 102]);
    expect(reponse.selection).toBeNull();
  });

  it('Sortie du code postal : un code postal vide vide la ville, aucune recherche', async () => {
    const { service } = await preparer();
    expect(await service.villesDuCodePostal('')).toEqual({ villes: [], selection: null });
  });

  it('Sortie de la ville : une ville référencée renvoie son code postal', async () => {
    const { service } = await preparer();
    expect(await service.controlerVille('Essai-le-Haut', '')).toMatchObject({ resultat: 'trouvee', codePostal: '99110' });
  });

  it('Sortie de la ville : une ville inconnue est refusée et rien n’est écrit dans la table des villes', async () => {
    const { service, repository } = await preparer();
    expect(await service.controlerVille('Ville inconnue', '99300')).toEqual({ resultat: 'refusee', codePostal: '99300' });
    expect(await repository.findAll()).toHaveLength(3);
  });

  it('Sortie de la ville : une ville vide vide le code postal', async () => {
    const { service } = await preparer();
    expect(await service.controlerVille('', '99100')).toEqual({ resultat: 'vide', codePostal: '' });
  });
});
