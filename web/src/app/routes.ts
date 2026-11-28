import type { ComponentType } from 'react';
import { Information, DetailDesMessages, Entree, EcranPrincipal, SaisieDeTexte, RestaurationDesParametresParDefautD, Apropos, Menu, TabCircuitDoc } from '../pages/socle';
import { Connexion } from '../pages/connexion';
import { FichesDeVersionLogiciel, SelectionDeMoisEtAnnee, Mdi, ModeMdi, WgtBouton, ZiApporteursContact, ZiCollecte, ZiDrSv8, SelectionDUneDate, ChoixParam, ComplementsSaisie, ComplementsSaisieSelection, ListeDesFournisseurs2, CycleDeVieBannette, CycleDeVieFacture, ListeAdresseElectroniqueDeFacturation, ComboSelectionMultipleJeton, ResultatSelect, SelectionDUneDate2, ChoixImprimante, ChoixParam2, DetailDuParametre, InterneGestionPiecesJointes, Selection, Selection2, TablesLiees, SelectionDUneDate3, ListeDesVillesEtDesCodes, Popup, MultiSel } from '../pages/dialogues-communs';
import { VerrouillageDuMotDePasse, GestionDesGroupesDUtilisateurs, GestionDesUtilisateurs, AdministrationDesUtilisateurs, GestionDesUtilisateursFiche } from '../pages/utilisateurs-et-droits';
import { TraitementFacturesDAchat, ListeDeComptes, CompteFiche } from '../pages/factures-d-achat';
import { Test, ListeDesBonsDeLivraisonFiche, ListeDesContratsFiche, FicheTransfertDApports, ListeDesTransfertsDApports, ListeDesBonsDeLivraison, ListeDesContrats } from '../pages/transferts-et-livraisons';
import { GenerationDesOperationsDApport, OperationDAchat, OperationDApport, OperationDeDilutionAlcoolique, OperationDeDistillation, OperationDEmbouteillage, OperationDeManquantInventaire, OperationDeRegularisation, OperationDeRelogementEntree, OperationDeRelogementSortie, OperationDeRepasse, OperationDeVente, HistoriqueDesOperations, HistoriqueDesOperationsSupprimees } from '../pages/operations-de-cave';
import { EditionDeLaDrm, ValidationDuDepotDeLaDrm, CompilationAnnuelleDesExpeditionsDAlcool, EtatsFranceAgrimerFiche, EtatsFranceAgrimer, Dti } from '../pages/declarations-reglementaires';
import { SmtpSaisieDuMotDePasse, ListeDesCampagnesFiche, Societe, ListeDesCampagnes, Complements, Complements2, Complements3, JournalDeBord, LigneDeJournalDeBord, Parametres } from '../pages/parametrage';
import { SelectionRapide, FicheApporteur, ListeDesRibIbanFiche, ListeDesContactsFiche, ListeDesFonctionsDesContactsFiche, ListeDesDistilleriesApporteusesFiche, ListeDesSecteursFiche, ListeDesSitesApporteursFiche, ListeDesTypesDApporteursFiche, ListeDesCommunesDeDeclarationFiche, ListeDesServicesDeViticultureFiche, ListeDesZonesViticolesFiche, ListeDesApporteurs, ListeDesRibIban, ListeDesContacts, ListeDesFonctionsDesContacts, ListeDesDistilleriesApporteuses, ListeDesSecteurs, ListeDesSitesApporteurs, ListeDesTypesDApporteurs, ListeDesCommunesDeDeclaration, ListeDesServicesDeViticulture, ListeDesZonesViticoles } from '../pages/apporteurs';
import { ListeDesFamillesProduitsDouanesFiche, ListeDesNomenclaturesCeeFiche, ListeDesProduitsDouanesFiche, ListeDesSousEntrepositairesFiche, ListeDesTypesDeDroitsFiche, ListeDesRecettesDouanesFiche, ListeDesFamillesProduitsDouanes, ListeDesNomenclaturesCee, ListeDesProduitsDouanes, ListeDesSousEntrepositaires, ListeDesTypesDeDroits, ListeDesRecettesDouanes } from '../pages/nomenclatures-douanieres';
import { ListeDesClientsFiche, ListeDesCourtiersFiche, ListeDesFournisseursFiche, PaysListeEtFicheFiche, ListeDesTransporteursFiche, PaysListeEtFiche, ListeDesClients, ListeDesCourtiers, ListeDesFournisseurs, ListeDesTransporteurs } from '../pages/tiers-et-pays';
import { GenerationDesPrefactures, ListeDesBanquesFiche, ListeDesCollectesFiche, ListeDesExtractionsComptablesFiche, ListeDesModesDeReglementFiche, ListeDesPrefacturesFiche, ListeDesRacinesComptablesFiche, ListeDesTauxDeTvaFiche, ListeDesVirementsFiche, Collecte, ListeDesBanques, ListeDesCollectes, ListeDesExtractionsComptables, ListeDesModesDeReglement, ListeDesPrefactures, ListeDesRacinesComptables, ListeDesTauxDeTva, ListeDesVirements } from '../pages/facturation-et-reglements';
import { PreparationDUnEMail, LiensInternet, FicheEnvoiDeCourriel, ListeDesLiensInternetsFiche, ListesDesTextesCourriersFiche, ListeDesEnvoisDeCourriels, ListeDesLiensInternets, ListesDesTextesCourriers } from '../pages/courriers-et-liens';
import { AjustementObtenu, ApurSv8ModifTransfert, ApurementSv8, ListeDesDeclarationsDeRecoltesFiche, ListeDesProduitsSv8Fiche, ListeDesVolumesSv8Fiche, DeclarationDeRecolteSv8, ListeDesDeclarationsDeRecoltes, ListeDesProduitsSv8, ListeDesVolumesSv8 } from '../pages/declarations-de-recolte-et-sv8';
import { ControleDesPartsSocialesSurDeclaration, ExportationDesPartsSocialesInvitationAg, ListeDesCodesMouvementsFiche, ListeDeLHistoriqueDesPartsFiche, ListeDesLibellesDesMouvementsFiche, ListeDesTypesDePartsSocialesFiche, ListeDesCodesMouvements, ListeDeLHistoriqueDesParts, ListeDesLibellesDesMouvements, ListeDesTypesDePartsSociales } from '../pages/parts-sociales';
import { ListeDesFamillesDApportFiche, ListeDesTypesDApportFiche, ListeDesFamillesProduitsFiche, ListeDesFamillesDeProduitsDeFiche, FicheProduit, ListeDesProduitsDePaiementFiche, ListeDesTypesDeVinFiche, ListeDesTypesDAlcoolFiche, ListeDesFamillesDApport, ListeDesTypesDApport, ListeDesFamillesProduits, ListeDesFamillesDeProduitsDe, ListeDesProduits, ListeDesProduitsDePaiement, ListeDesTypesDeVin, ListeDesTypesDAlcool } from '../pages/produits';
import { FiltreApports, AppliquerBonifDegre, CreationApports, MiseAJourDeLaZone, RecapitulatifDesApports, ModificationDesDegres, RepartitionCaveGroupement, SelectionRapide2, ListeDesApportsFiche, ListeDesApports } from '../pages/apports';
import { RecalculDesStocks, ListeDesCompteursAlcooliquesFiche, ListeDesCuvesFiche, ListeDesDepotsFiche, ListeDesUnitesDeStockagesFiche, ListeDesCompteursAlcooliques, ListeDesCuves, ListeDesDepots, ListeDesStocksDeProduit, ListeDesUnitesDeStockages } from '../pages/stocks-et-cuverie';
import { TransfertDeBaseDeDonnees, MiseAJourRapide, UtilisationInterne } from '../pages/maintenance-des-donnees';
import { ImportationDesApports, ImportationDesApporteurs, ImportationDesCollectes, ImportationDesContacts, ImportationDesDonneesDeDouence, ImportationDesDonneesDeMultivin, ImportationDesDonneesDeUcva, ImportationDesDonneesDeVioles, TableModeleDImportationApportsFiche, TableModeleDImportationApports } from '../pages/imports-de-donnees';

