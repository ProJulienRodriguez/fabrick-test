import { exigerConfirmationRepartition, feuxRougesRepartition, QUESTION_REPARTITION, verifierFeuxRepartition } from './repartition-cave-groupement';

const groupe = { sel: true, libelleSite: 'Site essai', raisonSociale: 'Cave essai', idTransporteurs: 1 };

describe('Répartition Cave/Groupement (controles_champs, RAD_VALIDE)', () => {
  it('[APP-R46] type d’apport non sélectionné : feu rouge, validation interdite', () => {
    expect(() => verifierFeuxRepartition({ IDAPPORT_TYPE: 0, typeRepartition: 0, groupements: [groupe] })).toThrow(
      expect.objectContaining({ category: 'invalid', message: "Type d'apport non sélectionné" }),
    );
  });

  it('[APP-R46] aucun ticket valide sur un groupement : feu rouge', () => {
    expect(feuxRougesRepartition({ IDAPPORT_TYPE: 1, typeRepartition: 0, groupements: [] })).toEqual([
      'Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition',
    ]);
  });

  it('[APP-R46] groupement sélectionné sans transporteur en répartition par transporteur : feu rouge', () => {
    expect(feuxRougesRepartition({ IDAPPORT_TYPE: 1, typeRepartition: 0, groupements: [{ ...groupe, idTransporteurs: 0 }] })).toEqual([
      "Site : 'Site essai' Groupement/Cave : 'Cave essai transporteur non affecté",
    ]);
    expect(feuxRougesRepartition({ IDAPPORT_TYPE: 1, typeRepartition: 1, groupements: [{ ...groupe, idTransporteurs: 0 }] })).toEqual([]);
  });

  it('[APP-R46] aucun groupement sélectionné : feu rouge', () => {
    expect(feuxRougesRepartition({ IDAPPORT_TYPE: 1, typeRepartition: 0, groupements: [{ ...groupe, sel: false }] })).toEqual([
      "Aucun Groupement/Cave n'a été sélectionné",
    ]);
  });

  it('[APP-R46] saisie complète : aucun feu rouge', () => {
    expect(() => verifierFeuxRepartition({ IDAPPORT_TYPE: 1, typeRepartition: 0, groupements: [groupe] })).not.toThrow();
  });

  it('[APP-R47] la génération exige la confirmation d’origine', () => {
    expect(() => exigerConfirmationRepartition(false)).toThrow(expect.objectContaining({ code: 'confirmation_requise', message: QUESTION_REPARTITION }));
  });
});
