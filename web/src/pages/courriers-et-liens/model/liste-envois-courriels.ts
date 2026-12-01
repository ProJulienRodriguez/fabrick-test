/*
 * Liste des envois de courriels (docs/origine/table_emailing_entete.md : Ouvre_Fiche, Supprimer, Garder,
 * ToutVoir, BtnOK) : sélection des lignes, tri, filtres de la recherche et messages d'origine.
 */
import type { EmailingEntete } from '../../../entities/emailing-entete';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const MESSAGE_AUCUNE_LIGNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste ». */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Message d'origine du refus de suppression (faute d'origine conservée). */
export const MESSAGE_SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SELECTION_LONGUE = 1000;

/** Règle d'origine : [COU-R3] 1000 lignes ou plus (borne incluse) → question. */
export function demandeConfirmationSelectionLongue(nombre: number): boolean {
  return nombre >= SEUIL_SELECTION_LONGUE;
}

/** Question d'origine d'Ouvre_Fiche pour `nombre` fiches sélectionnées. */
export function questionSelectionLongue(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Puces de statut de la recherche. */
export type FiltreStatut = 'tous' | 'envoyes' | 'attente' | 'erreur';

function nombreDe(valeur: unknown): number {
  return Number(valeur ?? 0);
}

/**
 * Du plus récent au plus ancien : DATE, puis HEURE, puis identifiant décroissants. Déduction : la légende de
 * la maquette le dit ; l'ordre de la requête d'origine n'est pas dans les documents.
 */
export function trierEnvois(lignes: readonly EmailingEntete[]): EmailingEntete[] {
  return [...lignes].sort((a, b) => {
    const date = (b.DATE ?? '').localeCompare(a.DATE ?? '');
    if (date !== 0) return date;
    const heure = (b.HEURE ?? '').localeCompare(a.HEURE ?? '');
    if (heure !== 0) return heure;
    return nombreDe(b.IDEMAILING_ENTETE) - nombreDe(a.IDEMAILING_ENTETE);
  });
}

/** Déduction (CONTRAT-LOT.md) : « Envoyés » = statut « Envoi réussi… », « En erreur » = « Envoi échoué… », « En attente » = vide. */
export function correspondAuStatut(statut: string | undefined, filtre: FiltreStatut): boolean {
  const valeur = (statut ?? '').trim();
  if (filtre === 'envoyes') return valeur.startsWith('Envoi réussi');
  if (filtre === 'erreur') return valeur.startsWith('Envoi échoué');
  if (filtre === 'attente') return valeur === '';
  return true;
}

/** Recherche dans LIBELLE et OBJETDUMAIL, sans tenir compte de la casse, puis puce de statut. */
export function filtrerEnvois(lignes: readonly EmailingEntete[], recherche: string, statut: FiltreStatut): EmailingEntete[] {
  const terme = recherche.trim().toLowerCase();
  return lignes.filter((ligne) => {
    const trouve = terme === '' || `${ligne.LIBELLE ?? ''} ${ligne.OBJETDUMAIL ?? ''}`.toLowerCase().includes(terme);
    return trouve && correspondAuStatut(ligne.STATUTENVOI, statut);
  });
}

/** Ton du badge de statut : succès, alerte (« partiellement ») ou danger. */
export function tonStatut(statut: string | undefined): 'succes' | 'alerte' | 'danger' | undefined {
  const valeur = statut ?? '';
  if (valeur.startsWith('Envoi échoué')) return 'danger';
  if (valeur.startsWith('Envoi réussi')) return valeur.includes('partiellement') ? 'alerte' : 'succes';
  return valeur.includes('partiellement') ? 'alerte' : undefined;
}

/**
 * Sélection d'une table multisélection WinDev : un clic sélectionne la seule ligne cliquée ; Ctrl+clic
 * ajoute la ligne à la sélection ou l'en retire.
 */
export function basculerSelection(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants sélectionnés, dans l'ordre de la table (Genere_Filtre parcourt la sélection de 1 à n). */
export function selectionDansLOrdre<L>(lignes: readonly L[], selection: readonly number[], id: (ligne: L) => number | undefined): number[] {
  return lignes.map(id).filter((valeur): valeur is number => valeur !== undefined && selection.includes(valeur));
}
