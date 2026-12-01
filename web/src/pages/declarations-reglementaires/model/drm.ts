/*
 * Règles d'écran de l'édition de la DRM (docs/origine/fen_drm_edition.md), en fonctions pures (sans React).
 * Les contrôles [COM-R273] à [COM-R276] restent au serveur (controler-drm, generer-drm : CONTRAT-LOT.md) :
 * aucune règle métier n'est recodée ici, seulement la mise en forme de la saisie et des réponses.
 */
import type { CorpsGenererDrm, ElementFeuDrm, EtatDepotDrm, LigneDrm, NombreApi, QuantiteDrm, RubriqueDrm } from '../../../entities/drm-compteurs-alcool-mensuel';

/**
 * Libellés des mois de la liste « Mois : » (Charge_Combo_Mois, docs/origine/procedures.md l. 1120-1128) :
 * NuméroDeMoisVersLettre(1 à 12), première lettre en majuscule.
 */
export const MOIS_DRM: ReadonlyArray<string> = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

/** Libellé d'un mois (« 3 » → « Mars ») ; vide hors 1 à 12. */
export function libelleMois(mois: string): string {
  const numero = Number(mois);
  return Number.isInteger(numero) && numero >= 1 && numero <= 12 ? MOIS_DRM[numero - 1] : '';
}

/**
 * Mois de la DRM (MAJ_AAAAMM, l. 370-378 : gauche(dDate, 6) d'une date dont l'année et le mois sont saisis) :
 * année sur 4 chiffres puis mois sur 2 chiffres. Déduction : vide si l'année ou le mois manque, pour que le
 * serveur le signale ([COM-R273]).
 */
export function aaaamm(annee: string, mois: string): string {
  const a = annee.trim();
  const m = mois.trim();
  if (a === '' || m === '') return '';
  return `${a.padStart(4, '0')}${m.padStart(2, '0')}`;
}

/** Année et mois saisis à l'écran (valeurs des champs). */
export interface PeriodeSaisie {
  annee: string;
  mois: string;
}

/**
 * Période proposée à l'ouverture (déclarations globales, l. 26-35) : mois suivant le dernier dépôt
 * (`prochainMoisDrm`, calculé par le serveur) ; sans dépôt, le mois du jour (déduction : une date WinDev non
 * affectée vaut le jour).
 */
export function moisOuverture(depot: Pick<EtatDepotDrm, 'prochainMoisDrm'> | null, aujourdhui: { annee: number; mois: number }): PeriodeSaisie {
  const prochain = depot?.prochainMoisDrm ?? '';
  if (/^\d{6}$/.test(prochain)) {
    return { annee: prochain.slice(0, 4), mois: String(Number(prochain.slice(4, 6))) };
  }
  return { annee: String(aujourdhui.annee), mois: String(aujourdhui.mois) };
}

/** Élément d'un feu, au format attendu par la page Détail des messages (Gestion_FeuxTricolores). */
export interface ElementFeuDrmEcran extends ElementFeuDrm {
  deblocable: boolean;
  debloquee: boolean;
}

/**
 * Éléments du feu au format du Détail des messages : Controle_DRM passe Faux (bDeblocable) à tous ses appels
 * Ajouter_Element (docs/origine/procedures-3.md l. 1354-1370), donc aucun élément n'est déblocable.
 */
export function versGestionFeux(elements: ReadonlyArray<ElementFeuDrm>): ElementFeuDrmEcran[] {
  return elements.map((element) => ({ cle: element.cle, niveau: element.niveau, message: element.message, deblocable: false, debloquee: false }));
}

/** Éléments avec leur état débloqué : seul un élément déblocable dont la clé est rendue par le détail l'est. */
export function appliquerDeblocages(elements: ReadonlyArray<ElementFeuDrmEcran>, clesDebloquees: ReadonlyArray<string>): ElementFeuDrmEcran[] {
  return elements.map((element) => ({ ...element, debloquee: element.deblocable && clesDebloquees.includes(element.cle) }));
}

