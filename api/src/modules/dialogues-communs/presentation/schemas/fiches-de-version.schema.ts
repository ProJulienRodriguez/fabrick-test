import { z } from 'zod';

/** Paramètre de GET /api/fiches_de_version/:nom : un nom court non vide (le masque FVL*.pdf est vérifié par le domaine). */
export const NomDeFicheSchema = z.string().min(1).max(255);
