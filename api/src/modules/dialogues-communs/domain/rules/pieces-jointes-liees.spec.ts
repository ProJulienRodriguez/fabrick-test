import type { PiecesJointes } from '../pieces-jointes';
import { piecesAAjouter, piecesASupprimer, piecesDeLEnregistrement } from './pieces-jointes-liees';

const pieces: PiecesJointes[] = [
  { IDPieces_Jointes: 100, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'b-contrat.pdf' },
  { IDPieces_Jointes: 101, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'a-avenant.pdf' },
  { IDPieces_Jointes: 102, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 101, Chemin_Partiel: 'Contrats', Nom_Fichier: 'autre.pdf' },
];

describe('interne-gestion-pieces-jointes', () => {
  it('Charger_Pieces_Jointes : pièces de l’enregistrement lié, triées par nom de fichier', () => {
    expect(piecesDeLEnregistrement(pieces, 'APPORTEURS', 100).map((p) => p.IDPieces_Jointes)).toEqual([101, 100]);
  });

  it('Enregistrer_Pieces_Jointes : supprime les pièces retirées de la grille (comparaison souple ~=)', () => {
    const grille = [{ IDPieceJointe: 100, Chemin_Partiel: 'CONTRATS ', Fichier: 'B-CONTRAT.PDF' }];
    expect(piecesASupprimer(piecesDeLEnregistrement(pieces, 'APPORTEURS', 100), grille).map((p) => p.IDPieces_Jointes)).toEqual([101]);
  });

  it('Enregistrer_Pieces_Jointes : ajoute les pièces nouvelles sans créer de doublon', () => {
    const enregistrees = piecesDeLEnregistrement(pieces, 'APPORTEURS', 100);
    const grille = [
      { IDPieceJointe: 0, Chemin_Partiel: 'Contrats', Fichier: 'nouveau.pdf' },
      { IDPieceJointe: 0, Chemin_Partiel: 'Contrats', Fichier: 'a-avenant.pdf' },
    ];
    expect(piecesAAjouter(enregistrees, grille).map((p) => p.Fichier)).toEqual(['nouveau.pdf']);
  });
});
