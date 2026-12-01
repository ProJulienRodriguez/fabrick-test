/*
 * Règles des fiches du lot qui ne dépendent que de la saisie (modèle Modele_Fiche_Mere, gclFiche:Validation,
 * docs/origine/procedures-4.md l. 1492-1535) : champs obligatoires et découpage du BBAN de la fiche banque.
 * À reprendre : ces contrôles relèvent du serveur (DEC-26) ; l'API du lot n'a pas d'opération de contrôle des fiches
 * banque et virement (CONTRAT-LOT.md) : ils sont tenus ici, comme sur la fiche apporteur (DECISIONS.md, question L7).
 */
import type { Banques } from '../../../entities/banques';
import type { ExportsComptables } from '../../../entities/exports-comptables';
import type { RacineComptable } from '../../../entities/racine-comptable';
import type { TvaTaux } from '../../../entities/tva-taux';
import type { Virements } from '../../../entities/virements';

/** Message d'origine de gclFiche:Validation (nResultat = 0), procedures-4.md l. 1525. */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

function vide(valeur: unknown): boolean {
  if (valeur === undefined || valeur === null) return true;
  if (typeof valeur === 'number') return valeur === 0;
  return String(valeur).trim() === '';
}

/**
 * Fiche banque, Controle_Fiche_Local (docs/origine/fiche_banques.md l. 921-923) : pays, ville, code postal
 * (Controle_Champ_Obligatoire_Unitaire).
 */
export function champsObligatoiresManquantsBanque(fiche: Banques): Array<keyof Banques> {
  const champs: Array<keyof Banques> = ['IDPAYS', 'Ville', 'CodePostal'];
  return champs.filter((champ) => vide(fiche[champ]));
}

/**
 * Fiche virement, Controle_Fiche_Local (docs/origine/fiche_virements.md l. 733-736) : mode de règlement, date du
 * virement, banque, libellé.
 */
export function champsObligatoiresManquantsVirement(fiche: Virements): Array<keyof Virements> {
  const champs: Array<keyof Virements> = ['IDMODE_REGLEMENT', 'DATE_VIREMENT', 'IDBANQUES', 'LIBELLE'];
  return champs.filter((champ) => vide(fiche[champ]));
}

/**
 * Fiche racine comptable, Controle_Fiche_Local (docs/origine/fiche_racine_comptable.md l. 745-749) : code, libellé et
 * racine comptable (Controle_Champ_Obligatoire_Unitaire).
 */
export function champsObligatoiresManquantsRacine(fiche: RacineComptable): Array<keyof RacineComptable> {
  const champs: Array<keyof RacineComptable> = ['CODE', 'LIBELLE', 'RACINE_COMPTABLE'];
  return champs.filter((champ) => vide(fiche[champ]));
}

/**
 * Fiche taux de TVA, Controle_Fiche_Local (docs/origine/fiche_tva_taux.md l. 744-747) : code et libellé
 * (Controle_Champ_Obligatoire_Unitaire).
 */
export function champsObligatoiresManquantsTva(fiche: TvaTaux): Array<keyof TvaTaux> {
  const champs: Array<keyof TvaTaux> = ['CODE', 'LIBELLE'];
  return champs.filter((champ) => vide(fiche[champ]));
}

/** Fiche extraction comptable, Controle_Fiche_Local (docs/origine/fiche_exports_comptables.md l. 731-732) : date, libellé. */
export function champsObligatoiresManquantsExport(fiche: ExportsComptables): Array<keyof ExportsComptables> {
  const champs: Array<keyof ExportsComptables> = ['DATE_EXPORT', 'LIBELLE'];
  return champs.filter((champ) => vide(fiche[champ]));
}

/**
 * Fiche collecte, Controle_Fiche_Local (docs/origine/fiche_base_paiement_collecte.md l. 748-749) : campagne et apporteur
 * (Combo_ApporteursCode, lié à BASE_PAIEMENT_COLLECTE.IDAPPORTEURS) obligatoires.
 */
export function champsObligatoiresManquantsCollecte(fiche: {
  CAMPAGNE?: number | string;
  IDAPPORTEURS?: number | string;
}): Array<'CAMPAGNE' | 'IDAPPORTEURS'> {
  const champs: Array<'CAMPAGNE' | 'IDAPPORTEURS'> = ['CAMPAGNE', 'IDAPPORTEURS'];
  return champs.filter((champ) => vide(fiche[champ]));
}

