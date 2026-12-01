import { aaaammDe, jourMois, partieDate, partieHeure } from './date-operation';
import { moisEnLettres, TYPE_OPERATION } from './types-operation';

/*
 * Cl_Operation_Generique.Controle_Operation (docs/origine/procedures.md l. 810-1208) : chaque contrôle
 * allume un « feu » (Gestion_FeuxTricolores.Ajouter_Element) de niveau 1 (orange, avertissement) ou 2
 * (rouge, erreur bloquante), avec le message d'origine. Les valeurs de paramètres et la présence d'un
 * compteur alcoolique sur le site sont reçues en paramètre (fonction pure).
 *
 * À reprendre : contrôles de chaque ligne (Cl_OPERATION_LIGNE_Generique.Controle_Operation_Ligne_En_Sortie /
 * _En_Entree, l. 1198-1204) : code de la classe absent des documents.
 */

export type NiveauFeu = 1 | 2;

/** Un feu allumé : clé d'origine (sCleErreur), niveau et message. */
export interface Feu {
  cle: string;
  niveau: NiveauFeu;
  message: string;
}

/** Ligne saisie : SAISIE_PAR_OPERATEUR est un membre de la ligne à l'écran (inventaire). */
export interface LigneSaisie {
  SAISIE_PAR_OPERATEUR?: boolean;
}

type Valeur = string | number | boolean | null | undefined;

/** Opération saisie à l'écran : en-tête (OPERATIONS_ENTETES), membres de l'écran et lignes. */
export interface OperationSaisie {
  DATE_MVT?: Valeur;
  LIBELLE_OPERATION?: Valeur;
  IDTYPE_OPERATION?: Valeur;
  IDSITES_DISTILLERIES?: Valeur;
  LIBELLE_SITE?: Valeur;
  IDSOUS_ENTREPOSITAIRES?: Valeur;
  IDSITES_DISTILLERIES_EXTERNE?: Valeur;
  IDSOUS_ENTREPOSITAIRES_EXTERNE?: Valeur;
  IDCOMPTEURS_ALCOOL?: Valeur;
  INDEX_ALCOOL_APRES?: Valeur;
  INDEX_VOLUME_APRES?: Valeur;
  NUM_TIMBRE?: Valeur;
  NUM_DOC_ACCOMPAGNEMENT?: Valeur;
  IDFOURNISSEURS?: Valeur;
  IDCLIENTS?: Valeur;
  IDTYPE_SORTIE?: Valeur;
  IDTYPE_REGIE?: Valeur;
  /** m_CODE_SOUS_ENTREPOSITAIRE et m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE : membres de l'écran. */
  CODE_SOUS_ENTREPOSITAIRE?: Valeur;
  CODE_SOUS_ENTREPOSITAIRE_EXTERNE?: Valeur;
  /** Membre GENERATION_RELOGEMENT_ENTREE de l'opération (relogement sortie). */
  GENERATION_RELOGEMENT_ENTREE?: boolean;
  lignesEntrees: readonly LigneSaisie[];
  lignesSorties: readonly LigneSaisie[];
}

/** Valeurs lues hors de l'opération. */
export interface ContexteControle {
  /** Parametre_Lit("Dossier[Options]", "DRMDEPOTAAAAMM") (Controle_DepotDRM). */
  drmDeposeeAAAAMM: string | undefined;
  /** Parametre_Lit("Dossier[Préférences]", "DateManquant") (inventaire seulement). */
  dateManquant: string | undefined;
  /** HLitRecherchePremier(COMPTEURS_ALCOOL, IDSITES_DISTILLERIES, :IDSITES_DISTILLERIES) trouve une ligne. */
  siteAUnCompteur: boolean;
}

export const MESSAGES = {
  date: "Date de l'opération non valide",
  heure: "Heure de l'opération non valide",
  libelle: "Libelle de l'opération non saisi",
  type: "Type de l'opération non défini",
  site: 'Site apporteur non saisi',
  inventaireVide: "Aucun produits dans l'inventaire",
  inventaireNonSaisi: "Aucun produit saisi dans l'inventaire",
  sortieApport: 'Présence de produits en sortie non autorisé en apport',
  sortieAchat: 'Présence de produits en sortie non autorisé en achat',
  aucuneEntree: 'Aucun produits en entrée',
  aucuneSortie: 'Aucun produits en sortie',
  timbre: 'Numéro de timbre non saisi',
  accompagnement: "Numéro d'accompagnement non saisi",
  fournisseur: 'Fournisseur obligatoire en achat',
  siteOrigine: "Site apporteur d'origine non saisi",
  siteOrigineIdentique: "Site apporteur d'origine identique à celui de destination",
  compteur: 'Compteur alcoolique non saisi',
  indexAlcool: 'Compteur alcoolique index alcool après à 0',
  indexVolume: 'Compteur alcoolique index volume après à 0',
  aucunProduit: 'Aucun produits saisi',
  entreeRelogementSortie: 'Présence de produits en entrée non autorisé en relogement sortie',
  siteDestination: 'Site apporteur de destination non saisi',
  siteDestinationIdentique: "Site apporteur de destination identique à celui d'origine",
  entreeVente: 'Présence de produits en entrée non autorisé en vente/CF',
  client: 'Client obligatoire en vente/CF',
  typeSortie: 'Type de sortie non saisi',
  typeRegie: 'Type de régie non saisi',
} as const;

