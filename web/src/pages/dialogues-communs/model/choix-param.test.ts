/*
 * Test de Fen_Choix_Param (docs/origine/composant_champs_complementaires-fen_choix_param.md) : fin
 * d'initialisation et fermeture de la fenêtre.
 *
 * À reprendre : l'interface (web/) n'a pas de lanceur de tests (même hypothèse que
 * pages/socle/model/logo-du-jour.test.ts, ADR-08) : ce fichier est vérifié par les types ; il suffira
 * d'envelopper `verifierChoixParam()`, qui lève une erreur au premier cas faux, dans un cas de test.
 */
import { decouperListe, fermeAOuverture, lireParametres, rangPreselectionne, retourApresQuestion, retourSansChoix } from './choix-param';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

export function verifierChoixParam(): void {
  egal('liste découpée sur « ; »', decouperListe('Rouge;Vert;Bleu'), ['Rouge', 'Vert', 'Bleu']);
  egal('lecture arrêtée à la première sous-chaîne vide', decouperListe('Rouge;;Bleu'), ['Rouge']);
  egal('liste vide', decouperListe(''), []);

  egal('valeur présente : présélectionnée', rangPreselectionne(['Rouge', 'Vert'], 'Vert'), [1]);
  egal('valeur absente : aucune sélection', rangPreselectionne(['Rouge', 'Vert'], 'Noir'), []);
  egal('valeur vide : aucune sélection', rangPreselectionne(['Rouge', 'Vert'], ''), []);

  egal('sListe transmise vide : la fenêtre se ferme', fermeAOuverture({ sListe: '' }), true);
  egal('sListe transmise : la fenêtre reste ouverte', fermeAOuverture({ sListe: 'Rouge' }), false);
  egal('ouverte sans appelant : la fenêtre reste ouverte', fermeAOuverture({}), false);

  egal('paramètres par défaut', lireParametres({}), { sListe: '', sValeur: '', bAutoriseSuppression: false });

  egal('fermeture sans valeur initiale', retourSansChoix({ sListe: 'A', sValeur: '', bAutoriseSuppression: true }), { valeur: '' });
  egal('fermeture, suppression non autorisée : valeur initiale', retourSansChoix({ sListe: 'A', sValeur: 'A', bAutoriseSuppression: false }), { valeur: 'A' });
  egal('fermeture, suppression autorisée : question', retourSansChoix({ sListe: 'A', sValeur: 'A', bAutoriseSuppression: true }), 'question');
  egal('« Supprimer » : valeur vide', retourApresQuestion(true, 'A'), '');
  egal('« Ne pas supprimer » : valeur initiale', retourApresQuestion(false, 'A'), 'A');
}
