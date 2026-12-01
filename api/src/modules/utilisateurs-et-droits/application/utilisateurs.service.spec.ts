import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { IdentifiantsSequentiels } from '../../../core/ids/identifiants';
import { EmpreinteMotDePasseDoublure } from '../../../core/securite/empreinte-mot-de-passe';
import { SessionsEnMemoire } from '../../../core/securite/sessions';
import { FixedClock } from '../../../core/time/clock';
import type { Utilisateur } from '../domain/utilisateur';
import {
  MESSAGE_CONFIRMATION_ERRONEE,
  MESSAGE_ENREGISTREMENT_IMPOSSIBLE,
  MESSAGE_ERREUR_MODIFICATION,
  MESSAGE_LOGIN_INVALIDE,
  MESSAGE_MOT_DE_PASSE_INVALIDE,
  MESSAGE_UTILISATEUR_CONNECTE,
  QUESTION_SUPPRESSION_UTILISATEUR,
} from '../domain/rules/utilisateurs';
import { InMemoryGroupeRepository } from '../infrastructure/persistence/groupe.repository';
import { InMemoryUtilisateurRepository } from '../infrastructure/persistence/utilisateur.repository';
import { type SaisieUtilisateur, UtilisateursService } from './utilisateurs.service';

/** Dépôt dont la modification est refusée par la base (EnregistreModifications en échec). */
class UtilisateursModificationRefusee extends InMemoryUtilisateurRepository {
  async update(): Promise<Utilisateur | undefined> {
    throw new BusinessError('invalid', 'Donnée refusée par la base.');
  }
}

async function preparer(utilisateurs = new InMemoryUtilisateurRepository()) {
  const groupes = new InMemoryGroupeRepository();
  const sessions = new SessionsEnMemoire(new IdentifiantsSequentiels(), new FixedClock(new Date(2025, 9, 6)));
  await groupes.create({ CodeGroupe: 'Comptables', DroitLecture: true, DroitEcriture: true, DroitSuppression: false });
  await groupes.create({ CodeGroupe: 'Accueil', DroitLecture: true, DroitEcriture: false, DroitSuppression: false });
  await utilisateurs.create({ Login: 'mmartin', Empreinte: '$doublure$Ancien1', Nom: 'Martin', Prenom: 'Marie', CodeGroupe: 'Accueil', Superviseur: true });
  const service = new UtilisateursService(utilisateurs, groupes, new EmpreinteMotDePasseDoublure(), sessions);
  return { utilisateurs, sessions, service };
}

const NOUVEAU: SaisieUtilisateur = {
  Login: 'jdupont',
  motDePasse: 'Essai2025',
  confirmation: 'Essai2025',
  Nom: 'Dupont',
  Prenom: 'Jean',
  CodeGroupe: 'Comptables',
  Superviseur: false,
};

