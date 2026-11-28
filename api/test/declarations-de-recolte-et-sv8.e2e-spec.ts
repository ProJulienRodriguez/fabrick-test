import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { DeclarationsDeRecolteEtSv8Module } from '../src/modules/declarations-de-recolte-et-sv8/declarations-de-recolte-et-sv8.module';

/** L10 — Déclarations de récolte et SV8 : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L10 — Déclarations de récolte et SV8] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [DeclarationsDeRecolteEtSv8Module] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/alcool_obtenu : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/alcool_obtenu").send({ "IDSITES_DISTILLERIES": 1, "TypeMLV": "Essai", "HLAlcoolObtenu": 1, "CAMPAGNE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DegreObtenu": 1, "DoitEtreAffecte": true, "DegreObtenuNonarrondi": 1 }).expect(201);
    const id = String(created.body["IDALCOOL_OBTENU"]);
    await request(server).get("/api/alcool_obtenu").expect(200);
    await request(server).get(`/api/alcool_obtenu/${id}`).expect(200);
    await request(server).put(`/api/alcool_obtenu/${id}`).send({ "IDSITES_DISTILLERIES": 1, "TypeMLV": "Essai modifié", "HLAlcoolObtenu": 1, "CAMPAGNE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DegreObtenu": 1, "DoitEtreAffecte": true, "DegreObtenuNonarrondi": 1 }).expect(200);
    await request(server).delete(`/api/alcool_obtenu/${id}`).expect(204);
    await request(server).get(`/api/alcool_obtenu/${id}`).expect(404);
  });

  it("/apport_transfert_repartition : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apport_transfert_repartition").send({ "POIDSNET": 1, "VOLUME": 1, "ALCP": 1, "IDAPPORT_TRANSFERT": 1, "IDAPPORTS": 1, "ALCOOLOBTENU": 1 }).expect(201);
    const id = String(created.body["IDAPPORT_TRANSFERT_REPARTITION"]);
    await request(server).get("/api/apport_transfert_repartition").expect(200);
    await request(server).get(`/api/apport_transfert_repartition/${id}`).expect(200);
    await request(server).put(`/api/apport_transfert_repartition/${id}`).send({ "POIDSNET": 1, "VOLUME": 1, "ALCP": 1, "IDAPPORT_TRANSFERT": 1, "IDAPPORTS": 1, "ALCOOLOBTENU": 1 }).expect(200);
    await request(server).delete(`/api/apport_transfert_repartition/${id}`).expect(204);
    await request(server).get(`/api/apport_transfert_repartition/${id}`).expect(404);
  });
});
