import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { MaintenanceDesDonneesModule } from '../src/modules/maintenance-des-donnees/maintenance-des-donnees.module';

/** L17 — Maintenance des données : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L17 — Maintenance des données] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [MaintenanceDesDonneesModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_champs_complements_valeurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_champs_complements_valeurs").send({ "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION": 1, "Complement_Numero": 1, "Table_Lie": "Essai", "IdEnrLie": 1, "Valeur": "Essai", "Campagne": 1 }).expect(201);
    const id = String(created.body["IDSYS_CHAMPS_COMPLEMENTS_VALEURS"]);
    await request(server).get("/api/sys_champs_complements_valeurs").expect(200);
    await request(server).get(`/api/sys_champs_complements_valeurs/${id}`).expect(200);
    await request(server).put(`/api/sys_champs_complements_valeurs/${id}`).send({ "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION": 1, "Complement_Numero": 1, "Table_Lie": "Essai modifié", "IdEnrLie": 1, "Valeur": "Essai modifié", "Campagne": 1 }).expect(200);
    await request(server).delete(`/api/sys_champs_complements_valeurs/${id}`).expect(204);
    await request(server).get(`/api/sys_champs_complements_valeurs/${id}`).expect(404);
  });
});
