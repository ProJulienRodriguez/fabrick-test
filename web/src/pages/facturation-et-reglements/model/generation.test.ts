/*
 * Vérification des feux de la génération des préfactures (docs/origine/fen_generation_prefactures.md, controles_champs).
 * À reprendre : l'interface n'a pas de lanceur de tests : ce fichier est vérifié par les types ; `verifierGeneration()`
 * lève une erreur au premier cas faux.
 */
import { dateValide, feuxBloquants, feuxGeneration, visualisationPossible, type SaisieGeneration } from './generation';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const BASE: SaisieGeneration = { type: 2, dateGeneration: '2026-11-30', dateReglement: '', idTypeApport: 1, comptaParSite: false, visuOk: false, etats: [] };
const cles = (s: SaisieGeneration) => feuxGeneration(s).map((feu) => feu.cle).join(',');

export function verifierGeneration(): void {
  attendre(dateValide('2024-02-29') && !dateValide('2023-02-29') && !dateValide('30/11/2026'), 'DateValide');
  // Collectes, l. 205-220.
  attendre(cles({ ...BASE, type: 1 }) === 'PRODUIT_PAIEMENT_MANQUANT,DATE_REGLEMENT_MANQUANT,VISU_MANQUANT', 'collectes sans produit ni règlement');
  attendre(cles({ ...BASE, type: 1, idProduit: 4, paramMontantProduit: 2, dateReglement: '2026-12-15' }) === 'PRODUIT_PAIEMENT_PARAM_MONTANT,VISU_MANQUANT', 'produit Qté x PU');
  // Apports, l. 226-236.
  attendre(cles({ ...BASE, idTypeApport: undefined, comptaParSite: true }) === 'TYPE_APPORT_MANQUANT,SITE_APPORT_MANQUANT,VISU_MANQUANT', 'apports incomplets');
  attendre(cles({ ...BASE, dateGeneration: '' }) === 'DATE_MANQUANT,VISU_MANQUANT', 'date de génération');
  // Visualisation, l. 243-260.
  attendre(cles({ ...BASE, visuOk: true }) === 'PREFACTURE_MANQUANT', 'aucune préfacture');
  attendre(cles({ ...BASE, visuOk: true, etats: [2, 2] }) === 'PREFACTURE_TOUT_ERREUR', 'toutes en erreur');
  attendre(cles({ ...BASE, visuOk: true, etats: [0, 2] }) === 'PREFACTURE_ERREUR', 'une en erreur');
  attendre(cles({ ...BASE, visuOk: true, etats: [0, 1] }) === '', 'aucune erreur');
  // Debloquer_TousFeuxRouge : seul « Présence de préfactures en erreur » est débrayable (l. 254).
  const enErreur = feuxGeneration({ ...BASE, visuOk: true, etats: [0, 2] });
  attendre(feuxBloquants(enErreur, false).length === 1 && feuxBloquants(enErreur, true).length === 0, 'déverrouillage');
  attendre(feuxBloquants(feuxGeneration({ ...BASE, visuOk: true, etats: [2] }), true).length === 1, 'toutes en erreur non débrayable');
  // Visualiser..Grisé, l. 222 et l. 238.
  attendre(visualisationPossible(BASE) && !visualisationPossible({ ...BASE, idSite: 0, comptaParSite: true }), 'visualiser');
}
