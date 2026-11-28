import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { TransfertsEtLivraisonsModule } from '../src/modules/transferts-et-livraisons/transferts-et-livraisons.module';

/** L1 — Transferts et livraisons : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L1 — Transferts et livraisons] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [TransfertsEtLivraisonsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/apport_transfert : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apport_transfert").send({ "CAMPAGNE": 1, "IDAPPORT_TYPE": 1, "IDSITES_DISTILLERIES_ORIGINE": 1, "IDSITES_DISTILLERIES_DESTINATION": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE": "Essai", "IDPRODUITS": 1, "IDTRANSPORTEURS": 1, "NUM_TIMBRE": "Essai", "NUM_DOC_ACCOMPAGNEMENT": "Essai", "POIDSNET": 1, "VOLUME": 1, "DEGRE": 1, "OBSERVATION": "Essai", "ALCP": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDVITI_RECETTES_DOUANES": 1, "NUM_TICKET": "Essai", "DATE_ARRIVEE": "2026-01-01T12:00:00", "FLAGFACTURETRANSPORTEUR": true, "NUMFACTURETRANSPORTEUR": "Essai", "DATEFACTURETRANSPORTEUR": "2026-01-01", "IDOPERATIONS_ENTETES_SORTIE": 1, "IDOPERATIONS_ENTETES_ENTREE": 1 }).expect(201);
    const id = String(created.body["IDAPPORT_TRANSFERT"]);
    await request(server).get("/api/apport_transfert").expect(200);
    await request(server).get(`/api/apport_transfert/${id}`).expect(200);
    await request(server).put(`/api/apport_transfert/${id}`).send({ "CAMPAGNE": 1, "IDAPPORT_TYPE": 1, "IDSITES_DISTILLERIES_ORIGINE": 1, "IDSITES_DISTILLERIES_DESTINATION": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE": "Essai modifié", "IDPRODUITS": 1, "IDTRANSPORTEURS": 1, "NUM_TIMBRE": "Essai modifié", "NUM_DOC_ACCOMPAGNEMENT": "Essai modifié", "POIDSNET": 1, "VOLUME": 1, "DEGRE": 1, "OBSERVATION": "Essai modifié", "ALCP": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDVITI_RECETTES_DOUANES": 1, "NUM_TICKET": "Essai modifié", "DATE_ARRIVEE": "2026-01-01T12:00:00", "FLAGFACTURETRANSPORTEUR": true, "NUMFACTURETRANSPORTEUR": "Essai modifié", "DATEFACTURETRANSPORTEUR": "2026-01-01", "IDOPERATIONS_ENTETES_SORTIE": 1, "IDOPERATIONS_ENTETES_ENTREE": 1 }).expect(200);
    await request(server).delete(`/api/apport_transfert/${id}`).expect(204);
    await request(server).get(`/api/apport_transfert/${id}`).expect(404);
  });

  it("/bon_livraison : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/bon_livraison").send({ "CAMPAGNE": 1, "IDAPPORTEURS": 1, "IDTRANSPORTEURS": 1, "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "QUANTITE": 1, "CODEPOSTAL": "Essai", "VILLE": "Essai", "NUM_ENVELOPPE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DATE_ENVELOPPE": "2026-01-01" }).expect(201);
    const id = String(created.body["IDBON_LIVRAISON"]);
    await request(server).get("/api/bon_livraison").expect(200);
    await request(server).get(`/api/bon_livraison/${id}`).expect(200);
    await request(server).put(`/api/bon_livraison/${id}`).send({ "CAMPAGNE": 1, "IDAPPORTEURS": 1, "IDTRANSPORTEURS": 1, "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "QUANTITE": 1, "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "NUM_ENVELOPPE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DATE_ENVELOPPE": "2026-01-01" }).expect(200);
    await request(server).delete(`/api/bon_livraison/${id}`).expect(204);
    await request(server).get(`/api/bon_livraison/${id}`).expect(404);
  });
});
