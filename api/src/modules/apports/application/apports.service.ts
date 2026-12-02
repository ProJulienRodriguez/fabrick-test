import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Lecture, Page } from '../../../core/persistence/lecture';
import type { Apports } from '../domain/apports';
import { verifierFicheApport } from '../domain/rules/controle-fiche-apport';
import { ApportsRepository } from './ports/apports.repository';

/**
 * Cas d'usage de la ressource APPORTS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans, et où elles sont traduites :
 * - Fiche apport › Valider (Fiche apport.Actualiser_Feux, docs/origine/fiche_apports.md l. 1108-1299) : feux rouges
 *   appliqués par `create` et `update` (domain/rules/controle-fiche-apport.ts) : « Incohérence dans les poids saisis »,
 *   « Apporteur obligatoire », « Zone obligatoire », « Transporteur obligatoire », « Produit obligatoire »,
 *   « N° document d'accompagnement obligatoire », « Poids net obligatoire », « Volume obligatoire ».
 *   À reprendre :
 *   - « Contrat obligatoire », « Contrat bloqué par un autre poste… », volume / alcool / degré maximum du contrat : dépendent
 *     de APPORT_TYPE.SANSCONTRAT et de CalculeMinMaxContrat (absente de docs/origine) ;
 *   - « Degré obligatoire ! », « Le degré doit être … », « Produit non autorisé » : lecture de APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN
 *     (paramétrage d'un autre lot) par une interface SQL dont le filtre n'est pas décrit ;
 *   - « N° de ticket : … déjà existant pour le site : … » : libellé affiché du site et campagne en cours (écran) ;
 *   - feux orange (débloquables) de date et de période : renvoi_periode_apport_valide et la date de travail gDate (écran).
 * - Création d'apports (Création d'apports) : PreparerCreationApportService (POST /api/apports/preparer-creation).
 * - Liste des apports › Supprimer / Administrateur ([APP-R29] à [APP-R36], [COM-R6], [COM-R9], [COM-R10], et [COM-R3]
 *   [COM-R4] [COM-R5] [COM-R7] par le port « paramètres » ; [COM-R37] [COM-R38] [COM-R1] [COM-R2] sans objet pour APPORTS) :
 *   SupprimerApportsService (POST /api/apports/supprimer). `remove` reste la suppression unitaire du CRUD, sans ces dialogues.
 * - Mise à jour de la zone viticole ([APP-R7]) : ZoneViticoleService (POST /api/apports/zone-viticole).
 * - Modification des degrés ([APP-R50], [COM-R6], [COM-R12]) : AffecterDegreService (POST /api/apports/degres).
 * - Appliquer la bonification de degré ([COM-R42] à [COM-R46], [COM-R12], [COM-R41]) : BonificationDegreService
 *   (POST /api/apports/bonification-degre).
 * - Répartition Cave-groupement ([APP-R46] à [APP-R48] ; [APP-R49], [COM-R3] [COM-R4] [COM-R5] [COM-R7] [COM-R11] [COM-R12]
 *   [COM-R41] À reprendre avec la génération) : RepartitionCaveGroupementService (POST /api/apports/repartition-cave-groupement).
 * - Règles d'autres lots relevées sur ces tables, non appliquées ici :
 *   - Apurement SV8 › Enregistrer ([DEC-R6] à [DEC-R35], [DEC-R41], et [COM-R12] [COM-R3] [COM-R4] [COM-R5] [COM-R7] de cet
 *     écran) : relève du module declarations-de-recolte-et-sv8 ;
 *   - Importation des apports › Valider ([IMP-R52], [COM-R139], [COM-R140], [COM-R123]) : relève du lot des importations (L18).
 */
@Injectable()
export class ApportsService {
  constructor(private readonly repository: ApportsRepository) {}

  list(): Promise<Apports[]> {
    return this.repository.findAll();
  }

  /** Liste des apports : lecture paginée et filtrée (GET /api/apports/page). */
  page(lecture: Lecture): Promise<Page<Apports>> {
    return this.repository.findPage(lecture);
  }

  async get(id: string): Promise<Apports> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTS ${id} introuvable`);
    return row;
  }

  async create(input: Partial<Apports>): Promise<Apports> {
    // Fiche apport › Valider : feux rouges de Actualiser_Feux.
    verifierFicheApport(input);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Apports>): Promise<Apports> {
    const current = await this.repository.findOne(id);
    if (!current) throw new BusinessError('not_found', `APPORTS ${id} introuvable`);
    // Fiche apport › Valider : feux rouges de Actualiser_Feux, sur la fiche telle qu'elle sera enregistrée.
    verifierFicheApport({ ...current, ...input });
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `APPORTS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTS ${id} introuvable`);
  }
}
