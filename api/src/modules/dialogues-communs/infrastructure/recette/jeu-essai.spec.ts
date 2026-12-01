import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { InMemoryApporteursRepository } from '../persistence/apporteurs.repository';
import { InMemoryBasePaiementCollecteRepository } from '../persistence/base-paiement-collecte.repository';
import { InMemoryDeclarationRecolteRepository } from '../persistence/declaration-recolte.repository';
import { InMemoryPiecesJointesRepository } from '../persistence/pieces-jointes.repository';
import { InMemorySv8VolumeRepository } from '../persistence/sv8-volume.repository';
import { AmorcageJeuEssaiRecette, amorcerJeuEssai } from './amorcage-jeu-essai';
import {
  APPORTEURS_JEU_ESSAI,
  COLLECTES_JEU_ESSAI,
  DECLARATIONS_JEU_ESSAI,
  PIECES_JOINTES_JEU_ESSAI,
  SV8_JEU_ESSAI,
} from './jeu-essai';

/** Fichier chargé avant la recette avec base : la copie en mémoire doit garder les mêmes lignes. */
const SQL = readFileSync(join(__dirname, '..', '..', '..', '..', '..', 'database', 'jeu-essai', 'dialogues-communs.sql'), 'utf8');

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

const ids = (valeurs: ReadonlyArray<number | undefined>): number[] => [...valeurs.map((v) => v ?? 0)].sort((a, b) => a - b);

function depots() {
  return {
    apporteurs: new InMemoryApporteursRepository(),
    declarations: new InMemoryDeclarationRecolteRepository(),
    sv8: new InMemorySv8VolumeRepository(),
    collectes: new InMemoryBasePaiementCollecteRepository(),
    piecesJointes: new InMemoryPiecesJointesRepository(),
  };
}

describe('jeu d’essai du lot L20 en mémoire (démarrage sans base)', () => {
  it('reprend les lignes de database/jeu-essai/dialogues-communs.sql', () => {
    expect(ids(APPORTEURS_JEU_ESSAI.map((l) => l.IDAPPORTEURS))).toEqual(identifiants('APPORTEURS'));
    expect(ids(DECLARATIONS_JEU_ESSAI.map((l) => l.IDDECLARATION_RECOLTE))).toEqual(identifiants('DECLARATION_RECOLTE'));
    expect(ids(SV8_JEU_ESSAI.map((l) => l.IDSV8_VOLUME))).toEqual(identifiants('SV8_VOLUME'));
    expect(ids(COLLECTES_JEU_ESSAI.map((l) => l.IDBASE_PAIEMENT_COLLECTE))).toEqual(identifiants('BASE_PAIEMENT_COLLECTE'));
    expect(ids(PIECES_JOINTES_JEU_ESSAI.map((l) => l.IDPieces_Jointes))).toEqual(identifiants('Pieces_Jointes'));
  });

  it('crée les lignes absentes sans modifier l’existant', async () => {
    const d = depots();
    await d.declarations.create({ IDDECLARATION_RECOLTE: 104, CAMPAGNE: 2023, IDAPPORTEURS: 101, VOLUME: 1 });
    await amorcerJeuEssai(d);
    expect((await d.declarations.findAll()).length).toBe(DECLARATIONS_JEU_ESSAI.length);
    expect((await d.declarations.findOne('104'))?.VOLUME).toBe(1);
    expect((await d.apporteurs.findOne('104'))?.RAISON_SOCIALE).toBe('Abbaye Essai');
  });

  it('rien sans réglage : les dépôts restent vides', async () => {
    const d = depots();
    await new AmorcageJeuEssaiRecette(false, d.apporteurs, d.declarations, d.sv8, d.collectes, d.piecesJointes).onApplicationBootstrap();
    expect(await d.apporteurs.findAll()).toEqual([]);
  });
});
