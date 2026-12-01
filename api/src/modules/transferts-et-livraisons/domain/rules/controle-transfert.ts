import { BusinessError } from '../../../../core/errors/business-error';
import { exigerConfirmation } from '../../../../core/confirmation';
import type { ApportTransfert } from '../apport-transfert';
import { estUnLiquide, estUnFluide, estUnSolide } from './type-produit';

/*
 * Feux tricolores de la fiche transfert d'apports : Fiche transfert d'apports.Actualiser_Feux
 * (docs/origine/fiche_apport_transfert.md l. 796-893), appelée à chaque sortie de champ et relue à la validation
 * par Controle_Fiche_Local → FeuxTricolores.Controle_Feux() (l. 1357-1373).
 *
 * Niveaux (Ajouter_Element, l. 1852-1854) : 2 = feu rouge (bloque l'enregistrement), 1 = feu orange.
 * Controle_Feux est appelé avec ses valeurs par défaut (bSilencieuxSurOrange = Vrai, bValeurSurOrangeSilencieux = Vrai,
 * l. 1924) : un feu orange n'empêche pas l'enregistrement (déduction de ces valeurs par défaut).
 * Un feu rouge « débloquable » (bDeblocable = Vrai : les deux feux « Quantite ») peut être levé par l'utilisateur
 * (« Déverrouiller les erreurs bloquantes », Debloquer_TousFeuxRouge) : côté serveur, 409 confirmation_requise avec
 * le message du feu, levé par `deverrouille`.
 *
 * Controle_Fiche_Local (l. 1359-1369) exige aussi libellé, type d'apport, date, sites et produit, et, si le produit est
 * un liquide, alcool pur et degré (Controle_Champ_Obligatoire_Unitaire : valeur numérique = 0 → vide, sans message
 * propre) : ces mêmes conditions sont celles des feux rouges ci-dessous, dont le message d'origine est repris (déduction).
 *
 * Disponible (REQ_ProduitsPoidsVolumeDispo, l. 836-848, 856, 866) : reçu en paramètre.
 * - `undefined` : disponible inconnu (SQL de la requête absent, adaptateur provisoire) → les trois feux qui le lisent
 *   (« Produit non autorisé… », « Le poids saisi est supérieur… », « Le volume saisi est supérieur… ») ne s'allument pas.
 * - `null` : la requête ne renvoie aucune ligne → « Produit non autorisé pour ce type d'apport! ». Les comparaisons
 *   poids/volume se font alors contre 0 (déduction : buffer de la requête vide après HExécuteRequête sans ligne).
 *
 * À reprendre : MonOperation:Controle_Operation() (l. 804-806), contrôles de l'opération de relogement générée quand
 * Transfert_Avec_Relogement_Prod() est vrai — génération par Cl_Operation_Generique, du lot propriétaire des opérations
 * (DEC-32), sans surface publique dans l'espace.
 */

export const NIVEAU_ROUGE = 2;
export const NIVEAU_ORANGE = 1;

/** Un feu allumé par la saisie (FeuxTricolores.Ajouter_Element). */
export interface ElementFeu {
  cle: string;
  niveau: number;
  message: string;
  deblocable: boolean;
}

/** Ligne de REQ_ProduitsPoidsVolumeDispo utile aux feux (poids et volume disponibles). */
export interface DisponibleProduit {
  POIDSNET?: number | string | null;
  VOLUME?: number | string | null;
}

/** Ce que les feux lisent en dehors de la saisie. */
export interface ContexteProduit {
  /** monProduit.TypeMLV (RecupererProduit : produit introuvable → enregistrement vide, TypeMLV ""). */
  typeMLV?: string;
  /** REQ_ProduitsPoidsVolumeDispo pour le produit : undefined = inconnu, null = aucune ligne. */
  disponible?: DisponibleProduit | null;
}

