import { Inject, Injectable, type OnApplicationBootstrap } from '@nestjs/common';
import { amorcerLignes } from '../../../../core/persistence/amorcage';
import { ContactsRepository } from '../../application/ports/contacts.repository';
import { CourtiersRepository } from '../../application/ports/courtiers.repository';
import { ModeleImportapportDetailRepository } from '../../application/ports/modele-importapport-detail.repository';
import { PartsCodemvtRepository } from '../../application/ports/parts-codemvt.repository';
import { PartsLibelleMvtRepository } from '../../application/ports/parts-libelle-mvt.repository';
import { PartsTypesRepository } from '../../application/ports/parts-types.repository';
import { TransporteursRepository } from '../../application/ports/transporteurs.repository';
import {
  CONTACTS_JEU_ESSAI,
  COURTIERS_JEU_ESSAI,
  MODELE_IMPORTAPPORT_DETAIL_JEU_ESSAI,
  PARTS_CODEMVT_JEU_ESSAI,
  PARTS_LIBELLE_MVT_JEU_ESSAI,
  PARTS_TYPES_JEU_ESSAI,
  TRANSPORTEURS_JEU_ESSAI,
} from './jeu-essai';

/**
 * Jeton : le jeu d'essai est-il amorcé au démarrage ? Vrai sans base seulement (API en mémoire) ; avec une base,
 * ce sont les fichiers database/jeu-essai/*.sql qui sont chargés.
 */
export const JEU_ESSAI_EN_MEMOIRE = Symbol('imports-de-donnees.jeu-essai-en-memoire');

/** Dépôts du module amorcés au démarrage. */
@Injectable()
export class DepotsJeuEssai {
  constructor(
    readonly contacts: ContactsRepository,
    readonly partsTypes: PartsTypesRepository,
    readonly partsCodemvt: PartsCodemvtRepository,
    readonly partsLibelleMvt: PartsLibelleMvtRepository,
    readonly courtiers: CourtiersRepository,
    readonly transporteurs: TransporteursRepository,
    readonly modeleDetail: ModeleImportapportDetailRepository,
  ) {}
}

const cle = (valeur: number | undefined): string => String(valeur ?? '');

/** Crée les lignes absentes du jeu d'essai dans chaque dépôt (rien n'est modifié). */
export async function amorcerJeuEssai(depots: DepotsJeuEssai): Promise<void> {
  await amorcerLignes(depots.contacts, CONTACTS_JEU_ESSAI, (l) => cle(l.IDCONTACTS));
  await amorcerLignes(depots.partsTypes, PARTS_TYPES_JEU_ESSAI, (l) => cle(l.IDPARTS_TYPE));
  await amorcerLignes(depots.partsCodemvt, PARTS_CODEMVT_JEU_ESSAI, (l) => cle(l.IDPARTS_CODEMVT));
  await amorcerLignes(depots.partsLibelleMvt, PARTS_LIBELLE_MVT_JEU_ESSAI, (l) => cle(l.IDPARTS_LIBELLE_MVT));
  await amorcerLignes(depots.courtiers, COURTIERS_JEU_ESSAI, (l) => cle(l.IDCOURTIERS));
  await amorcerLignes(depots.transporteurs, TRANSPORTEURS_JEU_ESSAI, (l) => cle(l.IDTRANSPORTEURS));
  await amorcerLignes(depots.modeleDetail, MODELE_IMPORTAPPORT_DETAIL_JEU_ESSAI, (l) => cle(l.IDMODELE_IMPORTAPPORT_DETAIL));
}

/** Amorce au démarrage, si le jeton l'active (rien sinon), le jeu d'essai des tables du module. */
@Injectable()
export class AmorcageJeuEssaiImports implements OnApplicationBootstrap {
  constructor(
    @Inject(JEU_ESSAI_EN_MEMOIRE) private readonly actif: boolean,
    private readonly depots: DepotsJeuEssai,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (this.actif) await amorcerJeuEssai(this.depots);
  }
}
