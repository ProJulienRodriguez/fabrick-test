/*
 * Listes de la page « Importation des apports » : options des listes déroulantes (Charge_Combo_Sur_Table et
 * saisie de code avec liste, docs/origine/fen_import_apport.md l. 18-31 et 664-717). Fonctions pures.
 */
import type { ApportType } from '../../../entities/apport-type';
import type { Produits } from '../../../entities/produits';
import type { ProduitsPaiement } from '../../../entities/produits-paiement';
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import type { Transporteurs } from '../../../entities/transporteurs';
import type { Typevin } from '../../../entities/typevin';
import type { ZoneViticole } from '../../../entities/zone-viticole';

/** Une option : identifiant (valeur mémorisée), libellé affiché et code (recherche par code). */
export interface OptionCode {
  valeur: string;
  libelle: string;
  code: string;
}

/**
 * Ligne « aucun » (Variables.sAucun / sAucune, identifiant 0). À reprendre : le texte de ces variables est absent
 * des documents ; un tiret est affiché.
 */
export const OPTION_AUCUN: OptionCode = { valeur: '0', libelle: '—', code: '' };

function texte(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Options d'une table : identifiant, code et libellé de chaque ligne, dans l'ordre reçu. */
export function optionsDe<T>(lignes: readonly T[], id: (l: T) => unknown, code: (l: T) => unknown, libelle: (l: T) => unknown): OptionCode[] {
  return lignes.map((l) => ({ valeur: texte(id(l)), code: texte(code(l)), libelle: texte(libelle(l)) }));
}

/** Options triées sur leur libellé (tri de Charge_Combo_Sur_Table sur la rubrique affichée). */
export function trierParLibelle(options: readonly OptionCode[]): OptionCode[] {
  return [...options].sort((a, b) => a.libelle.localeCompare(b.libelle));
}

/** Options triées sur leur code. */
export function trierParCode(options: readonly OptionCode[]): OptionCode[] {
  return [...options].sort((a, b) => a.code.localeCompare(b.code));
}

/** Libellé « code - libellé » (rubriques affichées « CODE|LIBELLE# - » de l'origine, déduction). */
export function codeEtLibelle(options: readonly OptionCode[]): OptionCode[] {
  return options.map((o) => ({ ...o, libelle: o.code && o.libelle ? `${o.code} - ${o.libelle}` : o.code || o.libelle }));
}

/** Sites d'apport : code CODE_SITE, libellé LIBELLE (Init de la saisie du site, l. 1267). */
export function optionsSites(lignes: readonly SitesDistilleries[]): OptionCode[] {
  return optionsDe(lignes, (s) => s.IDSITES_DISTILLERIES, (s) => s.CODE_SITE, (s) => s.LIBELLE);
}

/** Types d'apport : code CODE, libellé LIBELLE (l. 1609). */
export function optionsTypesApport(lignes: readonly ApportType[]): OptionCode[] {
  return optionsDe(lignes, (t) => t.IDAPPORT_TYPE, (t) => t.CODE, (t) => t.LIBELLE);
}

/** Zones : « code - libellé », triées sur le code (Charge_Combo_Sur_Table de CMB_ZoneViti, l. 31). */
export function optionsZones(lignes: readonly ZoneViticole[]): OptionCode[] {
  return trierParCode(codeEtLibelle(optionsDe(lignes, (z) => z.IDZONE_VITICOLE, (z) => z.CODE, (z) => z.LIBELLE)));
}

/** Types de vin : libellé, triés sur le libellé (CMB_TypeVin, l. 30). */
export function optionsTypesVin(lignes: readonly Typevin[]): OptionCode[] {
  return trierParLibelle(optionsDe(lignes, (t) => t.IDTYPEVIN, (t) => t.CODE, (t) => t.LIBELLE));
}

/** Produits : code CODE_PRODUIT, libellé LIBELLE (l. 1987). */
export function optionsProduits(lignes: readonly Produits[]): OptionCode[] {
  return optionsDe(lignes, (p) => p.IDPRODUITS, (p) => p.CODE_PRODUIT, (p) => p.LIBELLE);
}

/** Transporteurs : code CODE, libellé RAISON_SOCIALE (l. 2344). */
export function optionsTransporteurs(lignes: readonly Transporteurs[]): OptionCode[] {
  return optionsDe(lignes, (t) => t.IDTRANSPORTEURS, (t) => t.CODE, (t) => t.RAISON_SOCIALE);
}

/** Produits de paiement : code CODE, libellé LIBELLE (l. 2744). */
export function optionsProduitsPaiement(lignes: readonly ProduitsPaiement[]): OptionCode[] {
  return optionsDe(lignes, (p) => p.IDPRODUITS_PAIEMENT, (p) => p.CODE, (p) => p.LIBELLE);
}

/** Sortie de la saisie du code :la ligne dont le code est saisi (sans tenir compte de la casse ni des espaces). */
export function chercherParCode(options: readonly OptionCode[], saisie: string): OptionCode | undefined {
  const cherche = saisie.trim().toLowerCase();
  if (cherche === '') return undefined;
  return options.find((o) => o.code.trim().toLowerCase() === cherche);
}

/** Positionne_Code : code de la ligne choisie, vide pour « aucun ». */
export function codeDe(options: readonly OptionCode[], valeur: string): string {
  if (Number(valeur) <= 0) return '';
  return options.find((o) => o.valeur === valeur)?.code ?? '';
}
