import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { amorcerLignes } from '../persistence/amorcage';
import { comparer } from '../persistence/lecture';
import { InMemoryRepository } from '../persistence/repository';
import { lireGroupesRecette } from './env';

/*
 * État de recette des tables Groupe et Utilisateur : le mode sans base (RECETTE_GROUPES de database/recette.env,
 * amorcé au démarrage dans des dépôts vides) et le mode avec base (jeu-essai/utilisateurs-et-droits.sql, rejoué
 * avant chaque recette) partent des mêmes groupes et des mêmes utilisateurs.
 */
const DATABASE = join(__dirname, '..', '..', '..', 'database');

function reglagesDeRecette(): Record<string, string> {
  const reglages: Record<string, string> = {};
  for (const ligne of readFileSync(join(DATABASE, 'recette.env'), 'utf8').split('\n')) {
    const egal = ligne.indexOf('=');
    if (egal > 0) reglages[ligne.slice(0, egal).trim()] = ligne.slice(egal + 1).trim();
  }
  return reglages;
}

/** Première valeur entre apostrophes de chaque ligne de VALUES de l'INSERT INTO "<table>" du jeu d'essai. */
function clesInserees(table: string): string[] {
  const sql = readFileSync(join(DATABASE, 'jeu-essai', 'utilisateurs-et-droits.sql'), 'utf8');
  const debut = sql.indexOf(`INSERT INTO "${table}"`);
  const fin = sql.indexOf('ON CONFLICT', debut);
  return sql
    .slice(debut, fin)
    .split('\n')
    .map((ligne) => ligne.trim())
    .filter((ligne) => ligne.startsWith("('"))
    .map((ligne) => ligne.slice(2, ligne.indexOf("'", 2)));
}

const trier = (cles: readonly string[]): string[] => [...cles].sort(comparer);

describe('état de recette (Groupe, Utilisateur)', () => {
  const groupesRecette = lireGroupesRecette(reglagesDeRecette());

  it('RECETTE_GROUPES donne les mêmes groupes que le jeu d’essai, « Accueil » premier lu', () => {
    const groupes = groupesRecette.map((groupe) => groupe.codeGroupe);
    expect(trier(groupes)).toEqual(trier(clesInserees('Groupe')));
    expect(trier(groupes)[0]).toBe('Accueil');
  });

  it('RECETTE_GROUPES rattache les mêmes utilisateurs que le jeu d’essai ; le login « Essai » est libre', () => {
    const logins = groupesRecette.flatMap((groupe) => groupe.membres);
    expect(trier(logins)).toEqual(trier(clesInserees('Utilisateur')));
    expect(logins).not.toContain('Essai');
  });

  it('amorcés dans des dépôts vides (démarrage sans base), seuls ces groupes et utilisateurs existent', async () => {
    const groupes = new InMemoryRepository<{ CodeGroupe: string }>('CodeGroupe');
    const utilisateurs = new InMemoryRepository<{ Login: string; CodeGroupe: string }>('Login');
    await amorcerLignes(groupes, groupesRecette.map(({ codeGroupe }) => ({ CodeGroupe: codeGroupe })), (g) => g.CodeGroupe);
    await amorcerLignes(
      utilisateurs,
      groupesRecette.flatMap(({ codeGroupe, membres }) => membres.map((Login) => ({ Login, CodeGroupe: codeGroupe }))),
      (u) => u.Login,
    );
    expect(trier((await groupes.findAll()).map((g) => g.CodeGroupe))).toEqual(trier(clesInserees('Groupe')));
    expect(await utilisateurs.findOne('Essai')).toBeUndefined();
  });
});
