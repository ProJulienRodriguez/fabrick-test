/*
 * Vérification du modèle de la liste des apporteurs (docs/origine/table_apporteurs.md, Ouvre_Fiche).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce fichier
 * est vérifié par les types ; `verifierListeApporteurs()` lève une erreur au premier cas faux et s'enveloppera dans un
 * cas de test quand le lanceur existera.
 */
import { SEUIL_LIGNES_NOMBREUSES, questionSelectionNombreuse } from './liste-apporteurs';

function verifier(condition: boolean, cas: string): void {
  if (!condition) throw new Error(`Cas faux : ${cas}`);
}

/** [APP2-R14] question posée à partir de 1 000 lignes choisies (borne incluse), jamais en dessous. */
export function verifierListeApporteurs(): void {
  verifier(SEUIL_LIGNES_NOMBREUSES === 1000, '[APP2-R14] seuil de 1 000 lignes');
  verifier(questionSelectionNombreuse(999, '999') === null, '[APP2-R14] 999 lignes : aucune question');
  verifier(questionSelectionNombreuse(1, '1') === null, '[APP2-R14] une ligne : aucune question');
  verifier(
    questionSelectionNombreuse(1000, '1 000') ===
      'Vous avez demandé à passer en modification sur 1 000 fiche(s). Cette opération peut être relativement longue.',
    '[APP2-R14] 1 000 lignes : question posée (borne incluse)',
  );
  verifier(questionSelectionNombreuse(1004, '1 004') !== null, '[APP2-R14] plus de 1 000 lignes : question posée');
}
