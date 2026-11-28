import type { z } from 'zod';
import { BusinessError } from './errors/business-error';

/** Entrée validée par son schéma Zod, ou erreur de saisie (400) avec les problèmes trouvés. */
export function parseOrBadRequest<S extends z.ZodType>(schema: S, value: unknown): z.infer<S> {
  const parsed = schema.safeParse(value);
  if (parsed.success) return parsed.data;
  throw new BusinessError(
    'invalid',
    parsed.error.issues.map((issue) => `${issue.path.join('.') || 'corps'} : ${issue.message}`).join(' ; '),
  );
}
