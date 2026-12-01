import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Contrôle des parts sociales sur déclaration de récolte (Contrôle des parts sociales sur déclaration de récolte.RAD_AFFICHE,
 * docs/origine/fen_parts_controle_sur_dr.md l. 308-403). Ces règles ne portent pas d'identifiant d'origine.
 */

/** Valeurs proposées à l'ouverture (Déclarations globales l. 21-22). */
export const NOMBRE_RECOLTES_PAR_DEFAUT = 4;
export const PART_POUR_VOLUME_PAR_DEFAUT = 10;

/** Messages de la cible : l'origine reprend la saisie (RepriseSaisie) sans message. */
export const MESSAGE_NOMBRE_RECOLTES_NUL = 'Nombre de campagne(s) à prendre en compte : la valeur doit être différente de 0.';
export const MESSAGE_PART_POUR_VOLUME_NUL = '1 part pour : la valeur doit être différente de 0.';

/**
 * RAD_AFFICHE l. 24 : SI Nombre de campagne(s) à prendre en compte = 0 → RepriseSaisie(Nombre de campagne(s) à prendre en compte).
 * RAD_AFFICHE l. 25 : SI 1 part pour = 0 → RepriseSaisie(1 part pour).
 */
export function verifierSaisiesControle(nombreRecoltes: number, partPourVolume: number): void {
  if (!nombreRecoltes) throw new BusinessError('invalid', MESSAGE_NOMBRE_RECOLTES_NUL);
  if (!partPourVolume) throw new BusinessError('invalid', MESSAGE_PART_POUR_VOLUME_NUL);
}

/** RAD_AFFICHE l. 363 : CAMPAGNE >= nCampagneEnCours - (Nombre de campagne(s) à prendre en compte - 1). */
export function premiereCampagneControlee(campagneEnCours: number, nombreRecoltes: number): number {
  return campagneEnCours - (nombreRecoltes - 1);
}

/** Ligne lue par la requête de RAD_AFFICHE (l. 323-357), avec l'apporteur trouvé (l. 368-373). */
export interface SoldeApporteur {
  idApporteur: number;
  codeApporteur: string;
  raisonSociale: string;
  /** SOLDE_PARTS_SOC : somme des DEBIT - CREDIT. */
  soldeParts: number;
  /** SOLDE_DR : moyenne des volumes de DR arrondie à 2 décimales. */
  soldeDr: number;
}

/** Ligne du tableau tTabAnalyseCoop. */
export interface AnalyseParts {
  nIDAPPORTEURS: number;
  sCodeApporteur: string;
  sRAISON_SOCIALE: string;
  nNbreParts: number;
  mVolumeDR: number;
  mVolumeDepassement: number;
  mVolumeManquant: number;
  nNbrePartsDepassement: number;
  nNbrePartsManquant: number;
}

const arrondi2 = (valeur: number): number => Math.round(valeur * 100) / 100;

/**
 * RAD_AFFICHE l. 376-393 : parts théoriques = ArrondiSupérieur(volume DR / volume par part) ; volume théorique =
 * Arrondi(parts × volume par part, 2). Volume DR >= théorique → dépassement, sinon manquant ; parts >= théoriques →
 * dépassement de parts, sinon parts manquantes. Bornes incluses (>=).
 */
export function analyserApporteur(ligne: SoldeApporteur, partPourVolume: number): AnalyseParts {
  const nbParts = Math.trunc(ligne.soldeParts);
  const partsTheoriques = Math.ceil(ligne.soldeDr / partPourVolume);
  const volumeTheorique = arrondi2(nbParts * partPourVolume);
  const volumeAuDessus = ligne.soldeDr >= volumeTheorique;
  const partsAuDessus = nbParts >= partsTheoriques;
  return {
    nIDAPPORTEURS: ligne.idApporteur,
    sCodeApporteur: ligne.codeApporteur,
    sRAISON_SOCIALE: ligne.raisonSociale,
    nNbreParts: nbParts,
    mVolumeDR: ligne.soldeDr,
    mVolumeDepassement: volumeAuDessus ? arrondi2(ligne.soldeDr - volumeTheorique) : 0,
    mVolumeManquant: volumeAuDessus ? 0 : arrondi2(volumeTheorique - ligne.soldeDr),
    nNbrePartsDepassement: partsAuDessus ? nbParts - partsTheoriques : 0,
    nNbrePartsManquant: partsAuDessus ? 0 : partsTheoriques - nbParts,
  };
}

/** RAD_AFFICHE l. 366-399 : une ligne par apporteur trouvé, triée par raison sociale (TableauTrie, ttMembre). */
export function analyserParts(lignes: readonly SoldeApporteur[], partPourVolume: number): AnalyseParts[] {
  return [...lignes]
    .map((ligne) => analyserApporteur(ligne, partPourVolume))
    .sort((a, b) => a.sRAISON_SOCIALE.localeCompare(b.sRAISON_SOCIALE, 'fr'));
}
