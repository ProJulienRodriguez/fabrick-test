import { BusinessError } from '../../../../core/errors/business-error';
import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import {
  controlerFicheRib,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  QUESTION_BIC_INCOMPLET,
  QUESTION_CLE_IBAN,
  QUESTION_IBAN_INCOMPLET,
  questionCleRib,
  questionsFicheRib,
  verifierChampsObligatoiresRib,
  type FicheRib,
} from './controle-fiche-rib';

function erreurDe(action: () => void): unknown {
  try {
    action();
  } catch (erreur) {
    return erreur;
  }
  return undefined;
}

// Coordonnées fictives (code banque 99999 inexistant), cohérentes entre elles.
const FICHE_RIB_VALIDE: FicheRib = {
  IDAPPORTEURS: 1,
  T4RIBTITU: 'Titulaire fictif',
  AdresseSpecifique: false,
  T4IBANCodePays: 'FR',
  T4IBANCle: '76',
  T4IBANBBAN: '99999000010000000000115',
  T4RIBBANQ: '99999',
  T4RIBGUI: '00001',
  T4RIBCPTE: '00000000001',
  T4RIBCLE: '15',
  T4BICCodeBANQ: 'ESSA',
  T4BICCodeIsoPays: 'FR',
  T4BICLocalisation: 'PP',
  T4BICBranchCode: '',
};

describe('Fiche RIB/IBAN — champs obligatoires (Fiche_CCCAVET4.Controle_Fiche_Local l. 26 à 30)', () => {
  it('Controle_Fiche_Local l. 26 : une fiche avec apporteur est acceptée', () => {
    expect(() => verifierChampsObligatoiresRib(FICHE_RIB_VALIDE)).not.toThrow();
  });

  it('Controle_Fiche_Local l. 26 : sans apporteur (absent, 0 ou vide), la fiche est refusée avec le message d’origine', () => {
    for (const IDAPPORTEURS of [undefined, 0, '', null]) {
      expect(() => verifierChampsObligatoiresRib({ ...FICHE_RIB_VALIDE, IDAPPORTEURS })).toThrow(
        new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES),
      );
    }
  });

  it('Controle_Fiche_Local l. 28 à 30 : avec une adresse spécifique, pays, ville et code postal sont obligatoires', () => {
    const adresse = { ...FICHE_RIB_VALIDE, AdresseSpecifique: true, IDPAYS: 1, Ville: 'Commune d’essai', CodePostal: '99999' };
    expect(() => verifierChampsObligatoiresRib(adresse)).not.toThrow();
    expect(() => verifierChampsObligatoiresRib({ ...adresse, IDPAYS: 0 })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    expect(() => verifierChampsObligatoiresRib({ ...adresse, Ville: '  ' })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    expect(() => verifierChampsObligatoiresRib({ ...adresse, CodePostal: '', AdresseSpecifique: '1' })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });

  it('Controle_Fiche_Local l. 28 à 30 : sans adresse spécifique, pays, ville et code postal ne sont pas exigés', () => {
    expect(() => verifierChampsObligatoiresRib({ ...FICHE_RIB_VALIDE, AdresseSpecifique: 0, IDPAYS: 0, Ville: '' })).not.toThrow();
  });
});

describe('Fiche RIB/IBAN — questions « Valider quand même ? » (Fiche_CCCAVET4.Controle_Fiche_Local)', () => {
  it('Controle_Fiche_Local : une fiche cohérente ne pose aucune question', () => {
    expect(questionsFicheRib(FICHE_RIB_VALIDE)).toEqual([]);
  });

  it('Controle_Fiche_Local l. 102 : clé R.I.B. différente de la clé calculée → « Clé R.I.B. erronée … »', () => {
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4RIBCLE: '16' })).toEqual([questionCleRib('16', '15')]);
    expect(questionCleRib('16', '15')).toBe('Clé R.I.B. erronée : RIB = 16 Calculée = 15 Valider quand même?');
  });

  it('Controle_Fiche_Local l. 102 : la clé R.I.B. n’est contrôlée que pour un IBAN français de BBAN à 23 caractères', () => {
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4RIBCLE: '16', T4IBANCodePays: 'fr' })[0]).toBe(questionCleRib('16', '15'));
    const etranger = questionsFicheRib({ ...FICHE_RIB_VALIDE, T4RIBCLE: '16', T4IBANCodePays: 'DE' });
    expect(etranger).not.toContain(questionCleRib('16', '15'));
  });

  it('Controle_Fiche_Local l. 118 : code pays ou clé d’IBAN de longueur ≠ 2, ou BBAN vide → « I.B.A.N. non saisi ou incomplet … »', () => {
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4IBANCle: '7' })).toEqual([QUESTION_IBAN_INCOMPLET]);
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4IBANCodePays: 'FRA' })).toEqual([QUESTION_IBAN_INCOMPLET]);
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4IBANBBAN: '', T4RIBCLE: '' })).toEqual([QUESTION_IBAN_INCOMPLET]);
  });

  it('Controle_Fiche_Local l. 131 : clé d’IBAN différente de Donne_Cle_BBAN → « La clé de l’IBAN semble incorrecte … »', () => {
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4IBANCle: '00' })).toEqual([QUESTION_CLE_IBAN]);
  });

  it('Controle_Fiche_Local l. 150 : BIC incomplet → « B.I.C. non saisi ou incomplet … » (branche de 1 ou 2 caractères comprise)', () => {
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4BICCodeBANQ: 'ESS' })).toEqual([QUESTION_BIC_INCOMPLET]);
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4BICLocalisation: '' })).toEqual([QUESTION_BIC_INCOMPLET]);
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4BICBranchCode: 'XX' })).toEqual([QUESTION_BIC_INCOMPLET]);
    expect(questionsFicheRib({ ...FICHE_RIB_VALIDE, T4BICBranchCode: 'XXX' })).toEqual([]);
  });

  it('Controle_Fiche_Local : les questions sont posées dans l’ordre d’origine (R.I.B., I.B.A.N., B.I.C.)', () => {
    const fiche = { ...FICHE_RIB_VALIDE, T4RIBCLE: '16', T4IBANCle: '00', T4BICCodeBANQ: '' };
    expect(questionsFicheRib(fiche)).toEqual([questionCleRib('16', '15'), QUESTION_CLE_IBAN, QUESTION_BIC_INCOMPLET]);
  });

  it('Controle_Fiche_Local : sans confirmation, la première question est renvoyée (409 confirmation_requise) ; confirmée, la fiche passe', () => {
    const fiche = { ...FICHE_RIB_VALIDE, T4IBANCle: '00', T4BICCodeBANQ: '' };
    expect(erreurDe(() => controlerFicheRib(fiche, false))).toMatchObject({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE, message: QUESTION_CLE_IBAN });
    expect(() => controlerFicheRib(fiche, true)).not.toThrow();
  });

  it('Controle_Fiche_Local : les champs obligatoires sont contrôlés avant les questions, même confirmées', () => {
    expect(() => controlerFicheRib({ ...FICHE_RIB_VALIDE, IDAPPORTEURS: 0, T4IBANCle: '00' }, true)).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });
});
