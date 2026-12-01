import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_PARAMETRE_LIT, verifierFamilleEtClefLues } from '../../../core/socle/parametre-lit';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import {
  MESSAGE_ADRESSE2_INVALIDE,
  MESSAGE_AUCUN_ENVOI,
  MESSAGE_CONNEXION_IMPOSSIBLE,
  MESSAGE_ENVOI_TERMINE,
  QUESTION_ENVOI_EMAILS,
  QUESTION_GENERATION_JADE,
  STATUT_ENVOI_REUSSI,
  STATUT_REUSSI_PARTIELLEMENT,
} from '../domain/rules/envoi-emailing';
import { CourrielEnMemoire } from '../infrastructure/courriel/courriel.adaptateurs';
import { InMemoryEmailingDetailRepository } from '../infrastructure/persistence/emailing-detail.repository';
import { InMemoryEmailingEnteteRepository } from '../infrastructure/persistence/emailing-entete.repository';
import { EnvoiEmailingService, FAMILLE_PREFERENCES, MESSAGE_JADE_NON_DISPONIBLE, type SelectionLigne } from './envoi-emailing.service';

const PDF = 'JVBERi0xLjQK';

async function preparer(courriel = new CourrielEnMemoire(), valeurs: Array<[string, string, string]> = []) {
  const entetes = new InMemoryEmailingEnteteRepository();
  const details = new InMemoryEmailingDetailRepository();
  await entetes.create({
    IDEMAILING_ENTETE: 100,
    DATE: '2026-11-02',
    LIBELLE: 'Relevé 11/2026',
    OBJETDUMAIL: 'Votre relevé',
    CORPSDUMAIL: 'Bonjour',
    DEMANDEACCUSEDELECTURE: true,
    PIECEJOINTE_COMPLEMENTAIRE_NOM: 'Notice.pdf',
    PIECEJOINTE_COMPLEMENTAIRE: PDF,
  });
  await entetes.create({ IDEMAILING_ENTETE: 101, DATE: '2026-11-15', LIBELLE: 'Sans destinataire' });
  await details.create({ IDEMAILING_DETAIL: 100, IDEMAILING_ENTETE: 100, ADRESSEEMAIL: 'apporteur1@exemple', ADRESSEEMAIL2: 'second1@exemple', PIECEJOINTE: PDF, ENVOIPARCOURRIER: false });
  await details.create({ IDEMAILING_DETAIL: 101, IDEMAILING_ENTETE: 100, ADRESSEEMAIL: 'refuse@exemple', PIECEJOINTE: PDF, ENVOIPARCOURRIER: false });
  await details.create({ IDEMAILING_DETAIL: 102, IDEMAILING_ENTETE: 100, ADRESSEEMAIL: 'courrier@exemple', PIECEJOINTE: PDF, ENVOIPARCOURRIER: true });
  const parametres = new ParametresEnMemoire([['Dossier[Préférences]', 'EmailingSMTPExpediteur', 'cave@exemple'], ...valeurs]);
  return { entetes, details, courriel, service: new EnvoiEmailingService(entetes, details, courriel, parametres) };
}

const coche = (id: number, adresse2 = false): SelectionLigne => ({ IDEMAILING_DETAIL: id, adresse1: true, adresse2, adresse3: false });

