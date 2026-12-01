/*
 * Modèle de la liste des contacts (page `#/liste-des-contacts`) : lignes de la requête d'origine Req_Table_CONTACTS
 * (CONTACTS et CODE / LIBELLE de CONTACT_FONCTION) reconstituées depuis les ressources, colonnes « Code apporteur » et
 * « Raison Sociale » de l'affichage d'une ligne (Table — Événement 21, docs/origine/table_contacts.md), tri et recherche
 * de la barre d'outils. Fonctions pures, sans accès aux données.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import type { ApporteursContacts } from '../../../entities/apporteurs-contacts';
import type { ContactFonction } from '../../../entities/contact-fonction';
import type { Contacts } from '../../../entities/contacts';

/** Une ligne de la liste : le contact, sa fonction et le premier apporteur auquel il est lié. */
export interface LigneContact {
  id: number;
  contact: Contacts;
  codeFonction: string;
  fonction: string;
  codeApporteur: string;
  raisonSociale: string;
}

export function texteContact(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/**
 * Req_Table_CONTACTS, puis l'affichage de chaque ligne (Table — Événement 21) :
 * `HLitRecherchePremier(APPORTEURS_CONTACTS, IDCONTACTS, IDCONTACTS)` puis
 * `HLitRecherchePremier(APPORTEURS, IDAPPORTEURS, APPORTEURS_CONTACTS.IDAPPORTEURS)` →
 * CODE_APPORTEUR et RS de cet apporteur ; sans liaison, les deux colonnes restent vides.
 * « Premier » : la liaison d'identifiant le plus petit (déduction : ordre de la clé IDCONTACTS, puis identifiant).
 */
export function construireLignesContacts(
  contacts: readonly Contacts[],
  fonctions: readonly ContactFonction[],
  liaisons: readonly ApporteursContacts[],
  apporteurs: readonly Apporteurs[],
): LigneContact[] {
  const parFonction = new Map<number, ContactFonction>();
  for (const f of fonctions) if (f.IDCONTACT_FONCTION !== undefined) parFonction.set(f.IDCONTACT_FONCTION, f);
  const parApporteur = new Map<number, Apporteurs>();
  for (const a of apporteurs) if (a.IDAPPORTEURS !== undefined) parApporteur.set(a.IDAPPORTEURS, a);
  const premiereLiaison = new Map<number, ApporteursContacts>();
  for (const l of liaisons) {
    if (l.IDCONTACTS === undefined) continue;
    const deja = premiereLiaison.get(l.IDCONTACTS);
    if (deja === undefined || (l.IDAPPORTEURS_CONTACTS ?? 0) < (deja.IDAPPORTEURS_CONTACTS ?? 0)) premiereLiaison.set(l.IDCONTACTS, l);
  }
  return contacts
    .filter((c) => c.IDCONTACTS !== undefined)
    .map((c) => {
      const id = Number(c.IDCONTACTS);
      const fonction = c.IDCONTACT_FONCTION === undefined ? undefined : parFonction.get(c.IDCONTACT_FONCTION);
      const liaison = premiereLiaison.get(id);
      const apporteur = liaison?.IDAPPORTEURS === undefined ? undefined : parApporteur.get(liaison.IDAPPORTEURS);
      return {
        id,
        contact: c,
        codeFonction: texteContact(fonction?.CODE),
        fonction: texteContact(fonction?.LIBELLE),
        codeApporteur: texteContact(apporteur?.CODE_APPORTEUR),
        raisonSociale: texteContact(apporteur?.RAISON_SOCIALE),
      };
    });
}

/** Tri de la liste : nom, puis prénom, puis identifiant (déduction : index NOMPRENOM de CONTACTS). */
export function parNomPrenom(a: LigneContact, b: LigneContact): number {
  return (
    texteContact(a.contact.NOM).localeCompare(texteContact(b.contact.NOM), 'fr') ||
    texteContact(a.contact.PRENOM).localeCompare(texteContact(b.contact.PRENOM), 'fr') ||
    a.id - b.id
  );
}

/** Recherche de la barre d'outils : nom, prénom, fonction, code apporteur ou raison sociale, sans casse. */
export function correspondARechercheContact(ligne: LigneContact, recherche: string): boolean {
  const cherche = recherche.trim().toLocaleLowerCase('fr');
  if (cherche === '') return true;
  return [ligne.contact.NOM, ligne.contact.PRENOM, ligne.fonction, ligne.codeApporteur, ligne.raisonSociale].some((valeur) =>
    texteContact(valeur).toLocaleLowerCase('fr').includes(cherche),
  );
}

/** Initiales de l'avatar : première lettre du prénom et du nom. */
export function initialesContact(ligne: LigneContact): string {
  return [ligne.contact.PRENOM, ligne.contact.NOM]
    .map((mot) => texteContact(mot).trim().charAt(0).toLocaleUpperCase('fr'))
    .join('');
}

/** Compteur et somme (`Colonne1`) : « n contact(s) ». */
export function libelleNombreContacts(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} ${nombre > 1 ? 'contacts' : 'contact'}`;
}

/** Colonne interrupteur transformée en texte, comme le volet « Sélections » d'origine (Garder : « OUI » / « NON »). */
export function texteInterrupteur(valeur: boolean | undefined): string {
  return valeur ? 'OUI' : 'NON';
}
