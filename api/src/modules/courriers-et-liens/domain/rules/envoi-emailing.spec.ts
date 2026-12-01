import { BusinessError } from '../../../../core/errors/business-error';
import {
  destinataires,
  ligneRetenue,
  MESSAGE_ADRESSE2_INVALIDE,
  MESSAGE_ADRESSE3_INVALIDE,
  MESSAGE_AUCUN_ENVOI,
  MESSAGE_CONNEXION_IMPOSSIBLE,
  modeEnvoiParDefaut,
  nomPieceJointe,
  QUESTION_ENVOI_EMAILS,
  QUESTION_GENERATION_JADE,
  questionAvantEnvoi,
  STATUT_ECHOUE,
  STATUT_ENVOI_REUSSI,
  STATUT_REUSSI_PARTIELLEMENT,
  statutApresEnvoi,
  statutEntete,
  verifierCasesCochees,
  verifierListeNonVide,
  verifierSessionOuverte,
} from './envoi-emailing';

const toutes = { adresse1: true, adresse2: true, adresse3: true };
const aucune = { adresse1: false, adresse2: false, adresse3: false };

describe('Fiche envoi de courriel — Envoyer', () => {
  it('[COU-R18] une liste d’envois par E-Mailing vide interrompt le traitement', () => {
    expect(() => verifierListeNonVide(0)).toThrow(new BusinessError('invalid', MESSAGE_AUCUN_ENVOI));
    expect(() => verifierListeNonVide(1)).not.toThrow();
  });

  it('[COU-R19] en mode 1 ou 3, la question est « Voulez-vous lancer l’envoi des emails ? »', () => {
    expect(questionAvantEnvoi(1)).toBe(QUESTION_ENVOI_EMAILS);
    expect(questionAvantEnvoi(3)).toBe(QUESTION_ENVOI_EMAILS);
  });

  it('[COU-R28] en mode 2, la question est « Voulez-vous lancer la génération des fichiers pour Jade ? »', () => {
    expect(questionAvantEnvoi(2)).toBe(QUESTION_GENERATION_JADE);
  });

  it('[COU-R23] une session impossible à ouvrir est refusée avec « Impossible d’établir la connexion »', () => {
    expect(() => verifierSessionOuverte(false)).toThrow(new BusinessError('invalid', MESSAGE_CONNEXION_IMPOSSIBLE));
    expect(() => verifierSessionOuverte(true)).not.toThrow();
  });

  it('[COU-R26] [COU-R27] un envoi refusé donne le statut « Impossible d’envoyer l’email : » + RC + motif', () => {
    expect(statutApresEnvoi({ envoye: false, motif: 'Destinataire refusé.' })).toBe("Impossible d'envoyer l'email : \r\nDestinataire refusé.");
  });

  it('[COU-R26] [COU-R27] un envoi accepté donne le statut « Envoi réussi »', () => {
    expect(statutApresEnvoi({ envoye: true })).toBe(STATUT_ENVOI_REUSSI);
  });

  it('Okad2 / Okad3 : cocher une adresse 2 ou 3 vide est refusé avec le message d’origine', () => {
    expect(() => verifierCasesCochees(toutes, { ADRESSEEMAIL: 'a@exemple', ADRESSEEMAIL2: ' ', ADRESSEEMAIL3: 'c@exemple' })).toThrow(
      new BusinessError('invalid', MESSAGE_ADRESSE2_INVALIDE),
    );
    expect(() => verifierCasesCochees(toutes, { ADRESSEEMAIL: 'a@exemple', ADRESSEEMAIL2: 'b@exemple', ADRESSEEMAIL3: '' })).toThrow(
      MESSAGE_ADRESSE3_INVALIDE,
    );
    expect(() => verifierCasesCochees({ ...toutes, adresse2: false, adresse3: false }, { ADRESSEEMAIL: 'a@exemple' })).not.toThrow();
  });

  it('une ligne sans aucune case cochée est ignorée', () => {
    expect(ligneRetenue(aucune)).toBe(false);
    expect(ligneRetenue(undefined)).toBe(false);
    expect(ligneRetenue({ ...aucune, adresse3: true })).toBe(true);
  });

  it('destinataires : adresses 1 et 2 renseignées et cochées ; l’adresse 3 n’est jamais ajoutée (commentée à l’origine)', () => {
    const adresses = { ADRESSEEMAIL: ' a@exemple ', ADRESSEEMAIL2: 'b@exemple', ADRESSEEMAIL3: 'c@exemple' };
    expect(destinataires(toutes, adresses)).toEqual(['a@exemple', 'b@exemple']);
    expect(destinataires({ ...toutes, adresse1: false }, adresses)).toEqual(['b@exemple']);
    expect(destinataires(toutes, { ADRESSEEMAIL: '', ADRESSEEMAIL2: '' })).toEqual([]);
  });

  it('nom de la pièce jointe : libellé sans caractère interdit, sinon « E-Mailing »', () => {
    expect(nomPieceJointe(' Relevé 11/2026 ', 105)).toBe('Relevé 11-2026-105.PDF');
    expect(nomPieceJointe('', 105)).toBe('E-Mailing-105.PDF');
  });

  it('statut de l’en-tête : réussi, partiellement réussi ou échoué selon les lignes', () => {
    expect(statutEntete([STATUT_ENVOI_REUSSI, STATUT_ENVOI_REUSSI])).toBe(STATUT_ENVOI_REUSSI);
    expect(statutEntete([STATUT_ENVOI_REUSSI, null])).toBe(STATUT_REUSSI_PARTIELLEMENT);
    expect(statutEntete(["Impossible d'envoyer l'email : "])).toBe(STATUT_ECHOUE);
    expect(statutEntete([])).toBeUndefined();
  });

  it('mode d’envoi proposé : 0 → 2, 1 → 1, autre → 3', () => {
    expect(modeEnvoiParDefaut('0')).toBe(2);
    expect(modeEnvoiParDefaut('')).toBe(2);
    expect(modeEnvoiParDefaut('1')).toBe(1);
    expect(modeEnvoiParDefaut('2')).toBe(3);
  });
});
