/*
 * Vérification de la mise en forme de la validation du dépôt de la DRM (même convention que drm.test.ts : vérifié
 * par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import { corpsValiderDepot, estAaaamm, libelleAaaamm, libelleMoisAnnee, libelleMoisRegie, titreDepot } from './depot-drm';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierDepotDrm(): void {
  // Mois de régie actuel, en minuscules
  attendre(libelleMoisRegie({ annee: 2025, mois: 3 }) === 'mars 2025', 'libellé du mois de régie');
  attendre(libelleMoisRegie({ annee: 2026, mois: 12 }) === 'décembre 2026', 'libellé de décembre');
  attendre(libelleMoisAnnee(2025, 0) === '' && libelleMoisAnnee(2025, 13) === '', 'aucun libellé hors des mois 1 à 12');

  // Valeur rendue par le calendrier
  attendre(estAaaamm('202502'), 'six chiffres acceptés');
  attendre(!estAaaamm('20252') && !estAaaamm('2025-02') && !estAaaamm(undefined) && !estAaaamm(202502), 'autres valeurs écartées');
  attendre(libelleAaaamm('202502') === 'février 2025', 'libellé du mois choisi');
  attendre(libelleAaaamm('202513') === '202513', 'mois hors 1 à 12 : valeur brute');

  // Cartouche
  attendre(titreDepot('octobre 2026') === "Dépôt de la DRM d'octobre 2026", 'titre élidé devant une voyelle');
  attendre(titreDepot('février 2025') === 'Dépôt de la DRM de février 2025', 'titre devant une consonne');

  // Corps de « Valider (Entrée) »
  attendre(JSON.stringify(corpsValiderDepot(false, '202502', false)) === '{}', 'hors première clôture : mois non envoyé');
  attendre(JSON.stringify(corpsValiderDepot(true, '202502', false)) === '{"moisAValider":"202502"}', 'première clôture : mois envoyé');
  attendre(JSON.stringify(corpsValiderDepot(false, '202502', true)) === '{"confirme":true}', '[DR-R4] « Oui » : demande renvoyée avec confirme');
  attendre(
    JSON.stringify(corpsValiderDepot(true, '202502', true)) === '{"moisAValider":"202502","confirme":true}',
    '[DR-R4] « Oui » à la première clôture : mois et confirme',
  );
}
