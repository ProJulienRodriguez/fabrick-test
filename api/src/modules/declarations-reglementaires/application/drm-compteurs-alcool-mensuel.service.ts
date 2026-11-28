import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { DrmCompteursAlcoolMensuel } from '../domain/drm-compteurs-alcool-mensuel';
import { DrmCompteursAlcoolMensuelRepository } from './ports/drm-compteurs-alcool-mensuel.repository';

/**
 * Cas d'usage de la ressource DRM_COMPTEURS_ALCOOL_MENSUEL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class DrmCompteursAlcoolMensuelService {
  constructor(private readonly repository: DrmCompteursAlcoolMensuelRepository) {}

  list(): Promise<DrmCompteursAlcoolMensuel[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<DrmCompteursAlcoolMensuel> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
    return row;
  }

  create(input: Partial<DrmCompteursAlcoolMensuel>): Promise<DrmCompteursAlcoolMensuel> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Cl_DRM_ENTETE/Controle_DRM/R1] FEN_DRM_Edition › Actualiser (F5) : si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R2] FEN_DRM_Edition › Actualiser (F5) : si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R3] FEN_DRM_Edition › Actualiser (F5) : si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R4] FEN_DRM_Edition › Actualiser (F5) : si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R1] FEN_DRM_Edition › Editer : si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R2] FEN_DRM_Edition › Editer : si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R3] FEN_DRM_Edition › Editer : si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R4] FEN_DRM_Edition › Editer : si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<DrmCompteursAlcoolMensuel>): Promise<DrmCompteursAlcoolMensuel> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Cl_DRM_ENTETE/Controle_DRM/R1] FEN_DRM_Edition › Actualiser (F5) : si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R2] FEN_DRM_Edition › Actualiser (F5) : si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R3] FEN_DRM_Edition › Actualiser (F5) : si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R4] FEN_DRM_Edition › Actualiser (F5) : si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R1] FEN_DRM_Edition › Editer : si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R2] FEN_DRM_Edition › Editer : si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R3] FEN_DRM_Edition › Editer : si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // - [Cl_DRM_ENTETE/Controle_DRM/R4] FEN_DRM_Edition › Editer : si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `DRM_COMPTEURS_ALCOOL_MENSUEL ${id} introuvable`);
  }
}
