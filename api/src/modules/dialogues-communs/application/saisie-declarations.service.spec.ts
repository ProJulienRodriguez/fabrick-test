import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import type { Sv8Volume } from '../domain/sv8-volume';
import { MESSAGE_CAMPAGNE_SUR_4_CHIFFRES } from '../domain/rules/campagne-saisie';
import { FAMILLE_DR_SV8 } from '../domain/rules/parametres-dr-sv8';
import { InMemoryApporteursRepository } from '../infrastructure/persistence/apporteurs.repository';
import { InMemoryDeclarationRecolteRepository } from '../infrastructure/persistence/declaration-recolte.repository';
import { ReferentielSaisieEnMemoire } from '../infrastructure/persistence/referentiel-saisie.adapter';
import { InMemorySv8VolumeRepository } from '../infrastructure/persistence/sv8-volume.repository';
import { SaisieDeclarationsService } from './saisie-declarations.service';

const PARAMETRES: Array<[string, string, string]> = [
  [FAMILLE_DR_SV8, 'SV8_PRODUITDefaut', '100'],
  [FAMILLE_DR_SV8, 'ZONE_VITICOLEDefaut', '101'],
  [FAMILLE_DR_SV8, 'SV8_Rendement_prévisionnel', '130'],
];

/** Dépôt SV8 en mémoire qui refuse l'écriture comme la base (HEnregistre en échec). */
class Sv8QuiRefuse extends InMemorySv8VolumeRepository {
  refuser = false;

  async create(row: Partial<Sv8Volume>): Promise<Sv8Volume> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return super.create(row);
  }

  async update(id: string, row: Partial<Sv8Volume>): Promise<Sv8Volume | undefined> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return super.update(id, row);
  }
}

async function preparer(parametres = new ParametresEnMemoire(PARAMETRES)) {
  const apporteurs = new InMemoryApporteursRepository();
  const declarations = new InMemoryDeclarationRecolteRepository();
  const sv8 = new Sv8QuiRefuse();
  await apporteurs.create({ IDAPPORTEURS: 100, CODE_APPORTEUR: 'APP100', RAISON_SOCIALE: 'EARL Essai', EST_INACTIF: false, IDZONE_VITICOLE: 100 });
  await apporteurs.create({ IDAPPORTEURS: 101, CODE_APPORTEUR: 'APP101', RAISON_SOCIALE: 'SCEA Sans Zone', EST_INACTIF: false });
  await declarations.create({ IDDECLARATION_RECOLTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, VOLUME: 120, SURFACE: 1.5 });
  await sv8.create({ IDSV8_VOLUME: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 101, IDZONE_VITICOLE: 100, HLPRO: 4, ALCLIV: 0.4 });
  const referentiel = new ReferentielSaisieEnMemoire(new Map([[100, 'Zone essai']]), [
    { IDZONE_VITICOLE: 100, IDSV8_PRODUIT: 100, TAUX: '0.12' },
    { IDZONE_VITICOLE: 101, IDSV8_PRODUIT: 100, TAUX: '0.2' },
  ]);
  const service = new SaisieDeclarationsService(declarations, sv8, apporteurs, referentiel, parametres, new TransactionEnMemoire());
  return { declarations, sv8, service };
}

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    if (erreur instanceof BusinessError) return erreur;
    throw erreur;
  }
  throw new Error('refus attendu');
}

