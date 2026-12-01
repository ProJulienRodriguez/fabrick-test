import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { estNomDeFicheDeVersion, fichesDeVersionTriees } from '../domain/rules/fiches-de-version';
import { FichesDeVersionPort } from './ports/fiches-de-version.port';

/** Une fiche de la liste LISTE_FVL : nom court affiché, lien vers le document (gLien). */
export interface FicheDeVersion {
  nom: string;
  lien: string;
}

/** Chemin public d'une fiche, servi par GET /api/fiches_de_version/:nom. */
function lienDeFiche(nom: string): string {
  return `/api/fiches_de_version/${encodeURIComponent(nom)}`;
}

/**
 * Message de l'API, faute de message d'origine (LanceAppliAssociée n'affiche rien) : phrase courte,
 * signalée au rapport. Le même message couvre un nom refusé, pour ne rien dire du dossier.
 */
const FICHE_INTROUVABLE = 'Fiche de version introuvable.';

/** Fiches de version logiciel : liste des fiches (ChargeFICFVL) et ouverture d'une fiche (OuvreFVL). */
@Injectable()
export class FichesDeVersionService {
  constructor(private readonly fichiers: FichesDeVersionPort) {}

  /** ChargeFICFVL : fichiers FVL*.pdf du dossier, relus à chaque ouverture, triés en ordre décroissant. */
  async lister(): Promise<FicheDeVersion[]> {
    const noms = fichesDeVersionTriees(await this.fichiers.lister());
    return noms.map((nom) => ({ nom, lien: lienDeFiche(nom) }));
  }

  /** OuvreFVL(sFic) : contenu de la fiche demandée, par son nom court seulement. */
  async lire(nom: string): Promise<Uint8Array> {
    if (!estNomDeFicheDeVersion(nom)) throw new BusinessError('not_found', FICHE_INTROUVABLE);
    const contenu = await this.fichiers.lire(nom);
    if (contenu === undefined) throw new BusinessError('not_found', FICHE_INTROUVABLE);
    return contenu;
  }
}
