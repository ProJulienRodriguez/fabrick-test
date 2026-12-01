/*
 * Liste des volumes SV8 (Liste des volumes SV8, modèle Modele_Table_Mere) et Fiche volume SV8 (Fiche volume SV8, modèle
 * Modele_Fiche_Mere) : jointure de la requête de la liste, produits de la zone, taux, alcool à livrer et champs
 * obligatoires (docs/origine/table_sv8_volume.md, docs/origine/fiche_sv8_volume.md). La sélection des lignes, le filtre
 * de campagne et les messages communs au modèle viennent de liste-declarations.ts.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import type { Sv8Produit } from '../../../entities/sv8-produit';
import type { Sv8Volume } from '../../../entities/sv8-volume';
import type { Sv8ZoneViticoleProduit } from '../../../entities/sv8-zone-viticole-produit';
import type { ZoneViticole } from '../../../entities/zone-viticole';
import type { ModeFiche } from './liste-declarations';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne (modèle Modele_Table_Mere). */
export const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Ligne de Req_Table_SV8_VOLUME : le volume, son produit, son apporteur et sa zone viticole. */
export interface LigneVolumeSv8 extends Sv8Volume {
  LIBELLE_PRODUIT?: string;
  CODE_APPORTEUR?: string;
  Raison_sociale?: string;
  LIBELLE_ZONE_VITICOLE?: string;
  NoCVI_EVV?: string;
}

/** Option d'une liste déroulante de la fiche (valeur mémorisée, libellé affiché). */
export interface OptionVolume {
  valeur: string;
  libelle: string;
}

function nombre(valeur: unknown): number | undefined {
  if (valeur === undefined || valeur === null || valeur === '') return undefined;
  const lu = Number(valeur);
  return Number.isFinite(lu) ? lu : undefined;
}

/** Identifiant d'une ligne de SV8_VOLUME, s'il est connu. */
export function idVolume(ligne: Sv8Volume): number | undefined {
  return nombre(ligne.IDSV8_VOLUME);
}

/**
 * Req_Table_SV8_VOLUME (colonnes de la table de la liste) : SV8_VOLUME joint à SV8_PRODUIT (LIBELLE_PRODUIT),
 * APPORTEURS (CODE_APPORTEUR, Raison_sociale, NoCVI_EVV) et ZONE_VITICOLE (LIBELLE_ZONE_VITICOLE). Déduction : le texte
 * de la requête n'est pas dans les documents ; une liaison absente laisse la colonne vide (le volume reste affiché).
 */
