import { comparer } from '../../../../core/persistence/lecture';
import type { PiecesJointes } from '../pieces-jointes';

/*
 * Interne gestion pieces jointes : Charger_Pieces_Jointes et Enregistrer_Pieces_Jointes
 * (docs/origine/fen_interne_gestion_pieces_jointes.md l. 22-185).
 */

/** Pièce jointe présente dans la grille (Table_Piece_Jointe) : IDPieceJointe = 0 pour une pièce ajoutée. */
export interface PieceDeLaGrille {
  IDPieceJointe: number;
  Chemin_Partiel: string;
  Fichier: string;
}

/**
 * Égalité souple « ~= » de WLanguage : sans tenir compte de la casse ni des espaces de début et de fin
 * (déduction d'après la documentation du langage, à confirmer par l'expert WinDev).
 */
function egalSouple(a: string | undefined, b: string | undefined): boolean {
  return (a ?? '').trim().toLocaleUpperCase('fr') === (b ?? '').trim().toLocaleUpperCase('fr');
}

const memePiece = (p: PiecesJointes, chemin: string, fichier: string): boolean => egalSouple(p.Chemin_Partiel, chemin) && egalSouple(p.Nom_Fichier, fichier);

/** Charger_Pieces_Jointes : Select * From Pieces_Jointes Where Table_Liee = t And IDEnreg_Liee = id Order By Nom_Fichier. */
export function piecesDeLEnregistrement(pieces: readonly PiecesJointes[], tableLiee: string, idEnregLiee: number): PiecesJointes[] {
  const liees = pieces.filter((p) => p.Table_Liee === tableLiee && Number(p.IDEnreg_Liee ?? 0) === idEnregLiee);
  return [...liees].sort((a, b) => comparer(a.Nom_Fichier, b.Nom_Fichier));
}

/**
 * Enregistrer_Pieces_Jointes : « dans un premier temps on supprime les pieces qui ne sont plus associé » — une pièce
 * enregistrée dont (Chemin_Partiel, Nom_Fichier) n'est plus dans la grille est supprimée.
 */
export function piecesASupprimer(enregistrees: readonly PiecesJointes[], grille: readonly PieceDeLaGrille[]): PiecesJointes[] {
  return enregistrees.filter((p) => !grille.some((g) => egalSouple(g.Chemin_Partiel, p.Chemin_Partiel) && egalSouple(g.Fichier, p.Nom_Fichier)));
}

/**
 * Enregistrer_Pieces_Jointes : « maintenant on ajoute ceux qui ont été ajoutés » — une ligne de la grille avec
 * IDPieceJointe = 0 est ajoutée si elle n'est pas déjà enregistrée (« pour eviter erreur doublon »).
 * Déduction : l'origine cherche le doublon avec FicTemp.Table_Liee et FicTemp.IDEnreg_Liee (dernière ligne lue) ;
 * la cible le cherche sur l'enregistrement lié lui-même.
 */
export function piecesAAjouter(enregistrees: readonly PiecesJointes[], grille: readonly PieceDeLaGrille[]): PieceDeLaGrille[] {
  return grille.filter((g) => g.IDPieceJointe === 0 && !enregistrees.some((p) => memePiece(p, g.Chemin_Partiel, g.Fichier)));
}
