import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import type { ApportTransfert } from '../apport-transfert';
import {
  arrondi,
  type ContexteProduit,
  MESSAGE_ALCP_OBLIGATOIRE,
  MESSAGE_DEGRE_OBLIGATOIRE,
  MESSAGE_POIDS_OBLIGATOIRE,
  MESSAGE_POIDS_SUPERIEUR,
  MESSAGE_PRODUIT_NON_AUTORISE,
  MESSAGE_VOLUME_OBLIGATOIRE,
  MESSAGE_VOLUME_SUPERIEUR,
  dateHeureValide,
  feuxDuTransfert,
  MESSAGE_ACCOMPAGNEMENT_ABSENT,
  MESSAGE_DATE_INCORRECTE,
  MESSAGE_LIBELLE_OBLIGATOIRE,
  MESSAGE_PRODUIT_OBLIGATOIRE,
  MESSAGE_SITE_DESTINATION_OBLIGATOIRE,
  MESSAGE_SITE_ORIGINE_OBLIGATOIRE,
  MESSAGE_SITES_IDENTIQUES,
  MESSAGE_TIMBRE_ABSENT,
  MESSAGE_TYPE_APPORT_OBLIGATOIRE,
  NIVEAU_ORANGE,
  NIVEAU_ROUGE,
  verifierTransfert,
} from './controle-transfert';

const valide: Partial<ApportTransfert> = {
  LIBELLE: 'Transfert d’apports de Marc du 14/03/2025',
  IDAPPORT_TYPE: 1,
  DATE_MVT: '2025-03-14T10:30:00',
  IDSITES_DISTILLERIES_ORIGINE: 1,
  IDSITES_DISTILLERIES_DESTINATION: 2,
  IDPRODUITS: 1,
  NUM_TIMBRE: 'TIMBRE-1',
  NUM_DOC_ACCOMPAGNEMENT: 'DA-1',
  // Sans contexte produit, le type est vide : liquide (Renvoyer_Produit_Est_un_Liquide), degré et alcool pur requis.
  DEGRE: 8.5,
  ALCP: 2.1675,
};

const refus = (saisie: Partial<ApportTransfert>) => () => verifierTransfert(saisie);

