import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { InMemoryEmailingEnteteRepository } from '../persistence/emailing-entete.repository';
import { AmorcageJeuEssaiRecette, amorcerJeuEssai } from './amorcage-jeu-essai';
import { ENVOIS_JEU_ESSAI } from './jeu-essai';

/** Fichier chargé avant la recette avec base : la copie en mémoire doit garder les mêmes envois. */
const SQL = readFileSync(join(__dirname, '..', '..', '..', '..', '..', 'database', 'jeu-essai', 'courriers-et-liens.sql'), 'utf8');

/** Identifiants (première valeur des lignes « (n, … ») de tous les INSERT INTO "<table>" du fichier. */
function identifiants(table: string): number[] {
  const ids: number[] = [];
  let debut = SQL.indexOf(`INSERT INTO "${table}"`);
  while (debut >= 0) {
    const fin = SQL.indexOf('ON CONFLICT', debut);
    for (const ligne of SQL.slice(debut, fin).split('\n')) {
      const trouve = /^\s*\((\d+),/.exec(ligne);
      if (trouve) ids.push(Number(trouve[1]));
    }
    debut = SQL.indexOf(`INSERT INTO "${table}"`, fin);
  }
  return [...ids].sort((a, b) => a - b);
}

describe('jeu d’essai du lot L9 en mémoire (démarrage sans base)', () => {
  it('reprend les envois de database/jeu-essai/courriers-et-liens.sql', () => {
    const ids = [...ENVOIS_JEU_ESSAI.map((l) => l.IDEMAILING_ENTETE ?? 0)].sort((a, b) => a - b);
    expect(ids).toEqual(identifiants('EMAILING_ENTETE'));
  });

  it('crée les envois absents sans modifier l’existant', async () => {
    const depot = new InMemoryEmailingEnteteRepository();
    await depot.create({ IDEMAILING_ENTETE: 101, LIBELLE: 'Déjà là' });
    await amorcerJeuEssai(depot);
    expect((await depot.findAll()).length).toBe(ENVOIS_JEU_ESSAI.length);
    expect((await depot.findOne('101'))?.LIBELLE).toBe('Déjà là');
  });

  it('rien sans réglage : le dépôt reste vide', async () => {
    const depot = new InMemoryEmailingEnteteRepository();
    await new AmorcageJeuEssaiRecette(false, depot).onApplicationBootstrap();
    expect(await depot.findAll()).toEqual([]);
  });
});
