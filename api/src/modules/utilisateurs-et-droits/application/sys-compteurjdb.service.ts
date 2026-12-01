import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysCompteurJDB } from '../domain/sys-compteurjdb';
import { SysCompteurJDBRepository } from './ports/sys-compteurjdb.repository';

/**
 * Cas d'usage de la ressource SYS_CompteurJDB. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans (création et suppression) : aucune ne porte sur une ligne de
 * SYS_CompteurJDB (identifiant et libellé). Le compteur est écrit par Composant_Journal_De_Bord, dont la
 * source est absente (DEC-11), derrière le port « journal » du socle (DEC-13).
 * - Contrôles de Composant_Parametres (famille, clé, valeur d'un paramètre) : aucune opération du lot ne lit ni n'écrit
 *   de paramètre ; portés par le socle (DEC-13), non recopiés ici. Fichier de code, puis fichier de test :
 *   - [COM-R3] socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
 *   - [COM-R4] socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
 *   - [COM-R5] socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
 *   - [COM-R7] socle/domain/rules/parametre-famille-clef.ts, testée : socle/domain/rules/parametre-famille-clef.spec.ts
 *   - [COM-R127] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R128] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R129] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R130] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts, socle/public/ecriture-parametre.spec.ts
 *   - [COM-R131] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts, socle/public/ecriture-parametre.spec.ts
 *   - [COM-R132] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R133] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R134] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R135] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R136] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R137] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 *   - [COM-R138] socle/domain/rules/parametre-ecriture.ts (socle/public/ecriture-parametre.ts), testée : socle/domain/rules/parametre-ecriture.spec.ts
 * - [PAR-R7], [COM-R278] (Ligne de journal de bord › Valider) : portent sur JOURNAL_DE_BORD
 *   (journal-de-bord.service.ts).
 * - Répartition Cave-groupement › Valider : règles du traitement de répartition des apports, sans condition sur une
 *   ligne de SYS_CompteurJDB ; portées par le lot L15 Apports, citées dans apports/application/apports.service.ts :
 *   - [APP-R46] autre lot (L15) : FeuxTricolores.Controle_Feux
 *   - [APP-R47] autre lot (L15) : confirmation de la génération des répartitions
 *   - [APP-R48] autre lot (L15) : HErreurBlocage, verrouillage des apports
 *   - [APP-R49] autre lot (L15) : Verifier_Groupe_Sans_FrAgri, ZRechercheAvecBlocage
 *   - [COM-R11] autre lot (L15) : WL.Henregistre
 *   - [COM-R12] autre lot (L15) : Procedures_Globales_ClientX.ZRechercheAvecBlocage
 *   - [COM-R41] autre lot (L15, aussi citée par L5 dans apporteurs/application/cccavet4.service.ts) : RejetFin
 */
@Injectable()
export class SysCompteurJDBService {
  constructor(private readonly repository: SysCompteurJDBRepository) {}

  list(): Promise<SysCompteurJDB[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysCompteurJDB> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_CompteurJDB ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysCompteurJDB>): Promise<SysCompteurJDB> {
    // Règles d'origine : voir l'en-tête (aucune ne s'applique à une ligne de SYS_CompteurJDB).
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysCompteurJDB>): Promise<SysCompteurJDB> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_CompteurJDB ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine : voir l'en-tête (aucune ne s'applique à une ligne de SYS_CompteurJDB).
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_CompteurJDB ${id} introuvable`);
  }
}
