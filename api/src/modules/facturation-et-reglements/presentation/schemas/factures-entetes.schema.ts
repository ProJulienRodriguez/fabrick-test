import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour FACTURES_ENTETES : colonnes connues seulement. */
export const FacturesEntetesInputSchema = z.object({
  "IDFACTURES_ENTETES": field.optional(),
  "IDPREFACTURES_ENTETES": field.optional(),
  "NUM_FACTURE": field.optional(),
  "DATE_FACTURE": field.optional(),
  "PAYEE": field.optional(),
  "IDCCCAVET4": field.optional(),
  "IDVIREMENTS": field.optional(),
  "IDEXPORTS_COMPTABLES_FACTURE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDEXPORTS_COMPTABLES_REGLEMENT": field.optional(),
  "NUM_PIECE_CPT_FACTURE": field.optional(),
  "NUM_PIECE_CPT_REGLEMENT": field.optional(),
});
