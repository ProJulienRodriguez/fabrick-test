import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PRODUITS : colonnes connues seulement. */
export const ProduitsInputSchema = z.object({
  "IDPRODUITS": field.optional(),
  "CODE_PRODUIT": field.optional(),
  "LIBELLE": field.optional(),
  "IDPRODUITS_DOUANES": field.optional(),
  "IDUNITES_STOCKAGES_1": field.optional(),
  "IDUNITES_STOCKAGES_2": field.optional(),
  "IDFAMILLES_PRODUITS": field.optional(),
  "CODE_APPORT": field.optional(),
  "CAPACITE_BOUTEILLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "DEGRE_MIN": field.optional(),
  "DEGRE_MAX": field.optional(),
  "DEGRE_BOUTEILLE": field.optional(),
  "TypeMLV": field.optional(),
  "IDPRODUITS_PAIEMENT": field.optional(),
  "CONDITIONNEMENT": field.optional(),
  "FISCALISE": field.optional(),
  "POIDSBRUT": field.optional(),
  "POIDSNET": field.optional(),
  "IDTYPEPRODUITPRODOUANE": field.optional(),
  "IDCATEGORIEPRODUITPRODOUANE": field.optional(),
  "IDNOMENCLATURE_CEE": field.optional(),
  "IDZONE_VITICOLE": field.optional(),
  "DESCRIPTION_COMMERCIALE": field.optional(),
  "MARQUE_COMMERCIALE": field.optional(),
  "IDPRODUITS_STOCK": field.optional(),
  "EXPORT_SORTIE": field.optional(),
  "EXPORT_LIBELLE": field.optional(),
  "ESTINACTIF": field.optional(),
});
