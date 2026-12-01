import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BusinessError } from '../../../core/errors/business-error';
import { FichesDeVersionEnMemoire, FichesDeVersionSurDossier } from '../infrastructure/fichiers/fiches-de-version.adapter';
import { FichesDeVersionService } from './fiches-de-version.service';

const contenu = (texte: string) => new TextEncoder().encode(texte);

describe('FichesDeVersionService (FEN_HISTOVERSION)', () => {
  it('sans fiche publiée, la liste est vide', async () => {
    await expect(new FichesDeVersionService(new FichesDeVersionEnMemoire()).lister()).resolves.toEqual([]);
  });

  it('ChargeFICFVL : seules les fiches FVL*.pdf, triées en ordre décroissant, avec leur lien', async () => {
    const service = new FichesDeVersionService(
      new FichesDeVersionEnMemoire(
        new Map([
          ['FVL-essai-1.pdf', contenu('a')],
          ['lisez-moi.pdf', contenu('b')],
          ['FVL-essai-2.pdf', contenu('c')],
        ]),
      ),
    );
    await expect(service.lister()).resolves.toEqual([
      { nom: 'FVL-essai-2.pdf', lien: '/api/fiches_de_version/FVL-essai-2.pdf' },
      { nom: 'FVL-essai-1.pdf', lien: '/api/fiches_de_version/FVL-essai-1.pdf' },
    ]);
  });

  it('OuvreFVL : renvoie le contenu de la fiche demandée', async () => {
    const service = new FichesDeVersionService(new FichesDeVersionEnMemoire(new Map([['FVL-essai-1.pdf', contenu('pdf')]])));
    await expect(service.lire('FVL-essai-1.pdf')).resolves.toEqual(contenu('pdf'));
  });

  it('refuse une fiche absente ou un nom hors masque (introuvable)', async () => {
    const service = new FichesDeVersionService(new FichesDeVersionEnMemoire(new Map([['lisez-moi.pdf', contenu('x')]])));
    await expect(service.lire('FVL-absente.pdf')).rejects.toMatchObject({ category: 'not_found' });
    await expect(service.lire('lisez-moi.pdf')).rejects.toBeInstanceOf(BusinessError);
    await expect(service.lire('../FVL-essai.pdf')).rejects.toMatchObject({ category: 'not_found' });
  });
});

describe('FichesDeVersionSurDossier', () => {
  let dossier: string;

  beforeEach(async () => {
    dossier = await mkdtemp(join(tmpdir(), 'fvl-'));
    await writeFile(join(dossier, 'FVL-essai-1.pdf'), 'un');
    await writeFile(join(dossier, 'FVL-essai-2.pdf'), 'deux');
    await writeFile(join(dossier, 'autre.txt'), 'non');
    await mkdir(join(dossier, 'FVL-sous-dossier.pdf'));
    await mkdir(join(dossier, 'sous'));
    await writeFile(join(dossier, 'sous', 'FVL-essai-3.pdf'), 'trois');
  });

  afterEach(async () => {
    await rm(dossier, { recursive: true, force: true });
  });

  it('frNonRécursif : fichiers FVL*.pdf du dossier seulement', async () => {
    const service = new FichesDeVersionService(new FichesDeVersionSurDossier(dossier));
    await expect(service.lister()).resolves.toEqual([
      { nom: 'FVL-essai-2.pdf', lien: '/api/fiches_de_version/FVL-essai-2.pdf' },
      { nom: 'FVL-essai-1.pdf', lien: '/api/fiches_de_version/FVL-essai-1.pdf' },
    ]);
  });

  it('lit une fiche par son nom court, jamais hors du dossier', async () => {
    const adaptateur = new FichesDeVersionSurDossier(dossier);
    await expect(adaptateur.lire('FVL-essai-1.pdf')).resolves.toEqual(Buffer.from('un'));
    await expect(adaptateur.lire('sous/FVL-essai-3.pdf')).resolves.toBeUndefined();
    await expect(adaptateur.lire('FVL-absente.pdf')).resolves.toBeUndefined();
    await expect(adaptateur.lire('FVL-sous-dossier.pdf')).resolves.toBeUndefined();
  });

  it('sans réglage ou dossier absent : liste vide', async () => {
    await expect(new FichesDeVersionSurDossier(undefined).lister()).resolves.toEqual([]);
    await expect(new FichesDeVersionSurDossier(join(dossier, 'absent')).lister()).resolves.toEqual([]);
  });
});
