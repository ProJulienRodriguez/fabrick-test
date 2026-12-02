import { BusinessError } from '../../../../core/errors/business-error';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { LectureClasseurPort, LiensApporteursContactsPort, ReferentielsImportPort, VilleClientXPort } from '../../application/ports/imports.ports';

/**
 * Lecture des fichiers Excel (DEC-37). Provisoire : le port commun « lecture de fichiers téléversés » est demandé au
 * lead back (cœur, api/src/core), qui le fournit ; il n'est pas encore dans l'espace. Contrat attendu : contenu du
 * fichier → première feuille, lignes de cellules en texte (en-tête compris). Quand il arrive, un adaptateur de
 * LectureClasseurPort qui l'appelle remplace celui-ci dans imports-de-donnees.module.ts, sans autre changement
 * (service, règles et tests utilisent déjà le port local et sa doublure LectureClasseurEnMemoire).
 * Refus explicite (501, message de la cible) d'ici là.
 */
export class LectureClasseurNonBranchee extends LectureClasseurPort {
  async lireFeuille(): Promise<string[][]> {
    throw new BusinessError('not_implemented', "La lecture des fichiers Excel n'est pas encore disponible.");
  }
}

/** Doublure : rend la feuille donnée, quel que soit le fichier (tests). */
export class LectureClasseurEnMemoire extends LectureClasseurPort {
  constructor(private readonly feuille: string[][]) {
    super();
  }

  async lireFeuille(): Promise<string[][]> {
    return this.feuille.map((ligne) => [...ligne]);
  }
}

/** Premier identifiant d'une requête `SELECT <id> … WHERE <code> = $1 … LIMIT 1`, ou undefined. */
async function premierIdentifiant(requete: string, code: string): Promise<number | undefined> {
  try {
    const resultat = await executant().query<{ id: number | string }>(requete, [code]);
    const ligne = resultat.rows[0];
    return ligne ? Number(ligne.id) : undefined;
  } catch (erreur) {
    throw refusDeLaBase(erreur);
  }
}

/**
 * Lecture sur la base (DEC-04 : lecture sur données reprises). Provisoire : à remplacer par la surface public/ des
 * modules propriétaires (APPORTEURS : dialogues-communs ; CONTACT_FONCTION : referentiel) quand elle existera.
 */
export class ReferentielsImportSurBase extends ReferentielsImportPort {
  idApporteurParCode(code: string): Promise<number | undefined> {
    return premierIdentifiant(
      'SELECT "IDAPPORTEURS" AS id FROM "APPORTEURS" WHERE "CODE_APPORTEUR" = $1 ORDER BY "IDAPPORTEURS" LIMIT 1',
      code,
    );
  }

  idFonctionParCode(code: string): Promise<number | undefined> {
    return premierIdentifiant(
      'SELECT "IDCONTACT_FONCTION" AS id FROM "CONTACT_FONCTION" WHERE "CODE" = $1 ORDER BY "IDCONTACT_FONCTION" LIMIT 1',
      code,
    );
  }
}

/** Doublure : apporteurs et fonctions connus (code → identifiant) ; vide sans base. */
export class ReferentielsImportEnMemoire extends ReferentielsImportPort {
  private readonly apporteurs: Map<string, number>;
  private readonly fonctions: Map<string, number>;

  constructor(apporteurs: ReadonlyArray<[string, number]> = [], fonctions: ReadonlyArray<[string, number]> = []) {
    super();
    this.apporteurs = new Map(apporteurs);
    this.fonctions = new Map(fonctions);
  }

  async idApporteurParCode(code: string): Promise<number | undefined> {
    return this.apporteurs.get(code);
  }

  async idFonctionParCode(code: string): Promise<number | undefined> {
    return this.fonctions.get(code);
  }
}

/**
 * Renvoi_VilleClientX. À reprendre : la procédure lit et complète ZCODESPOSTAUX (module nomenclatures-douanieres,
 * L6), qui n'expose pas de surface public/ ; l'écriture d'un autre module est interdite (DEC-04). Une ville vide est
 * rendue vide comme à l'origine (SI sVilleRecu = "" → renvoyer ""), le reste est refusé (501) jusqu'au branchement.
 */
export class VilleClientXNonBranchee extends VilleClientXPort {
  async villeRetenue(_codePostal: string, ville: string): Promise<string> {
    if (ville === '') return '';
    throw new BusinessError('not_implemented', "L'enregistrement des villes n'est pas encore disponible.");
  }
}

/** Doublure : rend la ville reçue (tests). */
export class VilleClientXEnMemoire extends VilleClientXPort {
  async villeRetenue(_codePostal: string, ville: string): Promise<string> {
    return ville;
  }
}

/**
 * Lien APPORTEURS_CONTACTS. À reprendre : la table appartient au module apporteurs (L5), sans surface public/
 * d'écriture (DEC-04) ; refus explicite (501), l'import entier est annulé par la transaction.
 */
export class LiensApporteursContactsNonBranches extends LiensApporteursContactsPort {
  async lier(): Promise<void> {
    throw new BusinessError('not_implemented', "L'enregistrement des liens apporteur–contact n'est pas encore disponible.");
  }
}

/** Doublure : liens retenus en mémoire (tests). */
export class LiensApporteursContactsEnMemoire extends LiensApporteursContactsPort {
  readonly liens: Array<{ idApporteur: number; idContact: number; dateModification: string }> = [];

  async lier(idApporteur: number, idContact: number, dateModification: string): Promise<void> {
    this.liens.push({ idApporteur, idContact, dateModification });
  }
}
