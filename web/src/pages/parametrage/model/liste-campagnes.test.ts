/*
 * Vérification du modèle de la liste des campagnes (docs/origine/table_campagnes.md, Ouvre_Fiche).
 *
 * Exécuté par l'étape « interface tests » (registre, lanceur de tests web) : tant que vitest n'est pas
 * ajouté à web/ (DECISIONS.md, question L0, option (a)), ce fichier n'est vérifié que par les types ;
 * `verifierQuestionSelectionLongue()` lève une erreur au premier cas faux.
 */
import {
  SEUIL_SELECTION_LONGUE,
  demandeConfirmationSelectionLongue,
  questionSelectionLongue,
} from './liste-campagnes';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** [Liste des campagnes.Ouvre_Fiche/PAR-R10] question à partir de 1 000 fiches */
export function verifierQuestionSelectionLongue(): void {
  const titre = '[Table_CAMPAGNES.Ouvre_Fiche/PAR-R10] question à partir de 1 000 fiches';
  attendre(SEUIL_SELECTION_LONGUE === 1000, `${titre} — seuil d'origine`);
  attendre(!demandeConfirmationSelectionLongue(1), `${titre} — 1 fiche : pas de question`);
  attendre(!demandeConfirmationSelectionLongue(999), `${titre} — 999 fiches : pas de question`);
  attendre(demandeConfirmationSelectionLongue(1000), `${titre} — 1 000 fiches : question (borne incluse)`);
  attendre(demandeConfirmationSelectionLongue(1001), `${titre} — 1 001 fiches : question`);
  attendre(
    questionSelectionLongue(1000) ===
      'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    `${titre} — texte d'origine avec le nombre de fiches`,
  );
}
