import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ProduitsModule } from '../src/modules/produits/produits.module';

/** L14 — Produits : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L14 — Produits] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ProduitsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/apporttype_produit_zoneviti_typevin : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apporttype_produit_zoneviti_typevin").send({ "DEGMAXI": 1, "DEGMINI": 1, "IDAPPORT_TYPE": 1, "IDTYPEVIN": 1, "IDPRODUITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONE_VITICOLE": 1, "DEGOBL": true }).expect(201);
    const id = String(created.body["IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"]);
    await request(server).get("/api/apporttype_produit_zoneviti_typevin").expect(200);
    await request(server).get(`/api/apporttype_produit_zoneviti_typevin/${id}`).expect(200);
    await request(server).put(`/api/apporttype_produit_zoneviti_typevin/${id}`).send({ "DEGMAXI": 1, "DEGMINI": 1, "IDAPPORT_TYPE": 1, "IDTYPEVIN": 1, "IDPRODUITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONE_VITICOLE": 1, "DEGOBL": true }).expect(200);
    await request(server).delete(`/api/apporttype_produit_zoneviti_typevin/${id}`).expect(204);
    await request(server).get(`/api/apporttype_produit_zoneviti_typevin/${id}`).expect(404);
  });
});
