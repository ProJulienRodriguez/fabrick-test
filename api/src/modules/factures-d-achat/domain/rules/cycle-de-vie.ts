import type { EtapeCycleDeVie } from '../facture-achat';

/*
 * Règles d'origine du cycle de vie d'une facture d'achat (docs/origine/procedures.md et fenachat_traitement_facture.md) :
 * - Gestion_Achat.GFA_Renvoi_Cycle_De_Vie_Facture : étapes lues (name, reason, statusAt → date).
 *   À reprendre : le libellé de l'étape remplace son nom quand il figure dans Enum_Statut_Facture (Nom → Valeur) ;
 *   les valeurs de cette énumération ne sont pas dans les documents fournis : le nom Bee-Fact est gardé tel quel.
 * - Gestion_Achat.GFA_Enleve_Mouvement_Sur_Cycle_De_Vie : enlève les étapes dont le nom contient le mouvement.
 * - Gestion_Achat.GFA_Filtre_Cycle_De_Vie_Sur_Mouvement : ne garde que les étapes dont le nom contient le mouvement.
 * - Traitement factures d'achat.Renvoi_Dernier_Cycle_De_Vie : colonne CYCLE_DE_VIE = dernière étape, entrées en bannette exclues.
 */

/** Mouvement d'entrée en bannette, retiré du cycle de vie de la facture et seul gardé pour celui de la bannette. */
export const MOUVEMENT_ENTREE_BANNETTE = 'app_box_entered';

type Objet = Record<string, unknown>;
const texte = (valeur: unknown): string => (valeur === undefined || valeur === null ? '' : String(valeur));

/** JCycleDeVie (tableau InvoiceStatusOutput) → étapes ; ChaîneVersDate(statusAt, maskDateInternet) : partie date. */
export function lireCycleDeVie(contenu: unknown): EtapeCycleDeVie[] {
  if (!Array.isArray(contenu)) return [];
  return contenu.map((element) => {
    const ligne = (element !== null && typeof element === 'object' ? element : {}) as Objet;
    return { nom: texte(ligne.name), motif: texte(ligne.reason), date: texte(ligne.statusAt).slice(0, 10) };
  });
}

/** GFA_Enleve_Mouvement_Sur_Cycle_De_Vie : SansEspace(mouvement) vide → rien n'est enlevé. */
export function enleverMouvement(etapes: readonly EtapeCycleDeVie[], mouvement: string): EtapeCycleDeVie[] {
  const cherche = mouvement.trim();
  if (cherche === '') return [...etapes];
  return etapes.filter((e) => !e.nom.includes(cherche));
}

/** GFA_Filtre_Cycle_De_Vie_Sur_Mouvement : SansEspace(mouvement) vide → tout est gardé. */
export function filtrerSurMouvement(etapes: readonly EtapeCycleDeVie[], mouvement: string): EtapeCycleDeVie[] {
  const cherche = mouvement.trim();
  if (cherche === '') return [...etapes];
  return etapes.filter((e) => e.nom.includes(cherche));
}

/**
 * Renvoi_Dernier_Cycle_De_Vie : nom (sans espace en tête ni en fin) de la dernière étape une fois les entrées en bannette
 * enlevées ; '' si la facture n'a pas de cycle de vie. Une liste vide après retrait renvoie aussi '' (à l'origine,
 * l'indice 0 du tableau serait lu : écart signalé au rapport).
 */
export function dernierCycleDeVie(etapes: readonly EtapeCycleDeVie[] | undefined): string {
  if (etapes === undefined || etapes.length === 0) return '';
  const restantes = enleverMouvement(etapes, MOUVEMENT_ENTREE_BANNETTE);
  return restantes.length === 0 ? '' : restantes[restantes.length - 1].nom.trim();
}
