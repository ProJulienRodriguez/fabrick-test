/*
 * Vérification du modèle de la fiche « Produit » (docs/origine/fiche_produits.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-societe.test.ts) :
 * ce fichier est vérifié par les types ; `verifierFicheProduit()` lève une erreur au premier cas faux.
 */
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  champsObligatoiresManquants,
  degreProduitDouane,
  rangVise,
  versEnregistrement,
  versValeurs,
} from './fiche-produit';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFicheProduit(): void {
  const vide = versValeurs();
  attendre(
    champsObligatoiresManquants(vide).join(',') === 'CODE_PRODUIT,LIBELLE,IDPRODUITS_DOUANES,IDFAMILLES_PRODUITS,IDUNITES_STOCKAGES_1',
    'OK (F5) — ordre des champs obligatoires',
  );
  attendre(MESSAGE_CHAMPS_OBLIGATOIRES === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message');
  const remplie = { ...vide, CODE_PRODUIT: 'A', LIBELLE: 'B', IDPRODUITS_DOUANES: '1', IDFAMILLES_PRODUITS: '2', IDUNITES_STOCKAGES_1: '3' };
  attendre(champsObligatoiresManquants(remplie).length === 0, 'OK (F5) — fiche complète');
  attendre(champsObligatoiresManquants({ ...remplie, LIBELLE: '   ' }).join(',') === 'LIBELLE', 'OK (F5) — texte d’espaces');
  const corps = versEnregistrement({ ...remplie, DEGRE_MIN: '40,5', CONDITIONNEMENT: '6', POIDSNET: '' });
  attendre(corps.DEGRE_MIN === 40.5 && corps.CONDITIONNEMENT === 6 && !('POIDSNET' in corps) && !('IDPRODUITS' in corps), 'OK (F5) — corps d’écriture');
  attendre(rangVise('precedent', 0, 3) === 0 && rangVise('suivant', 2, 3) === 2 && rangVise('dernier', 0, 3) === 2, 'Parcours — bornes');
  attendre(degreProduitDouane({ ID_CATEGORIE_PRODUIT: 3, DEGRE: 40 }).visible && !degreProduitDouane({ ID_CATEGORIE_PRODUIT: 1, DEGRE: 40 }).visible, 'Degré douane — catégorie 3');
}
