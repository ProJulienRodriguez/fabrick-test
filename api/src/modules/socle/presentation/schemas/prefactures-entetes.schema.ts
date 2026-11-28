import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PREFACTURES_ENTETES : colonnes connues seulement. */
export const PrefacturesEntetesInputSchema = z.object({
  "IDPREFACTURES_ENTETES": field.optional(),
  "CAMPAGNE": field.optional(),
  "NUM_PREFACTURE": field.optional(),
  "DATE_PREFACTURE": field.optional(),
  "TYPE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "CODE_APPORTEUR": field.optional(),
  "RAISON_SOCIALE": field.optional(),
  "NOM": field.optional(),
  "PRENOM": field.optional(),
  "ADRESSE1": field.optional(),
  "ADRESSE2": field.optional(),
  "CODEPOSTAL": field.optional(),
  "VILLE": field.optional(),
  "TEXTE_ENTETE": field.optional(),
  "TEXTE_PIED": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDCONTRAT": field.optional(),
  "MONTANT_HT": field.optional(),
  "MONTANT_TVA": field.optional(),
  "MONTANT_TTC": field.optional(),
  "IDMODE_REGLEMENT": field.optional(),
  "DATE_REGLEMENT": field.optional(),
  "ASSUJETTITVA": field.optional(),
  "DESTINATION_GROUPEMENT": field.optional(),
  "TITRE": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
});
