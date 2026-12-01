/*
 * Vérification du modèle de la liste et de la fiche des clients (docs/origine/fiche_clients.md).
 * Même forme que liste-pays.test.ts : `verifierClients()` lève une erreur au premier cas faux.
 */
import { champsObligatoiresManquantsClient, clientsChoisisDansLOrdre, trierClients, valeursInitialesClient } from './liste-clients';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierClients(): void {
  attendre(champsObligatoiresManquantsClient({ CODE: '', RAISON_SOCIALE: 'X' }).join() === 'CODE', 'CODE vide : manquant');
  attendre(champsObligatoiresManquantsClient({ CODE: 'A', RAISON_SOCIALE: '   ' }).join() === 'RAISON_SOCIALE', 'raison sociale d\'espaces : manquante');
  attendre(champsObligatoiresManquantsClient({ CODE: 'A', RAISON_SOCIALE: 'X' }).length === 0, 'deux champs remplis : rien ne manque');
  attendre(trierClients([{ IDCLIENTS: 3 }, { IDCLIENTS: 1 }]).map((c) => c.IDCLIENTS).join() === '1,3', 'tri par identifiant');
  attendre(clientsChoisisDansLOrdre([{ IDCLIENTS: 2 }, { IDCLIENTS: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
  attendre(valeursInitialesClient().PAYS === 'FRA', 'création : PAYS = FRA');
}
