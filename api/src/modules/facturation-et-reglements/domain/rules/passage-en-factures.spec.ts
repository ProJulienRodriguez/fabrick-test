import { BusinessError } from '../../../../core/errors/business-error';
import type { PrefactureAFacturer } from '../prefacture-a-facturer';
import type { Feu } from './controle-prefacture';
import {
  MESSAGE_ANOMALIES,
  MESSAGE_AUCUNE_PREFACTURE,
  montantDeuxDecimales,
  questionPassageEnFactures,
  rejetFin,
  rejetsDePrefacture,
  verifierAucunRejet,
  verifierSelectionNonVide,
} from './passage-en-factures';

const prefacture = (ht: number, tva: number, ttc: number): PrefactureAFacturer => ({
  IDPREFACTURES_ENTETES: 1,
  NUM_PREFACTURE: 'PF1',
  TYPE: 1,
  CAMPAGNE: 2025,
  DATE_PREFACTURE: '2025-09-01',
  IDAPPORTEURS: 1,
  MONTANT_HT: ht,
  MONTANT_TVA: tva,
  MONTANT_TTC: ttc,
  nombreLignes: 1,
  detailsTva: [],
  MONTANT_COLLECTE: 0,
  IDPREFACTURES_ENTETES_COLLECTE: 0,
});

const rouge: Feu = { cle: 'Pas_De_CAMPAGNE', niveau: 2, message: 'Campagne non renseignée' };
const orange: Feu = { cle: 'Prefacture_Montant_TTC_0', niveau: 1, message: 'Montant TTC à 0' };

describe('Passage des préfactures en factures (CO-FA-02)', () => {
  it('[COM-R206] aucune préfacture sélectionnée : « Aucune Préfacture ne correspond à la sélection »', () => {
    expect(() => verifierSelectionNonVide([])).toThrow(new BusinessError('invalid', MESSAGE_AUCUNE_PREFACTURE));
    expect(() => verifierSelectionNonVide([prefacture(1, 0, 1)])).not.toThrow();
  });

  it('[COM-R202] la question donne le nombre de préfactures et les totaux H.T, T.V.A et T.T.C à deux décimales', () => {
    expect(questionPassageEnFactures([prefacture(1000.5, 200.1, 1200.6), prefacture(234.25, 46.85, 281.1)])).toBe(
      'Confirmez-vous le passage de 2 préfactures en factures ? Total H.T=    1 234,75 € Total T.V.A= 246,95 € Total T.T.C= 1 481,70 €',
    );
    expect(montantDeuxDecimales(-1234567.5)).toBe('-1 234 567,50');
  });

  it('[COM-R203] chaque feu rouge d’une préfacture donne un rejet « Préfacture N ° … » suivi du message', () => {
    expect(rejetsDePrefacture('PF7', [rouge, orange], false)).toEqual(['Préfacture N ° PF7\nCampagne non renseignée']);
    expect(rejetsDePrefacture('PF7', [orange], false)).toEqual([]);
  });

  it('[COM-R204] une préfacture sans feu rouge mais déjà facturée donne le rejet « … déjà facturée »', () => {
    expect(rejetsDePrefacture('PF7', [], true)).toEqual(['Préfacture N ° PF7 déjà facturée']);
  });

  it('[COM-R205] un rejet annule tout le traitement avec « Présence d’anomalie(s)… Traitement annulé. »', () => {
    expect(() => verifierAucunRejet([])).not.toThrow();
    try {
      verifierAucunRejet(['Préfacture N ° PF7 déjà facturée']);
      throw new Error('refus attendu');
    } catch (e) {
      expect(e).toBeInstanceOf(BusinessError);
      expect((e as BusinessError).category).toBe('invalid');
      expect((e as BusinessError).message).toBe(`${MESSAGE_ANOMALIES}\n\nPréfacture N ° PF7 déjà facturée`);
    }
  });

  it('[COM-R41] RejetFin : faux dès qu’il y a un rejet (état des rejets produit), vrai sans rejet', () => {
    expect(rejetFin([])).toBe(true);
    expect(rejetFin(['Préfacture N ° PF7 déjà facturée'])).toBe(false);
  });
});
