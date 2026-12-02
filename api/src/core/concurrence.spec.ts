import { BusinessError } from './errors/business-error';
import { MESSAGE_VERSION_PERIMEE, verifierVersion, versionDeLigne } from './concurrence';

describe('verifierVersion', () => {
  it('accepte la version lue', () => {
    expect(() => verifierVersion(3, 3)).not.toThrow();
    expect(() => verifierVersion('2026-01-01T12:00:00', '2026-01-01T12:00:00')).not.toThrow();
  });

  it('refuse en conflit une version périmée', () => {
    expect(() => verifierVersion(3, 4)).toThrow(MESSAGE_VERSION_PERIMEE);
    expect(() => verifierVersion('1', null)).toThrow(MESSAGE_VERSION_PERIMEE);
  });

  it('ne contrôle rien sans version transmise', () => {
    expect(() => verifierVersion(undefined, 4)).not.toThrow();
  });

  it('refuse avec le message du module quand il est fourni, en conflit (409)', () => {
    const message = 'Message du module';
    let refus: unknown;
    try {
      verifierVersion('a', 'b', message);
    } catch (erreur) {
      refus = erreur;
    }
    expect(refus).toBeInstanceOf(BusinessError);
    expect(refus).toMatchObject({ category: 'conflict', message });
  });
});

describe('versionDeLigne', () => {
  it("ne dépend pas de l'ordre des colonnes", () => {
    expect(versionDeLigne({ ID: 1, LIBELLE: 'A', DATE: new Date(0) })).toBe(versionDeLigne({ DATE: new Date(0), LIBELLE: 'A', ID: 1 }));
  });

  it('change dès qu’une valeur change, et ignore une propriété absente', () => {
    const lue = versionDeLigne({ ID: 1, LIBELLE: 'A', NOTE: null });
    expect(versionDeLigne({ ID: 1, LIBELLE: 'B', NOTE: null })).not.toBe(lue);
    expect(versionDeLigne({ ID: 1, LIBELLE: 'A', NOTE: null, AUTRE: undefined })).toBe(lue);
    expect(versionDeLigne({ ID: BigInt(1), LIBELLE: 'A', NOTE: null })).not.toBe(lue);
  });

  it('se compare par verifierVersion : une écriture sur une ligne modifiée est refusée', () => {
    const lue = versionDeLigne({ ID: 1, LIBELLE: 'A' });
    expect(() => verifierVersion(lue, versionDeLigne({ ID: 1, LIBELLE: 'A' }))).not.toThrow();
    expect(() => verifierVersion(lue, versionDeLigne({ ID: 1, LIBELLE: 'B' }))).toThrow(MESSAGE_VERSION_PERIMEE);
  });
});
