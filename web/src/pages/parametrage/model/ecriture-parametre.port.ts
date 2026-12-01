/*
 * Port « écriture d'un paramètre » côté appelant (écriture d'un paramètre par famille et clé de
 * l'origine, docs/origine/procedures.md l. 619-809) : la page ne connaît que ce contrat.
 *
 * Il est servi par le port « paramètres » du socle (DEC-13), demandé au lead back (consigne de
 * l'équipe) : c'est lui qui applique les contrôles [COM-R127] à [COM-R138] et [COM-R7] et qui range le
 * mot de passe SMTP dans le coffre (DEC-21, DEC-42). Un refus rejette la promesse avec le message de
 * l'API, affiché tel quel.
 */
export interface EcritureParametrePort {
  ecrire(famille: string, clef: string, valeur: string): Promise<void>;
}

/** Paramètre écrit par la page « SMTP : saisie du mot de passe » (docs/origine/fen_smtpmdp.md, RAD_VALIDE). */
export const FAMILLE_SMTP = 'Dossier[Préférences]';
export const CLEF_SMTP_MOT_DE_PASSE = 'EmailingSMTPMDP';

/** Résultat de « Valider » : enregistré, ou refusé avec le message de l'API. */
export type ResultatEcriture = { enregistre: true } | { enregistre: false; message: string };

/** « Valider » de la page : écrit le mot de passe saisi par le port et rend le message à afficher. */
export async function enregistrerMotDePasseSmtp(port: EcritureParametrePort, motDePasse: string): Promise<ResultatEcriture> {
  try {
    await port.ecrire(FAMILLE_SMTP, CLEF_SMTP_MOT_DE_PASSE, motDePasse);
    return { enregistre: true };
  } catch (cause) {
    return { enregistre: false, message: cause instanceof Error ? cause.message : String(cause) };
  }
}
