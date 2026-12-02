import { createHash } from 'node:crypto';
import { BusinessError } from './errors/business-error';

/*
 * Contrôle de version par enregistrement (DEC-26) : une écriture porte la version lue ; si
 * l'enregistrement a changé depuis, elle est refusée en conflit (409). Message de la cible, absent
 * de l'origine (le contrôle de concurrence HFSQL n'est pas décrit dans les documents).
 *
 * Convention commune pour le blocage d'un enregistrement (Bloque_Enregistrement, ZRechercheAvecBlocage,
 * Charge_…(id, Vrai)) : DEC-26 remplace le blocage tenu pendant la saisie par ce contrôle de version. Aucun
 * verrou n'est posé à la lecture ni gardé d'une requête à l'autre (décision du référent sur [OPE-R54]).
 * Le refus garde le message d'origine du module (ZErreurBlocage, « … en cours de modification sur un autre
 * poste ») quand il existe : il se passe en troisième argument. Un traitement qui, dans une même requête,
 * enchaîne plusieurs écritures peut en plus prendre le verrou nommé du cœur sous `nomVerrouEnregistrement`
 * (persistence/verrou.ts) ; ce n'est pas une obligation. La version se lit dans une colonne si la table en a
 * une, sinon `versionDeLigne` la calcule sur le contenu lu (schema.sql n'a pas de colonne de version).
 */
export const MESSAGE_VERSION_PERIMEE =
  "L'enregistrement a été modifié par ailleurs depuis sa lecture : relisez-le avant de l'enregistrer.";

/**
 * Refuse (409) si la version transmise diffère de la version enregistrée ; version non transmise : pas de contrôle.
 * `message` : message d'origine du module (par défaut celui de la cible, MESSAGE_VERSION_PERIMEE).
 */
export function verifierVersion(
  transmise: string | number | undefined,
  enregistree: string | number | null | undefined,
  message: string = MESSAGE_VERSION_PERIMEE,
): void {
  if (transmise === undefined) return;
  if (String(transmise) !== String(enregistree ?? '')) throw new BusinessError('conflict', message);
}

/** Valeur ramenée à une forme stable : clés triées, dates en ISO, entiers longs en texte. */
function formeStable(valeur: unknown): unknown {
  if (valeur instanceof Date) return valeur.toISOString();
  if (typeof valeur === 'bigint') return valeur.toString();
  if (Array.isArray(valeur)) return valeur.map(formeStable);
  if (valeur !== null && typeof valeur === 'object') {
    const entrees = Object.entries(valeur as Record<string, unknown>).filter(([, v]) => v !== undefined);
    entrees.sort(([a], [b]) => (a < b ? -1 : Number(a > b)));
    return Object.fromEntries(entrees.map(([cle, v]) => [cle, formeStable(v)]));
  }
  return valeur;
}

/**
 * Version d'un enregistrement sans colonne dédiée : empreinte SHA-256 (hex) de son contenu lu, indépendante de
 * l'ordre des colonnes. Renvoyée avec la lecture, retransmise à l'écriture, comparée par `verifierVersion`.
 */
export function versionDeLigne(ligne: Readonly<Record<string, unknown>>): string {
  return createHash('sha256').update(JSON.stringify(formeStable(ligne))).digest('hex');
}
