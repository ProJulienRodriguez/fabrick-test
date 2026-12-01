import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { InMemoryPiecesJointesRepository } from '../infrastructure/persistence/pieces-jointes.repository';
import { PiecesJointesLieesService } from './pieces-jointes-liees.service';

async function preparer() {
  const pieces = new InMemoryPiecesJointesRepository();
  await pieces.create({ IDPieces_Jointes: 100, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'contrat.pdf', Operateur: 'essai' });
  await pieces.create({ IDPieces_Jointes: 101, Table_Liee: 'APPORTEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Contrats', Nom_Fichier: 'avenant.pdf', Operateur: 'essai' });
  await pieces.create({ IDPieces_Jointes: 102, Table_Liee: 'FOURNISSEURS', IDEnreg_Liee: 100, Chemin_Partiel: 'Achats', Nom_Fichier: 'devis.pdf', Operateur: 'essai' });
  return { pieces, service: new PiecesJointesLieesService(pieces, new TransactionEnMemoire()) };
}

describe('PiecesJointesLieesService (fenêtre interne Fen_Interne_Gestion_Pieces_Jointes)', () => {
  it('liste les pièces de la base de l’enregistrement lié, par nom de fichier', async () => {
    const { service } = await preparer();
    expect((await service.lister('APPORTEURS', 100)).map((p) => p.Nom_Fichier)).toEqual(['avenant.pdf', 'contrat.pdf']);
  });

  it('enregistre la grille : pièce retirée supprimée, pièce ajoutée créée avec l’opérateur de la session', async () => {
    const { service, pieces } = await preparer();
    const resultat = await service.enregistrer(
      'APPORTEURS',
      100,
      [
        { IDPieceJointe: 100, Chemin_Partiel: 'Contrats', Fichier: 'contrat.pdf' },
        { IDPieceJointe: 0, Chemin_Partiel: 'Contrats', Fichier: 'bilan.pdf' },
      ],
      'utilisateur.a',
    );
    expect(resultat.map((p) => [p.Nom_Fichier, p.Operateur])).toEqual([
      ['bilan.pdf', 'utilisateur.a'],
      ['contrat.pdf', 'essai'],
    ]);
    expect(await pieces.findOne('101')).toBeUndefined();
    expect(await pieces.findOne('102')).toBeDefined();
  });
});
