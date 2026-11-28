/*
 * Socle d'interface : composants communs à tous les écrans, sur les classes du kit des maquettes.
 * Un écran les utilise et ne les recrée jamais ; un composant qui manque se demande au lead front.
 */
export { default as Dialogue } from './Dialogue';
export { default as DialogueSaisie } from './DialogueSaisie';
export { default as EnTetePage } from './EnTetePage';
export { default as LienEvitement } from './LienEvitement';
export { default as Message } from './Message';
export { default as QuestionOuiNon } from './QuestionOuiNon';
export { default as DialogueMessage } from './DialogueMessage';
export { default as DialogueFormulaire } from './DialogueFormulaire';
export { default as DialogueSelection } from './DialogueSelection';
export { default as DialogueCalendrier } from './DialogueCalendrier';
export type { ActionDialogue, BaseDialogue, ChampDialogue } from './dialogues';
export { formatDate, formatMontant, formatNombre } from './format';
