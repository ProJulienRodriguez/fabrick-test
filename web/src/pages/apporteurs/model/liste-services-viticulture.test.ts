/*
 * Vérification du modèle de la liste et de la fiche des services de viticulture (docs/origine/table_viti_services.md,
 * docs/origine/fiche_viti_services.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que liste-communes.test.ts) : ce fichier
 * est vérifié par les types ; `verifierServices()` lève une erreur au premier cas faux.
 */
import {
  aucunServiceChoisi,
  basculerService,
  champsServiceManquants,
  demandeConfirmationServices,
  pageDeServices,
  questionServicesNombreux,
  rangService,
  servicesChoisisDansLOrdre,
} from './liste-services-viticulture';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierServices(): void {
  attendre(aucunServiceChoisi(0), '[APP2-R2] [APP2-R4] aucune ligne choisie → message');
  attendre(!aucunServiceChoisi(1), '[APP2-R2] [APP2-R4] une ligne choisie → pas de message');
  attendre(demandeConfirmationServices(1000), '[APP2-R3] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationServices(999), '[APP2-R3] 999 lignes choisies → pas de question');
  attendre(
    questionServicesNombreux(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[APP2-R3] texte de la question',
  );
  attendre(basculerService([1, 2], 3, false).join() === '3', 'clic : la seule ligne cliquée');
  attendre(basculerService([1, 2], 2, true).join() === '1', 'Ctrl+clic : la ligne choisie est retirée');
  attendre(basculerService([1], 2, true).join() === '1,2', 'Ctrl+clic : la ligne est ajoutée');
  attendre(servicesChoisisDansLOrdre([{ IDVITI_SERVICES: 2 }, { IDVITI_SERVICES: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
  attendre(rangService(5, 3) === 2 && rangService(-1, 3) === 0 && rangService(0, 0) === -1, 'parcours borné');
  attendre(champsServiceManquants('', 'Libellé'), 'Controle_Fiche_Local : code vide refusé');
  attendre(champsServiceManquants('S1', ' '), 'Controle_Fiche_Local : libellé vide refusé');
  attendre(!champsServiceManquants('S1', 'Libellé'), 'Controle_Fiche_Local : code et libellé saisis acceptés');
  const pages = pageDeServices([1, 2, 3, 4, 5], 9, 2);
  attendre(pages.page === 2 && pages.nombrePages === 3 && pages.lignes.join() === '5', 'pagination : page bornée');
  attendre(pageDeServices([], 0, 2).lignes.length === 0 && pageDeServices([], 0, 2).nombrePages === 1, 'pagination : liste vide');
}
