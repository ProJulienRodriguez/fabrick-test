/*
 * Circuit documentaire (Agate) : tables GED_CIRCUIT, GED_OBJET, GED_DOC, GED_AUTORISATION_UTILISATEUR, lues et
 * écrites par Tab circuit doc et Circuit du document (docs/origine/fi_tab_circuit_doc.md, circuit_fic.md). Colonnes
 * relevées dans le code d'origine ; la structure est demandée au lead back (schema.sql).
 * Les dates sont des chaînes AAAA-MM-JJ (type DATE de la base, lu en texte par le cœur).
 */

/** Étape du circuit d'un document (GED_CIRCUIT). */
export interface GedCircuit {
  IDGED_CIRCUIT?: number;
  IDObject_ICS?: number | null;
  NOLIG?: number;
  IDTA_SERVICE_ORIGINE?: number | null;
  SERVICE_ORIGINE?: string;
  IDTA_RESPONSABLE_ORIGINE?: number | null;
  RESPONSABLE_ORIGINE?: string;
  DATE_DEMANDE?: string | null;
  DELAI?: number;
  IDTA_SERVICE_DESTINATION?: number | null;
  SERVICE_DESTINATION?: string;
  IDTA_RESPONSABLE_DESTINATION?: number | null;
  RESPONSABLE_DESTINATION?: string;
  DATE_RECEPTION?: string | null;
  COMMENTAIRE?: string;
  /** 0 Non validé, 1 Validé, 2 Refusé, 3 Archivé (RADFichierVersEcran). */
  STATUTS?: number;
  IDDoc?: number | null;
}

/** Objet suivi par la gestion documentaire : un enregistrement d'une table de l'application (GED_OBJET). */
export interface GedObjet {
  IDObject_ICS?: number;
  /** Nom de la table de l'enregistrement suivi (GED_OBJET.fichier). */
  fichier?: string;
  /** GED_OBJET.Libellé_objet. */
  Libelle_objet?: string;
  numero_enr?: number;
  Application?: string;
  /** GED_OBJET.Société. */
  Societe?: string;
  Archive?: boolean;
}

/** Document attaché (GED_DOC). */
export interface GedDoc {
  IDDoc?: number;
  IDObject_ICS?: number | null;
  nom_doc?: string;
  Extension_doc?: string;
  Doc_binaire?: Uint8Array | null;
  Suivi?: boolean;
}

/** Autorisation d'un responsable sur un type de document (GED_AUTORISATION_UTILISATEUR). */
export interface GedAutorisationUtilisateur {
  IDGED_AUTORISATION_UTILISATEUR?: number;
  TYPE_DOCUMENT?: number;
  TYPE_AUTORISATION?: number;
  IDTA_RESPONSABLE?: number;
  RESPONSABLE?: string;
  ACCORD_OBLIGATOIRE?: number | boolean;
}

/** Type de document associé à une table (Fonctions_Internes.tTabTypesDocs : nId, sTable, sLibelle). */
export interface TypeDocumentGed {
  id: number;
  table: string;
  libelle: string;
}

/** Responsable (Fonctions_Internes.tTabUtilisateurs : nId, sCode, sLibelle, nVal1 = service). */
export interface ResponsableGed {
  id: number;
  code: string;
  libelle: string;
  idService: number;
}

/** Service (Fonctions_Internes.tTabServices : nID, sCode). */
export interface ServiceGed {
  id: number;
  code: string;
  libelle: string;
}

/** Référentiel du circuit : contenu des tableaux globaux de Fonctions_Internes. */
export interface ReferentielGed {
  typesDocuments: readonly TypeDocumentGed[];
  responsables: readonly ResponsableGed[];
  services: readonly ServiceGed[];
}