export interface ScreenRoute {
  route: string;
  title: string;
  component: ComponentType;
}

export interface ModuleRoutes {
  name: string;
  screens: ScreenRoute[];
}

/** Pages par lot de la feuille de route, dans l'ordre proposé (une route par page). */
export const MODULES: ModuleRoutes[] = [
  {
    name: "L0 — Socle",
    screens: [
      { route: "information", title: "information", component: Information },
      { route: "detail-des-messages", title: "Détail des messages", component: DetailDesMessages },
      { route: "entree", title: "Fen_Entree", component: Entree },
      { route: "ecran-principal", title: "Ecran Principal", component: EcranPrincipal },
      { route: "saisie-de-texte", title: "Saisie de texte", component: SaisieDeTexte },
      { route: "restauration-des-parametres-par-defaut-d", title: "Restauration des paramètres par défaut d'affichage", component: RestaurationDesParametresParDefautD },
      { route: "apropos", title: "FI_APropos", component: Apropos },
      { route: "menu", title: "Fen_menu", component: Menu },
      { route: "tab-circuit-doc", title: "FI_TAB_CIRCUIT_DOC", component: TabCircuitDoc },
    ],
  },
  {
    name: "L19 — Connexion",
    screens: [
      { route: "connexion", title: "Connexion", component: Connexion },
    ],
  },
  {
    name: "L20 — Dialogues communs",
    screens: [
      { route: "mode-mdi", title: "PopupFenModeMDI", component: ModeMdi },
      { route: "wgt-bouton", title: "Wgt_Bouton", component: WgtBouton },
      { route: "zi-apporteurs-contact", title: "ZI_APPORTEURS_CONTACT", component: ZiApporteursContact },
      { route: "zi-collecte", title: "ZI_COLLECTE", component: ZiCollecte },
      { route: "zi-dr-sv8", title: "ZI_DR_SV8", component: ZiDrSv8 },
      { route: "complements-saisie", title: "Fen_Complements_Saisie", component: ComplementsSaisie },
      { route: "complements-saisie-selection", title: "Fen_Complements_Saisie_Selection", component: ComplementsSaisieSelection },
      { route: "liste-des-fournisseurs-2", title: "Liste des fournisseurs", component: ListeDesFournisseurs2 },
      { route: "cycle-de-vie-bannette", title: "Cycle De Vie Bannette", component: CycleDeVieBannette },
      { route: "cycle-de-vie-facture", title: "Cycle De Vie Facture", component: CycleDeVieFacture },
      { route: "combo-selection-multiple-jeton", title: "Popup Combo Selection Multiple jeton", component: ComboSelectionMultipleJeton },
      { route: "resultat-select", title: "Fen_ResulteSelect", component: ResultatSelect },
      { route: "interne-gestion-pieces-jointes", title: "Fen_Interne_Gestion_Pieces_Jointes", component: InterneGestionPiecesJointes },
      { route: "selection-2", title: "FI_Selection", component: Selection2 },
      { route: "tables-liees", title: "Tables liées", component: TablesLiees },
      { route: "selection-d-une-date-3", title: "Sélection d'une date", component: SelectionDUneDate3 },
      { route: "liste-des-villes-et-des-codes", title: "Liste des villes et des codes postaux", component: ListeDesVillesEtDesCodes },
    ],
  },
  {
    name: "L12 — Utilisateurs et droits",
    screens: [
      { route: "verrouillage-du-mot-de-passe", title: "Verrouillage du mot de passe", component: VerrouillageDuMotDePasse },
      { route: "gestion-des-groupes-d-utilisateurs", title: "Gestion des groupes d'utilisateurs", component: GestionDesGroupesDUtilisateurs },
      { route: "gestion-des-utilisateurs", title: "Gestion des utilisateurs", component: GestionDesUtilisateurs },
      { route: "administration-des-utilisateurs", title: "Administration des utilisateurs", component: AdministrationDesUtilisateurs },
    ],
  },
  {
    name: "L13 — Factures d'achat",
    screens: [
      { route: "traitement-factures-d-achat", title: "Traitement factures d'achat", component: TraitementFacturesDAchat },
      { route: "liste-de-comptes", title: "Liste de comptes", component: ListeDeComptes },
      { route: "compte-fiche", title: "Compte (fiche)", component: CompteFiche },
    ],
  },
  {
    name: "L1 — Transferts et livraisons",
    screens: [
      { route: "test", title: "test", component: Test },
      { route: "fiche-transfert-d-apports", title: "Fiche transfert d'apports", component: FicheTransfertDApports },
      { route: "liste-des-transferts-d-apports", title: "Liste des transferts d'apports", component: ListeDesTransfertsDApports },
      { route: "liste-des-bons-de-livraison", title: "Liste des bons de livraison", component: ListeDesBonsDeLivraison },
      { route: "liste-des-contrats", title: "Liste des contrats", component: ListeDesContrats },
    ],
  },
  {
    name: "L2 — Opérations de cave",
    screens: [
      { route: "generation-des-operations-d-apport", title: "Génération des opérations d'apport", component: GenerationDesOperationsDApport },
      { route: "operation-d-achat", title: "Opération d'achat", component: OperationDAchat },
      { route: "operation-d-apport", title: "Opération d'apport", component: OperationDApport },
      { route: "operation-de-dilution-alcoolique", title: "Opération de dilution alcoolique", component: OperationDeDilutionAlcoolique },
      { route: "operation-de-distillation", title: "Opération de distillation", component: OperationDeDistillation },
      { route: "operation-d-embouteillage", title: "Opération d'embouteillage", component: OperationDEmbouteillage },
      { route: "operation-de-manquant-inventaire", title: "Opération de manquant/inventaire", component: OperationDeManquantInventaire },
      { route: "operation-de-regularisation", title: "Opération de régularisation", component: OperationDeRegularisation },
      { route: "operation-de-relogement-entree", title: "Opération de relogement entrée", component: OperationDeRelogementEntree },
      { route: "operation-de-relogement-sortie", title: "Opération de relogement sortie", component: OperationDeRelogementSortie },
      { route: "operation-de-repasse", title: "Opération de repasse", component: OperationDeRepasse },
      { route: "operation-de-vente", title: "Opération de vente", component: OperationDeVente },
      { route: "historique-des-operations", title: "Historique des opérations", component: HistoriqueDesOperations },
      { route: "historique-des-operations-supprimees", title: "Historique des opérations supprimées", component: HistoriqueDesOperationsSupprimees },
    ],
  },
  {
    name: "L3 — Déclarations réglementaires",
    screens: [
      { route: "edition-de-la-drm", title: "Edition de la DRM", component: EditionDeLaDrm },
      { route: "validation-du-depot-de-la-drm", title: "Validation du dépôt de la DRM", component: ValidationDuDepotDeLaDrm },
      { route: "compilation-annuelle-des-expeditions-d-alcool", title: "Compilation annuelle des expéditions d'alcool FranceAgrimer", component: CompilationAnnuelleDesExpeditionsDAlcool },
      { route: "etats-france-agrimer", title: "Etats France Agrimer", component: EtatsFranceAgrimer },
      { route: "dti", title: "DTI +", component: Dti },
    ],
  },
  {
    name: "L4 — Paramétrage",
    screens: [
      { route: "smtp-saisie-du-mot-de-passe", title: "SMTP : saisie du mot de passe", component: SmtpSaisieDuMotDePasse },
      { route: "societe", title: "Société", component: Societe },
      { route: "liste-des-campagnes", title: "Liste des campagnes", component: ListeDesCampagnes },
      { route: "complements", title: "Compléments", component: Complements },
      { route: "complements-2", title: "Compléments", component: Complements2 },
      { route: "complements-3", title: "Compléments", component: Complements3 },
      { route: "journal-de-bord", title: "Journal de bord", component: JournalDeBord },
      { route: "ligne-de-journal-de-bord", title: "Ligne de journal de bord", component: LigneDeJournalDeBord },
      { route: "parametres", title: "Paramètres", component: Parametres },
    ],
  },
  {
    name: "L5 — Apporteurs",
    screens: [
      { route: "selection-rapide", title: "Sélection rapide %1", component: SelectionRapide },
      { route: "fiche-apporteur", title: "Fiche Apporteur", component: FicheApporteur },
      { route: "liste-des-apporteurs", title: "Liste des apporteurs", component: ListeDesApporteurs },
      { route: "liste-des-rib-iban", title: "Liste des RIB/IBAN", component: ListeDesRibIban },
      { route: "liste-des-contacts", title: "Liste des contacts", component: ListeDesContacts },
      { route: "liste-des-fonctions-des-contacts", title: "Liste des fonctions des contacts", component: ListeDesFonctionsDesContacts },
      { route: "liste-des-distilleries-apporteuses", title: "Liste des distilleries apporteuses", component: ListeDesDistilleriesApporteuses },
      { route: "liste-des-secteurs", title: "Liste des secteurs", component: ListeDesSecteurs },
      { route: "liste-des-sites-apporteurs", title: "Liste des sites apporteurs", component: ListeDesSitesApporteurs },
      { route: "liste-des-types-d-apporteurs", title: "Liste des types d'apporteurs", component: ListeDesTypesDApporteurs },
      { route: "liste-des-communes-de-declaration", title: "Liste des communes de déclaration", component: ListeDesCommunesDeDeclaration },
      { route: "liste-des-services-de-viticulture", title: "Liste des services de viticulture", component: ListeDesServicesDeViticulture },
      { route: "liste-des-zones-viticoles", title: "Liste des zones viticoles", component: ListeDesZonesViticoles },
    ],
  },
  {
    name: "L6 — Nomenclatures douanières",
    screens: [
      { route: "liste-des-familles-produits-douanes", title: "Liste des familles produits douanes", component: ListeDesFamillesProduitsDouanes },
      { route: "liste-des-nomenclatures-cee", title: "Liste des nomenclatures CEE", component: ListeDesNomenclaturesCee },
      { route: "liste-des-produits-douanes", title: "Liste des produits douanes", component: ListeDesProduitsDouanes },
      { route: "liste-des-sous-entrepositaires", title: "Liste des sous entrepositaires", component: ListeDesSousEntrepositaires },
      { route: "liste-des-types-de-droits", title: "Liste des types de droits", component: ListeDesTypesDeDroits },
      { route: "liste-des-recettes-douanes", title: "Liste des recettes douanes", component: ListeDesRecettesDouanes },
    ],
  },
  {
    name: "L7 — Tiers et pays",
    screens: [
      { route: "pays-liste-et-fiche", title: "TABLE_PAYS", component: PaysListeEtFiche },
      { route: "liste-des-clients", title: "Liste des clients", component: ListeDesClients },
      { route: "liste-des-courtiers", title: "Liste des courtiers", component: ListeDesCourtiers },
      { route: "liste-des-fournisseurs", title: "Liste des fournisseurs", component: ListeDesFournisseurs },
      { route: "liste-des-transporteurs", title: "Liste des transporteurs", component: ListeDesTransporteurs },
    ],
  },
  {
    name: "L8 — Facturation et règlements",
    screens: [
      { route: "generation-des-prefactures", title: "Génération des préfactures", component: GenerationDesPrefactures },
      { route: "collecte", title: "Collecte", component: Collecte },
      { route: "liste-des-banques", title: "Liste des banques", component: ListeDesBanques },
      { route: "liste-des-collectes", title: "Liste des collectes", component: ListeDesCollectes },
      { route: "liste-des-extractions-comptables", title: "Liste des extractions comptables", component: ListeDesExtractionsComptables },
      { route: "liste-des-modes-de-reglement", title: "Liste des modes de règlement", component: ListeDesModesDeReglement },
      { route: "liste-des-prefactures", title: "Liste des préfactures", component: ListeDesPrefactures },
      { route: "liste-des-racines-comptables", title: "Liste des racines comptables", component: ListeDesRacinesComptables },
      { route: "liste-des-taux-de-tva", title: "Liste des taux de TVA", component: ListeDesTauxDeTva },
      { route: "liste-des-virements", title: "Liste des virements", component: ListeDesVirements },
    ],
  },
  {
    name: "L9 — Courriers et liens",
    screens: [
      { route: "preparation-d-un-e-mail", title: "Préparation d'un E-Mail", component: PreparationDUnEMail },
      { route: "liens-internet", title: "Liens internet", component: LiensInternet },
      { route: "fiche-envoi-de-courriel", title: "Fiche envoi de courriel", component: FicheEnvoiDeCourriel },
      { route: "liste-des-envois-de-courriels", title: "Liste des envois de courriels", component: ListeDesEnvoisDeCourriels },
      { route: "liste-des-liens-internets", title: "Liste des liens internets", component: ListeDesLiensInternets },
      { route: "listes-des-textes-courriers", title: "Listes des textes courriers", component: ListesDesTextesCourriers },
    ],
  },
  {
    name: "L10 — Déclarations de récolte et SV8",
    screens: [
      { route: "ajustement-obtenu", title: "Ajustement obtenu", component: AjustementObtenu },
      { route: "apur-sv8-modif-transfert", title: "FEN_ApurSV8_ModifTransfert", component: ApurSv8ModifTransfert },
      { route: "apurement-sv8", title: "Fen_ApurementSV8", component: ApurementSv8 },
      { route: "declaration-de-recolte-sv8", title: "Déclaration de récolte / SV8", component: DeclarationDeRecolteSv8 },
      { route: "liste-des-declarations-de-recoltes", title: "Liste des déclarations de récoltes", component: ListeDesDeclarationsDeRecoltes },
      { route: "liste-des-produits-sv8", title: "Liste des produits SV8", component: ListeDesProduitsSv8 },
      { route: "liste-des-volumes-sv8", title: "Liste des volumes SV8", component: ListeDesVolumesSv8 },
    ],
  },
  {
    name: "L11 — Parts sociales",
    screens: [
      { route: "controle-des-parts-sociales-sur-declaration", title: "Contrôle des parts sociales sur déclaration de récolte", component: ControleDesPartsSocialesSurDeclaration },
      { route: "exportation-des-parts-sociales-invitation-ag", title: "Exportation des parts sociales Invitation AG", component: ExportationDesPartsSocialesInvitationAg },
      { route: "liste-des-codes-mouvements", title: "Liste des codes mouvements", component: ListeDesCodesMouvements },
      { route: "liste-de-l-historique-des-parts", title: "Liste de l'historique des parts sociales", component: ListeDeLHistoriqueDesParts },
      { route: "liste-des-libelles-des-mouvements", title: "Liste des libelles des mouvements", component: ListeDesLibellesDesMouvements },
      { route: "liste-des-types-de-parts-sociales", title: "Liste des types de parts sociales", component: ListeDesTypesDePartsSociales },
    ],
  },
  {
    name: "L14 — Produits",
    screens: [
      { route: "fiche-produit", title: "Fiche produit", component: FicheProduit },
      { route: "liste-des-familles-d-apport", title: "Liste des familles d'apport", component: ListeDesFamillesDApport },
      { route: "liste-des-types-d-apport", title: "Liste des types d'apport", component: ListeDesTypesDApport },
      { route: "liste-des-familles-produits", title: "Liste des familles produits", component: ListeDesFamillesProduits },
      { route: "liste-des-familles-de-produits-de", title: "Liste des familles de produits de paiement", component: ListeDesFamillesDeProduitsDe },
      { route: "liste-des-produits", title: "Liste des produits", component: ListeDesProduits },
      { route: "liste-des-produits-de-paiement", title: "Liste des produits de paiement", component: ListeDesProduitsDePaiement },
      { route: "liste-des-types-de-vin", title: "Liste des types de vin", component: ListeDesTypesDeVin },
      { route: "liste-des-types-d-alcool", title: "Liste des types d'alcool", component: ListeDesTypesDAlcool },
    ],
  },
  {
    name: "L15 — Apports",
    screens: [
      { route: "filtre-apports", title: "FENPopup_FiltreApports", component: FiltreApports },
      { route: "appliquer-bonif-degre", title: "FEN_APPLIQUER_BONIF_DEGRE", component: AppliquerBonifDegre },
      { route: "creation-apports", title: "FEN_CreationApports", component: CreationApports },
      { route: "mise-a-jour-de-la-zone", title: "Mise à jour de la zone viticole sur les apports", component: MiseAJourDeLaZone },
      { route: "recapitulatif-des-apports", title: "Récapitulatif des apports", component: RecapitulatifDesApports },
      { route: "modification-des-degres", title: "Modification des degrés", component: ModificationDesDegres },
      { route: "repartition-cave-groupement", title: "Répartition Cave-groupement", component: RepartitionCaveGroupement },
      { route: "selection-rapide-2", title: "Sélection rapide %1", component: SelectionRapide2 },
      { route: "liste-des-apports", title: "Liste des apports", component: ListeDesApports },
    ],
  },
  {
    name: "L16 — Stocks et cuverie",
    screens: [
      { route: "recalcul-des-stocks", title: "Recalcul des stocks", component: RecalculDesStocks },
      { route: "liste-des-compteurs-alcooliques", title: "Liste des compteurs alcooliques", component: ListeDesCompteursAlcooliques },
      { route: "liste-des-cuves", title: "Liste des cuves", component: ListeDesCuves },
      { route: "liste-des-depots", title: "Liste des dépôts", component: ListeDesDepots },
      { route: "liste-des-stocks-de-produit", title: "Liste des stocks de produit", component: ListeDesStocksDeProduit },
      { route: "liste-des-unites-de-stockages", title: "Liste des unités de stockages", component: ListeDesUnitesDeStockages },
    ],
  },
  {
    name: "L17 — Maintenance des données",
    screens: [
      { route: "transfert-de-base-de-donnees", title: "Transfert de base de données", component: TransfertDeBaseDeDonnees },
      { route: "mise-a-jour-rapide", title: "Mise à jour rapide", component: MiseAJourRapide },
      { route: "utilisation-interne", title: "Utilisation Interne", component: UtilisationInterne },
    ],
  },
  {
    name: "L18 — Imports de données",
    screens: [
      { route: "importation-des-apports", title: "Importation des apports", component: ImportationDesApports },
      { route: "importation-des-apporteurs", title: "Importation des apporteurs", component: ImportationDesApporteurs },
      { route: "importation-des-collectes", title: "Importation des collectes", component: ImportationDesCollectes },
      { route: "importation-des-contacts", title: "Importation des contacts", component: ImportationDesContacts },
      { route: "importation-des-donnees-de-douence", title: "Importation des données de Douence", component: ImportationDesDonneesDeDouence },
      { route: "importation-des-donnees-de-multivin", title: "Importation des données de MultiVin", component: ImportationDesDonneesDeMultivin },
      { route: "importation-des-donnees-de-ucva", title: "Importation des données de UCVA", component: ImportationDesDonneesDeUcva },
      { route: "importation-des-donnees-de-violes", title: "Importation des données de Violes", component: ImportationDesDonneesDeVioles },
      { route: "table-modele-d-importation-apports", title: "Table modèle d'importation apports", component: TableModeleDImportationApports },
    ],
  },
];

