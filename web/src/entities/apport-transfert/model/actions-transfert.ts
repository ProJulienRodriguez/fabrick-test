import type { ApportTransfert } from './apport-transfert';

/*
 * Opérations métier du module « Transferts et livraisons » (CONTRAT-LOT.md, DEC-26) : contrôle des feux
 * de la fiche transfert, produits disponibles et enregistrement par cas d'usage. Les règles restent au
 * serveur ; ces types décrivent les échanges.
 */

/** Un feu de la fiche transfert : 2 rouge (bloque l'enregistrement), 1 orange (affiché, ne bloque pas). */
export interface FeuTransfert {
  cle: string;
  niveau: number;
  message: string;
  /** Feu rouge que « Déverrouiller les erreurs bloquantes » lève (clé `Quantite`). */
  deblocable: boolean;
}

/** Champs de la fiche envoyés au contrôle et à l'enregistrement (colonnes de APPORT_TRANSFERT). */
export type TransfertSaisi = Partial<ApportTransfert> & Record<string, unknown>;

/** Une ligne des produits disponibles au site d'origine (`REQ_ProduitsPoidsVolumeDispo`). */
export interface ProduitDisponible {
  IDPRODUITS?: number;
  CODE_PRODUIT?: string;
  LIBELLE?: string;
  TypeMLV?: string;
  POIDSNET?: number;
  VOLUME?: number;
}

/** Réponse des produits disponibles : `connu` faux tant que la requête n'est pas traduite au serveur. */
export interface ProduitsDisponibles {
  connu: boolean;
  elements: ProduitDisponible[];
}

/** Paramètres de la lecture des produits disponibles ; un paramètre absent n'est pas envoyé. */
export interface FiltreProduitsDisponibles {
  idApportType?: number;
  idSiteOrigine?: number;
  /** En modification seulement : le transfert en cours n'est pas compté dans le déjà transféré. */
  idTransfert?: number;
  idProduit?: number;
}

/** Drapeaux renvoyés avec la même demande d'enregistrement après une réponse 409. */
export interface DrapeauxEnregistrement {
  /** Feux rouges débloquables levés (« Déverrouiller les erreurs bloquantes »). */
  deverrouille?: boolean;
  /** « Oui » à la question de la liaison à l'apurement SV8. */
  confirme?: boolean;
}

/** Issue d'un enregistrement : fait, ou une réponse 409 à traiter avant de renvoyer la demande. */
export type ResultatEnregistrement =
  | { statut: 'enregistre'; transfert: ApportTransfert }
  /** 409 sur un feu rouge débloquable : message du feu ; renvoyer avec `deverrouille` une fois levé. */
  | { statut: 'deverrouillage_requis'; message: string }
  /** 409 `confirmation_requise` (liaison SV8) : question d'origine ; renvoyer avec `confirme` sur Oui. */
  | { statut: 'confirmation_requise'; question: string };