export const MESSAGE_LIBELLE_OBLIGATOIRE = 'Libellé obligatoire!';
/** Double espace d'origine conservé (l. 816). */
export const MESSAGE_TYPE_APPORT_OBLIGATOIRE = "Type d'apport  obligatoire!";
export const MESSAGE_DATE_INCORRECTE = 'Date du transfert incorrecte';
export const MESSAGE_SITE_ORIGINE_OBLIGATOIRE = "Site d'origine obligatoire!";
export const MESSAGE_SITE_DESTINATION_OBLIGATOIRE = 'Site de destination obligatoire!';
export const MESSAGE_SITES_IDENTIQUES = "Les sites d'origine et de destination doivent être différents";
export const MESSAGE_PRODUIT_OBLIGATOIRE = 'Produit obligatoire!';
export const MESSAGE_PRODUIT_NON_AUTORISE = "Produit non autorisé pour ce type d'apport!";
export const MESSAGE_POIDS_OBLIGATOIRE = 'Poids net obligatoire!';
export const MESSAGE_POIDS_SUPERIEUR = 'Le poids saisi est supérieur au poids disponible pour ce produit!';
export const MESSAGE_VOLUME_OBLIGATOIRE = 'Volume obligatoire!';
export const MESSAGE_VOLUME_SUPERIEUR = 'Le volume saisi est supérieur au volume disponible pour ce produit!';
export const MESSAGE_DEGRE_OBLIGATOIRE = 'Degré obligatoire!';
export const MESSAGE_ALCP_OBLIGATOIRE = 'Alcool puissance obligatoire!';
export const MESSAGE_TIMBRE_ABSENT = 'N° de timbre absent';
export const MESSAGE_ACCOMPAGNEMENT_ABSENT = "N° d'accompagnement absent";

/** Valeur numérique d'un champ ou d'une combo : vide, null ou non numérique valent 0. */
function nombre(valeur: unknown): number {
  const n = Number(valeur ?? 0);
  return Number.isFinite(n) ? n : 0;
}

/** Égalité souple WLanguage `~= ""` : texte vide une fois les espaces de début et de fin retirés. */
function estVide(valeur: unknown): boolean {
  return valeur === undefined || valeur === null || String(valeur).trim() === '';
}

/** Arrondi WLanguage (au plus proche, moitié loin de zéro) à `decimales` décimales. */
export function arrondi(valeur: number, decimales = 0): number {
  const facteur = 10 ** decimales;
  return (Math.sign(valeur) * Math.round(Math.abs(valeur) * facteur)) / facteur;
}

const DATE_HEURE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

function joursDuMois(annee: number, mois: number): number {
  if (mois === 2) return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0 ? 29 : 28;
  return [4, 6, 9, 11].includes(mois) ? 30 : 31;
}

/** DateheureValide(Date de départ) : date du calendrier (et heure, si elle est donnée) réelle. */
export function dateHeureValide(valeur: unknown): boolean {
  if (valeur instanceof Date) return !Number.isNaN(valeur.getTime());
  if (typeof valeur !== 'string') return false;
  const morceaux = DATE_HEURE.exec(valeur.trim());
  if (!morceaux) return false;
  const [annee, mois, jour, heure, minute, seconde] = morceaux.slice(1, 7).map((m) => (m === undefined ? 0 : Number(m)));
  const jourReel = annee > 0 && mois >= 1 && mois <= 12 && jour >= 1 && jour <= joursDuMois(annee, mois);
  return jourReel && heure < 24 && minute < 60 && seconde < 60;
}

const rouge = (cle: string, message: string, deblocable = false): ElementFeu => ({ cle, niveau: NIVEAU_ROUGE, message, deblocable });
const orange = (cle: string, message: string): ElementFeu => ({ cle, niveau: NIVEAU_ORANGE, message, deblocable: false });

