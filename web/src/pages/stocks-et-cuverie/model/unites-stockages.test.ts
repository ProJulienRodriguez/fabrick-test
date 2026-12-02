/*
 * Vérification du modèle de la liste des unités de stockages (même convention que depots.test.ts : la fonction lève
 * une erreur au premier cas faux).
 */
import {
  SEUIL_UNITES_NOMBREUSES,
  aucuneUniteChoisie,
  champsUniteManquants,
  corpsUnite,
  demandeConfirmationUnites,
  saisiesUnite,
  trierUnites,
  unitesChoisiesDansLOrdre,
} from './unites-stockages';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierUnitesStockages(): void {
  attendre(trierUnites([{ IDUNITES_STOCKAGES: 3 }, { IDUNITES_STOCKAGES: 1 }]).map((u) => u.IDUNITES_STOCKAGES).join(',') === '1,3', 'tri par identifiant croissant');
  attendre(unitesChoisiesDansLOrdre([{ IDUNITES_STOCKAGES: 1 }, { IDUNITES_STOCKAGES: 2 }, { IDUNITES_STOCKAGES: 3 }], [3, 1]).join(',') === '1,3', 'choix dans l\'ordre de la table');
  attendre(aucuneUniteChoisie(0), '[STO-R24] aucune ligne choisie');
  attendre(!aucuneUniteChoisie(1), '[STO-R24] une ligne choisie');
  attendre(SEUIL_UNITES_NOMBREUSES === 1000, '[STO-R25] seuil de 1 000');
  attendre(!demandeConfirmationUnites(999), '[STO-R25] 999 lignes : pas de question');
  attendre(demandeConfirmationUnites(1000), '[STO-R25] 1 000 lignes : question (borne incluse)');
  attendre(champsUniteManquants('', 'L'), 'code vide refusé');
  attendre(champsUniteManquants('U1', ' '), 'libellé vide refusé');
  attendre(!champsUniteManquants('U1', 'L'), 'code et libellé remplis acceptés');
  attendre(corpsUnite({ ...saisiesUnite(undefined), CODE_UNITE: ' U1 ' }).CODE_UNITE === 'U1', 'code rogné');
}
