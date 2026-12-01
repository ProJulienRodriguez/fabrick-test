import { BusinessError } from '../../../../core/errors/business-error';
import type { PartsHistoriqueMvt } from '../parts-historique-mvt';
import { dateMouvement, dateVersChaineJJMMAAAA } from './dates-parts';

/*
 * Fiche mouvement part sociale (Fiche mouvement part sociale, docs/origine/fiche_parts_historique_mvt.md) :
 * Maj_champ (l. 767-810), Controle_Fiche_Local (l. 851-921) et RADAffiche (l. 287-324). Ces règles d'origine ne portent
 * pas d'identifiant : elles sont citées par procédure et numéro de ligne de Controle_Fiche_Local.
 */

/** Code mouvement lu dans PARTS_CODEMVT (HLitRecherchePremier(PARTS_CODEMVT, IDPARTS_CODEMVT, …)). */
export interface CodeMouvement {
  /** PARTS_CODEMVT.SENS : « C » = crédit ; toute autre valeur = débit. */
  sens: string;
  /** PARTS_CODEMVT.CONTREPARTIE : le mouvement a un apporteur en contrepartie. */
  contrepartie: boolean;
}

/** Champs saisissables (non grisés) de la fiche, d'après le code mouvement choisi. */
export interface EtatChamps {
  credit: boolean;
  debit: boolean;
  contrepartie: boolean;
}

/**
 * Maj_champ (l. 773-809) : code mouvement trouvé → crédit saisissable si SENS = « C », débit sinon ; contrepartie
 * saisissable si CONTREPARTIE. Aucun code, ou code introuvable → débit, crédit et contrepartie grisés.
 */
export function etatDesChamps(code: CodeMouvement | undefined): EtatChamps {
  if (!code) return { credit: false, debit: false, contrepartie: false };
  const credit = code.sens === 'C';
  return { credit, debit: !credit, contrepartie: code.contrepartie };
}

/**
 * Maj_champ : un champ grisé est remis à zéro (DEBIT = 0, CREDIT = 0, SCMB_CONTRE_PARTIE = 0 ; « aucun » = NULL en
 * base, conversions du cœur). La fiche enregistre donc ces valeurs.
 */
export function appliquerEtatDesChamps(mouvement: Partial<PartsHistoriqueMvt>, etat: EtatChamps): Partial<PartsHistoriqueMvt> {
  return {
    ...mouvement,
    ...(etat.debit ? {} : { DEBIT: 0 }),
    ...(etat.credit ? {} : { CREDIT: 0 }),
    ...(etat.contrepartie ? {} : { IDAPPORTEURS_CONTREPARTIE: 0 }),
  };
}

/** Controle_Champ_Obligatoire (procedures-3.md l. 2744) : Erreur(::sModule, "Saisie de la fiche incorrecte.", "Les champs * sont obligatoires."). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.';

const vide = (valeur: unknown): boolean => valeur === undefined || valeur === null || String(valeur).trim() === '';
/**
 * Rubrique non texte : SI Val(champ) = 0 → non saisi (Controle_Champ_Obligatoire_Unitaire, procedures-2.md l. 1214-1217) ;
 * une valeur illisible vaut 0 pour Val.
 */
const nul = (valeur: unknown): boolean => vide(valeur) || !Number(valeur);

/**
 * Controle_Fiche_Local l. 22-39 : CAMPAGNE, DATE_MVT, IDPARTS_TYPE, IDPARTS_CODEMVT, puis CREDIT si saisissable, DEBIT
 * si saisissable, apporteur (SCMB_Adherent, jamais grisé par l'écran) et contrepartie si saisissable. Toutes ces
 * rubriques sont numériques (Val = 0 refusé), sauf DATE_MVT (une date vide est refusée).
 */
export function verifierChampsObligatoires(mouvement: Partial<PartsHistoriqueMvt>, etat: EtatChamps): void {
  const manquants = [
    nul(mouvement.CAMPAGNE),
    vide(mouvement.DATE_MVT),
    nul(mouvement.IDPARTS_TYPE),
    nul(mouvement.IDPARTS_CODEMVT),
    etat.credit && nul(mouvement.CREDIT),
    etat.debit && nul(mouvement.DEBIT),
    nul(mouvement.IDAPPORTEURS),
    etat.contrepartie && nul(mouvement.IDAPPORTEURS_CONTREPARTIE),
  ];
  if (manquants.some(Boolean)) throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}

const finitPar = (numOrdre: unknown, chiffre: string): boolean => String(numOrdre ?? '').endsWith(chiffre);

/** Droite(NUM_ORDRE, 1) = "2" : mouvement de contrepartie. */
export const estContrepartie = (mouvement: Partial<PartsHistoriqueMvt>): boolean => finitPar(mouvement.NUM_ORDRE, '2');
/** Droite(NUM_ORDRE, 1) = "1" : mouvement principal. */
export const estPrincipal = (mouvement: Partial<PartsHistoriqueMvt>): boolean => finitPar(mouvement.NUM_ORDRE, '1');

