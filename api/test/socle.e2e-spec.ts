import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { SocleModule } from '../src/modules/socle/socle.module';

/** L0 — Socle : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L0 — Socle] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [SocleModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_parametres_affichages : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_parametres_affichages").send({ "Code_Parametres_Affichages": "Essai", "TableHF_Lie": "Essai", "Utilisateurs": "Essai", "Colonnes": "Essai", "Tris": "Essai", "Coeff_Hauteur_Ligne": 1, "Couleurs": "Essai", "Filtre": "Essai", "Regroupement": "Essai" }).expect(201);
    const id = String(created.body["IDParametres_Affichages"]);
    await request(server).get("/api/sys_parametres_affichages").expect(200);
    await request(server).get(`/api/sys_parametres_affichages/${id}`).expect(200);
    await request(server).put(`/api/sys_parametres_affichages/${id}`).send({ "Code_Parametres_Affichages": "Essai modifié", "TableHF_Lie": "Essai modifié", "Utilisateurs": "Essai modifié", "Colonnes": "Essai modifié", "Tris": "Essai modifié", "Coeff_Hauteur_Ligne": 1, "Couleurs": "Essai modifié", "Filtre": "Essai modifié", "Regroupement": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_parametres_affichages/${id}`).expect(204);
    await request(server).get(`/api/sys_parametres_affichages/${id}`).expect(404);
  });

  it("/sys_parametres_affichages_defaut : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_parametres_affichages_defaut").send({ "IDParametres_Affichages": 1, "Utilisateurs": "Essai" }).expect(201);
    const id = String(created.body["IDParametres_Affichages_Defaut"]);
    await request(server).get("/api/sys_parametres_affichages_defaut").expect(200);
    await request(server).get(`/api/sys_parametres_affichages_defaut/${id}`).expect(200);
    await request(server).put(`/api/sys_parametres_affichages_defaut/${id}`).send({ "IDParametres_Affichages": 1, "Utilisateurs": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_parametres_affichages_defaut/${id}`).expect(204);
    await request(server).get(`/api/sys_parametres_affichages_defaut/${id}`).expect(404);
  });

  it("/societe : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/societe").send({ "Nom": "Essai", "Raison_sociale": "Essai", "Adresse1": "Essai", "Adresse2": "Essai", "CodePostal": "Essai", "Ville": "Essai", "Telephone1": "Essai", "Telephone2": "Essai", "Telephone3": "Essai", "Telecopie": "Essai", "AdresseEMail": "Essai", "ADRESSESITE": "Essai", "DateDerniereMAJ": "2026-01-01T12:00:00", "RC_SIRET": "Essai", "CodeAPE": "Essai", "NoAgrement": "Essai", "NoCVI_EVV": "Essai", "NoONIVINS": "Essai", "NoMSA": "Essai", "NoCCPMA": "Essai", "President_Nom": "Essai", "Logo": "Essai", "NoSIREN": "Essai", "NoEmbouteilleur": "Essai", "CampagneEnCours": 1, "Commentaires": "Essai", "NoTVAcommunautaire": "Essai", "NoACCISE": "Essai", "SocieteArchive": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "FACTURE_ENTETE": "Essai", "FACTURE_PIEDS": "Essai", "DACAUTRAISON": "Essai", "DACAUTAD1": "Essai", "DACAUTAD2": "Essai", "DACAUTCP": "Essai", "DACAUTVILLE": "Essai", "DACORGANISATEURTRANSPORT": 1, "DACREFBURDEPART": "Essai", "LIEU_SERVICE_IMPOTS": "Essai" }).expect(201);
    const id = String(created.body["IdSocieteSoc"]);
    await request(server).get("/api/societe").expect(200);
    await request(server).get(`/api/societe/${id}`).expect(200);
    await request(server).put(`/api/societe/${id}`).send({ "Nom": "Essai modifié", "Raison_sociale": "Essai modifié", "Adresse1": "Essai modifié", "Adresse2": "Essai modifié", "CodePostal": "Essai modifié", "Ville": "Essai modifié", "Telephone1": "Essai modifié", "Telephone2": "Essai modifié", "Telephone3": "Essai modifié", "Telecopie": "Essai modifié", "AdresseEMail": "Essai modifié", "ADRESSESITE": "Essai modifié", "DateDerniereMAJ": "2026-01-01T12:00:00", "RC_SIRET": "Essai modifié", "CodeAPE": "Essai modifié", "NoAgrement": "Essai modifié", "NoCVI_EVV": "Essai modifié", "NoONIVINS": "Essai modifié", "NoMSA": "Essai modifié", "NoCCPMA": "Essai modifié", "President_Nom": "Essai modifié", "Logo": "Essai modifié", "NoSIREN": "Essai modifié", "NoEmbouteilleur": "Essai modifié", "CampagneEnCours": 1, "Commentaires": "Essai modifié", "NoTVAcommunautaire": "Essai modifié", "NoACCISE": "Essai modifié", "SocieteArchive": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "FACTURE_ENTETE": "Essai modifié", "FACTURE_PIEDS": "Essai modifié", "DACAUTRAISON": "Essai modifié", "DACAUTAD1": "Essai modifié", "DACAUTAD2": "Essai modifié", "DACAUTCP": "Essai modifié", "DACAUTVILLE": "Essai modifié", "DACORGANISATEURTRANSPORT": 1, "DACREFBURDEPART": "Essai modifié", "LIEU_SERVICE_IMPOTS": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/societe/${id}`).expect(204);
    await request(server).get(`/api/societe/${id}`).expect(404);
  });

  it("/prefactures_entetes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/prefactures_entetes").send({ "CAMPAGNE": 1, "NUM_PREFACTURE": "Essai", "DATE_PREFACTURE": "2026-01-01", "TYPE": 1, "IDAPPORTEURS": 1, "CODE_APPORTEUR": "Essai", "RAISON_SOCIALE": "Essai", "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TEXTE_ENTETE": "Essai", "TEXTE_PIED": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDCONTRAT": 1, "MONTANT_HT": 1, "MONTANT_TVA": 1, "MONTANT_TTC": 1, "IDMODE_REGLEMENT": 1, "DATE_REGLEMENT": "2026-01-01", "ASSUJETTITVA": true, "DESTINATION_GROUPEMENT": true, "TITRE": "Essai", "IDSITES_DISTILLERIES": 1 }).expect(201);
    const id = String(created.body["IDPREFACTURES_ENTETES"]);
    await request(server).get("/api/prefactures_entetes").expect(200);
    await request(server).get(`/api/prefactures_entetes/${id}`).expect(200);
    await request(server).put(`/api/prefactures_entetes/${id}`).send({ "CAMPAGNE": 1, "NUM_PREFACTURE": "Essai modifié", "DATE_PREFACTURE": "2026-01-01", "TYPE": 1, "IDAPPORTEURS": 1, "CODE_APPORTEUR": "Essai modifié", "RAISON_SOCIALE": "Essai modifié", "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TEXTE_ENTETE": "Essai modifié", "TEXTE_PIED": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDCONTRAT": 1, "MONTANT_HT": 1, "MONTANT_TVA": 1, "MONTANT_TTC": 1, "IDMODE_REGLEMENT": 1, "DATE_REGLEMENT": "2026-01-01", "ASSUJETTITVA": true, "DESTINATION_GROUPEMENT": true, "TITRE": "Essai modifié", "IDSITES_DISTILLERIES": 1 }).expect(200);
    await request(server).delete(`/api/prefactures_entetes/${id}`).expect(204);
    await request(server).get(`/api/prefactures_entetes/${id}`).expect(404);
  });

  it("/pays : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/pays").send({ "Code": "Essai", "Libelle": "Essai", "CodeISO": "Essai" }).expect(201);
    const id = String(created.body["IDPAYS"]);
    await request(server).get("/api/pays").expect(200);
    await request(server).get(`/api/pays/${id}`).expect(200);
    await request(server).put(`/api/pays/${id}`).send({ "Code": "Essai modifié", "Libelle": "Essai modifié", "CodeISO": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/pays/${id}`).expect(204);
    await request(server).get(`/api/pays/${id}`).expect(404);
  });
});
