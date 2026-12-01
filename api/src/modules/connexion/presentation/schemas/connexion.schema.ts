import { z } from 'zod';

/** Corps de POST /api/gpu_histomdp/se-connecter : Login (nom d'utilisateur), Mot de passe. */
export const SeConnecterSchema = z.object({
  login: z.string().min(1),
  motDePasse: z.string(),
});

/** Corps de POST /api/gpu_histomdp/modifier-mot-de-passe : Login (nom d'utilisateur), Ancien mot de passe, Nouveau mot de passe. */
export const ModifierMotDePasseSchema = z.object({
  login: z.string().min(1),
  ancienMotDePasse: z.string(),
  nouveauMotDePasse: z.string(),
});

/** Requête de GET /api/parametres?famille=…&clef=… (SYS_PARAMS_DEFINITIONS : Famille, Clef). */
export const ParametreSchema = z.object({
  famille: z.string().min(1),
  clef: z.string().min(1),
});

/** Requête de GET /api/gpu_histomdp/expiration?login=… : Login (nom d'utilisateur). */
export const ExpirationSchema = z.object({
  login: z.string().min(1),
});
