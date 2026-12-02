import type { Contacts } from '../../domain/contacts';
import type { Courtiers } from '../../domain/courtiers';
import type { ModeleImportapportDetail } from '../../domain/modele-importapport-detail';
import type { PartsCodemvt } from '../../domain/parts-codemvt';
import type { PartsLibelleMvt } from '../../domain/parts-libelle-mvt';
import type { PartsTypes } from '../../domain/parts-types';
import type { Transporteurs } from '../../domain/transporteurs';

/*
 * Jeu d'essai amorcé en mémoire quand l'API tourne sans base (recette de ./verifier) : mêmes lignes que les fichiers
 * SQL du jeu d'essai (imports-de-donnees.sql, apporteurs.sql, parts-sociales.sql, tiers-et-pays.sql) pour les tables
 * dont ce module est propriétaire. Données fictives ; téléphones masqués.
 */

/** n, n+1, …, fin. */
function plage(debut: number, fin: number): number[] {
  return Array.from({ length: fin - debut + 1 }, (_, index) => debut + index);
}

/** Contacts 100 à 102 (apporteurs.sql). */
export const CONTACTS_JEU_ESSAI: Contacts[] = [
  { IDCONTACTS: 100, NOM: 'Fictif', PRENOM: 'Contact A', TELEPHONE1: '01 •• •• •• ••', TELEPHONEPORTABLE: '06 •• •• •• ••', ENVOI_EMAILING: true, IDCONTACT_FONCTION: 1, ADRESSE1: 'Adresse masquée', CODEPOSTAL: '99999', VILLE: "Commune d'essai", PAYS: 'FR', NUM_MANDAT: 'MAT-CT-100', OBSERVATIONS: 'Contact lié à un apporteur', INVITATIONAG: true },
  { IDCONTACTS: 101, NOM: 'Fictif', PRENOM: 'Contact B', TELEPHONE1: '01 •• •• •• ••', ENVOI_EMAILING: false, IDCONTACT_FONCTION: 1, ADRESSE1: 'Adresse masquée', CODEPOSTAL: '99999', VILLE: "Commune d'essai", PAYS: 'FR', OBSERVATIONS: 'Contact sans apporteur', INVITATIONAG: false },
  { IDCONTACTS: 102, NOM: 'Fictif', PRENOM: 'Contact C', TELEPHONE1: '01 •• •• •• ••', ENVOI_EMAILING: false, IDCONTACT_FONCTION: 100, ADRESSE1: 'Adresse masquée', CODEPOSTAL: '99999', VILLE: "Commune d'essai", PAYS: 'FR', OBSERVATIONS: 'Contact de fonction Comptable', INVITATIONAG: false },
];

/** Types de parts (parts-sociales.sql) : 100, 101, puis 1000 à 1999. */
export const PARTS_TYPES_JEU_ESSAI: PartsTypes[] = [
  { IDPARTS_TYPE: 100, CODE: 'PS-ESS', LIBELLE: "Part sociale d'essai", PU: 15.24 },
  { IDPARTS_TYPE: 101, CODE: 'PS-ESS-B', LIBELLE: "Part sociale d'essai B", PU: 20 },
  ...plage(1000, 1999).map((n) => ({ IDPARTS_TYPE: n, CODE: `PT-ESS-${n}`, LIBELLE: `Type de part fictif ${n}`, PU: 10 })),
];

/** Codes mouvements (parts-sociales.sql) : 100 à 102, puis 1000 à 1999. */
export const PARTS_CODEMVT_JEU_ESSAI: PartsCodemvt[] = [
  { IDPARTS_CODEMVT: 100, CODE: 'SOUS-ESS', LIBELLE: 'Souscription (essai)', SENS: 'D', CONTREPARTIE: false },
  { IDPARTS_CODEMVT: 101, CODE: 'CESS-ESS', LIBELLE: 'Cession (essai)', SENS: 'D', CONTREPARTIE: true },
  { IDPARTS_CODEMVT: 102, CODE: 'REMB-ESS', LIBELLE: 'Remboursement (essai)', SENS: 'C', CONTREPARTIE: true },
  ...plage(1000, 1999).map((n) => ({ IDPARTS_CODEMVT: n, CODE: `CM-ESS-${n}`, LIBELLE: `Code mouvement fictif ${n}`, SENS: 'D', CONTREPARTIE: false })),
];

