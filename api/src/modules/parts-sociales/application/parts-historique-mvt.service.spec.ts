import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { PartsHistoriqueMvt } from '../domain/parts-historique-mvt';
import { MESSAGE_ENREGISTREMENT_BLOQUE } from '../domain/rules/devalidation';
import { MESSAGE_CHAMPS_OBLIGATOIRES, MESSAGE_VALIDE_NON_MODIFIABLE } from '../domain/rules/saisie-mouvement';
import { MESSAGE_AUCUNE_LIGNE, QUESTION_SUPPRESSION, QUESTION_SUPPRESSION_LISTE } from '../domain/rules/suppression-mouvement';
import { ContextePartsEnMemoire } from '../infrastructure/persistence/contexte-parts.adapter';
import { InMemoryPartsHistoriqueMvtRepository } from '../infrastructure/persistence/parts-historique-mvt.repository';
import { CLEF_DATE_DERNIER_ARRETE, FAMILLE_PARTS } from './lecture-parametre';
import { PartsHistoriqueMvtService } from './parts-historique-mvt.service';

// Codes mouvements fictifs : 100 souscription (débit), 101 cession (débit avec contrepartie), 102 remboursement (crédit).
const codes = new Map([
  [100, { sens: 'D', contrepartie: false }],
  [101, { sens: 'D', contrepartie: true }],
  [102, { sens: 'C', contrepartie: true }],
]);
const apporteurs = new Map([
  [100, 'ESS-100'],
  [101, 'ESS-101'],
]);

const saisie: Partial<PartsHistoriqueMvt> = {
  CAMPAGNE: 2025,
  DATE_MVT: '2025-10-15',
  IDPARTS_TYPE: 100,
  IDPARTS_CODEMVT: 100,
  IDAPPORTEURS: 100,
  DEBIT: 10,
  LIBELLE: 'Souscription d’essai',
};

/** Doublure qui compte les demandes de niveau (Demande_Autorisation). */
class AutorisationEspionne extends AutorisationEnMemoire {
  demandes = 0;

  async niveauAccorde(motDePasse: string): Promise<number> {
    this.demandes += 1;
    return super.niveauAccorde(motDePasse);
  }
}

interface Options {
  dateDernierArrete?: string;
  soldes?: ReadonlyMap<number, number>;
}

async function preparer(options: Options = {}) {
  const repository = new InMemoryPartsHistoriqueMvtRepository();
  await repository.create({ ...saisie, IDPARTS_HISTORIQUE: 100, NUM_ORDRE: '000001', DATE_MVT: '2025-03-31', MOUVEMENT_VALIDE: false });
  await repository.create({ ...saisie, IDPARTS_HISTORIQUE: 101, NUM_ORDRE: '000011', DATE_MVT: '2025-06-30', MOUVEMENT_VALIDE: true });
  await repository.create({ ...saisie, IDPARTS_HISTORIQUE: 102, NUM_ORDRE: '000022', IDPARTS_CODEMVT: 101, DATE_MVT: '2025-06-30' });
  await repository.create({ ...saisie, IDPARTS_HISTORIQUE: 103, NUM_ORDRE: '000031', DATE_MVT: '2025-08-31', MOUVEMENT_VALIDE: false });
  const contexte = new ContextePartsEnMemoire({ codes, apporteurs, campagne: 2025, soldes: options.soldes ?? new Map([[100, 20], [101, 2]]) });
  const parametres = new ParametresEnMemoire([[FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE, options.dateDernierArrete ?? '']]);
  const verrou = new VerrouEnMemoire();
  const autorisation = new AutorisationEnMemoire([
    ['mot-de-passe-niveau-3', 3],
    ['mot-de-passe-niveau-4', 4],
  ]);
  const service = new PartsHistoriqueMvtService(repository, contexte, parametres, autorisation, verrou, new TransactionEnMemoire());
  return { repository, contexte, parametres, verrou, service };
}

