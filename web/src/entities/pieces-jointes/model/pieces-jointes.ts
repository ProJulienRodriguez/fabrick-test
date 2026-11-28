/** Table d'origine Pieces_Jointes : une ligne, telle que l'API la renvoie (/pieces_jointes). */
export interface PiecesJointes {
  IDPieces_Jointes?: number;
  Table_Liee?: string;
  IDEnreg_Liee?: number;
  Chemin_Partiel?: string;
  Nom_Fichier?: string;
  DateMaj?: string;
  Operateur?: string;
}
