import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN : colonnes connues seulement. */
export const ApporttypeProduitZonevitiTypevinInputSchema = z.object({
  "IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN": field.optional(),
  "DEGMAXI": field.optional(),
  "DEGMINI": field.optional(),
  "IDAPPORT_TYPE": field.optional(),
  "IDTYPEVIN": field.optional(),
  "IDPRODUITS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDZONE_VITICOLE": field.optional(),
  "DEGOBL": field.optional(),
});
