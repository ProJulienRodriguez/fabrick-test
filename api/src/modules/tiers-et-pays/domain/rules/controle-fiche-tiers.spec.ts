import { BusinessError } from '../../../../core/errors/business-error';
import { champsManquants, MESSAGE_CHAMPS_OBLIGATOIRES, texteManquant, verifierChampsObligatoires } from './controle-fiche-tiers';

describe('Controle_Fiche_Local des fiches de tiers (champs obligatoires)', () => {
  it('Controle_Champ_Obligatoire_Unitaire : un texte vide, blanc ou absent manque ; un texte renseigné non', () => {
    expect(texteManquant(undefined)).toBe(true);
    expect(texteManquant(null)).toBe(true);
    expect(texteManquant('')).toBe(true);
    expect(texteManquant('   ')).toBe(true);
    expect(texteManquant(' C100 ')).toBe(false);
    expect(texteManquant(0)).toBe(false);
  });

  it('Fiche_CLIENTS.Controle_Fiche_Local : code et raison sociale obligatoires, dans l’ordre d’origine', () => {
    expect(champsManquants('clients', {})).toEqual(['CODE', 'RAISON_SOCIALE']);
    expect(champsManquants('clients', { CODE: 'C100' })).toEqual(['RAISON_SOCIALE']);
    expect(champsManquants('clients', { CODE: 'C100', RAISON_SOCIALE: 'Négoce fictif' })).toEqual([]);
  });

  it('Fiche_COURTIERS.Controle_Fiche_Local : code et raison sociale obligatoires', () => {
    expect(champsManquants('courtiers', { RAISON_SOCIALE: 'Courtage fictif' })).toEqual(['CODE']);
  });

  it('Fiche_FOURNISSEURS.Controle_Fiche_Local : code fournisseur (CODE_FOURNISSEUR) et raison sociale obligatoires', () => {
    expect(champsManquants('fournisseurs', { CODE: 'F100', RAISON_SOCIALE: 'Fourniture fictive' })).toEqual(['CODE_FOURNISSEUR']);
    expect(champsManquants('fournisseurs', { CODE_FOURNISSEUR: 'F100', RAISON_SOCIALE: 'Fourniture fictive' })).toEqual([]);
  });

  it('Fiche_TRANSPORTEURS.Controle_Fiche_Local : code et raison sociale obligatoires', () => {
    expect(champsManquants('transporteurs', { CODE: 'T100', RAISON_SOCIALE: ' ' })).toEqual(['RAISON_SOCIALE']);
  });

  it('Controle_Champ_Obligatoire : une fiche incomplète lève l’erreur de saisie au message d’origine', () => {
    let erreur: unknown;
    try {
      verifierChampsObligatoires('clients', { CODE: 'C100' });
    } catch (e) {
      erreur = e;
    }
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur).toMatchObject({ category: 'invalid', message: MESSAGE_CHAMPS_OBLIGATOIRES });
    expect(MESSAGE_CHAMPS_OBLIGATOIRES).toBe('Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.');
  });

  it('Controle_Champ_Obligatoire : une fiche complète passe', () => {
    expect(() => verifierChampsObligatoires('courtiers', { CODE: 'K100', RAISON_SOCIALE: 'Courtage fictif' })).not.toThrow();
  });
});
