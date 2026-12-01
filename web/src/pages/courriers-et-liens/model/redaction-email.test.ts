/*
 * Vérification du modèle de la préparation d'un e-mail (docs/origine/fen_redactionemail.md : ControleSaisie,
 * InsererMotCle).
 *
 * Exécuté par l'étape « interface tests » (registre, lanceur de tests web) : tant que vitest n'est pas
 * ajouté à web/ (DECISIONS.md, question L0, option (a)), ce fichier n'est vérifié que par les types ;
 * chaque `verifier…()` lève une erreur au premier cas faux.
 */
import {
  MESSAGE_TABULATIONS,
  SEPARATEUR_5_ESPACES,
  SEPARATEUR_ESPACE,
  estQuestionTabulations,
  filtrerMotsCles,
  insererMotCle,
  remplacerTabulations,
} from './redaction-email';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

/** [COU-R6] question des tabulations reconnue, tabulations remplacées selon le choix */
export function verifierTabulations(): void {
  const titre = '[COU-R6]';
  egal(`${titre} question reconnue`, estQuestionTabulations(MESSAGE_TABULATIONS), true);
  egal(`${titre} autre erreur affichée telle quelle`, estQuestionTabulations('Introuvable'), false);
  egal(`${titre} par un espace`, remplacerTabulations('a\tb\tc', SEPARATEUR_ESPACE), 'a b c');
  egal(`${titre} par 5 espaces`, remplacerTabulations('a\tb', SEPARATEUR_5_ESPACES), 'a     b');
  egal(`${titre} sans tabulation`, remplacerTabulations('abc', SEPARATEUR_ESPACE), 'abc');
}

/** InsererMotCle : le mot-clé remplace la sélection, puis il est sélectionné */
export function verifierInsertion(): void {
  egal('insertion au curseur', insererMotCle('Bonjour ,', 8, 8, '[NOM]'), { valeur: 'Bonjour [NOM],', debut: 8, fin: 13 });
  egal('remplacement de la sélection', insererMotCle('Bonjour X,', 8, 9, '[NOM]'), { valeur: 'Bonjour [NOM],', debut: 8, fin: 13 });
  egal('champ vide', insererMotCle('', 0, 0, '[NOM]'), { valeur: '[NOM]', debut: 0, fin: 5 });
  egal('positions bornées au texte', insererMotCle('ab', 5, 9, '[X]'), { valeur: 'ab[X]', debut: 2, fin: 5 });
}

/** Recherche des mots-clés par libellé ou table */
export function verifierFiltre(): void {
  const lignes = [
    { libelle: 'Nom', motCle: '[NOM]', table: 'APPORTEURS', subdivision: 'Contact' },
    { libelle: 'Campagne', motCle: '[CAMPAGNE]', table: 'CAMPAGNES', subdivision: 'Période' },
  ];
  egal('recherche vide : toutes les lignes', filtrerMotsCles(lignes, ' ').length, 2);
  egal('par libellé, sans casse', filtrerMotsCles(lignes, 'nom').map((l) => l.motCle), ['[NOM]']);
  egal('par table', filtrerMotsCles(lignes, 'campagnes').map((l) => l.motCle), ['[CAMPAGNE]']);
}
