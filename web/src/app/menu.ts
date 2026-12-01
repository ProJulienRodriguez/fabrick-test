import { START } from './routes';

/** Lien du menu vers un écran : libellé du cadre, route `#/<écran>`, icône du kit. */
export interface LienMenu {
  title: string;
  route: string;
  icone: string;
}

/** Groupe repliable du menu (`details`), avec son icône. */
export interface GroupeMenu {
  name: string;
  icone: string;
  items: LienMenu[];
}

/** Rubrique du menu (`.app__nav-title`) et ses groupes. */
export interface RubriqueMenu {
  name: string;
  groupes: GroupeMenu[];
}

/** Premier lien du menu : l'écran principal. */
export const ACCUEIL: LienMenu = { title: 'Écran principal', route: START, icone: 'home' };

/**
 * Menu de l'application, celui du cadre retenu dans Concevoir (docs/design-system-cadre.html) : cinq
 * rubriques, groupes repliables, mêmes libellés et icônes ; chaque lien de maquette mène à la route de
 * son écran. Les fiches et les modales s'ouvrent depuis leur liste ; `composant-securite-test`
 * (fen_test, code de test) n'est pas lié (design-system-notes.md, « Écrans écartés du menu »).
 */
export const MENU: RubriqueMenu[] = [
  {
    name: 'Apports et cave',
    groupes: [
      {
        name: 'Apporteurs',
        icone: 'users',
        items: [
          { title: 'Apporteurs', route: 'liste-des-apporteurs', icone: 'list' },
          { title: 'Contacts', route: 'liste-des-contacts', icone: 'list' },
          { title: 'RIB et IBAN', route: 'liste-des-rib-iban', icone: 'list' },
          { title: 'Sites apporteurs', route: 'liste-des-sites-apporteurs', icone: 'list' },
          { title: 'Distilleries apporteuses', route: 'liste-des-distilleries-apporteuses', icone: 'list' },
          { title: "Types d'apporteurs", route: 'liste-des-types-d-apporteurs', icone: 'list' },
          { title: 'Secteurs', route: 'liste-des-secteurs', icone: 'list' },
          { title: 'Fonctions des contacts', route: 'liste-des-fonctions-des-contacts', icone: 'list' },
        ],
      },
      {
        name: 'Saisie et contrôle des apports',
        icone: 'plus',
        items: [
          { title: 'Créer des apports', route: 'creation-apports', icone: 'plus' },
          { title: 'Récapitulatif des apports', route: 'recapitulatif-des-apports', icone: 'file' },
          { title: 'Modifier les degrés', route: 'modification-des-degres', icone: 'edit' },
          { title: 'Appliquer une bonification de degré', route: 'appliquer-bonif-degre', icone: 'edit' },
          { title: 'Mettre à jour la zone viticole', route: 'mise-a-jour-de-la-zone', icone: 'edit' },
          { title: 'Répartition cave-groupement', route: 'repartition-cave-groupement', icone: 'pie' },
        ],
      },
      {
        name: 'Suivi des apports',
        icone: 'list',
        items: [
          { title: 'Apports', route: 'liste-des-apports', icone: 'list' },
          { title: "Transferts d'apports", route: 'liste-des-transferts-d-apports', icone: 'transfer' },
          { title: 'Bons de livraison', route: 'liste-des-bons-de-livraison', icone: 'list' },
          { title: 'Collectes', route: 'liste-des-collectes', icone: 'list' },
          { title: 'Déclarations de récolte', route: 'liste-des-declarations-de-recoltes', icone: 'list' },
          { title: 'Campagnes', route: 'liste-des-campagnes', icone: 'calendar' },
          { title: 'Contrats', route: 'liste-des-contrats', icone: 'list' },
        ],
      },
      {
        name: 'Saisie en masse',
        icone: 'edit',
        items: [
          { title: 'Saisir les collectes', route: 'collecte', icone: 'edit' },
          { title: 'Saisir les récoltes et SV8', route: 'declaration-de-recolte-sv8', icone: 'edit' },
        ],
      },
      {
        name: 'Sélections rapides',
        icone: 'search',
        items: [
          { title: 'Sélectionner des apporteurs', route: 'selection-rapide', icone: 'filter' },
          { title: 'Sélectionner des apports', route: 'selection-rapide-2', icone: 'filter' },
        ],
      },
      {
        name: 'Opérations de cave',
        icone: 'transfer',
        items: [
          { title: 'Apport', route: 'operation-d-apport', icone: 'transfer' },
          { title: 'Achat', route: 'operation-d-achat', icone: 'transfer' },
          { title: 'Distillation', route: 'operation-de-distillation', icone: 'transfer' },
          { title: 'Repasse', route: 'operation-de-repasse', icone: 'transfer' },
          { title: 'Dilution alcoolique', route: 'operation-de-dilution-alcoolique', icone: 'transfer' },
          { title: 'Embouteillage', route: 'operation-d-embouteillage', icone: 'transfer' },
          { title: 'Vente', route: 'operation-de-vente', icone: 'transfer' },
          { title: 'Manquant et inventaire', route: 'operation-de-manquant-inventaire', icone: 'transfer' },
        ],
      },
      {
        name: 'Régularisations et relogements',
        icone: 'edit',
        items: [
          { title: 'Régularisation', route: 'operation-de-regularisation', icone: 'edit' },
          { title: 'Relogement en entrée', route: 'operation-de-relogement-entree', icone: 'transfer' },
          { title: 'Relogement en sortie', route: 'operation-de-relogement-sortie', icone: 'transfer' },
          { title: "Générer les opérations d'apport", route: 'generation-des-operations-d-apport', icone: 'refresh' },
        ],
      },
      {
        name: 'Stocks et cuverie',
        icone: 'chart',
        items: [
          { title: 'Historique des opérations', route: 'historique-des-operations', icone: 'list' },
          { title: 'Opérations supprimées', route: 'historique-des-operations-supprimees', icone: 'list' },
          { title: 'Stocks de produits', route: 'liste-des-stocks-de-produit', icone: 'chart' },
          { title: 'Cuves', route: 'liste-des-cuves', icone: 'list' },
          { title: 'Unités de stockage', route: 'liste-des-unites-de-stockages', icone: 'list' },
          { title: 'Compteurs alcooliques', route: 'liste-des-compteurs-alcooliques', icone: 'list' },
          { title: 'Dépôts', route: 'liste-des-depots', icone: 'list' },
        ],
      },
      {
        name: 'Recalculs',
        icone: 'refresh',
        items: [{ title: 'Recalculer les stocks', route: 'recalcul-des-stocks', icone: 'refresh' }],
      },
    ],
  },
  {
    name: 'Réglementaire',
    groupes: [
      {
        name: 'Apurement SV8',
        icone: 'check',
        items: [
          { title: 'Apurement SV8', route: 'apurement-sv8', icone: 'check' },
          { title: "Ajuster l'alcool obtenu", route: 'ajustement-obtenu', icone: 'edit' },
          { title: 'Modifier les transferts', route: 'apur-sv8-modif-transfert', icone: 'transfer' },
        ],
      },
      {
        name: 'Douane (DRM)',
        icone: 'bank',
        items: [
          { title: 'Éditer la DRM', route: 'edition-de-la-drm', icone: 'print' },
          { title: 'Valider le dépôt de la DRM', route: 'validation-du-depot-de-la-drm', icone: 'check' },
          { title: 'Déclaration DTI+', route: 'dti', icone: 'file' },
        ],
      },
      {
        name: 'FranceAgriMer',
        icone: 'upload',
        items: [
          { title: 'États FranceAgriMer', route: 'etats-france-agrimer', icone: 'list' },
          { title: 'Compilation annuelle des expéditions', route: 'compilation-annuelle-des-expeditions-d-alcool', icone: 'upload' },
        ],
      },
    ],
  },
  {
    name: 'Facturation et sociétariat',
    groupes: [
      {
        name: 'Facturation et règlements',
        icone: 'euro',
        items: [
          { title: 'Préfactures', route: 'liste-des-prefactures', icone: 'list' },
          { title: 'Virements', route: 'liste-des-virements', icone: 'transfer' },
          { title: 'Extractions comptables', route: 'liste-des-extractions-comptables', icone: 'list' },
          { title: 'Banques', route: 'liste-des-banques', icone: 'bank' },
          { title: 'Modes de règlement', route: 'liste-des-modes-de-reglement', icone: 'list' },
          { title: 'Taux de TVA', route: 'liste-des-taux-de-tva', icone: 'list' },
          { title: 'Racines comptables', route: 'liste-des-racines-comptables', icone: 'list' },
        ],
      },
      {
        name: 'Traitements de facturation',
        icone: 'wallet',
        items: [{ title: 'Générer les préfactures', route: 'generation-des-prefactures', icone: 'refresh' }],
      },
      {
        name: 'Achats et comptes',
        icone: 'card',
        items: [
          { title: "Factures d'achat", route: 'traitement-factures-d-achat', icone: 'file' },
          { title: 'Comptes', route: 'liste-de-comptes', icone: 'list' },
        ],
      },
      {
        name: 'Parts sociales',
        icone: 'pie',
        items: [
          { title: 'Historique des parts', route: 'liste-de-l-historique-des-parts', icone: 'list' },
          { title: 'Types de parts', route: 'liste-des-types-de-parts-sociales', icone: 'list' },
          { title: 'Codes mouvements', route: 'liste-des-codes-mouvements', icone: 'list' },
          { title: 'Libellés des mouvements', route: 'liste-des-libelles-des-mouvements', icone: 'list' },
        ],
      },
      {
        name: 'Contrôles des parts sociales',
        icone: 'filter',
        items: [
          { title: 'Contrôler sur déclaration de récolte', route: 'controle-des-parts-sociales-sur-declaration', icone: 'check' },
          { title: "Exporter pour l'invitation à l'AG", route: 'exportation-des-parts-sociales-invitation-ag', icone: 'upload' },
        ],
      },
    ],
  },
  {
    name: 'Référentiels',
    groupes: [
      {
        name: 'Produits',
        icone: 'tag',
        items: [
          { title: 'Produits', route: 'liste-des-produits', icone: 'list' },
          { title: 'Familles de produits', route: 'liste-des-familles-produits', icone: 'list' },
          { title: 'Produits de paiement', route: 'liste-des-produits-de-paiement', icone: 'list' },
          { title: 'Familles de produits de paiement', route: 'liste-des-familles-de-produits-de', icone: 'list' },
          { title: 'Types de vin', route: 'liste-des-types-de-vin', icone: 'list' },
          { title: "Types d'alcool", route: 'liste-des-types-d-alcool', icone: 'list' },
          { title: "Types d'apport", route: 'liste-des-types-d-apport', icone: 'list' },
          { title: "Familles d'apport", route: 'liste-des-familles-d-apport', icone: 'list' },
        ],
      },
      {
        name: 'Viticulture et SV8',
        icone: 'calendar',
        items: [
          { title: 'Zones viticoles', route: 'liste-des-zones-viticoles', icone: 'list' },
          { title: 'Communes de déclaration', route: 'liste-des-communes-de-declaration', icone: 'list' },
          { title: 'Services de viticulture', route: 'liste-des-services-de-viticulture', icone: 'list' },
          { title: 'Produits SV8', route: 'liste-des-produits-sv8', icone: 'list' },
          { title: 'Volumes SV8', route: 'liste-des-volumes-sv8', icone: 'list' },
        ],
      },
      {
        name: 'Référentiels douane',
        icone: 'folder',
        items: [
          { title: 'Produits douanes', route: 'liste-des-produits-douanes', icone: 'list' },
          { title: 'Familles de produits douanes', route: 'liste-des-familles-produits-douanes', icone: 'list' },
          { title: 'Types de droits', route: 'liste-des-types-de-droits', icone: 'list' },
          { title: 'Nomenclatures CEE', route: 'liste-des-nomenclatures-cee', icone: 'list' },
          { title: 'Recettes des douanes', route: 'liste-des-recettes-douanes', icone: 'list' },
          { title: 'Sous-entrepositaires', route: 'liste-des-sous-entrepositaires', icone: 'list' },
        ],
      },
      {
        name: 'Tiers et pays',
        icone: 'user',
        items: [
          { title: 'Clients', route: 'liste-des-clients', icone: 'list' },
          { title: 'Fournisseurs', route: 'liste-des-fournisseurs', icone: 'list' },
          { title: 'Courtiers', route: 'liste-des-courtiers', icone: 'list' },
          { title: 'Transporteurs', route: 'liste-des-transporteurs', icone: 'list' },
          { title: 'Pays', route: 'pays-liste-et-fiche', icone: 'list' },
        ],
      },
      {
        name: 'Courriers et liens',
        icone: 'print',
        items: [
          { title: 'Envois de courriels', route: 'liste-des-envois-de-courriels', icone: 'list' },
          { title: 'Textes des courriers', route: 'listes-des-textes-courriers', icone: 'list' },
          { title: 'Liens internet', route: 'liste-des-liens-internets', icone: 'list' },
        ],
      },
      {
        name: 'Imports de fichiers',
        icone: 'download',
        items: [
          { title: 'Importer des apporteurs', route: 'importation-des-apporteurs', icone: 'download' },
          { title: 'Importer des collectes', route: 'importation-des-collectes', icone: 'download' },
          { title: 'Importer des contacts', route: 'importation-des-contacts', icone: 'download' },
          { title: 'Importer des apports', route: 'importation-des-apports', icone: 'download' },
          { title: "Modèles d'import des apports", route: 'table-modele-d-importation-apports', icone: 'list' },
        ],
      },
      {
        name: 'Imports de logiciels tiers',
        icone: 'download',
        items: [
          { title: 'Importer depuis Douence', route: 'importation-des-donnees-de-douence', icone: 'download' },
          { title: 'Importer depuis MultiVin', route: 'importation-des-donnees-de-multivin', icone: 'download' },
          { title: 'Importer depuis UCVA', route: 'importation-des-donnees-de-ucva', icone: 'download' },
          { title: 'Importer depuis Violes', route: 'importation-des-donnees-de-violes', icone: 'download' },
        ],
      },
    ],
  },
  {
    name: 'Administration',
    groupes: [
      {
        name: 'Utilisateurs et droits',
        icone: 'lock',
        items: [
          { title: 'Utilisateurs', route: 'gestion-des-utilisateurs', icone: 'user' },
          { title: "Groupes d'utilisateurs", route: 'gestion-des-groupes-d-utilisateurs', icone: 'users' },
          { title: 'Administration des utilisateurs', route: 'administration-des-utilisateurs', icone: 'lock' },
        ],
      },
      {
        name: 'Paramétrage',
        icone: 'settings',
        items: [
          { title: 'Paramètres', route: 'parametres', icone: 'settings' },
          { title: 'Société', route: 'societe', icone: 'file' },
          { title: 'Journal de bord', route: 'journal-de-bord', icone: 'list' },
          { title: 'Champs complémentaires', route: 'complements-2', icone: 'list' },
        ],
      },
      {
        name: 'Outils techniques',
        icone: 'alert',
        items: [
          { title: 'Transfert de base de données', route: 'transfert-de-base-de-donnees', icone: 'transfer' },
          { title: 'Mise à jour rapide', route: 'mise-a-jour-rapide', icone: 'refresh' },
          { title: 'Utilisation interne', route: 'utilisation-interne', icone: 'edit' },
        ],
      },
      {
        name: 'Système',
        icone: 'info',
        items: [
          { title: 'Informations', route: 'information', icone: 'info' },
          { title: 'Détail des messages', route: 'detail-des-messages', icone: 'list' },
          { title: 'Verrouillage du mot de passe', route: 'verrouillage-du-mot-de-passe', icone: 'lock' },
          { title: "Restaurer l'affichage par défaut", route: 'restauration-des-parametres-par-defaut-d', icone: 'refresh' },
        ],
      },
    ],
  },
];