const valide = (valeur: unknown): boolean => valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
export const estValide = (mouvement: Partial<PartsHistoriqueMvt>): boolean => valide(mouvement.MOUVEMENT_VALIDE);

export const MESSAGE_CONTREPARTIE_NON_MODIFIABLE = 'Mouvement de contrepartie (modification impossible)';
export const MESSAGE_VALIDE_NON_MODIFIABLE = 'Mouvement validé (modification impossible)';

/**
 * RADAffiche (l. 290-306) : un mouvement enregistré dont le code mouvement existe s'ouvre en consultation, avec
 * « Mouvement de contrepartie (modification impossible) » si Droite(NUM_ORDRE, 1) = "2", sinon « Mouvement validé
 * (modification impossible) » s'il est validé. La modification est donc refusée avec ce message.
 */
export function verifierMouvementModifiable(existant: Partial<PartsHistoriqueMvt>, codeTrouve: boolean): void {
  if (!codeTrouve) return;
  if (estContrepartie(existant)) throw new BusinessError('invalid', MESSAGE_CONTREPARTIE_NON_MODIFIABLE);
  if (estValide(existant)) throw new BusinessError('invalid', MESSAGE_VALIDE_NON_MODIFIABLE);
}

/**
 * Controle_Fiche_Local l. 881-890 : date du dernier arrêté = paramètre « Parts[Préférences] » / « DateDernierArrete » ;
 * s'il est vide, DATE_MVT du dernier mouvement principal (Droite(NUM_ORDRE, 1) = "1") validé, par DATE_MVT décroissante.
 */
export function dateDernierArreteRetenue(parametre: string | undefined, mouvements: ReadonlyArray<Partial<PartsHistoriqueMvt>>): string {
  if ((parametre ?? '') !== '') return parametre as string;
  const dates = mouvements
    .filter((m) => estPrincipal(m) && estValide(m))
    .map((m) => dateMouvement(m.DATE_MVT))
    .filter((d): d is string => d !== undefined);
  return dates.reduce((plusRecente, date) => (date > plusRecente ? date : plusRecente), '');
}

/**
 * Controle_Fiche_Local l. 57 (création seulement) : SI sDateDernierArrete <> "" ET DATE_MVT <= sDateDernierArrete →
 * « Date du mouvement antérieure au dernier arrété des parts ([DateVersChaîne(sDateDernierArrete)]) ». Borne incluse.
 * Déduction : la comparaison porte sur le jour (DATE_MVT est une date en base).
 */
export function verifierDateApresDernierArrete(dateMvt: unknown, dateDernierArrete: string): void {
  const dernier = dateMouvement(dateDernierArrete);
  const date = dateMouvement(dateMvt);
  if (dernier === undefined || date === undefined) return;
  if (date <= dernier) {
    throw new BusinessError('invalid', `Date du mouvement antérieure au dernier arrété des parts (${dateVersChaineJJMMAAAA(dernier)})`);
  }
}

/** Apporteur dont le solde est contrôlé, et quantité à comparer (Controle_Fiche_Local l. 902-920). */
export interface ControleSolde {
  /** CREDIT saisissable → apporteur (SCMB_Adherent) et CREDIT ; sinon contrepartie et DEBIT. */
  idApporteur: number;
  quantite: number;
}

/**
 * Controle_Fiche_Local l. 903 : le solde n'est contrôlé que si l'apporteur et la contrepartie sont saisissables
 * (code mouvement à contrepartie). CREDIT saisissable → apporteur et CREDIT (l. 904-910) ; sinon → contrepartie et DEBIT
 * (l. 912-917).
 */
export function soldeAControler(mouvement: Partial<PartsHistoriqueMvt>, etat: EtatChamps): ControleSolde | undefined {
  if (!etat.contrepartie) return undefined;
  if (etat.credit) return { idApporteur: Number(mouvement.IDAPPORTEURS), quantite: Number(mouvement.CREDIT ?? 0) };
  return { idApporteur: Number(mouvement.IDAPPORTEURS_CONTREPARTIE), quantite: Number(mouvement.DEBIT ?? 0) };
}

/**
 * Controle_Fiche_Local l. 71 et l. 78 : SI mRetour < quantité → « [Saisie_MC] ne possède que [mRetour] part(s) »,
 * Saisie_MC étant le code de l'apporteur contrôlé (APPORTEURS.CODE_APPORTEUR) et mRetour son solde de parts
 * (Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales, campagne en cours).
 */
export function verifierSoldeSuffisant(codeApporteur: string, solde: number, quantite: number): void {
  if (solde < quantite) throw new BusinessError('invalid', `${codeApporteur} ne possède que ${solde} part(s)`);
}
