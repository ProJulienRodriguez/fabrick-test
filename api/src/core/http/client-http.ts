/*
 * Client HTTP sortant du cœur (sans dépendance : fetch de Node) pour les adaptateurs qui appellent un service tiers
 * (par exemple le port Bee-Fact du module factures-d-achat). Générique : aucune règle d'un module, aucun jeton ni
 * compte ; l'adaptateur compose les chemins, ajoute ses en-têtes et applique ses règles à la réponse brute.
 * Équivalent de HTTPRequête / httpRéponse d'origine : un échec de l'appel (réseau, délai) ne lève pas d'exception,
 * il rend `erreurDetectee` (ErreurDétectée), sans détail technique.
 * À revoir par un expert avant mise en production (revue sécurité DEC-23) : TLS par défaut de Node, plafond de taille.
 */

/** Réponse brute : code d'état (0 sans réponse), contenu JSON décodé, texte, ou octets. */
export interface ReponseHttp {
  readonly erreurDetectee?: boolean;
  readonly codeEtat: number;
  readonly contenu?: unknown;
}

export type MethodeHttp = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Requête : chemin relatif à l'adresse de base, paramètres d'adresse, en-têtes, corps envoyé en JSON. */
export interface RequeteHttp {
  readonly methode: MethodeHttp;
  readonly chemin: string;
  readonly parametres?: Readonly<Record<string, string>>;
  readonly entetes?: Readonly<Record<string, string>>;
  readonly corps?: unknown;
}

/** Transport (fetch de Node par défaut), remplacé par une doublure dans les tests. */
export type TransportHttp = (url: string, init: RequestInit) => Promise<Response>;

/** Délai sans réponse au-delà duquel l'appel est abandonné (millisecondes). */
export const DELAI_HTTP = 30_000;

/** Plafond du contenu lu (octets) : au-delà, l'appel est traité comme un échec. */
export const TAILLE_MAX_REPONSE_HTTP = 50 * 1024 * 1024;

const SANS_REPONSE: ReponseHttp = { erreurDetectee: true, codeEtat: 0 };

/**
 * Adresse complète d'un chemin sous l'adresse de base ; refuse (erreur de programmation) un chemin qui sortirait de
 * la base (autre hôte, « .. ») : un segment saisi par l'utilisateur doit être encodé (encodeURIComponent).
 */
export function adresseSous(base: string, chemin: string, parametres: Readonly<Record<string, string>> = {}): string {
  const racine = new URL(base.endsWith('/') ? base : `${base}/`);
  const adresse = new URL(chemin.replace(/^\/+/, ''), racine);
  if (adresse.origin !== racine.origin || !adresse.pathname.startsWith(racine.pathname)) {
    throw new Error('Chemin hors de l’adresse du service.');
  }
  for (const [nom, valeur] of Object.entries(parametres)) adresse.searchParams.append(nom, valeur);
  return adresse.toString();
}

/** Contenu décodé selon son type : JSON (texte brut s'il est illisible), texte, octets ; undefined si vide. */
function decoder(octets: Uint8Array, type: string): unknown {
  if (octets.byteLength === 0) return undefined;
  if (type.includes('json')) {
    const texte = new TextDecoder().decode(octets);
    try {
      return JSON.parse(texte) as unknown;
    } catch {
      return texte;
    }
  }
  if (type.startsWith('text/')) return new TextDecoder().decode(octets);
  return octets;
}

/** Client vers un service tiers, à l'adresse de base `base` (réglage lu par core/config). */
export class ClientHttp {
  private readonly transport: TransportHttp;
  private readonly delai: number;

  constructor(
    private readonly base: string,
    options: { transport?: TransportHttp; delai?: number } = {},
  ) {
    this.transport = options.transport ?? ((url, init) => fetch(url, init));
    this.delai = options.delai ?? DELAI_HTTP;
  }

  /** Envoie la requête et rend la réponse brute ; un échec de l'appel rend `erreurDetectee`. */
  async envoyer(requete: RequeteHttp): Promise<ReponseHttp> {
    const url = adresseSous(this.base, requete.chemin, requete.parametres);
    const entetes: Record<string, string> = { ...requete.entetes };
    const init: RequestInit = { method: requete.methode, headers: entetes, signal: AbortSignal.timeout(this.delai) };
    if (requete.corps !== undefined) {
      entetes['Content-Type'] = 'application/json';
      init.body = JSON.stringify(requete.corps);
    }
    try {
      const reponse = await this.transport(url, init);
      const taille = Number(reponse.headers.get('content-length') ?? '0');
      if (taille > TAILLE_MAX_REPONSE_HTTP) return SANS_REPONSE;
      const octets = new Uint8Array(await reponse.arrayBuffer());
      if (octets.byteLength > TAILLE_MAX_REPONSE_HTTP) return SANS_REPONSE;
      return { codeEtat: reponse.status, contenu: decoder(octets, reponse.headers.get('content-type') ?? '') };
    } catch {
      return SANS_REPONSE;
    }
  }
}
