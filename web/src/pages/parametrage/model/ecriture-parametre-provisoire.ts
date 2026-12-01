/*
 * Adaptateur provisoire du port « écriture d'un paramètre » (ecriture-parametre.port.ts).
 *
 * À reprendre : à remplacer par l'adaptateur de l'opération d'écriture du port « paramètres » du
 * socle (DEC-13), demandée au lead back (consigne de l'équipe) et branchée par app/. D'ici là, aucune
 * opération d'écriture d'un paramètre n'existe dans openapi.json ni dans CONTRAT-LOT.md. Écrire le mot de
 * passe en clair par la ressource SYS_PARAMS_VALEURS irait contre DEC-21 et DEC-42 (secret en coffre) et
 * contre DEC-13 (seul le socle écrit cette table) : l'adaptateur n'écrit donc rien et refuse.
 *
 * Le message du refus n'existe pas à l'origine : c'est un refus technique explicite, comme celui de
 * l'adaptateur provisoire de la fin de campagne (DECISIONS.md, « Question L0 », l. 333).
 */
import type { EcritureParametrePort } from './ecriture-parametre.port';

export const REFUS_PROVISOIRE = "Écriture du paramètre indisponible : le port « paramètres » du socle n'est pas encore branché.";

export function ecritureParametreProvisoire(): EcritureParametrePort {
  return {
    ecrire() {
      return Promise.reject(new Error(REFUS_PROVISOIRE));
    },
  };
}

/** Doublure en mémoire du port, pour les tests : garde la dernière valeur écrite par famille et clé. */
export function ecritureParametreEnMemoire(refus?: string): EcritureParametrePort & { valeurs: Map<string, string> } {
  const valeurs = new Map<string, string>();
  return {
    valeurs,
    ecrire(famille, clef, valeur) {
      if (refus) return Promise.reject(new Error(refus));
      valeurs.set(`${famille}|${clef}`, valeur);
      return Promise.resolve();
    },
  };
}
