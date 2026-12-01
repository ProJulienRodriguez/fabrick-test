import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { FixedClock } from '../../../core/time/clock';
import type { ReferentielGed } from '../domain/ged-circuit';
import {
  MESSAGE_ACTION_CIRCUIT_INTERDITE,
  MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION,
} from '../domain/rules/circuit-documentaire';
import {
  InMemoryGedAutorisationUtilisateurRepository,
  InMemoryGedCircuitRepository,
  InMemoryGedDocRepository,
  InMemoryGedObjetRepository,
} from '../infrastructure/persistence/ged.repository';
import { ReferentielGedEnMemoire } from '../infrastructure/referentiel-ged-provisoire';
import { CircuitDocumentaireService } from './circuit-documentaire.service';

// Données fictives.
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

const saisie = {
  IDTA_SERVICE_ORIGINE: 21,
  IDTA_RESPONSABLE_ORIGINE: 11,
  IDTA_SERVICE_DESTINATION: 22,
  IDTA_RESPONSABLE_DESTINATION: 12,
  DATE_DEMANDE: '2025-03-10',
};

async function preparer() {
  const etapes = new InMemoryGedCircuitRepository();
  const objets = new InMemoryGedObjetRepository();
  const documents = new InMemoryGedDocRepository();
  const autorisations = new InMemoryGedAutorisationUtilisateurRepository();
  await objets.create({ IDObject_ICS: 100, fichier: 'FACTURES', Libelle_objet: 'Facture n° 12', numero_enr: 12, Archive: false });
  await objets.create({ IDObject_ICS: 101, fichier: 'FACTURES', Libelle_objet: 'Facture n° 13', numero_enr: 13, Archive: true });
  await etapes.create({ IDGED_CIRCUIT: 100, IDObject_ICS: 100, NOLIG: 1, ...saisie, STATUTS: 0, IDDoc: 100 });
  await etapes.create({ IDGED_CIRCUIT: 102, IDObject_ICS: 101, NOLIG: 1, ...saisie, STATUTS: 3 });
  await documents.create({ IDDoc: 100, IDObject_ICS: 100, nom_doc: 'facture', Extension_doc: 'pdf', Doc_binaire: new Uint8Array([37, 80]), Suivi: false });
  await documents.create({ IDDoc: 101, IDObject_ICS: 100, nom_doc: 'vide', Extension_doc: 'pdf', Doc_binaire: null });
  await autorisations.create({ IDGED_AUTORISATION_UTILISATEUR: 100, TYPE_DOCUMENT: 7, TYPE_AUTORISATION: 1, IDTA_RESPONSABLE: 11, RESPONSABLE: 'Responsable A', ACCORD_OBLIGATOIRE: 1 });
  const service = new CircuitDocumentaireService(
    etapes,
    objets,
    documents,
    autorisations,
    new ReferentielGedEnMemoire(referentiel, ['chef']),
    new TransactionEnMemoire(),
    new FixedClock(new Date(2025, 3, 1, 10, 0, 0)),
    { application: undefined, societe: undefined },
  );
  return { etapes, objets, documents, service };
}

