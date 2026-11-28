import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { FacturationEtReglementsModule } from '../src/modules/facturation-et-reglements/facturation-et-reglements.module';

/** L8 — Facturation et règlements : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L8 — Facturation et règlements] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [FacturationEtReglementsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/banques : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/banques").send({ "T4RIBBANQ": "Essai", "T4RIBGUI": "Essai", "T4RIBCPTE": "Essai", "T4RIBCLE": "Essai", "T4RIBTITU": "Essai", "T4RIBNOMBANQ": "Essai", "T4RIBADRBANQ": "Essai", "T4RIBNO": "Essai", "T4BICCodeBANQ": "Essai", "T4BICCodeIsoPays": "Essai", "T4BICLocalisation": "Essai", "T4BICBranchCode": "Essai", "T4IBANCodePays": "Essai", "T4IBANCle": "Essai", "T4IBANBBAN": "Essai", "T4RUM": "Essai", "T4RUMDATE": "2026-01-01", "T4FRST": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUM_CPT": "Essai", "CODE_JOURNAL_CPT": "Essai", "PREFIXE_CPT": "Essai", "COMPTEUR_CPT": 1, "Ville": "Essai", "CodePostal": "Essai", "IDPAYS": 1 }).expect(201);
    const id = String(created.body["IDBANQUES"]);
    await request(server).get("/api/banques").expect(200);
    await request(server).get(`/api/banques/${id}`).expect(200);
    await request(server).put(`/api/banques/${id}`).send({ "T4RIBBANQ": "Essai modifié", "T4RIBGUI": "Essai modifié", "T4RIBCPTE": "Essai modifié", "T4RIBCLE": "Essai modifié", "T4RIBTITU": "Essai modifié", "T4RIBNOMBANQ": "Essai modifié", "T4RIBADRBANQ": "Essai modifié", "T4RIBNO": "Essai modifié", "T4BICCodeBANQ": "Essai modifié", "T4BICCodeIsoPays": "Essai modifié", "T4BICLocalisation": "Essai modifié", "T4BICBranchCode": "Essai modifié", "T4IBANCodePays": "Essai modifié", "T4IBANCle": "Essai modifié", "T4IBANBBAN": "Essai modifié", "T4RUM": "Essai modifié", "T4RUMDATE": "2026-01-01", "T4FRST": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUM_CPT": "Essai modifié", "CODE_JOURNAL_CPT": "Essai modifié", "PREFIXE_CPT": "Essai modifié", "COMPTEUR_CPT": 1, "Ville": "Essai modifié", "CodePostal": "Essai modifié", "IDPAYS": 1 }).expect(200);
    await request(server).delete(`/api/banques/${id}`).expect(204);
    await request(server).get(`/api/banques/${id}`).expect(404);
  });

  it("/factures_entetes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/factures_entetes").send({ "IDPREFACTURES_ENTETES": 1, "NUM_FACTURE": "Essai", "DATE_FACTURE": "2026-01-01", "PAYEE": true, "IDCCCAVET4": 1, "IDVIREMENTS": 1, "IDEXPORTS_COMPTABLES_FACTURE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDEXPORTS_COMPTABLES_REGLEMENT": 1, "NUM_PIECE_CPT_FACTURE": "Essai", "NUM_PIECE_CPT_REGLEMENT": "Essai" }).expect(201);
    const id = String(created.body["IDFACTURES_ENTETES"]);
    await request(server).get("/api/factures_entetes").expect(200);
    await request(server).get(`/api/factures_entetes/${id}`).expect(200);
    await request(server).put(`/api/factures_entetes/${id}`).send({ "IDPREFACTURES_ENTETES": 1, "NUM_FACTURE": "Essai modifié", "DATE_FACTURE": "2026-01-01", "PAYEE": true, "IDCCCAVET4": 1, "IDVIREMENTS": 1, "IDEXPORTS_COMPTABLES_FACTURE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDEXPORTS_COMPTABLES_REGLEMENT": 1, "NUM_PIECE_CPT_FACTURE": "Essai modifié", "NUM_PIECE_CPT_REGLEMENT": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/factures_entetes/${id}`).expect(204);
    await request(server).get(`/api/factures_entetes/${id}`).expect(404);
  });
});
