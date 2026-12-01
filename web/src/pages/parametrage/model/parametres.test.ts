/*
 * Tests du modèle de la page « Paramètres » (model/parametres.ts).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que ecriture-parametre.test.ts) : ce
 * fichier est vérifié par les types ; `verifierParametres()` lève une erreur au premier cas faux.
 */
import {
  chaineVersDate,
  construireLignes,
  controleSaisie,
  couleurVersHexa,
  dateVersChaine,
  hexaVersCouleur,
  noterModification,
  questionEnregistrement,
  selecteurDe,
  tableauValeursPossibles,
  valeurAffichee,
  valeurLue,
} from './parametres';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierParametres(): void {
  // Charge_Table_Parametres : sélecteur selon la liste des valeurs possibles.
  attendre(selecteurDe('SelectImpr', 'T') === 'imprimante', 'Image — imprimante');
  attendre(selecteurDe('', 'D') === 'date', 'Image — calendrier pour une date');
  attendre(selecteurDe('Oui(1)|Non(0)', 'B') === 'liste', 'Image — liste de valeurs');
  attendre(selecteurDe('', 'T') === 'aucun', 'Image — saisie libre');

  // Parametre_Renvoie_Tableau_Liste_Valeurs_Possibles et Parametre_Renvoie_Valeur_Affichee.
  const liste = tableauValeursPossibles('Oui(1)|Non(0)');
  attendre(liste.length === 2 && liste[1].affichee === 'Non' && liste[1].memorisee === '0', 'liste fixe');
  attendre(valeurAffichee('B', 'Oui(1)|Non(0)', '1') === 'Oui', 'valeur affichée d’une liste');
  attendre(dateVersChaine('20250901') === '01/09/2025' && chaineVersDate('01/09/2025') === '20250901', 'dates');

  // Valeur — sortie du champ.
  attendre(controleSaisie('D', '31/02/2025') === 'Date non valide', 'Valeur — « Date non valide »');
  attendre(controleSaisie('N', 'abc') === 'Numérique non valide', 'Valeur — « Numérique non valide »');
  attendre(controleSaisie('N', '4,5') === null, 'Valeur — numérique avec virgule accepté');

  // Parametre_Lit (provisoire) : ligne sans utilisateur de campagne 0, sinon valeur par défaut.
  const definition = { IDSYS_PARAMS_DEFINITIONS: 1, Famille: 'F', Clef: 'C', Type_De_Parametre: 'G', Niveau_De_Deploiement: 1, Valeur_Par_Defaut: 'D' };
  attendre(valeurLue(definition, [{ IDSYS_PARAMS_DEFINITIONS: 1, Utilisateurs: '', Campagne: 0, Valeur: 'V' }]) === 'V', 'lecture de la valeur');
  attendre(valeurLue(definition, []) === 'D', 'valeur par défaut sans ligne');
  attendre(construireLignes([definition, { ...definition, IDSYS_PARAMS_DEFINITIONS: 2, Clef: 'S', Parametre_Systeme: true }], [], '').length === 1, 'paramètre système masqué');

  // Enregistre_Ligne_Table_Parametres et Valide_Enregistrement_Parametres.
  const notees = noterModification(noterModification([], { famille: 'F', clef: 'C', valeur: '1' }), { famille: 'F', clef: 'C', valeur: '2' });
  attendre(notees.length === 1 && notees[0].valeur === '2', 'une modification remplace la précédente');
  attendre(questionEnregistrement(2) === "Confirmez vous l'enregistrement des  2 paramètre(s) modifié(es) ?", 'question d’origine');

  attendre(hexaVersCouleur(couleurVersHexa('42495')) === '42495', 'couleur aller-retour');
}
