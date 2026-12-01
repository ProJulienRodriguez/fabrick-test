/*
 * Vérification du modèle de la liste et de la fiche des textes courriers (docs/origine/table_texte_courrier.md,
 * docs/origine/fiche_texte_courrier.md). Même convention que liste-liens-internet.test.ts : chaque `verifier…()`
 * lève une erreur au premier cas faux.
 */
import { CHAMPS_OBLIGATOIRES_TEXTE, champsTexteManquants, idTexte, libelleNombreTextes, trierTextes } from './liste-textes-courriers';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

const LIGNES = [
  { IDTEXTE_COURRIER: 3, CODE: 'C', LIBELLE: 'Trois' },
  { IDTEXTE_COURRIER: 1, CODE: 'A', LIBELLE: 'Un' },
  { IDTEXTE_COURRIER: 2, CODE: 'B', LIBELLE: 'Deux' },
];

/** Tri par identifiant croissant, sans modifier les lignes lues */
export function verifierTri(): void {
  egal('tri', trierTextes(LIGNES).map(idTexte), [1, 2, 3]);
  egal('copie', LIGNES.map(idTexte), [3, 1, 2]);
}

/** Controle_Fiche_Local : code et libellé obligatoires, texte facultatif */
export function verifierChampsObligatoires(): void {
  egal('message', CHAMPS_OBLIGATOIRES_TEXTE, 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.');
  egal('complet', champsTexteManquants('TC1', 'Relance'), false);
  egal('code', champsTexteManquants(' ', 'Relance'), true);
  egal('libellé', champsTexteManquants('TC1', ''), true);
}

/** Libellé de la somme */
export function verifierSomme(): void {
  egal('somme', [libelleNombreTextes(1, '1'), libelleNombreTextes(2, '2')], ['1 texte', '2 textes']);
}
