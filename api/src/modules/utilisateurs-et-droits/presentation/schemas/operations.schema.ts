import { z } from 'zod';
import { champInterrupteur } from '../../../../core/conversions';

/*
 * Corps des opérations ajoutées au module (CONTRAT.md). Forme seulement : les règles sont dans domain/rules.
 */

/** Interrupteur absent ou null : non coché (Faux). */
const interrupteur = champInterrupteur.optional().transform((valeur) => valeur === true);
const texte = z.string();
const texteFacultatif = z.string().nullish().transform((valeur) => valeur ?? '');

/** POST /api/verrouillage/verrouiller. */
export const VerrouillageSchema = z.object({
  niveau: z.coerce.number().int(),
  motDePasse: z.string().optional(),
});

/** POST /api/groupes/creer et /api/groupes/modifier. */
export const GroupeSchema = z.object({
  CodeGroupe: texte,
  DroitLecture: interrupteur,
  DroitEcriture: interrupteur,
  DroitSuppression: interrupteur,
});

/** POST /api/groupes/supprimer. */
export const SuppressionGroupeSchema = z.object({ CodeGroupe: texte });

/** POST /api/utilisateurs/creer et /api/utilisateurs/modifier. */
export const UtilisateurSchema = z.object({
  Login: texte,
  motDePasse: z.string().optional(),
  confirmation: z.string().optional(),
  Nom: texteFacultatif,
  Prenom: texteFacultatif,
  CodeGroupe: texteFacultatif,
  Superviseur: interrupteur,
});

/** POST /api/utilisateurs/supprimer. */
export const SuppressionUtilisateurSchema = z.object({
  Login: texteFacultatif,
  confirme: interrupteur,
});
