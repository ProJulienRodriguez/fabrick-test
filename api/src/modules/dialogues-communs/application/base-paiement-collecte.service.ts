import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { BasePaiementCollecte } from '../domain/base-paiement-collecte';
import { BasePaiementCollecteRepository } from './ports/base-paiement-collecte.repository';

/**
 * Cas d'usage de la ressource BASE_PAIEMENT_COLLECTE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class BasePaiementCollecteService {
  constructor(private readonly repository: BasePaiementCollecteRepository) {}

  list(): Promise<BasePaiementCollecte[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<BasePaiementCollecte> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);
    return row;
  }

  create(input: Partial<BasePaiementCollecte>): Promise<BasePaiementCollecte> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<BasePaiementCollecte>): Promise<BasePaiementCollecte> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Ecrans/Affiche_Menu_Par_Module/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [Gestion_Granit/Ouvrir_Application/R2] Fen_Principale › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [clSelection/Selectionner/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_Collecte_Automatique:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [Surcharge_WL/HEnregistre/R1] Fen_Principale › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // - [Fen_Import_Collecte/RAD_VALIDE/R1] Fen_Import_Collecte › Valider : si Dialogue("Confirmez-vous l'importation des collectes ?") = 2 → le message « Confirmez-vous l'importation des collectes ? » est affiché
    // - [Surcharge_WL/HEnregistre/R1] Fen_Import_Collecte › Valider : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);
  }
}
