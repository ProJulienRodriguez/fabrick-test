import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import type { ApporttypeProduitZonevitiTypevin } from '../domain/apporttype-produit-zoneviti-typevin';
import { cleModifiee, controlerProduitVin, identifiantLie, verifierLigneUnique } from '../domain/rules/composition-produits';
import { lignesNouvelles, planifierComposition, preparerComposition } from '../domain/rules/enregistrement-composition';
import { CATEGORIE_PRODUIT_MATIERE_PREMIERE, type ProduitPropose } from '../domain/rules/produits-proposes';
import { ApporttypeProduitZonevitiTypevinRepository } from './ports/apporttype-produit-zoneviti-typevin.repository';
import { ProduitsLusPort } from './ports/produits-lus.port';

type Ligne = Partial<ApporttypeProduitZonevitiTypevin>;

/**
 * Cas d'usage de la ressource APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN (onglet « Produits d'apport » de Fiche type d'apport).
 * Une règle de gestion s'écrit dans domain/rules/ (fonction pure, testée) et s'appelle ici ; elle lève une
 * BusinessError, traduite en statut HTTP par le filtre du socle.
 *
 * Règles d'origine (docs/origine/fiche_apport_type.md ; aucun identifiant de règle dans les documents) :
 * - Fiche type d'apport.AjouterModifier_Selection l. 64 : produit non vin lié à un type de vin → confirmation
 *   « Le produit sélectionné n'est pas un produit vin… / Ajouter le produit sans type de vin? », Oui → sans type de vin
 *   (composition-produits.ts : controlerProduitVin) ; à l'ajout d'une ligne ou au changement de sa clé.
 * - Fiche type d'apport.AjouterModifier_Selection (« Cette ligne existe déjà ») : pas deux lignes de même type de vin,
 *   produit et zone dans la composition d'un type d'apport (verifierLigneUnique).
 * - Fiche type d'apport.RADApres_Enregistrement : enregistrement de la composition (mises à jour, suppressions,
 *   créations) en une transaction (enregistrement-composition.ts) ; opération `enregistrerComposition`.
 * - Fiche type d'apport.Remplir_Table_Produits / CopierDepuis_Type : lecture de la composition d'un type d'apport
 *   (opération `composition`).
 * - Fiche type d'apport.AjouterModifier_Selection l. 978-984 : liste « Produit » de la sélection (produits-proposes.ts) ;
 *   catégorie « matière première » inconnue, filtre inactif (hypothèse du registre L2).
 * - Fiche type d'apport.Supprimer_Selection l. 31 : « Supprimer la ligne sélectionnée? » est posée par l'écran avant
 *   de retirer la ligne de la grille ; aucune écriture à ce moment (la suppression a lieu à l'enregistrement de la
 *   composition), la question reste à l'interface.
 * - Ajout, modification et suppression seulement en mode création ou modification de la fiche
 *   (gclFiche:sRenvoyerModeFenetre) : état de l'écran, sans équivalent serveur.
 */
@Injectable()
export class ApporttypeProduitZonevitiTypevinService {
  constructor(
    private readonly repository: ApporttypeProduitZonevitiTypevinRepository,
    private readonly produits: ProduitsLusPort,
    private readonly transaction: TransactionPort,
  ) {}

  list(): Promise<ApporttypeProduitZonevitiTypevin[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ApporttypeProduitZonevitiTypevin> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
    return row;
  }

  /** Ajout d'une ligne (AjouterModifier_Selection) : produit vin (confirmation : renvoyer sans type de vin), doublon. */
  async create(input: Partial<ApporttypeProduitZonevitiTypevin>): Promise<ApporttypeProduitZonevitiTypevin> {
    return this.repository.create(await this.controlerLigne(input));
  }

  /** Modification d'une ligne : les contrôles de la sélection s'appliquent si le type de vin, le produit ou la zone changent. */
  async update(id: string, input: Partial<ApporttypeProduitZonevitiTypevin>): Promise<ApporttypeProduitZonevitiTypevin> {
    const actuelle = await this.repository.findOne(id);
    if (!actuelle) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
    const fusionnee = { ...actuelle, ...input };
    const valeurs = cleModifiee(actuelle, fusionnee) ? await this.controlerLigne(fusionnee, id) : input;
    const row = await this.repository.update(id, valeurs);
    if (!row) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN ${id} introuvable`);
  }

  /** Remplir_Table_Produits / CopierDepuis_Type : lignes du type d'apport (aucune si l'identifiant est ≤ 0). */
  async composition(idApportType: number): Promise<ApporttypeProduitZonevitiTypevin[]> {
    if (idApportType <= 0) return [];
    return (await this.repository.findAll()).filter((ligne) => identifiantLie(ligne.IDAPPORT_TYPE) === idApportType);
  }

  /**
   * RADApres_Enregistrement : la composition saisie remplace celle du type d'apport, en une transaction. Les lignes
   * ajoutées ou changées repassent par les contrôles de la sélection ; `confirme` répond Oui à la question produit vin.
   */
  enregistrerComposition(idApportType: number, lignes: readonly Ligne[], confirme: boolean): Promise<ApporttypeProduitZonevitiTypevin[]> {
    return this.transaction.executer(async () => {
      const existantes = await this.composition(idApportType);
      const typesMLV = await this.typesMLV(lignesNouvelles(lignes, existantes));
      const plan = planifierComposition(idApportType, existantes, preparerComposition(lignes, existantes, typesMLV, confirme));
      for (const { id, valeurs } of plan.modifications) await this.repository.update(id, valeurs);
      for (const id of plan.suppressions) await this.repository.remove(id);
      for (const ligne of plan.creations) await this.repository.create(ligne);
      return this.composition(idApportType);
    });
  }

  /** Liste « Produit » de la sélection d'une ligne (AjouterModifier_Selection l. 978-984). */
  produitsProposes(): Promise<ProduitPropose[]> {
    return this.produits.proposes(CATEGORIE_PRODUIT_MATIERE_PREMIERE);
  }

  /** Contrôles de la sélection d'une ligne (sans confirmation : Oui = renvoyer la ligne sans type de vin). */
  private async controlerLigne(ligne: Ligne, idExclu?: string): Promise<Ligne> {
    const controlee = controlerProduitVin(ligne, await this.typeMLV(ligne), false);
    const autres = (await this.composition(identifiantLie(controlee.IDAPPORT_TYPE))).filter(
      (autre) => String(autre.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN) !== idExclu,
    );
    verifierLigneUnique(controlee, autres);
    return controlee;
  }

  /** TypeMLV du produit d'une ligne liée à un type de vin (seul cas où la règle produit vin le lit). */
  private async typeMLV(ligne: Ligne): Promise<string | undefined> {
    const idProduit = identifiantLie(ligne.IDPRODUITS);
    if (identifiantLie(ligne.IDTYPEVIN) <= 0 || idProduit <= 0) return undefined;
    return this.produits.typeMLV(idProduit);
  }

  private async typesMLV(lignes: readonly Ligne[]): Promise<Map<number, string>> {
    const types = new Map<number, string>();
    for (const ligne of lignes) {
      const type = await this.typeMLV(ligne);
      if (type !== undefined) types.set(identifiantLie(ligne.IDPRODUITS), type);
    }
    return types;
  }
}
