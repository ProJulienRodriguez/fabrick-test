import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Lecture, Page } from '../../../core/persistence/lecture';
import type { Cccavet4 } from '../domain/cccavet4';
import { donneCleBban, majRib, type RibDuBban } from '../domain/rules/cle-bban';
import { calculerCleRib } from '../domain/rules/cle-rib';
import { exigerConfirmationSupprimerIban } from '../domain/rules/confirmations-suppression';
import { controlerFicheRib, questionsFicheRib, verifierChampsObligatoiresRib } from '../domain/rules/controle-fiche-rib';
import { texteDuChamp } from '../domain/rules/texte-wlangage';
import { Cccavet4Repository } from './ports/cccavet4.repository';

/**
 * Cas d'usage de la ressource CCCAVET4. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Service sans écran (fenêtre d'origine Exécutable Composant_SEPA, jamais ouverte) : clé BBAN (Composant_SEPA.Donne_Cle_BBAN),
 * BBAN vers RIB (Composant_SEPA.BBAN_Vers_RIB, Fiche RIB/IBAN.MAJ_rib) et clé R.I.B. sont exposés ci-dessous.
 * Structure d'adresse ISO : mise en forme par l'exécutable SEPA existant, à la production du fichier de virement (port
 * « produire un fichier de virement », DEC-40). L5 sert seulement les champs d'adresse ; rattachement déduit, à
 * confirmer à l'identification de l'exécutable (Q20). Les champs d'adresse de CCCAVET4 (AdresseSpecifique, Ville, CodePostal, IDPAYS) restent conservés, contrôlés
 * (Controle_Fiche_Local l. 28 à 30) et servis, pour lecture par la surface du propriétaire (DEC-31).
 */
@Injectable()
export class Cccavet4Service {
  constructor(private readonly repository: Cccavet4Repository) {}

  list(): Promise<Cccavet4[]> {
    return this.repository.findAll();
  }

  /** Liste filtrée et paginée (onglet IBAN de la fiche apporteur : filtre IDAPPORTEURS). */
  page(lecture: Lecture): Promise<Page<Cccavet4>> {
    return this.repository.findPage(lecture);
  }

  async get(id: string): Promise<Cccavet4> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
    return row;
  }

  /**
   * Écriture générique d'openapi.json, sans règle (comme au lot L1) : la fiche RIB/IBAN enregistre par `creer`,
   * qui applique Fiche RIB/IBAN.Controle_Fiche_Local.
   */
  create(input: Partial<Cccavet4>): Promise<Cccavet4> {
    // Règles relevées par wdparse sur cette table, qui relèvent du traitement d'import (lot L18 Imports de
    // données, qui écrit par la surface du propriétaire) et non de la fiche RIB/IBAN : non appliquées ici.
    // - [IMP-R42] Importation des données de Violes › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  /** Création depuis la fiche RIB/IBAN (Fiche RIB/IBAN.Controle_Fiche_Local) ; `confirme` : questions acceptées. */
  async creer(input: Partial<Cccavet4>, confirme: boolean): Promise<Cccavet4> {
    controlerFicheRib(input, confirme);
    return this.repository.create(input);
  }

  /** Écriture générique d'openapi.json, sans règle : la fiche modifie par `modifier`. */
  async update(id: string, input: Partial<Cccavet4>): Promise<Cccavet4> {
    // Règles relevées par wdparse sur cette table, qui relèvent de l'import des IBAN (Écran principal › « Imports
    // apporteurs », lot L18 Imports de données) ou du socle, et non de la fiche RIB/IBAN : non appliquées ici.
    // - [COM-R233] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si fOuvre(sCheminDest, foCréationSiInexistant + foLectureEcriture) = -1 → le message « Import IBAN [ErreurInfo(errMessage)] » est affiché
    // - [COM-R234] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si PAS (HLitRecherchePremier(CCCAVET4, IDCCCAVET4, nIdRib)) → le message « Modalité de paiement id [nIdRib] introuvable » est affiché
    // - [COM-R6] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [COM-R220] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [COM-R221] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [COM-R222] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [COM-R111] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si PAS (Ouvre(Sélection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [COM-R41] Ecran Principal › bouton « Imports apporteurs » › Importation des IBAN : si TableauOccurrence(:ttabelements) > 0 → `rejetImport.RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
    return row;
  }

  /** Modification depuis la fiche : règles appliquées à l'enregistrement complet (valeurs enregistrées + saisie). */
  async modifier(id: string, input: Partial<Cccavet4>, confirme: boolean): Promise<Cccavet4> {
    const actuel = await this.get(id);
    controlerFicheRib({ ...actuel, ...input }, confirme);
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
    return row;
  }

  /** Questions « Valider quand même ? » de la fiche, dans l'ordre d'origine, après le contrôle des champs obligatoires. */
  controler(fiche: Partial<Cccavet4>): string[] {
    verifierChampsObligatoiresRib(fiche);
    return questionsFicheRib(fiche);
  }

  /** Fiche RIB/IBAN.MAJ_rib : R.I.B. tiré du BBAN d'un IBAN français, vide sinon. */
  ribDuBban(codePays: unknown, bban: unknown): RibDuBban {
    return majRib(texteDuChamp(codePays), texteDuChamp(bban));
  }

  /** Composant_SEPA.Donne_Cle_BBAN : clé de l'IBAN pour un BBAN et un code pays. */
  cleBban(codePays: unknown, bban: unknown): string {
    return donneCleBban(texteDuChamp(bban), texteDuChamp(codePays));
  }

  /** Clé R.I.B. calculée (Fiche RIB/IBAN.Controle_Fiche_Local, « controle du rib »). */
  cleRib(codeBanque: unknown, codeGuichet: unknown, numeroCompte: unknown): string {
    return calculerCleRib(texteDuChamp(codeBanque), texteDuChamp(codeGuichet), texteDuChamp(numeroCompte));
  }

  /** Suppression générique d'openapi.json, sans question : la fiche apporteur et la liste suppriment par `supprimer`. */
  async remove(id: string): Promise<void> {
    // Règles relevées par wdparse sur le bouton « Enlever / Supprimer » de la fiche apporteur, qui portent sur
    // PARTS_HISTORIQUE_MVT (Supprimer_Selection_P1_6, module parts-sociales) et non sur CCCAVET4 ; COM-R6 n'y est
    // demandé que par BDD.Controle_Avant_Modifications, qui n'a aucun cas pour CCCAVET4 : non appliquées ici.
    // Module à reprendre : parts-sociales (lot L11, PartsHistoriqueMvtService.remove) pour APP2-R40, COM-R37, COM-R38
    // et COM-R6 (Fiche Apporteur.Supprimer_Selection_P1_6) ; scénarios étiquetés @attend-L11 (DECISIONS.md).
    // - [APP2-R39] Fiche Apporteur › Enlever : si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché (appliquée à APPORTEURS_CONTACTS)
    // - [APP2-R40] Fiche Apporteur › Enlever : si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // - [COM-R37] Fiche Apporteur › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // - [COM-R38] Fiche Apporteur › Enlever : si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // - [COM-R6] Fiche Apporteur › Enlever : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle traduite (domain/rules/confirmations-suppression.ts), appelée par supprimer :
    // - [APP2-R41] Fiche Apporteur › Enlever / Supprimer : si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
  }

  /** Suppression d'un IBAN : introuvable (404), puis question [APP2-R41] tant que `confirme` est faux (409). */
  async supprimer(id: string, confirme: boolean): Promise<void> {
    await this.get(id);
    exigerConfirmationSupprimerIban(confirme);
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CCCAVET4 ${id} introuvable`);
  }
}
