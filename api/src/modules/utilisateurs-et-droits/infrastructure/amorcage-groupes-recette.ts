import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { env, type GroupeRecette } from '../../../core/config/env';
import { amorcerLignes } from '../../../core/persistence/amorcage';
import { GroupeRepository } from '../application/ports/groupe.repository';
import { UtilisateurRepository } from '../application/ports/utilisateur.repository';
import type { Groupe } from '../domain/groupe';
import type { Utilisateur } from '../domain/utilisateur';

/** Empreinte masquée : ne correspond à aucun mot de passe (utilisateurs fictifs, ils ne se connectent pas). */
const EMPREINTE_MASQUEE = '$masque$';

/** Lignes `Groupe` (privilèges aux valeurs par défaut de schema.sql) et `Utilisateur` des groupes de recette. */
export function lignesDeRecette(groupes: readonly GroupeRecette[]): { groupes: Groupe[]; utilisateurs: Utilisateur[] } {
  return {
    groupes: groupes.map(({ codeGroupe }) => ({ CodeGroupe: codeGroupe, DroitLecture: false, DroitEcriture: false, DroitSuppression: false })),
    utilisateurs: groupes.flatMap(({ codeGroupe, membres }) =>
      membres.map((login) => ({ Login: login, Empreinte: EMPREINTE_MASQUEE, Nom: '', Prenom: '', CodeGroupe: codeGroupe, Superviseur: false })),
    ),
  };
}

/** Amorce au démarrage les groupes de recette réglés dans core/config/env.ts (RECETTE_GROUPES ; rien sans réglage). */
@Injectable()
export class AmorcageGroupesRecette implements OnApplicationBootstrap {
  constructor(
    private readonly groupes: GroupeRepository,
    private readonly utilisateurs: UtilisateurRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    await amorcerGroupesRecette(env.groupesRecette, this.groupes, this.utilisateurs);
  }
}

/** Groupes d'abord (CodeGroupe obligatoire de l'utilisateur), puis utilisateurs rattachés ; l'existant n'est jamais modifié. */
export async function amorcerGroupesRecette(
  groupesRecette: readonly GroupeRecette[],
  groupes: GroupeRepository,
  utilisateurs: UtilisateurRepository,
): Promise<void> {
  const lignes = lignesDeRecette(groupesRecette);
  await amorcerLignes(groupes, lignes.groupes, (groupe) => groupe.CodeGroupe);
  await amorcerLignes(utilisateurs, lignes.utilisateurs, (utilisateur) => utilisateur.Login);
}
