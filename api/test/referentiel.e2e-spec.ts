import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { ReferentielModule } from '../src/modules/referentiel/referentiel.module';

/** Référentiel (tables qu'aucun écran n'écrit) : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[Référentiel (tables qu'aucun écran n'écrit)] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [ReferentielModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/sys_params_definitions : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_params_definitions").send({ "Famille": "Essai", "Clef": "Essai", "Type_De_Valeur": "Essai", "Type_De_Parametre": "Essai", "Niveau_De_Deploiement": 1, "Nombre_Decimale": 1, "Titre": "Essai", "Valeur_Par_Defaut": "Essai", "Borne_Min": "Essai", "Borne_Max": "Essai", "Liste_Valeurs_Possibles": "Essai", "Parametre_Systeme": true, "Commentaire": "Essai", "PremierEnregistrementListe": "Essai", "NumOrdre": 1, "FiltreSupplementaireSiMultiSociete": "Essai" }).expect(201);
    const id = String(created.body["IDSYS_PARAMS_DEFINITIONS"]);
    await request(server).get("/api/sys_params_definitions").expect(200);
    await request(server).get(`/api/sys_params_definitions/${id}`).expect(200);
    await request(server).put(`/api/sys_params_definitions/${id}`).send({ "Famille": "Essai modifié", "Clef": "Essai modifié", "Type_De_Valeur": "Essai modifié", "Type_De_Parametre": "Essai modifié", "Niveau_De_Deploiement": 1, "Nombre_Decimale": 1, "Titre": "Essai modifié", "Valeur_Par_Defaut": "Essai modifié", "Borne_Min": "Essai modifié", "Borne_Max": "Essai modifié", "Liste_Valeurs_Possibles": "Essai modifié", "Parametre_Systeme": true, "Commentaire": "Essai modifié", "PremierEnregistrementListe": "Essai modifié", "NumOrdre": 1, "FiltreSupplementaireSiMultiSociete": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_params_definitions/${id}`).expect(204);
    await request(server).get(`/api/sys_params_definitions/${id}`).expect(404);
  });

  it("/sys_parametres_affichages_pre_filtres : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_parametres_affichages_pre_filtres").send({ "TableHF_Lie": "Essai", "Filtre": "Essai" }).expect(201);
    const id = String(created.body["IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES"]);
    await request(server).get("/api/sys_parametres_affichages_pre_filtres").expect(200);
    await request(server).get(`/api/sys_parametres_affichages_pre_filtres/${id}`).expect(200);
    await request(server).put(`/api/sys_parametres_affichages_pre_filtres/${id}`).send({ "TableHF_Lie": "Essai modifié", "Filtre": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/sys_parametres_affichages_pre_filtres/${id}`).expect(204);
    await request(server).get(`/api/sys_parametres_affichages_pre_filtres/${id}`).expect(404);
  });

  it("/sys_parametres_version : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sys_parametres_version").send({ "Numero_Version_Analyse": 1, "AnalyseCuverieWDD": "Essai", "Numero_Version_Logiciel": "Essai", "Date_Sauvegarde": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDParametres_Version"]);
    await request(server).get("/api/sys_parametres_version").expect(200);
    await request(server).get(`/api/sys_parametres_version/${id}`).expect(200);
    await request(server).put(`/api/sys_parametres_version/${id}`).send({ "Numero_Version_Analyse": 1, "AnalyseCuverieWDD": "Essai modifié", "Numero_Version_Logiciel": "Essai modifié", "Date_Sauvegarde": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/sys_parametres_version/${id}`).expect(204);
    await request(server).get(`/api/sys_parametres_version/${id}`).expect(404);
  });

  it("/gestion_groupes_utilisateurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/gestion_groupes_utilisateurs").send({ "CodeGroupe": "Essai", "Module": 1, "Valide": true }).expect(201);
    const id = String(created.body["IDGESTION_GROUPES_UTILISATEURS"]);
    await request(server).get("/api/gestion_groupes_utilisateurs").expect(200);
    await request(server).get(`/api/gestion_groupes_utilisateurs/${id}`).expect(200);
    await request(server).put(`/api/gestion_groupes_utilisateurs/${id}`).send({ "CodeGroupe": "Essai modifié", "Module": 1, "Valide": true }).expect(200);
    await request(server).delete(`/api/gestion_groupes_utilisateurs/${id}`).expect(204);
    await request(server).get(`/api/gestion_groupes_utilisateurs/${id}`).expect(404);
  });

  it("/lien_internet : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/lien_internet").send({ "IDTypeLien": 1, "Libelle_TypeLien": "Essai", "Famille": "Essai", "Designation": "Essai", "Adresse": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDLIEN_INTERNET"]);
    await request(server).get("/api/lien_internet").expect(200);
    await request(server).get(`/api/lien_internet/${id}`).expect(200);
    await request(server).put(`/api/lien_internet/${id}`).send({ "IDTypeLien": 1, "Libelle_TypeLien": "Essai modifié", "Famille": "Essai modifié", "Designation": "Essai modifié", "Adresse": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/lien_internet/${id}`).expect(204);
    await request(server).get(`/api/lien_internet/${id}`).expect(404);
  });

  it("/types_droits : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/types_droits").send({ "CODE_TYPE_DROIT": "Essai", "LIBELLE": "Essai", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDTYPES_DROITS"]);
    await request(server).get("/api/types_droits").expect(200);
    await request(server).get(`/api/types_droits/${id}`).expect(200);
    await request(server).put(`/api/types_droits/${id}`).send({ "CODE_TYPE_DROIT": "Essai modifié", "LIBELLE": "Essai modifié", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/types_droits/${id}`).expect(204);
    await request(server).get(`/api/types_droits/${id}`).expect(404);
  });

  it("/produits_douanes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/produits_douanes").send({ "CODE_PRODUIT_DOUANE": "Essai", "LIBELLE": "Essai", "ID_CATEGORIE_PRODUIT": 1, "CODE_PRODOUANE": "Essai", "IDTYPES_DROITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDFAMILLES_PRODUITS_DOUANES": 1, "DEGRE": 1 }).expect(201);
    const id = String(created.body["IDPRODUITS_DOUANES"]);
    await request(server).get("/api/produits_douanes").expect(200);
    await request(server).get(`/api/produits_douanes/${id}`).expect(200);
    await request(server).put(`/api/produits_douanes/${id}`).send({ "CODE_PRODUIT_DOUANE": "Essai modifié", "LIBELLE": "Essai modifié", "ID_CATEGORIE_PRODUIT": 1, "CODE_PRODOUANE": "Essai modifié", "IDTYPES_DROITS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDFAMILLES_PRODUITS_DOUANES": 1, "DEGRE": 1 }).expect(200);
    await request(server).delete(`/api/produits_douanes/${id}`).expect(204);
    await request(server).get(`/api/produits_douanes/${id}`).expect(404);
  });

  it("/familles_produits : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/familles_produits").send({ "CODE_FAMILLE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDFAMILLES_PRODUITS"]);
    await request(server).get("/api/familles_produits").expect(200);
    await request(server).get(`/api/familles_produits/${id}`).expect(200);
    await request(server).put(`/api/familles_produits/${id}`).send({ "CODE_FAMILLE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/familles_produits/${id}`).expect(204);
    await request(server).get(`/api/familles_produits/${id}`).expect(404);
  });

  it("/unites_stockages : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/unites_stockages").send({ "CODE_UNITE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDUNITES_STOCKAGES"]);
    await request(server).get("/api/unites_stockages").expect(200);
    await request(server).get(`/api/unites_stockages/${id}`).expect(200);
    await request(server).put(`/api/unites_stockages/${id}`).send({ "CODE_UNITE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/unites_stockages/${id}`).expect(204);
    await request(server).get(`/api/unites_stockages/${id}`).expect(404);
  });

  it("/produits : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/produits").send({ "CODE_PRODUIT": "Essai", "LIBELLE": "Essai", "IDPRODUITS_DOUANES": 0, "IDUNITES_STOCKAGES_1": 1, "IDUNITES_STOCKAGES_2": 1, "IDFAMILLES_PRODUITS": 1, "CODE_APPORT": "Essai", "CAPACITE_BOUTEILLE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DEGRE_MIN": 1, "DEGRE_MAX": 1, "DEGRE_BOUTEILLE": 1, "TypeMLV": "Essai", "IDPRODUITS_PAIEMENT": 0, "CONDITIONNEMENT": 1, "FISCALISE": true, "POIDSBRUT": 1, "POIDSNET": 1, "IDTYPEPRODUITPRODOUANE": 1, "IDCATEGORIEPRODUITPRODOUANE": 1, "IDNOMENCLATURE_CEE": 1, "IDZONE_VITICOLE": 1, "DESCRIPTION_COMMERCIALE": "Essai", "MARQUE_COMMERCIALE": "Essai", "IDPRODUITS_STOCK": 0, "EXPORT_SORTIE": true, "EXPORT_LIBELLE": "Essai", "ESTINACTIF": true }).expect(201);
    const id = String(created.body["IDPRODUITS"]);
    await request(server).get("/api/produits").expect(200);
    await request(server).get(`/api/produits/${id}`).expect(200);
    await request(server).put(`/api/produits/${id}`).send({ "CODE_PRODUIT": "Essai modifié", "LIBELLE": "Essai modifié", "IDPRODUITS_DOUANES": 0, "IDUNITES_STOCKAGES_1": 1, "IDUNITES_STOCKAGES_2": 1, "IDFAMILLES_PRODUITS": 1, "CODE_APPORT": "Essai modifié", "CAPACITE_BOUTEILLE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DEGRE_MIN": 1, "DEGRE_MAX": 1, "DEGRE_BOUTEILLE": 1, "TypeMLV": "Essai modifié", "IDPRODUITS_PAIEMENT": 0, "CONDITIONNEMENT": 1, "FISCALISE": true, "POIDSBRUT": 1, "POIDSNET": 1, "IDTYPEPRODUITPRODOUANE": 1, "IDCATEGORIEPRODUITPRODOUANE": 1, "IDNOMENCLATURE_CEE": 1, "IDZONE_VITICOLE": 1, "DESCRIPTION_COMMERCIALE": "Essai modifié", "MARQUE_COMMERCIALE": "Essai modifié", "IDPRODUITS_STOCK": 0, "EXPORT_SORTIE": true, "EXPORT_LIBELLE": "Essai modifié", "ESTINACTIF": true }).expect(200);
    await request(server).delete(`/api/produits/${id}`).expect(204);
    await request(server).get(`/api/produits/${id}`).expect(404);
  });

  it("/fournisseurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/fournisseurs").send({ "CODE_FOURNISSEUR": "Essai", "RAISON_SOCIALE": "Essai", "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLEE": "Essai", "TELECOPIEE": "Essai", "ADRESSEEMAIL": "Essai", "ADRESSESITE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDFOURNISSEURS"]);
    await request(server).get("/api/fournisseurs").expect(200);
    await request(server).get(`/api/fournisseurs/${id}`).expect(200);
    await request(server).put(`/api/fournisseurs/${id}`).send({ "CODE_FOURNISSEUR": "Essai modifié", "RAISON_SOCIALE": "Essai modifié", "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLEE": "Essai modifié", "TELECOPIEE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ADRESSESITE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/fournisseurs/${id}`).expect(204);
    await request(server).get(`/api/fournisseurs/${id}`).expect(404);
  });

  it("/contact_fonction : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/contact_fonction").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDCONTACT_FONCTION"]);
    await request(server).get("/api/contact_fonction").expect(200);
    await request(server).get(`/api/contact_fonction/${id}`).expect(200);
    await request(server).put(`/api/contact_fonction/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/contact_fonction/${id}`).expect(204);
    await request(server).get(`/api/contact_fonction/${id}`).expect(404);
  });

  it("/emailing_detail_contacts : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/emailing_detail_contacts").send({ "IDCONTACTS": 1, "IDEMAILING_DETAIL": 1, "ADRESSEEMAIL": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDEMAILING_DETAIL_CONTACTS"]);
    await request(server).get("/api/emailing_detail_contacts").expect(200);
    await request(server).get(`/api/emailing_detail_contacts/${id}`).expect(200);
    await request(server).put(`/api/emailing_detail_contacts/${id}`).send({ "IDCONTACTS": 1, "IDEMAILING_DETAIL": 1, "ADRESSEEMAIL": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/emailing_detail_contacts/${id}`).expect(204);
    await request(server).get(`/api/emailing_detail_contacts/${id}`).expect(404);
  });

  it("/compteurs : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/compteurs").send({ "COMPTEUR_OPERATION": 1, "COMPTEUR_PARTS": 1, "COMPTEUR_REPARTITIONS_APPORTS": 1, "COMPTEUR_PREFACTURES_COLLECTES": 1, "COMPTEUR_PREFACTURES_APPORTS": 1, "COMPTEUR_PREFACTURES_MANUELS": 1, "COMPTEUR_FACTURES": 1, "COMPTEUR_CPT": 1, "COMPTEUR_DAE": 1, "COMPTEUR_DSAE": 1, "COMPTEUR_PREFACTURES_GROUPEMENTS": 1 }).expect(201);
    const id = String(created.body["IDCOMPTEURS"]);
    await request(server).get("/api/compteurs").expect(200);
    await request(server).get(`/api/compteurs/${id}`).expect(200);
    await request(server).put(`/api/compteurs/${id}`).send({ "COMPTEUR_OPERATION": 1, "COMPTEUR_PARTS": 1, "COMPTEUR_REPARTITIONS_APPORTS": 1, "COMPTEUR_PREFACTURES_COLLECTES": 1, "COMPTEUR_PREFACTURES_APPORTS": 1, "COMPTEUR_PREFACTURES_MANUELS": 1, "COMPTEUR_FACTURES": 1, "COMPTEUR_CPT": 1, "COMPTEUR_DAE": 1, "COMPTEUR_DSAE": 1, "COMPTEUR_PREFACTURES_GROUPEMENTS": 1 }).expect(200);
    await request(server).delete(`/api/compteurs/${id}`).expect(204);
    await request(server).get(`/api/compteurs/${id}`).expect(404);
  });

  it("/typevin : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/typevin").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDTYPEVIN"]);
    await request(server).get("/api/typevin").expect(200);
    await request(server).get(`/api/typevin/${id}`).expect(200);
    await request(server).put(`/api/typevin/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/typevin/${id}`).expect(204);
    await request(server).get(`/api/typevin/${id}`).expect(404);
  });

  it("/apport_famille : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apport_famille").send({ "CODE": "Essai", "LIBELLE": "Essai", "CVOL": true, "CDEG": true, "CALC": true, "APURATION": "Essai", "ABRUT": true, "ATARE": true, "ANET": true, "AVOL": true, "ADEGRE": true, "AALC": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDAPPORT_FAMILLE"]);
    await request(server).get("/api/apport_famille").expect(200);
    await request(server).get(`/api/apport_famille/${id}`).expect(200);
    await request(server).put(`/api/apport_famille/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "CVOL": true, "CDEG": true, "CALC": true, "APURATION": "Essai modifié", "ABRUT": true, "ATARE": true, "ANET": true, "AVOL": true, "ADEGRE": true, "AALC": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/apport_famille/${id}`).expect(204);
    await request(server).get(`/api/apport_famille/${id}`).expect(404);
  });

  it("/apport_type : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/apport_type").send({ "CODE": "Essai", "LIBELLE": "Essai", "IDAPPORT_FAMILLE": 1, "REGL": "Essai", "SANSCONTRAT": true, "TVP": 1, "TVM": 1, "TDP": 1, "TCLIENTX": 1, "TAP": 1, "TAM": 1, "OBSERVATION": "Essai", "MODEECH": 1, "BPDAPP": 1, "NBRMOIS": 1, "NBRJOURS": 1, "DTECH": "2026-01-01", "TAUXR": 1, "TAUXP": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodeFrAgriMer": "Essai", "CodeFrAgriMerTypeVin": "Essai", "APPORTPERIODEDEBUT": "2026-01-01", "APPORTPERIODEFIN": "2026-01-01", "APPORTANNEEDEBUT": 1, "APPORTANNEEFIN": 1 }).expect(201);
    const id = String(created.body["IDAPPORT_TYPE"]);
    await request(server).get("/api/apport_type").expect(200);
    await request(server).get(`/api/apport_type/${id}`).expect(200);
    await request(server).put(`/api/apport_type/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "IDAPPORT_FAMILLE": 1, "REGL": "Essai modifié", "SANSCONTRAT": true, "TVP": 1, "TVM": 1, "TDP": 1, "TCLIENTX": 1, "TAP": 1, "TAM": 1, "OBSERVATION": "Essai modifié", "MODEECH": 1, "BPDAPP": 1, "NBRMOIS": 1, "NBRJOURS": 1, "DTECH": "2026-01-01", "TAUXR": 1, "TAUXP": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "CodeFrAgriMer": "Essai modifié", "CodeFrAgriMerTypeVin": "Essai modifié", "APPORTPERIODEDEBUT": "2026-01-01", "APPORTPERIODEFIN": "2026-01-01", "APPORTANNEEDEBUT": 1, "APPORTANNEEFIN": 1 }).expect(200);
    await request(server).delete(`/api/apport_type/${id}`).expect(204);
    await request(server).get(`/api/apport_type/${id}`).expect(404);
  });

  it("/clients : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/clients").send({ "CODE": "Essai", "RAISON_SOCIALE": "Essai", "NOM": "Essai", "PRENOM": "Essai", "ADRESSE1": "Essai", "ADRESSE2": "Essai", "CODEPOSTAL": "Essai", "VILLE": "Essai", "TELEPHONE1": "Essai", "TELEPHONE2": "Essai", "TELEPHONEPORTABLE": "Essai", "TELECOPIE": "Essai", "ADRESSEEMAIL": "Essai", "ADRESSESITE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PAYS": "Essai", "NUM_TVA": "Essai", "NUM_ACCISE": "Essai" }).expect(201);
    const id = String(created.body["IDCLIENTS"]);
    await request(server).get("/api/clients").expect(200);
    await request(server).get(`/api/clients/${id}`).expect(200);
    await request(server).put(`/api/clients/${id}`).send({ "CODE": "Essai modifié", "RAISON_SOCIALE": "Essai modifié", "NOM": "Essai modifié", "PRENOM": "Essai modifié", "ADRESSE1": "Essai modifié", "ADRESSE2": "Essai modifié", "CODEPOSTAL": "Essai modifié", "VILLE": "Essai modifié", "TELEPHONE1": "Essai modifié", "TELEPHONE2": "Essai modifié", "TELEPHONEPORTABLE": "Essai modifié", "TELECOPIE": "Essai modifié", "ADRESSEEMAIL": "Essai modifié", "ADRESSESITE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PAYS": "Essai modifié", "NUM_TVA": "Essai modifié", "NUM_ACCISE": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/clients/${id}`).expect(204);
    await request(server).get(`/api/clients/${id}`).expect(404);
  });

  it("/texte_courrier : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/texte_courrier").send({ "CODE": "Essai", "LIBELLE": "Essai", "TEXTE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDTEXTE_COURRIER"]);
    await request(server).get("/api/texte_courrier").expect(200);
    await request(server).get(`/api/texte_courrier/${id}`).expect(200);
    await request(server).put(`/api/texte_courrier/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "TEXTE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/texte_courrier/${id}`).expect(204);
    await request(server).get(`/api/texte_courrier/${id}`).expect(404);
  });

  it("/familles_produits_douanes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/familles_produits_douanes").send({ "CODE_FAMILLE": "Essai", "LIBELLE": "Essai", "ORDRE_REGIE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDFAMILLES_PRODUITS_DOUANES"]);
    await request(server).get("/api/familles_produits_douanes").expect(200);
    await request(server).get(`/api/familles_produits_douanes/${id}`).expect(200);
    await request(server).put(`/api/familles_produits_douanes/${id}`).send({ "CODE_FAMILLE": "Essai modifié", "LIBELLE": "Essai modifié", "ORDRE_REGIE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/familles_produits_douanes/${id}`).expect(204);
    await request(server).get(`/api/familles_produits_douanes/${id}`).expect(404);
  });

  it("/contrat : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/contrat").send({ "IDAPPORT_TYPE": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUMC": 1, "DATEC": "2026-01-01", "IDTYPEVIN": 1, "IDZONE_VITICOLE": 1, "VOLS": 1, "DEGS": 1, "APS": 1, "VOLE": 1, "AVANCE": true, "OBSERVATION": "Essai", "APURE": true, "APURECONF": true, "DATEECHP": "2026-01-01", "FLFACTURE": "Essai", "FLAVANCE": "Essai", "CAMPAGNE": 1, "TypeMLV": "Essai", "IDSITES_DISTILLERIES": 1, "VOLSI": 1, "DEGSI": 1, "APSI": 1, "TRANCHE": "Essai" }).expect(201);
    const id = String(created.body["IDCONTRAT"]);
    await request(server).get("/api/contrat").expect(200);
    await request(server).get(`/api/contrat/${id}`).expect(200);
    await request(server).put(`/api/contrat/${id}`).send({ "IDAPPORT_TYPE": 1, "IDAPPORTEURS": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUMC": 1, "DATEC": "2026-01-01", "IDTYPEVIN": 1, "IDZONE_VITICOLE": 1, "VOLS": 1, "DEGS": 1, "APS": 1, "VOLE": 1, "AVANCE": true, "OBSERVATION": "Essai modifié", "APURE": true, "APURECONF": true, "DATEECHP": "2026-01-01", "FLFACTURE": "Essai modifié", "FLAVANCE": "Essai modifié", "CAMPAGNE": 1, "TypeMLV": "Essai modifié", "IDSITES_DISTILLERIES": 1, "VOLSI": 1, "DEGSI": 1, "APSI": 1, "TRANCHE": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/contrat/${id}`).expect(204);
    await request(server).get(`/api/contrat/${id}`).expect(404);
  });

  it("/sv8_produit : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sv8_produit").send({ "CODE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDSV8_PRODUIT"]);
    await request(server).get("/api/sv8_produit").expect(200);
    await request(server).get(`/api/sv8_produit/${id}`).expect(200);
    await request(server).put(`/api/sv8_produit/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/sv8_produit/${id}`).expect(204);
    await request(server).get(`/api/sv8_produit/${id}`).expect(404);
  });

  it("/sv8_zone_viticole_produit : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/sv8_zone_viticole_produit").send({ "IDSV8_PRODUIT": 1, "IDZONE_VITICOLE": 1, "TAUX": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["id"]);
    await request(server).get("/api/sv8_zone_viticole_produit").expect(200);
    await request(server).get(`/api/sv8_zone_viticole_produit/${id}`).expect(200);
    await request(server).put(`/api/sv8_zone_viticole_produit/${id}`).send({ "IDSV8_PRODUIT": 1, "IDZONE_VITICOLE": 1, "TAUX": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/sv8_zone_viticole_produit/${id}`).expect(204);
    await request(server).get(`/api/sv8_zone_viticole_produit/${id}`).expect(404);
  });

  it("/messageseditions : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/messageseditions").send({ "NoTable": 1, "NoOrdre": 1, "NomEtat": "Essai", "TexteParametre": "Essai", "TexteOfficiel": "Essai", "TexteOfficielON": true, "TexteofficielModifie": true, "IdTypeMessage": 1, "EnFctCritere": true, "IdCritGenRef": 1 }).expect(201);
    const id = String(created.body["IdMessageEdition"]);
    await request(server).get("/api/messageseditions").expect(200);
    await request(server).get(`/api/messageseditions/${id}`).expect(200);
    await request(server).put(`/api/messageseditions/${id}`).send({ "NoTable": 1, "NoOrdre": 1, "NomEtat": "Essai modifié", "TexteParametre": "Essai modifié", "TexteOfficiel": "Essai modifié", "TexteOfficielON": true, "TexteofficielModifie": true, "IdTypeMessage": 1, "EnFctCritere": true, "IdCritGenRef": 1 }).expect(200);
    await request(server).delete(`/api/messageseditions/${id}`).expect(204);
    await request(server).get(`/api/messageseditions/${id}`).expect(404);
  });

  it("/modele_importapport_entete : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/modele_importapport_entete").send({ "CODE": "Essai", "LIBELLE": "Essai", "Format": 1, "DelimiteurASCII": 1, "FormatDate": "Essai", "NbLigneEntete": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DelimiteurClair": "Essai", "CoefPoids": 1, "CoefVolume": 1 }).expect(201);
    const id = String(created.body["IDMODELE_IMPORTAPPORT_ENTETE"]);
    await request(server).get("/api/modele_importapport_entete").expect(200);
    await request(server).get(`/api/modele_importapport_entete/${id}`).expect(200);
    await request(server).put(`/api/modele_importapport_entete/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "Format": 1, "DelimiteurASCII": 1, "FormatDate": "Essai modifié", "NbLigneEntete": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "DelimiteurClair": "Essai modifié", "CoefPoids": 1, "CoefVolume": 1 }).expect(200);
    await request(server).delete(`/api/modele_importapport_entete/${id}`).expect(204);
    await request(server).get(`/api/modele_importapport_entete/${id}`).expect(404);
  });

  it("/tva_taux : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/tva_taux").send({ "CODE": "Essai", "LIBELLE": "Essai", "TAUX": 1, "NUM_CPT": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDTVA_TAUX"]);
    await request(server).get("/api/tva_taux").expect(200);
    await request(server).get(`/api/tva_taux/${id}`).expect(200);
    await request(server).put(`/api/tva_taux/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "TAUX": 1, "NUM_CPT": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/tva_taux/${id}`).expect(204);
    await request(server).get(`/api/tva_taux/${id}`).expect(404);
  });

  it("/familles_produits_paiement : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/familles_produits_paiement").send({ "CODE_FAMILLE": "Essai", "LIBELLE": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUM_CPT_ADH": "Essai", "NUM_CPT_NADH": "Essai", "SECTION_ANALYTIQUE_ADH": "Essai", "SECTION_ANALYTIQUE_NADH": "Essai" }).expect(201);
    const id = String(created.body["IDFAMILLES_PRODUITS_PAIEMENT"]);
    await request(server).get("/api/familles_produits_paiement").expect(200);
    await request(server).get(`/api/familles_produits_paiement/${id}`).expect(200);
    await request(server).put(`/api/familles_produits_paiement/${id}`).send({ "CODE_FAMILLE": "Essai modifié", "LIBELLE": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "NUM_CPT_ADH": "Essai modifié", "NUM_CPT_NADH": "Essai modifié", "SECTION_ANALYTIQUE_ADH": "Essai modifié", "SECTION_ANALYTIQUE_NADH": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/familles_produits_paiement/${id}`).expect(204);
    await request(server).get(`/api/familles_produits_paiement/${id}`).expect(404);
  });

  it("/produits_paiement : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/produits_paiement").send({ "CODE": "Essai", "LIBELLE": "Essai", "IDFAMILLES_PRODUITS_PAIEMENT": 1, "IDTVA_TAUX": 1, "PU": 1, "PARAM_QUANTITE": 1, "PARAM_DEGRE": 1, "PARAM_TYPEALCOOL": 1, "PARAM_ALCOOL": 1, "PARAM_MONTANT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "COEFF_CONV_ALCP": 1, "DEDUCTIONCOLLECTE": true, "FACTURE_QTE": true, "FACTURE_DEGRE": true, "FACTURE_ALCP": true, "FACTURE_PUHT": true }).expect(201);
    const id = String(created.body["IDPRODUITS_PAIEMENT"]);
    await request(server).get("/api/produits_paiement").expect(200);
    await request(server).get(`/api/produits_paiement/${id}`).expect(200);
    await request(server).put(`/api/produits_paiement/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "IDFAMILLES_PRODUITS_PAIEMENT": 1, "IDTVA_TAUX": 1, "PU": 1, "PARAM_QUANTITE": 1, "PARAM_DEGRE": 1, "PARAM_TYPEALCOOL": 1, "PARAM_ALCOOL": 1, "PARAM_MONTANT": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "COEFF_CONV_ALCP": 1, "DEDUCTIONCOLLECTE": true, "FACTURE_QTE": true, "FACTURE_DEGRE": true, "FACTURE_ALCP": true, "FACTURE_PUHT": true }).expect(200);
    await request(server).delete(`/api/produits_paiement/${id}`).expect(204);
    await request(server).get(`/api/produits_paiement/${id}`).expect(404);
  });

  it("/prefactures_lignes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/prefactures_lignes").send({ "IDPREFACTURES_ENTETES": 1, "NUM_LIGNE": 1, "IDPRODUITS_PAIEMENT": 1, "CODE_PRODUITS_PAIEMENT": "Essai", "LIBELLE_PRODUITS_PAIEMENT": "Essai", "QTE": 1, "DEGRE": 1, "ALCP": 1, "PU": 1, "PN": 1, "IDTVA_TAUX": 1, "CODE_TVA_TAUX": "Essai", "TVA_TAUX": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDFAMILLES_PRODUITS_PAIEMENT": 1 }).expect(201);
    const id = String(created.body["IDPREFACTURES_LIGNES"]);
    await request(server).get("/api/prefactures_lignes").expect(200);
    await request(server).get(`/api/prefactures_lignes/${id}`).expect(200);
    await request(server).put(`/api/prefactures_lignes/${id}`).send({ "IDPREFACTURES_ENTETES": 1, "NUM_LIGNE": 1, "IDPRODUITS_PAIEMENT": 1, "CODE_PRODUITS_PAIEMENT": "Essai modifié", "LIBELLE_PRODUITS_PAIEMENT": "Essai modifié", "QTE": 1, "DEGRE": 1, "ALCP": 1, "PU": 1, "PN": 1, "IDTVA_TAUX": 1, "CODE_TVA_TAUX": "Essai modifié", "TVA_TAUX": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDFAMILLES_PRODUITS_PAIEMENT": 1 }).expect(200);
    await request(server).delete(`/api/prefactures_lignes/${id}`).expect(204);
    await request(server).get(`/api/prefactures_lignes/${id}`).expect(404);
  });

  it("/prefactures_tva_detail : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/prefactures_tva_detail").send({ "IDPREFACTURES_ENTETES": 1, "MONTANT_HT": 1, "IDTVA_TAUX": 1, "CODE_TVA_TAUX": "Essai", "TVA_TAUX": 1, "MONTANT_TVA": 1, "MONTANT_TTC": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDPREFACTURES_TVA_DETAIL"]);
    await request(server).get("/api/prefactures_tva_detail").expect(200);
    await request(server).get(`/api/prefactures_tva_detail/${id}`).expect(200);
    await request(server).put(`/api/prefactures_tva_detail/${id}`).send({ "IDPREFACTURES_ENTETES": 1, "MONTANT_HT": 1, "IDTVA_TAUX": 1, "CODE_TVA_TAUX": "Essai modifié", "TVA_TAUX": 1, "MONTANT_TVA": 1, "MONTANT_TTC": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/prefactures_tva_detail/${id}`).expect(204);
    await request(server).get(`/api/prefactures_tva_detail/${id}`).expect(404);
  });

  it("/virements : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/virements").send({ "DATE_VIREMENT": "2026-01-01", "IDBANQUES": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDMODE_REGLEMENT": 1, "DATE_DU": "2026-01-01", "DATE_AU": "2026-01-01", "TYPE": 1, "CAMPAGNE": 1, "LIBELLE": "Essai", "IDSITES_DISTILLERIES": 1 }).expect(201);
    const id = String(created.body["IDVIREMENTS"]);
    await request(server).get("/api/virements").expect(200);
    await request(server).get(`/api/virements/${id}`).expect(200);
    await request(server).put(`/api/virements/${id}`).send({ "DATE_VIREMENT": "2026-01-01", "IDBANQUES": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDMODE_REGLEMENT": 1, "DATE_DU": "2026-01-01", "DATE_AU": "2026-01-01", "TYPE": 1, "CAMPAGNE": 1, "LIBELLE": "Essai modifié", "IDSITES_DISTILLERIES": 1 }).expect(200);
    await request(server).delete(`/api/virements/${id}`).expect(204);
    await request(server).get(`/api/virements/${id}`).expect(404);
  });

  it("/exports_comptables : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/exports_comptables").send({ "DATE_EXPORT": "2026-01-01", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "GENERATION_FACTURATION": true, "GENERATION_REGLEMENT": true, "CAMPAGNE": 1, "TYPE": 1, "DATE_DU": "2026-01-01", "DATE_AU": "2026-01-01", "FACTURE_DISTILLERIE": true, "FACTURE_GROUPEMENT": true, "LIBELLE_COMPTABLE": "Essai", "LIBELLE": "Essai" }).expect(201);
    const id = String(created.body["IDEXPORTS_COMPTABLES"]);
    await request(server).get("/api/exports_comptables").expect(200);
    await request(server).get(`/api/exports_comptables/${id}`).expect(200);
    await request(server).put(`/api/exports_comptables/${id}`).send({ "DATE_EXPORT": "2026-01-01", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "GENERATION_FACTURATION": true, "GENERATION_REGLEMENT": true, "CAMPAGNE": 1, "TYPE": 1, "DATE_DU": "2026-01-01", "DATE_AU": "2026-01-01", "FACTURE_DISTILLERIE": true, "FACTURE_GROUPEMENT": true, "LIBELLE_COMPTABLE": "Essai modifié", "LIBELLE": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/exports_comptables/${id}`).expect(204);
    await request(server).get(`/api/exports_comptables/${id}`).expect(404);
  });

  it("/cuves : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/cuves").send({ "CODE": "Essai", "LIBELLE": "Essai", "IDSITES_DISTILLERIES": 1, "EST_INACTIF": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDCUVES"]);
    await request(server).get("/api/cuves").expect(200);
    await request(server).get(`/api/cuves/${id}`).expect(200);
    await request(server).put(`/api/cuves/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "IDSITES_DISTILLERIES": 1, "EST_INACTIF": true, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/cuves/${id}`).expect(204);
    await request(server).get(`/api/cuves/${id}`).expect(404);
  });

  it("/type_alcool : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/type_alcool").send({ "CodeTypeAlcool": "Essai", "TypeOnivin": "Essai", "TAVAlcool": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "Colonne_FrAgrimer": 1 }).expect(201);
    const id = String(created.body["IDTYPE_ALCOOL"]);
    await request(server).get("/api/type_alcool").expect(200);
    await request(server).get(`/api/type_alcool/${id}`).expect(200);
    await request(server).put(`/api/type_alcool/${id}`).send({ "CodeTypeAlcool": "Essai modifié", "TypeOnivin": "Essai modifié", "TAVAlcool": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "Colonne_FrAgrimer": 1 }).expect(200);
    await request(server).delete(`/api/type_alcool/${id}`).expect(204);
    await request(server).get(`/api/type_alcool/${id}`).expect(404);
  });

  it("/nomenclature_cee : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/nomenclature_cee").send({ "CODE": "Essai", "LIBELLE": "Essai", "CODE_STAT_REGION": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(201);
    const id = String(created.body["IDNOMENCLATURE_CEE"]);
    await request(server).get("/api/nomenclature_cee").expect(200);
    await request(server).get(`/api/nomenclature_cee/${id}`).expect(200);
    await request(server).put(`/api/nomenclature_cee/${id}`).send({ "CODE": "Essai modifié", "LIBELLE": "Essai modifié", "CODE_STAT_REGION": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00" }).expect(200);
    await request(server).delete(`/api/nomenclature_cee/${id}`).expect(204);
    await request(server).get(`/api/nomenclature_cee/${id}`).expect(404);
  });

  it("/operations_entetes_supprimees : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/operations_entetes_supprimees").send({ "NUM_OPERATION": "Essai", "AAAAMM": "Essai", "CAMPAGNE": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE_OPERATION": "Essai", "IDTYPE_OPERATION": 1, "CODE_TYPE_MOUVEMENT": "Essai", "IDSITES_DISTILLERIES": 1, "LIBELLE_SITE": "Essai", "NUM_ACCISE_ENTREPOT": "Essai", "IDSOUS_ENTREPOSITAIRES": 1, "LIBELLE_SOUS_ENTREPOSITAIRE": "Essai", "NUM_ACCISE_SOUS_ENTREPOSITAIRE": "Essai", "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai", "INDEX_VOLUME_AVANT": 1, "INDEX_VOLUME_APRES": 1, "INDEX_ALCOOL_AVANT": 1, "INDEX_ALCOOL_APRES": 1, "NUM_TIMBRE": "Essai", "NUM_DOC_ACCOMPAGNEMENT": "Essai", "NUM_LAISSEZ_PASSER": "Essai", "IDFOURNISSEURS": 1, "RAISON_SOCIALE_FOURNISSEUR": "Essai", "IDSITES_DISTILLERIES_EXTERNE": 1, "LIBELLE_SITE_EXTERNE": "Essai", "NUM_ACCISE_SITE_EXTERNE": "Essai", "IDSOUS_ENTREPOSITAIRES_EXTERNE": 1, "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai", "IDTYPE_SORTIE": 1, "CODE_TYPE_SORTIE": "Essai", "IDTYPE_REGIE": 1, "CODE_TYPE_REGIE": "Essai", "IDCLIENTS": 1, "RAISON_SOCIALE_CLIENT": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDTRANSPORTEURS": 1, "RAISON_SOCIALE_TRANSPORTEUR": "Essai", "IMMATRICULATION": "Essai", "PARCOURS": "Essai", "NUM_PLOMB": "Essai", "DELAI_HEURES": 1, "DELAI_JOURS": 1, "HEURE_DEPART": "12:00:00", "POINT_SORTIE_CEE": "Essai", "TRANSPORT_COMMENTAIRE": "Essai", "NUM_FACTURE": "Essai", "DCANOOR": "Essai", "DCADATE": "2026-01-01", "DATE_DEBUT": "2026-01-01T12:00:00", "IDDESTINATAIRE": 1, "RAISON_SOCIALE_DESTINATAIRE": "Essai" }).expect(201);
    const id = String(created.body["IDOPERATIONS_ENTETES"]);
    await request(server).get("/api/operations_entetes_supprimees").expect(200);
    await request(server).get(`/api/operations_entetes_supprimees/${id}`).expect(200);
    await request(server).put(`/api/operations_entetes_supprimees/${id}`).send({ "NUM_OPERATION": "Essai modifié", "AAAAMM": "Essai modifié", "CAMPAGNE": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE_OPERATION": "Essai modifié", "IDTYPE_OPERATION": 1, "CODE_TYPE_MOUVEMENT": "Essai modifié", "IDSITES_DISTILLERIES": 1, "LIBELLE_SITE": "Essai modifié", "NUM_ACCISE_ENTREPOT": "Essai modifié", "IDSOUS_ENTREPOSITAIRES": 1, "LIBELLE_SOUS_ENTREPOSITAIRE": "Essai modifié", "NUM_ACCISE_SOUS_ENTREPOSITAIRE": "Essai modifié", "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai modifié", "INDEX_VOLUME_AVANT": 1, "INDEX_VOLUME_APRES": 1, "INDEX_ALCOOL_AVANT": 1, "INDEX_ALCOOL_APRES": 1, "NUM_TIMBRE": "Essai modifié", "NUM_DOC_ACCOMPAGNEMENT": "Essai modifié", "NUM_LAISSEZ_PASSER": "Essai modifié", "IDFOURNISSEURS": 1, "RAISON_SOCIALE_FOURNISSEUR": "Essai modifié", "IDSITES_DISTILLERIES_EXTERNE": 1, "LIBELLE_SITE_EXTERNE": "Essai modifié", "NUM_ACCISE_SITE_EXTERNE": "Essai modifié", "IDSOUS_ENTREPOSITAIRES_EXTERNE": 1, "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai modifié", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai modifié", "IDTYPE_SORTIE": 1, "CODE_TYPE_SORTIE": "Essai modifié", "IDTYPE_REGIE": 1, "CODE_TYPE_REGIE": "Essai modifié", "IDCLIENTS": 1, "RAISON_SOCIALE_CLIENT": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDTRANSPORTEURS": 1, "RAISON_SOCIALE_TRANSPORTEUR": "Essai modifié", "IMMATRICULATION": "Essai modifié", "PARCOURS": "Essai modifié", "NUM_PLOMB": "Essai modifié", "DELAI_HEURES": 1, "DELAI_JOURS": 1, "HEURE_DEPART": "12:00:00", "POINT_SORTIE_CEE": "Essai modifié", "TRANSPORT_COMMENTAIRE": "Essai modifié", "NUM_FACTURE": "Essai modifié", "DCANOOR": "Essai modifié", "DCADATE": "2026-01-01", "DATE_DEBUT": "2026-01-01T12:00:00", "IDDESTINATAIRE": 1, "RAISON_SOCIALE_DESTINATAIRE": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/operations_entetes_supprimees/${id}`).expect(204);
    await request(server).get(`/api/operations_entetes_supprimees/${id}`).expect(404);
  });

  it("/operations_lignes_supprimees : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/operations_lignes_supprimees").send({ "IDOPERATIONS_ENTETES": 1, "IDPRODUITS": 1, "LIBELLE_PRODUIT": "Essai", "IDPRODUITS_DOUANES": 1, "LIBELLE_PRODUIT_DOUANE": "Essai", "ID_CATEGORIE_PRODUIT": 1, "CODE_CATEGORIE_PRODUIT": "Essai", "IDTYPES_DROITS": 1, "LIBELLE_TYPE_DROIT": "Essai", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "IDFAMILLES_PRODUITS_DOUANES": 1, "LIBELLE_FAMILLE_PRODUIT_DOUANE": "Essai", "IDUNITES_STOCKAGES_1": 1, "LIBELLE_UNITE_1": "Essai", "IDUNITES_STOCKAGES_2": 1, "LIBELLE_UNITE_2": "Essai", "IDFAMILLES_PRODUITS": 1, "LIBELLE_FAMILLE": "Essai", "DEGRE": 1, "CAPACITE_BOUTEILLE": 1, "PRODUIT_ENTREE": true, "QTE_ENTREE": 1, "QTE_PIQUETTE_ENTREE": 1, "QTE_SORTIE": 1, "QTE_PIQUETTE_SORTIE": 1, "QTE_CONSTATEE": 1, "QTE_PIQUETTE_CONSTATEE": 1, "IDCUVES": 1, "LIBELLE_CUVE": "Essai", "QTE_ALCOOL_ENTREE": 1, "QTE_ALCOOL_SORTIE": 1, "QTE_ALCOOL_CONSTATEE": 1, "VOLUME_ALCOOL": 1, "VOLUME": 1 }).expect(201);
    const id = String(created.body["IDOPERATIONS_LIGNES"]);
    await request(server).get("/api/operations_lignes_supprimees").expect(200);
    await request(server).get(`/api/operations_lignes_supprimees/${id}`).expect(200);
    await request(server).put(`/api/operations_lignes_supprimees/${id}`).send({ "IDOPERATIONS_ENTETES": 1, "IDPRODUITS": 1, "LIBELLE_PRODUIT": "Essai modifié", "IDPRODUITS_DOUANES": 1, "LIBELLE_PRODUIT_DOUANE": "Essai modifié", "ID_CATEGORIE_PRODUIT": 1, "CODE_CATEGORIE_PRODUIT": "Essai modifié", "IDTYPES_DROITS": 1, "LIBELLE_TYPE_DROIT": "Essai modifié", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "IDFAMILLES_PRODUITS_DOUANES": 1, "LIBELLE_FAMILLE_PRODUIT_DOUANE": "Essai modifié", "IDUNITES_STOCKAGES_1": 1, "LIBELLE_UNITE_1": "Essai modifié", "IDUNITES_STOCKAGES_2": 1, "LIBELLE_UNITE_2": "Essai modifié", "IDFAMILLES_PRODUITS": 1, "LIBELLE_FAMILLE": "Essai modifié", "DEGRE": 1, "CAPACITE_BOUTEILLE": 1, "PRODUIT_ENTREE": true, "QTE_ENTREE": 1, "QTE_PIQUETTE_ENTREE": 1, "QTE_SORTIE": 1, "QTE_PIQUETTE_SORTIE": 1, "QTE_CONSTATEE": 1, "QTE_PIQUETTE_CONSTATEE": 1, "IDCUVES": 1, "LIBELLE_CUVE": "Essai modifié", "QTE_ALCOOL_ENTREE": 1, "QTE_ALCOOL_SORTIE": 1, "QTE_ALCOOL_CONSTATEE": 1, "VOLUME_ALCOOL": 1, "VOLUME": 1 }).expect(200);
    await request(server).delete(`/api/operations_lignes_supprimees/${id}`).expect(204);
    await request(server).get(`/api/operations_lignes_supprimees/${id}`).expect(404);
  });
});
