import type { Sv8Volume } from '../sv8-volume';
import { difference, somme, type ValeurDecimale } from './decimal';
import { entier } from './valeurs';

/*
 * Volumes SV8 saisis depuis la grille des déclarations (ZI_DR_SV8.VALIDE_SAISIE_DR, docs/origine/zi_dr_sv8.md
 * l. 625-773) et réinitialisation du SV8 d'un apporteur (RAZ_SV8_APPORTEUR, l. 179-289 ; AFFICHE_DETAIL_SV8, l. 112-175).
 * À reprendre : le déclencheur Trigger.Trigger_SV8_VOLUME (source absente des documents), qui recalcule l'alcool et
 * le volume de la déclaration après l'enregistrement d'une ligne SV8 (« le trigger calcule l'alcool »).
 */

/** VALIDE_SAISIE_DR : SI nIDSV8_PRODUIT_Defaut > 0 ET (VOLUME_SV8..Modifié OU ALCOOL_SV8..Modifié) → la ligne SV8 du produit par défaut est écrite. */
export function sv8AEcrire(volumeModifie: boolean, alcoolModifie: boolean): boolean {
  return volumeModifie || alcoolModifie;
}

/** Condition sur le paramètre, vérifiée une fois celui-ci lu : SI nIDSV8_PRODUIT_Defaut > 0. */
export function produitParDefautRenseigne(produitDefaut: number): boolean {
  return produitDefaut > 0;
}

/**
 * Requête d'origine : SUM(HLPRO), SUM(ALCLIV) FROM SV8_VOLUME WHERE CAMPAGNE = %1 AND IDAPPORTEURS = %2 AND
 * IDSV8_PRODUIT <> %3 — volume et alcool déjà affectés aux autres produits.
 */
export function dejaAffecte(lignes: readonly Sv8Volume[], campagne: number, idApporteur: number, produitDefaut: number): { HLPRO: string; ALCLIV: string } {
  const autres = lignes.filter(
    (l) => entier(l.CAMPAGNE) === campagne && entier(l.IDAPPORTEURS) === idApporteur && entier(l.IDSV8_PRODUIT) !== produitDefaut,
  );
  return { HLPRO: somme(autres.map((l) => l.HLPRO)), ALCLIV: somme(autres.map((l) => l.ALCLIV)) };
}

/**
 * Zone de la ligne SV8 : celle de la ligne existante ; pour une nouvelle ligne, APPORTEURS.IDZONE_VITICOLE, ou
 * nIDZONE_VITICOLE_Defaut si l'apporteur n'a pas de zone (SI nIDZONE_VITICOLE = 0 ALORS nIDZONE_VITICOLE = …Defaut).
 */
export function zoneDeLaLigneSv8(existante: Sv8Volume | undefined, zoneApporteur: number, zoneDefaut: number): number {
  if (existante) return entier(existante.IDZONE_VITICOLE);
  return zoneApporteur === 0 ? zoneDefaut : zoneApporteur;
}

/** Le taux est repris de SV8_ZONE_VITICOLE_PRODUIT : « si on a saisi le volume sv8 et pas l'alcool sv8 », zone connue. */
export function tauxARechercher(volumeModifie: boolean, alcoolModifie: boolean, zone: number): boolean {
  return volumeModifie && !alcoolModifie && zone > 0;
}

/** Valeurs écrites dans la ligne SV8 du produit par défaut. */
export interface ValeursSv8 {
  TAUX: ValeurDecimale;
  HLPRO: string;
  ALCLIV: string;
}

/**
 * SV8_VOLUME.TAUX = 0, puis le taux de la zone et du produit si `tauxARechercher` (tauxTrouve : absent si non trouvé) ;
 * SV8_VOLUME.HLPRO = VOLUME_SV8 − rHLPRO_Deja_Affecte ; SV8_VOLUME.ALCLIV = ALCOOL_SV8 − rALCLIV_Deja_Affecte.
 */
export function valeursSv8DeLaDeclaration(
  saisie: { VOLUME_SV8: ValeurDecimale; ALCOOL_SV8: ValeurDecimale },
  deja: { HLPRO: ValeurDecimale; ALCLIV: ValeurDecimale },
  tauxRecherche: boolean,
  tauxTrouve: ValeurDecimale,
): ValeursSv8 {
  return {
    TAUX: tauxRecherche ? (tauxTrouve ?? 0) : 0,
    HLPRO: difference(saisie.VOLUME_SV8, deja.HLPRO),
    ALCLIV: difference(saisie.ALCOOL_SV8, deja.ALCLIV),
  };
}

/** Produit SV8 d'une zone viticole avec son taux (SV8_ZONE_VITICOLE_PRODUIT). */
export interface ProduitDeZone {
  IDSV8_PRODUIT: number;
  IDZONE_VITICOLE: number;
  TAUX: ValeurDecimale;
}

/** RAZ_SV8_APPORTEUR : SI nIDZONE_VITICOLE = 0 ALORS RETOUR (rien n'est réinitialisé sans zone). */
export function reinitialisationPossible(zone: number): boolean {
  return zone !== 0;
}

/**
 * RAZ_SV8_APPORTEUR : les lignes SV8 de l'apporteur sur la campagne sont supprimées, puis une ligne est créée par
 * produit de la zone (POUR TOUT SV8_ZONE_VITICOLE_PRODUIT AVEC IDZONE_VITICOLE = zone), avec le taux du produit.
 */
export function lignesReinitialisees(campagne: number, idApporteur: number, produits: readonly ProduitDeZone[]): Sv8Volume[] {
  return produits.map((p) => ({
    CAMPAGNE: campagne,
    IDSV8_PRODUIT: p.IDSV8_PRODUIT,
    IDAPPORTEURS: idApporteur,
    IDZONE_VITICOLE: p.IDZONE_VITICOLE,
    TAUX: p.TAUX as number,
  }));
}

/**
 * AFFICHE_DETAIL_SV8(…, bInitialiseSV8_Si_Inexistant) : SI la grille est vide ET nIDZONE_VITICOLE > 0 ET
 * bInitialiseSV8_Si_Inexistant → RAZ_SV8_APPORTEUR silencieux (sans question).
 */
export function initialisationSv8Requise(nombreDeLignes: number, zone: number, initialiser: boolean): boolean {
  return nombreDeLignes === 0 && zone > 0 && initialiser;
}
