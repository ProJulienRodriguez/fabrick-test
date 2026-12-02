import { InMemoryModeleImportapportDetailRepository } from '../infrastructure/persistence/modele-importapport-detail.repository';
import { MODELE_IMPORTAPPORT_DETAIL_JEU_ESSAI } from '../infrastructure/recette/jeu-essai';
import { ModeleImportapportDetailService } from './modele-importapport-detail.service';

describe('ModeleImportapportDetailService (Fiche / Table modèle d’importation apports, détail des champs)', () => {
  let service: ModeleImportapportDetailService;

  beforeEach(async () => {
    const depot = new InMemoryModeleImportapportDetailRepository();
    for (const ligne of MODELE_IMPORTAPPORT_DETAIL_JEU_ESSAI) await depot.create(ligne);
    service = new ModeleImportapportDetailService(depot);
  });

  it('la liste renvoie les champs paramétrés du modèle', async () => {
    const lignes = await service.list();
    expect(lignes.map((l) => l.NomChamp)).toEqual(['CODE_APPORTEUR', 'DATE', 'POIDS_NET']);
  });

  it('une saisie valide est enregistrée, modifiée puis supprimée', async () => {
    const cree = await service.create({ IDMODELE_IMPORTAPPORT_ENTETE: 100, NomChamp: 'TARE', PositionDebut: 27, Longueur: 8, ASaisir: false });
    const id = String(cree.IDMODELE_IMPORTAPPORT_DETAIL);
    await expect(service.update(id, { Longueur: 6 })).resolves.toMatchObject({ NomChamp: 'TARE', Longueur: 6 });
    await service.remove(id);
    await expect(service.get(id)).rejects.toMatchObject({ category: 'not_found' });
  });
});