/**
 * Fiches et modales d'origine : affichées en dialogue par leur appelant (`ouvrir`), sans route.
 */
export const DIALOGUES: Record<string, ComponentType> = {
  "fiches-de-version-logiciel": FichesDeVersionLogiciel,
  "selection-de-mois-et-annee": SelectionDeMoisEtAnnee,
  "mdi": Mdi,
  "selection-d-une-date": SelectionDUneDate,
  "choix-param": ChoixParam,
  "liste-adresse-electronique-de-facturation": ListeAdresseElectroniqueDeFacturation,
  "selection-d-une-date-2": SelectionDUneDate2,
  "choix-imprimante": ChoixImprimante,
  "choix-param-2": ChoixParam2,
  "detail-du-parametre": DetailDuParametre,
  "selection": Selection,
  "popup": Popup,
  "multi-sel": MultiSel,
  "gestion-des-utilisateurs-fiche": GestionDesUtilisateursFiche,
  "liste-des-bons-de-livraison-fiche": ListeDesBonsDeLivraisonFiche,
  "liste-des-contrats-fiche": ListeDesContratsFiche,
  "etats-france-agrimer-fiche": EtatsFranceAgrimerFiche,
  "liste-des-campagnes-fiche": ListeDesCampagnesFiche,
  "liste-des-rib-iban-fiche": ListeDesRibIbanFiche,
  "liste-des-contacts-fiche": ListeDesContactsFiche,
  "liste-des-fonctions-des-contacts-fiche": ListeDesFonctionsDesContactsFiche,
  "liste-des-distilleries-apporteuses-fiche": ListeDesDistilleriesApporteusesFiche,
  "liste-des-secteurs-fiche": ListeDesSecteursFiche,
  "liste-des-sites-apporteurs-fiche": ListeDesSitesApporteursFiche,
  "liste-des-types-d-apporteurs-fiche": ListeDesTypesDApporteursFiche,
  "liste-des-communes-de-declaration-fiche": ListeDesCommunesDeDeclarationFiche,
  "liste-des-services-de-viticulture-fiche": ListeDesServicesDeViticultureFiche,
  "liste-des-zones-viticoles-fiche": ListeDesZonesViticolesFiche,
  "liste-des-familles-produits-douanes-fiche": ListeDesFamillesProduitsDouanesFiche,
  "liste-des-nomenclatures-cee-fiche": ListeDesNomenclaturesCeeFiche,
  "liste-des-produits-douanes-fiche": ListeDesProduitsDouanesFiche,
  "liste-des-sous-entrepositaires-fiche": ListeDesSousEntrepositairesFiche,
  "liste-des-types-de-droits-fiche": ListeDesTypesDeDroitsFiche,
  "liste-des-recettes-douanes-fiche": ListeDesRecettesDouanesFiche,
  "liste-des-clients-fiche": ListeDesClientsFiche,
  "liste-des-courtiers-fiche": ListeDesCourtiersFiche,
  "liste-des-fournisseurs-fiche": ListeDesFournisseursFiche,
  "pays-liste-et-fiche-fiche": PaysListeEtFicheFiche,
  "liste-des-transporteurs-fiche": ListeDesTransporteursFiche,
  "liste-des-banques-fiche": ListeDesBanquesFiche,
  "liste-des-collectes-fiche": ListeDesCollectesFiche,
  "liste-des-extractions-comptables-fiche": ListeDesExtractionsComptablesFiche,
  "liste-des-modes-de-reglement-fiche": ListeDesModesDeReglementFiche,
  "liste-des-prefactures-fiche": ListeDesPrefacturesFiche,
  "liste-des-racines-comptables-fiche": ListeDesRacinesComptablesFiche,
  "liste-des-taux-de-tva-fiche": ListeDesTauxDeTvaFiche,
  "liste-des-virements-fiche": ListeDesVirementsFiche,
  "liste-des-liens-internets-fiche": ListeDesLiensInternetsFiche,
  "listes-des-textes-courriers-fiche": ListesDesTextesCourriersFiche,
  "liste-des-declarations-de-recoltes-fiche": ListeDesDeclarationsDeRecoltesFiche,
  "liste-des-produits-sv8-fiche": ListeDesProduitsSv8Fiche,
  "liste-des-volumes-sv8-fiche": ListeDesVolumesSv8Fiche,
  "liste-des-codes-mouvements-fiche": ListeDesCodesMouvementsFiche,
  "liste-de-l-historique-des-parts-fiche": ListeDeLHistoriqueDesPartsFiche,
  "liste-des-libelles-des-mouvements-fiche": ListeDesLibellesDesMouvementsFiche,
  "liste-des-types-de-parts-sociales-fiche": ListeDesTypesDePartsSocialesFiche,
  "liste-des-familles-d-apport-fiche": ListeDesFamillesDApportFiche,
  "liste-des-types-d-apport-fiche": ListeDesTypesDApportFiche,
  "liste-des-familles-produits-fiche": ListeDesFamillesProduitsFiche,
  "liste-des-familles-de-produits-de-fiche": ListeDesFamillesDeProduitsDeFiche,
  "liste-des-produits-de-paiement-fiche": ListeDesProduitsDePaiementFiche,
  "liste-des-types-de-vin-fiche": ListeDesTypesDeVinFiche,
  "liste-des-types-d-alcool-fiche": ListeDesTypesDAlcoolFiche,
  "liste-des-apports-fiche": ListeDesApportsFiche,
  "liste-des-compteurs-alcooliques-fiche": ListeDesCompteursAlcooliquesFiche,
  "liste-des-cuves-fiche": ListeDesCuvesFiche,
  "liste-des-depots-fiche": ListeDesDepotsFiche,
  "liste-des-unites-de-stockages-fiche": ListeDesUnitesDeStockagesFiche,
  "table-modele-d-importation-apports-fiche": TableModeleDImportationApportsFiche,
};