/** [COM-R49] « D.R.M de [sMois] [Gauche(:m_AAAAMM, 4)] déjà déposée » (mois avec majuscule initiale). */
export function messageDrmDeposee(aaaamm: string): string {
  const mois = moisEnLettres(aaaamm);
  return `D.R.M de ${mois.charAt(0).toUpperCase()}${mois.slice(1)} ${aaaamm.slice(0, 4)} déjà déposée`;
}

/** [COM-R75] / [COM-R82] « Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique ». */
export function messageSiteSansCompteur(libelleSite: string): string {
  return `Le site apporteur : ${libelleSite} ne contient pas de compteur alcoolique`;
}

/** [COM-R56] Message d'origine (deux espaces avant « au », comme à l'origine). */
export function messageDateManquant(dateOperation: string, dateManquant: string | undefined): string {
  return `Jour et mois de l'opération : ${jourMois(dateOperation)} ne correspondent pas  au paramétrage du jour et mois de manquant : ${jourMois(dateManquant)}`;
}

/** [COM-R97] Message d'origine. */
export function messageSousEntrepositaireDifferent(code: string, codeExterne: string): string {
  return `Sous entrepositaire : '${code}' différent du sous entrepositaire externe : '${codeExterne}'`;
}

/**
 * Gestion_DRM.Controle_DepotDRM (docs/origine/procedures-4.md l. 953-975) : sans mois de dépôt, toute saisie
 * est admise ; sinon le mois de l'opération doit être postérieur au dernier mois déposé (comparaison de chaînes).
 */
export function controleDepotDrm(drmDeposeeAAAAMM: string | undefined, aaaamm: string): boolean {
  const depot = drmDeposeeAAAAMM ?? '';
  return depot === '' || !(depot >= aaaamm);
}

const texte = (v: Valeur): string => (v === null || v === undefined ? '' : String(v));
const nombre = (v: Valeur): number => (v === null || v === undefined || v === '' ? 0 : Number(v));

type Controle = (op: OperationSaisie, ctx: ContexteControle, feux: Feu[]) => void;

const feu = (feux: Feu[], cle: string, niveau: NiveauFeu, message: string): void => {
  feux.push({ cle, niveau, message });
};

/** [COM-R59]/[COM-R60], [COM-R64]/[COM-R65], [COM-R70]/[COM-R71], [COM-R98]/[COM-R99], [COM-R103]/[COM-R104]. */
function timbreOuAccompagnement(op: OperationSaisie, feux: Feu[]): void {
  if (texte(op.NUM_TIMBRE) === '' && texte(op.NUM_DOC_ACCOMPAGNEMENT) === '') {
    feu(feux, 'NUM_TIMBRE_OPE', 1, MESSAGES.timbre);
    feu(feux, 'NUM_DOC_ACCOMPAGNEMENT_OPE', 1, MESSAGES.accompagnement);
  }
}

/** [COM-R74]-[COM-R78] (distillation), [COM-R81]-[COM-R85] (repasse). */
function compteurAlcoolique(op: OperationSaisie, ctx: ContexteControle, feux: Feu[]): void {
  if (nombre(op.IDCOMPTEURS_ALCOOL) === 0) {
    if (nombre(op.IDSITES_DISTILLERIES) > 0 && !ctx.siteAUnCompteur) {
      feu(feux, 'NUM_COMPTEUR_OPE', 2, messageSiteSansCompteur(texte(op.LIBELLE_SITE)));
    } else {
      feu(feux, 'NUM_COMPTEUR_OPE', 2, MESSAGES.compteur);
    }
    return;
  }
  if (nombre(op.INDEX_ALCOOL_APRES) === 0) feu(feux, 'INDEX_ALCOOL_APRES_OPE', 2, MESSAGES.indexAlcool);
  if (nombre(op.INDEX_VOLUME_APRES) === 0) feu(feux, 'INDEX_VOLUME_APRES_OPE', 2, MESSAGES.indexVolume);
}

