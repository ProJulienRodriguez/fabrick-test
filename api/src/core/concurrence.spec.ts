import { MESSAGE_VERSION_PERIMEE, verifierVersion } from './concurrence';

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
});
