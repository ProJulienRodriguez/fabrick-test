import type { Repository } from './repository';

/*
 * Amorçage de données de recette au démarrage (modèle des comptes de recette) : rien sans réglage,
 * une ligne déjà présente n'est jamais modifiée ; le module propriétaire de la table fournit le dépôt et les lignes.
 */

/** Crée dans le dépôt chaque ligne absente (clé donnée par `cle`) ; rend les clés créées, dans l'ordre. */
export async function amorcerLignes<T>(depot: Repository<T>, lignes: readonly T[], cle: (ligne: T) => string): Promise<string[]> {
  const creees: string[] = [];
  for (const ligne of lignes) {
    const identifiant = cle(ligne);
    if (creees.includes(identifiant) || (await depot.findOne(identifiant)) !== undefined) continue;
    await depot.create(ligne);
    creees.push(identifiant);
  }
  return creees;
}
