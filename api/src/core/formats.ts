/*
 * Mise en forme des messages de l'origine, générique (aucune règle propre à un module) :
 * - `construireMessage` : modèle WinDev à paramètres (%1, %2… de Dialogue / ChaîneConstruit) ;
 * - `dateVersChaine`, `heureVersChaine` : date ou heure selon un masque WinDev (DateVersChaîne, HeureVersChaîne).
 * La date reçue vient de l'horloge du cœur (ClockPort) ; la mise en forme suit l'heure locale du serveur,
 * comme `lireDateRecette` (time/clock.ts).
 */

const PARAMETRE = /%(\d+)/g;

/** Remplace %1, %2… par les valeurs dans l'ordre ; un paramètre sans valeur reste tel quel. */
export function construireMessage(modele: string, ...valeurs: ReadonlyArray<string | number>): string {
  return modele.replace(PARAMETRE, (parametre: string, rang: string) => {
    const valeur = valeurs[Number(rang) - 1];
    return valeur === undefined ? parametre : String(valeur);
  });
}

const deux = (n: number): string => String(n).padStart(2, '0');

const JETONS_DATE = /AAAA|AA|JJ|MM/g;
const JETONS_HEURE = /HH|MM|SS/g;

/** Date selon un masque WinDev : AAAA, AA, MM, JJ (ex. « JJ/MM/AAAA » → « 05/03/2026 ») ; autres caractères gardés. */
export function dateVersChaine(date: Date, masque: string): string {
  const valeurs: Record<string, string> = {
    AAAA: String(date.getFullYear()).padStart(4, '0'),
    AA: deux(date.getFullYear() % 100),
    MM: deux(date.getMonth() + 1),
    JJ: deux(date.getDate()),
  };
  return masque.replace(JETONS_DATE, (jeton: string) => valeurs[jeton] ?? jeton);
}

/** Heure selon un masque WinDev : HH, MM, SS (ex. « HH:MM:SS » → « 08:05:09 ») ; autres caractères gardés. */
export function heureVersChaine(date: Date, masque: string): string {
  const valeurs: Record<string, string> = {
    HH: deux(date.getHours()),
    MM: deux(date.getMinutes()),
    SS: deux(date.getSeconds()),
  };
  return masque.replace(JETONS_HEURE, (jeton: string) => valeurs[jeton] ?? jeton);
}
