import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { CourriersEtLiensModule } from '../src/modules/courriers-et-liens/courriers-et-liens.module';

/** L9 — Courriers et liens : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L9 — Courriers et liens] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [CourriersEtLiensModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/emailing_detail : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/emailing_detail").send({ "IDEMAILING_ENTETE": 1, "IDAPPORTEURS": 1, "ADRESSEEMAIL": "Essai", "PIECEJOINTE": "Essai", "ENVOIPARCOURRIER": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ADRESSEEMAIL2": "Essai", "ADRESSEEMAIL3": "Essai", "STATUTENVOI": "Essai" }).expect(201);
    const id = String(created.body["IDEMAILING_DETAIL"]);
    await request(server).get("/api/emailing_detail").expect(200);
    await request(server).get(`/api/emailing_detail/${id}`).expect(200);
    await request(server).put(`/api/emailing_detail/${id}`).send({ "IDEMAILING_ENTETE": 1, "IDAPPORTEURS": 1, "ADRESSEEMAIL": "Essai modifié", "PIECEJOINTE": "Essai modifié", "ENVOIPARCOURRIER": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ADRESSEEMAIL2": "Essai modifié", "ADRESSEEMAIL3": "Essai modifié", "STATUTENVOI": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/emailing_detail/${id}`).expect(204);
    await request(server).get(`/api/emailing_detail/${id}`).expect(404);
  });

  it("/emailing_entete : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/emailing_entete").send({ "DATE": "2026-01-01", "HEURE": "12:00:00", "LIBELLE": "Essai", "OBJETDUMAIL": "Essai", "CORPSDUMAIL": "Essai", "LETTRESCOURRIER": "Essai", "DEMANDEACCUSEDELECTURE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PIECEJOINTE_COMPLEMENTAIRE_NOM": "Essai", "PIECEJOINTE_COMPLEMENTAIRE": "Essai", "STATUTENVOI": "Essai" }).expect(201);
    const id = String(created.body["IDEMAILING_ENTETE"]);
    await request(server).get("/api/emailing_entete").expect(200);
    await request(server).get(`/api/emailing_entete/${id}`).expect(200);
    await request(server).put(`/api/emailing_entete/${id}`).send({ "DATE": "2026-01-01", "HEURE": "12:00:00", "LIBELLE": "Essai modifié", "OBJETDUMAIL": "Essai modifié", "CORPSDUMAIL": "Essai modifié", "LETTRESCOURRIER": "Essai modifié", "DEMANDEACCUSEDELECTURE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PIECEJOINTE_COMPLEMENTAIRE_NOM": "Essai modifié", "PIECEJOINTE_COMPLEMENTAIRE": "Essai modifié", "STATUTENVOI": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/emailing_entete/${id}`).expect(204);
    await request(server).get(`/api/emailing_entete/${id}`).expect(404);
  });

  it("/email_editon : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/email_editon").send({ "ReferenceEtat": "Essai", "Objetemail": "Essai", "CorpsEmail": "Essai" }).expect(201);
    const id = String(created.body["IDEMAIL_EDITON"]);
    await request(server).get("/api/email_editon").expect(200);
    await request(server).get(`/api/email_editon/${id}`).expect(200);
    await request(server).put(`/api/email_editon/${id}`).send({ "ReferenceEtat": "Essai modifié", "Objetemail": "Essai modifié", "CorpsEmail": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/email_editon/${id}`).expect(204);
    await request(server).get(`/api/email_editon/${id}`).expect(404);
  });
});
