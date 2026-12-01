/*
 * Vérification du modèle de la liste des dépôts (même convention que cuves.test.ts : la fonction lève une erreur au
 * premier cas faux).
 */
import { champsDepotManquants, corpsDepot, depotsChoisisDansLOrdre, saisiesDepot, trierDepots } from './depots';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierDepots(): void {
  attendre(trierDepots([{ IDDEPOTS: 3 }, { IDDEPOTS: 1 }]).map((d) => d.IDDEPOTS).join(',') === '1,3', 'tri par identifiant croissant');
  attendre(depotsChoisisDansLOrdre([{ IDDEPOTS: 1 }, { IDDEPOTS: 2 }, { IDDEPOTS: 3 }], [3, 1]).join(',') === '1,3', 'choix dans l\'ordre de la table');
  attendre(champsDepotManquants('', 'L'), 'code vide refusé');
  attendre(champsDepotManquants('D1', ' '), 'libellé vide refusé');
  attendre(!champsDepotManquants('D1', 'L'), 'code et libellé remplis acceptés');
  const corps = corpsDepot(saisiesDepot(undefined));
  attendre(corps.NOMPROPRIETAIRE === '' && corps.GEOLOCALISATION === '' && corps.OBSERVATION === '', 'champs vides envoyés en texte vide');
  attendre(corpsDepot({ ...saisiesDepot(undefined), CODE: ' D1 ' }).CODE === 'D1', 'code rogné');
}
