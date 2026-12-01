/*
 * Test de « Valider » de la page « SMTP : saisie du mot de passe » contre la doublure du port
 * « écriture d'un paramètre » (docs/origine/fen_smtpmdp.md, RAD_VALIDE).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que
 * pages/socle/model/logo-du-jour.test.ts) : ce fichier est vérifié par les types ; `verifierEcritureSmtp()`
 * lève une erreur au premier cas faux et s'enveloppera dans un cas de test quand le lanceur existera.
 */
import { ecritureParametreEnMemoire } from './ecriture-parametre-provisoire';
import { CLEF_SMTP_MOT_DE_PASSE, enregistrerMotDePasseSmtp, FAMILLE_SMTP } from './ecriture-parametre.port';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export async function verifierEcritureSmtp(): Promise<void> {
  // Cas nominal : la valeur saisie est écrite sous la famille et la clé d'origine.
  const port = ecritureParametreEnMemoire();
  const ok = await enregistrerMotDePasseSmtp(port, 'Essai');
  attendre(ok.enregistre, 'Valider (Entrée) — cas nominal : enregistré');
  attendre(port.valeurs.get(`${FAMILLE_SMTP}|${CLEF_SMTP_MOT_DE_PASSE}`) === 'Essai', 'Valider (Entrée) — cas nominal : valeur écrite');

  // [COM-R130] Refus du serveur : son message est rendu tel quel, rien n'est écrit.
  const message = "Le paramètre Dossier[Préférences] EmailingSMTPMDP n'est pas défini comme un paramètre valide";
  const refuse = ecritureParametreEnMemoire(message);
  const ko = await enregistrerMotDePasseSmtp(refuse, 'Essai');
  attendre(!ko.enregistre && ko.message === message, 'Valider (Entrée) — règle COM-R130 : message de l’API tel quel');
  attendre(refuse.valeurs.size === 0, 'Valider (Entrée) — règle COM-R130 : rien n’est écrit');
}
