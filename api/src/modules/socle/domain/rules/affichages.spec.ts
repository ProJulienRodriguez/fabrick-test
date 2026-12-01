import { BusinessError } from '../../../../core/errors/business-error';
import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import {
  MESSAGE_AUCUN_CHAMP_AFFICHE,
  MESSAGE_FILTRE_INVALIDE,
  MESSAGE_OPTION_REGROUPEMENT,
  affichagesDeLaMemeListe,
  composerCouleurs,
  composerFiltre,
  verifierCouleursSaisies,
  verifierFiltreValide,
  exigerConfirmationAffectationParDefaut,
  exigerConfirmationSuppressionParDefaut,
  verifierAffichageNonParDefautPourAutrui,
  verifierAffichageNonSousGrille,
  verifierChampsAffiches,
  verifierOptionRegroupement,
} from './affichages';

function erreurDe(action: () => unknown): BusinessError {
  try {
    action();
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('Suppression d’un affichage', () => {
  it('[COM-R327] refuse la suppression d’un affichage défini par défaut pour un autre utilisateur', () => {
    expect(() =>
      verifierAffichageNonParDefautPourAutrui('Par ville', [{ IDParametres_Affichages: 101, Utilisateurs: 'utilisateur.b' }], 'utilisateur.a'),
    ).toThrow(new BusinessError('invalid', "L'affichage : Par ville est définit par défaut pour l'utilisateur : utilisateur.b\nOpération annulée"));
  });

  it('[COM-R327] accepte la suppression si l’affichage n’est par défaut que pour l’utilisateur lui-même', () => {
    expect(() =>
      verifierAffichageNonParDefautPourAutrui('Par ville', [{ IDParametres_Affichages: 101, Utilisateurs: 'utilisateur.a' }], 'utilisateur.a'),
    ).not.toThrow();
  });

  it('[COM-R328] refuse la suppression d’un affichage utilisé comme sous grille', () => {
    expect(() =>
      verifierAffichageNonSousGrille('Détail', '102', [{ Code_Parametres_Affichages: 'Avec détail', Regroupement: '102' }]),
    ).toThrow(new BusinessError('invalid', "L'affichage : Détail est définit comme sous grille dans l'affichage : Avec détail\nOpération annulée"));
    expect(() => verifierAffichageNonSousGrille('Détail', '102', [{ Regroupement: '1020' }])).not.toThrow();
  });
});

describe('Affichage par défaut', () => {
  it('[COM-R316] exige la confirmation de l’affectation par défaut avec la question d’origine', () => {
    const erreur = erreurDe(() => exigerConfirmationAffectationParDefaut('Standard', false));
    expect(erreur.code).toBe(CODE_CONFIRMATION_REQUISE);
    expect(erreur.message).toBe("Confirmez vous l'affectation de l'affichage Standard comme affichage par défaut ?");
    expect(() => exigerConfirmationAffectationParDefaut('Standard', true)).not.toThrow();
  });

  it('[COM-R319] exige la confirmation du retrait de l’affichage par défaut avec la question d’origine', () => {
    const erreur = erreurDe(() => exigerConfirmationSuppressionParDefaut('Standard', false));
    expect(erreur.message).toBe("Confirmez vous la suppression de l'affichage Standard comme affichage par défaut ?");
    expect(() => exigerConfirmationSuppressionParDefaut('Standard', true)).not.toThrow();
  });

  it('[COM-R316] retire seulement les affichages de la même liste, communs ou propres à l’utilisateur', () => {
    const affichages = [
      { IDParametres_Affichages: 1, TableHF_Lie: 'APPORTEURS', Utilisateurs: 'TOUS' },
      { IDParametres_Affichages: 2, TableHF_Lie: 'APPORTEURS', Utilisateurs: 'utilisateur.a' },
      { IDParametres_Affichages: 3, TableHF_Lie: 'APPORTEURS', Utilisateurs: 'utilisateur.b' },
      { IDParametres_Affichages: 4, TableHF_Lie: 'APPORTS', Utilisateurs: 'Tous' },
    ];
    expect(affichagesDeLaMemeListe(affichages, 'APPORTEURS', 'utilisateur.a').map((a) => a.IDParametres_Affichages)).toEqual([1, 2]);
  });
});

describe('Enregistrement d’un affichage', () => {
  it('[COM-R323] refuse un affichage sans aucun champ affiché avec le message d’origine', () => {
    expect(() => verifierChampsAffiches('RAISON_SOCIALE[0]0|VILLE[0]0')).toThrow(new BusinessError('invalid', MESSAGE_AUCUN_CHAMP_AFFICHE));
    expect(() => verifierChampsAffiches('')).toThrow(MESSAGE_AUCUN_CHAMP_AFFICHE);
    expect(() => verifierChampsAffiches('RAISON_SOCIALE[1]200|VILLE[0]0')).not.toThrow();
  });

  it('[COM-R324] refuse l’enregistrement des couleurs d’une grille vide avec le message d’origine', () => {
    expect(() => verifierCouleursSaisies([])).toThrow(new BusinessError('invalid', 'Aucuns champs sélectionnés.\nOpération annulée.'));
  });

  it('[COM-R324] accepte une grille de couleurs non vide, même si aucune ligne n’est complète', () => {
    expect(() => verifierCouleursSaisies([{ Champs: '', Criteres: 1, Valeurs: '', Textes: 0, Lignes: 0 }])).not.toThrow();
  });

  it('[COM-R324] compose les couleurs avec les seules lignes complètes, couleur 0 transparente (-1)', () => {
    expect(
      composerCouleurs([
        { Champs: 'VILLE', Criteres: 2, Valeurs: 'Lyon', Textes: 255, Lignes: 0 },
        { Champs: 'VILLE', Criteres: 1, Valeurs: 'Paris', Textes: 1, Lignes: 1 },
        { Champs: 'NOM', Criteres: 3, Valeurs: 'A', Textes: 0, Lignes: 12 },
      ]),
    ).toBe('VILLE[2][Lyon][255]-1|NOM[3][A][-1]12');
  });

  it('[COM-R325] refuse un filtre non vide jugé invalide avec le message d’origine', () => {
    expect(() => verifierFiltreValide('0[VILLE][2]Lyon', false)).toThrow(new BusinessError('invalid', MESSAGE_FILTRE_INVALIDE));
    expect(MESSAGE_FILTRE_INVALIDE).toBe('Le filtre généré est invalide.\nOpération annulée');
  });

  it('[COM-R325] accepte un filtre valide, et un filtre vide sans le tester', () => {
    expect(() => verifierFiltreValide('0[VILLE][2]Lyon', true)).not.toThrow();
    expect(() => verifierFiltreValide('', false)).not.toThrow();
  });

  it('[COM-R325] compose le filtre sans les critères <AUCUN>, la première condition valant 0', () => {
    expect(
      composerFiltre([
        { Champs: 'NOM', Conditions: 2, Criteres: 1, Valeurs: 'X' },
        { Champs: 'VILLE', Conditions: 2, Criteres: 2, Valeurs: 'Lyon' },
        { Champs: 'NOM', Conditions: 1, Criteres: 3, Valeurs: 'A' },
      ]),
    ).toBe('0[VILLE][2]Lyon|1[NOM][3]A');
  });

  it('[COM-R326] refuse un regroupement par champ sans option de regroupement', () => {
    expect(() => verifierOptionRegroupement('VILLE[0]RAISON_SOCIALE')).toThrow(new BusinessError('invalid', MESSAGE_OPTION_REGROUPEMENT));
    expect(() => verifierOptionRegroupement('VILLE[]RAISON_SOCIALE')).toThrow(MESSAGE_OPTION_REGROUPEMENT);
  });

  it('[COM-R326] accepte un regroupement avec option, une sous grille ou aucun regroupement', () => {
    expect(() => verifierOptionRegroupement('VILLE[1]RAISON_SOCIALE|VILLE')).not.toThrow();
    expect(() => verifierOptionRegroupement('102')).not.toThrow();
    expect(() => verifierOptionRegroupement('')).not.toThrow();
  });
});
