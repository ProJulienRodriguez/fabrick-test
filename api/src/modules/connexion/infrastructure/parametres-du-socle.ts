import { ParametresDeSessionPort } from '../application/ports/parametres-de-session.port';

/**
 * Lecture attendue du port « paramètres » du cœur (ParametresPort, DEC-13), avec l'identifiant de la
 * session : signature `lire(famille, clef, login?)` demandée au lead back (consigne de l'équipe : écrire
 * contre le port demandé). Le ParametresPort actuel, `lire(famille, clef)`, s'y conforme déjà : il ignore
 * l'identifiant tant que le cœur ne l'a pas ajouté, puis le reçoit sans autre changement ici.
 */
export interface LectureParametreParUtilisateur {
  lire(famille: string, clef: string, login?: string): Promise<string | undefined>;
}

/**
 * Adaptateur sur le port « paramètres » du socle (DEC-13). Tant que ParametresPort.lire n'est pas
 * branché, il répond 501 (MESSAGE_PARAMETRES_NON_BRANCHES, core/socle/ports-du-socle.ts).
 * À reprendre : la règle de choix de la valeur selon l'utilisateur (ligne de l'utilisateur ou « TOUS »,
 * campagne, société, Valeur_Par_Defaut) est dans Composant_Parametres, dont les sources sont absentes
 * (DEC-11) ; elle appartient au socle, qui reçoit l'identifiant de la session.
 */
export class ParametresDuSocle extends ParametresDeSessionPort {
  constructor(private readonly parametres: LectureParametreParUtilisateur) {
    super();
  }

  async lire(famille: string, clef: string, login: string | undefined): Promise<string | undefined> {
    return this.parametres.lire(famille, clef, login);
  }
}
