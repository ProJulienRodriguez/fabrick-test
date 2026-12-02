import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { CoffreEnMemoire } from '../../../core/securite/coffre';
import {
  MESSAGE_COMPTE_ACTIF,
  MESSAGE_COMPTE_BLOQUE,
  MESSAGE_COMPTE_NON_VALIDE,
  MESSAGE_IP_PUBLIQUE_OBLIGATOIRE,
  MESSAGE_SECRET_OBLIGATOIRE,
  MESSAGE_SUPPRIME_PAR_AUTRE_POSTE,
  messageCompteIndisponible,
  QUESTION_SUPPRESSION,
} from '../domain/rules/compte';
import { BeeFactEnMemoire } from '../infrastructure/bee-fact/bee-fact.adapters';
import { InMemoryCompteFacturationRepository } from '../infrastructure/persistence/comptes-et-bannettes.repository';
import { ComptesFacturationService, nomSecretCompte } from './comptes-facturation.service';

/** Valeurs fictives, jamais des identifiants réels. */
const SECRET_FICTIF = ['valeur', 'fictive'].join('-');
const saisie = { Nom: 'Compte B', Identifiant: 'identifiant-fictif', Secret: SECRET_FICTIF, IP_publique: '192.0.2.10' };

function preparer(): { service: ComptesFacturationService; depot: InMemoryCompteFacturationRepository; coffre: CoffreEnMemoire; beeFact: BeeFactEnMemoire } {
  const depot = new InMemoryCompteFacturationRepository();
  const coffre = new CoffreEnMemoire();
  const beeFact = new BeeFactEnMemoire({ bannettes: [], factures: {}, jetons: { 'identifiant-fictif': 'jeton-fictif' } });
  return { service: new ComptesFacturationService(depot, coffre, beeFact), depot, coffre, beeFact };
}

describe('Liste de comptes et Compte (fiche) (ComptesFacturationService)', () => {
  it('la liste renvoie les comptes enregistrés, triés par nom', async () => {
    const { service, depot } = preparer();
    await depot.create({ Nom: 'Compte B' });
    await depot.create({ Nom: 'Compte A' });
    expect((await service.list()).map((c) => c.Nom)).toEqual(['Compte A', 'Compte B']);
  });

  it('[RAD_CONTROLE] une saisie complète est enregistrée, le secret est rangé au coffre et jamais renvoyé', async () => {
    const { service, depot, coffre } = preparer();
    const cree = await service.creer(saisie);
    expect(await depot.findOne(String(cree.IDDF_COMPTE))).toEqual({ IDDF_COMPTE: 1, Nom: 'Compte B', Identifiant: 'identifiant-fictif', IP_publique: '192.0.2.10' });
    expect(await coffre.lire(nomSecretCompte(1))).toBe(SECRET_FICTIF);
    const fiche = await service.get('1');
    expect(fiche.secretRenseigne).toBe(true);
    expect(JSON.stringify(fiche)).not.toContain(SECRET_FICTIF);
  });

  it('[RAD_CONTROLE l. 8] une IP publique vide est refusée et rien n’est enregistré', async () => {
    const { service, depot } = preparer();
    await expect(service.creer({ ...saisie, IP_publique: ' ' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_IP_PUBLIQUE_OBLIGATOIRE));
    expect(await depot.findAll()).toEqual([]);
  });

  it('[RAD_CONTROLE l. 11] en modification, le secret déjà rangé compte comme saisi ; sans secret rangé, refus', async () => {
    const { service, depot } = preparer();
    await service.creer(saisie);
    const modifie = await service.modifier('1', { ...saisie, Nom: 'Compte renommé', Secret: '' });
    expect(modifie.Nom).toBe('Compte renommé');
    await depot.create({ Nom: 'Sans secret', Identifiant: 'x', IP_publique: '192.0.2.11' });
    await expect(service.modifier('2', { Nom: 'Sans secret', Identifiant: 'x', IP_publique: '192.0.2.11' })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_SECRET_OBLIGATOIRE),
    );
  });

  it('[RAD_AFFICHE] une fiche modifiée ailleurs depuis sa lecture est refusée avec le message de blocage d’origine', async () => {
    const { service } = preparer();
    await service.creer(saisie);
    await expect(service.modifier('1', saisie, 'version-perimee')).rejects.toThrow(new BusinessError('conflict', MESSAGE_COMPTE_BLOQUE));
    const { version } = await service.get('1');
    await expect(service.modifier('1', { ...saisie, Nom: 'Compte C' }, version)).resolves.toMatchObject({ Nom: 'Compte C' });
  });

  it('[RAD_AFFICHE] un compte introuvable est refusé avec le message d’origine', async () => {
    const { service } = preparer();
    await expect(service.get('99')).rejects.toThrow(new BusinessError('not_found', messageCompteIndisponible()));
  });

  it('[SUPPRIME] la suppression demande la confirmation d’origine, puis supprime le compte', async () => {
    const { service, depot } = preparer();
    await service.creer(saisie);
    await expect(service.supprimer('1', false)).rejects.toMatchObject({ message: QUESTION_SUPPRESSION, code: CODE_CONFIRMATION_REQUISE });
    expect(await depot.findOne('1')).toBeDefined();
    await service.supprimer('1', true);
    expect(await depot.findOne('1')).toBeUndefined();
  });

  it('[RADBLOQUE l. 19] supprimer un compte disparu est refusé : « L’enregistrement vient d’être supprimé par un autre poste. »', async () => {
    const { service } = preparer();
    await expect(service.supprimer('42', true)).rejects.toThrow(new BusinessError('not_found', MESSAGE_SUPPRIME_PAR_AUTRE_POSTE));
  });

  it('[BTN_Controle_de_validité_de_compte] un compte accepté par Bee-Fact : « Compte bien actif ! »', async () => {
    const { service } = preparer();
    expect(await service.validite('identifiant-fictif', SECRET_FICTIF)).toEqual({ valide: true, message: MESSAGE_COMPTE_ACTIF });
  });

  it('[GBEEFACT_IN_Validite_Compte l. 41] un compte refusé (401) : alerte « 401 / Connexion à Bee-Fact refusée » et « Compte non valide. »', async () => {
    const { service } = preparer();
    expect(await service.validite('inconnu', SECRET_FICTIF)).toEqual({
      valide: false,
      message: MESSAGE_COMPTE_NON_VALIDE,
      alerte: '401\nConnexion à Bee-Fact refusée',
    });
  });
});
