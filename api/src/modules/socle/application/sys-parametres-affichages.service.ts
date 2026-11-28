import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresAffichages } from '../domain/sys-parametres-affichages';
import { SysParametresAffichagesRepository } from './ports/sys-parametres-affichages.repository';

/**
 * Cas d'usage de la ressource SYS_Parametres_Affichages. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysParametresAffichagesService {
  constructor(private readonly repository: SysParametresAffichagesRepository) {}

  list(): Promise<SysParametresAffichages[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresAffichages> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresAffichages>): Promise<SysParametresAffichages> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWDTable/Garde_Filtre/R1] Fen_Table_Libre › Garder : si :nOnglet = 1 ET TableSelectOccurrence({:m_sNomTable, IndChamp}) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // - [WCP2_CWDTable/Garde_Filtre/R2] Fen_Table_Libre › Garder : si :nOnglet = 1 ET PAS (TableSelectOccurrence({:m_sNomTable, IndChamp}) = 0) ET TableSelectOccurrence({:m_sNomTable, IndChamp}) >= 1000 ET Dialogue("Vous avez demandé à garder %1 ligne(s). Cette opération peut être relativement longue.", nNombreSelection) = 2 → le message « Vous avez demandé à garder [nNombreSelection] ligne(s). Cette opération peut être relativement longue. » est affiché
    // - [WCP2_CWDTable/Garde_Filtre/R3] Fen_Table_Libre › Garder : si PAS (:nOnglet = 1) ET TableSelectOccurrence({:m_sNomTable_Selection, indChamp}) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresAffichages>): Promise<SysParametresAffichages> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWD_Affichage/Enregistre_Affichage_Champs/R1] Fen_Affichage_Champs › Enregistrer : si TableOccurrence("Table_Champ_Affiche") < 1 → le message « Aucuns champs sélectionnés en affichage. Opération annulée. » est affiché
    // - [WCP2_CWD_Affichage/Enregistre_Affichage_Couleurs/R1] Fen_Affichage_Couleurs › Enregistrer : si TableOccurrence("Table_Couleurs") < 1 → le message « Aucuns champs sélectionnés. Opération annulée. » est affiché
    // - [WCP2_CWD_Affichage/Enregistre_Affichage_Filtres/R1] Fen_Affichage_Filtres › Enregistrer : si sCleParcour = "" ET sFiltre <> "" → le message « Le filtre généré est invalide. Opération annulée » est affiché
    // - [WCP2_CWD_Affichage/Enregistre_Affichage_Regroupements/R1] Fen_Affichage_Regroupements › Enregistrer : si {"Cmb_Sous_Grille.IDAffichage", indChamp} < 1 ET {"Cmb_Champs", indchamp} > 1 ET {"Cmb_Options_Regroupements", indchamp} < 1 → le message « L'option de regroupement n'a pas été saisi. » est affiché
    // - [WCP2_CWDTable/Garde_Filtre/R1] Fen_Table_Libre › Garder : si :nOnglet = 1 ET TableSelectOccurrence({:m_sNomTable, IndChamp}) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // - [WCP2_CWDTable/Garde_Filtre/R2] Fen_Table_Libre › Garder : si :nOnglet = 1 ET PAS (TableSelectOccurrence({:m_sNomTable, IndChamp}) = 0) ET TableSelectOccurrence({:m_sNomTable, IndChamp}) >= 1000 ET Dialogue("Vous avez demandé à garder %1 ligne(s). Cette opération peut être relativement longue.", nNombreSelection) = 2 → le message « Vous avez demandé à garder [nNombreSelection] ligne(s). Cette opération peut être relativement longue. » est affiché
    // - [WCP2_CWDTable/Garde_Filtre/R3] Fen_Table_Libre › Garder : si PAS (:nOnglet = 1) ET TableSelectOccurrence({:m_sNomTable_Selection, indChamp}) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWD_Affichage/Controle_Affichage_A_Supprimer/R1] Fen_Affichage › GroupeParametrage : si {"Table_Affichage.Utilisateur", indchamp}[nCompteur] = "<AUCUN>" ET Dialogue("Confirmez vous la suppression de l'affichage %1 ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}[nCompteur]) = 1 ET HExécuteRequêteSQL(FicDonnees, hRequêteDéfaut, "SELECT * FROM SYS_Parametres_Affichages_Defaut WHERE SYS_Parametres_Affichages_Defaut.IDParametres_Affichages=" + {"Table_Affichage.IDParametres_Affichages", indchamp}[nCompteur] + " AND SYS_Parametres_Affichages_Defaut.Utilisateurs<>'" + Composant_Table.sLogin_Utilisateur + "'") ET PAS HEnDehors(FicDonnees) → le message « L'affichage : [{"Table_Affichage.Nom_de_l_affichage", indchamp}[nCompteur]] est définit par défaut pour l'utilisateur : [FicDonnees.Utilisateurs] Opération annulée » est affiché
    // - [WCP2_CWD_Affichage/Controle_Affichage_A_Supprimer/R2] Fen_Affichage › GroupeParametrage : si {"Table_Affichage.Utilisateur", indchamp}[nCompteur] = "<AUCUN>" ET Dialogue("Confirmez vous la suppression de l'affichage %1 ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}[nCompteur]) = 1 ET HExécuteRequêteSQL(FicDonnees, hRequêteDéfaut, "SELECT * FROM SYS_Parametres_Affichages WHERE SYS_Parametres_Affichages.Regroupement='" + {"Table_Affichage.IDParametres_Affichages", indchamp}[nCompteur] + "'") ET PAS HEnDehors(FicDonnees) → le message « L'affichage : [{"Table_Affichage.Nom_de_l_affichage", indchamp}[nCompteur]] est définit comme sous grille dans l'affichage : [FicDonnees.Code_Parametres_Affichages] Opération annulée » est affiché
    // - [ComposantGestionErreurs/GererException/R1] Fen_Affichage › GroupeParametrage : si Interception.Affiche(bFatal) = opFinProgramme → le traitement est interrompu
    // - [ComposantGestionErreurs/GererException/R2] Fen_Affichage › GroupeParametrage : si Interception.Affiche(bFatal) = opRelanceProgramme → le traitement est interrompu
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${id} introuvable`);
  }
}
