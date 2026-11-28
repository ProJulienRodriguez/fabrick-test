import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ImportsDeDonneesModule } from '../src/modules/imports-de-donnees/imports-de-donnees.module';

/** L18 — Imports de données : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L18 — Imports de données] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ImportsDeDonneesModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sites_distilleries : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sites_distilleries").send({ "CODE_SITE": "Essai", "LIBELLE": "Essai", "CODE_APPORT": "Essai", "NOM_SITE": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "ADRESSESITE": "Essai", "CodeFRAgrimer": "Essai", "GRPFRAgrimer": "Essai", "INSE": "Essai", "APE": "Essai", "PPMCVI": "Essai", "NUM_ACCISE": "Essai", "NUM_TVA": "Essai", "NUM_SIRET": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDDISTILLERIE_APPORTEUSE": 1, "GENERATION_RELOGEMENT_ENTREE": true, "IDVITI_RECETTES_DOUANES": 1, "Logo": "Essai", "IDBANQUES": 1 }).expect(201);
    const id = String(created.body["IDSITES_DISTILLERIES"]);
    await request(server).get("/api/sites_distilleries").expect(200);
    await request(server).get(`/api/sites_distilleries/${id}`).expect(200);
    await request(server).put(`/api/sites_distilleries/${id}`).send({ "CODE_SITE": "Essai modifié", "LIBELLE": "Essai modifié", "CODE_APPORT": "Essai modifié", "NOM_SITE": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ADRESSESITE": "Essai modifié", "CodeFRAgrimer": "Essai modifié", "GRPFRAgrimer": "Essai modifié", "INSE": "Essai modifié", "APE": "Essai modifié", "PPMCVI": "Essai modifié", "NUM_ACCISE": "Essai modifié", "NUM_TVA": "Essai modifié", "NUM_SIRET": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDDISTILLERIE_APPORTEUSE": 1, "GENERATION_RELOGEMENT_ENTREE": true, "IDVITI_RECETTES_DOUANES": 1, "Logo": "Essai modifié", "IDBANQUES": 1 }).expect(200);
    await request(server).delete(`/api/sites_distilleries/${id}`).expect(204);
    await request(server).get(`/api/sites_distilleries/${id}`).expect(404);
  });

  it("/parts_types : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/parts_types").send({ "CODE": "Essai", "LIBELLE": "Essai", "PU": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDPARTS_TYPE"]);
    await request(server).get("/api/parts_types").expect(200);
    await request(server).get(`/api/parts_types/${id}`).expect(200);
    await request(server).put(`/api/parts_types/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "PU": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/parts_types/${id}`).expect(204);
    await request(server).get(`/api/parts_types/${id}`).expect(404);
  });

  it("/parts_codemvt : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/parts_codemvt").send({ "CODE": "Essai", "LIBELLE": "Essai", "SENS": "Essai", "CONTREPARTIE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDPARTS_CODEMVT"]);
    await request(server).get("/api/parts_codemvt").expect(200);
    await request(server).get(`/api/parts_codemvt/${id}`).expect(200);
    await request(server).put(`/api/parts_codemvt/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "SENS": "Essai modifié", "CONTREPARTIE": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/parts_codemvt/${id}`).expect(204);
    await request(server).get(`/api/parts_codemvt/${id}`).expect(404);
  });

  it("/parts_libelle_mvt : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/parts_libelle_mvt").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDPARTS_LIBELLE_MVT"]);
    await request(server).get("/api/parts_libelle_mvt").expect(200);
    await request(server).get(`/api/parts_libelle_mvt/${id}`).expect(200);
    await request(server).put(`/api/parts_libelle_mvt/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/parts_libelle_mvt/${id}`).expect(204);
    await request(server).get(`/api/parts_libelle_mvt/${id}`).expect(404);
  });

  it("/viti_communes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/viti_communes").send({ "CODE": "Essai", "NOM": "Essai", "ZONE": "Essai", "VITICULTURE": "Essai", "SACI": "Essai", "OBSERVATION": "Essai", "IDVITI_RECETTES_DOUANES": 1, "IDVITI_SERVICES": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDVITI_COMMUNES"]);
    await request(server).get("/api/viti_communes").expect(200);
    await request(server).get(`/api/viti_communes/${id}`).expect(200);
    await request(server).put(`/api/viti_communes/${id}`).send({ "CODE": "Essai modifié", "NOM": "Essai modifié", "ZONE": "Essai modifié", "VITICULTURE": "Essai modifié", "SACI": "Essai modifié", "OBSERVATION": "Essai modifié", "IDVITI_RECETTES_DOUANES": 1, "IDVITI_SERVICES": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/viti_communes/${id}`).expect(204);
    await request(server).get(`/api/viti_communes/${id}`).expect(404);
  });

  it("/viti_services : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/viti_services").send({ "CODE": "Essai", "LIBELLE": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDVITI_SERVICES"]);
    await request(server).get("/api/viti_services").expect(200);
    await request(server).get(`/api/viti_services/${id}`).expect(200);
    await request(server).put(`/api/viti_services/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/viti_services/${id}`).expect(204);
    await request(server).get(`/api/viti_services/${id}`).expect(404);
  });

  it("/viti_recettes_douanes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/viti_recettes_douanes").send({ "CODE": "Essai", "LIBELLE": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDVITI_RECETTES_DOUANES"]);
    await request(server).get("/api/viti_recettes_douanes").expect(200);
    await request(server).get(`/api/viti_recettes_douanes/${id}`).expect(200);
    await request(server).put(`/api/viti_recettes_douanes/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/viti_recettes_douanes/${id}`).expect(204);
    await request(server).get(`/api/viti_recettes_douanes/${id}`).expect(404);
  });

  it("/transporteurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/transporteurs").send({ "CODE": "Essai", "RAISON_SOCIALE": "Essai", "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "ADRESSESITE": "Essai", "FACTRS": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "OBSERVATION": "Essai", "PAYS": "Essai", "NUM_TVA": "Essai" }).expect(201);
    const id = String(created.body["IDTRANSPORTEURS"]);
    await request(server).get("/api/transporteurs").expect(200);
    await request(server).get(`/api/transporteurs/${id}`).expect(200);
    await request(server).put(`/api/transporteurs/${id}`).send({ "CODE": "Essai modifié", "RAISON_SOCIALE": "Essai modifié", "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ADRESSESITE": "Essai modifié", "FACTRS": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "OBSERVATION": "Essai modifié", "PAYS": "Essai modifié", "NUM_TVA": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/transporteurs/${id}`).expect(204);
    await request(server).get(`/api/transporteurs/${id}`).expect(404);
  });

  it("/mode_reglement : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/mode_reglement").send({ "CODE": "Essai", "LIBELLE": "Essai", "CODE_GC": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDMODE_REGLEMENT"]);
    await request(server).get("/api/mode_reglement").expect(200);
    await request(server).get(`/api/mode_reglement/${id}`).expect(200);
    await request(server).put(`/api/mode_reglement/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "CODE_GC": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/mode_reglement/${id}`).expect(204);
    await request(server).get(`/api/mode_reglement/${id}`).expect(404);
  });

  it("/secteur : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/secteur").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDSECTEUR"]);
    await request(server).get("/api/secteur").expect(200);
    await request(server).get(`/api/secteur/${id}`).expect(200);
    await request(server).put(`/api/secteur/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/secteur/${id}`).expect(204);
    await request(server).get(`/api/secteur/${id}`).expect(404);
  });

  it("/contacts : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/contacts").send({ "NOM": "Essai", "PRENOM": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "ADRESSEEMAIL": "Essai", "ENVOI_EMAILING": true, "IDCONTACT_FONCTION": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "PAYS": "Essai", "NUM_MANDAT": "Essai", "OBSERVATIONS": "Essai", "INVITATIONAG": true }).expect(201);
    const id = String(created.body["IDCONTACTS"]);
    await request(server).get("/api/contacts").expect(200);
    await request(server).get(`/api/contacts/${id}`).expect(200);
    await request(server).put(`/api/contacts/${id}`).send({ "NOM": "Essai modifié", "PRENOM": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ENVOI_EMAILING": true, "IDCONTACT_FONCTION": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "PAYS": "Essai modifié", "NUM_MANDAT": "Essai modifié", "OBSERVATIONS": "Essai modifié", "INVITATIONAG": true }).expect(200);
    await request(server).delete(`/api/contacts/${id}`).expect(204);
    await request(server).get(`/api/contacts/${id}`).expect(404);
  });

  it("/type_apporteur : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/type_apporteur").send({ "CODE": "Essai", "LIBELLE": "Essai", "TYPE_TRAITEMENT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDTYPE_APPORTEUR"]);
    await request(server).get("/api/type_apporteur").expect(200);
    await request(server).get(`/api/type_apporteur/${id}`).expect(200);
    await request(server).put(`/api/type_apporteur/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "TYPE_TRAITEMENT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/type_apporteur/${id}`).expect(204);
    await request(server).get(`/api/type_apporteur/${id}`).expect(404);
  });

  it("/racine_comptable : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/racine_comptable").send({ "CODE": "Essai", "LIBELLE": "Essai", "RACINE_COMPTABLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDRACINE_COMPTABLE"]);
    await request(server).get("/api/racine_comptable").expect(200);
    await request(server).get(`/api/racine_comptable/${id}`).expect(200);
    await request(server).put(`/api/racine_comptable/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "RACINE_COMPTABLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/racine_comptable/${id}`).expect(204);
    await request(server).get(`/api/racine_comptable/${id}`).expect(404);
  });

  it("/distillerie_apporteuse : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/distillerie_apporteuse").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDDISTILLERIE_APPORTEUSE"]);
    await request(server).get("/api/distillerie_apporteuse").expect(200);
    await request(server).get(`/api/distillerie_apporteuse/${id}`).expect(200);
    await request(server).put(`/api/distillerie_apporteuse/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/distillerie_apporteuse/${id}`).expect(204);
    await request(server).get(`/api/distillerie_apporteuse/${id}`).expect(404);
  });

  it("/zone_viticole : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/zone_viticole").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONEPRODOUANE": 1 }).expect(201);
    const id = String(created.body["IDZONE_VITICOLE"]);
    await request(server).get("/api/zone_viticole").expect(200);
    await request(server).get(`/api/zone_viticole/${id}`).expect(200);
    await request(server).put(`/api/zone_viticole/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONEPRODOUANE": 1 }).expect(200);
    await request(server).delete(`/api/zone_viticole/${id}`).expect(204);
    await request(server).get(`/api/zone_viticole/${id}`).expect(404);
  });

  it("/modele_importapport_detail : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/modele_importapport_detail").send({ "IDMODELE_IMPORTAPPORT_ENTETE": 1, "NomChamp": "Essai", "PositionDebut": 1, "Longueur": 1, "ValeurDefaut": "Essai", "ASaisir": true }).expect(201);
    const id = String(created.body["IDMODELE_IMPORTAPPORT_DETAIL"]);
    await request(server).get("/api/modele_importapport_detail").expect(200);
    await request(server).get(`/api/modele_importapport_detail/${id}`).expect(200);
    await request(server).put(`/api/modele_importapport_detail/${id}`).send({ "IDMODELE_IMPORTAPPORT_ENTETE": 1, "NomChamp": "Essai modifié", "PositionDebut": 1, "Longueur": 1, "ValeurDefaut": "Essai modifié", "ASaisir": true }).expect(200);
    await request(server).delete(`/api/modele_importapport_detail/${id}`).expect(204);
    await request(server).get(`/api/modele_importapport_detail/${id}`).expect(404);
  });

  it("/depots : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/depots").send({ "CODE": "Essai", "LIBELLE": "Essai", "NOMPROPRIETAIRE": "Essai", "GEOLOCALISATION": "Essai", "OBSERVATION": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDDEPOTS"]);
    await request(server).get("/api/depots").expect(200);
    await request(server).get(`/api/depots/${id}`).expect(200);
    await request(server).put(`/api/depots/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "NOMPROPRIETAIRE": "Essai modifié", "GEOLOCALISATION": "Essai modifié", "OBSERVATION": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/depots/${id}`).expect(204);
    await request(server).get(`/api/depots/${id}`).expect(404);
  });

  it("/courtiers : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/courtiers").send({ "CODE": "Essai", "RAISON_SOCIALE": "Essai", "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "ADRESSESITE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDCOURTIERS"]);
    await request(server).get("/api/courtiers").expect(200);
    await request(server).get(`/api/courtiers/${id}`).expect(200);
    await request(server).put(`/api/courtiers/${id}`).send({ "CODE": "Essai modifié", "RAISON_SOCIALE": "Essai modifié", "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ADRESSESITE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/courtiers/${id}`).expect(204);
    await request(server).get(`/api/courtiers/${id}`).expect(404);
  });
});
