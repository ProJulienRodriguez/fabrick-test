import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { NomenclaturesDouanieresModule } from '../src/modules/nomenclatures-douanieres/nomenclatures-douanieres.module';

/** L6 — Nomenclatures douanières : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L6 — Nomenclatures douanières] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [NomenclaturesDouanieresModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/zcodespostaux : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/zcodespostaux").send({ "CodePostal": "Essai", "Ville": "Essai", "Departement": "Essai", "Region": "Essai", "Commune": "Essai", "Arrondissement": "Essai", "Canton": "Essai", "ChefLieu": 1, "CDC": "Essai", "FlagCommune": true }).expect(201);
    const id = String(created.body["IDZCODESPOSTAUX"]);
    await request(server).get("/api/zcodespostaux").expect(200);
    await request(server).get(`/api/zcodespostaux/${id}`).expect(200);
    await request(server).put(`/api/zcodespostaux/${id}`).send({ "CodePostal": "Essai modifié", "Ville": "Essai modifié", "Departement": "Essai modifié", "Region": "Essai modifié", "Commune": "Essai modifié", "Arrondissement": "Essai modifié", "Canton": "Essai modifié", "ChefLieu": 1, "CDC": "Essai modifié", "FlagCommune": true }).expect(200);
    await request(server).delete(`/api/zcodespostaux/${id}`).expect(204);
    await request(server).get(`/api/zcodespostaux/${id}`).expect(404);
  });
});
