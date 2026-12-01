import { BusinessError } from '../../../../core/errors/business-error';
import {
  appliquerEtatDesChamps,
  dateDernierArreteRetenue,
  etatDesChamps,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  MESSAGE_CONTREPARTIE_NON_MODIFIABLE,
  MESSAGE_VALIDE_NON_MODIFIABLE,
  soldeAControler,
  verifierChampsObligatoires,
  verifierDateApresDernierArrete,
  verifierMouvementModifiable,
  verifierSoldeSuffisant,
} from './saisie-mouvement';

const saisie = { CAMPAGNE: 2025, DATE_MVT: '2025-10-15', IDPARTS_TYPE: 100, IDPARTS_CODEMVT: 100, IDAPPORTEURS: 100, DEBIT: 5, CREDIT: 0 };

describe('Saisie d’un mouvement de parts (Fiche_PARTS_HISTORIQUE_MVT)', () => {
  it('Maj_champ : un code au sens « C » rend le crédit saisissable, un autre sens le débit', () => {
    expect(etatDesChamps({ sens: 'C', contrepartie: false })).toEqual({ credit: true, debit: false, contrepartie: false });
    expect(etatDesChamps({ sens: 'D', contrepartie: true })).toEqual({ credit: false, debit: true, contrepartie: true });
  });

  it('Maj_champ : sans code mouvement, débit, crédit et contrepartie sont grisés et remis à zéro', () => {
    const etat = etatDesChamps(undefined);
    expect(etat).toEqual({ credit: false, debit: false, contrepartie: false });
    expect(appliquerEtatDesChamps({ DEBIT: 3, CREDIT: 4, IDAPPORTEURS_CONTREPARTIE: 101 }, etat)).toEqual({
      DEBIT: 0,
      CREDIT: 0,
      IDAPPORTEURS_CONTREPARTIE: 0,
    });
  });

  it('Controle_Fiche_Local l. 22-39 : une saisie complète est acceptée', () => {
    expect(() => verifierChampsObligatoires(saisie, etatDesChamps({ sens: 'D', contrepartie: false }))).not.toThrow();
  });

  it('Controle_Fiche_Local l. 22 : une campagne absente est refusée avec le message d’origine', () => {
    expect(() => verifierChampsObligatoires({ ...saisie, CAMPAGNE: undefined }, etatDesChamps(undefined))).toThrow(
      new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES),
    );
  });

  it('Controle_Fiche_Local l. 32 : un débit à 0 est refusé quand le débit est saisissable', () => {
    expect(() => verifierChampsObligatoires({ ...saisie, DEBIT: 0 }, etatDesChamps({ sens: 'D', contrepartie: false }))).toThrow(
      MESSAGE_CHAMPS_OBLIGATOIRES,
    );
  });

  it('Controle_Fiche_Local l. 39 : la contrepartie est obligatoire quand le code mouvement en prévoit une', () => {
    expect(() => verifierChampsObligatoires(saisie, etatDesChamps({ sens: 'D', contrepartie: true }))).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    expect(() =>
      verifierChampsObligatoires({ ...saisie, IDAPPORTEURS_CONTREPARTIE: 101 }, etatDesChamps({ sens: 'D', contrepartie: true })),
    ).not.toThrow();
  });

  it('Controle_Fiche_Local l. 881-890 : sans paramètre, le dernier arrêté est la date du dernier mouvement principal validé', () => {
    const mouvements = [
      { NUM_ORDRE: '00011', MOUVEMENT_VALIDE: true, DATE_MVT: '2025-06-30' },
      { NUM_ORDRE: '00021', MOUVEMENT_VALIDE: true, DATE_MVT: '2025-09-30' },
      { NUM_ORDRE: '00022', MOUVEMENT_VALIDE: true, DATE_MVT: '2025-12-31' },
      { NUM_ORDRE: '00031', MOUVEMENT_VALIDE: false, DATE_MVT: '2025-11-30' },
    ];
    expect(dateDernierArreteRetenue('', mouvements)).toBe('2025-09-30');
    expect(dateDernierArreteRetenue('20250331', mouvements)).toBe('20250331');
  });

  it('Controle_Fiche_Local l. 57 : une date égale au dernier arrêté est refusée (borne incluse)', () => {
    expect(() => verifierDateApresDernierArrete('2025-09-30', '20250930')).toThrow(
      new BusinessError('invalid', 'Date du mouvement antérieure au dernier arrété des parts (30/09/2025)'),
    );
  });

  it('Controle_Fiche_Local l. 57 : une date postérieure au dernier arrêté, ou sans arrêté, est acceptée', () => {
    expect(() => verifierDateApresDernierArrete('2025-10-01', '20250930')).not.toThrow();
    expect(() => verifierDateApresDernierArrete('2025-10-01', '')).not.toThrow();
  });

  it('Controle_Fiche_Local l. 71 : au crédit, le solde contrôlé est celui de l’apporteur', () => {
    const etat = etatDesChamps({ sens: 'C', contrepartie: true });
    expect(soldeAControler({ IDAPPORTEURS: 100, IDAPPORTEURS_CONTREPARTIE: 101, CREDIT: 7 }, etat)).toEqual({ idApporteur: 100, quantite: 7 });
  });

  it('Controle_Fiche_Local l. 78 : au débit, le solde contrôlé est celui de la contrepartie ; sans contrepartie, aucun contrôle', () => {
    expect(soldeAControler({ IDAPPORTEURS: 100, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 3 }, etatDesChamps({ sens: 'D', contrepartie: true }))).toEqual({
      idApporteur: 101,
      quantite: 3,
    });
    expect(soldeAControler({ IDAPPORTEURS: 100, DEBIT: 3 }, etatDesChamps({ sens: 'D', contrepartie: false }))).toBeUndefined();
  });

  it('Controle_Fiche_Local l. 71 : un solde inférieur à la quantité est refusé avec le message d’origine, un solde égal passe', () => {
    expect(() => verifierSoldeSuffisant('ESS-100', 4, 5)).toThrow(new BusinessError('invalid', 'ESS-100 ne possède que 4 part(s)'));
    expect(() => verifierSoldeSuffisant('ESS-100', 5, 5)).not.toThrow();
  });

  it('RADAffiche : un mouvement de contrepartie, puis un mouvement validé, n’est pas modifiable', () => {
    expect(() => verifierMouvementModifiable({ NUM_ORDRE: '00012', MOUVEMENT_VALIDE: true }, true)).toThrow(MESSAGE_CONTREPARTIE_NON_MODIFIABLE);
    expect(() => verifierMouvementModifiable({ NUM_ORDRE: '00011', MOUVEMENT_VALIDE: true }, true)).toThrow(MESSAGE_VALIDE_NON_MODIFIABLE);
    expect(() => verifierMouvementModifiable({ NUM_ORDRE: '00011', MOUVEMENT_VALIDE: false }, true)).not.toThrow();
    expect(() => verifierMouvementModifiable({ NUM_ORDRE: '00012', MOUVEMENT_VALIDE: true }, false)).not.toThrow();
  });
});
