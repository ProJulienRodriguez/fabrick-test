import { BusinessError } from '../../../../core/errors/business-error';
import {
  contactDepuisLigne,
  controlerImportContacts,
  dateDuJour,
  exigerAucunFeuRouge,
  exigerFichierSelectionne,
  importPossible,
  lignesDepuisFeuille,
  type LigneContactImport,
  type ReferentielsContacts,
} from './controle-import-contacts';

const referentiels: ReferentielsContacts = {
  apporteurExiste: (code) => code === 'ESS-100',
  fonctionExiste: (code) => code === 'COMPT',
};

function ligne(valeurs: Partial<LigneContactImport> = {}): LigneContactImport {
  return {
    code: 'ESS-100', nom: 'Fictif', prenom: 'Contact', tel1: '01 •• •• •• ••', tel2: '', telPortable: '', email: '',
    fonction: '', adresse1: 'Adresse masquée', adresse2: '', codePostal: '99999', ville: "Commune d'essai",
    observation: '', matricule: 'MAT-1', invitationAG: '0', ...valeurs,
  };
}

describe('Importation des contacts — lecture du fichier (MAJ_fichier_Import)', () => {
  it('ignore la ligne d’en-tête, met code et fonction en majuscules et remplace une Invitation AG vide par 0', () => {
    const feuille = [
      ['Code', 'Nom'],
      ['ess-100', 'Fictif', 'Contact', '', '', '', '', 'compt', '', '', '99999', 'Commune', '', 'MAT', ''],
    ];
    const [premiere, ...autres] = lignesDepuisFeuille(feuille);
    expect(autres).toHaveLength(0);
    expect(premiere.code).toBe('ESS-100');
    expect(premiere.fonction).toBe('COMPT');
    expect(premiere.invitationAG).toBe('0');
    expect(premiere.matricule).toBe('MAT');
  });

  it('refuse la lecture sans fichier : « Veuillez sélectionner un fichier d\'importation »', () => {
    expect(() => exigerFichierSelectionne(undefined)).toThrow("Veuillez sélectionner un fichier d'importation");
    expect(() => exigerFichierSelectionne(Buffer.alloc(0))).toThrow(BusinessError);
  });
});

describe('Importation des contacts — feux (controles_champs)', () => {
  it('sans fichier choisi : feu rouge « Veuillez sélectionner un fichier d\'importation », lignes non contrôlées', () => {
    const feux = controlerImportContacts('', [ligne({ code: '' })], referentiels);
    expect(feux).toEqual([{ cle: 'Fichier_import', niveau: 2, message: "Veuillez sélectionner un fichier d'importation", deblocable: false }]);
  });

  it('une ligne valide n’allume aucun feu', () => {
    expect(controlerImportContacts('contacts.xlsx', [ligne({ fonction: 'COMPT', invitationAG: '1' })], referentiels)).toEqual([]);
  });

  it('code apporteur vide : feu rouge « Code apporteur vide »', () => {
    const feux = controlerImportContacts('contacts.xlsx', [ligne({ code: '' })], referentiels);
    expect(feux).toEqual([{ cle: 'Code apporteur vide', niveau: 2, message: 'Code apporteur vide', deblocable: false }]);
  });

  it('code apporteur inconnu : feu orange déblocable « Code apporteur inexistant <code> », qui laisse valider', () => {
    const feux = controlerImportContacts('contacts.xlsx', [ligne({ code: 'INCONNU' })], referentiels);
    expect(feux).toEqual([{ cle: 'Code_INCONNU', niveau: 1, message: 'Code apporteur inexistant INCONNU', deblocable: true }]);
    expect(importPossible(feux)).toBe(true);
  });

  it('fonction renseignée inconnue : feu rouge « Code fonction du contact inconnu <code> »', () => {
    const feux = controlerImportContacts('contacts.xlsx', [ligne({ fonction: 'XXX' })], referentiels);
    expect(feux.map((f) => [f.niveau, f.message])).toEqual([[2, 'Code fonction du contact inconnu XXX']]);
  });

  it.each(['2', '', 'oui'])('Invitation AG « %s » hors de (0, 1) : feu rouge « Invitation AG doit être égal à 0 ou 1 … »', (valeur) => {
    const feux = controlerImportContacts('contacts.xlsx', [ligne({ invitationAG: valeur })], referentiels);
    expect(feux.map((f) => [f.niveau, f.message])).toEqual([[2, `Invitation AG doit être égal à 0 ou 1 ${valeur}`]]);
  });

  it('« Valider » est refusé au premier feu rouge, avec son message', () => {
    const feux = controlerImportContacts('contacts.xlsx', [ligne({ code: 'INCONNU' }), ligne({ fonction: 'XXX' })], referentiels);
    expect(importPossible(feux)).toBe(false);
    expect(() => exigerAucunFeuRouge(feux)).toThrow('Code fonction du contact inconnu XXX');
  });
});

describe('Importation des contacts — contact créé (Enregistre_CONTACT)', () => {
  it('reprend les colonnes de la ligne, la fonction trouvée, la ville retenue et la date du jour', () => {
    const contact = contactDepuisLigne(ligne({ invitationAG: '1', observation: 'Obs' }), 100, 'COMMUNE RETENUE', '2025-10-06');
    expect(contact).toMatchObject({
      NOM: 'Fictif', PRENOM: 'Contact', IDCONTACT_FONCTION: 100, VILLE: 'COMMUNE RETENUE', CODEPOSTAL: '99999',
      INVITATIONAG: true, NUM_MANDAT: 'MAT-1', OBSERVATIONS: 'Obs', DATEHEURE_MODIFICATION: '2025-10-06',
    });
  });

  it('sans fonction trouvée, IDCONTACT_FONCTION n’est pas renseigné', () => {
    expect(contactDepuisLigne(ligne(), undefined, '', '2025-10-06')).not.toHaveProperty('IDCONTACT_FONCTION');
  });

  it('DateSys : date du jour au format AAAA-MM-JJ', () => {
    expect(dateDuJour(new Date(2025, 9, 6, 15, 30))).toBe('2025-10-06');
  });
});
