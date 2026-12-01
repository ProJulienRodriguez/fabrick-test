import { BusinessError } from '../../../../core/errors/business-error';
import type { DefinitionParametre } from '../../../../core/socle/ports-du-socle';
import {
  dateValide,
  estNumerique,
  verifierBooleen,
  verifierBorneMaxDate,
  verifierBorneMaxNumerique,
  verifierBorneMinDate,
  verifierBorneMinNumerique,
  verifierClefEcriture,
  verifierDate,
  verifierEcritureParametre,
  verifierFamilleEcriture,
  verifierLongueurValeur,
  verifierNombreDecimales,
  verifierNumerique,
  verifierParametreDefiniEcriture,
} from './parametre-ecriture';

const cinquante = 'F'.repeat(50);
const deuxCentCinquanteCinq = 'V'.repeat(255);
const refus = (message: string): BusinessError => new BusinessError('invalid', message);

function definition(typeDeValeur: string, autres: Partial<DefinitionParametre> = {}): DefinitionParametre {
  return { titre: 'Mon titre', typeDeValeur, nombreDecimale: 0, borneMin: '', borneMax: '', ...autres };
}

describe('Écriture d’un paramètre : famille, clé, valeur', () => {
  it('[COM-R127] refuse une famille vide ou de 51 caractères, accepte 50 caractères (borne incluse)', () => {
    expect(() => verifierFamilleEcriture('', 'CLE')).toThrow(
      refus('Famille :  Clé : CLE La famille doit être compris entre 0 et 50 caractéres'),
    );
    expect(() => verifierFamilleEcriture(`${cinquante}X`, 'CLE')).toThrow(
      refus(`Famille : ${cinquante}X Clé : CLE La famille doit être compris entre 0 et 50 caractéres`),
    );
    expect(() => verifierFamilleEcriture(cinquante, 'CLE')).not.toThrow();
    expect(() => verifierFamilleEcriture('F', 'CLE')).not.toThrow();
  });

  it('[COM-R128] refuse une clé vide ou de 51 caractères, accepte 50 caractères (borne incluse)', () => {
    expect(() => verifierClefEcriture('FAM', '')).toThrow(refus('Famille : FAM Clé :  La clé doit être compris entre 0 et 50 caractéres'));
    expect(() => verifierClefEcriture('FAM', `${cinquante}X`)).toThrow(
      refus(`Famille : FAM Clé : ${cinquante}X La clé doit être compris entre 0 et 50 caractéres`),
    );
    expect(() => verifierClefEcriture('FAM', cinquante)).not.toThrow();
  });

  it('[COM-R129] refuse une valeur de 256 caractères, accepte 255 caractères (borne incluse) et une valeur vide', () => {
    expect(() => verifierLongueurValeur('FAM', 'CLE', `${deuxCentCinquanteCinq}X`)).toThrow(
      refus(`Famille : FAM Clé : CLE Valeur : ${deuxCentCinquanteCinq}X La valeur doit être comprise entre 0 et 255 caractéres`),
    );
    expect(() => verifierLongueurValeur('FAM', 'CLE', deuxCentCinquanteCinq)).not.toThrow();
    expect(() => verifierLongueurValeur('FAM', 'CLE', '')).not.toThrow();
  });

  it('[COM-R130] refuse un paramètre absent de SYS_PARAMS_DEFINITIONS, rend la définition sinon', () => {
    expect(() => verifierParametreDefiniEcriture('FAM', 'CLE', undefined)).toThrow(
      refus("Le paramètre FAM CLE n'est pas défini comme un paramètre valide"),
    );
    const lue = definition('A');
    expect(verifierParametreDefiniEcriture('FAM', 'CLE', lue)).toBe(lue);
  });
});

