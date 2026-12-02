import { Injectable } from '@nestjs/common';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { ClockPort } from '../../../core/time/clock';
import { confirmerImport, QUESTION_IMPORT_CONTACTS } from '../domain/rules/confirmation-import';
import {
  contactDepuisLigne,
  controlerImportContacts,
  dateDuJour,
  exigerAucunFeuRouge,
  exigerFichierSelectionne,
  importPossible,
  lignesDepuisFeuille,
  MESSAGE_FIN_IMPORT_CONTACTS,
  type FeuImport,
  type LigneContactImport,
  type ReferentielsContacts,
} from '../domain/rules/controle-import-contacts';
import { LectureClasseurPort, LiensApporteursContactsPort, ReferentielsImportPort, VilleClientXPort } from './ports/imports.ports';
import { ContactsRepository } from './ports/contacts.repository';

/** Saisie de l'écran : nom du fichier choisi (SAI_Fichier) et lignes de Table_Contact. */
export interface SaisieImportContacts {
  nomFichier: string;
  lignes: LigneContactImport[];
}

/**
 * Importation des contacts (Importation des contacts) : lecture du fichier (MAJ_fichier_Import), feux (controles_champs),
 * import (RAD_VALIDE → Enregistre_CONTACT pour chaque ligne). Règles : domain/rules/controle-import-contacts.ts et
 * domain/rules/confirmation-import.ts ([IMP-R6]).
 */
@Injectable()
export class ImportContactsService {
  constructor(
    private readonly contacts: ContactsRepository,
    private readonly classeur: LectureClasseurPort,
    private readonly referentiels: ReferentielsImportPort,
    private readonly villes: VilleClientXPort,
    private readonly liens: LiensApporteursContactsPort,
    private readonly transaction: TransactionPort,
    private readonly horloge: ClockPort,
  ) {}

  /** SelFichier / SAI_Fichier (sortie) → MAJ_fichier_Import : lignes du fichier, sans l'en-tête. */
  async lire(contenu: Buffer | undefined): Promise<LigneContactImport[]> {
    return lignesDepuisFeuille(await this.classeur.lireFeuille(exigerFichierSelectionne(contenu)));
  }

  /** « Actualiser » (controles_champs) : feux de la saisie et possibilité de valider. */
  async controler(saisie: SaisieImportContacts): Promise<{ feux: FeuImport[]; importPossible: boolean }> {
    const feux = controlerImportContacts(saisie.nomFichier, saisie.lignes, await this.referentielsDe(saisie.lignes));
    return { feux, importPossible: importPossible(feux) };
  }

  /**
   * « Valider » (RAD_VALIDE) : sans feu rouge (bouton grisé à l'origine), puis confirmation [IMP-R6], puis un
   * contact et son lien par ligne dont l'apporteur existe, en une seule transaction.
   */
  async importer(saisie: SaisieImportContacts, confirme: boolean): Promise<{ importes: number; message: string }> {
    exigerAucunFeuRouge(controlerImportContacts(saisie.nomFichier, saisie.lignes, await this.referentielsDe(saisie.lignes)));
    // [IMP-R6] SI Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → RETOUR
    confirmerImport(confirme, QUESTION_IMPORT_CONTACTS);
    const aujourdhui = dateDuJour(this.horloge.now());
    const importes = await this.transaction.executer(async () => {
      let nombre = 0;
      for (const ligne of saisie.lignes) {
        if (await this.enregistrerContact(ligne, aujourdhui)) nombre += 1;
      }
      return nombre;
    });
    return { importes, message: MESSAGE_FIN_IMPORT_CONTACTS };
  }

  /** Enregistre_CONTACT : rien si l'apporteur du code n'existe pas (SI HTrouve(APPORTEURS)). */
  private async enregistrerContact(ligne: LigneContactImport, aujourdhui: string): Promise<boolean> {
    const idApporteur = await this.referentiels.idApporteurParCode(ligne.code);
    if (idApporteur === undefined) return false;
    const idFonction = ligne.fonction === '' ? undefined : await this.referentiels.idFonctionParCode(ligne.fonction);
    const ville = await this.villes.villeRetenue(ligne.codePostal, ligne.ville);
    const contact = await this.contacts.create(contactDepuisLigne(ligne, idFonction, ville, aujourdhui));
    await this.liens.lier(idApporteur, Number(contact.IDCONTACTS), aujourdhui);
    return true;
  }

  /** Codes d'apporteurs et de fonctions de la saisie, lus une fois chacun. */
  private async referentielsDe(lignes: readonly LigneContactImport[]): Promise<ReferentielsContacts> {
    const apporteurs = new Set<string>();
    const fonctions = new Set<string>();
    for (const code of new Set(lignes.map((l) => l.code).filter((c) => c !== ''))) {
      if ((await this.referentiels.idApporteurParCode(code)) !== undefined) apporteurs.add(code);
    }
    for (const code of new Set(lignes.map((l) => l.fonction).filter((c) => c !== ''))) {
      if ((await this.referentiels.idFonctionParCode(code)) !== undefined) fonctions.add(code);
    }
    return { apporteurExiste: (code) => apporteurs.has(code), fonctionExiste: (code) => fonctions.has(code) };
  }
}
