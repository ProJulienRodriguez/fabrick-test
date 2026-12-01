import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { NumerotationEnMemoire, ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { OperationsLignes } from '../domain/operations-lignes';
import { CODE_CONFLIT_ECRITURE, MESSAGE_BLOCAGE } from '../domain/rules/concurrence-operation';
import { MESSAGES } from '../domain/rules/controle-operation';
import { TYPE_OPERATION as T } from '../domain/rules/types-operation';
import { QUESTION_AVERTISSEMENTS, QUESTION_VALIDATION } from '../domain/rules/validation-operation';
import { InMemoryCompteursAlcoolRepository } from '../infrastructure/persistence/compteurs-alcool.repository';
import { InMemoryOperationsEntetesRepository } from '../infrastructure/persistence/operations-entetes.repository';
import { InMemoryOperationsLignesRepository } from '../infrastructure/persistence/operations-lignes.repository';
import { StockAuSurOperations } from '../infrastructure/persistence/stock-au';
import { InMemoryStocksProduitsRepository } from '../infrastructure/persistence/stocks-produits.repository';
import { MouvementsStockService } from './mouvements-stock.service';
import { SupprimerOperationService } from './supprimer-operation.service';
import { ValiderOperationService, type DemandeOperation } from './valider-operation.service';

const PARAMETRES: Array<[string, string, string]> = [
  ['Dossier[Options]', 'DRMDEPOTAAAAMM', '202502'],
  ['Dossier[Préférences]', 'DateManquant', '20240314'],
];

const REFUS_BASE = 'Enregistrement refusé par la base.';

/** Lignes dont la création échoue à la n-ième (HEnregistre en échec : refus de la base traduit par le cœur). */
class LignesEnEchec extends InMemoryOperationsLignesRepository {
  private creees = 0;

  constructor(private readonly rang: number) {
    super();
  }

  async create(row: Partial<OperationsLignes>): Promise<OperationsLignes> {
    this.creees += 1;
    if (this.creees >= this.rang) throw new BusinessError('invalid', REFUS_BASE);
    return super.create(row);
  }
}

function monter(parametres: Array<[string, string, string]> = PARAMETRES, lignes = new InMemoryOperationsLignesRepository()) {
  const entetes = new InMemoryOperationsEntetesRepository();
  const compteurs = new InMemoryCompteursAlcoolRepository();
  const stocks = new InMemoryStocksProduitsRepository();
  const ports = new ParametresEnMemoire(parametres);
  const transaction = new TransactionEnMemoire();
  const mouvements = new MouvementsStockService(entetes, lignes, stocks);
  const suppression = new SupprimerOperationService(
    entetes, lignes, ports, new AutorisationEnMemoire([['mdp-niveau-3', 3]]), mouvements, transaction, new StockAuSurOperations(entetes, lignes),
  );
  const service = new ValiderOperationService(entetes, lignes, compteurs, ports, new NumerotationEnMemoire(), suppression, mouvements, transaction);
  return { entetes, lignes, compteurs, stocks, service, suppression, transaction };
}

const SANS_ENTREES = new Set<number>([T.Inventaire, T.RelogementSortie, T.Vente]);
const SANS_SORTIES = new Set<number>([T.Apport, T.Achat, T.RelogementEntree]);

function demande(type: number, entete: DemandeOperation['entete'] = {}, reste: Partial<DemandeOperation> = {}): DemandeOperation {
  return {
    entete: {
      DATE_MVT: '2025-03-14T10:30:00',
      LIBELLE_OPERATION: 'Opération de test',
      IDTYPE_OPERATION: type,
      IDSITES_DISTILLERIES: 1,
      LIBELLE_SITE: 'Site A',
      IDSOUS_ENTREPOSITAIRES: 1,
      IDSITES_DISTILLERIES_EXTERNE: 2,
      IDSOUS_ENTREPOSITAIRES_EXTERNE: 2,
      NUM_TIMBRE: 'T-100',
      NUM_DOC_ACCOMPAGNEMENT: 'DA-100',
      IDFOURNISSEURS: 1,
      IDCLIENTS: 1,
      IDTYPE_SORTIE: 1,
      IDTYPE_REGIE: 1,
      IDCOMPTEURS_ALCOOL: 1,
      INDEX_ALCOOL_APRES: 110,
      INDEX_VOLUME_APRES: 220,
      ...entete,
    },
    lignesEntrees: SANS_ENTREES.has(type) ? [] : [{ IDPRODUITS: 1, QTE_ENTREE: 10 }],
    lignesSorties: SANS_SORTIES.has(type) ? [] : [{ IDPRODUITS: 2, QTE_SORTIE: 5, SAISIE_PAR_OPERATEUR: true }],
    confirme: true,
    ...reste,
  };
}

describe('ValiderOperationService (« Valider » des écrans d’opération)', () => {
  it.each(Object.entries(T))('écran %s : une saisie valide est enregistrée avec ses lignes', async (_nom, type) => {
    const { service, entetes, lignes, compteurs } = monter();
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1, NUM_COMPTEUR: 'C1' });
    const { entete } = await service.valider(demande(type));
    expect(entete.NUM_OPERATION).toBe('000000001');
    expect(entete.AAAAMM).toBe('202503');
    expect(await entetes.findAll()).toHaveLength(1);
    const enregistrees = await lignes.findAll();
    expect(enregistrees.every((l) => l.IDOPERATIONS_ENTETES === entete.IDOPERATIONS_ENTETES)).toBe(true);
    expect(enregistrees.filter((l) => l.PRODUIT_ENTREE === true)).toHaveLength(SANS_ENTREES.has(type) ? 0 : 1);
  });

  it('[COM-R63] [OPE-R67] achat sans fournisseur refusé avec le message d’origine, rien n’est enregistré', async () => {
    const { service, entetes } = monter();
    await expect(service.valider(demande(T.Achat, { IDFOURNISSEURS: 0 }))).rejects.toMatchObject({ category: 'invalid', message: MESSAGES.fournisseur });
    expect(await entetes.findAll()).toEqual([]);
  });

  it('[COM-R102] [OPE-R7] vente sans client refusée', async () => {
    const { service } = monter();
    await expect(service.valider(demande(T.Vente, { IDCLIENTS: 0 }))).rejects.toMatchObject({ message: MESSAGES.client });
  });

  it('[COM-R59] [OPE-R40] apport sans timbre ni accompagnement : « Il y a des avertissements. Valider ? », puis enregistré sur Oui', async () => {
    const { service } = monter();
    const saisie = demande(T.Apport, { NUM_TIMBRE: '', NUM_DOC_ACCOMPAGNEMENT: '' });
    await expect(service.valider(saisie)).rejects.toMatchObject({ category: 'conflict', message: QUESTION_AVERTISSEMENTS });
    await expect(service.valider({ ...saisie, confirmeAvertissements: true })).resolves.toBeDefined();
  });

  it('[OPE-R68] sans confirmation, « Confirmez-vous la validation de l’opération ? » et rien n’est enregistré', async () => {
    const { service, entetes } = monter();
    await expect(service.valider(demande(T.Achat, {}, { confirme: false }))).rejects.toMatchObject({ code: 'confirmation_requise', message: QUESTION_VALIDATION });
    expect(await entetes.findAll()).toEqual([]);
  });

  it('[OPE-R69] modification : l’opération est supprimée en silence puis réenregistrée avec le même numéro', async () => {
    const { service, entetes, lignes } = monter();
    const { entete } = await service.valider(demande(T.Achat));
    await service.valider(demande(T.Achat, { IDOPERATIONS_ENTETES: entete.IDOPERATIONS_ENTETES, LIBELLE_OPERATION: 'Achat corrigé' }));
    const restantes = await entetes.findAll();
    expect(restantes).toHaveLength(1);
    expect(restantes[0]).toMatchObject({ NUM_OPERATION: '000000001', LIBELLE_OPERATION: 'Achat corrigé' });
    expect(await lignes.findAll()).toHaveLength(1);
  });

  // RAD_VALIDE de chaque écran : SI PAS Supprime_Operation(nIDOPERATIONS_ENTETES, Vrai) ALORS RepriseSaisie()
  // (« on défalque les stock et supprime les lignes enlevées », puis « on réenregistre l'opération »).
  it.each([
    ['OPE-R69', 'achat', T.Achat],
    ['OPE-R42', 'apport', T.Apport],
    ['OPE-R50', 'dilution alcoolique', T.DilutionAlcoolique],
    ['OPE-R64', 'distillation', T.Distillation],
    ['OPE-R13', 'embouteillage', T.Embouteillage],
    ['OPE-R4', 'régularisation', T.Regularisation],
    ['OPE-R46', 'relogement entrée', T.RelogementEntree],
    ['OPE-R60', 'relogement sortie', T.RelogementSortie],
    ['OPE-R35', 'repasse', T.Repasse],
    ['OPE-R9', 'vente', T.Vente],
  ])('[%s] %s en modification : stock défalqué puis réenregistré, même numéro, une seule opération', async (_id, _ecran, type) => {
    const { service, entetes, lignes, stocks, compteurs } = monter();
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1 });
    for (const [id, produit] of [[100, 1], [101, 2]]) {
      await stocks.create({ IDSTOCKS_PRODUITS: id, IDPRODUITS: produit, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
    }
    const saisie = demande(type, {}, {
      lignesEntrees: SANS_ENTREES.has(type) ? [] : [{ IDPRODUITS: 1, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 1 }],
      lignesSorties: SANS_SORTIES.has(type) ? [] : [{ IDPRODUITS: 2, QTE_SORTIE: 5, QTE_ALCOOL_SORTIE: 2, QTE_PIQUETTE_SORTIE: 1 }],
    });
    const { entete } = await service.valider(saisie);
    const stockApresValidation = await stocks.findAll();
    await service.valider({ ...saisie, entete: { ...saisie.entete, IDOPERATIONS_ENTETES: entete.IDOPERATIONS_ENTETES, LIBELLE_OPERATION: 'Opération corrigée' } });
    expect(await entetes.findAll()).toEqual([expect.objectContaining({ NUM_OPERATION: '000000001', LIBELLE_OPERATION: 'Opération corrigée' })]);
    expect(await lignes.findAll()).toHaveLength(saisie.lignesEntrees.length + saisie.lignesSorties.length);
    expect(await stocks.findAll()).toEqual(stockApresValidation);
  });

  it('[COM-R49] [OPE-R62] DRM du mois déposée (paramètre DRMDEPOTAAAAMM) : refus', async () => {
    const { service } = monter([['Dossier[Options]', 'DRMDEPOTAAAAMM', '202503']]);
    await expect(service.valider(demande(T.Distillation))).rejects.toMatchObject({ message: 'D.R.M de Mars 2025 déjà déposée' });
  });

  it('[COM-R5] paramètre non défini : refus avec le message d’origine', async () => {
    const { service } = monter([]);
    await expect(service.valider(demande(T.Achat))).rejects.toMatchObject({
      message: "Le paramètre Dossier[Options] DRMDEPOTAAAAMM n'est pas défini comme un paramètre valide",
    });
  });

  it('[COM-R56] [OPE-R51] inventaire hors du jour de manquant paramétré : avertissement', async () => {
    const { service } = monter([
      ['Dossier[Options]', 'DRMDEPOTAAAAMM', ''],
      ['Dossier[Préférences]', 'DateManquant', '20240315'],
    ]);
    const feux = await service.controler(demande(T.Inventaire));
    expect(feux).toEqual([expect.objectContaining({ cle: 'DATE_MANQUANT_OPE', niveau: 1 })]);
  });

  it('[COM-R75] [OPE-R33] repasse sur un site sans compteur alcoolique (COMPTEURS_ALCOOL) : refus', async () => {
    const { service } = monter();
    await expect(service.valider(demande(T.Repasse, { IDCOMPTEURS_ALCOOL: 0 }))).rejects.toMatchObject({
      message: 'Le site apporteur : Site A ne contient pas de compteur alcoolique',
    });
  });

  it('[COM-R74] distillation sans compteur sur un site équipé : refus', async () => {
    const { service, compteurs } = monter();
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1 });
    await expect(service.valider(demande(T.Distillation, { IDCOMPTEURS_ALCOOL: 0 }))).rejects.toMatchObject({ message: MESSAGES.compteur });
  });

  it('distillation validée : l’index du compteur prend les index « après » (Valide_Compteur_Alcoolique)', async () => {
    const { service, compteurs } = monter();
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1, INDEX_VOLUME: 200, INDEX_ALCOOL: 100 });
    await service.valider(demande(T.Distillation));
    expect(await compteurs.findOne('1')).toMatchObject({ INDEX_VOLUME: 220, INDEX_ALCOOL: 110 });
  });

  it('achat validé : le stock du produit augmente des quantités entrées (Genere_Mouvement_Stock)', async () => {
    const { service, stocks } = monter();
    await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 0 });
    await service.valider(demande(T.Achat, {}, { lignesEntrees: [{ IDPRODUITS: 1, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 1 }] }));
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 60, QTE_ALCOOL: 24, QTE_PIQUETTE: 1 });
  });

  it.each(Object.entries(T).filter(([, type]) => type !== T.Inventaire))(
    'écran %s : valider puis supprimer rend le stock initial',
    async (_nom, type) => {
      const { service, stocks, compteurs, suppression } = monter();
      await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1 });
      for (const [id, produit] of [[100, 1], [101, 2]]) {
        await stocks.create({ IDSTOCKS_PRODUITS: id, IDPRODUITS: produit, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 3 });
      }
      const initial = await stocks.findAll();
      const saisie = demande(type, {}, {
        lignesEntrees: SANS_ENTREES.has(type) ? [] : [{ IDPRODUITS: 1, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 1 }],
        lignesSorties: SANS_SORTIES.has(type) ? [] : [{ IDPRODUITS: 2, QTE_SORTIE: 5, QTE_ALCOOL_SORTIE: 2, QTE_PIQUETTE_SORTIE: 1 }],
      });
      const { entete } = await service.valider(saisie);
      await suppression.supprimer(String(entete.IDOPERATIONS_ENTETES), { motDePasse: 'mdp-niveau-3', confirmeCompteurs: true, confirme: true, confirmeIrreversible: true }, false);
      expect(await stocks.findAll()).toEqual(initial);
    },
  );

  it('inventaire validé (déduction) : le stock prend la quantité constatée', async () => {
    const { service, stocks } = monter();
    await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 2, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 0 });
    await service.valider(demande(T.Inventaire, {}, { lignesSorties: [{ IDPRODUITS: 2, QTE_CONSTATEE: 45, QTE_ALCOOL_CONSTATEE: 18, SAISIE_PAR_OPERATEUR: true }] }));
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 45, QTE_ALCOOL: 18, QTE_PIQUETTE: 0 });
  });

  it('inventaire postérieur du produit : la validation ne touche pas au stock', async () => {
    const { service, stocks, entetes, lignes } = monter();
    await entetes.create({ IDOPERATIONS_ENTETES: 900, IDTYPE_OPERATION: T.Inventaire, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-04-01T10:00:00' });
    await lignes.create({ IDOPERATIONS_LIGNES: 900, IDOPERATIONS_ENTETES: 900, IDPRODUITS: 1 });
    await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 0 });
    await service.valider(demande(T.Achat));
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50 });
  });

  it('[COM-R11] en-tête, lignes, compteur et stocks dans une seule transaction : une transaction annulée n’écrit rien', async () => {
    // Échec d'HEnregistre sur la deuxième ligne (entrée), après l'en-tête, le compteur, la sortie et son stock.
    const { service, entetes, lignes, stocks, compteurs } = monter(PARAMETRES, new LignesEnEchec(2));
    await compteurs.create({ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 1, INDEX_VOLUME: 200, INDEX_ALCOOL: 100 });
    await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 2, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 0 });
    // Message « [22] » de l'origine illisible (code de message, texte absent des documents) : le refus de la base est relayé.
    await expect(service.valider(demande(T.Distillation))).rejects.toMatchObject({ category: 'invalid', message: REFUS_BASE });
    expect(await entetes.findAll()).toEqual([]);
    expect(await lignes.findAll()).toEqual([]);
    expect(await stocks.findOne('100')).toMatchObject({ QTE: 50, QTE_ALCOOL: 20 });
    expect(await compteurs.findOne('1')).toMatchObject({ INDEX_VOLUME: 200, INDEX_ALCOOL: 100 });
  });

  it('une validation s’exécute dans une seule transaction du cœur, numérotation comprise', async () => {
    const { service, transaction } = monter();
    const executer = jest.spyOn(transaction, 'executer');
    await service.valider(demande(T.Achat));
    expect(executer).toHaveBeenCalledTimes(1);
  });

  it('modification annulée en cours d’écriture : l’opération d’origine, ses lignes et le stock sont rétablis', async () => {
    const { service, entetes, lignes, stocks } = monter();
    await stocks.create({ IDSTOCKS_PRODUITS: 100, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 50, QTE_ALCOOL: 20, QTE_PIQUETTE: 0 });
    const { entete } = await service.valider(demande(T.Achat));
    const avant = { entetes: await entetes.findAll(), lignes: await lignes.findAll(), stocks: await stocks.findAll() };
    jest.spyOn(lignes, 'create').mockRejectedValueOnce(new BusinessError('invalid', REFUS_BASE));
    await expect(service.valider(demande(T.Achat, { IDOPERATIONS_ENTETES: entete.IDOPERATIONS_ENTETES }))).rejects.toMatchObject({ message: REFUS_BASE });
    expect({ entetes: await entetes.findAll(), lignes: await lignes.findAll(), stocks: await stocks.findAll() }).toEqual(avant);
  });

  it('[OPE-R54] [COM-R9] [COM-R10] modification d’une opération modifiée entre-temps sur un autre poste : 409 avec le message de ZErreurBlocage', async () => {
    const { service, entetes } = monter();
    const { entete } = await service.valider(demande(T.Achat));
    const lue = { IDOPERATIONS_ENTETES: entete.IDOPERATIONS_ENTETES };
    // Un autre poste valide sa modification de la même opération : elle est réenregistrée sous un nouvel identifiant.
    await service.valider(demande(T.Achat, { ...lue, LIBELLE_OPERATION: 'Modifiée sur un autre poste' }));
    await expect(service.valider(demande(T.Achat, { ...lue, LIBELLE_OPERATION: 'Ma modification' }))).rejects.toMatchObject({
      category: 'conflict',
      code: CODE_CONFLIT_ECRITURE,
      message: "L'enregistrement est en cours de modification sur un autre poste.",
    });
    expect(await entetes.findAll()).toEqual([expect.objectContaining({ LIBELLE_OPERATION: 'Modifiée sur un autre poste', NUM_OPERATION: '000000001' })]);
  });

  it('[COM-R9] [COM-R10] modification d’une opération supprimée sur un autre poste : 409, rien n’est écrit ni numéroté', async () => {
    const { service, entetes } = monter();
    await expect(service.valider(demande(T.Achat, { IDOPERATIONS_ENTETES: 999 }))).rejects.toMatchObject({ category: 'conflict', message: MESSAGE_BLOCAGE });
    expect(await entetes.findAll()).toEqual([]);
    const { entete } = await service.valider(demande(T.Achat));
    expect(entete.NUM_OPERATION).toBe('000000001');
  });

  it('une liaison « aucun » (0) est enregistrée NULL', async () => {
    const { service } = monter();
    const { entete } = await service.valider(demande(T.Achat, { IDCLIENTS: 0 }));
    expect(entete.IDCLIENTS).toBeNull();
  });

  it('[COM-R108] aller-retour : valider puis supprimer l’inventaire rend le stock des validations sans cet inventaire', async () => {
    const achat = (date: string, qte: number) =>
      demande(T.Achat, { DATE_MVT: date }, { lignesEntrees: [{ IDPRODUITS: 1, QTE_ENTREE: qte, QTE_ALCOOL_ENTREE: qte / 2, QTE_PIQUETTE_ENTREE: 1 }] });
    const vente = demande(T.Vente, { DATE_MVT: '2025-03-10T09:00:00' }, { lignesSorties: [{ IDPRODUITS: 1, QTE_SORTIE: 3, QTE_ALCOOL_SORTIE: 1, QTE_PIQUETTE_SORTIE: 1 }] });
    const inventaire = demande(T.Inventaire, {}, {
      lignesSorties: [{ IDPRODUITS: 1, QTE_CONSTATEE: 100, QTE_ALCOOL_CONSTATEE: 40, QTE_PIQUETTE_CONSTATEE: 0, SAISIE_PAR_OPERATEUR: true }],
    });
    const quantites = async (s: ReturnType<typeof monter>['stocks']) =>
      (await s.findAll()).map(({ IDPRODUITS, IDSITES_DISTILLERIES, IDSOUS_ENTREPOSITAIRES, QTE, QTE_ALCOOL, QTE_PIQUETTE }) => ({
        IDPRODUITS: Number(IDPRODUITS), IDSITES_DISTILLERIES: Number(IDSITES_DISTILLERIES), IDSOUS_ENTREPOSITAIRES: Number(IDSOUS_ENTREPOSITAIRES),
        QTE: Number(QTE), QTE_ALCOOL: Number(QTE_ALCOOL), QTE_PIQUETTE: Number(QTE_PIQUETTE),
      }));

    const sans = monter();
    for (const saisie of [achat('2025-03-01T08:00:00', 10), vente, achat('2025-03-20T08:00:00', 6)]) await sans.service.valider(saisie);

    const avec = monter();
    await avec.service.valider(achat('2025-03-01T08:00:00', 10));
    await avec.service.valider(vente);
    const { entete } = await avec.service.valider(inventaire);
    await avec.service.valider(achat('2025-03-20T08:00:00', 6));
    expect(await avec.stocks.findAll()).toEqual([expect.objectContaining({ QTE: 106 })]);

    await avec.suppression.supprimer(String(entete.IDOPERATIONS_ENTETES), { motDePasse: 'mdp-niveau-3', confirme: true, confirmeIrreversible: true }, false);
    expect(await quantites(avec.stocks)).toEqual(await quantites(sans.stocks));
    expect(await quantites(avec.stocks)).toEqual([
      { IDPRODUITS: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 13, QTE_ALCOOL: 7, QTE_PIQUETTE: 1 },
    ]);
  });
});
