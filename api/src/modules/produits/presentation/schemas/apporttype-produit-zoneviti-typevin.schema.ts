import { z } from 'zod';
import { champInterrupteur, champLiaison } from '../../../../core/conversions';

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

/** Identifiant de type d'apport (IDAPPORT_TYPE) : entier, lu dans l'adresse ou le corps. */
const idApportType = z.coerce.number().int();

/** Degré (DEC-33 : décimal, en chaîne ou en nombre). */
const degre = z.union([z.number(), z.string()]).optional();

/** Une ligne de tabCompositionProduits (colonnes de Table_tabCompositionProduits). */
const LigneCompositionSchema = z.object({
  IDTYPEVIN: champLiaison.optional(),
  IDPRODUITS: champLiaison.optional(),
  IDZONE_VITICOLE: champLiaison.optional(),
  DEGMINI: degre,
  DEGMAXI: degre,
  DEGOBL: champInterrupteur.optional(),
});

/** Corps de POST /apporttype_produit_zoneviti_typevin/enregistrer-composition (RADApres_Enregistrement). */
export const EnregistrementCompositionSchema = z.object({
  // RADApres_Enregistrement suit l'enregistrement du type d'apport : son identifiant est connu (> 0).
  IDAPPORT_TYPE: idApportType.positive(),
  lignes: z.array(LigneCompositionSchema),
});

/** Adresse de GET /apporttype_produit_zoneviti_typevin/composition (Remplir_Table_Produits, CopierDepuis_Type). */
export const CompositionQuerySchema = z.object({ IDAPPORT_TYPE: idApportType });
