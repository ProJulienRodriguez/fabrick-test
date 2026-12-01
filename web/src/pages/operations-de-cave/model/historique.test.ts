/*
 * Vérification de l'alcool puissance des historiques (même convention que generation-apports.test.ts :
 * vérifié par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier
 * cas faux). L'API renvoie les quantités et le degré en texte décimal (« 10.000000 ») : la ligne est donc
 * construite comme l'API la renvoie, puis lue avec le type de l'entité.
 */
import type { OperationsLignes } from '../../../entities/operations-lignes';
import type { OperationsLignesSupprimees } from '../../../entities/operations-lignes-supprimees';
import { alcoolPuissance } from './historique';
import { alcoolPuissanceSupprimee } from './historique-supprimees';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** Ligne telle que l'API la renvoie (colonnes numériques en texte décimal). */
function ligneApi(champs: Record<string, unknown>): OperationsLignes {
  return champs as unknown as OperationsLignes;
}

function ligneSupprimeeApi(champs: Record<string, unknown>): OperationsLignesSupprimees {
  return champs as unknown as OperationsLignesSupprimees;
}

const LIQUIDE = { IDPRODUITS: 1, TypeMLV: 'V' };

/** Historique des opérations (`RAD_AFFICHE`). */
export function verifierAlcoolPuissanceHistorique(): void {
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: true, QTE_ALCOOL_ENTREE: '10.000000' }), LIQUIDE) === 10,
    'ligne en entrée : alcool saisi en texte « 10.000000 » → 10',
  );
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: false, QTE_ALCOOL_SORTIE: '20.000000' }), LIQUIDE) === 20,
    'ligne en sortie : alcool saisi en texte « 20.000000 » → 20',
  );
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: true, QTE_ENTREE: '10.000000', DEGRE: '12.500000' }), LIQUIDE) === 1.25,
    'sans alcool saisi, liquide : quantité × degré / 100',
  );
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: false, QTE_SORTIE: '8.000000', DEGRE: '40' }), LIQUIDE) === 3.2,
    'sans alcool saisi, ligne en sortie, liquide : quantité × degré / 100',
  );
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: true, QTE_ALCOOL_ENTREE: 'Essai', QTE_ENTREE: 'dix', DEGRE: '12' }), LIQUIDE) === 0,
    'texte non numérique → 0',
  );
  attendre(
    alcoolPuissance(ligneApi({ PRODUIT_ENTREE: true, QTE_ALCOOL_ENTREE: 10 }), LIQUIDE) === 10,
    'un nombre reste lu tel quel',
  );
}

/** Historique des opérations supprimées (calcul de chaque ligne de la table d'origine : sans alcool saisi). */
export function verifierAlcoolPuissanceSupprimees(): void {
  attendre(
    alcoolPuissanceSupprimee(ligneSupprimeeApi({ PRODUIT_ENTREE: true, QTE_ENTREE: '10.000000', DEGRE: '12.500000' }), LIQUIDE) === 1.25,
    'ligne en entrée, liquide : quantité × degré / 100',
  );
  attendre(
    alcoolPuissanceSupprimee(ligneSupprimeeApi({ PRODUIT_ENTREE: false, QTE_SORTIE: '20.000000', DEGRE: '50' }), LIQUIDE) === 10,
    'ligne en sortie, liquide : quantité × degré / 100',
  );
  attendre(
    alcoolPuissanceSupprimee(ligneSupprimeeApi({ PRODUIT_ENTREE: true, QTE_ENTREE: 'dix', DEGRE: '12' }), LIQUIDE) === 0,
    'texte non numérique → 0',
  );
}
