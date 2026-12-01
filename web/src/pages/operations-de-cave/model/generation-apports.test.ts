/*
 * Vérification des bornes « Apports du » / « au » de la génération des opérations d'apport (même convention que
 * transferts-et-livraisons/model/nombre.test.ts : vérifié par les types tant que vitest n'est pas ajouté à web/ ;
 * la fonction lève une erreur au premier cas faux). Origine RAD_AFFICHE : `SI DateValide(Sai_Du)` /
 * `SI DateValide(Au)`, une borne invalide est ignorée sans message.
 */
import { borneSaisie } from './generation-apports';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** Valeurs d'un champ date (« AAAA-MM-JJ »), champ vide, saisie jj/mm/aaaa et valeurs invalides. */
export function verifierBornesApports(): void {
  attendre(borneSaisie('2025-10-01') === '2025-10-01', 'valeur du champ date gardée telle quelle');
  attendre(borneSaisie('2024-02-29') === '2024-02-29', '29 février d\'une année bissextile valide');
  attendre(borneSaisie('2025-02-29') === undefined, '29 février d\'une année non bissextile ignoré');
  attendre(borneSaisie('2025-13-01') === undefined, 'mois invalide ignoré');
  attendre(borneSaisie('') === undefined, 'champ vide : borne ignorée');
  attendre(borneSaisie('Essai') === undefined, 'texte qui n\'est pas une date : borne ignorée');
  attendre(borneSaisie('01/10/2025') === '2025-10-01', 'saisie jj/mm/aaaa convertie');
  attendre(borneSaisie('31/04/2025') === undefined, 'jour invalide en jj/mm/aaaa ignoré');
}
