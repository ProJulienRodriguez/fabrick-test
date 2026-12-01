import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { BasePaiementCollecte } from '../domain/base-paiement-collecte';
import { ecrireDansLeDepot } from './ecriture-du-depot';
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
    // [COM-R11] : voir la suppression.
    return ecrireDansLeDepot(() => this.repository.create(input));
  }

  async update(id: string, input: Partial<BasePaiementCollecte>): Promise<BasePaiementCollecte> {
    // [COM-R11] : voir la suppression.
    const row = await ecrireDansLeDepot(() => this.repository.update(id, input));
    if (!row) throw new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles de l'écran du lot L20 (ZI_COLLECTE : saisie, MONTANT, campagne, suppression confirmée) : traduites dans
    // SaisieCollecteService (POST /api/base_paiement_collecte/:id/supprimer). La suppression générique reste sans question.
    // Les règles ci-dessous viennent d'autres écrans : Calcul automatique de la collecte (écran principal, lot L0 ;
    // [COM-R220] à [COM-R222] licence et menu, [COM-R111] sélection) et Importation des collectes ([IMP-R34], lot L18).
    // [COM-R11] : un échec d'écriture renvoie le message « [22] » (domain/rules/echec-enregistrement.ts, DECISIONS.md
    // l. 1833-1837), à la création, à la modification et à la suppression ; texte du message 22 à remplacer à réception
    // de l'export des messages.
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [COM-R220] Ecran Principal › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    // - [COM-R221] Ecran Principal › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion) → le message « Abandon du programme [CMP_Securite.S__RaisonEchec()] » est affiché
    // - [COM-R222] Ecran Principal › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → le message « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence » est affiché
    // - [COM-R111] Ecran Principal › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si PAS (Ouvre(Sélection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection_Collecte_Automatique:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // - [COM-R11] Ecran Principal › bouton « Utilitaires apporteurs » › Calcul automatique de la collecte : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // - [IMP-R34] Importation des collectes › Valider : si Dialogue("Confirmez-vous l'importation des collectes ?") = 2 → le message « Confirmez-vous l'importation des collectes ? » est affiché
    // - [COM-R11] Importation des collectes › Valider : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    if (!(await ecrireDansLeDepot(() => this.repository.remove(id)))) throw new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);
  }
}
