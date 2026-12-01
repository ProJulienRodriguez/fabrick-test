import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

const entierFacultatif = z.coerce.number().int().optional();

/** Critères de la table des produits disponibles de la fiche (Actualiser_tableProduitsDispo), lus dans l'adresse. */
export const CritereProduitsDisponiblesSchema = z.object({
  idApportType: z.coerce.number().int().default(0),
  idSiteOrigine: z.coerce.number().int().default(0),
  idTransfert: entierFacultatif,
  idProduit: entierFacultatif,
});

/** Corps reçu pour APPORT_TRANSFERT : colonnes connues seulement. */
export const ApportTransfertInputSchema = z.object({
  "IDAPPORT_TRANSFERT": field.optional(),
  "CAMPAGNE": field.optional(),
  "IDAPPORT_TYPE": field.optional(),
  "IDSITES_DISTILLERIES_ORIGINE": field.optional(),
  "IDSITES_DISTILLERIES_DESTINATION": field.optional(),
  "DATE_MVT": field.optional(),
  "LIBELLE": field.optional(),
  "IDPRODUITS": field.optional(),
  "IDTRANSPORTEURS": field.optional(),
  "NUM_TIMBRE": field.optional(),
  "NUM_DOC_ACCOMPAGNEMENT": field.optional(),
  "POIDSNET": field.optional(),
  "VOLUME": field.optional(),
  "DEGRE": field.optional(),
  "OBSERVATION": field.optional(),
  "ALCP": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDVITI_RECETTES_DOUANES": field.optional(),
  "NUM_TICKET": field.optional(),
  "DATE_ARRIVEE": field.optional(),
  "FLAGFACTURETRANSPORTEUR": field.optional(),
  "NUMFACTURETRANSPORTEUR": field.optional(),
  "DATEFACTURETRANSPORTEUR": field.optional(),
  "IDOPERATIONS_ENTETES_SORTIE": field.optional(),
  "IDOPERATIONS_ENTETES_ENTREE": field.optional(),
});
