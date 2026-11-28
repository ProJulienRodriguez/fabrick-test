import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ParametrageModule } from '../src/modules/parametrage/parametrage.module';

/** L4 — Paramétrage : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L4 — Paramétrage] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ParametrageModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_champs_complements_definition : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_champs_complements_definition").send({ "Complement_Numero": 1, "Table_Lie": "Essai", "Nom_Champ": "Essai", "Type_Champ": 1, "Obligatoire": true, "Nombre_Caracteres": 1, "Type_Majuscule": 1, "Borne_Min": "Essai", "Borne_Max": "Essai", "Nombre_Chiffre_Avant_Virgule": 1, "Nombre_Chiffre_Apres_Virgule": 1, "Separateur_Millier": true, "Choix": "Essai", "Commentaire": "Essai", "ReporterValeur": true, "ValeurMultiCampagne": true, "CodeCorrespondance": "Essai" }).expect(201);
    const id = String(created.body["IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"]);
    await request(server).get("/api/sys_champs_complements_definition").expect(200);
    await request(server).get(`/api/sys_champs_complements_definition/${id}`).expect(200);
    await request(server).put(`/api/sys_champs_complements_definition/${id}`).send({ "Complement_Numero": 1, "Table_Lie": "Essai modifié", "Nom_Champ": "Essai modifié", "Type_Champ": 1, "Obligatoire": true, "Nombre_Caracteres": 1, "Type_Majuscule": 1, "Borne_Min": "Essai modifié", "Borne_Max": "Essai modifié", "Nombre_Chiffre_Avant_Virgule": 1, "Nombre_Chiffre_Apres_Virgule": 1, "Separateur_Millier": true, "Choix": "Essai modifié", "Commentaire": "Essai modifié", "ReporterValeur": true, "ValeurMultiCampagne": true, "CodeCorrespondance": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_champs_complements_definition/${id}`).expect(204);
    await request(server).get(`/api/sys_champs_complements_definition/${id}`).expect(404);
  });

  it("/campagnes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/campagnes").send({ "CAMPAGNE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDCAMPAGNES"]);
    await request(server).get("/api/campagnes").expect(200);
    await request(server).get(`/api/campagnes/${id}`).expect(200);
    await request(server).put(`/api/campagnes/${id}`).send({ "CAMPAGNE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/campagnes/${id}`).expect(204);
    await request(server).get(`/api/campagnes/${id}`).expect(404);
  });
});
