import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { DialoguesCommunsModule } from '../src/modules/dialogues-communs/dialogues-communs.module';

/** L20 — Dialogues communs : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L20 — Dialogues communs] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [DialoguesCommunsModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/pieces_jointes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/pieces_jointes").send({ "Table_Liee": "Essai", "IDEnreg_Liee": 1, "Chemin_Partiel": "Essai", "Nom_Fichier": "Essai", "DateMaj": "2026-01-01T12:00:00", "Operateur": "Essai" }).expect(201);
    const id = String(created.body["IDPieces_Jointes"]);
    await request(server).get("/api/pieces_jointes").expect(200);
    await request(server).get(`/api/pieces_jointes/${id}`).expect(200);
    await request(server).put(`/api/pieces_jointes/${id}`).send({ "Table_Liee": "Essai modifié", "IDEnreg_Liee": 1, "Chemin_Partiel": "Essai modifié", "Nom_Fichier": "Essai modifié", "DateMaj": "2026-01-01T12:00:00", "Operateur": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/pieces_jointes/${id}`).expect(204);
    await request(server).get(`/api/pieces_jointes/${id}`).expect(404);
  });

  it("/apporteurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apporteurs").send({ "CODE_APPORTEUR": "Essai", "EST_INACTIF": true, "RAISON_SOCIALE": "Essai", "IDSITES_DISTILLERIES": 1, "IDDISTILLERIE_APPORTEUSE": 1, "IDAPPORTEURS_GROUPEMENT": 0, "IDTYPE_APPORTEUR": 1, "ADHERENT": true, "NOCVI_EVV": "Essai", "IDVITI_COMMUNES": 1, "ASSUJETTITVA": true, "NUM_TVA": "Essai", "NUM_ACCISE": "Essai", "NUM_BOUILLEUR": "Essai", "NUM_SIRET": "Essai", "RENTE": true, "DEMITARIF": true, "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "ENVOI_EMAILING": true, "ADRESSESITE": "Essai", "DATENAISSANCE": "2026-01-01", "IDSECTEUR": 1, "IDRACINE_COMPTABLE": 1, "NUM_CPT": "Essai", "APPORTEUR_MARC": true, "IDTRANSPORTEURS": 1, "TRANSPORT_ADHERENT": true, "IDMODE_REGLEMENT": 1, "ENRICHISSEMENT": true, "DATE_ADHESION": "2026-01-01", "DATE_FIN_ENGAGEMENT": "2026-01-01", "MANDAT": true, "DATE_MANDAT": "2026-01-01", "NUM_MANDAT": "Essai", "NOME": "Essai", "ADRESSE1E": "Essai", "ADRESSE2E": "Essai", "CODEPOSTALE": "Essai", "VILLEE": "Essai", "TELEPHONE1E": "Essai", "TELEPHONE2E": "Essai", "TELEPHONEPORTABLEE": "Essai", "TELECOPIEE": "Essai", "ADRESSEEMAILE": "Essai", "ENVOI_EMAILINGE": true, "ADRESSESITEE": "Essai", "OBSERVATIONS": "Essai", "DATE_CREATION": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONE_VITICOLE": 1, "IDDEPOTS": 1, "IDCOURTIERS": 1, "REGISTRE_COMMERCE": "Essai", "APPORTEUR_PARTIEL": true, "APPORTEUR_LIES": true, "APPORTEUR_HORSGROUPEMENT": true, "ADRESSE_COMMUNICATION": 1, "LIEU_SERVICE_IMPOTS": "Essai", "IDPAYS": 1, "AdresseElectronique": "Essai" }).expect(201);
    const id = String(created.body["IDAPPORTEURS"]);
    await request(server).get("/api/apporteurs").expect(200);
    await request(server).get(`/api/apporteurs/${id}`).expect(200);
    await request(server).put(`/api/apporteurs/${id}`).send({ "CODE_APPORTEUR": "Essai modifié", "EST_INACTIF": true, "RAISON_SOCIALE": "Essai modifié", "IDSITES_DISTILLERIES": 1, "IDDISTILLERIE_APPORTEUSE": 1, "IDAPPORTEURS_GROUPEMENT": 0, "IDTYPE_APPORTEUR": 1, "ADHERENT": true, "NOCVI_EVV": "Essai modifié", "IDVITI_COMMUNES": 1, "ASSUJETTITVA": true, "NUM_TVA": "Essai modifié", "NUM_ACCISE": "Essai modifié", "NUM_BOUILLEUR": "Essai modifié", "NUM_SIRET": "Essai modifié", "RENTE": true, "DEMITARIF": true, "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ENVOI_EMAILING": true, "ADRESSESITE": "Essai modifié", "DATENAISSANCE": "2026-01-01", "IDSECTEUR": 1, "IDRACINE_COMPTABLE": 1, "NUM_CPT": "Essai modifié", "APPORTEUR_MARC": true, "IDTRANSPORTEURS": 1, "TRANSPORT_ADHERENT": true, "IDMODE_REGLEMENT": 1, "ENRICHISSEMENT": true, "DATE_ADHESION": "2026-01-01", "DATE_FIN_ENGAGEMENT": "2026-01-01", "MANDAT": true, "DATE_MANDAT": "2026-01-01", "NUM_MANDAT": "Essai modifié", "NOME": "Essai modifié", "ADRESSE1E": "Essai modifié", "ADRESSE2E": "Essai modifié", "CODEPOSTALE": "Essai modifié", "VILLEE": "Essai modifié", "TELEPHONE1E": "Essai modifié", "TELEPHONE2E": "Essai modifié", "TELEPHONEPORTABLEE": "Essai modifié", "TELECOPIEE": "Essai modifié", "ADRESSEEMAILE": "Essai modifié", "ENVOI_EMAILINGE": true, "ADRESSESITEE": "Essai modifié", "OBSERVATIONS": "Essai modifié", "DATE_CREATION": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDZONE_VITICOLE": 1, "IDDEPOTS": 1, "IDCOURTIERS": 1, "REGISTRE_COMMERCE": "Essai modifié", "APPORTEUR_PARTIEL": true, "APPORTEUR_LIES": true, "APPORTEUR_HORSGROUPEMENT": true, "ADRESSE_COMMUNICATION": 1, "LIEU_SERVICE_IMPOTS": "Essai modifié", "IDPAYS": 1, "AdresseElectronique": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/apporteurs/${id}`).expect(204);
    await request(server).get(`/api/apporteurs/${id}`).expect(404);
  });

  it("/declaration_recolte : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/declaration_recolte").send({ "CAMPAGNE": 1, "IDAPPORTEURS": 1, "VOLUME": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "SURFACE": 1, "ALCOOL_EN_FRANCHISE": 1, "RENDEMENT_KG_HL": 1, "VOLUME_LIES": 1, "ALCOOL_APPORTE_AILLEURS": 1, "DEGRE": 1 }).expect(201);
    const id = String(created.body["IDDECLARATION_RECOLTE"]);
    await request(server).get("/api/declaration_recolte").expect(200);
    await request(server).get(`/api/declaration_recolte/${id}`).expect(200);
    await request(server).put(`/api/declaration_recolte/${id}`).send({ "CAMPAGNE": 1, "IDAPPORTEURS": 1, "VOLUME": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "SURFACE": 1, "ALCOOL_EN_FRANCHISE": 1, "RENDEMENT_KG_HL": 1, "VOLUME_LIES": 1, "ALCOOL_APPORTE_AILLEURS": 1, "DEGRE": 1 }).expect(200);
    await request(server).delete(`/api/declaration_recolte/${id}`).expect(204);
    await request(server).get(`/api/declaration_recolte/${id}`).expect(404);
  });

  it("/base_paiement_collecte : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/base_paiement_collecte").send({ "IDAPPORTEURS": 1, "CAMPAGNE": 1, "ALCOOL": 1, "TARIF": 1, "MONTANT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDPREFACTURES_ENTETES": 1 }).expect(201);
    const id = String(created.body["IDBASE_PAIEMENT_COLLECTE"]);
    await request(server).get("/api/base_paiement_collecte").expect(200);
    await request(server).get(`/api/base_paiement_collecte/${id}`).expect(200);
    await request(server).put(`/api/base_paiement_collecte/${id}`).send({ "IDAPPORTEURS": 1, "CAMPAGNE": 1, "ALCOOL": 1, "TARIF": 1, "MONTANT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDPREFACTURES_ENTETES": 1 }).expect(200);
    await request(server).delete(`/api/base_paiement_collecte/${id}`).expect(204);
    await request(server).get(`/api/base_paiement_collecte/${id}`).expect(404);
  });

  it("/sv8_volume : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sv8_volume").send({ "CAMPAGNE": 1, "IDSV8_PRODUIT": 1, "IDAPPORTEURS": 1, "IDZONE_VITICOLE": 1, "HLPRO": 1, "TAUX": 1, "ALCLIV": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "HLTOTAUX": 1 }).expect(201);
    const id = String(created.body["IDSV8_VOLUME"]);
    await request(server).get("/api/sv8_volume").expect(200);
    await request(server).get(`/api/sv8_volume/${id}`).expect(200);
    await request(server).put(`/api/sv8_volume/${id}`).send({ "CAMPAGNE": 1, "IDSV8_PRODUIT": 1, "IDAPPORTEURS": 1, "IDZONE_VITICOLE": 1, "HLPRO": 1, "TAUX": 1, "ALCLIV": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "HLTOTAUX": 1 }).expect(200);
    await request(server).delete(`/api/sv8_volume/${id}`).expect(204);
    await request(server).get(`/api/sv8_volume/${id}`).expect(404);
  });
});
