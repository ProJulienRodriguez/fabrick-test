/*
 * Modèle de la liste des RIB/IBAN (page `#/liste-des-rib-iban`) : lignes de la requête d'origine
 * Req_Table_CCCAVET4 (CCCAVET4 et RAISON_SOCIALE de l'apporteur) reconstituées depuis les ressources,
 * tri par apporteur (maquette) et recherche de la barre d'outils. Fonctions pures, sans accès aux données.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import type { Cccavet4 } from '../../../entities/cccavet4';

/** Une ligne de la liste : le RIB/IBAN et la raison sociale de son apporteur (colonne « Apporteur »). */
export interface LigneRibIban {
  id: number;
  rib: Cccavet4;
  apporteur: string;
}

export function texteRib(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Req_Table_CCCAVET4 : chaque RIB avec la raison sociale de son apporteur. */
export function construireLignesRib(ribs: readonly Cccavet4[], apporteurs: readonly Apporteurs[]): LigneRibIban[] {
  const raisons = new Map<number, string>();
  for (const apporteur of apporteurs) {
    if (apporteur.IDAPPORTEURS !== undefined) raisons.set(apporteur.IDAPPORTEURS, texteRib(apporteur.RAISON_SOCIALE));
  }
  return ribs
    .filter((rib) => rib.IDCCCAVET4 !== undefined)
    .map((rib) => ({ id: Number(rib.IDCCCAVET4), rib, apporteur: rib.IDAPPORTEURS === undefined ? '' : (raisons.get(rib.IDAPPORTEURS) ?? '') }));
}

/** Tri de la maquette : apporteur croissant, puis n° d'ordre, puis identifiant. */
export function parApporteurCroissant(a: LigneRibIban, b: LigneRibIban): number {
  return a.apporteur.localeCompare(b.apporteur, 'fr') || texteRib(a.rib.T4RIBNO).localeCompare(texteRib(b.rib.T4RIBNO), 'fr') || a.id - b.id;
}

/** Recherche de la barre d'outils (ajout de la maquette) : apporteur, titulaire ou banque, sans casse. */
export function correspondARechercheRib(ligne: LigneRibIban, recherche: string): boolean {
  const cherche = recherche.trim().toLocaleLowerCase('fr');
  if (cherche === '') return true;
  return [ligne.apporteur, ligne.rib.T4RIBTITU, ligne.rib.T4RIBNOMBANQ].some((valeur) => texteRib(valeur).toLocaleLowerCase('fr').includes(cherche));
}

/** Initiales de l'avatar : premières lettres des deux premiers mots de l'apporteur (ou du titulaire). */
export function initialesRib(ligne: LigneRibIban): string {
  const nom = ligne.apporteur || texteRib(ligne.rib.T4RIBTITU);
  return nom
    .split(/\s+/)
    .filter((mot) => mot !== '')
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toLocaleUpperCase('fr'))
    .join('');
}

/** Compteur et somme d'origine (`Colonne1`) : « n compte(s) ». */
export function libelleNombreComptes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} ${nombre > 1 ? 'comptes' : 'compte'}`;
}
