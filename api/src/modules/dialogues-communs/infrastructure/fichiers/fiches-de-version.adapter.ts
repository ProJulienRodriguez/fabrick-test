import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { FichesDeVersionPort } from '../../application/ports/fiches-de-version.port';
import { estNomDeFicheDeVersion } from '../../domain/rules/fiches-de-version';

/** Erreur du système de fichiers « absent » (dossier ou fichier) : la fonction reste vide, sans erreur 500. */
function estAbsent(cause: unknown): boolean {
  const code = (cause as { code?: unknown } | null)?.code;
  return code === 'ENOENT' || code === 'ENOTDIR' || code === 'EISDIR';
}

/**
 * Dossier publié par l'API (FICHES_VERSION_DOSSIER, à ajouter par le lead back dans core/config/env.ts) :
 * équivalent de ComplèteRep(fRepExe()). Sans réglage, la liste est vide.
 */
export class FichesDeVersionSurDossier extends FichesDeVersionPort {
  constructor(private readonly dossier: string | undefined) {
    super();
  }

  /** fListeFichier(sChemin, frNonRécursif) : fichiers du dossier seulement, sans sous-dossiers. */
  async lister(): Promise<string[]> {
    if (!this.dossier) return [];
    try {
      const entrees = await readdir(this.dossier, { withFileTypes: true });
      return entrees.filter((entree) => entree.isFile() && estNomDeFicheDeVersion(entree.name)).map((entree) => entree.name);
    } catch (cause) {
      if (estAbsent(cause)) return [];
      throw cause;
    }
  }

  /** Nom court seulement : un séparateur ou « .. » ne sort jamais du dossier réglé. */
  async lire(nom: string): Promise<Uint8Array | undefined> {
    if (!this.dossier || !estNomDeFicheDeVersion(nom)) return undefined;
    try {
      return await readFile(join(this.dossier, nom));
    } catch (cause) {
      if (estAbsent(cause)) return undefined;
      throw cause;
    }
  }
}

/** Doublure en mémoire (tests, et API tant que le réglage du dossier n'existe pas) : vide par défaut. */
export class FichesDeVersionEnMemoire extends FichesDeVersionPort {
  private readonly fiches: Map<string, Uint8Array>;

  constructor(fiches: ReadonlyMap<string, Uint8Array> = new Map()) {
    super();
    this.fiches = new Map(fiches);
  }

  lister(): Promise<string[]> {
    return Promise.resolve([...this.fiches.keys()]);
  }

  lire(nom: string): Promise<Uint8Array | undefined> {
    return Promise.resolve(this.fiches.get(nom));
  }
}
