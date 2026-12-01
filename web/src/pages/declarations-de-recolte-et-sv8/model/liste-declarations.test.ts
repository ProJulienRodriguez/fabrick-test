/*
 * Vérification du modèle de la liste des déclarations de récoltes (docs/origine/table_declaration_recolte.md,
 * docs/origine/fiche_declaration_recolte.md). Même convention que les autres tests de pages : vérifié par les types
 * tant que vitest n'est pas ajouté à web/ ; chaque fonction lève une erreur au premier cas faux.
 */
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  SEUIL_SELECTION_LONGUE,
  aucuneLigneChoisie,
  champsObligatoiresManquants,
  deLaCampagne,
  demandeConfirmationSelectionLongue,
  questionSelectionLongue,
  rendementHlHa,
} from './liste-declarations';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** [DEC-R2] [DEC-R4] aucune ligne sélectionnée */
export function verifierAucuneLigne(): void {
  const titre = '[Table_DECLARATION_RECOLTE.Ouvre_Fiche/DEC-R2] [Table_DECLARATION_RECOLTE.Supprimer/DEC-R4] aucune ligne sélectionnée';
  attendre(aucuneLigneChoisie(0), `${titre} — 0 ligne : message`);
  attendre(!aucuneLigneChoisie(1), `${titre} — 1 ligne : pas de message`);
  attendre(MESSAGE_AUCUNE_LIGNE === 'Aucune ligne sélectionnée dans la liste en cours', `${titre} — texte d'origine`);
}

/** [DEC-R3] question à partir de 1 000 fiches */
export function verifierQuestionSelectionLongue(): void {
  const titre = '[Table_DECLARATION_RECOLTE.Ouvre_Fiche/DEC-R3] question à partir de 1 000 fiches';
  attendre(SEUIL_SELECTION_LONGUE === 1000, `${titre} — seuil d'origine`);
  attendre(!demandeConfirmationSelectionLongue(999), `${titre} — 999 fiches : pas de question`);
  attendre(demandeConfirmationSelectionLongue(1000), `${titre} — 1 000 fiches : question (borne incluse)`);
  attendre(
    questionSelectionLongue(1000) ===
      'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    `${titre} — texte d'origine avec le nombre de fiches`,
  );
}

/** Controle_Fiche_Local (l. 16-17) : campagne et apporteur obligatoires */
export function verifierChampsObligatoires(): void {
  const titre = '[Fiche_DECLARATION_RECOLTE.Controle_Fiche_Local] champs * obligatoires';
  attendre(!champsObligatoiresManquants('2025', '100'), `${titre} — campagne et apporteur : accepté`);
  attendre(champsObligatoiresManquants('', '100'), `${titre} — campagne vide : refusé`);
  attendre(champsObligatoiresManquants('0', '100'), `${titre} — campagne 0 : refusé`);
  attendre(champsObligatoiresManquants('2025', ''), `${titre} — apporteur vide : refusé`);
  attendre(MESSAGE_CHAMPS_OBLIGATOIRES === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', `${titre} — texte d'origine`);
}

/** RAD_AFFICHE (Sel_Campagne) et CALCUL_RENDEMENT */
export function verifierCampagneEtRendement(): void {
  const lignes = [{ CAMPAGNE: 2024 }, { CAMPAGNE: 2025 }];
  attendre(deLaCampagne(lignes, 2025, 1).length === 1, 'Sel_Campagne = 1 : campagne en cours seulement');
  attendre(deLaCampagne(lignes, 2025, 2).length === 2, 'Sel_Campagne = 2 : toutes les campagnes');
  attendre(deLaCampagne(lignes, undefined, 1).length === 2, 'campagne en cours inconnue : toutes');
  attendre(rendementHlHa(90, 1.5) === 60, 'CALCUL_RENDEMENT : volume / surface');
  attendre(rendementHlHa(90, 0) === 0, 'CALCUL_RENDEMENT : surface nulle → 0');
}
