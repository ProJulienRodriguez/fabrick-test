/*
 * Lecture d'un paramètre (famille, clé) pour l'utilisateur de la session (demande du lot L0, décision
 * « Le socle exposera-t-il une lecture de paramètre résolue côté serveur selon la session »).
 * La valeur elle-même appartient au port « paramètres » du socle (DEC-13) : ce port ne fait que lui
 * transmettre l'identifiant de la session.
 */
export abstract class ParametresDeSessionPort {
  /** Valeur du paramètre pour `login` (undefined : aucune session), ou undefined si aucune valeur. */
  abstract lire(famille: string, clef: string, login: string | undefined): Promise<string | undefined>;
}
