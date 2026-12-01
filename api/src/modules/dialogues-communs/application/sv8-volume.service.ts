import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Sv8Volume } from '../domain/sv8-volume';
import { ecrireDansLeDepot } from './ecriture-du-depot';
import { Sv8VolumeRepository } from './ports/sv8-volume.repository';

/**
 * Cas d'usage de la ressource SV8_VOLUME. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class Sv8VolumeService {
  constructor(private readonly repository: Sv8VolumeRepository) {}

  list(): Promise<Sv8Volume[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Sv8Volume> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SV8_VOLUME ${id} introuvable`);
    return row;
  }

  create(input: Partial<Sv8Volume>): Promise<Sv8Volume> {
    // Règles de ZI_DR_SV8 sur SV8_VOLUME (alcool à livrer, taux, réinitialisation) : SaisieSv8Service et SaisieDeclarationsService.
    // [COM-R11] : un échec d'écriture renvoie le message « [22] » (domain/rules/echec-enregistrement.ts, DECISIONS.md
    // l. 1833-1837) ; texte du message 22 à remplacer à réception de l'export des messages.
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [COM-R11] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    return ecrireDansLeDepot(() => this.repository.create(input));
  }

  async update(id: string, input: Partial<Sv8Volume>): Promise<Sv8Volume> {
    // [COM-R11] : même règle qu'à la création (HEnregistre d'une ligne existante).
    const row = await ecrireDansLeDepot(() => this.repository.update(id, input));
    if (!row) throw new BusinessError('not_found', `SV8_VOLUME ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // [COM-R11] : un échec d'écriture renvoie le message « [22] » (voir la création).
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [COM-R11] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    if (!(await ecrireDansLeDepot(() => this.repository.remove(id)))) throw new BusinessError('not_found', `SV8_VOLUME ${id} introuvable`);
  }
}