interface Decimal {
  entier: bigint;
  echelle: number;
}

const DECIMAL_SAISI = /^(-?)(\d*)(?:[.,](\d*))?$/;

/** Texte décimal saisi (point ou virgule) en entier mis à l'échelle ; vide → 0 ; `undefined` si ce n'est pas un nombre. */
function lireDecimal(texte: string): Decimal | undefined {
  const saisie = texte.trim();
  if (saisie === '') return { entier: 0n, echelle: 0 };
  const morceaux = DECIMAL_SAISI.exec(saisie);
  if (!morceaux) return undefined;
  const [, signe, partieEntiere = '', partieDecimale = ''] = morceaux;
  if (partieEntiere === '' && partieDecimale === '') return undefined;
  const valeur = BigInt(`${partieEntiere || '0'}${partieDecimale}`);
  return { entier: signe === '-' ? -valeur : valeur, echelle: partieDecimale.length };
}

/** Arrondi à deux décimales, la moitié loin de zéro (Arrondi du WLangage). */
function versDeuxDecimales({ entier, echelle }: Decimal): bigint {
  if (echelle <= 2) return entier * 10n ** BigInt(2 - echelle);
  const diviseur = 10n ** BigInt(echelle - 2);
  const absolu = entier < 0n ? -entier : entier;
  const quotient = absolu / diviseur + (2n * (absolu % diviseur) >= diviseur ? 1n : 0n);
  return entier < 0n ? -quotient : quotient;
}

/**
 * Fiche collecte, Maj_Champ (docs/origine/fiche_base_paiement_collecte.md l. 821-823), appelée à chaque modification de
 * l'alcool ou du tarif : MONTANT = Arrondi(ALCOOL * TARIF, 2). Calcul décimal exact (DEC-33), rendu en texte « 12.35 » ;
 * '' si l'une des saisies n'est pas un nombre.
 */
export function montantCollecte(alcool: string, tarif: string): string {
  const a = lireDecimal(alcool);
  const t = lireDecimal(tarif);
  if (!a || !t) return '';
  const centimes = versDeuxDecimales({ entier: a.entier * t.entier, echelle: a.echelle + t.echelle });
  const absolu = centimes < 0n ? -centimes : centimes;
  const texte = `${absolu / 100n}.${(absolu % 100n).toString().padStart(2, '0')}`;
  return centimes < 0n ? `-${texte}` : texte;
}

/** Message d'origine de la règle l. 733 (info, nRetour = -2). */
export const MESSAGE_GENERATION_A_COCHER = 'Vous devez cocher la génération de la facturation ou des règlements.';

/** Fiche extraction comptable, l. 733 : SI PAS GENERATION_FACTURATION ET PAS GENERATION_REGLEMENT → message. */
export function aucuneGenerationCochee(fiche: ExportsComptables): boolean {
  return !fiche.GENERATION_FACTURATION && !fiche.GENERATION_REGLEMENT;
}

/** IBAN : BBAN : le BBAN en huit cases de quatre caractères (DecortiquerBBAN_Complet), séparées par une espace. */
export function bbanEnCases(bban: string): string {
  const cases: string[] = [];
  for (let indice = 0; indice < 8; indice += 1) {
    const morceau = bban.slice(indice * 4, indice * 4 + 4);
    if (morceau !== '') cases.push(morceau);
  }
  return cases.join(' ');
}

/** Donne_BBAN_complet : les cases mises bout à bout, sans espace (SansEspace de RADAffiche_Local). */
export function bbanSansEspace(saisie: string): string {
  return saisie.replace(/\s/g, '');
}

/**
 * MAJ_rib (docs/origine/fiche_banques.md l. 861-870) : hors IBAN français de 23 caractères, le RIB est vidé.
 * À reprendre : le cas français (Composant_SEPA.BBAN_Vers_RIB) : procédure absente de l'espace et sans opération au
 * contrat du lot ; le RIB saisi est alors gardé tel quel.
 */
export function ribSuitIban(codePays: string, bban: string): boolean {
  return codePays.trim().toUpperCase() === 'FR' && bban.length === 23;
}
