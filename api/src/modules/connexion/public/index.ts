import { Injectable } from '@nestjs/common';
import { ParametreDeSessionService, type ParametreLu } from '../application/parametre-de-session.service';

export type { ParametreLu } from '../application/parametre-de-session.service';

/**
 * Surface publique du lot Connexion pour les autres modules (demande du lot L0) : utilisateur de la
 * session et lecture d'un paramètre selon la session. Un module appelant définit son port local
 * (application/ports) et un adaptateur (infrastructure) qui appelle cette passerelle ; il l'obtient en
 * important ConnexionModule, qui l'exporte.
 */
@Injectable()
export class ConnexionGateway {
  constructor(private readonly parametres: ParametreDeSessionService) {}

  /** Identifiant de la session du jeton, ou undefined. */
  loginDeLaSession(jeton: string | undefined): Promise<string | undefined> {
    return this.parametres.loginDeLaSession(jeton);
  }

  /** Valeur du paramètre (famille, clé) pour l'utilisateur de la session. */
  lireParametre(jeton: string | undefined, famille: string, clef: string): Promise<ParametreLu> {
    return this.parametres.lire(jeton, famille, clef);
  }
}
