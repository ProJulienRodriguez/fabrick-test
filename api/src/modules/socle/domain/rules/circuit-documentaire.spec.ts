import { BusinessError } from '../../../../core/errors/business-error';
import type { GedAutorisationUtilisateur, GedCircuit, ReferentielGed } from '../ged-circuit';
import {
  codesDeLEtape,
  dateValide,
  droitCircuitDocumentaire,
  etapeSuivante,
  etatBoutonsCircuit,
  etatChampsFiche,
  idResponsable,
  libelleObjet,
  libelleStatut,
  MESSAGE_NOUVELLE_ETAPE_APRES_REFUS,
  MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION,
  objetArchive,
  valeursProposeesCreation,
  valeursProposeesModification,
  verifierActionCircuitPermise,
  verifierArchivage,
  verifierDocumentLisible,
  verifierNumeroEnregistrement,
  verifierSaisieEtape,
} from './circuit-documentaire';

// Données fictives : responsables, services et types de documents d'essai.
const referentiel: ReferentielGed = {
  typesDocuments: [{ id: 7, table: 'FACTURES', libelle: 'Facture' }],
  responsables: [
    { id: 11, code: 'resp.a', libelle: 'Responsable A', idService: 21 },
    { id: 12, code: 'resp.b', libelle: 'Responsable B', idService: 22 },
  ],
  services: [
    { id: 21, code: 'COMPTA', libelle: 'Comptabilité' },
    { id: 22, code: 'DIR', libelle: 'Direction' },
  ],
};
const autorisations: GedAutorisationUtilisateur[] = [
  { TYPE_DOCUMENT: 7, TYPE_AUTORISATION: 1, IDTA_RESPONSABLE: 11, RESPONSABLE: 'Responsable A', ACCORD_OBLIGATOIRE: 1 },
  { TYPE_DOCUMENT: 7, TYPE_AUTORISATION: 1, IDTA_RESPONSABLE: 12, RESPONSABLE: 'Responsable B', ACCORD_OBLIGATOIRE: 0 },
];
const etapeValide: GedCircuit = {
  IDTA_SERVICE_ORIGINE: 21,
  IDTA_RESPONSABLE_ORIGINE: 11,
  IDTA_SERVICE_DESTINATION: 22,
  IDTA_RESPONSABLE_DESTINATION: 12,
  DATE_DEMANDE: '2025-03-10',
};

