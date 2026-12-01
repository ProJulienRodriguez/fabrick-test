import { BusinessError } from '../../../../core/errors/business-error';
import { anneeEtMois, avecMajuscule, nomDuMois, valeurNumerique } from './mois';

/*
 * Cl_DRM_ENTETE.Controle_DRM (docs/origine/procedures-3.md l. 1324-1377), appelé par Genere_DRM avant toute
 * génération (procedures.md l. 323-346) : feux tricolores de l'édition de la DRM (Edition de la DRM, « Actualiser (F5) »
 * et « Editer »). Niveau 2 (rouge) : la DRM n'est pas générée ; niveau 1 (orange) : simple avertissement
 * (Controle_Feux(Vrai) est silencieux et accepte l'orange, valeurs par défaut de MC_FeuxTricolores).
 */

/** Élément de feu (Ajouter_Element) : clé, niveau (1 orange, 2 rouge) et message d'origine. */
export interface ElementFeuDrm {
  cle: string;
  niveau: 1 | 2;
  message: string;
}

/** Données lues par Controle_DRM. */
export interface EntreeControleDrm {
  /** :m_AAAAMM (texte, 6 caractères attendus). */
  aaaamm: unknown;
  /** :m_IDSITES_DISTILLERIES (0 = aucun). */
  idSite: unknown;
  /** :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES : 0 ou absent si le site n'a pas de recette douane (ou est introuvable). */
  idRecetteDouaneDuSite: number | undefined;
  /** :m_DRM_DEPOSEE. */
  drmDeposee: boolean;
}

export const MESSAGE_AAAAMM_NON_SAISI = 'Année mois de DRM non saisi';
export const MESSAGE_SITE_NON_SAISI = 'Site de distillerie non saisi';
export const MESSAGE_SITE_SANS_RECETTE_DOUANE = 'Site de distillerie sans recette douane';

/** [COM-R273] SI taille(:m_AAAAMM) <> 6 → « Année mois de DRM non saisi » (rouge). */
export function controleAnneeMoisDrm(aaaamm: unknown): ElementFeuDrm | undefined {
  const texte = aaaamm === undefined || aaaamm === null ? '' : String(aaaamm);
  return texte.length === 6 ? undefined : { cle: 'AAAAMM_DRM', niveau: 2, message: MESSAGE_AAAAMM_NON_SAISI };
}

/** [COM-R274] SI :m_IDSITES_DISTILLERIES = 0 → « Site de distillerie non saisi » (rouge). */
export function controleSiteDrmSaisi(idSite: unknown): ElementFeuDrm | undefined {
  return valeurNumerique(idSite) === 0 ? { cle: 'SITES_DISTILLERIES_DRM', niveau: 2, message: MESSAGE_SITE_NON_SAISI } : undefined;
}

/**
 * [COM-R275] SI PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0
 * → « Site de distillerie sans recette douane » (rouge). Déduction : un site introuvable a une recette douane à 0.
 */
export function controleRecetteDouaneDuSite(idSite: unknown, idRecetteDouaneDuSite: number | undefined): ElementFeuDrm | undefined {
  if (valeurNumerique(idSite) === 0) return undefined;
  return (idRecetteDouaneDuSite ?? 0) === 0
    ? { cle: 'VITI_RECETTES_DOUANES_DRM', niveau: 2, message: MESSAGE_SITE_SANS_RECETTE_DOUANE }
    : undefined;
}

/** Message de [COM-R276] : « D.R.M de [Mois] [AAAA] déjà déposée », mois en lettres avec majuscule initiale. */
export function messageDrmDejaDeposee(aaaamm: string): string {
  const { mois } = anneeEtMois(aaaamm);
  return `D.R.M de ${avecMajuscule(nomDuMois(mois))} ${aaaamm.slice(0, 4)} déjà déposée`;
}

/** [COM-R276] SI :m_DRM_DEPOSEE → « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » (orange : avertissement). */
export function controleDrmDejaDeposee(aaaamm: unknown, drmDeposee: boolean): ElementFeuDrm | undefined {
  if (!drmDeposee) return undefined;
  return { cle: 'VALIDATIONDEPOT_DRM', niveau: 1, message: messageDrmDejaDeposee(String(aaaamm ?? '')) };
}

/** Controle_DRM : éléments de feu dans l'ordre de l'origine ([COM-R273] à [COM-R276]). */
export function controlerDrm(entree: EntreeControleDrm): ElementFeuDrm[] {
  return [
    controleAnneeMoisDrm(entree.aaaamm),
    controleSiteDrmSaisi(entree.idSite),
    controleRecetteDouaneDuSite(entree.idSite, entree.idRecetteDouaneDuSite),
    controleDrmDejaDeposee(entree.aaaamm, entree.drmDeposee),
  ].filter((element): element is ElementFeuDrm => element !== undefined);
}

/** Controle_Feux(Vrai) : faux s'il reste un feu rouge ; la génération est alors refusée avec le premier message rouge. */
export function verifierDrmGenerable(elements: readonly ElementFeuDrm[]): void {
  const rouge = elements.find((element) => element.niveau === 2);
  if (rouge) throw new BusinessError('invalid', rouge.message);
}

/**
 * :m_DRM_DEPOSEE. Déduction (code de l'affectation Cl_DRM_ENTETE.AAAAMM absent) : l'affectation appelle
 * Gestion_DRM.Controle_DepotDRM (procedures-4.md l. 2504-2557), qui refuse un mois quand le dernier mois de dépôt
 * validé (« Dossier[Options] » DRMDEPOTAAAAMM) est non vide et supérieur ou égal à ce mois.
 */
export function drmDeposee(dernierMoisDepose: string | undefined, aaaamm: string): boolean {
  const depot = (dernierMoisDepose ?? '').trim();
  return depot !== '' && depot >= aaaamm;
}
