import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ApporteursModule } from '../src/modules/apporteurs/apporteurs.module';

/** L5 — Apporteurs : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L5 — Apporteurs] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ApporteursModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sous_entrepositaires : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sous_entrepositaires").send({ "IDSITES_DISTILLERIES": 1, "CODE_SOUS_ENTREPOSITAIRE": "Essai", "LIBELLE": "Essai", "NUM_ACCISE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodeFRAgrimer": "Essai" }).expect(201);
    const id = String(created.body["IDSOUS_ENTREPOSITAIRES"]);
    await request(server).get("/api/sous_entrepositaires").expect(200);
    await request(server).get(`/api/sous_entrepositaires/${id}`).expect(200);
    await request(server).put(`/api/sous_entrepositaires/${id}`).send({ "IDSITES_DISTILLERIES": 1, "CODE_SOUS_ENTREPOSITAIRE": "Essai modifié", "LIBELLE": "Essai modifié", "NUM_ACCISE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodeFRAgrimer": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sous_entrepositaires/${id}`).expect(204);
    await request(server).get(`/api/sous_entrepositaires/${id}`).expect(404);
  });

  it("/apporteurs_contacts : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apporteurs_contacts").send({ "IDCONTACTS": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDAPPORTEURS_CONTACTS"]);
    await request(server).get("/api/apporteurs_contacts").expect(200);
    await request(server).get(`/api/apporteurs_contacts/${id}`).expect(200);
    await request(server).put(`/api/apporteurs_contacts/${id}`).send({ "IDCONTACTS": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/apporteurs_contacts/${id}`).expect(204);
    await request(server).get(`/api/apporteurs_contacts/${id}`).expect(404);
  });

  it("/cccavet4 : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/cccavet4").send({ "T4RIBBANQ": "Essai", "T4RIBGUI": "Essai", "T4RIBCPTE": "Essai", "T4RIBCLE": "Essai", "T4RIBTITU": "Essai", "T4RIBNOMBANQ": "Essai", "T4RIBADRBANQ": "Essai", "T4RIBNO": "Essai", "T4BICCodeBANQ": "Essai", "T4BICCodeIsoPays": "Essai", "T4BICLocalisation": "Essai", "T4BICBranchCode": "Essai", "T4IBANCodePays": "Essai", "T4IBANCle": "Essai", "T4IBANBBAN": "Essai", "T4RUM": "Essai", "T4RUMDATE": "2026-01-01", "T4FRST": true, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodePostal": "Essai", "Ville": "Essai", "IDPAYS": 1, "AdresseSpecifique": true }).expect(201);
    const id = String(created.body["IDCCCAVET4"]);
    await request(server).get("/api/cccavet4").expect(200);
    await request(server).get(`/api/cccavet4/${id}`).expect(200);
    await request(server).put(`/api/cccavet4/${id}`).send({ "T4RIBBANQ": "Essai modifié", "T4RIBGUI": "Essai modifié", "T4RIBCPTE": "Essai modifié", "T4RIBCLE": "Essai modifié", "T4RIBTITU": "Essai modifié", "T4RIBNOMBANQ": "Essai modifié", "T4RIBADRBANQ": "Essai modifié", "T4RIBNO": "Essai modifié", "T4BICCodeBANQ": "Essai modifié", "T4BICCodeIsoPays": "Essai modifié", "T4BICLocalisation": "Essai modifié", "T4BICBranchCode": "Essai modifié", "T4IBANCodePays": "Essai modifié", "T4IBANCle": "Essai modifié", "T4IBANBBAN": "Essai modifié", "T4RUM": "Essai modifié", "T4RUMDATE": "2026-01-01", "T4FRST": true, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodePostal": "Essai modifié", "Ville": "Essai modifié", "IDPAYS": 1, "AdresseSpecifique": true }).expect(200);
    await request(server).delete(`/api/cccavet4/${id}`).expect(204);
    await request(server).get(`/api/cccavet4/${id}`).expect(404);
  });
});