describe('Règles du circuit documentaire', () => {
  it('RADFichierVersEcran : libellé de chaque statut, « Inconnu » sinon', () => {
    expect([0, 1, 2, 3, 9].map(libelleStatut)).toEqual(['Non validé', 'Validé', 'Refusé', 'Archivé', 'Inconnu']);
  });

  it('Renvoie_ID_Responsable : retrouve le responsable par son code ou son libellé, sans tenir compte de la casse', () => {
    expect(idResponsable(referentiel.responsables, 'RESP.A')).toBe(11);
    expect(idResponsable(referentiel.responsables, 'Responsable B')).toBe(12);
    expect(idResponsable(referentiel.responsables, 'inconnu')).toBe(0);
  });

  describe('Controle_Droit_Utilisateur_Circuit_Documentaire', () => {
    it('accorde le droit sans utilisateur, au superviseur, pour une table sans type de document ou sans autorisation', () => {
      expect(droitCircuitDocumentaire({ login: '', superviseur: false }, 'FACTURES', referentiel, autorisations)).toBe(true);
      expect(droitCircuitDocumentaire({ login: 'inconnu', superviseur: true }, 'FACTURES', referentiel, autorisations)).toBe(true);
      expect(droitCircuitDocumentaire({ login: 'inconnu', superviseur: false }, 'AUTRE', referentiel, autorisations)).toBe(true);
      expect(droitCircuitDocumentaire({ login: 'inconnu', superviseur: false }, 'FACTURES', referentiel, [])).toBe(true);
    });

    it('accorde le droit à un responsable autorisé et le refuse à un utilisateur qui n’est pas responsable', () => {
      expect(droitCircuitDocumentaire({ login: 'resp.a', superviseur: false }, 'FACTURES', referentiel, autorisations)).toBe(true);
      expect(droitCircuitDocumentaire({ login: 'inconnu', superviseur: false }, 'FACTURES', referentiel, autorisations)).toBe(false);
    });

    it('refuse le droit à un responsable sans autorisation sur le type de document', () => {
      const seulementA = autorisations.slice(0, 1);
      expect(droitCircuitDocumentaire({ login: 'resp.b', superviseur: false }, 'FACTURES', referentiel, seulementA)).toBe(false);
    });
  });

  describe('Controle_Boutons', () => {
    const base = { archive: false, superviseur: false, droit: true, nombreEtapes: 2, derniereChoisie: true };

    it('active les trois boutons sur la dernière étape d’un circuit non archivé', () => {
      expect(etatBoutonsCircuit(base)).toEqual({ nouveau: true, supprimer: true, modifier: true });
    });

    it('grise tout pour un objet archivé (hors superviseur) ou sans droit', () => {
      const grises = { nouveau: false, supprimer: false, modifier: false };
      expect(etatBoutonsCircuit({ ...base, archive: true })).toEqual(grises);
      expect(etatBoutonsCircuit({ ...base, droit: false })).toEqual(grises);
      expect(etatBoutonsCircuit({ ...base, archive: true, superviseur: true }).nouveau).toBe(true);
    });

    it('grise « Modifier... » hors de la dernière étape (sauf superviseur) et « Modifier... », « Supprimer » sans étape', () => {
      expect(etatBoutonsCircuit({ ...base, derniereChoisie: false }).modifier).toBe(false);
      expect(etatBoutonsCircuit({ ...base, derniereChoisie: false, superviseur: true }).modifier).toBe(true);
      expect(etatBoutonsCircuit({ ...base, nombreEtapes: 0 })).toEqual({ nouveau: true, supprimer: false, modifier: false });
    });

    it('refuse une action dont le bouton est grisé', () => {
      expect(() => verifierActionCircuitPermise(false)).toThrow(BusinessError);
      expect(() => verifierActionCircuitPermise(true)).not.toThrow();
    });
  });

  it('Controle_Object_ICS : refuse un numéro d’enregistrement nul avec le message d’origine', () => {
    expect(() => verifierNumeroEnregistrement(0, 'FACTURES')).toThrow(
      new BusinessError('invalid', "Numéro d'enregistrement de la table : FACTURES invalide"),
    );
    expect(() => verifierNumeroEnregistrement(5, 'FACTURES')).not.toThrow();
  });

  it('Affiche_Doc : « Document introuvable », puis « Impossible de récupérer le document » sans contenu', () => {
    expect(() => verifierDocumentLisible(false, undefined)).toThrow(new BusinessError('not_found', 'Document introuvable'));
    expect(() => verifierDocumentLisible(true, new Uint8Array())).toThrow(new BusinessError('invalid', 'Impossible de récupérer le document'));
    expect(verifierDocumentLisible(true, new Uint8Array([1]))).toHaveLength(1);
  });

  it('DateValide : accepte une date du calendrier et refuse le reste', () => {
    expect(dateValide('2024-02-29')).toBe(true);
    expect(dateValide('2025-02-29')).toBe(false);
    expect(dateValide('2025-13-01')).toBe(false);
    expect(dateValide('')).toBe(false);
    expect(dateValide(null)).toBe(false);
  });

  describe('RAD_CONTROLE', () => {
    it('accepte une étape complète', () => {
      expect(() => verifierSaisieEtape(etapeValide)).not.toThrow();
    });

    it('exige les quatre listes dans l’ordre d’origine', () => {
      expect(() => verifierSaisieEtape({ ...etapeValide, IDTA_SERVICE_ORIGINE: 0, IDTA_RESPONSABLE_ORIGINE: 0 })).toThrow(
        "Service d'origine obligatoire",
      );
      expect(() => verifierSaisieEtape({ ...etapeValide, IDTA_RESPONSABLE_DESTINATION: null })).toThrow(
        'Responsable de destination obligatoire',
      );
    });

    it('refuse une date de demande absente : « Date de demande obligatoire »', () => {
      expect(() => verifierSaisieEtape({ ...etapeValide, DATE_DEMANDE: '' })).toThrow(new BusinessError('invalid', 'Date de demande obligatoire'));
    });
  });

  describe('Controle_Archivage', () => {
    const type = referentiel.typesDocuments[0];

    it('refuse l’archivage tant qu’un responsable obligatoire n’a pas validé, en le nommant', () => {
      expect(() =>
        verifierArchivage({ statut: 3, typeDocument: type, etapes: [], responsableDestination: 12, autorisations }),
      ).toThrow(new BusinessError('invalid', "Les responsables suivant n'ont pas validé le circuit documentaire : \nResponsable A"));
    });

    it('accepte l’archivage quand le responsable obligatoire a validé une étape ou archive lui-même', () => {
      const valide: GedCircuit = { STATUTS: 1, IDTA_RESPONSABLE_DESTINATION: 11 };
      expect(() => verifierArchivage({ statut: 3, typeDocument: type, etapes: [valide], responsableDestination: 12, autorisations })).not.toThrow();
      expect(() => verifierArchivage({ statut: 3, typeDocument: type, etapes: [], responsableDestination: 11, autorisations })).not.toThrow();
    });

    it('ne contrôle ni un autre statut ni une table sans type de document', () => {
      expect(() => verifierArchivage({ statut: 1, typeDocument: type, etapes: [], responsableDestination: 0, autorisations })).not.toThrow();
      expect(() => verifierArchivage({ statut: 3, typeDocument: undefined, etapes: [], responsableDestination: 0, autorisations })).not.toThrow();
    });
  });

  it('RAD_ECRAN_VERS_FICHIER : recopie les codes de service et de responsable, vides s’ils sont inconnus', () => {
    expect(codesDeLEtape({ ...etapeValide, IDTA_SERVICE_DESTINATION: 99 }, referentiel)).toEqual({
      SERVICE_ORIGINE: 'COMPTA',
      RESPONSABLE_ORIGINE: 'resp.a',
      SERVICE_DESTINATION: '',
      RESPONSABLE_DESTINATION: 'resp.b',
    });
  });

  it('MAj_Objet_ICS_Archive : archivé si une étape a le statut 3', () => {
    expect(objetArchive([{ STATUTS: 1 }, { STATUTS: 3 }])).toBe(true);
    expect(objetArchive([{ STATUTS: 1 }])).toBe(false);
  });

  describe('Controle_Nouvelle_Etape_A_Creer', () => {
    const precedente: GedCircuit = {
      IDGED_CIRCUIT: 5,
      IDObject_ICS: 3,
      NOLIG: 2,
      IDTA_SERVICE_ORIGINE: 21,
      SERVICE_ORIGINE: 'COMPTA',
      IDTA_RESPONSABLE_ORIGINE: 11,
      RESPONSABLE_ORIGINE: 'resp.a',
      IDTA_SERVICE_DESTINATION: 22,
      SERVICE_DESTINATION: 'DIR',
      IDTA_RESPONSABLE_DESTINATION: 12,
      RESPONSABLE_DESTINATION: 'resp.b',
      DATE_RECEPTION: '2025-03-12',
      IDDoc: 40,
    };

    it('après une dernière étape validée, crée l’étape suivante depuis la destination, avec le même document', () => {
      const suite = etapeSuivante([{ NOLIG: 1, STATUTS: 1 }, { ...precedente, STATUTS: 1 }], '2025-04-01');
      expect(suite?.message).toBe(MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION);
      expect(suite?.etape).toMatchObject({ NOLIG: 3, IDTA_RESPONSABLE_ORIGINE: 12, SERVICE_ORIGINE: 'DIR', DATE_DEMANDE: '2025-03-12', IDDoc: 40 });
      expect(suite?.etape.IDTA_RESPONSABLE_DESTINATION).toBeUndefined();
    });

    it('après une dernière étape refusée, renvoie l’étape à son origine, sans document, à la date du jour si la réception manque', () => {
      const suite = etapeSuivante([{ ...precedente, STATUTS: 2, DATE_RECEPTION: null }], '2025-04-01');
      expect(suite?.message).toBe(MESSAGE_NOUVELLE_ETAPE_APRES_REFUS);
      expect(suite?.etape).toMatchObject({ NOLIG: 3, IDTA_RESPONSABLE_ORIGINE: 12, IDTA_RESPONSABLE_DESTINATION: 11, DATE_DEMANDE: '2025-04-01' });
      expect(suite?.etape.IDDoc).toBeUndefined();
    });

    it('ne crée rien après une étape non validée ou sans étape', () => {
      expect(etapeSuivante([{ ...precedente, STATUTS: 0 }], '2025-04-01')).toBeUndefined();
      expect(etapeSuivante([], '2025-04-01')).toBeUndefined();
    });
  });

  describe('Controle_Utilisateur', () => {
    const resp = { login: 'resp.b', superviseur: false };

    it('laisse tout actif sans utilisateur, au superviseur ou à un utilisateur non reconnu', () => {
      const tout = etatChampsFiche('Modif', { login: '', superviseur: false }, 0, etapeValide);
      expect(Object.values(tout).every(Boolean)).toBe(true);
      expect(Object.values(etatChampsFiche('Modif', resp, 0, etapeValide)).every(Boolean)).toBe(true);
    });

    it('en création, grise réception et statut, et l’origine déjà renseignée', () => {
      expect(etatChampsFiche('Création', resp, 12, etapeValide)).toMatchObject({ combosOrigine: false, receptionEtStatut: false });
    });

    it('en modification, n’ouvre que le groupe du responsable concerné', () => {
      expect(etatChampsFiche('Modif', resp, 12, etapeValide)).toMatchObject({ groupeOrigine: false, groupeDestination: true, commentaireEtDocument: true });
      expect(etatChampsFiche('Modif', resp, 99, etapeValide)).toMatchObject({ groupeOrigine: false, groupeDestination: false, commentaireEtDocument: false });
    });
  });

  describe('RAD_AFFICHE', () => {
    it('en création, propose le numéro suivant, la date du jour et l’origine du responsable connecté', () => {
      const proposees = valeursProposeesCreation(3, 40, [{ NOLIG: 4 }, { NOLIG: 2 }], '2025-04-01', { login: 'resp.a', superviseur: false }, referentiel);
      expect(proposees).toMatchObject({ NOLIG: 5, DATE_DEMANDE: '2025-04-01', IDDoc: 40, IDTA_RESPONSABLE_ORIGINE: 11, IDTA_SERVICE_ORIGINE: 21 });
    });

    it('en modification, propose la date de réception au destinataire quand elle manque', () => {
      expect(valeursProposeesModification({ ...etapeValide, DATE_RECEPTION: null }, 12, '2025-04-01').DATE_RECEPTION).toBe('2025-04-01');
      expect(valeursProposeesModification({ ...etapeValide, DATE_RECEPTION: null }, 11, '2025-04-01').DATE_RECEPTION).toBeNull();
    });

    it('compose le libellé de l’objet avec son type de document', () => {
      expect(libelleObjet(referentiel.typesDocuments, 'FACTURES', 'Facture n° 12')).toBe('Facture : Facture n° 12');
      expect(libelleObjet(referentiel.typesDocuments, 'AUTRE', 'Fiche')).toBe('Fiche');
    });
  });
});
