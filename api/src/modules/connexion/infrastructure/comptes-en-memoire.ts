import { Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { env } from '../../../core/config/env';
import { amorcerComptesRecette, RegistreComptesPort } from '../../../core/securite/amorcage-comptes-recette';
import { EmpreinteMotDePassePort } from '../../../core/securite/empreinte-mot-de-passe';
import { ComptesPort, type Compte } from '../application/ports/comptes.port';

/*
 * Comptes en mémoire du processus. À reprendre : adaptateur sur la table des comptes dès qu'elle
 * sera dans database/schema.sql (DEC-18 ; demande au lead back, DECISIONS.md « Au lead back : les
 * tables de comptes et de groupes ») ; les comptes sont perdus au redémarrage, puis ré-amorcés.
 */
export class ComptesEnMemoire extends ComptesPort implements RegistreComptesPort {
  private readonly comptes = new Map<string, Compte>();

  constructor(initiaux: readonly Compte[] = []) {
    super();
    for (const compte of initiaux) this.comptes.set(compte.login, { ...compte });
  }

  async trouver(login: string): Promise<Compte | undefined> {
    const compte = this.comptes.get(login);
    return compte && { ...compte };
  }

  async changerEmpreinte(login: string, empreinte: string): Promise<boolean> {
    const compte = this.comptes.get(login);
    if (!compte) return false;
    this.comptes.set(login, { ...compte, empreinte, motDePasseASaisir: false });
    return true;
  }

  async existe(login: string): Promise<boolean> {
    return this.comptes.has(login);
  }

  /** Compte de recette : ni première identification, ni superviseur. */
  async creer(login: string, empreinte: string): Promise<void> {
    this.comptes.set(login, { login, empreinte, motDePasseASaisir: false, superviseur: false });
  }
}

/** Amorce au démarrage les comptes de recette réglés dans core/config/env.ts (rien sans réglage). */
@Injectable()
export class AmorcageComptesRecette implements OnApplicationBootstrap {
  constructor(
    private readonly registre: RegistreComptesPort,
    private readonly empreintes: EmpreinteMotDePassePort,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    await amorcerComptesRecette(env.comptesRecette, this.empreintes, this.registre);
  }
}
