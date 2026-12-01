import { Injectable } from '@nestjs/common';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import type { PiecesJointes } from '../domain/pieces-jointes';
import { piecesAAjouter, piecesASupprimer, piecesDeLEnregistrement, type PieceDeLaGrille } from '../domain/rules/pieces-jointes-liees';
import { PiecesJointesRepository } from './ports/pieces-jointes.repository';

/**
 * Fenêtre interne Interne gestion pieces jointes (docs/origine/fen_interne_gestion_pieces_jointes.md) :
 * - Charger_Pieces_Jointes : pièces de l'enregistrement lié (Table_Liee, IDEnreg_Liee), triées par nom de fichier.
 * - Enregistrer_Pieces_Jointes : la grille fait foi — pièces retirées supprimées, pièces ajoutées créées avec
 *   l'opérateur (Fonctions_Internes.sOperateur : l'utilisateur de la session, déduction).
 * Hors serveur : Ajouter (fSélecteur sur le poste, contrôle [DIA-R1] écarté : DECISIONS.md « Périmètre du lot L20 »),
 * Voir (LanceAppliAssociée sur le poste), date de modification et présence du fichier (fFichierExiste) : fichiers du
 * poste, relevant du composant local (DEC-15) ou de la gestion documentaire (DEC-19, jalon J9).
 */
@Injectable()
export class PiecesJointesLieesService {
  constructor(
    private readonly pieces: PiecesJointesRepository,
    private readonly transaction: TransactionPort,
  ) {}

  async lister(tableLiee: string, idEnregLiee: number): Promise<PiecesJointes[]> {
    return piecesDeLEnregistrement(await this.pieces.findAll(), tableLiee, idEnregLiee);
  }

  /** Enregistre la grille des pièces jointes de l'enregistrement lié ; rend les pièces enregistrées. */
  async enregistrer(tableLiee: string, idEnregLiee: number, grille: readonly PieceDeLaGrille[], operateur: string | undefined): Promise<PiecesJointes[]> {
    return this.transaction.executer(async () => {
      const enregistrees = await this.lister(tableLiee, idEnregLiee);
      for (const piece of piecesASupprimer(enregistrees, grille)) await this.pieces.remove(String(piece.IDPieces_Jointes));
      for (const piece of piecesAAjouter(enregistrees, grille)) {
        await this.pieces.create({
          Table_Liee: tableLiee,
          IDEnreg_Liee: idEnregLiee,
          Chemin_Partiel: piece.Chemin_Partiel,
          Nom_Fichier: piece.Fichier,
          Operateur: operateur ?? '',
        });
      }
      return this.lister(tableLiee, idEnregLiee);
    });
  }
}
