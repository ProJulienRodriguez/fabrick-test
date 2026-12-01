import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { corpsDeReponse } from '../../../core/errors/business-error.filter';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { MESSAGES_PARAMETRE_LIT, verifierFamilleEtClefLues, verifierParametreLuDefini } from '../../../core/socle/parametre-lit';
import { NumerotationEnMemoire, ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { FacturesEntetes } from '../domain/factures-entetes';
import type { PrefactureAFacturer } from '../domain/prefacture-a-facturer';
import { MESSAGES_CONTROLE_PREFACTURE, type TypesPrefacture } from '../domain/rules/controle-prefacture';
import { CODE_AVERTISSEMENTS, MESSAGE_ERREURS_BLOQUANTES, QUESTION_AVERTISSEMENTS } from '../domain/rules/feux-facturation';
import { PARAMETRE_PREFIXE_FACTURE } from '../domain/rules/numero-facture';
import { MESSAGE_PREFACTURE_BLOQUEE, nomVerrouPrefacture } from '../domain/rules/chargement-prefacture';
import { MESSAGE_ANOMALIES, MESSAGE_AUCUNE_PREFACTURE } from '../domain/rules/passage-en-factures';
import { InMemoryFacturesEntetesRepository } from '../infrastructure/persistence/factures-entetes.repository';
import { PrefacturesLectureEnMemoire } from '../infrastructure/persistence/prefactures-lecture.adapter';
import { FacturationService, type PrefactureSaisie } from './facturation.service';
import { MESSAGE_TYPES_PREFACTURE_INCONNUS, TYPES_PREFACTURE_D_ORIGINE } from './types-prefacture';

/** Valeurs de l'application (collecte 1, apport 2, manuel 3, regroupement 4). */
const TYPES = TYPES_PREFACTURE_D_ORIGINE as TypesPrefacture;

const prefacture = (id: number, modif: Partial<PrefactureAFacturer> = {}): PrefactureAFacturer => ({
  IDPREFACTURES_ENTETES: id,
  NUM_PREFACTURE: `PF${id}`,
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

/** Paramètres qui contrôlent la lecture comme Parametre_Lit sur la base ([COM-R3] [COM-R4] [COM-R5]). */
class ParametresControles extends ParametresEnMemoire {
  async lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
    verifierFamilleEtClefLues(famille, clef);
    verifierParametreLuDefini(famille, clef, await this.estDefini(famille, clef));
    return super.lire(famille, clef, login);
  }
}

interface Options {
  prefactures?: PrefactureAFacturer[];
  factures?: Partial<FacturesEntetes>[];
  parametres?: ParametresEnMemoire;
  types?: TypesPrefacture | null;
  verrou?: VerrouEnMemoire;
}

async function preparer(options: Options = {}) {
  const factures = new InMemoryFacturesEntetesRepository();
  for (const f of options.factures ?? []) await factures.create(f);
  const facturees = async (): Promise<ReadonlySet<number>> => new Set((await factures.findAll()).map((f) => Number(f.IDPREFACTURES_ENTETES)));
  const lecture = new PrefacturesLectureEnMemoire(
    options.prefactures ?? [prefacture(100)],
    new Map([[100, 20]]),
    2025,
    facturees,
  );
  const parametres = options.parametres ?? new ParametresControles([[PARAMETRE_PREFIXE_FACTURE.famille, PARAMETRE_PREFIXE_FACTURE.clef, '0']]);
  const verrou = options.verrou ?? new VerrouEnMemoire();
  const service = new FacturationService(
    factures,
    lecture,
    new NumerotationEnMemoire(),
    parametres,
    new TransactionEnMemoire(),
    options.types === undefined ? TYPES : options.types,
    verrou,
  );
  return { service, factures, verrou };
}

/** Statut HTTP rendu par le filtre du socle pour une erreur métier. */
const statut = (erreur: BusinessError): number => corpsDeReponse(erreur).statusCode;

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    if (erreur instanceof BusinessError) return erreur;
    throw erreur;
  }
  throw new Error('refus attendu');
}

const saisie = (modif: Partial<PrefactureSaisie> = {}): PrefactureSaisie => ({ ...prefacture(100), IDFACTURES_ENTETES: 0, ...modif });