describe('Écriture d’un paramètre : type de valeur', () => {
  it('[COM-R131] type « B » : refuse une valeur autre que « 0 » ou « 1 », accepte « 0 » et « 1 »', () => {
    expect(() => verifierBooleen(definition('B'), '2')).toThrow(refus('Le paramètre Mon titre doit être un booléen (0,1)'));
    expect(() => verifierBooleen(definition('B'), '')).toThrow(refus('Le paramètre Mon titre doit être un booléen (0,1)'));
    expect(() => verifierBooleen(definition('B'), '0')).not.toThrow();
    expect(() => verifierBooleen(definition('B'), '1')).not.toThrow();
    expect(() => verifierBooleen(definition('N'), '2')).not.toThrow();
  });

  it('[COM-R132] type « N » : refuse une valeur non numérique, accepte un nombre', () => {
    expect(() => verifierNumerique(definition('N'), 'abc')).toThrow(refus('Le paramètre Mon titre doit être numérique'));
    expect(() => verifierNumerique(definition('N'), '')).toThrow(refus('Le paramètre Mon titre doit être numérique'));
    expect(() => verifierNumerique(definition('N'), '12.5')).not.toThrow();
    expect(() => verifierNumerique(definition('N'), '-3')).not.toThrow();
    expect(() => verifierNumerique(definition('B'), 'abc')).not.toThrow();
    expect(estNumerique(' 12')).toBe(false);
  });

  it('[COM-R133] type « N » : refuse plus de décimales que Nombre_Decimale, accepte autant (borne incluse)', () => {
    const deux = definition('N', { nombreDecimale: 2 });
    expect(() => verifierNombreDecimales(deux, 3)).toThrow(refus('Le paramètre Mon titre a comme nombre de décimale(s) : 2'));
    expect(() => verifierNombreDecimales(deux, 2)).not.toThrow();
    expect(() => verifierNombreDecimales(definition('D', { nombreDecimale: 0 }), 3)).not.toThrow();
  });

  it('[COM-R134] type « N » : refuse sous la borne minimum, accepte la borne (incluse) ; sans borne, pas de contrôle', () => {
    const min = definition('N', { borneMin: '10' });
    expect(() => verifierBorneMinNumerique(min, '9.5')).toThrow(refus('Le paramètre Mon titre a comme borne minimum : 10'));
    expect(() => verifierBorneMinNumerique(min, '10')).not.toThrow();
    expect(() => verifierBorneMinNumerique(definition('N'), '-1000')).not.toThrow();
  });

  it('[COM-R135] type « N » : refuse au-dessus de la borne maximum, accepte la borne (incluse) ; sans borne, pas de contrôle', () => {
    const max = definition('N', { borneMax: '10' });
    expect(() => verifierBorneMaxNumerique(max, '10.5')).toThrow(refus('Le paramètre Mon titre a comme borne maximum : 10'));
    expect(() => verifierBorneMaxNumerique(max, '10')).not.toThrow();
    expect(() => verifierBorneMaxNumerique(definition('N'), '1000')).not.toThrow();
  });

  it('[COM-R136] type « D » : refuse une date invalide non vide, accepte une date valide et la valeur vide', () => {
    expect(() => verifierDate(definition('D'), '20250230')).toThrow(refus('Le paramètre Mon titre doit être une date'));
    expect(() => verifierDate(definition('D'), 'demain')).toThrow(refus('Le paramètre Mon titre doit être une date'));
    expect(() => verifierDate(definition('D'), '20240229')).not.toThrow();
    expect(() => verifierDate(definition('D'), '')).not.toThrow();
    expect(dateValide('20230229')).toBe(false);
  });

  it('[COM-R137] type « D » : refuse sous la borne minimum, accepte la borne (incluse) ; sans borne, pas de contrôle', () => {
    const min = definition('D', { borneMin: '20250101' });
    expect(() => verifierBorneMinDate(min, { valeur: 20241231, borne: 20250101, borneAffichee: '01/01/2025' })).toThrow(
      refus('Le paramètre Mon titre a comme borne minimum : 01/01/2025'),
    );
    expect(() => verifierBorneMinDate(min, { valeur: 20250101, borne: 20250101, borneAffichee: '01/01/2025' })).not.toThrow();
    expect(() => verifierBorneMinDate(definition('D'), { valeur: 0, borne: 1, borneAffichee: '' })).not.toThrow();
  });

  it('[COM-R138] type « D » : refuse au-dessus de la borne maximum, accepte la borne (incluse) ; sans borne, pas de contrôle', () => {
    const max = definition('D', { borneMax: '20251231' });
    expect(() => verifierBorneMaxDate(max, { valeur: 20260101, borne: 20251231, borneAffichee: '31/12/2025' })).toThrow(
      refus('Le paramètre Mon titre a comme borne maximum : 31/12/2025'),
    );
    expect(() => verifierBorneMaxDate(max, { valeur: 20251231, borne: 20251231, borneAffichee: '31/12/2025' })).not.toThrow();
    expect(() => verifierBorneMaxDate(definition('D'), { valeur: 2, borne: 1, borneAffichee: '' })).not.toThrow();
  });
});

describe('Écriture d’un paramètre : ordre des contrôles', () => {
  it('[COM-R127] [COM-R128] [COM-R129] [COM-R130] seul le premier contrôle en échec est signalé, dans l’ordre d’origine', () => {
    expect(() => verifierEcritureParametre({ famille: '', clef: '', valeur: `${deuxCentCinquanteCinq}X` }, undefined)).toThrow(
      'La famille doit être compris entre 0 et 50 caractéres',
    );
    expect(() => verifierEcritureParametre({ famille: 'FAM', clef: '', valeur: `${deuxCentCinquanteCinq}X` }, undefined)).toThrow(
      'La clé doit être compris entre 0 et 50 caractéres',
    );
    expect(() => verifierEcritureParametre({ famille: 'FAM', clef: 'CLE', valeur: `${deuxCentCinquanteCinq}X` }, undefined)).toThrow(
      'La valeur doit être comprise entre 0 et 255 caractéres',
    );
    expect(() => verifierEcritureParametre({ famille: 'FAM', clef: 'CLE', valeur: '1' }, undefined)).toThrow("n'est pas défini");
  });

  it('[COM-R132] [COM-R134] [COM-R135] [COM-R136] contrôles du type de valeur appliqués après la définition', () => {
    const numerique = definition('N', { borneMin: '1', borneMax: '5' });
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: 'x' }, numerique)).toThrow('doit être numérique');
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: '0' }, numerique)).toThrow('borne minimum : 1');
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: '6' }, numerique)).toThrow('borne maximum : 5');
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: '3' }, numerique)).not.toThrow();
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: '2025' }, definition('D'))).toThrow('doit être une date');
    expect(() => verifierEcritureParametre({ famille: 'F', clef: 'C', valeur: '1' }, definition('B'))).not.toThrow();
  });
});
