import type { CompteRecette } from '../config/env';
import type { EmpreinteMotDePassePort } from './empreinte-mot-de-passe';

/*
 * Amorçage des comptes de recette au démarrage (décisions « Question EQ-BACK » et compte dédié
 * de L19) : rien sans réglage, aucun secret dans le code, empreinte calculée par le port, un compte
 * existant n'est jamais modifié. Le module propriétaire des comptes fournit le registre.
 */
export abstract class RegistreComptesPort {
  abstract existe(login: string): Promise<boolean>;
  abstract creer(login: string, empreinte: string): Promise<void>;
}

/** Crée chaque compte de recette absent ; rend les identifiants créés. */
export async function amorcerComptesRecette(
  comptes: readonly CompteRecette[],
  empreintes: EmpreinteMotDePassePort,
  registre: RegistreComptesPort,
): Promise<string[]> {
  const crees: string[] = [];
  for (const { login, motDePasse } of comptes) {
    if (await registre.existe(login)) continue;
    await registre.creer(login, await empreintes.calculer(motDePasse));
    crees.push(login);
  }
  return crees;
}
