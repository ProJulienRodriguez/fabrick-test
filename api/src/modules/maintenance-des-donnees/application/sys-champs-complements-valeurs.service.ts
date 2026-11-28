import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysChampsComplementsValeurs } from '../domain/sys-champs-complements-valeurs';
import { SysChampsComplementsValeursRepository } from './ports/sys-champs-complements-valeurs.repository';

/**
 * Cas d'usage de la ressource SYS_CHAMPS_COMPLEMENTS_VALEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysChampsComplementsValeursService {
  constructor(private readonly repository: SysChampsComplementsValeursRepository) {}

  list(): Promise<SysChampsComplementsValeurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysChampsComplementsValeurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_VALEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysChampsComplementsValeurs>): Promise<SysChampsComplementsValeurs> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Menu/Menu_Fin_De_Campagne/R1] Fen_Principale › Fin de campagne : si Ecrans.MDIRenvoie_Nbre_Fenetres_Ouvertes(Faux) > 0 → le message « Veuillez fermer toutes les fenêtres avant de procéder à la fin de campagne. » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R2] Fen_Principale › Fin de campagne : si PAS DateValide(dDateCloturePart) → le message « Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne. » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R3] Fen_Principale › Fin de campagne : si OuiNon(nON, "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R4] Fen_Principale › Fin de campagne : si OuiNon(Non, "ATTENTION : 2ème confirmation, ce choix est irréversible.", "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « ATTENTION : 2ème confirmation, ce choix est irréversible. Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [Menu/Menu_Fin_De_Campagne/R5] Fen_Principale › Fin de campagne : si Gestion_Niveau_Securite.Demande_Autorisation(3, "Fin de campagne", "Saisissez le mot de passe pour confirmer la fin de la campagne : " + variables.nCampagneEnCours, Faux) ET htrouve(SOCIETE) ET Bcampagne_deja_ouverte → le message « La campagne [nCampagne] a déjà été ouverte. Le report des compléments Apporteurs ne sera pas effectué. » est affiché
    // - [Composant_Parametres/Parametre_Lit/R1] Fen_Principale › Fin de campagne : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R2] Fen_Principale › Fin de campagne : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [Composant_Parametres/Parametre_Lit/R3] Fen_Principale › Fin de campagne : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [Composant_Parametres/Est_Parametre_Valide/R1] Fen_Principale › Fin de campagne : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Gestion_Niveau_Securite/Demande_Autorisation/R1] Fen_Principale › Fin de campagne : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [Gestion_Apporteurs/RecalculDate_Fin_Engagement/R1] Fen_Principale › Fin de campagne : si PAS bSilencieux _ET_ OuiNon(Oui, "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?", "Durée d'engagement : " + nDureeEngagement + " an(s)", "Engagement sera validé au " + DateVersChaîne(sDateJour)) = Non → le message « Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ? Durée d'engagement : [nDureeEngagement] an(s) Engagement sera validé au [DateVersChaîne(sDateJour)] » est affiché
    // - [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] Fen_MAJ › Valider : si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysChampsComplementsValeurs>): Promise<SysChampsComplementsValeurs> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] Fen_MAJ › Valider : si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_VALEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_VALEURS ${id} introuvable`);
  }
}
