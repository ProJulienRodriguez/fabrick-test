/*
 * Vérification du modèle de la fiche « Ligne de journal de bord » (docs/origine/fiche_journaldebord.md).
 * Même convention que liste-journal-de-bord.test.ts : vérifié par les types tant que vitest n'est pas
 * ajouté à web/ ; chaque fonction lève une erreur au premier cas faux.
 */
import { actionManquante, dateHeureLocale, ligneCreation, saisieActive, valeursCreation } from './ligne-journal-de-bord';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const OUVERTURE = new Date(2026, 0, 1, 12, 5, 9);

/** [PAR-R7] Action obligatoire en création seulement */
export function verifierActionObligatoire(): void {
  const titre = '[PAR-R7] Valider : « Action obligatoire » en création sans action';
  const vide = valeursCreation(OUVERTURE);
  attendre(actionManquante(true, vide), `${titre} (création, action vide)`);
  attendre(!actionManquante(true, { ...vide, Libelle_Action: 'Essai' }), `${titre} (création, action saisie)`);
  attendre(!actionManquante(false, vide), `${titre} (modification : pas de contrôle)`);
}

/** Fin d'initialisation en création : date du poste et étape « M » */
export function verifierOuvertureCreation(): void {
  const valeurs = valeursCreation(OUVERTURE);
  attendre(dateHeureLocale(OUVERTURE) === '2026-01-01T12:05:09', 'date et heure du poste');
  attendre(valeurs.DateHeureLocale === '2026-01-01T12:05:09' && valeurs.Etape === 'M', 'valeurs de création');
  attendre(saisieActive(true, valeurs), 'saisie active en création');
  attendre(!saisieActive(false, { ...valeurs, Etape: 'P' }), 'ligne non manuelle grisée');
}

/** Saisie_Manuelle : seuls l'action, les divers, le chemin et le commentaire sont écrits, étape « M » */
export function verifierLigneCreation(): void {
  const ligne = ligneCreation({ ...valeursCreation(OUVERTURE), Libelle_Action: 'Essai', Etape: 'X', NumAction: '4' });
  attendre(ligne.Libelle_Action === 'Essai' && ligne.Etape === 'M', 'action et étape « M »');
  attendre(!('NumAction' in ligne), 'n° d\'action attribué à l\'enregistrement');
}
