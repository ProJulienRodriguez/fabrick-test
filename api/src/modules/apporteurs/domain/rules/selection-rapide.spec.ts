import { BusinessError } from '../../../../core/errors/business-error';
import {
  apporteursAEmailInvalide,
  apporteursChoisis,
  apporteursDesLignes,
  appliquerEnsembles,
  chercherDansSelection,
  filtrerEmail,
  filtrerPeutEtreSupprime,
  libelleEnsemble,
  libelleTotal,
  MESSAGE_AUCUN_ENREGISTREMENT,
  verifierSelectionNonVide,
} from './selection-rapide';

const TOUS = [1, 2, 3, 4, 5];
/** Doublure d'EmailVérifieAdresse pour les tests : une adresse est valide si elle contient « @ ». */
const valide = (adresse: string): boolean => adresse.includes('@');

describe('Sélection rapide des apporteurs — règles pures (Fen_SR_Apporteurs)', () => {
  it('Calcule_Ensembles l. 625-629 : « Tous » prend tous les apporteurs, « Dans la sélection » ceux choisis', () => {
    expect(apporteursChoisis(TOUS, { dansLaSelection: false, identifiants: [] })).toEqual(TOUS);
    expect(apporteursChoisis(TOUS, { dansLaSelection: true, identifiants: [2, 4, 99] })).toEqual([2, 4]);
  });

  it('Calcule_Ensembles l. 872-881 : SELECTION_RETOUR rend les apporteurs des lignes choisies, ou de toutes ; interrupteur inactif : tous', () => {
    const lignes = [
      { id: 10, idApporteur: 1 },
      { id: 11, idApporteur: 1 },
      { id: 12, idApporteur: 3 },
    ];
    expect(apporteursDesLignes(TOUS, lignes, { actif: true, dansLaSelection: false, identifiants: [] })).toEqual([1, 3]);
    expect(apporteursDesLignes(TOUS, lignes, { actif: true, dansLaSelection: true, identifiants: [12] })).toEqual([3]);
    expect(apporteursDesLignes(TOUS, lignes, { actif: false, dansLaSelection: true, identifiants: [12] })).toEqual(TOUS);
  });

  it('Calcule_Ensembles l. 894-899 : Oui garde les apporteurs de l’ensemble (IN), Non les autres (NOT IN)', () => {
    expect(chercherDansSelection(TOUS, [1, 3], true)).toEqual([1, 3]);
    expect(chercherDansSelection(TOUS, [1, 3], false)).toEqual([2, 4, 5]);
  });

  it('Calcule_Ensembles l. 653-661 « Peut être supprimé » : Oui → hors des liaisons d’intégrité interdite, Non → référencés', () => {
    expect(filtrerPeutEtreSupprime(TOUS, [2, 5], true)).toEqual([1, 3, 4]);
    expect(filtrerPeutEtreSupprime(TOUS, [2, 5], false)).toEqual([2, 5]);
  });

  it('Verifications_Adresse_Email l. 1637 : une adresse renseignée non valide marque l’apporteur ; une adresse vide ou absente, non', () => {
    const fiches = [
      { id: 1, adresses: ['contact@exemple', null] },
      { id: 2, adresses: ['adresse-sans-arobase', ''] },
      { id: 3, adresses: [null, '  '] },
    ];
    expect(apporteursAEmailInvalide(fiches, valide)).toEqual([2]);
  });

  it('Calcule_Ensembles l. 669-686 « E-mail » : cas 1 adresse renseignée sans invalide, cas 2 adresse invalide, autre cas sans effet', () => {
    const fiches = [
      { id: 1, adresses: ['contact@exemple', null] },
      { id: 2, adresses: ['contact@exemple', 'adresse-sans-arobase'] },
      { id: 3, adresses: [null, ''] },
      { id: 4, adresses: [null, 'autre@exemple'] },
    ];
    expect(filtrerEmail([1, 2, 3, 4], fiches, 1, valide)).toEqual([1, 4]);
    expect(filtrerEmail([1, 2, 3, 4], fiches, 2, valide)).toEqual([2]);
    expect(filtrerEmail([1, 2, 3, 4], fiches, -1, valide)).toEqual([1, 2, 3, 4]);
  });

  it('Appliquer_Ensembles l. 456-463 : opérateur ET → intersection des ensembles', () => {
    expect(appliquerEnsembles([[1, 2, 3], [2, 3, 4], [3, 2]], 'ET', TOUS, false)).toEqual([2, 3]);
  });

  it('Appliquer_Ensembles l. 456-463 : opérateur OU → union des ensembles', () => {
    expect(appliquerEnsembles([[3, 1], [4]], 'OU', TOUS, false)).toEqual([1, 3, 4]);
  });

  it('Appliquer_Ensembles l. 471-472 : sans ensemble, tous les apporteurs d’identifiant > 0', () => {
    expect(appliquerEnsembles([], 'ET', [0, ...TOUS], false)).toEqual(TOUS);
  });

  it('Appliquer_Ensembles l. 476-478 : Int_Inv_Sel inverse la sélection', () => {
    expect(appliquerEnsembles([[1, 2]], 'ET', TOUS, true)).toEqual([3, 4, 5]);
    expect(appliquerEnsembles([], 'OU', [0, ...TOUS], true)).toEqual([0]);
  });

  it('Calcule_Ensembles l. 698 et Appliquer_Ensembles l. 508 : libellés des compteurs', () => {
    expect(libelleEnsemble(2, 5)).toBe('Apporteur(s) : 2/5');
    expect(libelleTotal(3, 5)).toBe('Apporteur(s) sélectionné(s) : 3/5');
  });

  it('Applique_Filtre_A_Liste l. 367-378 : « Valider » sans apporteur retenu est refusé avec le message d’origine', () => {
    expect(() => verifierSelectionNonVide([])).toThrow(new BusinessError('invalid', MESSAGE_AUCUN_ENREGISTREMENT));
    expect(() => verifierSelectionNonVide([1])).not.toThrow();
  });
});