/** Écran de départ de l'application d'origine. */
export const START = "ecran-principal";

/** Design system vivant de l'application (shared/ds), hors menu métier : #/design-system. */
export const DESIGN_SYSTEM = "design-system";

export interface MenuGroup {
  name: string;
  items: Array<{ title: string; route: string }>;
}

/** Navigation de l'application : menus de l'application d'origine (à défaut, écrans par domaine). */
export const MENU: MenuGroup[] = [
  {
    name: "Menu",
    items: [
      { title: "Société", route: "societe" },
      { title: "Journal", route: "journal-de-bord" },
      { title: "Campagnes", route: "liste-des-campagnes" },
      { title: "Apporteurs", route: "liste-des-apporteurs" },
      { title: "Historique", route: "liste-de-l-historique-des-parts" },
      { title: "Contrôle parts", route: "controle-des-parts-sociales-sur-declaration" },
      { title: "Apports", route: "liste-des-apports" },
      { title: "Récapitulatif", route: "recapitulatif-des-apports" },
      { title: "Bons de livraison", route: "liste-des-bons-de-livraison" },
      { title: "Virements", route: "liste-des-virements" },
      { title: "Produits", route: "liste-des-produits" },
      { title: "Stocks", route: "liste-des-stocks-de-produit" },
      { title: "Apport", route: "operation-d-apport" },
      { title: "Achat", route: "operation-d-achat" },
      { title: "Relogement entrée", route: "operation-de-relogement-entree" },
      { title: "Historique", route: "historique-des-operations" },
      { title: "Génération d'apports", route: "generation-des-operations-d-apport" },
      { title: "Liens internets", route: "liens-internet" },
      { title: "Relogement sortie", route: "operation-de-relogement-sortie" },
      { title: "Vente/CF", route: "operation-de-vente" },
      { title: "Manquant/Inventaire", route: "operation-de-manquant-inventaire" },
      { title: "Affichage", route: "restauration-des-parametres-par-defaut-d" },
      { title: "Transférer la base", route: "transfert-de-base-de-donnees" },
      { title: "D.R.M", route: "edition-de-la-drm" },
      { title: "Dépôt de D.R.M", route: "validation-du-depot-de-la-drm" },
      { title: "Distillation", route: "operation-de-distillation" },
      { title: "Repasse", route: "operation-de-repasse" },
      { title: "Dilution alcoolique", route: "operation-de-dilution-alcoolique" },
      { title: "Embouteillage", route: "operation-d-embouteillage" },
      { title: "Régularisation", route: "operation-de-regularisation" },
      { title: "Fenêtre test", route: "test" },
      { title: "Textes courriers", route: "listes-des-textes-courriers" },
      { title: "Envois de courriels", route: "liste-des-envois-de-courriels" },
      { title: "Clients", route: "liste-des-clients" },
      { title: "Fournisseurs", route: "liste-des-fournisseurs" },
      { title: "Transporteurs", route: "liste-des-transporteurs" },
      { title: "Sites apporteurs", route: "liste-des-sites-apporteurs" },
      { title: "Recettes douanes", route: "liste-des-recettes-douanes" },
      { title: "Services de viticultures", route: "liste-des-services-de-viticulture" },
      { title: "Courtiers", route: "liste-des-courtiers" },
      { title: "Sous entrepositaires", route: "liste-des-sous-entrepositaires" },
      { title: "Journal", route: "detail-des-messages" },
      { title: "Export AG", route: "exportation-des-parts-sociales-invitation-ag" },
      { title: "Imports apports", route: "importation-des-apports" },
      { title: "E. N. Marcs", route: "etats-france-agrimer" },
      { title: "Préfactures", route: "liste-des-prefactures" },
      { title: "Extractions comptables", route: "liste-des-extractions-comptables" },
      { title: "Contrats", route: "liste-des-contrats" },
      { title: "Transfert", route: "liste-des-transferts-d-apports" },
      { title: "Saisie DR/SV8", route: "declaration-de-recolte-sv8" },
      { title: "DR", route: "liste-des-declarations-de-recoltes" },
      { title: "Volumes SV8", route: "liste-des-volumes-sv8" },
      { title: "Collecte", route: "liste-des-collectes" },
      { title: "Saisie Collecte", route: "collecte" },
      { title: "Export sorties", route: "compilation-annuelle-des-expeditions-d-alcool" },
    ],
  },
  {
    name: "bouton « Paramètres »",
    items: [
      { title: "Préférences", route: "parametres" },
      { title: "Banques", route: "liste-des-banques" },
    ],
  },
  {
    name: "bouton « Paramètres produits »",
    items: [
      { title: "Types de droits", route: "liste-des-types-de-droits" },
      { title: "Familles de produits douanes", route: "liste-des-familles-produits-douanes" },
      { title: "Produits douanes", route: "liste-des-produits-douanes" },
      { title: "Familles de produits", route: "liste-des-familles-produits" },
      { title: "Produits de paiement", route: "liste-des-produits-de-paiement" },
      { title: "Unités de stockages", route: "liste-des-unites-de-stockages" },
      { title: "Nomenclature CEE", route: "liste-des-nomenclatures-cee" },
      { title: "Zones viticoles", route: "liste-des-zones-viticoles" },
    ],
  },
  {
    name: "bouton « Paramètres apporteurs »",
    items: [
      { title: "Communes de déclaration", route: "liste-des-communes-de-declaration" },
      { title: "Produits SV8", route: "liste-des-produits-sv8" },
      { title: "Types d'apporteur", route: "liste-des-types-d-apporteurs" },
      { title: "Modes de règlement", route: "liste-des-modes-de-reglement" },
      { title: "Secteurs", route: "liste-des-secteurs" },
      { title: "Racines comptables", route: "liste-des-racines-comptables" },
      { title: "Distilleries apporteuses", route: "liste-des-distilleries-apporteuses" },
      { title: "Dépôts", route: "liste-des-depots" },
      { title: "Fonctions des contacts", route: "liste-des-fonctions-des-contacts" },
      { title: "Contacts", route: "liste-des-contacts" },
      { title: "RIB/IBAN", route: "liste-des-rib-iban" },
      { title: "Pays", route: "pays-liste-et-fiche" },
      { title: "Compléments", route: "complements" },
    ],
  },
  {
    name: "bouton « Paramètres production »",
    items: [
      { title: "Compteurs alcooliques", route: "liste-des-compteurs-alcooliques" },
      { title: "Cuves", route: "liste-des-cuves" },
    ],
  },
  {
    name: "bouton « Historique »",
    items: [
      { title: "Entrées › Apports", route: "historique-des-operations-supprimees" },
    ],
  },
  {
    name: "bouton « Paramètres apports »",
    items: [
      { title: "Types de vin", route: "liste-des-types-de-vin" },
      { title: "Familles d'apport", route: "liste-des-familles-d-apport" },
      { title: "Types d'apport", route: "liste-des-types-d-apport" },
    ],
  },
  {
    name: "bouton « Imports apporteurs »",
    items: [
      { title: "Importation Apporteurs Excel", route: "importation-des-apporteurs" },
      { title: "Importation Contacts Excel", route: "importation-des-contacts" },
      { title: "Importation MultiVin", route: "importation-des-donnees-de-multivin" },
      { title: "Importation UCVA", route: "importation-des-donnees-de-ucva" },
      { title: "Importation Douence", route: "importation-des-donnees-de-douence" },
      { title: "Importation Violes", route: "importation-des-donnees-de-violes" },
      { title: "Importation des collectes", route: "importation-des-collectes" },
    ],
  },
  {
    name: "bouton « Paramètres parts »",
    items: [
      { title: "Libellé des mouvements", route: "liste-des-libelles-des-mouvements" },
      { title: "Types de parts sociales", route: "liste-des-types-de-parts-sociales" },
      { title: "Codes mouvements", route: "liste-des-codes-mouvements" },
    ],
  },
  {
    name: "bouton « Imports apports »",
    items: [
      { title: "Paramétrage", route: "table-modele-d-importation-apports" },
    ],
  },
  {
    name: "bouton « Utilitaires apports »",
    items: [
      { title: "Répartitions cave-groupement", route: "repartition-cave-groupement" },
    ],
  },
  {
    name: "bouton « Paramètres comptabilité »",
    items: [
      { title: "Taux de TVA", route: "liste-des-taux-de-tva" },
      { title: "Familles produits de paiement", route: "liste-des-familles-de-produits-de" },
    ],
  },
  {
    name: "bouton « Utilitaires Comptabilité »",
    items: [
      { title: "Génération des préfactures de collecte", route: "generation-des-prefactures" },
    ],
  },
  {
    name: "bouton « Paramètres Etats »",
    items: [
      { title: "Types d'alcool", route: "liste-des-types-d-alcool" },
    ],
  },
  {
    name: "bouton « Modif. degré »",
    items: [
      { title: "Modification directe", route: "modification-des-degres" },
    ],
  },
];
