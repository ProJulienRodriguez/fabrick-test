/**
 * Contrôle seul de l'écriture d'un paramètre (famille, clé, valeur) : contrôles d'origine [COM-R127] à [COM-R138]
 * du socle (DEC-13), sans rien écrire ; le premier refus lève une BusinessError. Demandé au lead back
 * (`controlerEcritureParametre` dans socle/public) ; en attendant, adaptateur provisoire en infrastructure.
 */
export abstract class ControleEcritureParametrePort {
  abstract controler(famille: string, clef: string, valeur: string): Promise<void>;
}
