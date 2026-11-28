/** Classes d'un élément : celles du kit, puis celles de l'écran ; rien (pas d'attribut vide) sans classe. */
export function classes(...parties: Array<string | false | null | undefined>): string | undefined {
  const texte = parties.filter(Boolean).join(' ');
  return texte || undefined;
}
