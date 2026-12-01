/*
 * Fonctions pures de la fiche apporteur et de la fiche RIB/IBAN (docs/origine/fiche_apporteurs.md,
 * docs/origine/fiche_cccavet4.md). Elles rendent de nouveaux objets, sans modifier ceux reçus.
 */
import type { Apporteurs } from '../../../entities/apporteurs';

/** Champs de l'apporteur repris dans l'exploitation (Copie_Apporteur_Dans_Exploitation). */
export const CHAMPS_EXPLOITATION: ReadonlyArray<readonly [keyof Apporteurs, keyof Apporteurs]> = [
  ['NOM', 'NOME'],
  ['ADRESSE1', 'ADRESSE1E'],
  ['ADRESSE2', 'ADRESSE2E'],
  ['ADRESSEEMAIL', 'ADRESSEEMAILE'],
  ['ADRESSESITE', 'ADRESSESITEE'],
  ['CODEPOSTAL', 'CODEPOSTALE'],
  ['VILLE', 'VILLEE'],
  ['TELEPHONE1', 'TELEPHONE1E'],
  ['TELEPHONE2', 'TELEPHONE2E'],
  ['TELEPHONEPORTABLE', 'TELEPHONEPORTABLEE'],
  ['TELECOPIE', 'TELECOPIEE'],
];

/** Copie_Apporteur_Dans_Exploitation : les champs de l'apporteur remplacent ceux de l'exploitation. */
export function copierApporteurDansExploitation(fiche: Apporteurs): Apporteurs {
  const copie: Record<string, unknown> = { ...fiche };
  for (const [apporteur, exploitation] of CHAMPS_EXPLOITATION) copie[exploitation] = fiche[apporteur];
  return copie as Apporteurs;
}

/** Validation_Local : un champ de l'exploitation diffère de celui de l'apporteur. */
export function exploitationDifferente(fiche: Apporteurs): boolean {
  return CHAMPS_EXPLOITATION.some(([apporteur, exploitation]) => (fiche[apporteur] ?? '') !== (fiche[exploitation] ?? ''));
}

/**
 * MAj_Champs_Exploitation : en sortie d'un champ de l'apporteur, le champ de l'exploitation vide
 * reçoit sa valeur (le code postal entraîne la ville, et l'inverse).
 */
export function completerExploitation(fiche: Apporteurs, champ: keyof Apporteurs): Apporteurs {
  const paire = CHAMPS_EXPLOITATION.find(([apporteur]) => apporteur === champ);
  if (!paire) return fiche;
  const [, exploitation] = paire;
  if ((fiche[exploitation] ?? '') !== '') return fiche;
  if (champ === 'CODEPOSTAL' || champ === 'VILLE') return { ...fiche, CODEPOSTALE: fiche.CODEPOSTAL, VILLEE: fiche.VILLE };
  return { ...fiche, [exploitation]: fiche[champ] };
}

/**
 * Champs obligatoires, dans l'ordre du contrôle d'origine (Fiche Apporteur.Controle_Fiche_Local,
 * l. 803 à 809 : code, raison sociale, type, pays, ville, code postal).
 */
export const CHAMPS_OBLIGATOIRES_APPORTEUR: ReadonlyArray<keyof Apporteurs> = ['CODE_APPORTEUR', 'RAISON_SOCIALE', 'IDTYPE_APPORTEUR', 'IDPAYS', 'VILLE', 'CODEPOSTAL'];

/**
 * Message du contrôle des champs obligatoires (Controle_Champ_Obligatoire de la classe de fiche).
 * À reprendre : texte exact à vérifier (code de la classe de fiche absent, DEC-11) ; repris de la fiche
 * société et du contrat de la fiche RIB/IBAN.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/**
 * Champs obligatoires non renseignés, dans l'ordre d'origine (Controle_Champ_Obligatoire_Unitaire) :
 * un texte est vide sans ses espaces (`SansEspace`), une liste est vide quand sa valeur vaut 0.
 * À reprendre : contrôle à porter par le serveur du propriétaire d'APPORTEURS (lot L10, DEC-26).
 */
export function champsObligatoiresManquantsApporteur(fiche: Apporteurs): Array<keyof Apporteurs> {
  return CHAMPS_OBLIGATOIRES_APPORTEUR.filter((champ) => {
    const valeur = fiche[champ];
    if (typeof valeur === 'number') return valeur === 0 || Number.isNaN(valeur);
    return typeof valeur !== 'string' || valeur.trim() === '';
  });
}

/** Un message de contrôle de la fiche (feux tricolores). */
export interface MessageFeu {
  cle: string;
  /** 0 : vert, 1 : orange, 2 : rouge. */
  niveau: number;
  message: string;
  deblocable: boolean;
  debloque: boolean;
}

/**
 * Règle d'origine [APP2-R44] (Fiche Apporteur.Actualiser_Feux l. 25) : le matricule saisi est déjà
 * celui d'un autre apporteur → feu rouge déverrouillable « Matricule : … déjà utilisé par l'apporteur … ».
 * À reprendre : contrôle à porter par le serveur (propriétaire d'APPORTEURS) ; ici sur les apporteurs lus.
 */
export function controleMatricule(fiche: Apporteurs, apporteurs: readonly Apporteurs[]): MessageFeu | null {
  const matricule = fiche.NUM_MANDAT ?? '';
  if (matricule === '') return null;
  const autre = apporteurs.find((apporteur) => apporteur.IDAPPORTEURS !== fiche.IDAPPORTEURS && apporteur.NUM_MANDAT === matricule);
  if (!autre) return null;
  return {
    cle: 'MATRICULE_DOUBLON',
    niveau: 2,
    message: `Matricule : ${matricule} déjà utilisé par l'apporteur ${autre.CODE_APPORTEUR ?? ''} ${autre.RAISON_SOCIALE ?? ''}`,
    deblocable: true,
    debloque: false,
  };
}

/** Feu affiché : celui du message le plus grave ; une erreur déverrouillée passe à l'orange. */
export function feuAffiche(messages: readonly MessageFeu[]): 'vert' | 'orange' | 'rouge' {
  const niveaux = messages.map((m) => (m.niveau === 2 && m.deblocable && m.debloque ? 1 : m.niveau));
  const pire = Math.max(0, ...niveaux);
  if (pire >= 2) return 'rouge';
  return pire === 1 ? 'orange' : 'vert';
}

/** Debloquer_TousFeuxRouge : toute erreur bloquante déverrouillable est déverrouillée. */
export function deverrouillerMessages(messages: readonly MessageFeu[]): MessageFeu[] {
  return messages.map((m) => (m.niveau === 2 && m.deblocable ? { ...m, debloque: true } : m));
}

/** Présence_Deverouillables : au moins une erreur bloquante encore verrouillée peut l'être. */
export function presenceDeverrouillables(messages: readonly MessageFeu[]): boolean {
  return messages.some((m) => m.niveau === 2 && m.deblocable && !m.debloque);
}

/** DecortiquerBBAN_Complet : le BBAN affiché en cases de 4 caractères (8 au plus). */
export function bbanEnCases(bban: string): string {
  const cases: string[] = [];
  for (let indice = 0; indice < 8; indice += 1) {
    const morceau = bban.slice(indice * 4, indice * 4 + 4);
    if (morceau !== '') cases.push(morceau);
  }
  return cases.join(' ');
}

/** Donne_BBAN_complet et RADAffiche_Local : le BBAN enregistré, sans espace. */
export function bbanSansEspace(saisie: string): string {
  return saisie.replace(/\s/g, '');
}
