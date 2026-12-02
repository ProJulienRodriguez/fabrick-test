/*
 * Ports des traitements d'import (Fen_Import_*). Implémentés dans infrastructure/imports, injectés dans les services.
 */

/**
 * Lecture d'un fichier Excel téléversé (DEC-37 : fichier lu côté serveur, derrière un port de lecture de fichiers ;
 * équivalent de xlsOuvre / xlsDonnée) : la première feuille, ligne par ligne, cellules en texte (en-tête compris).
 */
export abstract class LectureClasseurPort {
  abstract lireFeuille(contenu: Buffer): Promise<string[][]>;
}

/**
 * Référentiels lus par l'import des contacts (DEC-04 : lecture sur données reprises) : APPORTEURS par
 * CODE_APPORTEUR (HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, …)) et CONTACT_FONCTION par CODE.
 */
export abstract class ReferentielsImportPort {
  /** IDAPPORTEURS du premier apporteur de ce code ; undefined s'il n'existe pas. */
  abstract idApporteurParCode(code: string): Promise<number | undefined>;
  /** IDCONTACT_FONCTION de la fonction de ce code ; undefined si elle n'existe pas. */
  abstract idFonctionParCode(code: string): Promise<number | undefined>;
}

/** Renvoi_VilleClientX(sCP, sVilleRecu) (procedures-3.md) : ville retenue, ZCODESPOSTAUX complété si besoin. */
export abstract class VilleClientXPort {
  abstract villeRetenue(codePostal: string, ville: string): Promise<string>;
}

/** Création du lien APPORTEURS_CONTACTS (HAjoute(APPORTEURS_CONTACTS) d'Enregistre_CONTACT). */
export abstract class LiensApporteursContactsPort {
  abstract lier(idApporteur: number, idContact: number, dateModification: string): Promise<void>;
}
