import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../src/core/errors/business-error.filter';
import { OperationsDeCaveModule } from '../src/modules/operations-de-cave/operations-de-cave.module';

/** L2 — Opérations de cave : ressources du lot sur les chemins d'openapi.json, dépôts en mémoire. */
describe("[L2 — Opérations de cave] API", () => {
  let app: INestApplication;

  beforeAll(async () => {
    // Sans base : chaque module choisit son dépôt en mémoire.
    delete process.env.DATABASE_URL;
    const moduleRef = await Test.createTestingModule({ imports: [OperationsDeCaveModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/compteurs_alcool : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/compteurs_alcool").send({ "IDSITES_DISTILLERIES": 1, "NUM_COMPTEUR": "Essai", "INDEX_VOLUME": 1, "INDEX_ALCOOL": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PRCT_FREINTE": 1 }).expect(201);
    const id = String(created.body["IDCOMPTEURS_ALCOOL"]);
    await request(server).get("/api/compteurs_alcool").expect(200);
    await request(server).get(`/api/compteurs_alcool/${id}`).expect(200);
    await request(server).put(`/api/compteurs_alcool/${id}`).send({ "IDSITES_DISTILLERIES": 1, "NUM_COMPTEUR": "Essai modifié", "INDEX_VOLUME": 1, "INDEX_ALCOOL": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "PRCT_FREINTE": 1 }).expect(200);
    await request(server).delete(`/api/compteurs_alcool/${id}`).expect(204);
    await request(server).get(`/api/compteurs_alcool/${id}`).expect(404);
  });

  it("/operations_entetes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/operations_entetes").send({ "NUM_OPERATION": "Essai", "AAAAMM": "Essai", "CAMPAGNE": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE_OPERATION": "Essai", "IDTYPE_OPERATION": 1, "CODE_TYPE_MOUVEMENT": "Essai", "IDSITES_DISTILLERIES": 1, "LIBELLE_SITE": "Essai", "NUM_ACCISE_ENTREPOT": "Essai", "IDSOUS_ENTREPOSITAIRES": 1, "LIBELLE_SOUS_ENTREPOSITAIRE": "Essai", "NUM_ACCISE_SOUS_ENTREPOSITAIRE": "Essai", "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai", "INDEX_VOLUME_AVANT": 1, "INDEX_VOLUME_APRES": 1, "INDEX_ALCOOL_AVANT": 1, "INDEX_ALCOOL_APRES": 1, "NUM_TIMBRE": "Essai", "NUM_DOC_ACCOMPAGNEMENT": "Essai", "NUM_LAISSEZ_PASSER": "Essai", "IDFOURNISSEURS": 1, "RAISON_SOCIALE_FOURNISSEUR": "Essai", "IDSITES_DISTILLERIES_EXTERNE": 1, "LIBELLE_SITE_EXTERNE": "Essai", "NUM_ACCISE_SITE_EXTERNE": "Essai", "IDSOUS_ENTREPOSITAIRES_EXTERNE": 1, "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai", "IDTYPE_SORTIE": 1, "CODE_TYPE_SORTIE": "Essai", "IDTYPE_REGIE": 1, "CODE_TYPE_REGIE": "Essai", "IDCLIENTS": 1, "RAISON_SOCIALE_CLIENT": "Essai", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDTRANSPORTEURS": 1, "RAISON_SOCIALE_TRANSPORTEUR": "Essai", "IMMATRICULATION": "Essai", "PARCOURS": "Essai", "NUM_PLOMB": "Essai", "DELAI_HEURES": 1, "DELAI_JOURS": 1, "HEURE_DEPART": "12:00:00", "POINT_SORTIE_CEE": "Essai", "TRANSPORT_COMMENTAIRE": "Essai", "NUM_FACTURE": "Essai", "DCANOOR": "Essai", "DCADATE": "2026-01-01", "DATE_DEBUT": "2026-01-01T12:00:00", "IDDESTINATAIRE": 1, "RAISON_SOCIALE_DESTINATAIRE": "Essai" }).expect(201);
    const id = String(created.body["IDOPERATIONS_ENTETES"]);
    await request(server).get("/api/operations_entetes").expect(200);
    await request(server).get(`/api/operations_entetes/${id}`).expect(200);
    await request(server).put(`/api/operations_entetes/${id}`).send({ "NUM_OPERATION": "Essai modifié", "AAAAMM": "Essai modifié", "CAMPAGNE": 1, "DATE_MVT": "2026-01-01T12:00:00", "LIBELLE_OPERATION": "Essai modifié", "IDTYPE_OPERATION": 1, "CODE_TYPE_MOUVEMENT": "Essai modifié", "IDSITES_DISTILLERIES": 1, "LIBELLE_SITE": "Essai modifié", "NUM_ACCISE_ENTREPOT": "Essai modifié", "IDSOUS_ENTREPOSITAIRES": 1, "LIBELLE_SOUS_ENTREPOSITAIRE": "Essai modifié", "NUM_ACCISE_SOUS_ENTREPOSITAIRE": "Essai modifié", "IDCOMPTEURS_ALCOOL": 1, "NUM_COMPTEUR": "Essai modifié", "INDEX_VOLUME_AVANT": 1, "INDEX_VOLUME_APRES": 1, "INDEX_ALCOOL_AVANT": 1, "INDEX_ALCOOL_APRES": 1, "NUM_TIMBRE": "Essai modifié", "NUM_DOC_ACCOMPAGNEMENT": "Essai modifié", "NUM_LAISSEZ_PASSER": "Essai modifié", "IDFOURNISSEURS": 1, "RAISON_SOCIALE_FOURNISSEUR": "Essai modifié", "IDSITES_DISTILLERIES_EXTERNE": 1, "LIBELLE_SITE_EXTERNE": "Essai modifié", "NUM_ACCISE_SITE_EXTERNE": "Essai modifié", "IDSOUS_ENTREPOSITAIRES_EXTERNE": 1, "LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai modifié", "NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE": "Essai modifié", "IDTYPE_SORTIE": 1, "CODE_TYPE_SORTIE": "Essai modifié", "IDTYPE_REGIE": 1, "CODE_TYPE_REGIE": "Essai modifié", "IDCLIENTS": 1, "RAISON_SOCIALE_CLIENT": "Essai modifié", "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "IDTRANSPORTEURS": 1, "RAISON_SOCIALE_TRANSPORTEUR": "Essai modifié", "IMMATRICULATION": "Essai modifié", "PARCOURS": "Essai modifié", "NUM_PLOMB": "Essai modifié", "DELAI_HEURES": 1, "DELAI_JOURS": 1, "HEURE_DEPART": "12:00:00", "POINT_SORTIE_CEE": "Essai modifié", "TRANSPORT_COMMENTAIRE": "Essai modifié", "NUM_FACTURE": "Essai modifié", "DCANOOR": "Essai modifié", "DCADATE": "2026-01-01", "DATE_DEBUT": "2026-01-01T12:00:00", "IDDESTINATAIRE": 1, "RAISON_SOCIALE_DESTINATAIRE": "Essai modifié" }).expect(200);
    await request(server).delete(`/api/operations_entetes/${id}`).expect(204);
    await request(server).get(`/api/operations_entetes/${id}`).expect(404);
  });

  it("/stocks_produits : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/stocks_produits").send({ "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "IDSOUS_ENTREPOSITAIRES": 1, "QTE": 1, "QTE_PIQUETTE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "QTE_ALCOOL": 1 }).expect(201);
    const id = String(created.body["IDSTOCKS_PRODUITS"]);
    await request(server).get("/api/stocks_produits").expect(200);
    await request(server).get(`/api/stocks_produits/${id}`).expect(200);
    await request(server).put(`/api/stocks_produits/${id}`).send({ "IDPRODUITS": 1, "IDSITES_DISTILLERIES": 1, "IDSOUS_ENTREPOSITAIRES": 1, "QTE": 1, "QTE_PIQUETTE": 1, "DATEHEURE_MODIFICATION": "2026-01-01T12:00:00", "QTE_ALCOOL": 1 }).expect(200);
    await request(server).delete(`/api/stocks_produits/${id}`).expect(204);
    await request(server).get(`/api/stocks_produits/${id}`).expect(404);
  });

  it("/operations_lignes : création, lecture, modification, suppression", async () => {
    const server = app.getHttpServer();
    const created = await request(server).post("/api/operations_lignes").send({ "IDOPERATIONS_ENTETES": 1, "IDPRODUITS": 1, "LIBELLE_PRODUIT": "Essai", "IDPRODUITS_DOUANES": 1, "LIBELLE_PRODUIT_DOUANE": "Essai", "ID_CATEGORIE_PRODUIT": 1, "CODE_CATEGORIE_PRODUIT": "Essai", "IDTYPES_DROITS": 1, "LIBELLE_TYPE_DROIT": "Essai", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "IDFAMILLES_PRODUITS_DOUANES": 1, "LIBELLE_FAMILLE_PRODUIT_DOUANE": "Essai", "IDUNITES_STOCKAGES_1": 1, "LIBELLE_UNITE_1": "Essai", "IDUNITES_STOCKAGES_2": 1, "LIBELLE_UNITE_2": "Essai", "IDFAMILLES_PRODUITS": 1, "LIBELLE_FAMILLE": "Essai", "DEGRE": 1, "CAPACITE_BOUTEILLE": 1, "PRODUIT_ENTREE": true, "QTE_ENTREE": 1, "QTE_PIQUETTE_ENTREE": 1, "QTE_SORTIE": 1, "QTE_PIQUETTE_SORTIE": 1, "QTE_CONSTATEE": 1, "QTE_PIQUETTE_CONSTATEE": 1, "IDCUVES": 1, "LIBELLE_CUVE": "Essai", "QTE_ALCOOL_ENTREE": 1, "QTE_ALCOOL_SORTIE": 1, "QTE_ALCOOL_CONSTATEE": 1, "VOLUME_ALCOOL": 1, "VOLUME": 1 }).expect(201);
    const id = String(created.body["IDOPERATIONS_LIGNES"]);
    await request(server).get("/api/operations_lignes").expect(200);
    await request(server).get(`/api/operations_lignes/${id}`).expect(200);
    await request(server).put(`/api/operations_lignes/${id}`).send({ "IDOPERATIONS_ENTETES": 1, "IDPRODUITS": 1, "LIBELLE_PRODUIT": "Essai modifié", "IDPRODUITS_DOUANES": 1, "LIBELLE_PRODUIT_DOUANE": "Essai modifié", "ID_CATEGORIE_PRODUIT": 1, "CODE_CATEGORIE_PRODUIT": "Essai modifié", "IDTYPES_DROITS": 1, "LIBELLE_TYPE_DROIT": "Essai modifié", "DROIT_CIRCULATION": 1, "DROIT_SECU": 1, "IDFAMILLES_PRODUITS_DOUANES": 1, "LIBELLE_FAMILLE_PRODUIT_DOUANE": "Essai modifié", "IDUNITES_STOCKAGES_1": 1, "LIBELLE_UNITE_1": "Essai modifié", "IDUNITES_STOCKAGES_2": 1, "LIBELLE_UNITE_2": "Essai modifié", "IDFAMILLES_PRODUITS": 1, "LIBELLE_FAMILLE": "Essai modifié", "DEGRE": 1, "CAPACITE_BOUTEILLE": 1, "PRODUIT_ENTREE": true, "QTE_ENTREE": 1, "QTE_PIQUETTE_ENTREE": 1, "QTE_SORTIE": 1, "QTE_PIQUETTE_SORTIE": 1, "QTE_CONSTATEE": 1, "QTE_PIQUETTE_CONSTATEE": 1, "IDCUVES": 1, "LIBELLE_CUVE": "Essai modifié", "QTE_ALCOOL_ENTREE": 1, "QTE_ALCOOL_SORTIE": 1, "QTE_ALCOOL_CONSTATEE": 1, "VOLUME_ALCOOL": 1, "VOLUME": 1 }).expect(200);
    await request(server).delete(`/api/operations_lignes/${id}`).expect(204);
    await request(server).get(`/api/operations_lignes/${id}`).expect(404);
  });
});
