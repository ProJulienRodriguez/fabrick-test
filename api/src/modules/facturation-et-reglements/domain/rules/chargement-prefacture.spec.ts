import { MESSAGE_PREFACTURE_BLOQUEE, nomVerrouPrefacture, prefactureChargee, rejetsDeChargement } from './chargement-prefacture';

describe('Chargement d’une préfacture (Charge_Prefacture)', () => {
  it('[COM-R304] avec blocage : chargée si le verrou est obtenu et la préfacture trouvée ; refusée si un autre poste la bloque', () => {
    expect(prefactureChargee(true, true, true)).toBe(true);
    expect(prefactureChargee(true, false, true)).toBe(false);
    expect(prefactureChargee(true, true, false)).toBe(false);
  });

  it('[COM-R304] une préfacture bloquée donne le rejet « Préfacture N ° … » du passage en factures ; chargée, aucun rejet', () => {
    expect(rejetsDeChargement('PF7', false)).toEqual([`Préfacture N ° PF7\n${MESSAGE_PREFACTURE_BLOQUEE}`]);
    expect(rejetsDeChargement('PF7', true)).toEqual([]);
    expect(nomVerrouPrefacture(7)).toBe('PREFACTURES_ENTETES/7');
  });

  it('[COM-R305] sans blocage : seule la présence de la préfacture compte', () => {
    expect(prefactureChargee(false, false, true)).toBe(true);
    expect(prefactureChargee(false, true, false)).toBe(false);
  });
});
