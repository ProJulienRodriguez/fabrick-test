import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';

/*
 * Empreinte des mots de passe (DEC-18 ; décision « Question EQ-BACK ») : port commun à la
 * connexion, aux utilisateurs et droits et aux empreintes de niveaux du coffre.
 * Écart à DEC-18 : scrypt provisoire, adaptateur Argon2id à brancher quand la dépendance sera validée.
 */
export abstract class EmpreinteMotDePassePort {
  /** Empreinte salée au format PHC, préfixée du nom de l'algorithme ($scrypt$…). */
  abstract calculer(motDePasse: string): Promise<string>;
  /** Le mot de passe correspond-il à l'empreinte ? Algorithme choisi d'après le préfixe ; empreinte illisible : non. */
  abstract correspond(motDePasse: string, empreinte: string): Promise<boolean>;
  /** L'empreinte suit-elle un autre algorithme ou d'autres paramètres que ceux en vigueur (à recalculer à la connexion) ? */
  abstract aRecalculer(empreinte: string): boolean;
}

const PREFIXE_SCRYPT = 'scrypt';
/** Mémoire admise : N=2^17, r=8 demandent 128 Mio, au-delà de la limite par défaut de Node (32 Mio). */
const MEMOIRE_MAX = 256 * 1024 * 1024;
const LONGUEUR_SEL = 16;
const LONGUEUR_CLE = 32;

/** Paramètres scrypt : coût ln (N = 2^ln), taille de bloc r, parallélisme p. */
export interface ParametresScrypt {
  ln: number;
  r: number;
  p: number;
}

/** Paramètres de production (RFC 7914, recommandation OWASP) : N=2^17, r=8, p=1. */
export const SCRYPT_PRODUCTION: ParametresScrypt = { ln: 17, r: 8, p: 1 };

function deriver(motDePasse: string, sel: Buffer, parametres: ParametresScrypt): Promise<Buffer> {
  const options: ScryptOptions = { N: 2 ** parametres.ln, r: parametres.r, p: parametres.p, maxmem: MEMOIRE_MAX };
  return new Promise((resolve, reject) => {
    scrypt(motDePasse, sel, LONGUEUR_CLE, options, (erreur, cle) => (erreur ? reject(erreur) : resolve(cle)));
  });
}

const base64 = (octets: Buffer): string => octets.toString('base64').replace(/=+$/, '');

function texteDesParametres({ ln, r, p }: ParametresScrypt): string {
  return `ln=${ln},r=${r},p=${p}`;
}

/** $scrypt$ln=17,r=8,p=1$<sel>$<clé> → éléments, ou undefined si l'empreinte n'est pas une empreinte scrypt lisible. */
function lireScrypt(empreinte: string): { parametres: ParametresScrypt; sel: Buffer; cle: Buffer } | undefined {
  const [vide, algorithme, texte, sel, cle, ...reste] = empreinte.split('$');
  if (vide !== '' || algorithme !== PREFIXE_SCRYPT || !texte || !sel || !cle || reste.length > 0) return undefined;
  const valeurs = Object.fromEntries(texte.split(',').map((paire) => paire.split('=')));
  const parametres = { ln: Number(valeurs.ln), r: Number(valeurs.r), p: Number(valeurs.p) };
  if (![parametres.ln, parametres.r, parametres.p].every((n) => Number.isInteger(n) && n > 0)) return undefined;
  return { parametres, sel: Buffer.from(sel, 'base64'), cle: Buffer.from(cle, 'base64') };
}

/** Adaptateur scrypt de node:crypto : sel aléatoire de 16 octets, comparaison en temps constant. */
export class EmpreinteScrypt extends EmpreinteMotDePassePort {
  constructor(private readonly parametres: ParametresScrypt = SCRYPT_PRODUCTION) {
    super();
  }

  async calculer(motDePasse: string): Promise<string> {
    const sel = randomBytes(LONGUEUR_SEL);
    const cle = await deriver(motDePasse, sel, this.parametres);
    return `$${PREFIXE_SCRYPT}$${texteDesParametres(this.parametres)}$${base64(sel)}$${base64(cle)}`;
  }

  async correspond(motDePasse: string, empreinte: string): Promise<boolean> {
    const lue = lireScrypt(empreinte);
    if (!lue || lue.cle.length !== LONGUEUR_CLE) return false;
    try {
      return timingSafeEqual(await deriver(motDePasse, lue.sel, lue.parametres), lue.cle);
    } catch {
      return false;
    }
  }

  aRecalculer(empreinte: string): boolean {
    const lue = lireScrypt(empreinte);
    return !lue || texteDesParametres(lue.parametres) !== texteDesParametres(this.parametres);
  }
}

/** Doublure des tests : empreinte lisible, sans calcul coûteux ; jamais branchée en production. */
export class EmpreinteMotDePasseDoublure extends EmpreinteMotDePassePort {
  async calculer(motDePasse: string): Promise<string> {
    return `$doublure$${motDePasse}`;
  }

  async correspond(motDePasse: string, empreinte: string): Promise<boolean> {
    return empreinte === `$doublure$${motDePasse}`;
  }

  aRecalculer(empreinte: string): boolean {
    return !empreinte.startsWith('$doublure$');
  }
}
