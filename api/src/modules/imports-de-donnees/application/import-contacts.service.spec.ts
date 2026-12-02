import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { FixedClock } from '../../../core/time/clock';
import type { LigneContactImport } from '../domain/rules/controle-import-contacts';
import {
  LectureClasseurEnMemoire,
  LectureClasseurNonBranchee,
  LiensApporteursContactsEnMemoire,
  LiensApporteursContactsNonBranches,
  ReferentielsImportEnMemoire,
  VilleClientXEnMemoire,
} from '../infrastructure/imports/imports.adapters';
import { InMemoryContactsRepository } from '../infrastructure/persistence/contacts.repository';
import { ImportContactsService } from './import-contacts.service';
import type { LectureClasseurPort, LiensApporteursContactsPort } from './ports/imports.ports';

function ligne(valeurs: Partial<LigneContactImport> = {}): LigneContactImport {
  return {
    code: 'ESS-100', nom: 'Fictif', prenom: 'Contact importé', tel1: '01 •• •• •• ••', tel2: '', telPortable: '', email: '',
    fonction: 'COMPT', adresse1: 'Adresse masquée', adresse2: '', codePostal: '99999', ville: "Commune d'essai",
    observation: '', matricule: 'MAT-1', invitationAG: '1', ...valeurs,
  };
}

async function erreurDe(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('ImportContactsService (Importation des contacts, Fen_Import_Contacts)', () => {
  let contacts: InMemoryContactsRepository;
  let liens: LiensApporteursContactsEnMemoire;

  function service(options: { classeur?: LectureClasseurPort; liens?: LiensApporteursContactsPort } = {}): ImportContactsService {
    return new ImportContactsService(
      contacts,
      options.classeur ?? new LectureClasseurEnMemoire([]),
      new ReferentielsImportEnMemoire([['ESS-100', 100]], [['COMPT', 100]]),
      new VilleClientXEnMemoire(),
      options.liens ?? liens,
      new TransactionEnMemoire(),
      new FixedClock(new Date(2025, 9, 6, 10, 0)),
    );
  }

  beforeEach(() => {
    contacts = new InMemoryContactsRepository();
    liens = new LiensApporteursContactsEnMemoire();
  });

  it('lit le fichier téléversé : lignes sans en-tête, code en majuscules', async () => {
    const feuille = [['Code'], ['ess-100', 'Fictif', 'Contact', '', '', '', '', '', '', '', '', '', '', '', '1']];
    const lignes = await service({ classeur: new LectureClasseurEnMemoire(feuille) }).lire(Buffer.from('xlsx'));
    expect(lignes).toHaveLength(1);
    expect(lignes[0].code).toBe('ESS-100');
  });

  it('sans fichier, la lecture est refusée : « Veuillez sélectionner un fichier d\'importation »', async () => {
    await expect(service().lire(undefined)).rejects.toThrow("Veuillez sélectionner un fichier d'importation");
  });

  it('sans lecture de classeur branchée, le refus est explicite (501)', async () => {
    const erreur = await erreurDe(service({ classeur: new LectureClasseurNonBranchee() }).lire(Buffer.from('xlsx')));
    expect(erreur.category).toBe('not_implemented');
  });

  it('« Actualiser » renvoie les feux de la saisie, lus sur les référentiels', async () => {
    const resultat = await service().controler({ nomFichier: 'contacts.xlsx', lignes: [ligne({ code: 'INCONNU' }), ligne({ fonction: 'XXX' })] });
    expect(resultat.feux.map((f) => f.message)).toEqual(['Code apporteur inexistant INCONNU', 'Code fonction du contact inconnu XXX']);
    expect(resultat.importPossible).toBe(false);
  });

  it('[IMP-R6] « Valider » sans confirmation : refus 409 avec la question d’origine, rien n’est importé', async () => {
    const erreur = await erreurDe(service().importer({ nomFichier: 'contacts.xlsx', lignes: [ligne()] }, false));
    expect(erreur.category).toBe('conflict');
    expect(erreur.code).toBe(CODE_CONFIRMATION_REQUISE);
    expect(erreur.message).toBe("Confirmez-vous l'importation du fichier contact ?");
    await expect(contacts.findAll()).resolves.toEqual([]);
  });

  it('[IMP-R6] « Valider » confirmé : un contact et son lien par ligne valide, message de fin d’origine', async () => {
    const resultat = await service().importer({ nomFichier: 'contacts.xlsx', lignes: [ligne()] }, true);
    expect(resultat).toEqual({ importes: 1, message: "Traitement d'importation des contacts terminé." });
    const [cree] = await contacts.findAll();
    expect(cree).toMatchObject({ NOM: 'Fictif', PRENOM: 'Contact importé', IDCONTACT_FONCTION: 100, INVITATIONAG: true, DATEHEURE_MODIFICATION: '2025-10-06' });
    expect(liens.liens).toEqual([{ idApporteur: 100, idContact: cree.IDCONTACTS, dateModification: '2025-10-06' }]);
  });

  it('une ligne dont l’apporteur n’existe pas (feu orange) est ignorée à l’import', async () => {
    const resultat = await service().importer({ nomFichier: 'contacts.xlsx', lignes: [ligne(), ligne({ code: 'INCONNU' })] }, true);
    expect(resultat.importes).toBe(1);
    await expect(contacts.findAll()).resolves.toHaveLength(1);
  });

  it('un feu rouge refuse « Valider » avec son message d’origine, avant la confirmation', async () => {
    const erreur = await erreurDe(service().importer({ nomFichier: 'contacts.xlsx', lignes: [ligne({ invitationAG: '2' })] }, false));
    expect(erreur.category).toBe('invalid');
    expect(erreur.message).toBe('Invitation AG doit être égal à 0 ou 1 2');
  });

  it('sans fichier choisi, « Valider » est refusé : « Veuillez sélectionner un fichier d\'importation »', async () => {
    await expect(service().importer({ nomFichier: '', lignes: [] }, true)).rejects.toThrow("Veuillez sélectionner un fichier d'importation");
  });

  it('un lien impossible à écrire annule tout l’import (transaction)', async () => {
    const importer = service({ liens: new LiensApporteursContactsNonBranches() }).importer({ nomFichier: 'contacts.xlsx', lignes: [ligne()] }, true);
    await expect(importer).rejects.toBeInstanceOf(BusinessError);
    await expect(contacts.findAll()).resolves.toEqual([]);
  });
});
