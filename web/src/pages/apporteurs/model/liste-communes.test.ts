/*
 * Vérification du modèle de la liste et de la fiche des communes de déclaration (docs/origine/table_viti_communes.md,
 * docs/origine/fiche_viti_communes.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce fichier
 * est vérifié par les types ; `verifierCommunes()` lève une erreur au premier cas faux et s'enveloppera dans un cas
 * de test quand le lanceur existera.
 */
import {
  aucuneCommuneChoisie,
  basculerCommune,
  champsCommuneManquants,
  communesChoisiesDansLOrdre,
  demandeConfirmationCommunes,
  libelleLie,
  pageDeCommunes,
  questionCommunesNombreuses,
  rangCommune,
} from './liste-communes';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierCommunes(): void {
  attendre(aucuneCommuneChoisie(0), '[APP2-R7] [APP2-R9] aucune ligne choisie → message');
  attendre(!aucuneCommuneChoisie(1), '[APP2-R7] [APP2-R9] une ligne choisie → pas de message');
  attendre(demandeConfirmationCommunes(1000), '[APP2-R8] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationCommunes(999), '[APP2-R8] 999 lignes choisies → pas de question');
  attendre(
    questionCommunesNombreuses(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[APP2-R8] texte de la question',
  );
  attendre(basculerCommune([1, 2], 3, false).join() === '3', 'clic : la seule ligne cliquée');
  attendre(basculerCommune([1, 2], 2, true).join() === '1', 'Ctrl+clic : la ligne choisie est retirée');
  attendre(basculerCommune([1], 2, true).join() === '1,2', 'Ctrl+clic : la ligne est ajoutée');
  attendre(communesChoisiesDansLOrdre([{ IDVITI_COMMUNES: 2 }, { IDVITI_COMMUNES: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
  attendre(rangCommune(5, 3) === 2 && rangCommune(-1, 3) === 0 && rangCommune(0, 0) === -1, 'parcours borné');
  attendre(champsCommuneManquants('', 'Nom'), 'Controle_Fiche_Local : code vide refusé');
  attendre(champsCommuneManquants('C1', ' '), 'Controle_Fiche_Local : nom vide refusé');
  attendre(!champsCommuneManquants('C1', 'Nom'), 'Controle_Fiche_Local : code et nom saisis acceptés');
  attendre(libelleLie(new Map([[1, 'Recette A']]), 1) === 'Recette A' && libelleLie(new Map(), null) === '', 'libellé lié');
  const pages = pageDeCommunes([1, 2, 3, 4, 5], 9, 2);
  attendre(pages.page === 2 && pages.nombrePages === 3 && pages.lignes.join() === '5', 'pagination : page bornée');
  attendre(pageDeCommunes([], 0, 2).lignes.length === 0 && pageDeCommunes([], 0, 2).nombrePages === 1, 'pagination : liste vide');
}
