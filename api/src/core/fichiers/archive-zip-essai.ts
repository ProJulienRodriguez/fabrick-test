import { deflateRawSync } from 'node:zlib';

/*
 * Fabrique d'archives ZIP pour les tests (classeurs .xlsx d'essai construits en mémoire, sans fichier ni dépendance).
 * Le CRC n'est pas calculé : le lecteur du cœur ne le contrôle pas.
 */

function entete(signature: number, taille: number): Buffer {
  const octets = Buffer.alloc(taille);
  octets.writeUInt32LE(signature, 0);
  return octets;
}

/** Archive des parties données (nom → contenu), compressées (deflate) ou stockées. */
export function archiveZipDEssai(parties: Readonly<Record<string, string | Buffer>>, compresser = true): Buffer {
  const methode = compresser ? 8 : 0;
  const morceaux: Buffer[] = [];
  const repertoire: Buffer[] = [];
  let position = 0;
  for (const [nom, valeur] of Object.entries(parties)) {
    const donnees = Buffer.isBuffer(valeur) ? valeur : Buffer.from(valeur, 'utf8');
    const stockees = compresser ? deflateRawSync(donnees) : donnees;
    const nomOctets = Buffer.from(nom, 'utf8');
    const locale = entete(0x04034b50, 30);
    locale.writeUInt16LE(methode, 8);
    locale.writeUInt32LE(stockees.length, 18);
    locale.writeUInt32LE(donnees.length, 22);
    locale.writeUInt16LE(nomOctets.length, 26);
    const centrale = entete(0x02014b50, 46);
    centrale.writeUInt16LE(methode, 10);
    centrale.writeUInt32LE(stockees.length, 20);
    centrale.writeUInt32LE(donnees.length, 24);
    centrale.writeUInt16LE(nomOctets.length, 28);
    centrale.writeUInt32LE(position, 42);
    morceaux.push(locale, nomOctets, stockees);
    repertoire.push(centrale, nomOctets);
    position += 30 + nomOctets.length + stockees.length;
  }
  const central = Buffer.concat(repertoire);
  const fin = entete(0x06054b50, 22);
  fin.writeUInt16LE(Object.keys(parties).length, 8);
  fin.writeUInt16LE(Object.keys(parties).length, 10);
  fin.writeUInt32LE(central.length, 12);
  fin.writeUInt32LE(position, 16);
  return Buffer.concat([...morceaux, central, fin]);
}
