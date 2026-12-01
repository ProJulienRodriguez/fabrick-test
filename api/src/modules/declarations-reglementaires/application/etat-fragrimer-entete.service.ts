import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { EtatFragrimerEntete } from '../domain/etat-fragrimer-entete';
import {
  CLEF_TYPE_APPORT_FRAGRIMER,
  FAMILLE_TYPE_APPORT_FRAGRIMER,
  idTypeApportFrAgrimer,
  verifierChampsObligatoiresEtatFrAgrimer,
  verifierTypeApportFrAgrimerParametre,
} from '../domain/rules/fiche-etat-fragrimer';
import { EtatFragrimerEnteteRepository } from './ports/etat-fragrimer-entete.repository';
import { ReferentielsLusPort } from './ports/referentiels-lus.port';

/**
 * Cas d'usage de la ressource ETAT_FRAGRIMER_ENTETE (liste Etats France Agrimer, fiche
 * États FranceAgriMer). Règles dans domain/rules/fiche-etat-fragrimer.ts, portées par les cas d'usage :
 * - `creer` : type d'apport FranceAgriMer paramétré (Etats France Agrimer.Ouvre_Fiche, l. 409-421), puis
 *   champs obligatoires (États FranceAgriMer.Controle_Fiche_Local) ;
 * - `modifier` : champs obligatoires, sur la fiche complétée par la saisie.
 */
@Injectable()
export class EtatFragrimerEnteteService {
  constructor(
    private readonly repository: EtatFragrimerEnteteRepository,
    private readonly parametres: ParametresPort,
    private readonly referentiels: ReferentielsLusPort,
  ) {}

  list(): Promise<EtatFragrimerEntete[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EtatFragrimerEntete> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_ENTETE ${id} introuvable`);
    return row;
  }

  /** Écriture générique d'openapi.json (sans règle) ; la fiche passe par `creer`. */
  create(input: Partial<EtatFragrimerEntete>): Promise<EtatFragrimerEntete> {
    return this.repository.create(input);
  }

  /** Modification générique d'openapi.json (sans règle) ; la fiche passe par `modifier`. */
  async update(id: string, input: Partial<EtatFragrimerEntete>): Promise<EtatFragrimerEntete> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_ENTETE ${id} introuvable`);
    return row;
  }

  /** Cas d'usage « Nouveau » + « OK (F5) » (DEC-26) : type d'apport paramétré, champs obligatoires, puis écriture. */
  async creer(input: Partial<EtatFragrimerEntete>): Promise<EtatFragrimerEntete> {
    // Ouvre_Fiche en création : Parametre_Lit("Apports[ApurementSV8]", "TypeApport") puis APPORT_TYPE.
    const idTypeApport = idTypeApportFrAgrimer(await this.parametres.lire(FAMILLE_TYPE_APPORT_FRAGRIMER, CLEF_TYPE_APPORT_FRAGRIMER));
    verifierTypeApportFrAgrimerParametre(idTypeApport, idTypeApport > 0 && (await this.referentiels.typeApportExiste(idTypeApport)));
    verifierChampsObligatoiresEtatFrAgrimer(input);
    return this.repository.create(input);
  }

  /** Cas d'usage « Modifier » + « OK (F5) » (DEC-26) : champs obligatoires sur la fiche complétée par la saisie. */
  async modifier(id: string, input: Partial<EtatFragrimerEntete>): Promise<EtatFragrimerEntete> {
    const actuelle = await this.repository.findOne(id);
    if (!actuelle) throw new BusinessError('not_found', `ETAT_FRAGRIMER_ENTETE ${id} introuvable`);
    verifierChampsObligatoiresEtatFrAgrimer({ ...actuelle, ...input });
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ETAT_FRAGRIMER_ENTETE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ETAT_FRAGRIMER_ENTETE ${id} introuvable`);
  }
}
