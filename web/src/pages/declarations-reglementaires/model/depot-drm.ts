/*
 * Mise en forme de la validation du dépôt de la DRM (docs/origine/fen_drmdepot.md), en fonctions pures (sans React).
 * Les règles [DR-R1] à [DR-R8], [COM-R6] et [COM-R127] à [COM-R138] restent au serveur (valider-depot-drm,
 * devalider-depot-drm : CONTRAT-LOT.md) : aucune règle métier n'est recodée ici.
 */
import type { CorpsValiderDepotDrm } from '../../../entities/drm-compteurs-alcool-mensuel';

/** Noms des mois en minuscules (NuméroDeMoisVersLettre ; CONTRAT-LOT.md, « Mois » : libellés en minuscules). */
const MOIS_MINUSCULES: ReadonlyArray<string> = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

/** Année et mois (1 à 12) du jour, fournis par l'appelant. */
export interface MoisDuJour {
  annee: number;
  mois: number;
}

/** Libellé « mois année » (« février 2025 ») ; vide hors 1 à 12. */
export function libelleMoisAnnee(annee: number, mois: number): string {
  if (!Number.isInteger(mois) || mois < 1 || mois > 12) return '';
  return `${MOIS_MINUSCULES[mois - 1]} ${annee}`;
}

/**
 * Mois de régie actuel (RAD_VALIDE, l. 154-155 : dDate = gdate, le jour) : affiché dans le cartouche et l'aide.
 * Le contrôle [DR-R3] qui s'en sert est fait par le serveur.
 */
export function libelleMoisRegie(aujourdhui: MoisDuJour): string {
  return libelleMoisAnnee(aujourdhui.annee, aujourdhui.mois);
}

/** Valeur AAAAMM (six chiffres) : contrôle du mois rendu par le calendrier avant de le reprendre. */
export function estAaaamm(valeur: unknown): valeur is string {
  return typeof valeur === 'string' && /^\d{6}$/.test(valeur);
}

/**
 * Libellé du mois choisi au calendrier (Calendrier, l. 320-327 : NuméroDeMoisVersLettre(mois) + " " + année).
 * Déduction : un mois hors 1 à 12 garde la valeur brute, que le serveur refusera ([DR-R1]).
 */
export function libelleAaaamm(aaaamm: string): string {
  return libelleMoisAnnee(Number(aaaamm.slice(0, 4)), Number(aaaamm.slice(4, 6))) || aaaamm;
}

/** Titre du cartouche (maquette : « Dépôt de la DRM d'octobre 2026 ») : « de », élidé devant une voyelle. */
export function titreDepot(libelleMois: string): string {
  if (libelleMois === '') return 'Dépôt de la DRM';
  return /^[aeiouyéèâ]/i.test(libelleMois) ? `Dépôt de la DRM d'${libelleMois}` : `Dépôt de la DRM de ${libelleMois}`;
}

/**
 * Corps de « Valider (Entrée) » (RAD_VALIDE) : le mois choisi au calendrier n'est envoyé qu'à la première clôture
 * (CONTRAT-LOT.md : sinon le serveur valide le mois suivant le dernier mois validé) ; `confirme` après « Oui ».
 */
export function corpsValiderDepot(premiereCloture: boolean, moisAValider: string, confirme: boolean): CorpsValiderDepotDrm {
  const corps: CorpsValiderDepotDrm = {};
  if (premiereCloture && moisAValider !== '') corps.moisAValider = moisAValider;
  if (confirme) corps.confirme = true;
  return corps;
}
