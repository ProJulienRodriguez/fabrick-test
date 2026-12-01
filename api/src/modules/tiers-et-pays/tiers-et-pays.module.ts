import { Module } from '@nestjs/common';
import { FichesTiersService } from './application/fiches-tiers.service';
import { FichesTiersRepository } from './application/ports/fiches-tiers.repository';
import { FichesTiersNonBranche } from './infrastructure/persistence/fiches-tiers.repository';
import {
  ClientsFicheController,
  CourtiersFicheController,
  FournisseursFicheController,
  TransporteursFicheController,
} from './presentation/http/fiches-tiers.controller';

/**
 * L7 — Tiers et pays.
 * Écrans d'origine : Fiche client, Fiche courtier, Fiche fournisseur, Fiche PAYS, Fiche transporteur, PAYS : liste et fiche, Liste des clients, Liste des courtiers, Liste des fournisseurs, Liste des transporteurs.
 * Le lot ne possède aucune table : ses écritures passent par le port FichesTiersRepository (DEC-04, DEC-17).
 * FichesTiersNonBranche est un bouche-trou de compilation : il sera remplacé ici par l'adaptateur réel branché sur
 * les surfaces public/ de referentiel (CLIENTS, FOURNISSEURS) et d'imports-de-donnees (COURTIERS, TRANSPORTEURS).
 */
@Module({
  controllers: [ClientsFicheController, CourtiersFicheController, FournisseursFicheController, TransporteursFicheController],
  providers: [
    FichesTiersService,
    { provide: FichesTiersRepository, useFactory: (): FichesTiersRepository => new FichesTiersNonBranche() },
  ],
})
export class TiersEtPaysModule {}