/** Feux rouges des champs obligatoires et des sites (Actualiser_Feux l. 812-830). */
function feuxEntete(saisie: Partial<ApportTransfert>): ElementFeu[] {
  const feux: ElementFeu[] = [];
  // Fiche transfert d'apports.Actualiser_Feux l. 31 : SI Libellé ~= "" → « Libellé obligatoire! »
  if (estVide(saisie.LIBELLE)) feux.push(rouge('Libelle', MESSAGE_LIBELLE_OBLIGATOIRE));
  // Fiche transfert d'apports.Actualiser_Feux l. 34 : SI CMB_IDAPPORT_TYPE <= 0 → « Type d'apport  obligatoire! »
  if (nombre(saisie.IDAPPORT_TYPE) <= 0) feux.push(rouge('ApportType', MESSAGE_TYPE_APPORT_OBLIGATOIRE));
  // Fiche transfert d'apports.Actualiser_Feux l. 37 : SI PAS DateheureValide(dDateHeureTest) → « Date du transfert incorrecte »
  if (!dateHeureValide(saisie.DATE_MVT)) feux.push(rouge('DateMVT', MESSAGE_DATE_INCORRECTE));
  const origine = nombre(saisie.IDSITES_DISTILLERIES_ORIGINE);
  const destination = nombre(saisie.IDSITES_DISTILLERIES_DESTINATION);
  // Fiche transfert d'apports.Actualiser_Feux l. 40 : SI CMB_SiteOrigine <= 0 → « Site d'origine obligatoire! »
  if (origine <= 0) feux.push(rouge('SiteOrigine', MESSAGE_SITE_ORIGINE_OBLIGATOIRE));
  // Fiche transfert d'apports.Actualiser_Feux l. 43 : SI CMB_SiteDestination <= 0 → « Site de destination obligatoire! »
  if (destination <= 0) feux.push(rouge('SiteDestination', MESSAGE_SITE_DESTINATION_OBLIGATOIRE));
  // Fiche transfert d'apports.Actualiser_Feux l. 47 : SI CMB_SiteDestination > 0 ET CMB_SiteDestination = CMB_SiteOrigine
  if (destination > 0 && destination === origine) feux.push(rouge('MemeSites', MESSAGE_SITES_IDENTIQUES));
  return feux;
}

/** Actualiser_Feux l. 853-859 : produit solide (S, M), poids net. */
function feuxPoids(saisie: Partial<ApportTransfert>, disponible: DisponibleProduit | null | undefined): ElementFeu[] {
  // Fiche transfert d'apports.Actualiser_Feux l. 72 : (S ou M) ET Poids net = 0 → « Poids net obligatoire! »
  if (nombre(saisie.POIDSNET) === 0) return [rouge('Poids', MESSAGE_POIDS_OBLIGATOIRE)];
  if (disponible === undefined) return [];
  // Fiche transfert d'apports.Actualiser_Feux l. 76 : arrondi(poids saisi) > arrondi(poids disponible) → débloquable
  const poids = arrondi(nombre(saisie.POIDSNET));
  const poidsStock = arrondi(nombre(disponible?.POIDSNET));
  return poids !== poidsStock && poids > poidsStock ? [rouge('Quantite', MESSAGE_POIDS_SUPERIEUR, true)] : [];
}

/** Actualiser_Feux l. 863-869 : produit fluide (F, L, V), volume. */
function feuxVolume(saisie: Partial<ApportTransfert>, disponible: DisponibleProduit | null | undefined): ElementFeu[] {
  // Fiche transfert d'apports.Actualiser_Feux l. 82 : (F, L ou V) ET Volume = 0 → « Volume obligatoire! »
  if (nombre(saisie.VOLUME) === 0) return [rouge('Volume', MESSAGE_VOLUME_OBLIGATOIRE)];
  if (disponible === undefined) return [];
  // Fiche transfert d'apports.Actualiser_Feux l. 86 : Arrondi(volume saisi, 4) > Arrondi(volume disponible, 4) → débloquable
  const volume = arrondi(nombre(saisie.VOLUME), 4);
  const volumeStock = arrondi(nombre(disponible?.VOLUME), 4);
  return volume !== volumeStock && volume > volumeStock ? [rouge('Quantite', MESSAGE_VOLUME_SUPERIEUR, true)] : [];
}

