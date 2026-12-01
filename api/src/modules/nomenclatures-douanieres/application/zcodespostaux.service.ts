import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Zcodespostaux } from '../domain/zcodespostaux';
import { controlerVille, type ControleVille, villeSelectionneeDOffice, villesParCodePostal } from '../domain/rules/villes-par-code-postal';
import { ZcodespostauxRepository } from './ports/zcodespostaux.repository';

/** Réponse de la recherche des villes d'un code postal (super-champ SC_CP_Ville). */
export interface VillesDuCodePostal {
  villes: Zcodespostaux[];
  /** Ville choisie d'office quand une seule correspond, sinon null (l'écran ouvre la liste). */
  selection: Zcodespostaux | null;
}

/**
 * Cas d'usage de la ressource ZCODESPOSTAUX. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ZcodespostauxService {
  constructor(private readonly repository: ZcodespostauxRepository) {}

  list(): Promise<Zcodespostaux[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Zcodespostaux> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
    return row;
  }

  /**
   * Fiche recette douanière, SAI_CODEPOSTAL — Sortie du champ (domain/rules/villes-par-code-postal.ts) :
   * villes dont le code postal commence par la saisie, et la ville choisie d'office si elle est seule.
   */
  async villesDuCodePostal(codePostal: string | undefined): Promise<VillesDuCodePostal> {
    const villes = villesParCodePostal(await this.repository.findAll(), codePostal);
    return { villes, selection: villeSelectionneeDOffice(villes) };
  }

  /**
   * Fiche recette douanière, COMBO_ZCODESPOSTAUX — Sortie du champ (domain/rules/villes-par-code-postal.ts) :
   * ville référencée, refusée ou vide ; aucune écriture (ajout d'une ville : À reprendre, option désactivée).
   */
  async controlerVille(ville: string | undefined, codePostal: string | undefined): Promise<ControleVille> {
    return controlerVille(await this.repository.findAll(), ville, codePostal);
  }

  create(input: Partial<Zcodespostaux>): Promise<Zcodespostaux> {
    // Aucune de ces règles ne vient d'un écran du lot L6 : aucun des écrans du lot (docs/origine/*.md) ni des
    // procédures globales (docs/origine/procedures*.md) ne contient ces dialogues ; seules la fiche recette douanière
    // (SC_CP_Ville) et Reinitialise_CP_Ville lisent ZCODESPOSTAUX. Ce sont les confirmations des écrans d'import
    // (lot L18 « Imports de données », module imports-de-donnees ; « L15 Imports » est l'ancien numéro de
    // docs/plan-migration.md, DECISIONS.md « Quels numéros de lot font foi ? »). Les appliquer ici exigerait une
    // confirmation d'import à chaque création de ville : aucune règle ajoutée à la création générique.
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [IMP-R30] Importation des apporteurs › Valider : si Dialogue("Confirmez-vous l'importation du fichier apporteur ?") = 2 → le message « Confirmez-vous l'importation du fichier apporteur ? » est affiché
    // - [IMP-R6] Importation des contacts › Valider : si Dialogue("Confirmez-vous l'importation du fichier contact ?") = 2 → le message « Confirmez-vous l'importation du fichier contact ? » est affiché
    // - [IMP-R42] Importation des données de Violes › Valider : si Dialogue("Confirmez-vous l'importation des fichiers de Violes ?") = 2 → le message « Confirmez-vous l'importation des fichiers de Violes ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Zcodespostaux>): Promise<Zcodespostaux> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `ZCODESPOSTAUX ${id} introuvable`);
  }
}