describe('PartsHistoriqueMvtService (Table_PARTS_HISTORIQUE_MVT, Fiche_PARTS_HISTORIQUE_MVT)', () => {
  describe('Liste de l’historique des parts sociales', () => {
    it('la liste renvoie les lignes de la base', async () => {
      const { service } = await preparer();
      expect((await service.list()).map((m) => m.IDPARTS_HISTORIQUE)).toEqual([100, 101, 102, 103]);
    });
  });

  describe('Fiche mouvement part sociale : création', () => {
    it('une saisie valide est enregistrée', async () => {
      const { service, repository } = await preparer();
      const cree = await service.creer(saisie);
      expect(await repository.findOne(String(cree.IDPARTS_HISTORIQUE))).toMatchObject({ DEBIT: 10, CREDIT: 0, IDAPPORTEURS: 100 });
    });

    it('Maj_champ : le crédit d’un mouvement au débit est enregistré à 0, la contrepartie à « aucun »', async () => {
      const { service } = await preparer();
      const cree = await service.creer({ ...saisie, CREDIT: 4, IDAPPORTEURS_CONTREPARTIE: 101 });
      expect(cree).toMatchObject({ DEBIT: 10, CREDIT: 0, IDAPPORTEURS_CONTREPARTIE: 0 });
    });

    it('Controle_Fiche_Local l. 22-39 : une saisie sans apporteur est refusée avec le message d’origine, sans rien enregistrer', async () => {
      const { service, repository } = await preparer();
      await expect(service.creer({ ...saisie, IDAPPORTEURS: 0 })).rejects.toThrow(new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES));
      expect(await repository.findAll()).toHaveLength(4);
    });

    it('Controle_Fiche_Local l. 57 : une date antérieure ou égale au dernier arrêté (paramètre) est refusée', async () => {
      const { service } = await preparer({ dateDernierArrete: '20250930' });
      await expect(service.creer({ ...saisie, DATE_MVT: '2025-09-30' })).rejects.toThrow(
        'Date du mouvement antérieure au dernier arrété des parts (30/09/2025)',
      );
      await expect(service.creer({ ...saisie, DATE_MVT: '2025-10-01' })).resolves.toBeDefined();
    });

    it('Controle_Fiche_Local l. 57 : sans paramètre, le dernier mouvement principal validé fait office d’arrêté', async () => {
      const { service, parametres } = await preparer();
      await expect(service.creer({ ...saisie, DATE_MVT: '2025-06-30' })).rejects.toThrow(
        'Date du mouvement antérieure au dernier arrété des parts (30/06/2025)',
      );
      expect(parametres.lectures[0]).toMatchObject({ famille: 'Parts[Préférences]', clef: 'DateDernierArrete' });
    });

    it('Controle_Fiche_Local l. 78 : au débit avec contrepartie, un solde de la contrepartie insuffisant est refusé', async () => {
      const { service, contexte } = await preparer();
      await expect(service.creer({ ...saisie, IDPARTS_CODEMVT: 101, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 3 })).rejects.toThrow(
        new BusinessError('invalid', 'ESS-101 ne possède que 2 part(s)'),
      );
      expect(contexte.soldesDemandes).toEqual([{ idApporteur: 101, campagne: 2025 }]);
    });

    it('Controle_Fiche_Local l. 71 : au crédit avec contrepartie, le solde de l’apporteur suffisant est accepté', async () => {
      const { service } = await preparer();
      const cree = await service.creer({ ...saisie, IDPARTS_CODEMVT: 102, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 0, CREDIT: 20 });
      expect(cree).toMatchObject({ CREDIT: 20, DEBIT: 0 });
    });

    it('[COM-R5] la date du dernier arrêté non définie dans les paramètres refuse la création', async () => {
      const { repository, contexte, verrou } = await preparer();
      const service = new PartsHistoriqueMvtService(
        repository,
        contexte,
        new ParametresEnMemoire(),
        new AutorisationEnMemoire(),
        verrou,
        new TransactionEnMemoire(),
      );
      await expect(service.creer(saisie)).rejects.toThrow(
        "Le paramètre Parts[Préférences] DateDernierArrete n'est pas défini comme un paramètre valide",
      );
    });
  });

  describe('Numéro d’ordre et contrepartie (mise en œuvre du référent)', () => {
    it('la création reçoit le préfixe suivant suivi de 1, la valeur envoyée est ignorée', async () => {
      const { service, verrou } = await preparer();
      const cree = await service.creer({ ...saisie, NUM_ORDRE: '999', IDPARTS_HISTORIQUE: 555 });
      expect(cree.NUM_ORDRE).toBe('000041');
      expect(cree.IDPARTS_HISTORIQUE).not.toBe(555);
      expect(verrou.estTenu('PARTS_HISTORIQUE_MVT/NUM_ORDRE')).toBe(false);
    });

    it('un code à contrepartie crée, dans la même transaction, le mouvement inverse finissant par 2', async () => {
      const { service, repository } = await preparer();
      await service.creer({ ...saisie, IDPARTS_CODEMVT: 101, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 2 });
      const contrepartie = (await repository.findAll()).find((m) => m.NUM_ORDRE === '000042');
      expect(contrepartie).toMatchObject({
        IDAPPORTEURS: 101,
        IDAPPORTEURS_CONTREPARTIE: 100,
        DEBIT: 0,
        CREDIT: 2,
        IDPARTS_CODEMVT: 101,
        MOUVEMENT_VALIDE: false,
      });
    });

    it('une création concurrente (numérotation tenue) est refusée sans rien enregistrer', async () => {
      const { service, verrou, repository } = await preparer();
      await verrou.prendre('PARTS_HISTORIQUE_MVT/NUM_ORDRE');
      await expect(service.creer(saisie)).rejects.toThrow(MESSAGE_ENREGISTREMENT_BLOQUE);
      expect(await repository.findAll()).toHaveLength(4);
    });

    it('la modification du principal recalcule sa contrepartie et garde le numéro d’ordre', async () => {
      const { service, repository } = await preparer();
      const cree = await service.creer({ ...saisie, IDPARTS_CODEMVT: 101, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 2 });
      const modifie = await service.modifier(String(cree.IDPARTS_HISTORIQUE), { DEBIT: 1, NUM_ORDRE: '777', LIBELLE: 'Cession modifiée' });
      expect(modifie.NUM_ORDRE).toBe('000041');
      expect((await repository.findAll()).find((m) => m.NUM_ORDRE === '000042')).toMatchObject({ CREDIT: 1, LIBELLE: 'Cession modifiée' });
    });

    it('un principal passé sur un code sans contrepartie perd sa contrepartie', async () => {
      const { service, repository } = await preparer();
      const cree = await service.creer({ ...saisie, IDPARTS_CODEMVT: 101, IDAPPORTEURS_CONTREPARTIE: 101, DEBIT: 2 });
      await service.modifier(String(cree.IDPARTS_HISTORIQUE), { IDPARTS_CODEMVT: 100 });
      expect((await repository.findAll()).some((m) => m.NUM_ORDRE === '000042')).toBe(false);
    });

    it('une contrepartie n’est jamais modifiable directement, même sans code mouvement connu', async () => {
      const { service, repository } = await preparer();
      await repository.update('102', { IDPARTS_CODEMVT: 999 });
      await expect(service.modifier('102', { OBSERVATION: 'x' })).rejects.toThrow('Mouvement de contrepartie (modification impossible)');
    });
  });

  describe('Fiche mouvement part sociale : modification', () => {
    it('une modification valide est enregistrée', async () => {
      const { service } = await preparer({ dateDernierArrete: '20251231' });
      await expect(service.modifier('100', { OBSERVATION: 'Observation d’essai' })).resolves.toMatchObject({ OBSERVATION: 'Observation d’essai' });
    });

    it('RADAffiche : un mouvement validé n’est pas modifiable', async () => {
      const { service, repository } = await preparer();
      await expect(service.modifier('101', { DEBIT: 99 })).rejects.toThrow(new BusinessError('invalid', MESSAGE_VALIDE_NON_MODIFIABLE));
      expect((await repository.findOne('101'))?.DEBIT).toBe(10);
    });

    it('RADAffiche : un mouvement de contrepartie n’est pas modifiable', async () => {
      const { service } = await preparer();
      await expect(service.modifier('102', { DEBIT: 99 })).rejects.toThrow('Mouvement de contrepartie (modification impossible)');
    });

    it('Controle_Fiche_Local : une modification qui vide le débit est refusée', async () => {
      const { service } = await preparer();
      await expect(service.modifier('100', { DEBIT: 0 })).rejects.toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    });
  });

  describe('Dévalider', () => {
    it('[COM-R6] un mot de passe de niveau 3 dévalide le mouvement', async () => {
      const { service, repository, verrou } = await preparer();
      await expect(service.devalider('101', 'mot-de-passe-niveau-3')).resolves.toMatchObject({ MOUVEMENT_VALIDE: false });
      expect((await repository.findOne('101'))?.MOUVEMENT_VALIDE).toBe(false);
      expect(verrou.estTenu('PARTS_HISTORIQUE_MVT/101')).toBe(false);
    });

    it('[COM-R6] un niveau insuffisant est refusé avec le message d’origine, le mouvement reste validé', async () => {
      const { service, repository } = await preparer();
      await expect(service.devalider('101', 'mot-de-passe-niveau-4')).rejects.toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
      await expect(service.devalider('101', 'inconnu')).rejects.toThrow('Accès protégé niveau 3 refusé.');
      expect((await repository.findOne('101'))?.MOUVEMENT_VALIDE).toBe(true);
    });

    it('[COM-R6] sans mot de passe, la question « Mot de passe : » revient à l’interface', async () => {
      const { service } = await preparer();
      await expect(service.devalider('101', '')).rejects.toMatchObject({ category: 'conflict', message: 'Mot de passe :' });
    });

    /** :m_clFic:bLitEnrEnCours renvoie Faux : côté serveur, le mouvement désigné par son identifiant est introuvable (404). */
    async function verifierEnregistrementEnCours(): Promise<void> {
      const { service } = await preparer();
      await expect(service.devalider('999', 'mot-de-passe-niveau-3')).rejects.toMatchObject({ category: 'not_found', message: 'PARTS_HISTORIQUE_MVT 999 introuvable' });
      await expect(service.devalider('101', 'mot-de-passe-niveau-3')).resolves.toMatchObject({ IDPARTS_HISTORIQUE: 101, MOUVEMENT_VALIDE: false });
    }

    it('[COM-R19] aucun enregistrement en cours (m_nNumEnr = 0 et m_nNumContexte = 0) : un mouvement introuvable est refusé, un mouvement existant est dévalidé', () =>
      verifierEnregistrementEnCours());
    it('[COM-R20] aucun enregistrement en cours (m_nNumEnr = hNumEnrInvalide) : un mouvement introuvable est refusé, un mouvement existant est dévalidé', () =>
      verifierEnregistrementEnCours());
    it('[COM-R21] aucun enregistrement en cours (fichier normal et m_nNumEnr = 0) : un mouvement introuvable est refusé, un mouvement existant est dévalidé', () =>
      verifierEnregistrementEnCours());
    it('[COM-R22] aucun enregistrement en cours (fichier non normal et m_nNumContexte = 0) : un mouvement introuvable est refusé, un mouvement existant est dévalidé', () =>
      verifierEnregistrementEnCours());

    it('[COM-R9] [COM-R10] un mouvement bloqué par une autre dévalidation est refusé', async () => {
      const { service, verrou, repository } = await preparer();
      await verrou.prendre('PARTS_HISTORIQUE_MVT/101');
      await expect(service.devalider('101', 'mot-de-passe-niveau-3')).rejects.toThrow(new BusinessError('conflict', MESSAGE_ENREGISTREMENT_BLOQUE));
      expect((await repository.findOne('101'))?.MOUVEMENT_VALIDE).toBe(true);
    });
  });

  describe('Écritures génériques (openapi.json)', () => {
    it('le CRUD générique enregistre sans les règles de la fiche (portées par creer, modifier, supprimer)', async () => {
      const { service, repository } = await preparer();
      const cree = await service.create({ CAMPAGNE: 2025 });
      await service.update(String(cree.IDPARTS_HISTORIQUE), { OBSERVATION: 'Essai' });
      await service.remove(String(cree.IDPARTS_HISTORIQUE));
      expect(await repository.findAll()).toHaveLength(4);
    });
  });

  describe('Suppression', () => {
    it('[APP2-R40] sans confirmation, la question d’origine est renvoyée et rien n’est supprimé', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimer('100', false)).rejects.toMatchObject({ message: QUESTION_SUPPRESSION, code: CODE_CONFIRMATION_REQUISE });
      expect(await repository.findOne('100')).toBeDefined();
    });

    it('[APP2-R40] après confirmation, un mouvement principal non validé est supprimé', async () => {
      const { service, repository } = await preparer();
      await service.supprimer('100', true);
      expect(await repository.findOne('100')).toBeUndefined();
    });

    it('[COM-R37] un mouvement de contrepartie n’est pas supprimé', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimer('102', true)).rejects.toThrow('La sélection possède des mouvements de contrepartie\nSuppression impossible');
      expect(await repository.findOne('102')).toBeDefined();
    });

    it('[COM-R38] un mouvement validé n’est pas supprimé', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimer('101', true)).rejects.toThrow('La sélection possède des mouvements validés\nSuppression impossible');
      expect(await repository.findOne('101')).toBeDefined();
    });

    it('Liste › Supprimer : une sélection vide est refusée', async () => {
      const { service } = await preparer();
      await expect(service.supprimerSelection([], true)).rejects.toThrow(new BusinessError('invalid', MESSAGE_AUCUNE_LIGNE));
    });

    it('Liste › Supprimer : la question d’origine est renvoyée tant que la suppression n’est pas confirmée', async () => {
      const { service } = await preparer();
      await expect(service.supprimerSelection(['100'], false)).rejects.toMatchObject({ message: QUESTION_SUPPRESSION_LISTE });
    });

    it('[COM-R38] Liste › Supprimer : un seul mouvement validé dans la sélection refuse toute la suppression', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimerSelection(['100', '101', '103'], true)).rejects.toThrow('La sélection possède des mouvements validés');
      expect(await repository.findAll()).toHaveLength(4);
    });

    it('[COM-R6] la suppression d’un mouvement ne demande aucun mot de passe (bDemandePassWord reste à Faux pour PARTS_HISTORIQUE_MVT)', async () => {
      const { repository, contexte, parametres, verrou } = await preparer();
      const autorisation = new AutorisationEspionne();
      const service = new PartsHistoriqueMvtService(repository, contexte, parametres, autorisation, verrou, new TransactionEnMemoire());
      await service.supprimer('100', true);
      expect(await repository.findOne('100')).toBeUndefined();
      await expect(service.supprimer('101', true)).rejects.toThrow('La sélection possède des mouvements validés');
      expect(autorisation.demandes).toBe(0);
    });

    it('[APP2-R39] la suppression d’un mouvement ne pose pas la question des contacts (« Dissocier ce contact de l’apporteur ? »)', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimer('103', false)).rejects.toMatchObject({ message: QUESTION_SUPPRESSION });
      await expect(service.supprimer('103', false)).rejects.not.toMatchObject({ message: "Dissocier ce contact de l'apporteur ?" });
      await service.supprimer('103', true);
      expect(await repository.findOne('103')).toBeUndefined();
    });

    it('[APP2-R41] la suppression d’un mouvement ne pose pas la question des IBAN (« Supprimer cet IBAN ? »)', async () => {
      const { service, repository } = await preparer();
      await expect(service.supprimer('100', false)).rejects.not.toMatchObject({ message: 'Supprimer cet IBAN ?' });
      await service.supprimer('100', true);
      expect(await repository.findOne('100')).toBeUndefined();
    });

    it('Liste › Supprimer : une sélection supprimable est supprimée en entier', async () => {
      const { service, repository } = await preparer();
      await service.supprimerSelection(['100', '103'], true);
      expect((await repository.findAll()).map((m) => m.IDPARTS_HISTORIQUE)).toEqual([101, 102]);
    });
  });
});
