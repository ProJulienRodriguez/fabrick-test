/*
 * Vérification du modèle de la page Compléments (docs/origine/fen_complements.md, docs/origine/procedures-2.md).
 *
 * Même convention que liste-campagnes.test.ts : tant que vitest n'est pas ajouté à web/, ce fichier n'est
 * vérifié que par les types ; chaque fonction `verifier…()` lève une erreur au premier cas faux.
 */
import type { SysChampsComplementsDefinition } from '../../../entities/sys-champs-complements-definition';
import {
  MESSAGE_DATE,
  MESSAGE_NUMERIQUE,
  MESSAGE_OUI_NON,
  controlerSortie,
  definitionModifiee,
  lignesDeDefinition,
  messageBornes,
  nomObligatoireManquant,
  reinitialiserValeurs,
  verrouillerLignes,
} from './complements';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const DEFINITION: SysChampsComplementsDefinition = {
  IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 7,
  Complement_Numero: 1,
  Table_Lie: 'TABLE_ESSAI',
  Nom_Champ: 'Essai',
  Type_Champ: 3,
  Obligatoire: true,
  Borne_Min: '20250901',
  Borne_Max: '',
};

/** [COM-R277] Nom du champ complémentaire obligatoire */
export function verifierNomObligatoire(): void {
  const titre = '[COM-R277] Nom du champ complémentaire obligatoire';
  const lignes = lignesDeDefinition(DEFINITION, '').map((l) => (l.numero === 1 ? { ...l, valeur: '' } : l));
  const modifiee = definitionModifiee(DEFINITION, lignes, '');
  attendre(modifiee !== null && nomObligatoireManquant(modifiee), `${titre} — nom vide : refus`);
  const nommee = definitionModifiee(DEFINITION, lignesDeDefinition(DEFINITION, ''), '');
  attendre(nommee !== null && !nomObligatoireManquant(nommee), `${titre} — nom saisi : enregistrement`);
}

/** Valeur — Sortie du champ : contrôles et bornes incluses */
export function verifierSortieDuChamp(): void {
  const titre = 'Valeur — Sortie du champ';
  attendre(controlerSortie(3, 'Peut-être', 'TEXTE') === MESSAGE_OUI_NON, `${titre} — ligne 3`);
  attendre(controlerSortie(4, 'abc', 'TEXTE') === MESSAGE_NUMERIQUE, `${titre} — ligne 4 non numérique`);
  attendre(controlerSortie(4, '1', 'TEXTE') === null && controlerSortie(4, '50', 'TEXTE') === null, `${titre} — ligne 4 bornes incluses`);
  attendre(controlerSortie(4, '51', 'TEXTE') === messageBornes(1, 50), `${titre} — ligne 4 au-delà de 50`);
  attendre(controlerSortie(6, '0', 'NOMBRE') === messageBornes(1, 8), `${titre} — ligne 6 sous 1`);
  attendre(controlerSortie(7, '0', 'NOMBRE') === null && controlerSortie(7, '11', 'NOMBRE') === messageBornes(0, 10), `${titre} — ligne 7`);
  attendre(controlerSortie(8, '31/02/2025', 'DATE') === MESSAGE_DATE, `${titre} — ligne 8 date invalide`);
  attendre(controlerSortie(8, '29/02/2024', 'DATE') === null && controlerSortie(9, '', 'DATE') === null, `${titre} — ligne 8 et 9 date valide ou vide`);
  attendre(controlerSortie(9, 'x', 'NOMBRE') === MESSAGE_NUMERIQUE, `${titre} — ligne 9 non numérique`);
}

/** Verrouille_Ligne, Reinitialise_Valeur_Par_Defaut et conversion des dates */
export function verifierLignes(): void {
  const titre = 'Verrouille_Ligne';
  const lignes = lignesDeDefinition(DEFINITION, '');
  attendre(lignes.length === 14, `${titre} — 14 lignes avec la gestion par campagne`);
  attendre(lignes[7].valeur === '01/09/2025' && lignes[7].choix && !lignes[7].grisee, `${titre} — borne de date affichée, calendrier`);
  attendre(lignes[3].grisee && lignes[10].grisee, `${titre} — lignes 4 et 11 grisées pour une date`);
  attendre(lignes[13].grisee, `${titre} — ligne 14 grisée si la ligne 13 vaut Non`);
  const texte = verrouillerLignes(lignes.map((l) => (l.numero === 2 ? { ...l, valeur: 'TEXTE' } : l)), '');
  attendre(!texte[3].grisee && texte[7].grisee && !texte[7].choix, `${titre} — type texte`);
  const defauts = reinitialiserValeurs(texte);
  attendre(defauts[3].valeur === '50' && defauts[4].valeur === 'Aucune', 'Reinitialise_Valeur_Par_Defaut — type texte');
  const modifiee = definitionModifiee(DEFINITION, lignes, 'Commentaire');
  attendre(modifiee?.Borne_Min === '20250901' && modifiee.Type_Champ === 3 && modifiee.Commentaire === 'Commentaire', 'Enregistre_Ligne_Table_Configurations — colonnes');
}
