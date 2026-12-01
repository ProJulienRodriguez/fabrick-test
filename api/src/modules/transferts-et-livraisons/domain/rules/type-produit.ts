/*
 * Valeurs de PRODUITS.TypeMLV (consigne de l'équipe, registre) : docs/origine/procedures-4.md l. 449-453
 * (bDegre_AP_Marcs / Lies / Vins / AutresLiquides / AutresSolides comparés à "M" / "L" / "V" / "F" / "S"), confirmé par
 * schema.sql (M et S calculés au poids) et fiche_contrat.md (V = vins). Le lien avec le nom exact de chaque constante
 * sTypeProduitMLVA_* est une déduction (déclaration non fournie).
 */
export const TYPE_MLV_MARCS = 'M';
export const TYPE_MLV_AUTRES_SOLIDE = 'S';
export const TYPE_MLV_AUTRES_FLUIDE = 'F';
export const TYPE_MLV_LIES = 'L';
export const TYPE_MLV_VINS = 'V';

/** SELON TypeMLV CAS sTypeProduitMLVA_AutresSolide, sTypeProduitMLVA_Marcs (pesé). */
export function estUnSolide(typeMLV: string): boolean {
  return typeMLV === TYPE_MLV_AUTRES_SOLIDE || typeMLV === TYPE_MLV_MARCS;
}

/** SELON TypeMLV CAS sTypeProduitMLVA_AutresFluide, sTypeProduitMLVA_Lies, sTypeProduitMLVA_Vins (en volume). */
export function estUnFluide(typeMLV: string): boolean {
  return typeMLV === TYPE_MLV_AUTRES_FLUIDE || typeMLV === TYPE_MLV_LIES || typeMLV === TYPE_MLV_VINS;
}

/**
 * Apports_Procedures.Renvoyer_Produit_Est_un_Liquide (procedures.md l. 64-67) :
 * PAS sTypeMLV DANS (Marcs, AutresSolide). Un type vide (produit introuvable) compte comme liquide, sens d'origine gardé.
 */
export function estUnLiquide(typeMLV: string): boolean {
  return !estUnSolide(typeMLV);
}
