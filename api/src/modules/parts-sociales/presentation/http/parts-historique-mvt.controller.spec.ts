import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { BusinessErrorFilter } from '../../../../core/errors/business-error.filter';
import { TransactionEnMemoire, TransactionPort } from '../../../../core/persistence/unite-de-travail';
import { VerrouEnMemoire, VerrouPort } from '../../../../core/persistence/verrou';
import { AutorisationEnMemoire, AutorisationPort } from '../../../../core/securite/autorisation';
import { ParametresEnMemoire, ParametresPort } from '../../../../core/socle/ports-du-socle';
import { ArreteDesPartsService } from '../../application/arrete-des-parts.service';
import { ControlePartsSurDrService } from '../../application/controle-parts-sur-dr.service';
import { ExportAgService } from '../../application/export-ag.service';
import { PartsHistoriqueMvtService } from '../../application/parts-historique-mvt.service';
import { ContextePartsPort } from '../../application/ports/contexte-parts.port';
import { LecturesExportAgPort } from '../../application/ports/lectures-export-ag.port';
import { PartsHistoriqueMvtRepository } from '../../application/ports/parts-historique-mvt.repository';
import { ContextePartsEnMemoire } from '../../infrastructure/persistence/contexte-parts.adapter';
import { LecturesExportAgEnMemoire } from '../../infrastructure/persistence/lectures-export-ag.adapter';
import { InMemoryPartsHistoriqueMvtRepository } from '../../infrastructure/persistence/parts-historique-mvt.repository';
import { EXPORT_AG_JEU_ESSAI, MOUVEMENTS_JEU_ESSAI } from '../../infrastructure/recette/jeu-essai';
import { PartsHistoriqueMvtController } from './parts-historique-mvt.controller';

/**
 * Test de bout en bout des routes ajoutées (HTTP → contrôleur → cas d'usage → doublures) : export « Invitation AG » et
 * suppression d'un mouvement depuis la Fiche Apporteur, sur le jeu d'essai en mémoire du lot.
 */
describe('[L11 — Parts sociales] routes HTTP (export AG, suppression depuis la Fiche Apporteur)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const mouvements = new InMemoryPartsHistoriqueMvtRepository();
    for (const m of MOUVEMENTS_JEU_ESSAI) await mouvements.create({ ...m });
    const moduleRef = await Test.createTestingModule({
      controllers: [PartsHistoriqueMvtController],
      providers: [
        PartsHistoriqueMvtService,
        ArreteDesPartsService,
        ControlePartsSurDrService,
        ExportAgService,
        { provide: PartsHistoriqueMvtRepository, useValue: mouvements },
        { provide: ContextePartsPort, useValue: new ContextePartsEnMemoire({ campagne: 2025 }) },
        { provide: LecturesExportAgPort, useValue: new LecturesExportAgEnMemoire(mouvements, EXPORT_AG_JEU_ESSAI) },
        {
          provide: ParametresPort,
          useValue: new ParametresEnMemoire([
            ['Dossier[Préférences]', 'DateCloturePart', '20240831'],
            ['Apports[ApurementSV8]', 'TypeApport', '3300'],
          ]),
        },
        { provide: AutorisationPort, useValue: new AutorisationEnMemoire() },
        { provide: VerrouPort, useValue: new VerrouEnMemoire() },
        { provide: TransactionPort, useValue: new TransactionEnMemoire() },
      ],
    }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalFilters(new BusinessErrorFilter());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/parts_historique_mvt/export-ag n’est pas captée par la lecture par identifiant : campagne, date de clôture et lignes', async () => {
    const reponse = await request(app.getHttpServer()).get('/api/parts_historique_mvt/export-ag').expect(200);
    expect(reponse.body).toMatchObject({ campagne: 2025, dateCloture: '20250831', messages: [] });
    const lignes = reponse.body.lignes as Array<Record<string, unknown>>;
    expect(lignes.map((l) => [l.sCodeApporteur, l.nNbreParts])).toEqual([
      ['ESS-100', 19],
      ['ESS-GRP', 2],
      ['ESS-101', 7],
    ]);
    expect(lignes[0]).toMatchObject({ sPRENOMContact1: 'Contact 100', sPRENOMcontact2: 'Contact 102', sPRENOMcontact3: 'Contact 103', sTelContact1: '06 •• •• •• ••' });
  });

  it('GET /api/parts_historique_mvt/export-ag?campagne= lit la campagne demandée ; une campagne illisible est refusée (400)', async () => {
    const server = app.getHttpServer();
    const reponse = await request(server).get('/api/parts_historique_mvt/export-ag?campagne=0').expect(200);
    expect((reponse.body.lignes as Array<Record<string, unknown>>).map((l) => l.sCodeApporteur)).toEqual(['ESS-100', 'ESS-101']);
    await request(server).get('/api/parts_historique_mvt/export-ag?campagne=abc').expect(400);
  });

  it('[APP2-R40] [COM-R37] [COM-R38] [COM-R6] POST /:id/supprimer depuis la Fiche Apporteur : confirmation, refus d’origine, sans mot de passe', async () => {
    const server = app.getHttpServer();
    const question = await request(server).post('/api/parts_historique_mvt/116/supprimer').send({}).expect(409);
    expect(question.body).toMatchObject({ code: 'confirmation_requise', message: 'Supprimer ce mouvement de part sociale ?' });
    const contrepartie = await request(server).post('/api/parts_historique_mvt/119/supprimer').send({ confirme: true }).expect(400);
    expect(contrepartie.body.message).toBe('La sélection possède des mouvements de contrepartie\nSuppression impossible');
    const valide = await request(server).post('/api/parts_historique_mvt/117/supprimer').send({ confirme: true }).expect(400);
    expect(valide.body.message).toBe('La sélection possède des mouvements validés\nSuppression impossible');
    await request(server).post('/api/parts_historique_mvt/116/supprimer').send({ confirme: true }).expect(204);
    await request(server).get('/api/parts_historique_mvt/116').expect(404);
    await request(server).post('/api/parts_historique_mvt/999/supprimer').send({ confirme: true }).expect(404);
  });
});
