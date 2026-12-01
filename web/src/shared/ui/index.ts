/*
 * Socle d'interface : composants communs à tous les écrans, sur les classes du kit des maquettes.
 * Un écran les utilise et ne les recrée jamais ; un composant qui manque se demande au lead front.
 * Les éléments simples du kit (Bouton, Badge, Repli, Grille…) sont dans shared/ds.
 */

// Dialogues
export { default as Dialogue } from './Dialogue';
export { default as DialogueSaisie } from './DialogueSaisie';
export { default as QuestionOuiNon } from './QuestionOuiNon';
export { default as DialogueMessage } from './DialogueMessage';
export { default as DialogueFormulaire } from './DialogueFormulaire';
export { default as DialogueSelection } from './DialogueSelection';
export { default as DialogueCalendrier } from './DialogueCalendrier';
export type { ActionDialogue, BaseDialogue, ChampDialogue } from './dialogues';

// Messages
export { default as Message } from './Message';
export { default as MessagesEcran } from './MessagesEcran';
export type { MessageDocumente, NatureMessage } from './MessagesEcran';

// Disposition de la page
export { default as LienEvitement } from './LienEvitement';
export { default as FilArianePage } from './FilArianePage';
export type { EtapeAriane } from './FilArianePage';
export { default as EnTetePage } from './EnTetePage';
export { default as SoclePage } from './SoclePage';
export type { TotalSocle } from './SoclePage';
export { default as CarteSection } from './CarteSection';
export { default as Cartouche } from './Cartouche';
export { default as EtapesParcours } from './EtapesParcours';
export { default as ListeNavigation } from './ListeNavigation';
export type { LienEcran } from './ListeNavigation';

// Actions
export { default as BoutonAction } from './BoutonAction';
export { default as MenuActions } from './MenuActions';
export { default as BoutonSelectionner } from './BoutonSelectionner';

// Champs et valeurs
export { ChampListe, ChampSaisie, ChampZoneTexte, MentionObligatoire } from './ChampsFormulaire';
export type { OptionListe } from './ChampsFormulaire';
export { EtatOuiNon, ValeurAffichee } from './Valeurs';

// Tableaux et indicateurs
export { default as TableauDonnees } from './TableauDonnees';
export type { ColonneTableau } from './TableauDonnees';
export { default as Pagination } from './Pagination';
export { default as IndicateurChiffre } from './IndicateurChiffre';

// Gabarit de liste : « Garder » (WCP2_CWDTable.Garde_Filtre, [COM-R320] à [COM-R322])
export {
  AUCUNE_LIGNE_A_GARDER,
  ONGLET_DONNEES,
  REPONSE_GARDER,
  REPONSE_NE_PAS_GARDER,
  SEUIL_GARDER_LONG,
  actionsQuestionGarder,
  deciderGarder,
  questionGarder,
  repondreGarder,
} from './garder-selection';
export type { DecisionGarder, OngletGarder, ReponseGarder } from './garder-selection';

// Formats
export { dateIso, formatDate, formatDateHeure, formatMontant, formatNombre } from './format';
