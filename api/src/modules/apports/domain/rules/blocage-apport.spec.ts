import { messageApportBloque, refuserApportBloque, refuserVerrouillageApports } from './blocage-apport';

describe('Recherche d’un apport avec blocage (ZRechercheAvecBlocage)', () => {
  it('[COM-R12] apport bloqué par un autre poste : message d’origine avec le numéro et la date JJ/MM/AAAA', () => {
    expect(messageApportBloque({ NUM_APPORT: 'A0100', DATE: '2025-03-14' })).toBe("L'apport n° A0100 du 14/03/2025 est en cours de modification sur un autre poste");
    expect(() => refuserApportBloque({ NUM_APPORT: 'A0100', DATE: '2025-03-14' })).toThrow(expect.objectContaining({ category: 'conflict' }));
  });

  it('[COM-R44] [APP-R48] verrouillage des apports en échec : les trois lignes du OuiNon d’origine', () => {
    expect(() => refuserVerrouillageApports()).toThrow(
      expect.objectContaining({
        category: 'conflict',
        message: 'Le verrouillage des apports a échoué\nUn autre poste doit être en train de travailler sur les apports\nVoulez vous réessayer?',
      }),
    );
  });
});