/** Clés débloquées par « Déverrouiller les erreurs bloquantes » (Debloquer_TousFeuxRouge) : les éléments déblocables. */
export function clesDeverrouillees(elements: ReadonlyArray<ElementFeuDrmEcran>): string[] {
  return elements.filter((element) => element.deblocable).map((element) => element.cle);
}

export type CouleurFeuDrm = 'rouge' | 'orange' | 'vert';

/** Feu allumé (Gerer_Allumage_Feux) : rouge s'il reste un niveau 2 non débloqué, orange s'il y a un niveau 1, vert sinon. */
export function couleurFeux(elements: ReadonlyArray<Pick<ElementFeuDrmEcran, 'niveau' | 'debloquee'>>): CouleurFeuDrm {
  if (elements.some((element) => element.niveau >= 2 && !element.debloquee)) return 'rouge';
  if (elements.some((element) => element.niveau === 1)) return 'orange';
  return 'vert';
}

/** Choix de la liste « Sous entrepositaire : » qui envoie `tousSousEntrepositaires` (ligne « Tous »). */
export const TOUS_SOUS_ENTREPOSITAIRES = 'tous';

/** Option d'une liste déroulante de l'écran. */
export interface OptionDrm {
  valeur: string;
  libelle: string;
}

/**
 * Options de « Sous entrepositaire : » (IDSITES_DISTILLERIES, sélection d'une ligne, l. 844-847) : une ligne
 * « aucun » (valeur 0), les sous-entrepositaires du site triés par libellé, puis « Tous » si la liste compte plus
 * d'une ligne. À reprendre : libellé de la ligne « aucun » (variables.sAucun, absent de l'espace) ; « — » en attendant.
 */
export function optionsSousEntrepositaires(sousEntrepositaires: ReadonlyArray<{ IDSOUS_ENTREPOSITAIRES?: number; LIBELLE?: string }>): OptionDrm[] {
  const tries = [...sousEntrepositaires].sort((a, b) => (a.LIBELLE ?? '').localeCompare(b.LIBELLE ?? '', 'fr'));
  const options: OptionDrm[] = [
    { valeur: '0', libelle: '—' },
    ...tries.map((se) => ({ valeur: String(se.IDSOUS_ENTREPOSITAIRES ?? 0), libelle: se.LIBELLE ?? '' })),
  ];
  return options.length > 1 ? [...options, { valeur: TOUS_SOUS_ENTREPOSITAIRES, libelle: 'Tous' }] : options;
}

/** Saisie de l'écran transmise à `generer-drm`. */
export interface SaisieDrm extends PeriodeSaisie {
  idSite: string;
  sousEntrepositaire: string;
  typeDrm: string;
  typeEtat: string;
}

