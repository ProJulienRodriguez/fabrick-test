import type { QueryResultRow } from 'pg';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { ProduitsLusPort } from '../../application/ports/produits-lus.port';
import { produitsProposes, type ProduitDouaneLu, type ProduitLu, type ProduitPropose } from '../../domain/rules/produits-proposes';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

/** PRODUITS et PRODUITS_DOUANES lus sur la base (DEC-04) ; le SQL reproduit domain/rules/produits-proposes.ts. */
export class ProduitsLusSurBase extends ProduitsLusPort {
  async typeMLV(idProduit: number): Promise<string | undefined> {
    const lignes = await lire<{ TypeMLV: string | null }>(
      'SELECT "TypeMLV" FROM "PRODUITS" WHERE "IDPRODUITS" = $1 LIMIT 1',
      [idProduit],
      'PRODUITS',
    );
    return lignes.length === 0 ? undefined : (lignes[0].TypeMLV ?? '');
  }

  async proposes(categorieMatierePremiere: number | undefined): Promise<ProduitPropose[]> {
    const lignes = await lire<ProduitPropose>(
      `SELECT p."IDPRODUITS" AS "IDPRODUITS", COALESCE(p."CODE_PRODUIT", '') AS "CODE_PRODUIT",
         COALESCE(p."LIBELLE", '') AS "LIBELLE", p."TypeMLV" AS "TypeMLV"
       FROM "PRODUITS" p
       JOIN "PRODUITS_DOUANES" d ON d."IDPRODUITS_DOUANES" = p."IDPRODUITS_DOUANES"
       WHERE ($1::integer IS NULL OR d."ID_CATEGORIE_PRODUIT" = $1)
         AND p."TypeMLV" <> '' AND COALESCE(p."ESTINACTIF", FALSE) = FALSE
       ORDER BY p."LIBELLE", p."IDPRODUITS"`,
      [categorieMatierePremiere ?? null],
      'PRODUITS',
    );
    return lignes.map((ligne) => ({ ...ligne, IDPRODUITS: Number(ligne.IDPRODUITS) }));
  }
}

/** Lectures en mémoire : démarrage sans base et tests (produits et produits douane fournis, aucun par défaut). */
export class ProduitsLusEnMemoire extends ProduitsLusPort {
  constructor(
    private readonly produits: readonly ProduitLu[] = [],
    private readonly douanes: readonly ProduitDouaneLu[] = [],
  ) {
    super();
  }

  async typeMLV(idProduit: number): Promise<string | undefined> {
    const produit = this.produits.find((p) => p.IDPRODUITS === idProduit);
    return produit === undefined ? undefined : (produit.TypeMLV ?? '');
  }

  async proposes(categorieMatierePremiere: number | undefined): Promise<ProduitPropose[]> {
    return produitsProposes(this.produits, this.douanes, categorieMatierePremiere);
  }
}
