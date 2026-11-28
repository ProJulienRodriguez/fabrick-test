import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ApportsModule } from '../src/modules/apports/apports.module';

/** L15 — Apports : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L15 — Apports] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ApportsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/apports : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apports").send({ "CAMPAGNE": 1, "NUM_APPORT": "Essai", "FLAG_FICTIF": true, "IDAPPORT_TYPE": 1, "IDAPPORTEURS": 1, "IDCONTRAT": 1, "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "IDSOUS_ENTREPOSITAIRES": 1, "IDOPERATIONS_LIGNES": 1, "DATE": "2026-01-01", "POIDSBRUT": 1, "TARE": 1, "POIDSNET": 1, "VOLUME": 1, "DEGRE": 1, "DEGREB": 1, "DEGREA": 1, "ALCP": 1, "ALCPB": 1, "IDTRANSPORTEURS": 1, "TRANSPORT_ADHERENT": true, "NUM_DOC_ACCOMPAGNEMENT": "Essai", "NUEMPD": "Essai", "NUEMPA": "Essai", "NETRAF": 1, "ALCRAF": 1, "NETLAF": 1, "ALCLAF": 1, "FLFACTURE": "Essai", "OBSERVATION": "Essai", "FLAGANALYSE": true, "FLAGAPPORTANNULE": true, "NUM_APPORTANNULE": "Essai", "DATEANNULATION": "2026-01-01", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "TypeMLV": "Essai", "POIDSNETM": 1, "POIDSNETS": 1, "VOLUMEL": 1, "VOLUMEV": 1, "VOLUMEF": 1, "ALCPM": 1, "ALCPL": 1, "ALCPV": 1, "ALCPF": 1, "ALCPS": 1, "IDZONE_VITICOLE": 1, "IDTYPEVIN": 1, "NUM_ApportNumerique": 1, "ID_REPARTION": 1, "IDPRODUITS_PAIEMENT": 1, "IDPREFACTURES_ENTETES": 1, "ALCOOLOBTENU": 1, "ALCOOLOBTENUHorsTransport": 1, "BureauAccompagnement": "Essai", "FLAGFACTURETRANSPORTEUR": true, "NUMFACTURETRANSPORTEUR": "Essai", "DATEFACTURETRANSPORTEUR": "2026-01-01", "IDPREFACTURES_ENTETES_GROUPEMENT": 1, "DEGREALCOOL_OBTENU": 1, "FLAGCONTRATTERMINE": true }).expect(201);
    const id = String(created.body["IDAPPORTS"]);
    await request(server).get("/api/apports").expect(200);
    await request(server).get(`/api/apports/${id}`).expect(200);
    await request(server).put(`/api/apports/${id}`).send({ "CAMPAGNE": 1, "NUM_APPORT": "Essai modifié", "FLAG_FICTIF": true, "IDAPPORT_TYPE": 1, "IDAPPORTEURS": 1, "IDCONTRAT": 1, "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "IDSOUS_ENTREPOSITAIRES": 1, "IDOPERATIONS_LIGNES": 1, "DATE": "2026-01-01", "POIDSBRUT": 1, "TARE": 1, "POIDSNET": 1, "VOLUME": 1, "DEGRE": 1, "DEGREB": 1, "DEGREA": 1, "ALCP": 1, "ALCPB": 1, "IDTRANSPORTEURS": 1, "TRANSPORT_ADHERENT": true, "NUM_DOC_ACCOMPAGNEMENT": "Essai modifié", "NUEMPD": "Essai modifié", "NUEMPA": "Essai modifié", "NETRAF": 1, "ALCRAF": 1, "NETLAF": 1, "ALCLAF": 1, "FLFACTURE": "Essai modifié", "OBSERVATION": "Essai modifié", "FLAGANALYSE": true, "FLAGAPPORTANNULE": true, "NUM_APPORTANNULE": "Essai modifié", "DATEANNULATION": "2026-01-01", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "TypeMLV": "Essai modifié", "POIDSNETM": 1, "POIDSNETS": 1, "VOLUMEL": 1, "VOLUMEV": 1, "VOLUMEF": 1, "ALCPM": 1, "ALCPL": 1, "ALCPV": 1, "ALCPF": 1, "ALCPS": 1, "IDZONE_VITICOLE": 1, "IDTYPEVIN": 1, "NUM_ApportNumerique": 1, "ID_REPARTION": 1, "IDPRODUITS_PAIEMENT": 1, "IDPREFACTURES_ENTETES": 1, "ALCOOLOBTENU": 1, "ALCOOLOBTENUHorsTransport": 1, "BureauAccompagnement": "Essai modifié", "FLAGFACTURETRANSPORTEUR": true, "NUMFACTURETRANSPORTEUR": "Essai modifié", "DATEFACTURETRANSPORTEUR": "2026-01-01", "IDPREFACTURES_ENTETES_GROUPEMENT": 1, "DEGREALCOOL_OBTENU": 1, "FLAGCONTRATTERMINE": true }).expect(200);
    await request(server).delete(`/api/apports/${id}`).expect(204);
    await request(server).get(`/api/apports/${id}`).expect(404);
  });

  it("/histo_bonification : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/histo_bonification").send({ "DegreAvant": 1, "DegreApres": 1, "ALCPAvant": 1, "ALCPApres": 1, "IDAPPORTS": 1, "DateHeureBonif": "2026-01-01T12:00:00", "IDHISTO_BONIFICATION_PRECEDENTE": 0, "IDHISTO_BONIFICATION_SUIVANTE": 0 }).expect(201);
    const id = String(created.body["IDHISTO_BONIFICATION"]);
    await request(server).get("/api/histo_bonification").expect(200);
    await request(server).get(`/api/histo_bonification/${id}`).expect(200);
    await request(server).put(`/api/histo_bonification/${id}`).send({ "DegreAvant": 1, "DegreApres": 1, "ALCPAvant": 1, "ALCPApres": 1, "IDAPPORTS": 1, "DateHeureBonif": "2026-01-01T12:00:00", "IDHISTO_BONIFICATION_PRECEDENTE": 0, "IDHISTO_BONIFICATION_SUIVANTE": 0 }).expect(200);
    await request(server).delete(`/api/histo_bonification/${id}`).expect(204);
    await request(server).get(`/api/histo_bonification/${id}`).expect(404);
  });
});
