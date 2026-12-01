import { BusinessError } from '../../../../core/errors/business-error';
import type { BonLivraison } from '../bon-livraison';

/*
 * Fiche bon de livraison.Controle_Fiche_Local (docs/origine/fiche_bon_livraison.md l. 758-766, règles l. 16 à 22) :
 * gclFiche:Controle_Champ_Obligatoire_Unitaire sur chaque champ obligatoire (WCP2_CWDFiche_Sur_Modele,
 * docs/origine/procedures-3.md l. 713-778). Un champ texte est vide si SansEspace(valeur) = "" ; un champ numérique
 * ou une combo, si Val(valeur) = 0 (« pas <=0 mais =0 car il y a des enreg systemes avec des id<0 »). Un champ vide
 * passe nRetour à 0 : l'enregistrement est refusé.
 *
 * Message : Controle_Champ_Obligatoire_Unitaire n'affiche rien lui-même (libellé passé en rouge, nom du champ ajouté à
 * sChampRetour) ; le message montré par gclFiche:Validation n'est pas dans l'espace. Message de la cible, signalé :
 * MESSAGE_CHAMPS_OBLIGATOIRES, suivi des libellés d'origine (sans « * ») des champs vides.
 *
 * À reprendre : « Apporteur incorrect » et « Code apporteur incorrect » (l. 1601, l. 1651) et les contrôles du code
 * postal et de la ville (l. 2416-2493, ZCODESPOSTAUX, bAutoriseVilleSansCP) — conditions sur la valeur affichée des
 * combos de l'écran et sur des réglages d'écran non décrits.
 */

export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Champs obligatoires non saisis :';

type Nature = 'texte' | 'nombre';
interface ChampObligatoire {
  propriete: keyof BonLivraison;
  libelle: string;
  nature: Nature;
}

/** Ordre de Controle_Fiche_Local ; libellés de docs/specs/fiche_bon_livraison.md (Saisies). */
const CHAMPS_OBLIGATOIRES: readonly ChampObligatoire[] = [
  // Fiche bon de livraison.Controle_Fiche_Local l. 16 : SI NUM_ENVELOPPE = ""
  { propriete: 'NUM_ENVELOPPE', libelle: "Numéro d'enveloppe", nature: 'nombre' },
  // l. 17 : SI SCMB_Site.Combo_MC = ""
  { propriete: 'IDSITES_DISTILLERIES', libelle: 'Site', nature: 'nombre' },
  // l. 18 : SI Combo_ApporteursCode = ""
  { propriete: 'IDAPPORTEURS', libelle: 'Apporteur', nature: 'nombre' },
  // l. 19 : SI SCMB_Produit.Combo_MC = ""
  { propriete: 'IDPRODUITS', libelle: 'Produit', nature: 'nombre' },
  // l. 20 : SI SCMB_Transporteur.Combo_MC = ""
  { propriete: 'IDTRANSPORTEURS', libelle: 'Transporteur', nature: 'nombre' },
  // l. 21 : SI COMBO_ZCODESPOSTAUX = "" (combo liée à BON_LIVRAISON.VILLE, libellé du champ SAI_CODEPOSTAL)
  { propriete: 'VILLE', libelle: 'Commune de dépôt', nature: 'texte' },
  // l. 22 : SI QUANTITE = ""
  { propriete: 'QUANTITE', libelle: 'Quantité', nature: 'nombre' },
];

function estVide(valeur: unknown, nature: Nature): boolean {
  if (valeur === undefined || valeur === null) return true;
  if (nature === 'texte') return String(valeur).trim() === '';
  const nombre = Number(String(valeur).trim() === '' ? 0 : valeur);
  return !Number.isFinite(nombre) || nombre === 0;
}

/** Libellés des champs obligatoires vides, dans l'ordre de Controle_Fiche_Local. */
export function champsObligatoiresManquants(saisie: Partial<BonLivraison>): string[] {
  return CHAMPS_OBLIGATOIRES.filter((champ) => estVide(saisie[champ.propriete], champ.nature)).map((champ) => champ.libelle);
}

/** Refuse l'enregistrement d'un bon de livraison dont un champ obligatoire est vide. */
export function verifierBonLivraison(saisie: Partial<BonLivraison>): void {
  const manquants = champsObligatoiresManquants(saisie);
  if (manquants.length > 0) throw new BusinessError('invalid', `${MESSAGE_CHAMPS_OBLIGATOIRES} ${manquants.join(', ')}`);
}
