import { BusinessError } from '../../../../core/errors/business-error';
import {
  factureAImporter,
  facturesADeplacer,
  MESSAGE_AUCUNE_FACTURE_A_IMPORTER,
  MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER,
  messageApplicationStatut,
  messageDeplacement,
} from './selection-factures';

describe('Sélection des factures d’achat (FENACHAT_Traitement_Facture)', () => {
  it('[Btn_Importer.Clic l. 2] sans facture sélectionnée, l’import est refusé : « Veuillez sélectionner une facture à importer. »', () => {
    expect(() => factureAImporter([])).toThrow(new BusinessError('invalid', MESSAGE_AUCUNE_FACTURE_A_IMPORTER));
  });

  it('[Btn_Importer.Clic l. 6] plus d’une facture sélectionnée est refusé : « Vous ne pouvez importer qu’une facture à la fois. »', () => {
    expect(() => factureAImporter(['a', 'b'])).toThrow(new BusinessError('invalid', MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER));
    expect(MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER).toBe("Vous ne pouvez importer qu'une facture à la fois.\nVeuillez modifier votre sélection.");
  });

  it('[Btn_Importer.Clic] une seule facture sélectionnée est importée (borne : exactement une)', () => {
    expect(factureAImporter(['a'])).toBe('a');
  });

  it('[Facture_Deplace_Vers_Bannette] une facture déjà dans la bannette cible n’est pas déplacée', () => {
    const selection = [
      { uuid: 'f1', numero: 'FA-1', uuidBannette: 'b1' },
      { uuid: 'f2', numero: 'FA-2', uuidBannette: ' b2 ' },
    ];
    expect(facturesADeplacer(selection, 'b2').map((f) => f.uuid)).toEqual(['f1']);
  });

  it('[Facture_Deplace_Vers_Bannette] le message liste les numéros déplacés, et rien sans facture déplacée', () => {
    expect(messageDeplacement([{ uuid: 'f1', numero: 'FA-1' }, { uuid: 'f3', numero: 'FA-3' }])).toBe(
      'La demande de déplacement des factures FA-1 - FA-3 a été envoyée.',
    );
    expect(messageDeplacement([])).toBeUndefined();
  });

  it('[Facture_Applique_Statut] le message liste les numéros des factures, et rien sans facture', () => {
    expect(messageApplicationStatut([{ uuid: 'f1', numero: 'FA-1' }])).toBe(
      "La demande d'application de statut pour les factures FA-1 a été envoyée.",
    );
    expect(messageApplicationStatut([])).toBeUndefined();
  });
});