function entreesObligatoires(op: OperationSaisie, feux: Feu[]): void {
  if (op.lignesEntrees.length === 0) feu(feux, 'PRODUIT_ENTREE_MANQUANT_OPE', 2, MESSAGES.aucuneEntree);
}

function sortiesObligatoires(op: OperationSaisie, feux: Feu[]): void {
  if (op.lignesSorties.length === 0) feu(feux, 'PRODUIT_SORTIE_MANQUANT_OPE', 2, MESSAGES.aucuneSortie);
}

function memeSiteEtSousEntrepositaire(op: OperationSaisie): boolean {
  return (
    nombre(op.IDSITES_DISTILLERIES) === nombre(op.IDSITES_DISTILLERIES_EXTERNE) &&
    nombre(op.IDSOUS_ENTREPOSITAIRES) === nombre(op.IDSOUS_ENTREPOSITAIRES_EXTERNE)
  );
}

/** [COM-R54] [COM-R55] [COM-R56] Inventaire. */
const inventaire: Controle = (op, ctx, feux) => {
  if (op.lignesSorties.length === 0) {
    feu(feux, 'PRODUIT_SORTIE_MANQUANT_OPE', 2, MESSAGES.inventaireVide);
  } else if (!op.lignesSorties.some((ligne) => ligne.SAISIE_PAR_OPERATEUR === true)) {
    feu(feux, 'PRODUIT_SORTIE_MANQUANT_OPE', 2, MESSAGES.inventaireNonSaisi);
  }
  const date = partieDate(texte(op.DATE_MVT)) ?? '';
  if ((ctx.dateManquant ?? '').slice(-4) !== date.slice(-4)) {
    feu(feux, 'DATE_MANQUANT_OPE', 1, messageDateManquant(date, ctx.dateManquant));
  }
};

/** [COM-R57] à [COM-R60] Apport. */
const apport: Controle = (op, _ctx, feux) => {
  if (op.lignesSorties.length > 0) feu(feux, 'PRODUIT_SORTIE_NON_AUTO_OPE', 2, MESSAGES.sortieApport);
  entreesObligatoires(op, feux);
  timbreOuAccompagnement(op, feux);
};

/** [COM-R61] à [COM-R65] Achat. */
const achat: Controle = (op, _ctx, feux) => {
  if (op.lignesSorties.length > 0) feu(feux, 'PRODUIT_SORTIE_NON_AUTO_OPE', 2, MESSAGES.sortieAchat);
  entreesObligatoires(op, feux);
  if (nombre(op.IDFOURNISSEURS) === 0) feu(feux, 'FOURNISSEUR_OPE', 2, MESSAGES.fournisseur);
  timbreOuAccompagnement(op, feux);
};

/** [COM-R66] à [COM-R71] Relogement entrée (message « en achat » repris tel quel de l'origine). */
const relogementEntree: Controle = (op, _ctx, feux) => {
  if (op.lignesSorties.length > 0) feu(feux, 'PRODUIT_SORTIE_NON_AUTO_OPE', 2, MESSAGES.sortieAchat);
  entreesObligatoires(op, feux);
  if (nombre(op.IDSITES_DISTILLERIES_EXTERNE) === 0) {
    feu(feux, 'SITE_EXTERNE_OPE', 1, MESSAGES.siteOrigine);
  } else if (memeSiteEtSousEntrepositaire(op)) {
    feu(feux, 'SITE_EXTERNE_OPE', 2, MESSAGES.siteOrigineIdentique);
  }
  timbreOuAccompagnement(op, feux);
};

/** [COM-R72] à [COM-R78] Distillation, [COM-R79] à [COM-R85] Repasse. */
const avecCompteur: Controle = (op, ctx, feux) => {
  entreesObligatoires(op, feux);
  sortiesObligatoires(op, feux);
  compteurAlcoolique(op, ctx, feux);
};

/** [COM-R86] à [COM-R88] Dilution alcoolique, [COM-R89] à [COM-R91] Embouteillage. */
const avecTimbre: Controle = (op, _ctx, feux) => {
  entreesObligatoires(op, feux);
  sortiesObligatoires(op, feux);
  if (texte(op.NUM_TIMBRE) === '') feu(feux, 'NUM_TIMBRE_OPE', 1, MESSAGES.timbre);
};

/** [COM-R92] Régularisation. */
const regularisation: Controle = (op, _ctx, feux) => {
  if (op.lignesEntrees.length === 0 && op.lignesSorties.length === 0) feu(feux, 'PRODUIT_ENTREE_MANQUANT_OPE', 2, MESSAGES.aucunProduit);
};

