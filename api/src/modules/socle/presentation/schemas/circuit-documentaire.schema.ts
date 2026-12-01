import { z } from 'zod';
import { reponseOui } from './actions-affichages.schema';

/** Entier transmis en nombre ou en texte (chaîne de requête). */
const entier = z.union([z.number().int(), z.string().regex(/^-?\d+$/).transform(Number)]);

/** Identifiant facultatif : « aucun » (0, '', null) devient 0. */
const lien = z.union([entier, z.literal(''), z.null()]).transform((v) => (v === '' || v === null ? 0 : v));

/** Date AAAA-MM-JJ, vide ou nulle (sa validité est une règle : RAD_CONTROLE). */
const date = z.union([z.string(), z.null()]);

/** Chaîne de requête de GET /api/ged_circuit/circuit. */
export const ConsulterCircuitSchema = z.object({ fichier: z.string().min(1), numeroEnr: entier });

/** Corps de POST /api/ged_circuit/objet. */
export const PreparerObjetSchema = z.object({
  fichier: z.string().min(1),
  numeroEnr: entier,
  libelleObjet: z.string().default(''),
});

/** Corps de POST /api/ged_circuit/objet/:id/libelle. */
export const LibelleObjetSchema = z.object({ libelleObjet: z.string() });

/** Chaîne de requête de GET /api/ged_circuit/fiche. */
export const FicheEtapeSchema = z.object({
  mode: z.enum(['Création', 'Modif']),
  IDObject_ICS: entier,
  IDDoc: entier.optional(),
  IDGED_CIRCUIT: z.string().optional(),
});

/** Champs saisis dans Circuit du document (les codes SERVICE_* et RESPONSABLE_* sont calculés par le serveur). */
const champsEtape = {
  NOLIG: entier.optional(),
  IDTA_SERVICE_ORIGINE: lien.optional(),
  IDTA_RESPONSABLE_ORIGINE: lien.optional(),
  DATE_DEMANDE: date.optional(),
  DELAI: entier.optional(),
  IDTA_SERVICE_DESTINATION: lien.optional(),
  IDTA_RESPONSABLE_DESTINATION: lien.optional(),
  DATE_RECEPTION: date.optional(),
  COMMENTAIRE: z.string().optional(),
  STATUTS: entier.optional(),
  IDDoc: lien.optional(),
};

/** Corps de POST /api/ged_circuit/etapes. */
export const CreerEtapeSchema = z.object({ IDObject_ICS: entier, ...champsEtape });

/** Corps de POST /api/ged_circuit/etapes/:id/modifier. */
export const ModifierEtapeSchema = z.object(champsEtape);

/** Corps de POST /api/ged_circuit/etapes/:id/supprimer. */
export const SupprimerEtapeSchema = z.object({ confirme: reponseOui });
