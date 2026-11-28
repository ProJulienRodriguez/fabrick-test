import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour OPERATIONS_LIGNES_SUPPRIMEES : colonnes connues seulement. */
export const OperationsLignesSupprimeesInputSchema = z.object({
  "IDOPERATIONS_LIGNES": field.optional(),
  "IDOPERATIONS_ENTETES": field.optional(),
  "IDPRODUITS": field.optional(),
  "LIBELLE_PRODUIT": field.optional(),
  "IDPRODUITS_DOUANES": field.optional(),
  "LIBELLE_PRODUIT_DOUANE": field.optional(),
  "ID_CATEGORIE_PRODUIT": field.optional(),
  "CODE_CATEGORIE_PRODUIT": field.optional(),
  "IDTYPES_DROITS": field.optional(),
  "LIBELLE_TYPE_DROIT": field.optional(),
  "DROIT_CIRCULATION": field.optional(),
  "DROIT_SECU": field.optional(),
  "IDFAMILLES_PRODUITS_DOUANES": field.optional(),
  "LIBELLE_FAMILLE_PRODUIT_DOUANE": field.optional(),
  "IDUNITES_STOCKAGES_1": field.optional(),
  "LIBELLE_UNITE_1": field.optional(),
  "IDUNITES_STOCKAGES_2": field.optional(),
  "LIBELLE_UNITE_2": field.optional(),
  "IDFAMILLES_PRODUITS": field.optional(),
  "LIBELLE_FAMILLE": field.optional(),
  "DEGRE": field.optional(),
  "CAPACITE_BOUTEILLE": field.optional(),
  "PRODUIT_ENTREE": field.optional(),
  "QTE_ENTREE": field.optional(),
  "QTE_PIQUETTE_ENTREE": field.optional(),
  "QTE_SORTIE": field.optional(),
  "QTE_PIQUETTE_SORTIE": field.optional(),
  "QTE_CONSTATEE": field.optional(),
  "QTE_PIQUETTE_CONSTATEE": field.optional(),
  "IDCUVES": field.optional(),
  "LIBELLE_CUVE": field.optional(),
  "QTE_ALCOOL_ENTREE": field.optional(),
  "QTE_ALCOOL_SORTIE": field.optional(),
  "QTE_ALCOOL_CONSTATEE": field.optional(),
  "VOLUME_ALCOOL": field.optional(),
  "VOLUME": field.optional(),
});
