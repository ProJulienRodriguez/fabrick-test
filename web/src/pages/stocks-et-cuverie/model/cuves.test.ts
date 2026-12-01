/*
 * Vérification du modèle de la liste des cuves (même convention que feux.test.ts : la fonction lève une erreur au
 * premier cas faux).
 */
import { champsCuveManquants, corpsCuve, joindreSitesCuves, saisiesCuve, trierCuves } from './cuves';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierCuves(): void {
  const lignes = joindreSitesCuves([{ IDCUVES: 1, IDSITES_DISTILLERIES: 5 }], [{ IDSITES_DISTILLERIES: 5, LIBELLE: 'Site A' }]);
  attendre(lignes[0]?.LIBELLE_SITES === 'Site A', 'jointure du libellé du site');
  attendre(trierCuves([{ IDCUVES: 3 }, { IDCUVES: 1 }]).map((c) => c.IDCUVES).join(',') === '1,3', 'tri par identifiant croissant');
  attendre(champsCuveManquants('', '1'), 'code vide refusé');
  attendre(champsCuveManquants('C1', ''), 'site vide refusé');
  attendre(!champsCuveManquants('C1', '1'), 'code et site remplis acceptés');
  const corps = corpsCuve({ CODE: ' C1 ', LIBELLE: 'L', IDSITES_DISTILLERIES: '2', EST_INACTIF: true });
  attendre(corps.CODE === 'C1' && corps.IDSITES_DISTILLERIES === 2 && corps.EST_INACTIF === true, 'corps envoyé');
  attendre(!saisiesCuve(undefined).EST_INACTIF, 'saisies vides en création');
}
