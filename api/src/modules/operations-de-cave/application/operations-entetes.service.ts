import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { OperationsEntetes } from '../domain/operations-entetes';
import { OperationsEntetesRepository } from './ports/operations-entetes.repository';
import { SupprimerOperationService, type DemandeSuppression } from './supprimer-operation.service';

/**
 * Cas d'usage de la ressource OPERATIONS_ENTETES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans :
 * - « Valider » des écrans Fen_Operation_* ([OPE-R…], [COM-R3] à [COM-R6], [COM-R48] à [COM-R107]) : traduites dans
 *   ValiderOperationService (POST /api/operations_entetes/valider), qui écrit l'en-tête et ses lignes ensemble.
 * - Historique des opérations › Supprimer ([COM-R6], [COM-R107], [COM-R108]) : SupprimerOperationService
 *   (POST /api/operations_entetes/:id/supprimer). La suppression générique (DELETE) reste celle du contrat
 *   (test e2e du lot) : elle ne porte aucune règle et l'écran ne doit pas l'utiliser.
 * - [OPE-R20] (Supprimer() de Modele_Table_Mere, l. 781 et l. 828-829 : « Aucune ligne sélectionnée dans la liste en
 *   cours ») et [OPE-R21] (l. 782 : confirmation, puis BDD.Controle_Avant_Modifications niveau 3) : règles de
 *   l'interface, portées par la page Historique des opérations du lot L2 (web) et par le gabarit de liste du socle
 *   (DEC-28, lead front). Décision du référent (hypothèse prudente, à revoir par le lead front) : hors décompte API,
 *   ni route ni BusinessError. Le clic Supprimer de l'écran remplace celui du modèle : [OPE-R21] n'est jamais
 *   atteinte depuis cet écran, et [OPE-R20] ne l'est que dans le volet Sélections (absent de la maquette).
 *   Ouvre_Fiche Modif/Visu (l. 646-647) relève de [OPE-R18] et [OPE-R19], portées par la page (ouvrirDetail).
 *   Aucune part serveur, d'après la source :
 *   · Supprimer — Clic (l. 2010-2021) : sur l'onglet de la liste (OngletTable <> 2), `si TableSelect(Table)>0 ALORS
 *     Supprime_Operation(Table.IDOPERATIONS_ENTETES)` : sans ligne choisie, rien n'est appelé et aucun message n'est
 *     affiché ; Supprime_Operation reçoit toujours un identifiant (ici, celui du chemin de /:id/supprimer) ;
 *   · le message n'est atteint que par ExécuteAncêtre sur l'onglet de sélection (OngletTable = 2, l. 2010-2012), qui
 *     joue Supprimer() du modèle (l. 820-822 « Retirer les lignes de la sélection ? », l. 828-829 le message, l. 862-863
 *     TableSupprime) : les lignes sont seulement retirées de la grille de sélection, sans accès aux données ;
 *   · Ouvre_Fiche (« Modif »/« Visu », l. 691-705) : même contrôle avant l'ouverture d'une fiche, sans accès aux données.
 * - [COM-R9] [COM-R10] (Bloque_Enregistrement) : le blocage HFSQL est remplacé par le conflit d'écriture (DEC-26) ;
 *   une opération modifiée ou supprimée sur un autre poste est refusée en 409 avec le message de ZErreurBlocage
 *   (domain/rules/concurrence-operation.ts, appelé par la validation et la suppression).
 * - [COM-R11] (« [22] », échec d'HEnregistre) : le refus de la base (400, core/persistence/refus-base.ts) annule la
 *   transaction et est relayé. À reprendre : texte du message « [22] » illisible (code de message, texte absent).
 * - Contrôles de l'écran Edition de la DRM (Actualiser, Editer) : portés par le module declarations-reglementaires
 *   (application/drm-compteurs-alcool-mensuel.service.ts), pas par ce module.
 */
@Injectable()
export class OperationsEntetesService {
  constructor(
    private readonly repository: OperationsEntetesRepository,
    private readonly suppression: SupprimerOperationService,
  ) {}

  list(): Promise<OperationsEntetes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<OperationsEntetes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_ENTETES ${id} introuvable`);
    return row;
  }

  create(input: Partial<OperationsEntetes>): Promise<OperationsEntetes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<OperationsEntetes>): Promise<OperationsEntetes> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `OPERATIONS_ENTETES ${id} introuvable`);
    return row;
  }

  /**
   * Suppression générique du contrat (openapi.json, test e2e du lot) : inchangée. L'écran utilise
   * POST /api/operations_entetes/:id/supprimer, qui porte [COM-R6] et [COM-R107] (SupprimerOperationService).
   */
  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `OPERATIONS_ENTETES ${id} introuvable`);
  }

  /** Historique des opérations › Supprimer : Supprime_Operation(id) non silencieux. */
  supprimerOperation(id: string, demande: DemandeSuppression): Promise<void> {
    return this.suppression.supprimer(id, demande, false);
  }
}
