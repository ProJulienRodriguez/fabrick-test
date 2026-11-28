import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { HistoBonification } from '../domain/histo-bonification';
import { HistoBonificationRepository } from './ports/histo-bonification.repository';

/**
 * Cas d'usage de la ressource HISTO_BONIFICATION. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class HistoBonificationService {
  constructor(private readonly repository: HistoBonificationRepository) {}

  list(): Promise<HistoBonification[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<HistoBonification> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
    return row;
  }

  create(input: Partial<HistoBonification>): Promise<HistoBonification> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [clBonificationsApports/ValiderBonif/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si tabApporteursBonif..Occurrence <= 0 → le message « Aucune bonification à appliquer » est affiché
    // - [clBonificationsApports/ValiderBonif/R2] FEN_APPLIQUER_BONIF_DEGRE › Valider : si ouinon("Appliquer les bonifications à " + tabApporteursBonif..Occurrence + " apporteurs, sur " + nNbApports + " apports?") <> oui → le message « Appliquer les bonifications à [tabApporteursBonif..Occurrence] apporteurs, sur [nNbApports] apports? » est affiché
    // - [clBonificationsApports/ValiderBonif/R3] FEN_APPLIQUER_BONIF_DEGRE › Valider : si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // - [clBonificationsApports/ValiderBonif/R4] FEN_APPLIQUER_BONIF_DEGRE › Valider : si PAS monApport:m_FLAGANALYSE ET PAS (ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, monApport:m_IDAPPORTS)) → `monObjetBonif:ValiderBonif` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clApporteurBonif/ADesRepartitions/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si :tabApports..Occurrence = 0 → `monApporteur:ADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clREJETSIMPORTS/RejetFin/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si TableauOccurrence(:ttabelements) > 0 → `monRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<HistoBonification>): Promise<HistoBonification> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [clBonificationsApports/ValiderBonif/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si tabApporteursBonif..Occurrence <= 0 → le message « Aucune bonification à appliquer » est affiché
    // - [clBonificationsApports/ValiderBonif/R2] FEN_APPLIQUER_BONIF_DEGRE › Valider : si ouinon("Appliquer les bonifications à " + tabApporteursBonif..Occurrence + " apporteurs, sur " + nNbApports + " apports?") <> oui → le message « Appliquer les bonifications à [tabApporteursBonif..Occurrence] apporteurs, sur [nNbApports] apports? » est affiché
    // - [clBonificationsApports/ValiderBonif/R3] FEN_APPLIQUER_BONIF_DEGRE › Valider : si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // - [clBonificationsApports/ValiderBonif/R4] FEN_APPLIQUER_BONIF_DEGRE › Valider : si PAS monApport:m_FLAGANALYSE ET PAS (ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, monApport:m_IDAPPORTS)) → `monObjetBonif:ValiderBonif` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clApporteurBonif/ADesRepartitions/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si :tabApports..Occurrence = 0 → `monApporteur:ADesRepartitions` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [clREJETSIMPORTS/RejetFin/R1] FEN_APPLIQUER_BONIF_DEGRE › Valider : si TableauOccurrence(:ttabelements) > 0 → `monRejet:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `HISTO_BONIFICATION ${id} introuvable`);
  }
}
