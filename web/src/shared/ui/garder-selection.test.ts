/*
 * Vérification de la décision « Garder » du gabarit de liste (WCP2_CWDTable.Garde_Filtre). Même convention que
 * pages/parametrage/model/liste-campagnes.test.ts : vérifié par les types tant que vitest n'est pas ajouté à web/ ;
 * chaque fonction lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE_A_GARDER,
  ONGLET_DONNEES,
  SEUIL_GARDER_LONG,
  actionsQuestionGarder,
  deciderGarder,
  repondreGarder,
} from './garder-selection';

const ONGLET_SELECTION = 2;

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** [COM-R320] onglet des données, aucune ligne sélectionnée : message d'origine */
export function verifierGarderSansLigne(): void {
  const titre = '[COM-R320] onglet des données, 0 ligne : « Aucune ligne sélectionnée dans la liste en cours »';
  const decision = deciderGarder(ONGLET_DONNEES, 0);
  attendre(decision.nature === 'erreur' && decision.message === 'Aucune ligne sélectionnée dans la liste en cours', titre);
  attendre(AUCUNE_LIGNE_A_GARDER === 'Aucune ligne sélectionnée dans la liste en cours', `${titre} — texte d'origine`);
}

/** [COM-R321] onglet des données, 999 lignes : gardées sans question */
export function verifierGarder999Lignes(): void {
  const titre = '[COM-R321] onglet des données, 999 lignes : gardées sans question';
  attendre(SEUIL_GARDER_LONG === 1000, `${titre} — seuil d'origine`);
  attendre(deciderGarder(ONGLET_DONNEES, 999).nature === 'garder', titre);
  attendre(deciderGarder(ONGLET_DONNEES, 1).nature === 'garder', `${titre} — 1 ligne`);
}

/** [COM-R321] onglet des données, 1000 lignes, réponse Garder : lignes gardées */
export function verifierGarder1000LignesGarder(): void {
  const titre = '[COM-R321] onglet des données, 1000 lignes, réponse « Garder » : lignes gardées';
  const decision = deciderGarder(ONGLET_DONNEES, 1000);
  attendre(decision.nature === 'question', `${titre} — question (borne incluse)`);
  if (decision.nature !== 'question') return;
  attendre(
    decision.question === 'Vous avez demandé à garder 1000 ligne(s). Cette opération peut être relativement longue.',
    `${titre} — texte d'origine`,
  );
  attendre(decision.reponses.join('|') === 'Garder|Ne pas garder', `${titre} — réponses d'origine`);
  attendre(repondreGarder('Garder') === 'garder', titre);
  let suite = '';
  actionsQuestionGarder((s) => { suite = s; }).find((a) => a.libelle === 'Garder')?.onClick();
  attendre(suite === 'garder', `${titre} — bouton du dialogue`);
}

/** [COM-R321] onglet des données, 1000 lignes, réponse Ne pas garder : abandon sans rien copier */
export function verifierGarder1000LignesNePasGarder(): void {
  const titre = '[COM-R321] onglet des données, 1000 lignes, réponse « Ne pas garder » : abandon sans rien copier';
  attendre(deciderGarder(ONGLET_DONNEES, 1000).nature === 'question', `${titre} — question`);
  attendre(repondreGarder('Ne pas garder') === 'abandon', titre);
  let suite = '';
  actionsQuestionGarder((s) => { suite = s; }).find((a) => a.libelle === 'Ne pas garder')?.onClick();
  attendre(suite === 'abandon', `${titre} — bouton du dialogue`);
}

/** [COM-R322] onglet de sélection, aucune ligne sélectionnée dans la grille de sélection : même message */
export function verifierGarderOngletSelectionVide(): void {
  const titre = '[COM-R322] onglet de sélection vide : « Aucune ligne sélectionnée dans la liste en cours »';
  const decision = deciderGarder(ONGLET_SELECTION, 0);
  attendre(decision.nature === 'erreur' && decision.message === AUCUNE_LIGNE_A_GARDER, titre);
  attendre(deciderGarder(ONGLET_SELECTION, 1500).nature === 'garder', `${titre} — pas de question sur l'onglet de sélection`);
}