describe('Feux de la fiche transfert d’apports (Fiche_apport_transfert.Actualiser_Feux)', () => {
  it('une saisie complète n’allume aucun feu et passe la validation', () => {
    expect(feuxDuTransfert(valide)).toEqual([]);
    expect(refus(valide)).not.toThrow();
  });

  it('Actualiser_Feux l. 31 : un libellé vide ou fait d’espaces refuse avec « Libellé obligatoire! »', () => {
    expect(refus({ ...valide, LIBELLE: '   ' })).toThrow(new BusinessError('invalid', MESSAGE_LIBELLE_OBLIGATOIRE));
    expect(refus({ ...valide, LIBELLE: undefined })).toThrow(MESSAGE_LIBELLE_OBLIGATOIRE);
  });

  it('Actualiser_Feux l. 34 : un type d’apport absent ou <= 0 refuse avec « Type d\'apport  obligatoire! »', () => {
    expect(refus({ ...valide, IDAPPORT_TYPE: 0 })).toThrow(new BusinessError('invalid', MESSAGE_TYPE_APPORT_OBLIGATOIRE));
    expect(refus({ ...valide, IDAPPORT_TYPE: -1 })).toThrow(MESSAGE_TYPE_APPORT_OBLIGATOIRE);
    expect(refus({ ...valide, IDAPPORT_TYPE: undefined })).toThrow(MESSAGE_TYPE_APPORT_OBLIGATOIRE);
  });

  it('Actualiser_Feux l. 37 : une date de départ invalide refuse avec « Date du transfert incorrecte »', () => {
    expect(refus({ ...valide, DATE_MVT: '2025-02-30T10:00:00' })).toThrow(new BusinessError('invalid', MESSAGE_DATE_INCORRECTE));
    expect(refus({ ...valide, DATE_MVT: '' })).toThrow(MESSAGE_DATE_INCORRECTE);
    expect(refus({ ...valide, DATE_MVT: '2025-03-14T25:00:00' })).toThrow(MESSAGE_DATE_INCORRECTE);
  });

  it('Actualiser_Feux l. 37 : DateheureValide accepte une date seule, une date-heure et un 29 février bissextile', () => {
    expect(dateHeureValide('2024-02-29')).toBe(true);
    expect(dateHeureValide('2025-03-14 10:30:00')).toBe(true);
    expect(dateHeureValide('2023-02-29')).toBe(false);
  });

  it('Actualiser_Feux l. 40 : sans site d’origine, refus « Site d\'origine obligatoire! »', () => {
    expect(refus({ ...valide, IDSITES_DISTILLERIES_ORIGINE: 0 })).toThrow(new BusinessError('invalid', MESSAGE_SITE_ORIGINE_OBLIGATOIRE));
  });

  it('Actualiser_Feux l. 43 : sans site de destination, refus « Site de destination obligatoire! »', () => {
    expect(refus({ ...valide, IDSITES_DISTILLERIES_DESTINATION: 0 })).toThrow(new BusinessError('invalid', MESSAGE_SITE_DESTINATION_OBLIGATOIRE));
  });

  it('Actualiser_Feux l. 47 : des sites d’origine et de destination identiques (> 0) refusent avec le message d’origine', () => {
    expect(refus({ ...valide, IDSITES_DISTILLERIES_DESTINATION: 1 })).toThrow(new BusinessError('invalid', MESSAGE_SITES_IDENTIQUES));
    const deuxVides = feuxDuTransfert({ ...valide, IDSITES_DISTILLERIES_ORIGINE: 0, IDSITES_DISTILLERIES_DESTINATION: 0 });
    expect(deuxVides.map((f) => f.message)).not.toContain(MESSAGE_SITES_IDENTIQUES);
  });

  it('Actualiser_Feux l. 51 : sans produit, refus « Produit obligatoire! »', () => {
    expect(refus({ ...valide, IDPRODUITS: 0 })).toThrow(new BusinessError('invalid', MESSAGE_PRODUIT_OBLIGATOIRE));
  });

  it('Actualiser_Feux l. 101 : un numéro de timbre vide allume un feu orange « N° de timbre absent », sans bloquer', () => {
    const saisie = { ...valide, NUM_TIMBRE: '' };
    expect(feuxDuTransfert(saisie)).toEqual([{ cle: 'SAI_NUM_TIMBRE', niveau: NIVEAU_ORANGE, message: MESSAGE_TIMBRE_ABSENT, deblocable: false }]);
    expect(refus(saisie)).not.toThrow();
  });

  it('Actualiser_Feux l. 104 : un numéro d’accompagnement vide allume un feu orange « N° d\'accompagnement absent », sans bloquer', () => {
    const saisie = { ...valide, NUM_DOC_ACCOMPAGNEMENT: undefined };
    expect(feuxDuTransfert(saisie)).toEqual([
      { cle: 'SAI_NUM_DOC_ACCOMPAGNEMENT', niveau: NIVEAU_ORANGE, message: MESSAGE_ACCOMPAGNEMENT_ABSENT, deblocable: false },
    ]);
    expect(refus(saisie)).not.toThrow();
  });

  it('les feux suivent l’ordre d’Actualiser_Feux et le premier feu rouge donne le message du refus', () => {
    const feux = feuxDuTransfert({});
    expect(feux.filter((f) => f.niveau === NIVEAU_ROUGE).map((f) => f.cle)).toEqual([
      'Libelle', 'ApportType', 'DateMVT', 'SiteOrigine', 'SiteDestination', 'Produit', 'Degre', 'Alcp',
    ]);
    expect(refus({})).toThrow(MESSAGE_LIBELLE_OBLIGATOIRE);
  });
});

const marc: Partial<ApportTransfert> = { ...valide, POIDSNET: 12000, VOLUME: 0, DEGRE: 0, ALCP: 0 };
const vin: Partial<ApportTransfert> = { ...valide, POIDSNET: 0, VOLUME: 25.5 };
const cles = (saisie: Partial<ApportTransfert>, produit: ContexteProduit) => feuxDuTransfert(saisie, produit).map((f) => f.cle);

