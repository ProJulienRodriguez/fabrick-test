import {
  aDesRepartitions,
  bonifAAppliquer,
  exigerConfirmationBonification,
  ligneHistorique,
  messageBonificationAppliquee,
  messageRepartitionARefaire,
  verifierBonificationsAAppliquer,
} from './bonification';

describe('Bonification de degré (ValiderBonif)', () => {
  it('[COM-R42] un apporteur est à bonifier si son alcool pur total diffère de l’alcool pur bonifié', () => {
    expect(bonifAAppliquer({ alcpTotal: 10, alcpBonif: 11 })).toBe(true);
    expect(bonifAAppliquer({ alcpTotal: 10, alcpBonif: 10 })).toBe(false);
  });

  it('[COM-R42] aucun apporteur à bonifier : « Aucune bonification à appliquer »', () => {
    expect(() => verifierBonificationsAAppliquer(0)).toThrow(expect.objectContaining({ category: 'invalid', message: 'Aucune bonification à appliquer' }));
    expect(() => verifierBonificationsAAppliquer(1)).not.toThrow();
  });

  it('[COM-R43] confirmation avec le nombre d’apporteurs et d’apports', () => {
    expect(() => exigerConfirmationBonification(false, 2, 5)).toThrow(
      expect.objectContaining({ code: 'confirmation_requise', message: 'Appliquer les bonifications à 2 apporteurs, sur 5 apports?' }),
    );
    expect(() => exigerConfirmationBonification(true, 2, 5)).not.toThrow();
  });

  it('[COM-R46] ADesRepartitions : faux sans apport, vrai si le premier non analysé (répartition décroissante) est réparti', () => {
    expect(aDesRepartitions([])).toBe(false);
    expect(aDesRepartitions([{ FLAGANALYSE: true, ID_REPARTION: 4 }, { FLAGANALYSE: false, ID_REPARTION: 0 }])).toBe(false);
    expect(aDesRepartitions([{ FLAGANALYSE: false, ID_REPARTION: 0 }, { FLAGANALYSE: false, ID_REPARTION: 4 }])).toBe(true);
  });

  it('[COM-R41] lignes du compte rendu (bonifications appliquées, répartitions à refaire)', () => {
    const apporteur = { codeApporteur: 'C01', raisonSociale: 'Cave essai', alcpTotal: 10, alcpBonif: 11, degreMoyen: 10.456, degreBonifMoyen: 11.5 };
    expect(messageBonificationAppliquee(apporteur)).toBe('C01 -Cave essai\nAlc. P. de 10 à 11\nD° moyen de 10.46 à 11.5');
    expect(messageRepartitionARefaire(apporteur)).toBe('C01 -Cave essai');
  });

  it('[COM-R45] historique : degrés avant/après, alcool pur, apport et historique précédent', () => {
    const ligne = ligneHistorique({ IDAPPORTS: 100, DEGRE: '10.000000', ALCP: 5 }, 11, 5, undefined, new Date('2025-05-02T08:00:00Z'));
    expect(ligne).toEqual({
      DegreAvant: 10,
      DegreApres: 11,
      ALCPAvant: 5,
      ALCPApres: 5,
      IDAPPORTS: 100,
      IDHISTO_BONIFICATION_PRECEDENTE: undefined,
      DateHeureBonif: '2025-05-02T08:00:00.000Z',
    });
  });
});