describe('SaisieDeclarationsService (fenêtre interne ZI_DR_SV8, grille des déclarations)', () => {
  it('[COM-R3] [COM-R4] [COM-R5] cas passant : lit les réglages d’ouverture (Parametre_Lit "Apporteurs[DRSV8]")', async () => {
    const { service } = await preparer();
    expect(await service.reglages()).toEqual({ IDSV8_PRODUIT_Defaut: 100, IDZONE_VITICOLE_Defaut: 101, RENDEMENT_PREVISIONNEL: 130 });
  });

  it('[COM-R5] refuse l’ouverture si un paramètre n’est pas défini', async () => {
    const { service } = await preparer(new ParametresEnMemoire([PARAMETRES[0]]));
    const erreur = await refus(service.reglages());
    expect([erreur.category, erreur.message]).toEqual(['invalid', "Le paramètre Apporteurs[DRSV8] ZONE_VITICOLEDefaut n'est pas défini comme un paramètre valide"]);
  });

  it('[COM-R3] [COM-R4] contrôlent la famille et la clé avant la lecture (familles et clés de l’écran valides)', async () => {
    const { service } = await preparer();
    await expect(service.reglages()).resolves.toBeDefined();
  });

  it('[COM-R7] Est_Parametre_Valide : une définition sans valeur suffit (Vrai, lu 0), une définition absente fait refuser l’ouverture (Faux)', async () => {
    const definis = new ParametresEnMemoire([], [
      [FAMILLE_DR_SV8, 'SV8_PRODUITDefaut'],
      [FAMILLE_DR_SV8, 'ZONE_VITICOLEDefaut'],
      [FAMILLE_DR_SV8, 'SV8_Rendement_prévisionnel'],
    ]);
    expect(await (await preparer(definis)).service.reglages()).toEqual({ IDSV8_PRODUIT_Defaut: 0, IDZONE_VITICOLE_Defaut: 0, RENDEMENT_PREVISIONNEL: 0 });
    const sansDefinition = new ParametresEnMemoire([], [[FAMILLE_DR_SV8, 'SV8_PRODUITDefaut']]);
    const erreur = await refus((await preparer(sansDefinition)).service.reglages());
    expect([erreur.category, erreur.message]).toEqual(['invalid', "Le paramètre Apporteurs[DRSV8] ZONE_VITICOLEDefaut n'est pas défini comme un paramètre valide"]);
  });

  it('liste les lignes de la base avec le SV8 et le poids estimé (AFFICHE_DR)', async () => {
    const { service } = await preparer();
    const lignes = await service.lister({ IDAPPORTEURS: 100, CAMPAGNE: 0 });
    expect(lignes).toEqual([
      expect.objectContaining({ IDDECLARATION_RECOLTE: 100, CAMPAGNE: 2024, VOLUME_SV8: '4.000000', RENDEMENT: '80.000000', POIDSESTIME: '15600.000000' }),
    ]);
  });

  it('liste sans poids estimé si le rendement prévisionnel ne peut pas être lu', async () => {
    const { service } = await preparer(new ParametresEnMemoire());
    expect((await service.lister({ IDAPPORTEURS: 100, CAMPAGNE: 0 }))[0].POIDSESTIME).toBeNull();
  });

  it('enregistre une déclaration valide sans toucher au SV8 quand il n’est pas modifié', async () => {
    const { service, declarations, sv8 } = await preparer(new ParametresEnMemoire());
    const resultat = await service.enregistrer({ IDAPPORTEURS: 101, CAMPAGNE: 2025, VOLUME: 50, SURFACE: 1 });
    expect(resultat.declaration).toMatchObject({ IDAPPORTEURS: 101, CAMPAGNE: 2025, VOLUME: 50 });
    expect(await declarations.findAll()).toHaveLength(2);
    expect(await sv8.findAll()).toHaveLength(1);
  });

  it('refuse une campagne de moins de 4 chiffres (CAMPAGNE < 1000)', async () => {
    const { service, declarations } = await preparer();
    const erreur = await refus(service.enregistrer({ IDAPPORTEURS: 101, CAMPAGNE: 202, VOLUME: 50 }));
    expect([erreur.category, erreur.message]).toEqual(['invalid', MESSAGE_CAMPAGNE_SUR_4_CHIFFRES]);
    expect(await declarations.findAll()).toHaveLength(1);
  });

  it('écrit le SV8 du produit par défaut : volume moins le déjà affecté, taux de la zone si seul le volume est saisi', async () => {
    const { service, sv8 } = await preparer();
    const resultat = await service.enregistrer({
      IDDECLARATION_RECOLTE: 100,
      IDAPPORTEURS: 100,
      CAMPAGNE: 2024,
      VOLUME: 120,
      VOLUME_SV8: 15,
      VOLUME_SV8_MODIFIE: true,
      ALCOOL_SV8: '0.4',
    });
    const ligne = (await sv8.findAll()).find((l) => l.IDSV8_PRODUIT === 100);
    expect(ligne).toMatchObject({ CAMPAGNE: 2024, IDAPPORTEURS: 100, IDZONE_VITICOLE: 100, TAUX: '0.12', HLPRO: '11.000000', ALCLIV: '0.000000' });
    expect(resultat).toMatchObject({ VOLUME_SV8: '15.000000', ALCOOL_SV8: '0.400000' });
  });

  it('[COM-R11] Voir : HEnregistre(SV8_VOLUME) en échec → refus « [22] », la déclaration n’est pas enregistrée', async () => {
    const { service, declarations, sv8 } = await preparer();
    sv8.refuser = true;
    const erreur = await refus(
      service.enregistrer({ IDDECLARATION_RECOLTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, VOLUME: 125, VOLUME_SV8: 15, VOLUME_SV8_MODIFIE: true, ALCOOL_SV8: '0.4' }),
    );
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await declarations.findOne('100')).toMatchObject({ VOLUME: 120 });
    sv8.refuser = false;
    const resultat = await service.enregistrer({ IDDECLARATION_RECOLTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, VOLUME: 125, VOLUME_SV8: 15, VOLUME_SV8_MODIFIE: true, ALCOOL_SV8: '0.4' });
    expect(resultat.declaration).toMatchObject({ VOLUME: 125 });
  });

  it('prend la zone par défaut pour un apporteur sans zone', async () => {
    const { service, sv8 } = await preparer();
    await service.enregistrer({ IDAPPORTEURS: 101, CAMPAGNE: 2025, VOLUME: 50, VOLUME_SV8: 10, VOLUME_SV8_MODIFIE: true, ALCOOL_SV8: 0 });
    expect((await sv8.findAll()).find((l) => l.IDAPPORTEURS === 101)).toMatchObject({ IDZONE_VITICOLE: 101, TAUX: '0.2' });
  });

  it('[COM-R5] annule l’enregistrement de la déclaration si le produit SV8 par défaut ne peut pas être lu (VALIDE_SAISIE_DR)', async () => {
    const { service, declarations } = await preparer(new ParametresEnMemoire());
    const erreur = await refus(service.enregistrer({ IDAPPORTEURS: 101, CAMPAGNE: 2025, VOLUME: 50, ALCOOL_SV8: 1, ALCOOL_SV8_MODIFIE: true }));
    expect(erreur.message).toBe("Le paramètre Apporteurs[DRSV8] SV8_PRODUITDefaut n'est pas défini comme un paramètre valide");
    expect(await declarations.findAll()).toHaveLength(1);
  });

  it('Supp_DECLARATION : pose la question d’origine, puis supprime après Oui', async () => {
    const { service, declarations } = await preparer();
    const erreur = await refus(service.supprimer('100', false));
    expect([erreur.code, erreur.message]).toEqual([
      CODE_CONFIRMATION_REQUISE,
      'Confirmez-vous la suppression de la ligne de déclaration de EARL Essai campagne : 2024 ?',
    ]);
    expect(await declarations.findOne('100')).toBeDefined();
    await service.supprimer('100', true);
    expect(await declarations.findOne('100')).toBeUndefined();
  });
});