/** Libellés des mouvements (parts-sociales.sql) : 100, 101, puis 1000 à 1999. */
export const PARTS_LIBELLE_MVT_JEU_ESSAI: PartsLibelleMvt[] = [
  { IDPARTS_LIBELLE_MVT: 100, CODE: 'LIB-ESS-1', LIBELLE: 'Souscription annuelle (essai)' },
  { IDPARTS_LIBELLE_MVT: 101, CODE: 'LIB-ESS-2', LIBELLE: 'Cession entre apporteurs (essai)' },
  ...plage(1000, 1999).map((n) => ({ IDPARTS_LIBELLE_MVT: n, CODE: `LM-ESS-${n}`, LIBELLE: `Libellé de mouvement fictif ${n}` })),
];

/** Courtiers (tiers-et-pays.sql) : 100 à 102, puis 1000 à 2000. */
export const COURTIERS_JEU_ESSAI: Courtiers[] = [
  { IDCOURTIERS: 100, CODE: 'COU100', RAISON_SOCIALE: 'Courtage fictif des Borderies', NOM: 'Bernard', PRENOM: 'Luc', CODEPOSTAL: '16100', VILLE: 'COGNAC', TELEPHONE1: '05 •• •• •• ••' },
  { IDCOURTIERS: 101, CODE: 'COU101', RAISON_SOCIALE: 'Courtage fictif de Saintonge', NOM: 'Petit', PRENOM: 'Claire' },
  { IDCOURTIERS: 102, CODE: 'COU102', RAISON_SOCIALE: '', NOM: 'Leroy', PRENOM: 'Marc' },
  ...plage(1000, 2000).map((n) => ({ IDCOURTIERS: n, CODE: `COZ${n}`, RAISON_SOCIALE: `Courtier fictif ${n}` })),
];

/** Transporteurs (tiers-et-pays.sql) : 100 à 102, puis 1000 à 2000. */
export const TRANSPORTEURS_JEU_ESSAI: Transporteurs[] = [
  { IDTRANSPORTEURS: 100, CODE: 'TRA100', RAISON_SOCIALE: 'Transports fictifs des Charentes', NOM: 'Moreau', CODEPOSTAL: '16100', VILLE: 'COGNAC', TELEPHONE1: '05 •• •• •• ••', FACTRS: false, PAYS: 'FRA' },
  { IDTRANSPORTEURS: 101, CODE: 'TRA101', RAISON_SOCIALE: 'Logistique fictive', NOM: 'Laurent', FACTRS: true, PAYS: 'FRA' },
  { IDTRANSPORTEURS: 102, CODE: 'TRA102', RAISON_SOCIALE: '', NOM: 'Fournier', FACTRS: false, PAYS: 'DEU' },
  ...plage(1000, 2000).map((n) => ({ IDTRANSPORTEURS: n, CODE: `TRZ${n}`, RAISON_SOCIALE: `Transporteur fictif ${n}`, PAYS: 'FRA' })),
];

/** Détail du modèle d'import 100 (imports-de-donnees.sql). */
export const MODELE_IMPORTAPPORT_DETAIL_JEU_ESSAI: ModeleImportapportDetail[] = [
  { IDMODELE_IMPORTAPPORT_DETAIL: 100, IDMODELE_IMPORTAPPORT_ENTETE: 100, NomChamp: 'CODE_APPORTEUR', PositionDebut: 1, Longueur: 10, ValeurDefaut: '', ASaisir: false },
  { IDMODELE_IMPORTAPPORT_DETAIL: 101, IDMODELE_IMPORTAPPORT_ENTETE: 100, NomChamp: 'DATE', PositionDebut: 11, Longueur: 8, ValeurDefaut: '', ASaisir: false },
  { IDMODELE_IMPORTAPPORT_DETAIL: 102, IDMODELE_IMPORTAPPORT_ENTETE: 100, NomChamp: 'POIDS_NET', PositionDebut: 19, Longueur: 8, ValeurDefaut: '', ASaisir: false },
];
