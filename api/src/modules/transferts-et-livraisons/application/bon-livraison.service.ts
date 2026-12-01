import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { BonLivraison } from '../domain/bon-livraison';
import { verifierBonLivraison } from '../domain/rules/controle-bon-livraison';
import { BonLivraisonRepository } from './ports/bon-livraison.repository';

/**
 * Cas d'usage de la ressource BON_LIVRAISON (Liste des bons de livraison, Fiche bon de livraison). Les règles sont dans
 * domain/rules/ ; elles lèvent une BusinessError, traduite en statut HTTP par le filtre du socle.
 *
 * Règles d'origine :
 * - Fiche bon de livraison.Controle_Fiche_Local l. 16 à 22 : champs obligatoires, à la création et à la modification
 *   (controle-bon-livraison.ts).
 * - Saisie en cascade (RADEnregistre_Local, RADaffiche_local) : la fiche suivante reprend date et numéro d'enveloppe,
 *   transporteur, site, produit, code postal et ville du bon enregistré — comportement de l'écran (front), aucune règle
 *   côté serveur.
 * - Suppression : BDD.Controle_Avant_Modifications n'a aucun cas pour BON_LIVRAISON (procedures.md l. 125-210) :
 *   suppression sans contrôle.
 */
@Injectable()
export class BonLivraisonService {
  constructor(private readonly repository: BonLivraisonRepository) {}

  list(): Promise<BonLivraison[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<BonLivraison> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
    return row;
  }

  async create(input: Partial<BonLivraison>): Promise<BonLivraison> {
    verifierBonLivraison(input);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<BonLivraison>): Promise<BonLivraison> {
    const enregistre = await this.get(id);
    verifierBonLivraison({ ...enregistre, ...input });
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `BON_LIVRAISON ${id} introuvable`);
  }
}
