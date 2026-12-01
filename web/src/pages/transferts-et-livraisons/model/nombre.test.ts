/*
 * Vérification de la lecture des décimaux servis en chaîne par l'API (même convention que contrat.test.ts : vérifié par
 * les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import { formatNombre } from '../../../shared/ui';
import { lireNombre, texteNombre } from './nombre';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** Décimaux de l'API en chaîne (VOLUME, DEGRE, ALCP, QUANTITE, VOLS, DEGS, APS…) */
export function verifierLectureNombre(): void {
  attendre(lireNombre('10.500000') === 10.5, '« 10.500000 » lu 10,5');
  attendre(lireNombre('15.000000') === 15, '« 15.000000 » lu 15');
  attendre(lireNombre(12.25) === 12.25, 'un nombre reste tel quel');
  attendre(lireNombre('3,5') === 3.5, 'virgule décimale acceptée');
  attendre(lireNombre(null) === undefined, 'null : absent');
  attendre(lireNombre(undefined) === undefined, 'undefined : absent');
  attendre(lireNombre('') === undefined, 'chaîne vide : absent');
  attendre(lireNombre('abc') === undefined, 'texte illisible : absent');
  attendre(formatNombre(lireNombre('10.500000'), 2) === formatNombre(10.5, 2), 'affichage identique à celui du nombre');
  attendre(formatNombre(lireNombre(null)) === '', 'valeur absente affichée vide');
  attendre(texteNombre('10.500000') === '10.5', 'valeur de saisie « 10.5 »');
  attendre(texteNombre(null) === '', 'valeur de saisie vide');
}
