/*
 * Vérification du modèle de la liste et de la fiche des liens internets (docs/origine/table_lien_internet.md,
 * docs/origine/fiche_lien_internet.md). Même convention que liste-envois-courriels.test.ts : vérifié par les types ;
 * chaque `verifier…()` lève une erreur au premier cas faux.
 */
import { MESSAGE_AUCUNE_LIGNE, basculerSelection, demandeConfirmationSelectionLongue, questionSelectionLongue } from './liste-envois-courriels';
import { CHAMPS_OBLIGATOIRES_LIEN, champsLienManquants, idLien, libelleNombreLiens, rangBorne, trierLiens, typesDeLien } from './liste-liens-internet';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

const LIGNES = [
  { IDLIEN_INTERNET: 3, IDTypeLien: 2, Libelle_TypeLien: 'Mail', Famille: 'B', Designation: 'C', Adresse: 'c' },
  { IDLIEN_INTERNET: 1, IDTypeLien: 1, Libelle_TypeLien: 'Site', Famille: 'A', Designation: 'A', Adresse: 'a' },
  { IDLIEN_INTERNET: 2, IDTypeLien: 1, Libelle_TypeLien: 'Site', Famille: 'A', Designation: 'B', Adresse: 'b' },
];

/** [COU-R8] et [COU-R10] : aucune ligne choisie (Ctrl+clic retire la ligne) → message d'origine mot pour mot */
export function verifierAucuneLigne(): void {
  egal('message', MESSAGE_AUCUNE_LIGNE, 'Aucune ligne sélectionnée dans la liste en cours');
  egal('retrait', basculerSelection([1], 1, true), []);
}

/** [COU-R9] : seuil de 1000 inclus (999 sans question, 1000 avec) */
export function verifierSelectionLongue(): void {
  egal('999', demandeConfirmationSelectionLongue(999), false);
  egal('1000', demandeConfirmationSelectionLongue(1000), true);
  egal('question', questionSelectionLongue(1100), 'Vous avez demandé à passer en modification sur 1100 fiche(s). Cette opération peut être relativement longue.');
}

/** Tri par identifiant croissant, sans modifier les lignes lues */
export function verifierTri(): void {
  egal('tri', trierLiens(LIGNES).map(idLien), [1, 2, 3]);
  egal('copie', LIGNES.map(idLien), [3, 1, 2]);
}

/** Controle_Fiche_Local : famille, désignation et adresse obligatoires */
export function verifierChampsObligatoires(): void {
  egal('message', CHAMPS_OBLIGATOIRES_LIEN, 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.');
  egal('complet', champsLienManquants('Douanes', 'Portail', 'https://portail.exemple'), false);
  egal('famille', champsLienManquants(' ', 'Portail', 'https://portail.exemple'), true);
  egal('désignation', champsLienManquants('Douanes', '', 'https://portail.exemple'), true);
  egal('adresse', champsLienManquants('Douanes', 'Portail', ''), true);
}

/** Parcours borné, types de lien distincts et libellé de la somme */
export function verifierParcoursEtTypes(): void {
  egal('vide', rangBorne(0, 0), -1);
  egal('avant', rangBorne(-1, 3), 0);
  egal('après', rangBorne(5, 3), 2);
  egal('types', typesDeLien(LIGNES), [
    { id: 1, libelle: 'Site' },
    { id: 2, libelle: 'Mail' },
  ]);
  egal('somme', [libelleNombreLiens(1, '1'), libelleNombreLiens(2, '2')], ['1 lien', '2 liens']);
}
