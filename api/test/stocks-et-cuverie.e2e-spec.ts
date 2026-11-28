import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { StocksEtCuverieModule } from '../src/modules/stocks-et-cuverie/stocks-et-cuverie.module';

/** L16 — Stocks et cuverie : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L16 — Stocks et cuverie] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [StocksEtCuverieModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_params_valeurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_params_valeurs").send({ "IDSYS_PARAMS_DEFINITIONS": 1, "Utilisateurs": "Essai", "Campagne": 1, "Valeur": "Essai", "IDSociete": 1 }).expect(201);
    const id = String(created.body["IDSYS_PARAMS_VALEURS"]);
    await request(server).get("/api/sys_params_valeurs").expect(200);
    await request(server).get(`/api/sys_params_valeurs/${id}`).expect(200);
    await request(server).put(`/api/sys_params_valeurs/${id}`).send({ "IDSYS_PARAMS_DEFINITIONS": 1, "Utilisateurs": "Essai modifié", "Campagne": 1, "Valeur": "Essai modifié", "IDSociete": 1 }).expect(200);
    await request(server).delete(`/api/sys_params_valeurs/${id}`).expect(204);
    await request(server).get(`/api/sys_params_valeurs/${id}`).expect(404);
  });
});