function entier(valeur: string): number {
  const nombre = Number(valeur);
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Corps de `controler-drm` (Controle_DRM) : mois et site. */
export function corpsControle(saisie: PeriodeSaisie & { idSite: string }): { AAAAMM: string; IDSITES_DISTILLERIES: number } {
  return { AAAAMM: aaaamm(saisie.annee, saisie.mois), IDSITES_DISTILLERIES: entier(saisie.idSite) };
}

/**
 * Corps de `generer-drm` (RAD_VALIDE → Genere_DRM(Sel_Detaillee)) ; « Tous » : IDSOUS_ENTREPOSITAIRES 0 et
 * tousSousEntrepositaires (IDSOUS_ENTREPOSITAIRES, sélection d'une ligne, l. 870-876).
 * À reprendre : masquerMatierePremiere, masquerAlcool, masquerProduitFini (Int_Masquer[1..3], l. 891-893) :
 * l'écran n'a qu'une case « Masquer » et les libellés des trois options sont inconnus ; ils ne sont pas envoyés.
 */
export function corpsGeneration(saisie: SaisieDrm): CorpsGenererDrm {
  const tous = saisie.sousEntrepositaire === TOUS_SOUS_ENTREPOSITAIRES;
  return {
    ...corpsControle(saisie),
    IDSOUS_ENTREPOSITAIRES: tous ? 0 : entier(saisie.sousEntrepositaire),
    tousSousEntrepositaires: tous,
    typeDrm: entier(saisie.typeDrm),
    typeEtat: entier(saisie.typeEtat),
  };
}

/** Colonnes de TableDRM (quantité, piquette) et leur rubrique dans la réponse (RAD_VALIDE, l. 156-194). */
export type ColonneDrm =
  | 'STOCK_DEBUT'
  | 'STOCK_PIQUETTE_DEBUT'
  | 'ACHAT'
  | 'ACHAT_PIQUETTE'
  | 'APPORT'
  | 'APPORT_PIQUETTE'
  | 'MISE_EN_OEUVRE_ENTREE'
  | 'MISE_EN_OEUVRE_PIQUETTE_ENTREE'
  | 'ENTREE_DIVERSE'
  | 'ENTREE_DIVERSE_PIQUETTE'
  | 'ENTREES'
  | 'ENTREES_PIQUETTE'
  | 'MISE_EN_OEUVRE_SORTIE'
  | 'MISE_EN_OEUVRE_PIQUETTE_SORTIE'
  | 'DAA_DAE_DAC'
  | 'DAA_DAE_DAC_PIQUETTE'
  | 'DSA'
  | 'DSA_PIQUETTE'
  | 'CF'
  | 'CF_PIQUETTE'
  | 'DEMI_DROIT'
  | 'DEMI_DROIT_PIQUETTE'
  | 'SORTIE_DIVERSE'
  | 'SORTIE_DIVERSE_PIQUETTE'
  | 'SORTIES'
  | 'SORTIES_PIQUETTE'
  | 'STOCK_FIN'
  | 'STOCK_PIQUETTE_FIN'
  | 'MANQUANT'
  | 'MANQUANT_PIQUETTE';

const CORRESPONDANCE: ReadonlyArray<readonly [ColonneDrm, ColonneDrm, RubriqueDrm]> = [
  ['STOCK_DEBUT', 'STOCK_PIQUETTE_DEBUT', 'STOCK_DEBUT'],
  ['ACHAT', 'ACHAT_PIQUETTE', 'ACHAT'],
  ['APPORT', 'APPORT_PIQUETTE', 'APPORT'],
  ['MISE_EN_OEUVRE_ENTREE', 'MISE_EN_OEUVRE_PIQUETTE_ENTREE', 'MISE_EN_OEUVRE_ENTREE'],
  ['ENTREE_DIVERSE', 'ENTREE_DIVERSE_PIQUETTE', 'DIVERS_ENTREE'],
  ['ENTREES', 'ENTREES_PIQUETTE', 'ENTREE'],
  ['MISE_EN_OEUVRE_SORTIE', 'MISE_EN_OEUVRE_PIQUETTE_SORTIE', 'MISE_EN_OEUVRE_SORTIE'],
  ['DAA_DAE_DAC', 'DAA_DAE_DAC_PIQUETTE', 'DAA_DAEE_DAC_SORTIE'],
  ['DSA', 'DSA_PIQUETTE', 'DSA_SORTIE'],
  ['CF', 'CF_PIQUETTE', 'CF_SORTIE'],
  ['DEMI_DROIT', 'DEMI_DROIT_PIQUETTE', 'DEMIDROIT_SORTIE'],
  ['SORTIE_DIVERSE', 'SORTIE_DIVERSE_PIQUETTE', 'DIVERS_SORTIE'],
  ['SORTIES', 'SORTIES_PIQUETTE', 'SORTIE'],
  ['STOCK_FIN', 'STOCK_PIQUETTE_FIN', 'STOCK_FIN'],
  ['MANQUANT', 'MANQUANT_PIQUETTE', 'MANQUANT'],
];

/** Colonnes à 0 dans la ligne en alcool pur (l. 211, 224, 226) en plus de toutes les colonnes piquette. */
const ZERO_EN_ALCOOL_PUR: ReadonlyArray<ColonneDrm> = ['MISE_EN_OEUVRE_ENTREE', 'CF', 'DEMI_DROIT'];

/** Ligne affichée dans le tableau des mouvements. */
export interface LigneTableauDrm {
  cle: string;
  IDPRODUITS_DOUANES: number;
  LIBELLE_PRODUITS_DOUANES: string;
  /** À reprendre : code de la catégorie (tTab_CategorieProduit inconnu) ; l'identifiant est affiché. */
  CATEGORIE: string;
  UNITE: string;
  /** Ligne d'équivalence en alcool pur (italique à l'origine). */
  alcoolPur: boolean;
  valeurs: Record<ColonneDrm, NombreApi | undefined>;
}

function valeursProduit(quantites: LigneDrm['quantites']): Record<ColonneDrm, NombreApi | undefined> {
  const valeurs = {} as Record<ColonneDrm, NombreApi | undefined>;
  for (const [colonne, colonnePiquette, rubrique] of CORRESPONDANCE) {
    const quantite: QuantiteDrm = quantites[rubrique] ?? {};
    valeurs[colonne] = quantite.qte;
    valeurs[colonnePiquette] = quantite.piquette;
  }
  return valeurs;
}

function valeursAlcoolPur(quantites: LigneDrm['quantites']): Record<ColonneDrm, NombreApi | undefined> {
  const valeurs = {} as Record<ColonneDrm, NombreApi | undefined>;
  for (const [colonne, colonnePiquette, rubrique] of CORRESPONDANCE) {
    valeurs[colonne] = ZERO_EN_ALCOOL_PUR.includes(colonne) ? 0 : quantites[rubrique]?.alcoolPuissance;
    valeurs[colonnePiquette] = 0;
  }
  return valeurs;
}

/**
 * Lignes du tableau (RAD_VALIDE, l. 151-243) : une ligne par produit douane ; si DRM_LiesVin_En_ALCP, une seconde
 * ligne en alcool pur suit (unité « hlAP », valeurs alcoolPuissance, piquette, mise en œuvre en entrée, conso. fam.
 * et demi-droit à 0).
 */
export function lignesTableau(lignes: ReadonlyArray<LigneDrm>): LigneTableauDrm[] {
  return lignes.flatMap((ligne, indice) => {
    const commun = {
      IDPRODUITS_DOUANES: ligne.IDPRODUITS_DOUANES,
      LIBELLE_PRODUITS_DOUANES: ligne.LIBELLE_PRODUITS_DOUANES ?? '',
      CATEGORIE: (ligne.ID_CATEGORIE_PRODUIT ?? 0) > 0 ? String(ligne.ID_CATEGORIE_PRODUIT) : '',
    };
    const produit: LigneTableauDrm = { ...commun, cle: `${indice}-${ligne.IDPRODUITS_DOUANES}`, UNITE: ligne.LIBELLE_UNITE_1 ?? '', alcoolPur: false, valeurs: valeursProduit(ligne.quantites) };
    if (!ligne.DRM_LiesVin_En_ALCP) return [produit];
    return [produit, { ...commun, cle: `${indice}-${ligne.IDPRODUITS_DOUANES}-ap`, UNITE: 'hlAP', alcoolPur: true, valeurs: valeursAlcoolPur(ligne.quantites) }];
  });
}

/**
 * Message après « Actualiser (F5) » ou « Éditer la DRM » réussi : l'avertissement orange renvoyé par le serveur
 * ([COM-R276] « D.R.M de <Mois> <AAAA> déjà déposée »), sinon « Enregistré. » (la génération écrit les compteurs
 * mensuels et les opérations).
 */
export function messageApresGeneration(elements: ReadonlyArray<ElementFeuDrm>): { texte: string; avertissement: boolean } {
  const orange = elements.find((element) => element.niveau === 1);
  return orange ? { texte: orange.message, avertissement: true } : { texte: 'Enregistré.', avertissement: false };
}

/** Lignes par page du tableau (pages de 50 lignes au plus). */
export const LIGNES_PAR_PAGE_DRM = 50;

/** Lignes d'une page (numérotée à partir de 0) et rangs affichés par la pagination. */
export function pageDeLignes<T>(lignes: ReadonlyArray<T>, page: number): { lignes: T[]; debut: number; fin: number } {
  const debut = page * LIGNES_PAR_PAGE_DRM;
  const extrait = lignes.slice(debut, debut + LIGNES_PAR_PAGE_DRM);
  return { lignes: extrait, debut: extrait.length > 0 ? debut + 1 : 0, fin: debut + extrait.length };
}
