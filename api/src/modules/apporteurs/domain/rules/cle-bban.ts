import { egalTresSouple, modulo97 } from './texte-wlangage';

/*
 * Calculs SEPA du service sans écran (fenêtre d'origine Exécutable Composant_SEPA, jamais ouverte) : procédures
 * globales de Composant_SEPA.wdg (docs/origine/procedures.md), appelées par Fiche RIB/IBAN.
 */

const CARACTERES_ADMIS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Composant_SEPA.Donne_Cle_BBAN(sBBAN, sCodePays) : clé de contrôle de l'IBAN.
 * Majuscule(code pays)+"00"+Majuscule(BBAN), caractères autres que A-Z et 0-9 enlevés, quatre premiers
 * caractères déplacés à droite, lettres remplacées par leur nombre (A=10 … Z=35), modulo 97 ;
 * clé = 98 - modulo, sur deux caractères ("0" ajouté devant une clé d'un chiffre).
 */
export function donneCleBban(bban: string, codePays: string): string {
  const travail = [...(codePays.toUpperCase() + '00' + bban.toUpperCase())].filter((c) => CARACTERES_ADMIS.includes(c)).join('');
  const deplacee = travail.slice(4) + travail.slice(0, 4);
  const chiffres = [...deplacee].map((c) => (c >= 'A' && c <= 'Z' ? String(c.charCodeAt(0) - 55) : c)).join('');
  const cle = String(98 - modulo97(chiffres));
  return cle.length === 1 ? '0' + cle : cle;
}

/** Rubriques R.I.B. de CCCAVET4 tirées du BBAN. */
export interface RibDuBban {
  T4RIBBANQ: string;
  T4RIBGUI: string;
  T4RIBCPTE: string;
  T4RIBCLE: string;
}

/**
 * Composant_SEPA.BBAN_Vers_RIB(sBBAN, …, bForce) : si le BBAN a 23 caractères (ou bForce), code banque
 * = 1 à 5, code guichet = 6 à 10, numéro de compte = 11 à 21, clé = 22 à 23 ; sinon rien (Faux).
 */
export function bbanVersRib(bban: string, force = false): RibDuBban | undefined {
  if (bban.length !== 23 && !force) return undefined;
  return { T4RIBBANQ: bban.slice(0, 5), T4RIBGUI: bban.slice(5, 10), T4RIBCPTE: bban.slice(10, 21), T4RIBCLE: bban.slice(21, 23) };
}

/**
 * Fiche RIB/IBAN.MAJ_rib (à chaque modification du code pays, de la clé ou du BBAN de l'IBAN) :
 * IBAN français (code pays ~~ "FR") de BBAN à 23 caractères → R.I.B. tiré du BBAN ; sinon R.I.B. vidé.
 */
export function majRib(codePays: string, bban: string): RibDuBban {
  const rib = egalTresSouple(codePays, 'FR') ? bbanVersRib(bban) : undefined;
  return rib ?? { T4RIBBANQ: '', T4RIBGUI: '', T4RIBCPTE: '', T4RIBCLE: '' };
}
