import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { DeclarationsReglementairesModule } from '../src/modules/declarations-reglementaires/declarations-reglementaires.module';

/** L3 — Déclarations réglementaires : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L3 — Déclarations réglementaires] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [DeclarationsReglementairesModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/etat_fragrimer_entete : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/etat_fragrimer_entete").send({ "TypeEtat": "Essai", "LIBELLE": "Essai", "DateEtat": "2026-01-01", "DebutPeriode": "2026-01-01", "FinPeriode": "2026-01-01", "OBSERVATIONS": "Essai", "Commentaire": "Essai", "TypeMLV": "Essai", "ALCPAAffecter": 1, "VOLUMEAAffecter": 1, "PDSAAffecter": 1, "CoefObtentionAlcool": 1, "AlcoolAObtenir": 1, "AideDistillation": true, "Experimentation": true, "Collecte": true, "SoldeAnnexe": true, "Redistillation": true, "AideCarbuIndustrie": true, "DateExport": "2026-01-01", "Campagne": 1, "IDAPPORT_TYPE": 1, "IDSITES_DISTILLERIES_Apport": 1, "IDSITES_DISTILLERIES_Annexe": 1, "IDTYPE_ALCOOL": 1, "TypeDeVin": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ModeCalcul": 1, "AlcoolLivre": 1, "DateLivraison": "2026-01-01" }).expect(201);
    const id = String(created.body["IDETAT_FRAGRIMER_ENTETE"]);
    await request(server).get("/api/etat_fragrimer_entete").expect(200);
    await request(server).get(`/api/etat_fragrimer_entete/${id}`).expect(200);
    await request(server).put(`/api/etat_fragrimer_entete/${id}`).send({ "TypeEtat": "Essai modifié", "LIBELLE": "Essai modifié", "DateEtat": "2026-01-01", "DebutPeriode": "2026-01-01", "FinPeriode": "2026-01-01", "OBSERVATIONS": "Essai modifié", "Commentaire": "Essai modifié", "TypeMLV": "Essai modifié", "ALCPAAffecter": 1, "VOLUMEAAffecter": 1, "PDSAAffecter": 1, "CoefObtentionAlcool": 1, "AlcoolAObtenir": 1, "AideDistillation": true, "Experimentation": true, "Collecte": true, "SoldeAnnexe": true, "Redistillation": true, "AideCarbuIndustrie": true, "DateExport": "2026-01-01", "Campagne": 1, "IDAPPORT_TYPE": 1, "IDSITES_DISTILLERIES_Apport": 1, "IDSITES_DISTILLERIES_Annexe": 1, "IDTYPE_ALCOOL": 1, "TypeDeVin": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ModeCalcul": 1, "AlcoolLivre": 1, "DateLivraison": "2026-01-01" }).expect(200);
    await request(server).delete(`/api/etat_fragrimer_entete/${id}`).expect(204);
    await request(server).get(`/api/etat_fragrimer_entete/${id}`).expect(404);
  });

  it("/etat_fragrimer_detail : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/etat_fragrimer_detail").send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTS": 1, "VSI": true, "PDSAffecte": 1, "VOLAffecte": 1, "ALCPAffecte": 1, "AlcObtenuAffecte": 1, "AlcLivre": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDETAT_FRAGRIMER_DETAIL"]);
    await request(server).get("/api/etat_fragrimer_detail").expect(200);
    await request(server).get(`/api/etat_fragrimer_detail/${id}`).expect(200);
    await request(server).put(`/api/etat_fragrimer_detail/${id}`).send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTS": 1, "VSI": true, "PDSAffecte": 1, "VOLAffecte": 1, "ALCPAffecte": 1, "AlcObtenuAffecte": 1, "AlcLivre": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/etat_fragrimer_detail/${id}`).expect(204);
    await request(server).get(`/api/etat_fragrimer_detail/${id}`).expect(404);
  });

  it("/etat_fragrimer_produits : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/etat_fragrimer_produits").send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDPRODUITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDETAT_FRAGRIMER_PRODUITS"]);
    await request(server).get("/api/etat_fragrimer_produits").expect(200);
    await request(server).get(`/api/etat_fragrimer_produits/${id}`).expect(200);
    await request(server).put(`/api/etat_fragrimer_produits/${id}`).send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDPRODUITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/etat_fragrimer_produits/${id}`).expect(204);
    await request(server).get(`/api/etat_fragrimer_produits/${id}`).expect(404);
  });

  it("/etat_fragrimer_apporteurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/etat_fragrimer_apporteurs").send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDETAT_FRAGRIMER_APPORTEURS"]);
    await request(server).get("/api/etat_fragrimer_apporteurs").expect(200);
    await request(server).get(`/api/etat_fragrimer_apporteurs/${id}`).expect(200);
    await request(server).put(`/api/etat_fragrimer_apporteurs/${id}`).send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/etat_fragrimer_apporteurs/${id}`).expect(204);
    await request(server).get(`/api/etat_fragrimer_apporteurs/${id}`).expect(404);
  });

  it("/etat_fragrimer_apports : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/etat_fragrimer_apports").send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDETAT_FRAGRIMER_APPORTS"]);
    await request(server).get("/api/etat_fragrimer_apports").expect(200);
    await request(server).get(`/api/etat_fragrimer_apports/${id}`).expect(200);
    await request(server).put(`/api/etat_fragrimer_apports/${id}`).send({ "IDETAT_FRAGRIMER_ENTETE": 1, "IDAPPORTS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/etat_fragrimer_apports/${id}`).expect(204);
    await request(server).get(`/api/etat_fragrimer_apports/${id}`).expect(404);
  });

  it("/drm_compteurs_alcool_mensuel : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/drm_compteurs_alcool_mensuel").send({ "IDSITES_DISTILLERIES": 1, "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai", "AAAAMM": "Essai", "INDEX_VOLUME": 1, "INDEX_ALCOOL": 1 }).expect(201);
    const id = String(created.body["id"]);
    await request(server).get("/api/drm_compteurs_alcool_mensuel").expect(200);
    await request(server).get(`/api/drm_compteurs_alcool_mensuel/${id}`).expect(200);
    await request(server).put(`/api/drm_compteurs_alcool_mensuel/${id}`).send({ "IDSITES_DISTILLERIES": 1, "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai modifié", "AAAAMM": "Essai modifié", "INDEX_VOLUME": 1, "INDEX_ALCOOL": 1 }).expect(200);
    await request(server).delete(`/api/drm_compteurs_alcool_mensuel/${id}`).expect(204);
    await request(server).get(`/api/drm_compteurs_alcool_mensuel/${id}`).expect(404);
  });
});
