import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { UtilisateursEtDroitsModule } from '../src/modules/utilisateurs-et-droits/utilisateurs-et-droits.module';

/** L12 — Utilisateurs et droits : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L12 — Utilisateurs et droits] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [UtilisateursEtDroitsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_compteurjdb : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_compteurjdb").send({ "Libelle": "Essai" }).expect(201);
    const id = String(created.body["IDSYS_CompteurJDB"]);
    await request(server).get("/api/sys_compteurjdb").expect(200);
    await request(server).get(`/api/sys_compteurjdb/${id}`).expect(200);
    await request(server).put(`/api/sys_compteurjdb/${id}`).send({ "Libelle": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_compteurjdb/${id}`).expect(204);
    await request(server).get(`/api/sys_compteurjdb/${id}`).expect(404);
  });

  it("/journal_de_bord : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/journal_de_bord").send({ "NumAction": 1, "DateHeureLocale": "2026-01-01T12:00:00", "DateHeureServeur": "2026-01-01T12:00:00", "Libelle_Action": "Essai", "Etape": "Essai", "Divers1": "Essai", "Divers2": "Essai", "CheminAssocie": "Essai", "Commentaire": "Essai", "Utilisateur": "Essai", "NomMachine": "Essai", "Version": "Essai" }).expect(201);
    const id = String(created.body["IDJOURNAL_DE_BORD"]);
    await request(server).get("/api/journal_de_bord").expect(200);
    await request(server).get(`/api/journal_de_bord/${id}`).expect(200);
    await request(server).put(`/api/journal_de_bord/${id}`).send({ "NumAction": 1, "DateHeureLocale": "2026-01-01T12:00:00", "DateHeureServeur": "2026-01-01T12:00:00", "Libelle_Action": "Essai modifié", "Etape": "Essai modifié", "Divers1": "Essai modifié", "Divers2": "Essai modifié", "CheminAssocie": "Essai modifié", "Commentaire": "Essai modifié", "Utilisateur": "Essai modifié", "NomMachine": "Essai modifié", "Version": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/journal_de_bord/${id}`).expect(204);
    await request(server).get(`/api/journal_de_bord/${id}`).expect(404);
  });
});
