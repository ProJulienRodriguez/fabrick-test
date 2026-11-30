import type { PrefactureAFacturer } from '../prefacture-a-facturer';
import {
  controlerPrefacture,
  dateValide,
  etatDesFeux,
  MESSAGES_CONTROLE_PREFACTURE,
  messageMontantCollecte,
  type ContexteControlePrefacture,
  type TypesPrefacture,
} from './controle-prefacture';

/** Valeurs de nTypeFacture_* (application/types-prefacture.ts : 1, 2, 3 d'après l'origine, 4 par hypothèse). */
const TYPES: TypesPrefacture = { collecte: 1, apport: 2, manuel: 3, regroupement: 4 };

const valide = (modif: Partial<PrefactureAFacturer> = {}): PrefactureAFacturer => ({
  IDPREFACTURES_ENTETES: 100,
  NUM_PREFACTURE: 'PF0000100',
  TYPE: TYPES.manuel,
  CAMPAGNE: 2025,
  DATE_PREFACTURE: '2025-09-15',
  IDAPPORTEURS: 100,
  MONTANT_HT: 100,
  MONTANT_TVA: 20,
  MONTANT_TTC: 120,
  nombreLignes: 1,
  detailsTva: [{ IDTVA_TAUX: 100, TVA_TAUX: 20 }],
  MONTANT_COLLECTE: 0,
  IDPREFACTURES_ENTETES_COLLECTE: 0,
  ...modif,
});

const contexte = (modif: Partial<ContexteControlePrefacture> = {}): ContexteControlePrefacture => ({
  types: TYPES,
  tauxEnVigueur: new Map([[100, 20]]),
  estFacture: false,
  factureEnBase: false,
  ...modif,
});

const messages = (p: PrefactureAFacturer, ctx = contexte()): string[] => controlerPrefacture(p, ctx).map((f) => f.message);

describe('Controle_Prefacture (règles pures)', () => {
  it('une préfacture complète n’allume aucun feu (état OK)', () => {
    const feux = controlerPrefacture(valide(), contexte());
    expect(feux).toEqual([]);
    expect(etatDesFeux(feux)).toBe('OK');
  });

  it('[COM-R294] un type hors des quatre types de préfacture allume le feu rouge « Type de préfacture non renseigné »', () => {
    expect(controlerPrefacture(valide({ TYPE: 0 }), contexte())).toEqual([
      { cle: 'Pas_De_TYPE', niveau: 2, message: MESSAGES_CONTROLE_PREFACTURE.type },
    ]);
    for (const type of [1, 2, 3, 4]) expect(messages(valide({ TYPE: type }))).toEqual([]);
    expect(messages(valide({ TYPE: 5 }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.type]);
  });

  it('[COM-R295] une campagne à 0 allume « Campagne non renseignée »', () => {
    expect(messages(valide({ CAMPAGNE: 0 }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.campagne]);
  });

  it('[COM-R296] une date vide ou impossible allume « Date de préfacture non renseignée »', () => {
    expect(messages(valide({ DATE_PREFACTURE: '' }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.date]);
    expect(messages(valide({ DATE_PREFACTURE: '2025-02-30' }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.date]);
    expect(dateValide('2024-02-29')).toBe(true);
    expect(dateValide('2025-02-29')).toBe(false);
  });

  it('[COM-R297] un apporteur à 0 allume « Apporteur non renseigné »', () => {
    expect(messages(valide({ IDAPPORTEURS: 0 }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.apporteur]);
  });

  it('[COM-R298] une préfacture sans ligne allume « Aucune ligne de produit dans la préfacture »', () => {
    expect(messages(valide({ nombreLignes: 0 }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.lignes]);
  });

  it('[COM-R299] un taux d’éclaté TVA différent ou introuvable allume le feu rouge, sauf si la préfacture est facturée', () => {
    expect(messages(valide({ detailsTva: [{ IDTVA_TAUX: 100, TVA_TAUX: 19.6 }] }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.tva]);
    expect(messages(valide({ detailsTva: [{ IDTVA_TAUX: 999, TVA_TAUX: 20 }] }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.tva]);
    const deuxKo = valide({ detailsTva: [{ IDTVA_TAUX: 998, TVA_TAUX: 5 }, { IDTVA_TAUX: 999, TVA_TAUX: 10 }] });
    expect(controlerPrefacture(deuxKo, contexte())).toHaveLength(1);
    expect(messages(valide({ detailsTva: [{ IDTVA_TAUX: 100, TVA_TAUX: 19.6 }] }), contexte({ estFacture: true }))).toEqual([]);
  });

  it('[COM-R300] un montant TTC à 0 allume le feu orange « Montant TTC à 0 » (état Orange)', () => {
    const feux = controlerPrefacture(valide({ MONTANT_TTC: 0 }), contexte());
    expect(feux).toEqual([{ cle: 'Prefacture_Montant_TTC_0', niveau: 1, message: 'Montant TTC à 0' }]);
    expect(etatDesFeux(feux)).toBe('Orange');
  });

  it('[COM-R301] une préfacture de collecte en création dont le HT diffère du montant collecte allume un feu orange', () => {
    const collecte = valide({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, MONTANT_HT: 100, MONTANT_COLLECTE: 90 });
    expect(controlerPrefacture(collecte, contexte())).toEqual([
      { cle: 'Prefacture_Montant_HT_COLLECTE', niveau: 1, message: messageMontantCollecte(100, 90) },
    ]);
    expect(messageMontantCollecte(100, 90)).toBe('Montant HT (100) différent du montant collecte (90)');
    expect(messages({ ...collecte, MONTANT_COLLECTE: 100 })).toEqual([]);
    expect(messages({ ...collecte, MONTANT_COLLECTE: 0 })).toEqual([]);
    expect(messages({ ...collecte, IDPREFACTURES_ENTETES: 5 })).toEqual([]);
    expect(messages({ ...collecte, TYPE: TYPES.apport })).toEqual([]);
  });

  it('[COM-R302] une préfacture de collecte en création dont la collecte a déjà une préfacture allume un feu orange', () => {
    const collecte = valide({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, IDPREFACTURES_ENTETES_COLLECTE: 7 });
    expect(messages(collecte)).toEqual([MESSAGES_CONTROLE_PREFACTURE.collecteDejaPrefacturee]);
    expect(messages({ ...collecte, IDPREFACTURES_ENTETES: 1 })).toEqual([]);
  });

  it('[COM-R303] une préfacture enregistrée, non chargée comme facturée mais facturée en base, allume le feu rouge', () => {
    expect(messages(valide(), contexte({ factureEnBase: true }))).toEqual([MESSAGES_CONTROLE_PREFACTURE.dejaFacturee]);
    expect(messages(valide(), contexte({ factureEnBase: true, estFacture: true }))).toEqual([]);
    expect(messages(valide({ IDPREFACTURES_ENTETES: 0 }), contexte({ factureEnBase: true }))).toEqual([]);
  });

  it('un feu rouge l’emporte sur un feu orange (état Rouge)', () => {
    expect(etatDesFeux(controlerPrefacture(valide({ MONTANT_TTC: 0, CAMPAGNE: 0 }), contexte()))).toBe('Rouge');
  });
});