describe('UtilisateursService (FEN_GestionUtilisateurs, FEN_Utilisateur)', () => {
  it('la liste renvoie les utilisateurs de la base, sans leur empreinte', async () => {
    const { service } = await preparer();
    expect(await service.lister()).toEqual([{ Login: 'mmartin', Nom: 'Martin', Prenom: 'Marie', CodeGroupe: 'Accueil', Superviseur: true }]);
  });

  it('la fiche d’un utilisateur se lit par son login ; un login inconnu est introuvable', async () => {
    const { service } = await preparer();
    await expect(service.lire('mmartin')).resolves.toMatchObject({ Nom: 'Martin' });
    await expect(service.lire('inconnu')).rejects.toMatchObject({ category: 'not_found' });
  });

  it('Créer : une saisie valide est enregistrée, avec l’empreinte du mot de passe et jamais le mot de passe', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.creer(NOUVEAU)).resolves.toEqual({ Login: 'jdupont', Nom: 'Dupont', Prenom: 'Jean', CodeGroupe: 'Comptables', Superviseur: false });
    expect((await utilisateurs.findOne('jdupont'))?.Empreinte).toBe('$doublure$Essai2025');
  });

  it('FEN_Utilisateur.VerifierChamp l. 19 : Créer refuse un login de 3 caractères, sans rien enregistrer', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, Login: 'jdu' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_LOGIN_INVALIDE));
    expect(await utilisateurs.findAll()).toHaveLength(1);
  });

  it('FEN_Utilisateur.VerifierChamp l. 19 : Créer enregistre un login de 4 et de 20 caractères (bornes incluses), refuse 21', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, Login: 'abcd' })).resolves.toMatchObject({ Login: 'abcd' });
    await expect(service.creer({ ...NOUVEAU, Login: 'a'.repeat(20) })).resolves.toMatchObject({ Login: 'a'.repeat(20) });
    await expect(service.creer({ ...NOUVEAU, Login: 'a'.repeat(21) })).rejects.toThrow(new BusinessError('invalid', MESSAGE_LOGIN_INVALIDE));
    expect(await utilisateurs.findAll()).toHaveLength(3);
  });

  it('FEN_Utilisateur.VerifierChamp l. 25 : Créer enregistre un mot de passe de 20 caractères, refuse 21 sans rien enregistrer', async () => {
    const { utilisateurs, service } = await preparer();
    const vingt = 'A1'.repeat(10);
    await expect(service.creer({ ...NOUVEAU, Login: 'vingt', motDePasse: `${vingt}b`, confirmation: `${vingt}b` })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_INVALIDE),
    );
    expect(await utilisateurs.findOne('vingt')).toBeUndefined();
    await service.creer({ ...NOUVEAU, Login: 'vingt', motDePasse: vingt, confirmation: vingt });
    expect((await utilisateurs.findOne('vingt'))?.Empreinte).toBe(`$doublure$${vingt}`);
  });

  it('FEN_Utilisateur.VerifierChamp l. 25 : Modifier refuse un mot de passe de 21 caractères, sans changer l’empreinte', async () => {
    const { utilisateurs, service } = await preparer();
    const long = 'a'.repeat(21);
    await expect(service.modifier({ ...NOUVEAU, Login: 'mmartin', motDePasse: long, confirmation: long })).rejects.toThrow(
      MESSAGE_MOT_DE_PASSE_INVALIDE,
    );
    expect((await utilisateurs.findOne('mmartin'))?.Empreinte).toBe('$doublure$Ancien1');
  });

  it('FEN_Utilisateur.VerifierChamp l. 37 : Modifier refuse un groupe vide, sans changer la fiche', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.modifier({ Login: 'mmartin', Nom: 'Autre', Prenom: 'Marie', CodeGroupe: '', Superviseur: true })).rejects.toThrow(
      new BusinessError('invalid', "Veuillez choisir le groupe d'utilisateurs auquel appartiendra mmartin."),
    );
    expect(await utilisateurs.findOne('mmartin')).toMatchObject({ Nom: 'Martin', CodeGroupe: 'Accueil' });
  });

  it('FEN_Utilisateur.VerifierChamp l. 25 : Créer refuse un mot de passe avec un caractère spécial', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, motDePasse: 'Essai-2025', confirmation: 'Essai-2025' })).rejects.toThrow(MESSAGE_MOT_DE_PASSE_INVALIDE);
  });

  it('FEN_Utilisateur.VerifierChamp l. 31 : Créer refuse une confirmation erronée', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, confirmation: 'Autre2025' })).rejects.toThrow(MESSAGE_CONFIRMATION_ERRONEE);
  });

  it('FEN_Utilisateur.VerifierChamp l. 37 : Créer refuse un groupe vide', async () => {
    const { service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, CodeGroupe: '' })).rejects.toThrow(
      "Veuillez choisir le groupe d'utilisateurs auquel appartiendra jdupont.",
    );
  });

  it('FEN_Utilisateur.BTN_Créer l. 17 : refuse un login déjà enregistré, sans modifier le compte existant', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, Login: 'mmartin' })).rejects.toThrow(MESSAGE_ENREGISTREMENT_IMPOSSIBLE);
    expect(await utilisateurs.findOne('mmartin')).toMatchObject({ Nom: 'Martin', Empreinte: '$doublure$Ancien1' });
  });

  it('Créer : un groupe choisi inexistant (C_Groupe::Charger = Null) n’enregistre rien', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.creer({ ...NOUVEAU, CodeGroupe: 'Inconnu' })).rejects.toMatchObject({ category: 'not_found' });
    expect(await utilisateurs.findAll()).toHaveLength(1);
  });

  it('Modifier : enregistre la fiche et garde l’empreinte si le mot de passe n’est pas ressaisi', async () => {
    const { utilisateurs, service } = await preparer();
    await service.modifier({ Login: 'mmartin', Nom: 'Martin-Durand', Prenom: 'Marie', CodeGroupe: 'Comptables', Superviseur: false });
    expect(await utilisateurs.findOne('mmartin')).toMatchObject({ Nom: 'Martin-Durand', CodeGroupe: 'Comptables', Empreinte: '$doublure$Ancien1' });
  });

  it('Modifier : un nouveau mot de passe confirmé remplace l’empreinte', async () => {
    const { utilisateurs, service } = await preparer();
    await service.modifier({ ...NOUVEAU, Login: 'mmartin', motDePasse: 'Nouveau1', confirmation: 'Nouveau1' });
    expect((await utilisateurs.findOne('mmartin'))?.Empreinte).toBe('$doublure$Nouveau1');
  });

  it('FEN_Utilisateur.VerifierChamp l. 31 : Modifier refuse une confirmation erronée, sans rien changer', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.modifier({ ...NOUVEAU, Login: 'mmartin', motDePasse: 'Nouveau1', confirmation: 'Nouveau2' })).rejects.toThrow(
      MESSAGE_CONFIRMATION_ERRONEE,
    );
    expect((await utilisateurs.findOne('mmartin'))?.Empreinte).toBe('$doublure$Ancien1');
  });

  it('FEN_Utilisateur.BTN_Modifier l. 15 : un refus de la base donne le message d’origine sans détail technique', async () => {
    const { service } = await preparer(new UtilisateursModificationRefusee());
    await expect(service.modifier({ ...NOUVEAU, Login: 'mmartin' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_ERREUR_MODIFICATION));
  });

  it('Supprimer l’utilisateur : demande la confirmation d’origine avant de supprimer', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.supprimer('mmartin', false)).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: QUESTION_SUPPRESSION_UTILISATEUR,
    });
    expect(await utilisateurs.findOne('mmartin')).toBeDefined();
    await service.supprimer('mmartin', true);
    expect(await utilisateurs.findOne('mmartin')).toBeUndefined();
  });

  it('[COM-R313] Supprimer l’utilisateur : refuse un utilisateur connecté, sans le supprimer', async () => {
    const { utilisateurs, sessions, service } = await preparer();
    await sessions.ouvrir('mmartin');
    await expect(service.supprimer('mmartin', true)).rejects.toThrow(new BusinessError('invalid', MESSAGE_UTILISATEUR_CONNECTE));
    expect(await utilisateurs.findOne('mmartin')).toBeDefined();
  });

  it('Supprimer l’utilisateur : la confirmation est demandée avant tout autre contrôle, même pour un utilisateur connecté', async () => {
    const { utilisateurs, sessions, service } = await preparer();
    await sessions.ouvrir('mmartin');
    await expect(service.supprimer('mmartin', false)).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE });
    expect(await utilisateurs.findOne('mmartin')).toBeDefined();
  });

  it('Supprimer l’utilisateur : un utilisateur inconnu, une fois la suppression confirmée, est introuvable', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.supprimer('inconnu', true)).rejects.toMatchObject({ category: 'not_found' });
    expect(await utilisateurs.findAll()).toHaveLength(1);
  });

  it('Supprimer l’utilisateur : sans utilisateur choisi, rien ne se passe', async () => {
    const { utilisateurs, service } = await preparer();
    await expect(service.supprimer('', false)).resolves.toBeUndefined();
    expect(await utilisateurs.findAll()).toHaveLength(1);
  });
});
