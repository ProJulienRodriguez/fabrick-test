/*
 * Vérification du modèle de la page « Champs complémentaires » (docs/origine/fen_liste_complements.md,
 * docs/origine/procedures.md : Renvoyer_Liste_Champs_Complementaires, RemplirTabAssoCC, DonneNomColonne).
 *
 * Même mode que les autres tests du lot : tant que vitest n'est pas ajouté à web/ (DECISIONS.md, question
 * L0, option (a)), ce fichier n'est vérifié que par les types ; chaque fonction lève une erreur au premier
 * cas faux.
 */
import {
  basculerLigne,
  colonnesDesDefinitions,
  definitionsDeLaTable,
  enregistrementsSelectionnes,
  lignesCherchees,
  lignesDesValeurs,
  natureDuType,
  nombreAffiche,
  nomColonne,
  valeurBooleenne,
  valeurRelue,
} from './liste-complements';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const DEFINITIONS = [
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 12, Complement_Numero: 2, Table_Lie: 'TABLE_A', Nom_Champ: 'Deuxième', Type_Champ: 2 },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 11, Complement_Numero: 1, Table_Lie: 'TABLE_A', Nom_Champ: 'Premier', Type_Champ: 1 },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 13, Complement_Numero: 3, Table_Lie: 'TABLE_A', Nom_Champ: 'Zone libre 1', Type_Champ: 1 },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 21, Complement_Numero: 1, Table_Lie: 'TABLE_B', Nom_Champ: 'Autre table', Type_Champ: 3 },
];

/** Renvoyer_Liste_Champs_Complementaires : table, sans « Zone libre », par Complement_Numero. */
export function verifierDefinitionsDeLaTable(): void {
  const titre = 'Renvoyer_Liste_Champs_Complementaires';
  const retenues = definitionsDeLaTable(DEFINITIONS, 'TABLE_A');
  attendre(retenues.map((d) => d.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION).join(',') === '11,12', `${titre} — table, sans zone libre, triées`);
  attendre(nomColonne(11) === 'COL_CC_11', `${titre} — DonneNomColonne`);
  const colonnes = colonnesDesDefinitions(retenues);
  attendre(colonnes[0].libelle === 'Premier' && colonnes[0].nature === 'texte', `${titre} — libellé et texte`);
  attendre(colonnes[1].nature === 'nombre', `${titre} — numérique`);
}

/** CreerTableChampsComple : type du champ → type de rubrique → saisie de la colonne. */
export function verifierNatureDuType(): void {
  const titre = 'CreerTableChampsComple';
  attendre(natureDuType(1) === 'texte', `${titre} — 1 texte`);
  attendre(natureDuType(2) === 'nombre', `${titre} — 2 numérique`);
  attendre(natureDuType(3) === 'date', `${titre} — 3 date`);
  attendre(natureDuType(4) === 'texte', `${titre} — 4 choix`);
  attendre(natureDuType(27) === 'booleen', `${titre} — 27 interrupteur`);
  attendre(nombreAffiche('0') === null && nombreAffiche('12,5') === 12.5, `${titre} — vide si zéro`);
  attendre(valeurBooleenne('1') && !valeurBooleenne('0') && !valeurBooleenne(''), `${titre} — interrupteur`);
}

/** RemplirTabAssoCC et affichage d'une ligne : campagne, regroupement par fiche, relecture de la valeur. */
export function verifierLignesDesValeurs(): void {
  const titre = 'RemplirTabAssoCC';
  const retenues = definitionsDeLaTable(DEFINITIONS, 'TABLE_A');
  const lignes = lignesDesValeurs(
    [
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 12, IdEnrLie: 7, Valeur: '3', Campagne: 2024 },
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 11, IdEnrLie: 7, Valeur: 'a=b', Campagne: 2024 },
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 11, IdEnrLie: 5, Valeur: 'x\r\ny', Campagne: 2024 },
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 11, IdEnrLie: 9, Valeur: 'autre campagne', Campagne: 2023 },
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 13, IdEnrLie: 8, Valeur: 'zone libre', Campagne: 2024 },
      { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 11, IdEnrLie: 0, Valeur: 'sans fiche', Campagne: 2024 },
    ],
    retenues,
    2024,
  );
  attendre(lignes.map((l) => l.id).join(',') === '5,7', `${titre} — fiches de la campagne, par IdEnrLie`);
  attendre(lignes[1].valeurs.COL_CC_11 === 'a' && lignes[1].valeurs.COL_CC_12 === '3', `${titre} — valeur coupée au « = »`);
  attendre(valeurRelue('x\r\ny') === 'x', `${titre} — valeur coupée au retour à la ligne`);
  attendre(lignesCherchees(lignes, '3').map((l) => l.id).join(',') === '7', `${titre} — recherche`);
  attendre(enregistrementsSelectionnes(lignes, [7, 5]) === '5|7', 'Donne_Enregistrement_Selectionnes — ordre de la liste');
  attendre(enregistrementsSelectionnes(lignes, []) === '', 'Donne_Enregistrement_Selectionnes — sans sélection');
  attendre(basculerLigne([5], 7, true).join(',') === '5,7' && basculerLigne([5, 7], 7, true).join(',') === '5' && basculerLigne([5], 7, false).join(',') === '7', 'Sélection');
}
