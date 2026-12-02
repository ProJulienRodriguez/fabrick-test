import type { BannetteLocale } from '../compte-facturation';
import type { Bannette } from '../facture-achat';

/*
 * Règles d'origine des bannettes :
 * - Gestion_Achat.GFA_Renvoi_Liste_Bannettes : bannettes de Bee-Fact (uuid, name), type lu dans DF_BANNETTE par l'UUID.
 * - Traitement factures d'achat.Charge_Liste_Bannette (l. 164) : les bannettes de type 2 sont posées d'office dans
 *   « Bannettes à traiter ».
 * - Liste de comptes.synchronieseBannette : chaque bannette de Bee-Fact est renommée dans DF_BANNETTE si son nom a
 *   changé, ou ajoutée si son UUID est inconnu ; rien n'est fait si Bee-Fact n'en renvoie aucune.
 */

/** Type d'une bannette posée d'office dans « Bannettes à traiter » (MaBannette.nType = 2). */
export const TYPE_BANNETTE_A_TRAITER = 2;

type Objet = Record<string, unknown>;
const texte = (valeur: unknown): string => (valeur === undefined || valeur === null ? '' : String(valeur));

/** Bannettes renvoyées par Bee-Fact (InvoiceBoxOutput : uuid, name). */
export function lireBannettesBeeFact(contenu: unknown): Array<{ uuid: string; nom: string }> {
  if (!Array.isArray(contenu)) return [];
  return contenu.map((element) => {
    const ligne = (element !== null && typeof element === 'object' ? element : {}) as Objet;
    return { uuid: texte(ligne.uuid), nom: texte(ligne.name) };
  });
}

/** GFA_Renvoi_Liste_Bannettes puis Charge_Liste_Bannette : type local (0 si l'UUID est inconnu), jeton d'office si type 2. */
export function bannettesDeTraitement(distantes: ReadonlyArray<{ uuid: string; nom: string }>, locales: readonly BannetteLocale[]): Bannette[] {
  return distantes.map((d) => {
    const type = Number(locales.find((l) => l.UUID === d.uuid)?.Type ?? 0);
    return { uuid: d.uuid, nom: d.nom, type, aTraiter: type === TYPE_BANNETTE_A_TRAITER };
  });
}

/** Écritures de synchronieseBannette sur DF_BANNETTE. */
export interface PlanSynchronisation {
  readonly aRenommer: ReadonlyArray<{ id: string; nom: string }>;
  readonly aCreer: ReadonlyArray<{ uuid: string; nom: string }>;
}

/**
 * synchronieseBannette : HLitRecherchePremier(req_bannette, "UUID", uuid) trouvé → renommée si req_bannette.Nom <> name ;
 * sinon ajoutée (Nom, UUID). Une même bannette renvoyée deux fois n'est ajoutée qu'une fois (la seconde la retrouve).
 */
export function planSynchronisation(distantes: ReadonlyArray<{ uuid: string; nom: string }>, locales: readonly BannetteLocale[]): PlanSynchronisation {
  const aRenommer: Array<{ id: string; nom: string }> = [];
  const aCreer: Array<{ uuid: string; nom: string }> = [];
  for (const d of distantes) {
    const locale = locales.find((l) => l.UUID === d.uuid);
    const dejaCreee = aCreer.find((c) => c.uuid === d.uuid);
    if (locale) {
      if (locale.Nom !== d.nom) aRenommer.push({ id: String(locale.IDDF_BANNETTE), nom: d.nom });
    } else if (dejaCreee === undefined) {
      aCreer.push({ uuid: d.uuid, nom: d.nom });
    }
  }
  return { aRenommer, aCreer };
}