describe('EnvoiEmailingService (Fiche envoi de courriel › Envoyer)', () => {
  it('mode d’envoi proposé à l’ouverture d’après le paramètre EmailingModeEnvoi', async () => {
    const { service } = await preparer(undefined, [['Dossier[Préférences]', 'EmailingModeEnvoi', '1']]);
    await expect(service.modeEnvoi()).resolves.toEqual({ modeEnvoi: 1 });
  });

  it('[COU-R18] un courriel sans ligne d’envoi par E-Mailing est refusé, rien n’est envoyé', async () => {
    const { service, courriel } = await preparer();
    await expect(service.envoyer({ IDEMAILING_ENTETE: 101, modeEnvoi: 3, lignes: [] }, true)).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_AUCUN_ENVOI),
    );
    expect(courriel.envoyes).toHaveLength(0);
  });

  it('[COU-R19] sans confirmation, l’envoi des e-mails pose la question d’origine (409) et n’envoie rien', async () => {
    const { service, courriel } = await preparer();
    const refus = service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(100)] }, false);
    await expect(refus).rejects.toMatchObject({ category: 'conflict', message: QUESTION_ENVOI_EMAILS, code: CODE_CONFIRMATION_REQUISE });
    expect(courriel.envoyes).toHaveLength(0);
  });

  it('[COU-R28] sans confirmation, la génération pour Jade pose la question d’origine (409)', async () => {
    const { service } = await preparer();
    await expect(service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 2, lignes: [coche(100)] }, false)).rejects.toMatchObject({
      category: 'conflict',
      message: QUESTION_GENERATION_JADE,
    });
  });

  it('[COU-R28] confirmée, la génération pour Jade n’est pas encore disponible (501)', async () => {
    const { service } = await preparer();
    await expect(service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 2, lignes: [coche(100)] }, true)).rejects.toThrow(
      new BusinessError('not_implemented', MESSAGE_JADE_NON_DISPONIBLE),
    );
  });

  it('[COU-R23] une connexion impossible est refusée avec le message d’origine, aucun statut modifié', async () => {
    const { service, details } = await preparer(new CourrielEnMemoire(false));
    await expect(service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(100)] }, true)).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_CONNEXION_IMPOSSIBLE),
    );
    expect((await details.findOne('100'))?.STATUTENVOI).toBeUndefined();
  });

  it('Okad2 : cocher une adresse 2 vide est refusé avec « Adresse email 2 invalide. »', async () => {
    const { service } = await preparer();
    await expect(service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(101, true)] }, true)).rejects.toThrow(MESSAGE_ADRESSE2_INVALIDE);
  });

  it('envoi confirmé : message construit d’après la fiche, statut « Envoi réussi » enregistré sur la ligne et l’en-tête', async () => {
    const { service, courriel, details, entetes } = await preparer();
    const resultat = await service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(100, true)] }, true);
    expect(courriel.envoyes).toEqual([
      {
        destinataires: ['apporteur1@exemple', 'second1@exemple'],
        sujet: 'Votre relevé',
        corps: 'Bonjour',
        confirmationLecture: true,
        expediteur: 'cave@exemple',
        piecesJointes: [
          { nom: 'Relevé 11-2026-100.PDF', contenu: PDF, type: 'application/pdf', description: 'Votre relevé' },
          { nom: 'Notice.pdf', contenu: PDF, type: 'application/pdf', description: 'Votre relevé' },
        ],
      },
    ]);
    expect((await details.findOne('100'))?.STATUTENVOI).toBe(STATUT_ENVOI_REUSSI);
    // La ligne 101 n'est pas cochée : non envoyée, sans statut ; l'en-tête est donc « partiellement » réussi.
    expect(resultat).toEqual({ STATUTENVOI: STATUT_REUSSI_PARTIELLEMENT, lignes: [{ IDEMAILING_DETAIL: 100, STATUTENVOI: STATUT_ENVOI_REUSSI }], message: MESSAGE_ENVOI_TERMINE });
    expect((await entetes.findOne('100'))?.STATUTENVOI).toBe(STATUT_REUSSI_PARTIELLEMENT);
    expect(courriel.sessionOuverte).toBe(false);
  });

  it('[COU-R26] [COU-R27] un envoi refusé est noté sur sa ligne et le traitement continue', async () => {
    const { service, details } = await preparer(new CourrielEnMemoire(true, ['refuse@exemple'], 'Destinataire refusé.'));
    const resultat = await service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 1, lignes: [coche(101), coche(100)] }, true);
    expect((await details.findOne('101'))?.STATUTENVOI).toBe("Impossible d'envoyer l'email : \r\nDestinataire refusé.");
    expect((await details.findOne('100'))?.STATUTENVOI).toBe(STATUT_ENVOI_REUSSI);
    expect(resultat.STATUTENVOI).toBe(STATUT_REUSSI_PARTIELLEMENT);
  });

  // Parametre_Lit (core/socle/parametre-lit.ts) : contrôles d'entrée appliqués par l'adaptateur sur base du socle.
  // Le test vérifie que chaque famille et clé lues par la fiche les respectent, et que la règle refuse une longueur hors bornes.
  it('[COM-R3] [COM-R4] les familles et clés lues par la fiche respectent les longueurs de Parametre_Lit', async () => {
    const parametres = new ParametresEnMemoire([['Dossier[Préférences]', 'EmailingModeEnvoi', '0']]);
    const { entetes, details, courriel } = await preparer();
    const service = new EnvoiEmailingService(entetes, details, courriel, parametres);
    await service.modeEnvoi();
    await service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(100)] }, true);
    expect(parametres.lectures.map((lecture) => lecture.clef)).toEqual(['EmailingModeEnvoi', 'EmailingSMTPExpediteur']);
    for (const { famille, clef } of parametres.lectures) expect(() => verifierFamilleEtClefLues(famille, clef)).not.toThrow();
  });

  it('[COM-R3] une famille vide ou de plus de 50 caractères est refusée avec le message d’origine', () => {
    expect(() => verifierFamilleEtClefLues('', 'EmailingModeEnvoi')).toThrow(new BusinessError('invalid', MESSAGES_PARAMETRE_LIT.famille));
    expect(() => verifierFamilleEtClefLues('F'.repeat(51), 'EmailingModeEnvoi')).toThrow(MESSAGES_PARAMETRE_LIT.famille);
    expect(() => verifierFamilleEtClefLues('F'.repeat(50), 'EmailingModeEnvoi')).not.toThrow();
  });

  it('[COM-R4] une clé vide ou de plus de 50 caractères est refusée avec le message d’origine', () => {
    expect(() => verifierFamilleEtClefLues(FAMILLE_PREFERENCES, '')).toThrow(new BusinessError('invalid', MESSAGES_PARAMETRE_LIT.clef));
    expect(() => verifierFamilleEtClefLues(FAMILLE_PREFERENCES, 'C'.repeat(51))).toThrow(MESSAGES_PARAMETRE_LIT.clef);
    expect(() => verifierFamilleEtClefLues(FAMILLE_PREFERENCES, 'C'.repeat(50))).not.toThrow();
  });

  it('les lignes envoyées par courrier ne sont jamais envoyées par e-mail', async () => {
    const { service, courriel, details } = await preparer();
    await service.envoyer({ IDEMAILING_ENTETE: 100, modeEnvoi: 3, lignes: [coche(102)] }, true);
    expect(courriel.envoyes).toHaveLength(0);
    expect((await details.findOne('102'))?.STATUTENVOI).toBeUndefined();
  });
});
