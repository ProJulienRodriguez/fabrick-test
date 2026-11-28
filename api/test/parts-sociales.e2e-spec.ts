import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { PartsSocialesModule } from '../src/modules/parts-sociales/parts-sociales.module';

/** L11 — Parts sociales : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L11 — Parts sociales] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [PartsSocialesModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/parts_historique_mvt : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/parts_historique_mvt").send({ "CAMPAGNE": 1, "NUM_ORDRE": "Essai", "NUM_FOLIO": "Essai", "DATE_MVT": "2026-01-01", "IDPARTS_CODEMVT": 1, "IDPARTS_TYPE": 1, "IDAPPORTEURS": 1, "DEBIT": 1, "CREDIT": 1, "LIBELLE": "Essai", "OBSERVATION": "Essai", "IDAPPORTEURS_CONTREPARTIE": 1, "MOUVEMENT_VALIDE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDPARTS_HISTORIQUE"]);
    await request(server).get("/api/parts_historique_mvt").expect(200);
    await request(server).get(`/api/parts_historique_mvt/${id}`).expect(200);
    await request(server).put(`/api/parts_historique_mvt/${id}`).send({ "CAMPAGNE": 1, "NUM_ORDRE": "Essai modifié", "NUM_FOLIO": "Essai modifié", "DATE_MVT": "2026-01-01", "IDPARTS_CODEMVT": 1, "IDPARTS_TYPE": 1, "IDAPPORTEURS": 1, "DEBIT": 1, "CREDIT": 1, "LIBELLE": "Essai modifié", "OBSERVATION": "Essai modifié", "IDAPPORTEURS_CONTREPARTIE": 1, "MOUVEMENT_VALIDE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/parts_historique_mvt/${id}`).expect(204);
    await request(server).get(`/api/parts_historique_mvt/${id}`).expect(404);
  });
});
