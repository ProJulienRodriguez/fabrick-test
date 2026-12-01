/**
 * Fiches de version logiciel (Fiches de version logiciel, ChargeFICFVL / OuvreFVL) : documents publiés par l'API,
 * équivalent du dossier de l'exécutable du poste d'origine (fRepExe). Lecture seule.
 * À revoir par l'exploitation : emplacement du dossier, ou stockage externe derrière ce même port (ADR-06).
 */
export abstract class FichesDeVersionPort {
  /** fListeFichier(..., frNonRécursif) : noms courts des fichiers du dossier, sans sous-dossiers. */
  abstract lister(): Promise<string[]>;
  /** Contenu d'un fichier du dossier par son nom court ; absent si le fichier n'existe pas. */
  abstract lire(nom: string): Promise<Uint8Array | undefined>;
}
