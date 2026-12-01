import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Campagnes } from '../domain/campagnes';
import { verifierCampagneRenseignee } from '../domain/rules/controle-campagne';
import { CampagnesRepository } from './ports/campagnes.repository';

/**
 * Cas d'usage de la ressource CAMPAGNES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class CampagnesService {
  constructor(private readonly repository: CampagnesRepository) {}

  list(): Promise<Campagnes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Campagnes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `CAMPAGNES ${id} introuvable`);
    return row;
  }

  async create(input: Partial<Campagnes>): Promise<Campagnes> {
    // Règles d'origine relevées sur les écrans : toutes déclenchées par « Ecran Principal › Fin de campagne »
    // (Fin de campagne → Menu_Fin_De_Campagne), pas par la saisie d'une campagne dans Fiche campagne. Elles sont
    // traduites et testées au moment d'origine par le module socle (FinDeCampagneService, POST
    // /api/societe/fin-de-campagne, décisions « Question L0 » de DECISIONS.md l. 325-343). Les rejouer ici les
    // déplacerait sur la création d'une ligne de CAMPAGNES : la création ne les applique donc pas (test
    // campagnes.service.spec.ts). Le traitement de clôture lui-même (création de la campagne suivante) reste
    // inconnu : source de Menu_Fin_De_Campagne absente (voir le rapport du lot).
    // - [COM-R182] Ecran Principal › Fin de campagne : si Ecrans.MDIRenvoie_Nbre_Fenetres_Ouvertes(Faux) > 0 → le message « Veuillez fermer toutes les fenêtres avant de procéder à la fin de campagne. » est affiché
    // - [COM-R183] Ecran Principal › Fin de campagne : si PAS DateValide(dDateCloturePart) → le message « Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne. » est affiché
    // - [COM-R184] Ecran Principal › Fin de campagne : si OuiNon(nON, "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [COM-R185] Ecran Principal › Fin de campagne : si OuiNon(Non, "ATTENTION : 2ème confirmation, ce choix est irréversible.", "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → le message « ATTENTION : 2ème confirmation, ce choix est irréversible. Vous allez effectuer la fin de campagne. Confirmez-vous votre choix ? » est affiché
    // - [COM-R186] Ecran Principal › Fin de campagne : si Gestion_Niveau_Securite.Demande_Autorisation(3, "Fin de campagne", "Saisissez le mot de passe pour confirmer la fin de la campagne : " + variables.nCampagneEnCours, Faux) ET htrouve(SOCIETE) ET Bcampagne_deja_ouverte → le message « La campagne [nCampagne] a déjà été ouverte. Le report des compléments Apporteurs ne sera pas effectué. » est affiché
    // - [COM-R3] Ecran Principal › Fin de campagne : si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // - [COM-R4] Ecran Principal › Fin de campagne : si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // - [COM-R5] Ecran Principal › Fin de campagne : si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // - [COM-R7] Ecran Principal › Fin de campagne : si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [COM-R6] Ecran Principal › Fin de campagne : si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // - [COM-R187] Ecran Principal › Fin de campagne : si PAS bSilencieux _ET_ OuiNon(Oui, "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?", "Durée d'engagement : " + nDureeEngagement + " an(s)", "Engagement sera validé au " + DateVersChaîne(sDateJour)) = Non → le message « Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ? Durée d'engagement : [nDureeEngagement] an(s) Engagement sera validé au [DateVersChaîne(sDateJour)] » est affiché
    // Fiche campagne › OK (F5) : « * Campagne : » est obligatoire (Controle_Fiche_Local → Controle_Champ_Obligatoire_Unitaire).
    verifierCampagneRenseignee(input.CAMPAGNE);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Campagnes>): Promise<Campagnes> {
    // Fiche campagne › OK (F5) en modification : même contrôle, quand la campagne fait partie de la saisie.
    if ('CAMPAGNE' in input) verifierCampagneRenseignee(input.CAMPAGNE);
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `CAMPAGNES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `CAMPAGNES ${id} introuvable`);
  }
}