export function joindreVolumes(
  volumes: readonly Sv8Volume[],
  produits: readonly Sv8Produit[],
  apporteurs: readonly Apporteurs[],
  zones: readonly ZoneViticole[],
): LigneVolumeSv8[] {
  const produitsParId = new Map(produits.map((produit) => [nombre(produit.IDSV8_PRODUIT), produit]));
  const apporteursParId = new Map(apporteurs.map((apporteur) => [nombre(apporteur.IDAPPORTEURS), apporteur]));
  const zonesParId = new Map(zones.map((zone) => [nombre(zone.IDZONE_VITICOLE), zone]));
  return volumes.map((volume) => {
    const produit = produitsParId.get(nombre(volume.IDSV8_PRODUIT));
    const apporteur = apporteursParId.get(nombre(volume.IDAPPORTEURS));
    const zone = zonesParId.get(nombre(volume.IDZONE_VITICOLE));
    return {
      ...volume,
      LIBELLE_PRODUIT: produit?.LIBELLE,
      CODE_APPORTEUR: apporteur?.CODE_APPORTEUR,
      Raison_sociale: apporteur?.RAISON_SOCIALE,
      LIBELLE_ZONE_VITICOLE: zone?.LIBELLE,
      NoCVI_EVV: apporteur?.NOCVI_EVV,
    };
  });
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_SV8_VOLUME n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierVolumes<L extends Sv8Volume>(lignes: readonly L[]): L[] {
  return [...lignes].sort((a, b) => (idVolume(a) ?? 0) - (idVolume(b) ?? 0));
}

/**
 * Filtre_Combo_Produit_Sur_Zone : la liste « * Produit : » ne propose que les produits rattachés à la zone
 * (POUR TOUT SV8_ZONE_VITICOLE_PRODUIT AVEC IDZONE_VITICOLE = zone ; produit trouvé dans SV8_PRODUIT ; libellé
 * SV8_PRODUIT.LIBELLE, valeur IDSV8_PRODUIT), dans l'ordre des liens lus. Sans zone, la liste est vide.
 */
export function produitsDeLaZone(
  liens: readonly Sv8ZoneViticoleProduit[],
  produits: readonly Sv8Produit[],
  idZone: number | undefined,
): OptionVolume[] {
  if (idZone === undefined) return [];
  const produitsParId = new Map(produits.map((produit) => [nombre(produit.IDSV8_PRODUIT), produit]));
  const options: OptionVolume[] = [];
  for (const lien of liens) {
    if (nombre(lien.IDZONE_VITICOLE) !== idZone) continue;
    const produit = produitsParId.get(nombre(lien.IDSV8_PRODUIT));
    const id = produit ? nombre(produit.IDSV8_PRODUIT) : undefined;
    if (produit && id !== undefined) options.push({ valeur: String(id), libelle: produit.LIBELLE ?? '' });
  }
  return options;
}

/**
 * Recherche_Taux : SI IDSV8_PRODUIT > 0 ET IDZONE_VITICOLE > 0, lecture de SV8_ZONE_VITICOLE_PRODUIT sur le couple
 * (zone, produit) ; trouvé → TAUX prend le taux du couple. Non trouvé (ou couple incomplet) : `undefined`, le taux
 * saisi ne change pas.
 */
export function tauxDuCouple(
  liens: readonly Sv8ZoneViticoleProduit[],
  idZone: number | undefined,
  idProduit: number | undefined,
): number | undefined {
  if (idZone === undefined || idProduit === undefined || idZone <= 0 || idProduit <= 0) return undefined;
  const lien = liens.find((ligne) => nombre(ligne.IDZONE_VITICOLE) === idZone && nombre(ligne.IDSV8_PRODUIT) === idProduit);
  return lien ? (nombre(lien.TAUX) ?? 0) : undefined;
}

/** Valeur numérique d'une saisie (Val) : vide ou non numérique → 0 ; la virgule décimale est acceptée. */
export function valeurSaisie(saisie: string): number {
  const lu = Number(saisie.trim().replace(',', '.'));
  return saisie.trim() === '' || Number.isNaN(lu) ? 0 : lu;
}

/** Arrondi à 2 décimales, la moitié s'éloignant de zéro (Arrondi WinDev), sans l'erreur des flottants (1,005 → 1,01). */
function arrondi2(valeur: number): number {
  const produit = Number(valeur.toPrecision(12));
  const centiemes = Number((Math.abs(produit) * 100).toPrecision(12));
  const arrondi = Math.round(centiemes) / 100;
  return produit < 0 ? -arrondi : arrondi;
}

/**
 * Maj_Champs : SI TAUX <> 0 → ALCLIV = Arrondi(HLPRO * TAUX, 2). Taux nul : `undefined`, l'alcool à livrer saisi
 * est gardé.
 */
export function alcoolALivrer(hlpro: number, taux: number): number | undefined {
  if (taux === 0) return undefined;
  return arrondi2(hlpro * taux);
}

/** Maj_Champs : ALCLIV..Grisé = vrai si TAUX <> 0, sinon grisé seulement en consultation (mode « visu »). */
export function alcoolALivrerGrise(taux: number, mode: ModeFiche): boolean {
  return taux !== 0 || mode === 'Visu';
}

/**
 * Maj_Champs : avec un apporteur (IDAPPORTEURS > 0) trouvé, HLTOTAUX..Visible = APPORTEURS.APPORTEUR_PARTIEL ;
 * sans apporteur ou apporteur introuvable, « Hectos totaux : » est masqué.
 */
export function hectosTotauxVisible(apporteur: Pick<Apporteurs, 'APPORTEUR_PARTIEL'> | undefined): boolean {
  return apporteur?.APPORTEUR_PARTIEL === true;
}

/** Rubrique liée obligatoire : manquante quand `Val(saisie) = 0` (liste sans choix, campagne vide ou nulle). */
function obligatoireManquant(saisie: string): boolean {
  return valeurSaisie(saisie) === 0;
}

/**
 * Controle_Fiche_Local (l. 16 à 19) : « * Campagne : », « * Apporteur : », « * Produit : » et « * Zone viticole : »
 * sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire) ; un champ manquant → MESSAGE_CHAMPS_OBLIGATOIRES.
 */
export function champsVolumeManquants(campagne: string, apporteur: string, produit: string, zone: string): boolean {
  return [campagne, apporteur, produit, zone].some(obligatoireManquant);
}
