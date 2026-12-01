/*
 * Vérification du modèle de la liste et de la fiche des fournisseurs (docs/origine/fiche_fournisseurs.md).
 * Même forme que liste-courtiers.test.ts : `verifierFournisseurs()` lève une erreur au premier cas faux.
 */
import { champsObligatoiresManquantsFournisseur, fournisseursChoisisDansLOrdre, trierFournisseurs } from './liste-fournisseurs';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFournisseurs(): void {
  attendre(champsObligatoiresManquantsFournisseur({ CODE_FOURNISSEUR: '', RAISON_SOCIALE: 'X' }).join() === 'CODE_FOURNISSEUR', 'code vide : manquant');
  attendre(champsObligatoiresManquantsFournisseur({ CODE_FOURNISSEUR: 'A', RAISON_SOCIALE: '   ' }).join() === 'RAISON_SOCIALE', 'raison sociale d\'espaces : manquante');
  attendre(champsObligatoiresManquantsFournisseur({ CODE_FOURNISSEUR: 'A', RAISON_SOCIALE: 'X' }).length === 0, 'deux champs remplis : rien ne manque');
  attendre(trierFournisseurs([{ IDFOURNISSEURS: 3 }, { IDFOURNISSEURS: 1 }]).map((c) => c.IDFOURNISSEURS).join() === '1,3', 'tri par identifiant');
  attendre(fournisseursChoisisDansLOrdre([{ IDFOURNISSEURS: 2 }, { IDFOURNISSEURS: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
}
