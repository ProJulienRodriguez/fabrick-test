import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresAffichages } from '../domain/sys-parametres-affichages';
import type { SysParametresAffichagesDefaut } from '../domain/sys-parametres-affichages-defaut';
import {
  composerCouleurs,
  composerFiltre,
  exigerConfirmationSuppressionAffichage,
  type LigneCouleur,
  type LigneFiltre,
  verifierAffichageNonParDefautPourAutrui,
  verifierAffichageNonSousGrille,
  verifierChampsAffiches,
  verifierCouleursSaisies,
  verifierFiltreValide,
  verifierOptionRegroupement,
} from '../domain/rules/affichages';
import { SysParametresAffichagesRepository } from './ports/sys-parametres-affichages.repository';
import { SysParametresAffichagesDefautRepository } from './ports/sys-parametres-affichages-defaut.repository';
import { ValidationFiltrePort } from './ports/validation-filtre.port';

/** Contexte d'une suppression : réponse à la question d'origine et utilisateur connecté (Composant_Table.sLogin_Utilisateur). */
export interface DemandeSuppressionAffichage {
  confirme?: boolean;
  login?: string;
}

/**
 * Cas d'usage de la ressource SYS_Parametres_Affichages. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Les actions de l'écran Affichage (CONTRAT.md) portent leurs règles : enregistrerChamps, enregistrerCouleurs,
 * enregistrerFiltre, enregistrerRegroupement, supprimer. Les écritures génériques (create, update) restent sans contrôle, comme les écritures d'origine hors
 * de ces actions (Copie_Affichage_Actuel, TableEnregistre de la grille).
 */
@Injectable()
export class SysParametresAffichagesService {
  constructor(
    private readonly repository: SysParametresAffichagesRepository,
    private readonly defauts: SysParametresAffichagesDefautRepository,
    private readonly validationFiltre: ValidationFiltrePort,
  ) {}

  list(): Promise<SysParametresAffichages[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresAffichages> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresAffichages>): Promise<SysParametresAffichages> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresAffichages>): Promise<SysParametresAffichages> {
    // Règles d'origine relevées sur les écrans : [COM-R323] dans enregistrerChamps, [COM-R324] dans
    // enregistrerCouleurs, [COM-R325] dans enregistrerFiltre, [COM-R326] dans enregistrerRegroupement.
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
    return row;
  }

  /**
   * Affichage › Enregistrer (WCP2_CWD_Affichage.Enregistre_Affichage_Champs).
   * [COM-R323] si TableOccurrence("Table_Champ_Affiche") < 1 → « Aucuns champs sélectionnés en affichage. Opération annulée. »
   */
  async enregistrerChamps(id: string, colonnes: string): Promise<SysParametresAffichages> {
    verifierChampsAffiches(colonnes);
    return this.update(id, { Colonnes: colonnes });
  }

  /**
   * Affichage › Enregistrer (WCP2_CWD_Affichage.Enregistre_Affichage_Couleurs).
   * [COM-R324] si TableOccurrence("Table_Couleurs") < 1 → « Aucuns champs sélectionnés. Opération annulée. »
   */
  async enregistrerCouleurs(id: string, lignes: readonly LigneCouleur[]): Promise<SysParametresAffichages> {
    verifierCouleursSaisies(lignes);
    return this.update(id, { Couleurs: composerCouleurs(lignes) });
  }

  /**
   * Affichage › Enregistrer (WCP2_CWD_Affichage.Enregistre_Affichage_Filtres).
   * [COM-R325] si sCleParcour = "" ET sFiltre <> "" → « Le filtre généré est invalide. Opération annulée »
   * (le test HFiltre est demandé au port ValidationFiltrePort).
   */
  async enregistrerFiltre(id: string, lignes: readonly LigneFiltre[]): Promise<SysParametresAffichages> {
    const affichage = await this.get(id);
    const filtre = composerFiltre(lignes);
    const accepte = filtre === '' || (await this.validationFiltre.estValide(affichage.TableHF_Lie ?? '', filtre));
    verifierFiltreValide(filtre, accepte);
    return this.update(id, { Filtre: filtre });
  }

  /**
   * Affichage › Enregistrer (WCP2_CWD_Affichage.Enregistre_Affichage_Regroupements).
   * [COM-R326] si {"Cmb_Sous_Grille.IDAffichage"} < 1 ET {"Cmb_Champs"} > 1 ET {"Cmb_Options_Regroupements"} < 1
   * → « L'option de regroupement n'a pas été saisi. »
   */
  async enregistrerRegroupement(id: string, regroupement: string): Promise<SysParametresAffichages> {
    verifierOptionRegroupement(regroupement);
    return this.update(id, { Regroupement: regroupement });
  }

  /** Suppression générique : mêmes contrôles de données ([COM-R327], [COM-R328]), sans utilisateur connu. */
  async remove(id: string): Promise<void> {
    const row = await this.get(id);
    await this.controlerSuppression(row, id, '');
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
  }

  /**
   * Affichage › Appliquer (WCP2_CWD_Affichage.Controle_Affichage_A_Supprimer).
   * - [COM-R327] … Dialogue("Confirmez vous la suppression de l'affichage %1 ?") = 1 ET un affichage par défaut d'un
   *   autre utilisateur existe → « L'affichage : [nom] est définit par défaut pour l'utilisateur : [Utilisateurs] Opération annulée »
   * - [COM-R328] … ET l'affichage est la sous grille d'un autre (Regroupement = id) → « L'affichage : [nom] est définit
   *   comme sous grille dans l'affichage : [Code_Parametres_Affichages] Opération annulée »
   * La condition Utilisateur = "<AUCUN>" marque, dans la grille de l'écran, les affichages à supprimer : la
   * demande de suppression en tient lieu (déduction).
   * - [COM-R317] / [COM-R318] Interception.Affiche(bFatal) = opFinProgramme / opRelanceProgramme → le traitement
   *   est interrompu. Dans la cible : toute erreur levée pendant les contrôles interrompt la suppression avant
   *   toute écriture et passe par le filtre d'erreurs du socle (vérifié par les tests du service).
   */
  async supprimer(id: string, demande: DemandeSuppressionAffichage): Promise<void> {
    const row = await this.get(id);
    exigerConfirmationSuppressionAffichage(row.Code_Parametres_Affichages ?? '', demande.confirme === true);
    const defautsDeLAffichage = await this.controlerSuppression(row, id, demande.login ?? '');
    // « suppression de l'affichage et des affichage par defaut » (commentaire d'origine) : il ne reste que
    // l'affectation de l'utilisateur lui-même, retirée d'abord (liaison vers SYS_Parametres_Affichages).
    for (const defaut of defautsDeLAffichage) {
      await this.defauts.remove(String(defaut.IDParametres_Affichages_Defaut));
    }
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
  }

  /** [COM-R327], [COM-R328] ; renvoie les affectations par défaut de l'affichage (celles de l'utilisateur). */
  private async controlerSuppression(row: SysParametresAffichages, id: string, login: string): Promise<SysParametresAffichagesDefaut[]> {
    const nom = row.Code_Parametres_Affichages ?? '';
    const defautsDeLAffichage = (await this.defauts.findAll()).filter((defaut) => String(defaut.IDParametres_Affichages) === id);
    verifierAffichageNonParDefautPourAutrui(nom, defautsDeLAffichage, login);
    verifierAffichageNonSousGrille(nom, id, await this.repository.findAll());
    return defautsDeLAffichage;
  }
}
