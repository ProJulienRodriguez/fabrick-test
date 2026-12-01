import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { ApporteursContactsRepository } from '../../application/ports/apporteurs-contacts.repository';
import { Cccavet4Repository } from '../../application/ports/cccavet4.repository';
import { ContactsReferentielPort } from '../../application/ports/contacts-referentiel.port';
import { SousEntrepositairesRepository } from '../../application/ports/sous-entrepositaires.repository';
import { APPORTEURS_CONTACTS_JEU_ESSAI, CCCAVET4_JEU_ESSAI, CONTACTS_JEU_ESSAI, SOUS_ENTREPOSITAIRES_JEU_ESSAI } from './jeu-essai';

/**
 * Jeton : le jeu d'essai du lot est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire), faux avec une
 * base : c'est alors database/jeu-essai/apporteurs.sql qui est chargé (modèle du lot dialogues-communs).
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('apporteurs.jeu-essai-en-memoire');

/**
 * Amorce au démarrage, si le réglage l'active (rien sinon), le jeu d'essai du lot : les RIB/IBAN, les
 * sous-entrepositaires et les liens apporteur–contact dans les dépôts du lot (lignes absentes seulement), les contacts par le port du référentiel
 * (L18).
 */
@Injectable()
export class AmorcageJeuEssaiApporteurs implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly contacts: ContactsReferentielPort,
    private readonly sousEntrepositaires: SousEntrepositairesRepository,
    private readonly liensContacts: ApporteursContactsRepository,
    private readonly ribs: Cccavet4Repository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.actif) return;
    await amorcerLignes(this.ribs, CCCAVET4_JEU_ESSAI, (ligne) => String(ligne.IDCCCAVET4 ?? ''));
    await amorcerLignes(this.sousEntrepositaires, SOUS_ENTREPOSITAIRES_JEU_ESSAI, (ligne) => String(ligne.IDSOUS_ENTREPOSITAIRES ?? ''));
    await amorcerLignes(this.liensContacts, APPORTEURS_CONTACTS_JEU_ESSAI, (ligne) => String(ligne.IDAPPORTEURS_CONTACTS ?? ''));
    await this.contacts.amorcer(CONTACTS_JEU_ESSAI);
  }
}
