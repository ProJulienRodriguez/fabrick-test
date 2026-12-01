/*
 * Vérification du modèle de la page « Compléments » (docs/origine/fen_liste_complements_libre.md :
 * Modifier, AfficherBoutonPrincipale).
 *
 * Même mode que les autres tests du lot : tant que vitest n'est pas ajouté à web/ (DECISIONS.md, question
 * L0, option (a)), ce fichier n'est vérifié que par les types ; chaque fonction lève une erreur au premier
 * cas faux.
 */
import { MESSAGE_FICHE_DEJA_OUVERTE, libelleBoutonPrincipal, suiteModifier } from './liste-complements-libre';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** [PAR-R6] Modifier : fiche déjà ouverte → question d'origine ; sans sélection, rien. */
export function verifierRegleParR6(): void {
  const titre = '[PAR-R6] Modifier';
  attendre(suiteModifier('', false) === 'rien' && suiteModifier('', true) === 'rien', `${titre} — sans sélection, rien`);
  attendre(suiteModifier('12|14', false) === 'ouvrir', `${titre} — fiche fermée, elle s'ouvre`);
  attendre(suiteModifier('12', true) === 'deja-ouverte', `${titre} — fiche déjà ouverte, question`);
  attendre(MESSAGE_FICHE_DEJA_OUVERTE === 'Une fiche relative a cette liste est déjà ouverte.', `${titre} — message d'origine`);
}

/** AfficherBoutonPrincipale : libellé du bouton selon le mode d'affichage. */
export function verifierLibelleBoutonPrincipal(): void {
  const titre = 'AfficherBoutonPrincipale';
  attendre(libelleBoutonPrincipal('Visu') === 'Visualiser', `${titre} — Visu`);
  attendre(libelleBoutonPrincipal('Modif') === 'Modifier' && libelleBoutonPrincipal('') === 'Modifier', `${titre} — autre mode`);
}
