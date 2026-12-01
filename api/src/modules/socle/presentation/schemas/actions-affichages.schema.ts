import { z } from 'zod';

/** Réponse Oui/Non transmise par l'interface : true, 1, '1' ou 'true' valent Oui. */
export const reponseOui = z
  .union([z.boolean(), z.literal(1), z.literal(0), z.literal('1'), z.literal('0'), z.literal('true'), z.literal('false')])
  .optional()
  .transform((valeur) => valeur === true || valeur === 1 || valeur === '1' || valeur === 'true');

/** Corps de POST /api/sys_parametres_affichages/:id/champs. */
export const EnregistrerChampsSchema = z.object({ Colonnes: z.string() });

const entier = z.coerce.number().int();

/** Corps de POST /api/sys_parametres_affichages/:id/couleurs : lignes de la grille Table_Couleurs. */
export const EnregistrerCouleursSchema = z.object({
  lignes: z.array(
    z.object({
      Champs: z.string(),
      Criteres: entier,
      Valeurs: z.string(),
      Textes: entier.default(0),
      Lignes: entier.default(0),
    }),
  ),
});

/** Corps de POST /api/sys_parametres_affichages/:id/filtre : lignes de la grille Table_Filtres. */
export const EnregistrerFiltreSchema = z.object({
  lignes: z.array(
    z.object({
      Champs: z.string(),
      Conditions: entier.default(0),
      Criteres: entier,
      Valeurs: z.string(),
    }),
  ),
});

/** Corps de POST /api/sys_parametres_affichages/:id/regroupement. */
export const EnregistrerRegroupementSchema = z.object({ Regroupement: z.string() });

/** Corps de POST …/:id/supprimer et …/:id/retirer. */
export const ConfirmationSchema = z.object({ confirme: reponseOui });

/** Corps de POST /api/sys_parametres_affichages_defaut/definir. */
export const DefinirParDefautSchema = z.object({
  IDParametres_Affichages: z.union([z.string().min(1), z.number().int()]).transform(String),
  confirme: reponseOui,
});
