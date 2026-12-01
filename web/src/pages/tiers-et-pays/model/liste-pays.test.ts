/*
 * Vérification du modèle de la liste et de la fiche des pays (docs/origine/table_pays.md, docs/origine/fiche_pays.md).
 * Même forme que liste-communes.test.ts : `verifierPays()` lève une erreur au premier cas faux.
 */
import {
  aucunPaysChoisi,
  basculerPays,
  demandeConfirmationPays,
  pageDePays,
  paysChoisisDansLOrdre,
  questionPaysNombreux,
  rangPays,
} from './liste-pays';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierPays(): void {
  attendre(aucunPaysChoisi(0), '[TIE-R12] [TIE-R14] aucune ligne choisie → message');
  attendre(!aucunPaysChoisi(1), '[TIE-R12] [TIE-R14] une ligne choisie → pas de message');
  attendre(demandeConfirmationPays(1000), '[TIE-R13] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationPays(999), '[TIE-R13] 999 lignes choisies → pas de question');
  attendre(
    questionPaysNombreux(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[TIE-R13] texte de la question',
  );
  attendre(basculerPays([1, 2], 3, false).join() === '3', 'clic : la seule ligne cliquée');
  attendre(basculerPays([1, 2], 2, true).join() === '1', 'Ctrl+clic : la ligne choisie est retirée');
  attendre(basculerPays([1], 2, true).join() === '1,2', 'Ctrl+clic : la ligne est ajoutée');
  attendre(paysChoisisDansLOrdre([{ IDPAYS: 2 }, { IDPAYS: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
  attendre(rangPays(5, 3) === 2 && rangPays(-1, 3) === 0 && rangPays(0, 0) === -1, 'parcours borné');
  const pages = pageDePays([1, 2, 3, 4, 5], 9, 2);
  attendre(pages.page === 2 && pages.nombrePages === 3 && pages.lignes.join() === '5', 'pagination : page bornée');
}
