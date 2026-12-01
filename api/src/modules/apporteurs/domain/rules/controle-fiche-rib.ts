import { BusinessError } from '../../../../core/errors/business-error';
import { exigerConfirmation } from '../../../../core/confirmation';
import { interrupteurVersBooleen } from '../../../../core/conversions';
import type { Cccavet4 } from '../cccavet4';
import { calculerCleRib } from './cle-rib';
import { donneCleBban } from './cle-bban';
import { egalTresSouple, liaisonRenseignee, sansEspace, texteDuChamp } from './texte-wlangage';

/*
 * Contrôle de la fiche RIB/IBAN avant enregistrement (création et modification) —
 * Fiche RIB/IBAN.Controle_Fiche_Local (docs/origine/fiche_cccavet4.md), appelé par la validation de
 * la fiche (WCP2_CWDFiche_Sur_Modele.Controle_Champ_Obligatoire). Ces règles n'ont pas d'identifiant.
 */

/** Fiche saisie : valeurs reçues (texte, nombre, booléen ou vide), par rubrique de CCCAVET4. */
export type FicheRib = { readonly [P in keyof Cccavet4]?: unknown };

/** Controle_Champ_Obligatoire (nResultat = 0) : Erreur(::sModule, "Saisie de la fiche incorrecte.", "Les champs * sont obligatoires."). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.';
/** Controle_Fiche_Local l. 118. */
export const QUESTION_IBAN_INCOMPLET = 'I.B.A.N. non saisi ou incomplet Valider tout de même?';
/** Controle_Fiche_Local l. 131. */
export const QUESTION_CLE_IBAN = "La clé de l'IBAN semble incorrecte, valider tout de même?";
/** Controle_Fiche_Local l. 150. */
export const QUESTION_BIC_INCOMPLET = 'B.I.C. non saisi ou incomplet Valider tout de même?';

/** Controle_Fiche_Local l. 102 : Dialogue("Clé R.I.B. erronée : RIB = %1 Calculée = %2 Valider quand même?", T4RIBCLE, LOCA). */
export function questionCleRib(cleSaisie: string, cleCalculee: string): string {
  return `Clé R.I.B. erronée : RIB = ${cleSaisie} Calculée = ${cleCalculee} Valider quand même?`;
}

function texteRenseigne(valeur: unknown): boolean {
  return sansEspace(texteDuChamp(valeur)) !== '';
}

function adresseSpecifique(valeur: unknown): boolean {
  if (valeur === undefined || valeur === null) return false;
  return interrupteurVersBooleen(valeur as Parameters<typeof interrupteurVersBooleen>[0]) === true;
}

/**
 * Controle_Fiche_Local l. 26 à 30 (gclFiche:Controle_Champ_Obligatoire_Unitaire) : apporteur obligatoire ;
 * avec une adresse spécifique (Int_AdresseSpe), pays, ville et code postal obligatoires.
 */
export function verifierChampsObligatoiresRib(fiche: FicheRib): void {
  const manquants =
    !liaisonRenseignee(fiche.IDAPPORTEURS) ||
    (adresseSpecifique(fiche.AdresseSpecifique) &&
      (!liaisonRenseignee(fiche.IDPAYS) || !texteRenseigne(fiche.Ville) || !texteRenseigne(fiche.CodePostal)));
  if (manquants) throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}

/** l. 102 : IBAN français de BBAN à 23 caractères dont la clé R.I.B. saisie diffère de la clé calculée. */
function questionRib(fiche: FicheRib): string | undefined {
  const bban = texteDuChamp(fiche.T4IBANBBAN);
  if (!egalTresSouple(texteDuChamp(fiche.T4IBANCodePays), 'FR') || bban.length !== 23) return undefined;
  const cleSaisie = texteDuChamp(fiche.T4RIBCLE);
  const cleCalculee = calculerCleRib(texteDuChamp(fiche.T4RIBBANQ), texteDuChamp(fiche.T4RIBGUI), texteDuChamp(fiche.T4RIBCPTE));
  return sansEspace(cleCalculee) === sansEspace(cleSaisie) ? undefined : questionCleRib(cleSaisie, cleCalculee);
}

/** l. 118 et l. 131 : IBAN incomplet, sinon clé de l'IBAN différente de Composant_SEPA.Donne_Cle_BBAN. */
function questionIban(fiche: FicheRib): string | undefined {
  const codePays = texteDuChamp(fiche.T4IBANCodePays);
  const cle = texteDuChamp(fiche.T4IBANCle);
  const bban = texteDuChamp(fiche.T4IBANBBAN);
  if (codePays.length !== 2 || cle.length !== 2 || bban === '') return QUESTION_IBAN_INCOMPLET;
  return donneCleBban(bban, codePays) === cle ? undefined : QUESTION_CLE_IBAN;
}

/** l. 150 : BIC incomplet (code banque ≠ 4, code pays ≠ 2, localisation ≠ 2, ou branche de 1 ou 2 caractères). */
function questionBic(fiche: FicheRib): string | undefined {
  const branche = texteDuChamp(fiche.T4BICBranchCode).length;
  const incomplet =
    texteDuChamp(fiche.T4BICCodeBANQ).length !== 4 ||
    texteDuChamp(fiche.T4BICCodeIsoPays).length !== 2 ||
    texteDuChamp(fiche.T4BICLocalisation).length !== 2 ||
    (branche > 0 && branche < 3);
  return incomplet ? QUESTION_BIC_INCOMPLET : undefined;
}

/**
 * Questions « Valider quand même ? » de la fiche, dans l'ordre de l'origine (R.I.B., I.B.A.N., B.I.C.).
 * À l'origine, chaque « Ne pas valider » arrête le contrôle (nRetour = -2) : la question suivante n'est
 * posée qu'après un « Valider ».
 */
export function questionsFicheRib(fiche: FicheRib): string[] {
  return [questionRib(fiche), questionIban(fiche), questionBic(fiche)].filter((q): q is string => q !== undefined);
}

/**
 * Règles de la fiche avant enregistrement : champs obligatoires (400), puis, tant que l'utilisateur n'a
 * pas confirmé, la première question « Valider quand même ? » (409 confirmation_requise).
 */
export function controlerFicheRib(fiche: FicheRib, confirme: boolean): void {
  verifierChampsObligatoiresRib(fiche);
  const [premiere] = questionsFicheRib(fiche);
  if (premiere !== undefined) exigerConfirmation(confirme, premiere);
}
