/*
 * Vérification du modèle de la liste et de la fiche des courtiers (docs/origine/fiche_courtiers.md).
 * Même forme que liste-clients.test.ts : `verifierCourtiers()` lève une erreur au premier cas faux.
 */
import { champsObligatoiresManquantsCourtier, courtiersChoisisDansLOrdre, trierCourtiers } from './liste-courtiers';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierCourtiers(): void {
  attendre(champsObligatoiresManquantsCourtier({ CODE: '', RAISON_SOCIALE: 'X' }).join() === 'CODE', 'CODE vide : manquant');
  attendre(champsObligatoiresManquantsCourtier({ CODE: 'A', RAISON_SOCIALE: '   ' }).join() === 'RAISON_SOCIALE', 'raison sociale d\'espaces : manquante');
  attendre(champsObligatoiresManquantsCourtier({ CODE: 'A', RAISON_SOCIALE: 'X' }).length === 0, 'deux champs remplis : rien ne manque');
  attendre(trierCourtiers([{ IDCOURTIERS: 3 }, { IDCOURTIERS: 1 }]).map((c) => c.IDCOURTIERS).join() === '1,3', 'tri par identifiant');
  attendre(courtiersChoisisDansLOrdre([{ IDCOURTIERS: 2 }, { IDCOURTIERS: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
}
