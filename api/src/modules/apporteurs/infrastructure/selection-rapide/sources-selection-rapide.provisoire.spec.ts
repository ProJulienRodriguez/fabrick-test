import { InMemoryCccavet4Repository } from '../persistence/cccavet4.repository';
import { messageCritereIndisponible, SourcesSelectionRapideProvisoires } from './sources-selection-rapide.provisoire';

describe('SourcesSelectionRapideProvisoires (lectures de la sélection rapide)', () => {
  it('Calcule_Ensembles l. 872-893 : les RIB sont lus dans CCCAVET4, table du lot (lignes rattachées à un apporteur)', async () => {
    const depot = new InMemoryCccavet4Repository();
    await depot.create({ IDCCCAVET4: 100, IDAPPORTEURS: 1 });
    await depot.create({ IDCCCAVET4: 101, IDAPPORTEURS: 2 });
    await depot.create({ IDCCCAVET4: 102 });
    await expect(new SourcesSelectionRapideProvisoires(depot).ribs()).resolves.toEqual([
      { id: 100, idApporteur: 1 },
      { id: 101, idApporteur: 2 },
    ]);
  });

  it('Les lectures des tables d’autres lots sont refusées (501) tant que leur surface publique manque (DEC-31)', async () => {
    const sources = new SourcesSelectionRapideProvisoires(new InMemoryCccavet4Repository());
    await expect(sources.apporteurs()).rejects.toMatchObject({ category: 'not_implemented', message: messageCritereIndisponible('Apporteurs') });
    await expect(sources.apporteursAvecParts()).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(sources.apporteursAvecDeclaration()).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(sources.apporteursAvecSv8()).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(sources.apporteursAvecApports()).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(sources.campagneEnCours()).rejects.toMatchObject({ category: 'not_implemented' });
    expect(() => sources.estAdresseEmailValide()).toThrow(messageCritereIndisponible('E-mail'));
  });
});
