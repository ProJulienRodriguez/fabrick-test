import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ConnexionModule } from '../src/modules/connexion/connexion.module';

/** L19 — Connexion : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L19 — Connexion] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ConnexionModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/gpu_histomdp : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/gpu_histomdp").send({ "Login": "Essai", "Date_Maj": "2026-01-01", "MotPasse1": "Essai", "MotPasse2": "Essai", "MotPasse3": "Essai" }).expect(201);
    const id = String(created.body["IDGPU_HistoMdp"]);
    await request(server).get("/api/gpu_histomdp").expect(200);
    await request(server).get(`/api/gpu_histomdp/${id}`).expect(200);
    await request(server).put(`/api/gpu_histomdp/${id}`).send({ "Login": "Essai modifié", "Date_Maj": "2026-01-01", "MotPasse1": "Essai modifié", "MotPasse2": "Essai modifié", "MotPasse3": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/gpu_histomdp/${id}`).expect(204);
    await request(server).get(`/api/gpu_histomdp/${id}`).expect(404);
  });
});