describe('Feux du produit transféré (Actualiser_Feux l. 832-879, TypeMLV)', () => {
  it('Actualiser_Feux l. 72 : un marc (M) ou un autre solide (S) sans poids net refuse avec « Poids net obligatoire! »', () => {
    expect(() => verifierTransfert({ ...marc, POIDSNET: 0 }, { typeMLV: 'M' })).toThrow(new BusinessError('invalid', MESSAGE_POIDS_OBLIGATOIRE));
    expect(cles({ ...marc, POIDSNET: 0 }, { typeMLV: 'S' })).toEqual(['Poids']);
    expect(cles(marc, { typeMLV: 'M' })).toEqual([]);
  });

  it('Actualiser_Feux l. 82 : un vin (V), des lies (L) ou un autre fluide (F) sans volume refuse avec « Volume obligatoire! »', () => {
    expect(() => verifierTransfert({ ...vin, VOLUME: 0 }, { typeMLV: 'V' })).toThrow(new BusinessError('invalid', MESSAGE_VOLUME_OBLIGATOIRE));
    expect(cles({ ...vin, VOLUME: 0 }, { typeMLV: 'L' })).toEqual(['Volume']);
    expect(cles({ ...vin, VOLUME: 0 }, { typeMLV: 'F' })).toEqual(['Volume']);
    expect(cles(vin, { typeMLV: 'V' })).toEqual([]);
  });

  it('Actualiser_Feux l. 93 : un liquide sans degré refuse avec « Degré obligatoire! » ; un solide n’en demande pas', () => {
    expect(() => verifierTransfert({ ...vin, DEGRE: 0 }, { typeMLV: 'V' })).toThrow(new BusinessError('invalid', MESSAGE_DEGRE_OBLIGATOIRE));
    expect(cles({ ...marc, DEGRE: 0 }, { typeMLV: 'M' })).toEqual([]);
  });

  it('Actualiser_Feux l. 96 : un liquide sans alcool pur refuse avec « Alcool puissance obligatoire! »', () => {
    expect(() => verifierTransfert({ ...vin, ALCP: 0 }, { typeMLV: 'L' })).toThrow(new BusinessError('invalid', MESSAGE_ALCP_OBLIGATOIRE));
  });

  it('Controle_Fiche_Local l. 1366-1369 : un produit au type vide compte comme liquide, degré et alcool pur obligatoires', () => {
    expect(cles({ ...valide, DEGRE: 0, ALCP: 0 }, { typeMLV: '' })).toEqual(['Degre', 'Alcp']);
  });

  it('Actualiser_Feux l. 65 : aucune ligne disponible refuse avec « Produit non autorisé pour ce type d\'apport! »', () => {
    expect(() => verifierTransfert(marc, { typeMLV: 'M', disponible: null })).toThrow(new BusinessError('invalid', MESSAGE_PRODUIT_NON_AUTORISE));
  });

  it('Actualiser_Feux l. 76 : un poids saisi supérieur au disponible (arrondis à l’entier) allume un feu rouge débloquable', () => {
    expect(feuxDuTransfert(marc, { typeMLV: 'M', disponible: { POIDSNET: 11999.4 } })).toEqual([
      { cle: 'Quantite', niveau: NIVEAU_ROUGE, message: MESSAGE_POIDS_SUPERIEUR, deblocable: true },
    ]);
    expect(cles({ ...marc, POIDSNET: 12000.4 }, { typeMLV: 'M', disponible: { POIDSNET: 11999.6 } })).toEqual([]);
    expect(cles(marc, { typeMLV: 'M', disponible: { POIDSNET: 12000 } })).toEqual([]);
  });

  it('Actualiser_Feux l. 86 : un volume saisi supérieur au disponible (4 décimales) allume un feu rouge débloquable', () => {
    expect(feuxDuTransfert({ ...vin, VOLUME: 25.5001 }, { typeMLV: 'V', disponible: { VOLUME: '25.5' } })).toEqual([
      { cle: 'Quantite', niveau: NIVEAU_ROUGE, message: MESSAGE_VOLUME_SUPERIEUR, deblocable: true },
    ]);
    expect(cles({ ...vin, VOLUME: 25.50004 }, { typeMLV: 'V', disponible: { VOLUME: '25.5' } })).toEqual([]);
  });

  it('Actualiser_Feux l. 65-86 : disponible inconnu (requête non traduite), aucun des trois feux du disponible', () => {
    expect(cles({ ...marc, POIDSNET: 999999 }, { typeMLV: 'M', disponible: undefined })).toEqual([]);
  });

  it('Btn_deverouiller : un feu débloquable demande d’être déverrouillé (409), puis laisse enregistrer', () => {
    const produit: ContexteProduit = { typeMLV: 'M', disponible: { POIDSNET: 100 } };
    expect(() => verifierTransfert(marc, produit)).toThrow(expect.objectContaining({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE }));
    expect(() => verifierTransfert(marc, produit, true)).not.toThrow();
    expect(() => verifierTransfert({ ...marc, LIBELLE: '' }, produit, true)).toThrow(MESSAGE_LIBELLE_OBLIGATOIRE);
  });

  it('Arrondi WLanguage : au plus proche, moitié loin de zéro', () => {
    expect(arrondi(2.5)).toBe(3);
    expect(arrondi(-2.5)).toBe(-3);
    expect(arrondi(1.23456, 4)).toBe(1.2346);
  });
});
