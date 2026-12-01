/*
 * Liste « Campagne en cours » de l'écran principal : traduction de la procédure locale `Charge_Campagnes`
 * (docs/origine/fen_principale.md l. 447-462). Fonction pure : les campagnes et la campagne en cours sont
 * reçues en paramètre.
 *
 * La campagne en cours est celle de la société (`Variables.nCampagneEnCours`, posée à l'ouverture par
 * `HLitPremier(SOCIETE)` puis `SOCIETE.CampagneEnCours`, docs/origine/procedures-5.md l. 1185-1188 et
 * l. 1218-1220).
 */

/** Ce que la liste lit d'une campagne (ligne de la ressource des campagnes). */
export interface CampagneLue {
  CAMPAGNE?: number;
}

/** Ce que la liste lit de la société (première ligne de la ressource de la société). */
export interface SocieteLue {
  CampagneEnCours?: number;
}

export interface ListeCampagnes {
  /** Campagnes, valeur mémorisée = numéro de campagne (`gLien(CAMPAGNES.CAMPAGNE)`). */
  options: string[];
  /** Campagne sélectionnée ; vide si la campagne en cours n'est pas dans la liste (`nIndex = 0`). */
  selection: string;
}

/** Campagne en cours de la société (première ligne lue, comme `HLitPremier(SOCIETE)`) ; null si aucune. */
export function campagneEnCoursSociete(societes: readonly SocieteLue[]): number | null {
  const valeur = societes[0]?.CampagneEnCours;
  return typeof valeur === 'number' ? valeur : null;
}

/**
 * Règle d'origine (Charge_Campagnes) :
 * - « POUR TOUT CAMPAGNES SUR CAMPAGNE DEPUISFIN » : une entrée par campagne, de la plus grande à la plus petite ;
 * - la campagne égale à `Variables.nCampagneEnCours` est sélectionnée (`ListeSelectPlus`) ; sinon aucune.
 */
export function listeCampagnes(campagnes: readonly CampagneLue[], campagneEnCours: number | null): ListeCampagnes {
  const numeros = campagnes.map((c) => c.CAMPAGNE).filter((n): n is number => typeof n === 'number');
  const parOrdreDecroissant = [...numeros].sort((a, b) => b - a);
  const options = parOrdreDecroissant.map(String);
  const selection = campagneEnCours !== null && numeros.includes(campagneEnCours) ? String(campagneEnCours) : '';
  return { options, selection };
}
