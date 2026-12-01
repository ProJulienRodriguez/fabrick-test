import { PAYS_PROPOSE_EN_CREATION, valeursInitialesCreation } from './valeurs-initiales';

describe('RADAffiche_Local des fiches de tiers (valeurs proposées en création)', () => {
  it('Fiche_CLIENTS.RADAffiche_Local : le pays « FRA » est proposé en création', () => {
    expect(valeursInitialesCreation('clients')).toEqual({ PAYS: 'FRA' });
    expect(PAYS_PROPOSE_EN_CREATION).toBe('FRA');
  });

  it('Fiche_TRANSPORTEURS.RADAffiche_Local : le pays « FRA » est proposé en création', () => {
    expect(valeursInitialesCreation('transporteurs')).toEqual({ PAYS: 'FRA' });
  });

  it('Fiche_COURTIERS et Fiche_FOURNISSEURS : aucune valeur proposée (pas de RADAffiche_Local)', () => {
    expect(valeursInitialesCreation('courtiers')).toEqual({});
    expect(valeursInitialesCreation('fournisseurs')).toEqual({});
  });
});
