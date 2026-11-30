/*
 * Vérification du modèle de la liste et de la fiche des recettes douanes
 * (docs/origine/table_viti_recettes_douanes.md, docs/origine/fiche_viti_recettes_douanes.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierRecettesDouanes()` lève une erreur au premier cas faux.
 */
import {
  aucuneRecetteChoisie,
  basculerRecette,
  champsRecetteManquants,
  demandeConfirmationRecettes,
  rangRecette,
  recettesChoisiesDansLOrdre,
} from './liste-recettes-douanes';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierRecettesDouanes(): void {
  attendre(aucuneRecetteChoisie(0), '[NOM-R7] [NOM-R9] aucune ligne choisie → message');
  attendre(!aucuneRecetteChoisie(1), '[NOM-R7] [NOM-R9] une ligne choisie → pas de message');
  attendre(demandeConfirmationRecettes(1000), '[NOM-R8] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationRecettes(999), '[NOM-R8] 999 lignes choisies → pas de question');
  attendre(champsRecetteManquants('', 'Libellé'), 'Controle_Fiche_Local : code vide → refus');
  attendre(champsRecetteManquants('RD', ' '), 'Controle_Fiche_Local : libellé vide → refus');
  attendre(!champsRecetteManquants('RD', 'Recette'), 'Controle_Fiche_Local : champs saisis → accepté');
  attendre(basculerRecette([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerRecette([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(recettesChoisiesDansLOrdre([{ IDVITI_RECETTES_DOUANES: 2 }, { IDVITI_RECETTES_DOUANES: 1 }], [1, 2]).join(',') === '2,1', 'ordre de la table');
  attendre(rangRecette(5, 3) === 2 && rangRecette(-1, 3) === 0 && rangRecette(0, 0) === -1, 'rang borné');
}
