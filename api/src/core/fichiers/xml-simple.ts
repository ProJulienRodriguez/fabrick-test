/*
 * Analyse XML minimale, sans dépendance, pour les parties d'un classeur .xlsx : éléments, attributs, texte (CDATA
 * compris) et entités prédéfinies ou numériques. Les préfixes d'espace de noms sont retirés des noms (« x:c » → « c »)
 * et les déclarations xmlns ignorées. Une DTD est refusée (aucune entité externe ni expansion). Une anomalie lève
 * `XmlIllisible`.
 */

export class XmlIllisible extends Error {
  constructor(raison: string) {
    super(raison);
    this.name = 'XmlIllisible';
  }
}

export interface ElementXml {
  nom: string;
  attributs: Map<string, string>;
  enfants: ElementXml[];
  /** Texte direct de l'élément (hors enfants), entités décodées. */
  texte: string;
}

const ENTITES: Readonly<Record<string, string>> = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };

/** Décode les entités prédéfinies et numériques ; une entité inconnue est laissée telle quelle. */
export function decoderEntites(texte: string): string {
  if (!texte.includes('&')) return texte;
  return texte.replace(/&(#x[0-9a-fA-F]{1,6}|#[0-9]{1,7}|[a-z]{2,4});/g, (entite: string, corps: string) => {
    if (corps.startsWith('#x')) return String.fromCodePoint(Number.parseInt(corps.slice(2), 16));
    if (corps.startsWith('#')) return String.fromCodePoint(Number.parseInt(corps.slice(1), 10));
    return ENTITES[corps] ?? entite;
  });
}

function nomLocal(nom: string): string {
  const deuxPoints = nom.indexOf(':');
  return deuxPoints === -1 ? nom : nom.slice(deuxPoints + 1);
}

function exiger(position: number, raison: string): number {
  if (position === -1) throw new XmlIllisible(raison);
  return position;
}

function estBlanc(caractere: string): boolean {
  return caractere === ' ' || caractere === '\n' || caractere === '\r' || caractere === '\t';
}

/** Fin d'une balise ouvrante (« > » hors valeur d'attribut entre guillemets). */
function finDeBalise(xml: string, debut: number): number {
  let guillemet = '';
  for (let position = debut; position < xml.length; position += 1) {
    const caractere = xml[position];
    if (guillemet !== '') {
      if (caractere === guillemet) guillemet = '';
    } else if (caractere === '"' || caractere === "'") {
      guillemet = caractere;
    } else if (caractere === '>') {
      return position;
    }
  }
  throw new XmlIllisible('balise non fermée');
}

/** Attributs d'une balise (« nom="valeur" » séparés par des blancs). */
function lireAttributs(source: string): Map<string, string> {
  const attributs = new Map<string, string>();
  let position = 0;
  while (position < source.length) {
    if (estBlanc(source[position])) {
      position += 1;
      continue;
    }
    const egal = exiger(source.indexOf('=', position), 'attribut sans valeur');
    const nom = source.slice(position, egal).trim();
    let ouverture = egal + 1;
    while (ouverture < source.length && estBlanc(source[ouverture])) ouverture += 1;
    const guillemet = source[ouverture];
    if (guillemet !== '"' && guillemet !== "'") throw new XmlIllisible('valeur d’attribut sans guillemets');
    const fermeture = exiger(source.indexOf(guillemet, ouverture + 1), 'valeur d’attribut non fermée');
    if (nom !== 'xmlns' && !nom.startsWith('xmlns:')) attributs.set(nomLocal(nom), decoderEntites(source.slice(ouverture + 1, fermeture)));
    position = fermeture + 1;
  }
  return attributs;
}

function nouvelElement(nom: string, attributs = new Map<string, string>()): ElementXml {
  return { nom, attributs, enfants: [], texte: '' };
}

/** Balise ouvrante (ou vide) commençant à `debut` : élément créé et position après la balise. */
function lireBaliseOuvrante(xml: string, debut: number): { element: ElementXml; vide: boolean; suite: number } {
  const fin = finDeBalise(xml, debut);
  const vide = xml[fin - 1] === '/';
  const interieur = xml.slice(debut + 1, vide ? fin - 1 : fin);
  let finDuNom = 0;
  while (finDuNom < interieur.length && !estBlanc(interieur[finDuNom])) finDuNom += 1;
  const nom = interieur.slice(0, finDuNom);
  if (nom === '') throw new XmlIllisible('balise sans nom');
  return { element: nouvelElement(nomLocal(nom), lireAttributs(interieur.slice(finDuNom))), vide, suite: fin + 1 };
}

/** Traite la balise commençant à `balise` (« < ») ; rend la position qui la suit. */
function traiterBalise(xml: string, balise: number, pile: ElementXml[]): number {
  const courant = pile[pile.length - 1];
  if (xml.startsWith('<?', balise)) return exiger(xml.indexOf('?>', balise), 'instruction non fermée') + 2;
  if (xml.startsWith('<!--', balise)) return exiger(xml.indexOf('-->', balise), 'commentaire non fermé') + 3;
  if (xml.startsWith('<![CDATA[', balise)) {
    const fin = exiger(xml.indexOf(']]>', balise), 'section CDATA non fermée');
    courant.texte += xml.slice(balise + 9, fin);
    return fin + 3;
  }
  if (xml.startsWith('<!', balise)) throw new XmlIllisible('déclaration de type refusée');
  if (xml.startsWith('</', balise)) {
    if (pile.length === 1) throw new XmlIllisible('fermeture sans ouverture');
    pile.pop();
    return exiger(xml.indexOf('>', balise), 'fermeture non terminée') + 1;
  }
  const { element, vide, suite } = lireBaliseOuvrante(xml, balise);
  courant.enfants.push(element);
  if (!vide) pile.push(element);
  return suite;
}

/** Analyse un document ; rend son élément racine. */
export function analyserXml(xml: string): ElementXml {
  const document = nouvelElement('#document');
  const pile: ElementXml[] = [document];
  let position = 0;
  while (position < xml.length) {
    const balise = xml.indexOf('<', position);
    const finDuTexte = balise === -1 ? xml.length : balise;
    if (finDuTexte > position) pile[pile.length - 1].texte += decoderEntites(xml.slice(position, finDuTexte));
    if (balise === -1) break;
    position = traiterBalise(xml, balise, pile);
  }
  const racine = document.enfants[0];
  if (pile.length !== 1 || racine === undefined) throw new XmlIllisible('document incomplet');
  return racine;
}

/** Enfants directs de ce nom (local). */
export function enfants(element: ElementXml, nom: string): ElementXml[] {
  return element.enfants.filter((enfant) => enfant.nom === nom);
}

/** Premier enfant direct de ce nom (local). */
export function enfant(element: ElementXml | undefined, nom: string): ElementXml | undefined {
  return element?.enfants.find((e) => e.nom === nom);
}