/** Bloc produit d'Actualiser_Feux (l. 832-872). */
function feuxProduit(saisie: Partial<ApportTransfert>, produit: ContexteProduit): ElementFeu[] {
  // Fiche transfert d'apports.Actualiser_Feux l. 51 : SI CMB_Produits <= 0 → « Produit obligatoire! »
  if (nombre(saisie.IDPRODUITS) <= 0) return [rouge('Produit', MESSAGE_PRODUIT_OBLIGATOIRE)];
  const feux: ElementFeu[] = [];
  // Fiche transfert d'apports.Actualiser_Feux l. 65 : HNbEnr(REQ_ProduitsPoidsVolumeDispo) = 0 → « Produit non autorisé… »
  if (produit.disponible === null) feux.push(rouge('ProduitApportType', MESSAGE_PRODUIT_NON_AUTORISE));
  const type = produit.typeMLV ?? '';
  if (estUnSolide(type)) feux.push(...feuxPoids(saisie, produit.disponible));
  if (estUnFluide(type)) feux.push(...feuxVolume(saisie, produit.disponible));
  return feux;
}

/** Degré et alcool pur des liquides (Actualiser_Feux l. 874-879). */
function feuxAlcool(saisie: Partial<ApportTransfert>, produit: ContexteProduit): ElementFeu[] {
  if (!estUnLiquide(produit.typeMLV ?? '')) return [];
  const feux: ElementFeu[] = [];
  // Fiche transfert d'apports.Actualiser_Feux l. 93 : SAI_Degre = 0 ET liquide → « Degré obligatoire! »
  if (nombre(saisie.DEGRE) === 0) feux.push(rouge('Degre', MESSAGE_DEGRE_OBLIGATOIRE));
  // Fiche transfert d'apports.Actualiser_Feux l. 96 : SAI_alcp = 0 ET liquide → « Alcool puissance obligatoire! »
  if (nombre(saisie.ALCP) === 0) feux.push(rouge('Alcp', MESSAGE_ALCP_OBLIGATOIRE));
  return feux;
}

/**
 * Feux allumés par une saisie de transfert, dans l'ordre d'Actualiser_Feux. Ne lève rien : c'est ce que la fiche
 * affiche (feu vert si la liste est vide).
 */
export function feuxDuTransfert(saisie: Partial<ApportTransfert>, produit: ContexteProduit = {}): ElementFeu[] {
  const feux = [...feuxEntete(saisie), ...feuxProduit(saisie, produit), ...feuxAlcool(saisie, produit)];
  // Fiche transfert d'apports.Actualiser_Feux l. 101 : SI Numéro de timbre ~= "" → feu orange « N° de timbre absent »
  if (estVide(saisie.NUM_TIMBRE)) feux.push(orange('SAI_NUM_TIMBRE', MESSAGE_TIMBRE_ABSENT));
  // Fiche transfert d'apports.Actualiser_Feux l. 104 : SI Numéro d'accompagnement ~= "" → feu orange « N° d'accompagnement absent »
  if (estVide(saisie.NUM_DOC_ACCOMPAGNEMENT)) feux.push(orange('SAI_NUM_DOC_ACCOMPAGNEMENT', MESSAGE_ACCOMPAGNEMENT_ABSENT));
  return feux;
}

/**
 * Validation de la fiche (Controle_Fiche_Local → Controle_Feux) : le premier feu rouge non débloquable refuse en 400
 * avec son message d'origine ; un feu rouge débloquable demande à être déverrouillé (409 confirmation_requise, message
 * du feu) tant que `deverrouille` est faux ; les feux orange laissent passer.
 */
export function verifierTransfert(saisie: Partial<ApportTransfert>, produit: ContexteProduit = {}, deverrouille = false): void {
  const rouges = feuxDuTransfert(saisie, produit).filter((feu) => feu.niveau === NIVEAU_ROUGE);
  const bloquant = rouges.find((feu) => !feu.deblocable);
  if (bloquant) throw new BusinessError('invalid', bloquant.message);
  const deblocable = rouges.find((feu) => feu.deblocable);
  if (deblocable) exigerConfirmation(deverrouille, deblocable.message);
}
