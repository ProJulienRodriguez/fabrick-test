/*
 * Fiche Apporteur.Ajouter_Selection_P1_3 (onglet Contacts, bouton « Ajouter ») : pour chaque contact
 * choisi (Menu_CONTACTS_Modal), une ligne APPORTEURS_CONTACTS n'est ajoutée que si le contact n'est
 * pas déjà dans la liste des contacts de l'apporteur (TableCherche(IDCONTACTS, sId) < 1). Pas
 * d'identifiant de règle à l'origine.
 */

/**
 * Contacts à associer, dans l'ordre demandé : ceux qui ne sont ni déjà associés à l'apporteur, ni déjà
 * retenus plus haut dans la même demande (l'index unique IDAPPORTEURS + IDCONTACTS de la base refuserait
 * le doublon).
 */
export function contactsAAssocier(dejaAssocies: ReadonlyArray<number | string>, demandes: ReadonlyArray<number | string>): number[] {
  const presents = new Set(dejaAssocies.map((id) => String(id)));
  const retenus: number[] = [];
  for (const id of demandes) {
    if (presents.has(String(id))) continue;
    presents.add(String(id));
    retenus.push(Number(id));
  }
  return retenus;
}
