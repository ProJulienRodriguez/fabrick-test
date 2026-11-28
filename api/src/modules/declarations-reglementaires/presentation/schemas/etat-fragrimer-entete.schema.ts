import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ETAT_FRAGRIMER_ENTETE : colonnes connues seulement. */
export const EtatFragrimerEnteteInputSchema = z.object({
  "IDETAT_FRAGRIMER_ENTETE": field.optional(),
  "TypeEtat": field.optional(),
  "LIBELLE": field.optional(),
  "DateEtat": field.optional(),
  "DebutPeriode": field.optional(),
  "FinPeriode": field.optional(),
  "OBSERVATIONS": field.optional(),
  "Commentaire": field.optional(),
  "TypeMLV": field.optional(),
  "ALCPAAffecter": field.optional(),
  "VOLUMEAAffecter": field.optional(),
  "PDSAAffecter": field.optional(),
  "CoefObtentionAlcool": field.optional(),
  "AlcoolAObtenir": field.optional(),
  "AideDistillation": field.optional(),
  "Experimentation": field.optional(),
  "Collecte": field.optional(),
  "SoldeAnnexe": field.optional(),
  "Redistillation": field.optional(),
  "AideCarbuIndustrie": field.optional(),
  "DateExport": field.optional(),
  "Campagne": field.optional(),
  "IDAPPORT_TYPE": field.optional(),
  "IDSITES_DISTILLERIES_Apport": field.optional(),
  "IDSITES_DISTILLERIES_Annexe": field.optional(),
  "IDTYPE_ALCOOL": field.optional(),
  "TypeDeVin": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "ModeCalcul": field.optional(),
  "AlcoolLivre": field.optional(),
  "DateLivraison": field.optional(),
});
