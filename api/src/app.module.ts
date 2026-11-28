import { Module } from '@nestjs/common';
import { SocleModule } from './modules/socle/socle.module';
import { ConnexionModule } from './modules/connexion/connexion.module';
import { DialoguesCommunsModule } from './modules/dialogues-communs/dialogues-communs.module';
import { UtilisateursEtDroitsModule } from './modules/utilisateurs-et-droits/utilisateurs-et-droits.module';
import { FacturesDAchatModule } from './modules/factures-d-achat/factures-d-achat.module';
import { TransfertsEtLivraisonsModule } from './modules/transferts-et-livraisons/transferts-et-livraisons.module';
import { OperationsDeCaveModule } from './modules/operations-de-cave/operations-de-cave.module';
import { DeclarationsReglementairesModule } from './modules/declarations-reglementaires/declarations-reglementaires.module';
import { ParametrageModule } from './modules/parametrage/parametrage.module';
import { ApporteursModule } from './modules/apporteurs/apporteurs.module';
import { NomenclaturesDouanieresModule } from './modules/nomenclatures-douanieres/nomenclatures-douanieres.module';
import { TiersEtPaysModule } from './modules/tiers-et-pays/tiers-et-pays.module';
import { FacturationEtReglementsModule } from './modules/facturation-et-reglements/facturation-et-reglements.module';
import { CourriersEtLiensModule } from './modules/courriers-et-liens/courriers-et-liens.module';
import { DeclarationsDeRecolteEtSv8Module } from './modules/declarations-de-recolte-et-sv8/declarations-de-recolte-et-sv8.module';
import { PartsSocialesModule } from './modules/parts-sociales/parts-sociales.module';
import { ProduitsModule } from './modules/produits/produits.module';
import { ApportsModule } from './modules/apports/apports.module';
import { StocksEtCuverieModule } from './modules/stocks-et-cuverie/stocks-et-cuverie.module';
import { MaintenanceDesDonneesModule } from './modules/maintenance-des-donnees/maintenance-des-donnees.module';
import { ImportsDeDonneesModule } from './modules/imports-de-donnees/imports-de-donnees.module';
import { ReferentielModule } from './modules/referentiel/referentiel.module';

/** Application ClientX réécrite : un module par lot de la feuille de route. */
@Module({ imports: [SocleModule, ConnexionModule, DialoguesCommunsModule, UtilisateursEtDroitsModule, FacturesDAchatModule, TransfertsEtLivraisonsModule, OperationsDeCaveModule, DeclarationsReglementairesModule, ParametrageModule, ApporteursModule, NomenclaturesDouanieresModule, TiersEtPaysModule, FacturationEtReglementsModule, CourriersEtLiensModule, DeclarationsDeRecolteEtSv8Module, PartsSocialesModule, ProduitsModule, ApportsModule, StocksEtCuverieModule, MaintenanceDesDonneesModule, ImportsDeDonneesModule, ReferentielModule] })
export class AppModule {}
