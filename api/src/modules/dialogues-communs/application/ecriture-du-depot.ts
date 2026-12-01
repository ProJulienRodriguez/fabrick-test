import { echecEnregistrement } from '../domain/rules/echec-enregistrement';

/**
 * [COM-R11] Écriture du dépôt (HAjoute, HModifie, HEnregistre, hsupprime) : réussie, son résultat est rendu sans
 * changement ; refusée par la base, le refus devient le message d'origine « [22] » (domain/rules/echec-enregistrement.ts).
 */
export async function ecrireDansLeDepot<T>(ecriture: () => Promise<T>): Promise<T> {
  try {
    return await ecriture();
  } catch (erreur) {
    throw echecEnregistrement(erreur);
  }
}