/** [COM-R93] à [COM-R99] Relogement sortie. */
const relogementSortie: Controle = (op, _ctx, feux) => {
  if (op.lignesEntrees.length > 0) feu(feux, 'PRODUIT_ENTREE_NON_AUTO_OPE', 2, MESSAGES.entreeRelogementSortie);
  sortiesObligatoires(op, feux);
  if (nombre(op.IDSITES_DISTILLERIES_EXTERNE) === 0) {
    feu(feux, 'SITE_EXTERNE_OPE', op.GENERATION_RELOGEMENT_ENTREE === true ? 2 : 1, MESSAGES.siteDestination);
  } else if (memeSiteEtSousEntrepositaire(op)) {
    feu(feux, 'SITE_EXTERNE_OPE', 2, MESSAGES.siteDestinationIdentique);
  } else if (texte(op.CODE_SOUS_ENTREPOSITAIRE) !== texte(op.CODE_SOUS_ENTREPOSITAIRE_EXTERNE)) {
    feu(feux, 'SITE_EXTERNE_OPE', 1, messageSousEntrepositaireDifferent(texte(op.CODE_SOUS_ENTREPOSITAIRE), texte(op.CODE_SOUS_ENTREPOSITAIRE_EXTERNE)));
  }
  timbreOuAccompagnement(op, feux);
};

/** [COM-R100] à [COM-R106] Vente. */
const vente: Controle = (op, _ctx, feux) => {
  if (op.lignesEntrees.length > 0) feu(feux, 'PRODUIT_ENTREE_NON_AUTO_OPE', 2, MESSAGES.entreeVente);
  sortiesObligatoires(op, feux);
  if (nombre(op.IDCLIENTS) === 0) feu(feux, 'CLIENT_OPE', 2, MESSAGES.client);
  timbreOuAccompagnement(op, feux);
  if (nombre(op.IDTYPE_SORTIE) === 0) feu(feux, 'TYPE_SORTIE_OPE', 2, MESSAGES.typeSortie);
  if (nombre(op.IDTYPE_REGIE) === 0) feu(feux, 'TYPE_REGIE_OPE', 2, MESSAGES.typeRegie);
};

const CONTROLES_PAR_TYPE: Readonly<Record<number, Controle>> = {
  [TYPE_OPERATION.Inventaire]: inventaire,
  [TYPE_OPERATION.Apport]: apport,
  [TYPE_OPERATION.Achat]: achat,
  [TYPE_OPERATION.RelogementEntree]: relogementEntree,
  [TYPE_OPERATION.Distillation]: avecCompteur,
  [TYPE_OPERATION.Repasse]: avecCompteur,
  [TYPE_OPERATION.DilutionAlcoolique]: avecTimbre,
  [TYPE_OPERATION.Embouteillage]: avecTimbre,
  [TYPE_OPERATION.Regularisation]: regularisation,
  [TYPE_OPERATION.RelogementSortie]: relogementSortie,
  [TYPE_OPERATION.Vente]: vente,
};

/** [COM-R48] à [COM-R53] Contrôles globaux de l'en-tête. */
function controlesGlobaux(op: OperationSaisie, ctx: ContexteControle, feux: Feu[]): void {
  const dateMvt = texte(op.DATE_MVT);
  if (partieDate(dateMvt) === undefined) {
    feu(feux, 'Date_OPE', 2, MESSAGES.date);
  } else if (!controleDepotDrm(ctx.drmDeposeeAAAAMM, aaaammDe(dateMvt))) {
    feu(feux, 'VALIDATIONDEPOTDRM_OPE', 2, messageDrmDeposee(aaaammDe(dateMvt)));
  }
  const heure = partieHeure(dateMvt);
  if (heure === undefined || heure === '000000000') feu(feux, 'Heure_OPE', 2, MESSAGES.heure);
  if (texte(op.LIBELLE_OPERATION).replace(/\s/g, '') === '') feu(feux, 'LIB_OPE', 2, MESSAGES.libelle);
  if (nombre(op.IDTYPE_OPERATION) === 0) feu(feux, 'TYPE_OPE', 2, MESSAGES.type);
  if (nombre(op.IDSITES_DISTILLERIES) === 0) feu(feux, 'SITE_OPE', 2, MESSAGES.site);
}

/**
 * Controle_Operation : feux allumés, dans l'ordre du code d'origine. Une clé déjà allumée garde sa
 * place et prend le dernier message (Ajouter_Element).
 */
export function controlerOperation(op: OperationSaisie, ctx: ContexteControle): Feu[] {
  const feux: Feu[] = [];
  controlesGlobaux(op, ctx, feux);
  CONTROLES_PAR_TYPE[nombre(op.IDTYPE_OPERATION)]?.(op, ctx, feux);
  const parCle = new Map<string, Feu>();
  for (const f of feux) parCle.set(f.cle, f);
  return [...parCle.values()];
}
