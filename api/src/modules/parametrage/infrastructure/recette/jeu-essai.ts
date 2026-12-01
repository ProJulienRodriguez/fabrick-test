import { amorcerLignes } from '../../../../core/persistence/amorcage';
import type { CampagnesRepository } from '../../application/ports/campagnes.repository';
import type { Campagnes } from '../../domain/campagnes';

/*
 * Jeu d'essai du lot pour l'API sans base (DATABASE_URL absent : dépôts en mémoire, recette du poste, tests
 * de bout en bout). Mêmes lignes FICTIVES que database/jeu-essai/parametrage.sql, qui les charge dans la base ;
 * avec une base, rien n'est amorcé ici. Une ligne déjà présente n'est jamais modifiée.
 */

/** CAMPAGNES : 2023 à 2025 ; 103 (2026) est la dernière ligne, sans donnée liée, que la recette supprime. */
export const CAMPAGNES_JEU_ESSAI: readonly Campagnes[] = [
  { IDCAMPAGNES: 100, CAMPAGNE: 2023, DATEHEURE_MODIFICATION: '2023-09-01T08:00:00.000' },
  { IDCAMPAGNES: 101, CAMPAGNE: 2024, DATEHEURE_MODIFICATION: '2024-09-02T08:00:00.000' },
  { IDCAMPAGNES: 102, CAMPAGNE: 2025, DATEHEURE_MODIFICATION: '2025-09-01T08:00:00.000' },
  { IDCAMPAGNES: 103, CAMPAGNE: 2026, DATEHEURE_MODIFICATION: '2025-11-15T10:30:00.000' },
];

/** Crée dans le dépôt en mémoire les campagnes absentes du jeu d'essai ; rend le dépôt. */
export async function amorcerCampagnes<D extends CampagnesRepository>(depot: D): Promise<D> {
  await amorcerLignes(depot, CAMPAGNES_JEU_ESSAI, (ligne) => String(ligne.IDCAMPAGNES ?? ''));
  return depot;
}
