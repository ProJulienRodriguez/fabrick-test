import { archiveZipDEssai } from './archive-zip-essai';
import { ArchiveIllisible, ouvrirArchiveZip } from './archive-zip';

describe('ouvrirArchiveZip', () => {
  it('lit les entrées compressées (deflate) et stockées', () => {
    for (const compresser of [true, false]) {
      const archive = ouvrirArchiveZip(archiveZipDEssai({ 'a.txt': 'premier', 'dossier/b.txt': 'deuxième' }, compresser), 1024);
      expect(archive.noms()).toEqual(['a.txt', 'dossier/b.txt']);
      expect(archive.lire('dossier/b.txt')?.toString('utf8')).toBe('deuxième');
      expect(archive.lire('absent')).toBeUndefined();
    }
  });

  it('refuse un contenu qui n’est pas une archive', () => {
    expect(() => ouvrirArchiveZip(Buffer.from('pas une archive'), 1024)).toThrow(ArchiveIllisible);
    expect(() => ouvrirArchiveZip(Buffer.alloc(0), 1024)).toThrow(ArchiveIllisible);
  });

  it('refuse une entrée dont la taille décompressée dépasse le plafond', () => {
    const volumineuse = 'x'.repeat(5000);
    expect(() => ouvrirArchiveZip(archiveZipDEssai({ 'a.txt': volumineuse }), 1000).lire('a.txt')).toThrow();
    expect(() => ouvrirArchiveZip(archiveZipDEssai({ 'a.txt': volumineuse }, false), 1000).lire('a.txt')).toThrow(ArchiveIllisible);
  });

  it('refuse une entrée chiffrée', () => {
    const archive = archiveZipDEssai({ 'a.txt': 'secret' });
    const central = archive.length - 22 - 46 - 'a.txt'.length;
    archive.writeUInt16LE(1, central + 8);
    expect(() => ouvrirArchiveZip(archive, 1024)).toThrow(ArchiveIllisible);
  });
});