describe('CircuitDocumentaireService (FI_TAB_CIRCUIT_DOC, CIRCUIT_fic)', () => {
  it('liste les étapes du document dans l’ordre des numéros, avec leur statut', async () => {
    const { service } = await preparer();
    const circuit = await service.consulter({ fichier: 'FACTURES', numeroEnr: 12 }, 'resp.a');
    expect(circuit.objet?.IDObject_ICS).toBe(100);
    expect(circuit.etapes.map((e) => [e.NOLIG, e.STATUTS_LIB])).toEqual([[1, 'Non validé']]);
    expect(circuit.boutons).toEqual({ nouveau: true, supprimer: true, modifier: true });
  });

  it('Controle_Boutons : grise les actions d’un circuit archivé et d’un utilisateur sans droit', async () => {
    const { service } = await preparer();
    expect((await service.consulter({ fichier: 'FACTURES', numeroEnr: 13 }, 'resp.a')).boutons.nouveau).toBe(false);
    expect((await service.consulter({ fichier: 'FACTURES', numeroEnr: 13 }, 'chef')).boutons.nouveau).toBe(true);
    expect((await service.consulter({ fichier: 'FACTURES', numeroEnr: 12 }, 'resp.b')).boutons.nouveau).toBe(false);
  });

  it('Controle_Object_ICS : refuse un numéro d’enregistrement nul, sans créer d’objet', async () => {
    const { service, objets } = await preparer();
    await expect(service.preparerObjet({ fichier: 'FACTURES', numeroEnr: 0, libelleObjet: 'x' })).rejects.toThrow(
      new BusinessError('invalid', "Numéro d'enregistrement de la table : FACTURES invalide"),
    );
    expect(await objets.findAll()).toHaveLength(2);
  });

  it('Controle_Object_ICS : retrouve l’objet existant ou le crée', async () => {
    const { service, objets } = await preparer();
    expect((await service.preparerObjet({ fichier: 'FACTURES', numeroEnr: 12, libelleObjet: 'x' })).IDObject_ICS).toBe(100);
    const cree = await service.preparerObjet({ fichier: 'FACTURES', numeroEnr: 20, libelleObjet: 'Facture n° 20' });
    expect(cree).toMatchObject({ fichier: 'FACTURES', numero_enr: 20, Libelle_objet: 'Facture n° 20', Archive: false });
    expect(await objets.findAll()).toHaveLength(3);
  });

  it('Valide_Object_ICS : met à jour le libellé de l’objet', async () => {
    const { service, objets } = await preparer();
    await service.validerLibelleObjet('100', 'Facture n° 12 bis');
    expect((await objets.findOne('100'))?.Libelle_objet).toBe('Facture n° 12 bis');
  });

  it('RAD_AFFICHE : propose en création le numéro suivant, la date du jour et l’origine du responsable', async () => {
    const { service } = await preparer();
    const fiche = await service.fiche('Création', { idObjet: 100, idDoc: 100 }, 'resp.a');
    expect(fiche.etape).toMatchObject({ NOLIG: 2, DATE_DEMANDE: '2025-04-01', IDTA_RESPONSABLE_ORIGINE: 11, IDTA_SERVICE_ORIGINE: 21 });
    expect(fiche.libelleObjet).toBe('Facture : Facture n° 12');
    expect(fiche.etatChamps.receptionEtStatut).toBe(false);
  });

  it('RAD_AFFICHE : refuse un objet introuvable avec « Enregistrement source introuvable ! »', async () => {
    const { service } = await preparer();
    await expect(service.fiche('Création', { idObjet: 999 })).rejects.toThrow(new BusinessError('not_found', 'Enregistrement source introuvable !'));
  });

  it('enregistre une étape valide, avec les codes de service et de responsable', async () => {
    const { service, etapes } = await preparer();
    const suite = await service.creerEtape({ IDObject_ICS: 100, ...saisie }, 'resp.a');
    expect(suite.etape).toMatchObject({ NOLIG: 2, SERVICE_ORIGINE: 'COMPTA', RESPONSABLE_DESTINATION: 'resp.b', STATUTS: 0 });
    expect(suite.nouvelleEtape).toBeUndefined();
    expect((await etapes.findAll()).filter((e) => e.IDObject_ICS === 100)).toHaveLength(2);
  });

  it('RAD_CONTROLE : refuse une étape sans date de demande avec le message d’origine, sans rien enregistrer', async () => {
    const { service, etapes } = await preparer();
    await expect(service.creerEtape({ IDObject_ICS: 100, ...saisie, DATE_DEMANDE: '' }, 'resp.a')).rejects.toThrow(
      new BusinessError('invalid', 'Date de demande obligatoire'),
    );
    expect(await etapes.findAll()).toHaveLength(2);
  });

  it('Controle_Archivage : refuse l’archivage avant la validation d’un responsable obligatoire', async () => {
    const { service } = await preparer();
    await expect(service.modifierEtape('100', { STATUTS: 3 }, 'resp.a')).rejects.toThrow(
      "Les responsables suivant n'ont pas validé le circuit documentaire : \nResponsable A",
    );
  });

  it('Controle_Nouvelle_Etape_A_Creer et RAD_VALIDE : la validation crée l’étape suivante et marque le document suivi', async () => {
    const { service, etapes, documents } = await preparer();
    const suite = await service.modifierEtape('100', { STATUTS: 1, DATE_RECEPTION: '2025-03-12' }, 'resp.a');
    expect(suite.message).toBe(MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION);
    expect(suite.nouvelleEtape).toMatchObject({ NOLIG: 2, IDTA_RESPONSABLE_ORIGINE: 12, DATE_DEMANDE: '2025-03-12', IDDoc: 100 });
    expect((await etapes.findAll()).filter((e) => e.IDObject_ICS === 100)).toHaveLength(2);
    expect((await documents.findOne('100'))?.Suivi).toBe(true);
  });

  it('MAj_Objet_ICS_Archive : l’archivage accepté archive l’objet', async () => {
    const { service, objets } = await preparer();
    await service.modifierEtape('100', { STATUTS: 3, IDTA_RESPONSABLE_DESTINATION: 11 }, 'resp.a');
    expect((await objets.findOne('100'))?.Archive).toBe(true);
  });

  it('Controle_Boutons : refuse la modification d’une étape qui n’est pas la dernière', async () => {
    const { service } = await preparer();
    await service.creerEtape({ IDObject_ICS: 100, ...saisie }, 'resp.a');
    await expect(service.modifierEtape('100', { COMMENTAIRE: 'x' }, 'resp.a')).rejects.toThrow(
      new BusinessError('forbidden', MESSAGE_ACTION_CIRCUIT_INTERDITE),
    );
    await expect(service.modifierEtape('100', { COMMENTAIRE: 'x' }, 'chef')).resolves.toBeDefined();
  });

  it('RADBloque : refuse une étape supprimée par ailleurs avec le message d’origine', async () => {
    const { service } = await preparer();
    await expect(service.modifierEtape('999', { COMMENTAIRE: 'x' })).rejects.toThrow(
      new BusinessError('not_found', "L'enregistrement vient d'être supprimé par un autre poste."),
    );
  });

  it('SUPPRIME : demande la confirmation d’origine, puis supprime l’étape', async () => {
    const { service, etapes } = await preparer();
    await expect(service.supprimerEtape('100', false, 'resp.a')).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Voulez-vous supprimer l'enregistrement ?",
    });
    expect(await etapes.findOne('100')).toBeDefined();
    await service.supprimerEtape('100', true, 'resp.a');
    expect(await etapes.findOne('100')).toBeUndefined();
  });

  it('Affiche_Doc : rend le document, refuse un document introuvable ou vide', async () => {
    const { service } = await preparer();
    expect(await service.contenuDocument('100')).toMatchObject({ nom: 'temp100.pdf' });
    await expect(service.contenuDocument('999')).rejects.toThrow(new BusinessError('not_found', 'Document introuvable'));
    await expect(service.contenuDocument('101')).rejects.toThrow(new BusinessError('invalid', 'Impossible de récupérer le document'));
  });
});
