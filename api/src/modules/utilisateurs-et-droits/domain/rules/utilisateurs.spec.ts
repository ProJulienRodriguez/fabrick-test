import { BusinessError } from '../../../../core/errors/business-error';
import {
  type ChampsUtilisateur,
  MESSAGE_CONFIRMATION_ERRONEE,
  MESSAGE_ENREGISTREMENT_IMPOSSIBLE,
  MESSAGE_ERREUR_MODIFICATION,
  MESSAGE_LOGIN_INVALIDE,
  MESSAGE_MOT_DE_PASSE_INVALIDE,
  MESSAGE_UTILISATEUR_CONNECTE,
  verifierChamps,
  verifierLoginLibre,
  verifierModificationEnregistree,
  verifierUtilisateurNonConnecte,
} from './utilisateurs';

const VALIDES: ChampsUtilisateur = { login: 'jdupont', motDePasse: 'Essai2025', confirmation: 'Essai2025', codeGroupe: 'Comptables' };

describe('Règles des utilisateurs', () => {
  it('FEN_Utilisateur.VerifierChamp l. 19 : refuse un login hors [a-zA-Z0-9]{4,20} (bornes 4 et 20 incluses)', () => {
    for (const login of ['abc', 'a'.repeat(21), 'j.dupont', 'jé123']) {
      expect(() => verifierChamps({ ...VALIDES, login })).toThrow(new BusinessError('invalid', MESSAGE_LOGIN_INVALIDE));
    }
    expect(() => verifierChamps({ ...VALIDES, login: 'abcd' })).not.toThrow();
    expect(() => verifierChamps({ ...VALIDES, login: 'a'.repeat(20) })).not.toThrow();
  });

  it('FEN_Utilisateur.VerifierChamp l. 25 : refuse un mot de passe hors [a-zA-Z0-9]{0,20}, accepte le vide', () => {
    const long = 'a'.repeat(21);
    expect(() => verifierChamps({ ...VALIDES, motDePasse: long, confirmation: long })).toThrow(MESSAGE_MOT_DE_PASSE_INVALIDE);
    expect(() => verifierChamps({ ...VALIDES, motDePasse: 'mot passe', confirmation: 'mot passe' })).toThrow(MESSAGE_MOT_DE_PASSE_INVALIDE);
    expect(() => verifierChamps({ ...VALIDES, motDePasse: '', confirmation: '' })).not.toThrow();
  });

  it('FEN_Utilisateur.VerifierChamp l. 31 : refuse une confirmation différente du mot de passe', () => {
    expect(() => verifierChamps({ ...VALIDES, confirmation: 'Autre2025' })).toThrow(MESSAGE_CONFIRMATION_ERRONEE);
  });

  it('FEN_Utilisateur.VerifierChamp l. 37 : refuse un groupe vide avec le message d’origine construit sur le login', () => {
    expect(() => verifierChamps({ ...VALIDES, codeGroupe: '' })).toThrow(
      "Veuillez choisir le groupe d'utilisateurs auquel appartiendra jdupont.",
    );
  });

  it('FEN_Utilisateur.VerifierChamp l. 25 : accepte un mot de passe de 20 caractères (borne incluse), refuse 21', () => {
    const vingt = 'A1'.repeat(10);
    expect(() => verifierChamps({ ...VALIDES, motDePasse: vingt, confirmation: vingt })).not.toThrow();
    expect(() => verifierChamps({ ...VALIDES, motDePasse: `${vingt}b`, confirmation: `${vingt}b` })).toThrow(
      new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_INVALIDE),
    );
  });

  it('FEN_Utilisateur.VerifierChamp l. 31 : accepte une confirmation identique, sensible à la casse', () => {
    expect(() => verifierChamps({ ...VALIDES, confirmation: 'Essai2025' })).not.toThrow();
    expect(() => verifierChamps({ ...VALIDES, confirmation: 'essai2025' })).toThrow(new BusinessError('invalid', MESSAGE_CONFIRMATION_ERRONEE));
  });

  it('FEN_Utilisateur.VerifierChamp l. 37 : accepte un groupe choisi', () => {
    expect(() => verifierChamps({ ...VALIDES, codeGroupe: 'Accueil' })).not.toThrow();
  });

  it('FEN_Utilisateur.VerifierChamp : contrôle le mot de passe avant la confirmation, et la confirmation avant le groupe (ordre d’origine)', () => {
    expect(() => verifierChamps({ ...VALIDES, motDePasse: 'x y', confirmation: 'z', codeGroupe: '' })).toThrow(MESSAGE_MOT_DE_PASSE_INVALIDE);
    expect(() => verifierChamps({ ...VALIDES, confirmation: 'Autre', codeGroupe: '' })).toThrow(MESSAGE_CONFIRMATION_ERRONEE);
  });

  it('FEN_Utilisateur.VerifierChamp : contrôle le login avant le mot de passe (ordre d’origine)', () => {
    expect(() => verifierChamps({ login: 'ab', motDePasse: 'x y', confirmation: 'z', codeGroupe: '' })).toThrow(MESSAGE_LOGIN_INVALIDE);
  });

  it('FEN_Utilisateur.BTN_Créer l. 17 : refuse un login déjà enregistré avec le message d’origine', () => {
    expect(() => verifierLoginLibre(true)).toThrow(MESSAGE_ENREGISTREMENT_IMPOSSIBLE);
    expect(() => verifierLoginLibre(false)).not.toThrow();
  });

  it('FEN_Utilisateur.BTN_Modifier l. 15 : signale l’échec de l’enregistrement sans détail technique', () => {
    expect(() => verifierModificationEnregistree(false)).toThrow(new BusinessError('invalid', MESSAGE_ERREUR_MODIFICATION));
    expect(() => verifierModificationEnregistree(true)).not.toThrow();
  });

  it('[COM-R313] refuse la suppression d’un utilisateur connecté avec le message d’origine', () => {
    expect(() => verifierUtilisateurNonConnecte(true)).toThrow(new BusinessError('invalid', MESSAGE_UTILISATEUR_CONNECTE));
    expect(() => verifierUtilisateurNonConnecte(false)).not.toThrow();
  });
});
