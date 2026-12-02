import { exigerConfirmationZone, MESSAGE_ZONE_OBLIGATOIRE, QUESTION_ZONE_VITICOLE, verifierZoneSelectionnee } from './zone-viticole';

describe('Mise à jour de la zone viticole des apports', () => {
  it('zone viticole non sélectionnée (< 1) : « Il faut sélectionner une zone viticole »', () => {
    expect(() => verifierZoneSelectionnee(0)).toThrow(expect.objectContaining({ category: 'invalid', message: MESSAGE_ZONE_OBLIGATOIRE }));
    expect(() => verifierZoneSelectionnee(1)).not.toThrow();
  });

  it('[APP-R7] la modification exige la confirmation d’origine', () => {
    expect(() => exigerConfirmationZone(false)).toThrow(expect.objectContaining({ code: 'confirmation_requise', message: QUESTION_ZONE_VITICOLE }));
    expect(() => exigerConfirmationZone(true)).not.toThrow();
  });
});
