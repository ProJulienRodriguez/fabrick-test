import { verifierSelectionSupprimable } from '../../domain/rules/suppression-mouvement';
import { InMemoryPartsHistoriqueMvtRepository } from '../persistence/parts-historique-mvt.repository';
import { AmorcageJeuEssaiPartsSociales } from './amorcage-jeu-essai';

describe("Jeu d'essai en mémoire du lot parts-sociales", () => {
  it('amorce les mouvements fictifs quand il est actif', async () => {
    const depot = new InMemoryPartsHistoriqueMvtRepository();
    await new AmorcageJeuEssaiPartsSociales(true, depot).onApplicationBootstrap();
    const ids = (await depot.findAll()).map((m) => m.IDPARTS_HISTORIQUE);
    expect(ids).toEqual([100, 101, 102, 103, 104, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119]);
  });

  it('donne à l’apporteur ouvert par la Fiche Apporteur (103) un mouvement libre, un validé et une contrepartie', async () => {
    const depot = new InMemoryPartsHistoriqueMvtRepository();
    await new AmorcageJeuEssaiPartsSociales(true, depot).onApplicationBootstrap();
    const duGroupement = (await depot.findAll()).filter((m) => m.IDAPPORTEURS === 103);
    const [libre, valide, contrepartie] = duGroupement;
    expect(duGroupement.map((m) => m.NUM_ORDRE)).toEqual(['000000071', '000000081', '000000092']);
    expect(() => verifierSelectionSupprimable([libre])).not.toThrow();
    expect(() => verifierSelectionSupprimable([valide])).toThrow('La sélection possède des mouvements validés');
    expect(() => verifierSelectionSupprimable([contrepartie])).toThrow('La sélection possède des mouvements de contrepartie');
  });

  it('range des mouvements supprimables dans la campagne lue sans société (0) : [COM-R37] et [COM-R38] ne les refusent pas', async () => {
    const depot = new InMemoryPartsHistoriqueMvtRepository();
    await new AmorcageJeuEssaiPartsSociales(true, depot).onApplicationBootstrap();
    const enCours = (await depot.findAll()).filter((m) => m.CAMPAGNE === 0);
    const supprimables = enCours.filter((m) => m.MOUVEMENT_VALIDE !== true);
    expect(supprimables.length).toBeGreaterThanOrEqual(5);
    expect(() => verifierSelectionSupprimable(supprimables)).not.toThrow();
  });

  it("n'amorce rien quand il est inactif (API sur base)", async () => {
    const depot = new InMemoryPartsHistoriqueMvtRepository();
    await new AmorcageJeuEssaiPartsSociales(false, depot).onApplicationBootstrap();
    expect(await depot.findAll()).toEqual([]);
  });

  it('ne modifie pas une ligne déjà présente', async () => {
    const depot = new InMemoryPartsHistoriqueMvtRepository();
    await depot.create({ IDPARTS_HISTORIQUE: 100, LIBELLE: 'Déjà là' });
    await new AmorcageJeuEssaiPartsSociales(true, depot).onApplicationBootstrap();
    expect((await depot.findOne('100'))?.LIBELLE).toBe('Déjà là');
  });
});
