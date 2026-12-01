import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { env } from '../config/env';
import { BusinessError } from '../errors/business-error';

/*
 * Contrôle de l'en-tête Origin sur les écritures (décision « Question EQ-BACK »), à poser par
 * @UseGuards(GardeOrigine) sur les routes qui s'appuient sur le cookie de session. Une écriture est
 * admise sans Origin (appel hors navigateur), avec une Origin de la liste ORIGINES_AUTORISEES
 * (adresses publiques de l'interface, ex. derrière un mandataire qui réécrit Host), ou de même hôte
 * que la requête. Message de la cible, absent de l'origine.
 */
export const MESSAGE_ORIGINE_REFUSEE = 'Requête refusée : origine non autorisée.';

const METHODES_SANS_EFFET = ['GET', 'HEAD', 'OPTIONS'];

/** L'écriture venant de `origine` est-elle admise pour une requête adressée à `hote` ? */
export function origineAdmise(
  methode: string,
  origine: string | undefined,
  hote: string | undefined,
  autorisees: readonly string[],
): boolean {
  if (METHODES_SANS_EFFET.includes(methode.toUpperCase()) || origine === undefined) return true;
  if (autorisees.includes(origine)) return true;
  try {
    return hote !== undefined && new URL(origine).host === hote;
  } catch {
    return false;
  }
}

interface RequeteHttp {
  method: string;
  headers: Record<string, string | string[] | undefined>;
}

const premier = (valeur: string | string[] | undefined): string | undefined => (Array.isArray(valeur) ? valeur[0] : valeur);

/** Garde Nest : refuse (403) une écriture d'une origine non admise. */
@Injectable()
export class GardeOrigine implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const requete = context.switchToHttp().getRequest<RequeteHttp>();
    const admise = origineAdmise(requete.method, premier(requete.headers.origin), premier(requete.headers.host), env.originesAutorisees);
    if (!admise) throw new BusinessError('forbidden', MESSAGE_ORIGINE_REFUSEE);
    return true;
  }
}
