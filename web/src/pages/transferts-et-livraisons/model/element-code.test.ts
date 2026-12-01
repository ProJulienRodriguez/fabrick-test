/*
 * Vérification du modèle de liste à code saisissable (même convention que contrat.test.ts : vérifié par les types tant
 * que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import { codeDe, elementDuCode, parLibelle, texte, type ElementCode } from './element-code';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const LISTE: ElementCode[] = [
  { id: '2', code: 'B12', libelle: 'Site B' },
  { id: '1', code: 'A01', libelle: 'Site A' },
];

/** Positionne_Code, Saisie_MC › Sortie du champ, tri des listes */
export function verifierElementCode(): void {
  attendre(codeDe(LISTE, '1') === 'A01', 'code de l’élément choisi');
  attendre(codeDe(LISTE, '9') === '', 'élément inconnu : code vide');
  attendre(elementDuCode(LISTE, ' a01 ')?.id === '1', 'code saisi retrouvé sans casse ni espaces');
  attendre(elementDuCode(LISTE, '') === undefined, 'code vide : aucun élément');
  attendre(elementDuCode(LISTE, 'Z99') === undefined, 'code inconnu : aucun élément');
  attendre([...LISTE].sort(parLibelle)[0].id === '1', 'tri par libellé');
  attendre(texte(null) === '' && texte(undefined) === '' && texte(12) === '12', 'texte d’une valeur absente : vide');
}