describe('FacturationService — contrôle de la préfacture (feux de la fiche)', () => {
  it('une préfacture complète est au vert', async () => {
    const { service } = await preparer();
    expect(await service.controler(saisie())).toEqual({ etat: 'OK', feux: [] });
  });

  it('[COM-R294] type non renseigné : feu rouge « Type de préfacture non renseigné »', async () => {
    const { service } = await preparer();
    expect(await service.controler(saisie({ TYPE: 0 }))).toEqual({
      etat: 'Rouge',
      feux: [{ cle: 'Pas_De_TYPE', niveau: 2, message: 'Type de préfacture non renseigné' }],
    });
  });

  it('[COM-R294] valeurs des types : 1 collecte, 2 apport, 3 manuel, 4 regroupement (hypothèse) acceptés ; 0 refusé', async () => {
    expect(TYPES_PREFACTURE_D_ORIGINE).toEqual({ collecte: 1, apport: 2, manuel: 3, regroupement: 4 });
    const { service } = await preparer();
    for (const type of [1, 2, 3, 4]) expect(await service.controler(saisie({ TYPE: type }))).toEqual({ etat: 'OK', feux: [] });
    expect((await service.controler(saisie({ TYPE: 0 }))).feux.map((f) => f.message)).toEqual(['Type de préfacture non renseigné']);
  });

  it('[COM-R294] une préfacture de regroupement (TYPE = 4) est facturée ; TYPE = 0 est refusé', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100, { TYPE: 4 }), prefacture(101, { TYPE: 0 })] });
    expect(await service.generer(100, false)).toMatchObject({ IDPREFACTURES_ENTETES: 100 });
    expect(await refus(service.generer(101, false))).toMatchObject({
      category: 'invalid',
      message: `${MESSAGE_ERREURS_BLOQUANTES}\nType de préfacture non renseigné`,
    });
    expect(await factures.findAll()).toHaveLength(1);
  });

  it('[COM-R299] taux de TVA de l’éclaté différent de TVA_TAUX : feu rouge', async () => {
    const { service } = await preparer();
    const resultat = await service.controler(saisie({ detailsTva: [{ IDTVA_TAUX: 100, TVA_TAUX: 19.6 }] }));
    expect(resultat.feux.map((f) => f.message)).toEqual([MESSAGES_CONTROLE_PREFACTURE.tva]);
  });

  it('[COM-R300] montant TTC à 0 : feu orange « Montant TTC à 0 »', async () => {
    const { service } = await preparer();
    expect(await service.controler(saisie({ MONTANT_TTC: 0 }))).toEqual({
      etat: 'Orange',
      feux: [{ cle: 'Prefacture_Montant_TTC_0', niveau: 1, message: 'Montant TTC à 0' }],
    });
  });

  it('[COM-R301] préfacture de collecte en création : montant HT différent du montant collecte', async () => {
    const { service } = await preparer();
    const resultat = await service.controler(saisie({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, MONTANT_HT: 100, MONTANT_COLLECTE: 80 }));
    expect(resultat.feux.map((f) => f.message)).toEqual(['Montant HT (100) différent du montant collecte (80)']);
  });

  it('[COM-R302] préfacture de collecte en création : la collecte a déjà une préfacture', async () => {
    const { service } = await preparer();
    const resultat = await service.controler(saisie({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, IDPREFACTURES_ENTETES_COLLECTE: 9 }));
    expect(resultat.feux.map((f) => f.message)).toEqual([MESSAGES_CONTROLE_PREFACTURE.collecteDejaPrefacturee]);
  });

  it('[COM-R301] accepté : montant HT égal au montant collecte, montant collecte à 0, ou préfacture déjà enregistrée', async () => {
    const { service } = await preparer();
    const collecte = { IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, MONTANT_HT: 100 };
    expect(await service.controler(saisie({ ...collecte, MONTANT_COLLECTE: 100 }))).toEqual({ etat: 'OK', feux: [] });
    expect(await service.controler(saisie({ ...collecte, MONTANT_COLLECTE: 0 }))).toEqual({ etat: 'OK', feux: [] });
    // Préfacture enregistrée (IDPREFACTURES_ENTETES >= 1) : la règle ne porte que sur la création.
    expect(await service.controler(saisie({ TYPE: TYPES.collecte, MONTANT_HT: 100, MONTANT_COLLECTE: 80 }))).toEqual({ etat: 'OK', feux: [] });
    // Autre type que collecte : pas de contrôle du montant collecte.
    expect(await service.controler(saisie({ ...collecte, TYPE: TYPES.manuel, MONTANT_COLLECTE: 80 }))).toEqual({ etat: 'OK', feux: [] });
  });

  it('[COM-R302] accepté : collecte sans préfacture, ou préfacture déjà enregistrée ; refusé en feu orange (Edition facture : 409 à confirmer)', async () => {
    const { service } = await preparer();
    expect(await service.controler(saisie({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, IDPREFACTURES_ENTETES_COLLECTE: 0 }))).toEqual({ etat: 'OK', feux: [] });
    expect(await service.controler(saisie({ TYPE: TYPES.collecte, IDPREFACTURES_ENTETES_COLLECTE: 9 }))).toEqual({ etat: 'OK', feux: [] });
    const refuse = await service.controler(saisie({ IDPREFACTURES_ENTETES: 0, TYPE: TYPES.collecte, IDPREFACTURES_ENTETES_COLLECTE: 9 }));
    expect(refuse).toEqual({ etat: 'Orange', feux: [expect.objectContaining({ niveau: 1, message: 'La collecte a déjà générée une préfacture' })] });
  });

  it('[COM-R303] préfacture affichée sans facture mais facturée en base : feu rouge « La préfacture a déjà été facturée »', async () => {
    const { service } = await preparer({ factures: [{ IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000001' }] });
    expect((await service.controler(saisie())).feux.map((f) => f.message)).toEqual([MESSAGES_CONTROLE_PREFACTURE.dejaFacturee]);
    expect(await service.controler(saisie({ IDFACTURES_ENTETES: 1 }))).toEqual({ etat: 'OK', feux: [] });
  });

  it('sans les valeurs des types de préfacture, le contrôle est refusé en 501 plutôt que deviné', async () => {
    const { service } = await preparer({ types: null });
    expect(await refus(service.controler(saisie()))).toMatchObject({ category: 'not_implemented', message: MESSAGE_TYPES_PREFACTURE_INCONNUS });
  });
});

describe('FacturationService — « Edition facture » (Genere_Facture)', () => {
  it('une préfacture valide est facturée : numéro tiré du compteur, date de la préfacture', async () => {
    const { service, factures } = await preparer();
    const facture = await service.generer(100, false);
    expect(facture).toMatchObject({ IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000001', DATE_FACTURE: '2025-09-15' });
    expect(await factures.findAll()).toHaveLength(1);
  });

  it('une préfacture déjà facturée garde sa facture (aucune création)', async () => {
    const { service, factures } = await preparer({ factures: [{ IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000007' }] });
    expect(await service.generer(100, false)).toMatchObject({ NUM_FACTURE: '000000007' });
    expect(await factures.findAll()).toHaveLength(1);
  });

  it('[COM-R305] préfacture introuvable : refus 404, rien n’est créé', async () => {
    const { service, factures } = await preparer();
    const erreur = await refus(service.generer(999, false));
    expect(erreur).toMatchObject({ category: 'not_found' });
    expect(statut(erreur)).toBe(404);
    expect(await factures.findAll()).toHaveLength(0);
  });

  it('[FR-R6] [FR-R6] Controle_Feux(Faux, Faux) : au vert la facture est créée ; un feu rouge refuse en 400 « Il y a des erreurs bloquantes. »', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100), prefacture(101, { IDAPPORTEURS: 0 })] });
    expect(await service.generer(100, false)).toMatchObject({ IDPREFACTURES_ENTETES: 100 });
    const erreur = await refus(service.generer(101, false));
    expect(statut(erreur)).toBe(400);
    expect(erreur.message).toBe(`${MESSAGE_ERREURS_BLOQUANTES}\nApporteur non renseigné`);
    expect((await factures.findAll()).map((f) => f.IDPREFACTURES_ENTETES)).toEqual([100]);
  });

  it('[FR-R6] [FR-R6] feu orange : 409 « Il y a des avertissements.↵Valider ? » tant que non confirmé', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100, { MONTANT_TTC: 0 })] });
    const erreur = await refus(service.generer(100, false));
    expect(statut(erreur)).toBe(409);
    expect(erreur.message).toBe('Il y a des avertissements.\nValider ?');
  });

  it('[FR-R6] [COM-R295] campagne à 0 : « Il y a des erreurs bloquantes. » puis « Campagne non renseignée », rien n’est créé', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100, { CAMPAGNE: 0 })] });
    const erreur = await refus(service.generer(100, true));
    expect(erreur).toMatchObject({ category: 'invalid', message: `${MESSAGE_ERREURS_BLOQUANTES}\nCampagne non renseignée` });
    expect(await factures.findAll()).toHaveLength(0);
  });

  it('[COM-R296] date de préfacture vide : facturation refusée avec « Date de préfacture non renseignée »', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100, { DATE_PREFACTURE: '' })] });
    expect((await refus(service.generer(100, true))).message).toContain('Date de préfacture non renseignée');
  });

  it('[COM-R297] apporteur non renseigné : facturation refusée avec « Apporteur non renseigné »', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100, { IDAPPORTEURS: 0 })] });
    expect((await refus(service.generer(100, true))).message).toContain('Apporteur non renseigné');
  });

  it('[COM-R298] préfacture sans ligne : facturation refusée avec « Aucune ligne de produit dans la préfacture »', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100, { nombreLignes: 0 })] });
    expect((await refus(service.generer(100, true))).message).toContain('Aucune ligne de produit dans la préfacture');
  });

  it('[COM-R299] taux de TVA pas à jour : facturation refusée', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100, { detailsTva: [{ IDTVA_TAUX: 100, TVA_TAUX: 5.5 }] })] });
    expect((await refus(service.generer(100, true))).message).toContain(MESSAGES_CONTROLE_PREFACTURE.tva);
  });

  it('[FR-R6] [COM-R300] montant TTC à 0 : « Il y a des avertissements. Valider ? » puis facture créée sur Oui', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100, { MONTANT_TTC: 0 })] });
    expect(await refus(service.generer(100, false))).toMatchObject({ category: 'conflict', message: QUESTION_AVERTISSEMENTS, code: CODE_AVERTISSEMENTS });
    expect(await factures.findAll()).toHaveLength(0);
    expect(await service.generer(100, true)).toMatchObject({ IDPREFACTURES_ENTETES: 100 });
  });

  it('[COM-R303] préfacture facturée par un autre poste entre le contrôle et la création : refus, une seule facture', async () => {
    const { service, factures } = await preparer();
    const lire = factures.findAll.bind(factures);
    let lectures = 0;
    // La facture apparaît après la première lecture (autre poste).
    factures.findAll = async () => {
      lectures += 1;
      if (lectures === 2) await factures.create({ IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000099' });
      return lire();
    };
    expect((await refus(service.generer(100, false))).message).toContain(MESSAGES_CONTROLE_PREFACTURE.dejaFacturee);
    expect((await lire()).filter((f) => f.NUM_FACTURE === '000000001')).toHaveLength(0);
  });

  it('[COM-R3] [COM-R4] [COM-R5] numéro de facture : Prefixe_Fact à 1 préfixe la campagne ; paramètre non défini refusé avec le message d’origine', async () => {
    const avecPrefixe = await preparer({ parametres: new ParametresControles([[PARAMETRE_PREFIXE_FACTURE.famille, PARAMETRE_PREFIXE_FACTURE.clef, '1']]) });
    expect(await avecPrefixe.service.generer(100, false)).toMatchObject({ NUM_FACTURE: '250000001' });

    const nonDefini = await preparer({ parametres: new ParametresControles() });
    expect(await refus(nonDefini.service.generer(100, false))).toMatchObject({
      category: 'invalid',
      message: MESSAGES_PARAMETRE_LIT.nonDefini(PARAMETRE_PREFIXE_FACTURE.famille, PARAMETRE_PREFIXE_FACTURE.clef),
    });
    expect(await nonDefini.factures.findAll()).toHaveLength(0);
  });

  it('Genere_Num_Compteur : un numéro déjà porté par une facture est sauté', async () => {
    const { service } = await preparer({
      prefactures: [prefacture(100), prefacture(101)],
      factures: [{ IDPREFACTURES_ENTETES: 101, NUM_FACTURE: '000000001' }],
    });
    expect(await service.generer(100, false)).toMatchObject({ NUM_FACTURE: '000000002' });
  });
});

