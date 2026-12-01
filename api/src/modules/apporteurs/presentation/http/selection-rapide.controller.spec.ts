import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessError } from '../../../../core/errors/business-error';
import { BusinessErrorFilter } from '../../../../core/errors/business-error.filter';
import { SelectionRapideService } from '../../application/selection-rapide.service';
import { SelectionRapideSourcesPort } from '../../application/ports/selection-rapide-sources.port';
import { MESSAGE_AUCUN_ENREGISTREMENT } from '../../domain/rules/selection-rapide';
import type { AdressesEmailApporteur, LigneRattachee } from '../../domain/selection-rapide';
import { SelectionRapideController } from './selection-rapide.controller';

/** Doublure du port : apporteurs 1 à 3, DR de 2025 pour l'apporteur 2, un RIB pour l'apporteur 1. */
class SourcesDeTest extends SelectionRapideSourcesPort {
  constructor(private readonly apporteursDisponibles = true) {
    super();
  }

  async apporteurs(): Promise<number[]> {
    if (!this.apporteursDisponibles) throw new BusinessError('not_implemented', 'Sélection rapide : « Apporteurs » n’est pas encore disponible.');
    return [1, 2, 3];
  }

  async apporteursNonSupprimables(): Promise<number[]> {
    return [];
  }

  async adressesEmail(): Promise<AdressesEmailApporteur[]> {
    return [];
  }

  estAdresseEmailValide(): boolean {
    return true;
  }

  async campagneEnCours(): Promise<number> {
    return 2025;
  }

  async mouvementsDeParts(): Promise<LigneRattachee[]> {
    return [];
  }

  async apporteursAvecParts(): Promise<number[]> {
    return [];
  }

  async apporteursAvecDeclaration(campagne: number): Promise<number[]> {
    return campagne === 2025 ? [2] : [];
  }

  async apporteursAvecSv8(): Promise<number[]> {
    return [];
  }

  async apports(): Promise<LigneRattachee[]> {
    return [];
  }

  async apporteursAvecApports(): Promise<number[]> {
    return [];
  }

  async ribs(): Promise<LigneRattachee[]> {
    return [{ id: 100, idApporteur: 1 }];
  }
}

async function application(sources: SelectionRapideSourcesPort): Promise<INestApplication> {
  const moduleRef = await Test.createTestingModule({
    controllers: [SelectionRapideController],
    providers: [SelectionRapideService, { provide: SelectionRapideSourcesPort, useValue: sources }],
  }).compile();
  const app = moduleRef.createNestApplication();
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new BusinessErrorFilter());
  await app.init();
  return app;
}

describe('[L5 — Apporteurs] POST /api/apporteurs/selection-rapide (Fen_SR_Apporteurs)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await application(new SourcesDeTest());
  });

  afterAll(async () => {
    await app.close();
  });

  it('Appliquer_Ensembles l. 471-472 : corps vide → tous les apporteurs et « Apporteur(s) sélectionné(s) : 3/3 »', async () => {
    const reponse = await request(app.getHttpServer()).post('/api/apporteurs/selection-rapide').send({}).expect(200);
    expect(reponse.body).toEqual({ identifiants: [1, 2, 3], selectionnes: 3, total: 3, libelleTotal: 'Apporteur(s) sélectionné(s) : 3/3', ensembles: [] });
  });

  it('Calcule_Ensembles l. 753-816 et 871-908, Appliquer_Ensembles l. 456-463 : DR OU RIB, compteur de chaque ensemble', async () => {
    const reponse = await request(app.getHttpServer())
      .post('/api/apporteurs/selection-rapide')
      .send({ ensemble3: { actif: true, possedeDR: { actif: true, oui: true } }, ensemble5: { actif: true, possedeRib: { actif: true, oui: true } }, operateur: 'OU' })
      .expect(200);
    expect(reponse.body.identifiants).toEqual([1, 2]);
    expect(reponse.body.ensembles).toEqual([
      { ensemble: 3, selectionnes: 1, total: 3, libelle: 'Apporteur(s) : 1/3' },
      { ensemble: 5, selectionnes: 1, total: 3, libelle: 'Apporteur(s) : 1/3' },
    ]);
  });

  it('Appliquer_Ensembles l. 476-478 : inversion de la sélection', async () => {
    const reponse = await request(app.getHttpServer())
      .post('/api/apporteurs/selection-rapide')
      .send({ ensemble5: { actif: true, possedeRib: { actif: true, oui: true } }, inverser: true })
      .expect(200);
    expect(reponse.body.identifiants).toEqual([2, 3]);
  });

  it('Applique_Filtre_A_Liste l. 367-378 : « Valider » sans apporteur retenu → 400 « Aucun enregistrement ne correspond à cette sélection. »', async () => {
    const reponse = await request(app.getHttpServer())
      .post('/api/apporteurs/selection-rapide/valider')
      .send({ ensemble1: { actif: true, apporteurs: { dansLaSelection: true, identifiants: [99] } } })
      .expect(400);
    expect(reponse.body.message).toBe(MESSAGE_AUCUN_ENREGISTREMENT);
    await request(app.getHttpServer()).post('/api/apporteurs/selection-rapide/valider').send({}).expect(200);
  });

  it('BTN_Selection l. 1514-1518 : « Dans la sélection » sans identifiant choisi est une saisie invalide (400)', async () => {
    await request(app.getHttpServer())
      .post('/api/apporteurs/selection-rapide')
      .send({ ensemble5: { actif: true, rib: { actif: true, dansLaSelection: true, identifiants: [] } } })
      .expect(400);
  });

  it('Sans surface du propriétaire des apporteurs (DEC-31) : 501 avec un message sans détail technique', async () => {
    const provisoire = await application(new SourcesDeTest(false));
    const reponse = await request(provisoire.getHttpServer()).post('/api/apporteurs/selection-rapide').send({}).expect(501);
    expect(reponse.body.message).toBe('Sélection rapide : « Apporteurs » n’est pas encore disponible.');
    await provisoire.close();
  });
});
