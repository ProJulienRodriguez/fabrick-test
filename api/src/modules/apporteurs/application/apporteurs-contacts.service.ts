import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TAILLE_MAX, type Lecture, type Page } from '../../../core/persistence/lecture';
import type { ApporteursContacts } from '../domain/apporteurs-contacts';
import { contactsAAssocier } from '../domain/rules/associer-contacts';
import { exigerConfirmationDissocierContact } from '../domain/rules/confirmations-suppression';
import { ApporteursContactsRepository } from './ports/apporteurs-contacts.repository';

/**
 * Cas d'usage de la ressource APPORTEURS_CONTACTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ApporteursContactsService {
  constructor(private readonly repository: ApporteursContactsRepository) {}

  list(): Promise<ApporteursContacts[]> {
    return this.repository.findAll();
  }

  /** Liste filtrée et paginée (onglet Contacts de la fiche apporteur : filtre IDAPPORTEURS). */
  page(lecture: Lecture): Promise<Page<ApporteursContacts>> {
    return this.repository.findPage(lecture);
  }

  async get(id: string): Promise<ApporteursContacts> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
    return row;
  }

  create(input: Partial<ApporteursContacts>): Promise<ApporteursContacts> {
    // Règles relevées par wdparse sur cette table, qui relèvent des traitements d'import (lot L18 Imports de
    // données, qui écrit par la surface du propriétaire) et non de la fiche apporteur : non appliquées ici.
    // - [IMP-R30] Importation des apporteurs › Valider : si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // - [IMP-R6] Importation des contacts › Valider : si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
    return this.repository.create(input);
  }

  /**
   * Fiche Apporteur.Ajouter_Selection_P1_3 : associe à l'apporteur les contacts choisis qui ne lui sont
   * pas déjà associés ; renvoie les lignes créées (aucune si tous l'étaient déjà).
   */
  async associer(idApporteur: number, idContacts: ReadonlyArray<number>): Promise<ApporteursContacts[]> {
    const existants = await this.contactsDe(idApporteur);
    const crees: ApporteursContacts[] = [];
    for (const idContact of contactsAAssocier(existants, idContacts)) {
      crees.push(await this.repository.create({ IDCONTACTS: idContact, IDAPPORTEURS: idApporteur }));
    }
    return crees;
  }

  /** Contacts déjà associés à l'apporteur (Table_Req_Table_APPORTEURS_CONTACTS de la fiche), toutes pages lues. */
  private async contactsDe(idApporteur: number): Promise<number[]> {
    const ids: number[] = [];
    for (let page = 1; ; page++) {
      const lue = await this.repository.findPage({ page, taille: TAILLE_MAX, filtres: { IDAPPORTEURS: String(idApporteur) } });
      for (const ligne of lue.elements) if (ligne.IDCONTACTS !== undefined && ligne.IDCONTACTS !== null) ids.push(Number(ligne.IDCONTACTS));
      if (page * TAILLE_MAX >= lue.total) return ids;
    }
  }

  async update(id: string, input: Partial<ApporteursContacts>): Promise<ApporteursContacts> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
    return row;
  }

  /** Suppression générique d'openapi.json, sans question (comme au lot L1) : la fiche apporteur dissocie par `supprimer`. */
  async remove(id: string): Promise<void> {
    // Règles relevées par wdparse sur le bouton « Enlever / Supprimer » de la fiche apporteur, qui portent sur
    // PARTS_HISTORIQUE_MVT (Supprimer_Selection_P1_6, module parts-sociales) ou sur CCCAVET4 (Supprimer_Selection_P1_7,
    // appliquée par Cccavet4Service) ; COM-R6 n'y est demandé que par BDD.Controle_Avant_Modifications, qui n'a aucun
    // cas pour APPORTEURS_CONTACTS : non appliquées ici. Module à reprendre : parts-sociales (lot L11) pour APP2-R40,
    // COM-R37, COM-R38 et COM-R6 (Fiche Apporteur.Supprimer_Selection_P1_6) ; scénarios @attend-L11 (DECISIONS.md).
    // - [APP2-R40] Fiche Apporteur › Enlever : si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // - [COM-R37] Fiche Apporteur › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // - [COM-R38] Fiche Apporteur › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // - [COM-R6] Fiche Apporteur › Enlever : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [APP2-R41] Fiche Apporteur › Enlever : si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché (appliquée à CCCAVET4)
    // Règle traduite (domain/rules/confirmations-suppression.ts), appelée par supprimer :
    // - [APP2-R39] Fiche Apporteur › Enlever / Supprimer : si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
  }

  /** Dissociation d'un contact : introuvable (404), puis question [APP2-R39] tant que `confirme` est faux (409). */
  async supprimer(id: string, confirme: boolean): Promise<void> {
    await this.get(id);
    exigerConfirmationDissocierContact(confirme);
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTEURS_CONTACTS ${id} introuvable`);
  }
}