describe('FacturationService — passage des préfactures en factures (CO-FA-02)', () => {
  it('[COM-R206] aucune préfacture non facturée dans la sélection : « Aucune Préfacture ne correspond à la sélection »', async () => {
    const { service } = await preparer();
    expect(await refus(service.passerEnFactures({ IDPREFACTURES_ENTETES: [555], IDAPPORTEURS: [], confirme: true }))).toMatchObject({
      category: 'invalid',
      message: MESSAGE_AUCUNE_PREFACTURE,
    });
  });

  it('[COM-R202] demande la confirmation avec le nombre et les totaux, puis facture toutes les préfactures sur Oui', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100), prefacture(101, { MONTANT_HT: 50, MONTANT_TVA: 10, MONTANT_TTC: 60 })] });
    expect(await refus(service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: false }))).toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Confirmez-vous le passage de 2 préfactures en factures ? Total H.T=    150,00 € Total T.V.A= 30,00 € Total T.T.C= 180,00 €',
    });
    expect(await factures.findAll()).toHaveLength(0);
    const creees = await service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true });
    expect(creees.map((f) => f.IDPREFACTURES_ENTETES).sort((a, b) => Number(a) - Number(b))).toEqual([100, 101]);
  });

  it('[COM-R203] [COM-R205] une préfacture en erreur bloquante annule tout le passage, avec le rejet « Préfacture N ° … »', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100), prefacture(101, { IDAPPORTEURS: 0 })] });
    const erreur = await refus(service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true }));
    expect(erreur.category).toBe('invalid');
    expect(erreur.message).toBe(`${MESSAGE_ANOMALIES}\n\nPréfacture N ° PF101\nApporteur non renseigné`);
    expect(await factures.findAll()).toHaveLength(0);
  });

  it('[COM-R204] une préfacture facturée entre la sélection et le contrôle est rejetée « … déjà facturée »', async () => {
    const { service, factures } = await preparer({ prefactures: [prefacture(100)] });
    const lire = factures.findAll.bind(factures);
    let lectures = 0;
    factures.findAll = async () => {
      lectures += 1;
      // Première lecture : sélection (aucune facture) ; la facture apparaît avant le contrôle.
      if (lectures === 2) await factures.create({ IDPREFACTURES_ENTETES: 100, NUM_FACTURE: '000000050' });
      return lire();
    };
    const erreur = await refus(service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true }));
    expect(erreur.message).toContain('Préfacture N ° PF100 déjà facturée');
  });

  it('[COM-R304] une préfacture bloquée par un autre poste est rejetée et annule tout le passage (400) ; libre, elle est facturée et le verrou est rendu', async () => {
    const verrou = new VerrouEnMemoire();
    const { service, factures } = await preparer({ prefactures: [prefacture(100), prefacture(101)], verrou });
    // Un autre traitement tient la préfacture 101 (HLitRecherchePremier(…, hBlocageEcriture) en échec).
    await verrou.prendre(nomVerrouPrefacture(101));
    const erreur = await refus(service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true }));
    expect(statut(erreur)).toBe(400);
    expect(erreur.message).toBe(`${MESSAGE_ANOMALIES}\n\nPréfacture N ° PF101\n${MESSAGE_PREFACTURE_BLOQUEE}`);
    expect(await factures.findAll()).toHaveLength(0);
    // Les verrous pris par le traitement annulé sont rendus ; celui de l'autre poste reste tenu.
    expect(verrou.estTenu(nomVerrouPrefacture(100))).toBe(false);
    expect(verrou.estTenu(nomVerrouPrefacture(101))).toBe(true);

    await verrou.liberer(nomVerrouPrefacture(101));
    const creees = await service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true });
    expect(creees).toHaveLength(2);
    expect(verrou.estTenu(nomVerrouPrefacture(100)) || verrou.estTenu(nomVerrouPrefacture(101))).toBe(false);
  });

  it('[COM-R41] RejetFin : avec des rejets, leur liste suit le refus et rien n’est facturé ; sans rejet, aucune liste et les factures sont créées', async () => {
    const avecRejet = await preparer({ prefactures: [prefacture(100, { IDAPPORTEURS: 0 })] });
    const erreur = await refus(avecRejet.service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true }));
    expect(statut(erreur)).toBe(400);
    expect(erreur.message.split('\n').slice(3)).toEqual(['Préfacture N ° PF100', 'Apporteur non renseigné']);
    expect(await avecRejet.factures.findAll()).toHaveLength(0);

    const sansRejet = await preparer();
    expect(await sansRejet.service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [], confirme: true })).toHaveLength(1);
  });

  it('la sélection par apporteur ne facture que ses préfactures', async () => {
    const { service } = await preparer({ prefactures: [prefacture(100), prefacture(101, { IDAPPORTEURS: 200 })] });
    const creees = await service.passerEnFactures({ IDPREFACTURES_ENTETES: [], IDAPPORTEURS: [200], confirme: true });
    expect(creees.map((f) => f.IDPREFACTURES_ENTETES)).toEqual([101]);
  });
});
