import { BusinessError } from '../../../../core/errors/business-error';
import {
  idTypeApportFrAgrimer,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  MESSAGE_TYPE_APPORT_NON_PARAMETRE,
  verifierChampsObligatoiresEtatFrAgrimer,
  verifierTypeApportFrAgrimerParametre,
} from './fiche-etat-fragrimer';

const FICHE_COMPLETE = {
  LIBELLE: 'Annexe essai',
  DateEtat: '2025-03-01',
  IDAPPORT_TYPE: 100,
  IDSITES_DISTILLERIES_Apport: 100,
  ModeCalcul: 1,
};

describe('États FranceAgriMer', () => {
  it('Table_ETAT_FRAGRIMER_ENTETE.Ouvre_Fiche : type d’apport non paramétré (≤ 0) ou introuvable → refus avec le message d’origine', () => {
    expect(() => verifierTypeApportFrAgrimerParametre(0, false)).toThrow(new BusinessError('invalid', MESSAGE_TYPE_APPORT_NON_PARAMETRE));
    expect(() => verifierTypeApportFrAgrimerParametre(5, false)).toThrow(MESSAGE_TYPE_APPORT_NON_PARAMETRE);
    expect(() => verifierTypeApportFrAgrimerParametre(5, true)).not.toThrow();
    expect(MESSAGE_TYPE_APPORT_NON_PARAMETRE).toBe(
      "Le type d'apport pour les états France Agrimer n'est pas paramétré\n(Dans Etats France Agrimer / paramètres / préférences)",
    );
    expect(idTypeApportFrAgrimer('')).toBe(0);
    expect(idTypeApportFrAgrimer(undefined)).toBe(0);
    expect(idTypeApportFrAgrimer('12')).toBe(12);
  });

  it('Controle_Fiche_Local : libellé, date de l’annexe, type d’apport, site apporteur et mode de calcul sont obligatoires', () => {
    expect(() => verifierChampsObligatoiresEtatFrAgrimer(FICHE_COMPLETE)).not.toThrow();
    for (const manquant of ['LIBELLE', 'DateEtat', 'IDAPPORT_TYPE', 'IDSITES_DISTILLERIES_Apport', 'ModeCalcul'] as const) {
      expect(() => verifierChampsObligatoiresEtatFrAgrimer({ ...FICHE_COMPLETE, [manquant]: undefined })).toThrow(
        new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES),
      );
    }
    expect(() => verifierChampsObligatoiresEtatFrAgrimer({ ...FICHE_COMPLETE, LIBELLE: '  ' })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    expect(() => verifierChampsObligatoiresEtatFrAgrimer({ ...FICHE_COMPLETE, ModeCalcul: 0 })).toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
  });
});
