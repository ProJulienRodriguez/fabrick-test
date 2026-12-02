import { Injectable } from '@nestjs/common';
import type { BannetteLocale } from '../domain/compte-facturation';
import { lireBannettesBeeFact, planSynchronisation } from '../domain/rules/bannettes';
import { verifierCompteExistant } from '../domain/rules/compte';
import { controlerReponseBeeFact } from '../domain/rules/reponse-bee-fact';
import { BannetteLocaleRepository } from './ports/bannette-locale.repository';
import { BeeFactPort } from './ports/bee-fact.port';

/** Toast de BEEFACT_chargerBannette après une réponse acceptée de Bee-Fact. */
export const MESSAGE_SYNCHRONISATION_TERMINEE = 'Synchronisation de bannettes terminée !';

/** Résultat de « Synchronisation » : bannettes après écriture et message d'origine affiché. */
export interface ResultatSynchronisation {
  readonly bannettes: BannetteLocale[];
  readonly message: string;
}

const parNom = (a: BannetteLocale, b: BannetteLocale): number => {
  const na = a.Nom ?? '';
  const nb = b.Nom ?? '';
  if (na === nb) return 0;
  return na < nb ? -1 : 1;
};

/**
 * Onglet « Liste des bannettes » de la Liste de comptes (Liste de comptes) : DF_BANNETTE.
 *
 * Règles d'origine (docs/origine/fenbeefact_compte_tab.md, docs/origine/procedures.md) :
 * - affiche_bannette : SELECT * FROM DF_BANNETTE ORDER BY Nom.
 * - Type_DOc (sortie du champ) : HModifie(req_bannette), type choisi enregistré.
 * - Synchronisation (synchronieseBannette, BEEFACT_chargerBannette) : réponse de Bee-Fact contrôlée
 *   (reponse-bee-fact.ts : 401, 405, 429), puis renommage ou ajout de chaque bannette (bannettes.ts), toast
 *   « Synchronisation de bannettes terminée ! ».
 * À reprendre : Get_Info_UserCourant (appelée avant la synchronisation, absente de procedures.md) et ses messages
 *   « Veuillez associer votre profil à un compte de cette société … » / « Aucun compte n'a été créé pour cette société. »
 *   (conditions bUser_existe, bMultiSociete, bChangementSociete : variables dont l'initialisation est absente).
 * À reprendre : DF_BANNETTE_SOCIETE en multi-société (bMultiSociete, NomLogiciel inconnus), pour le filtre de la liste et
 *   l'ajout du lien à la synchronisation.
 * À reprendre : valeurs de la combo Type_DOc (contenu de la combo absent) : le type est un entier transmis tel quel ;
 *   seul le type 2 (« à traiter », Charge_Liste_Bannette) a un effet connu.
 */
@Injectable()
export class BannettesLocalesService {
  constructor(
    private readonly bannettes: BannetteLocaleRepository,
    private readonly beeFact: BeeFactPort,
  ) {}

  /** affiche_bannette. */
  async list(): Promise<BannetteLocale[]> {
    return [...(await this.bannettes.findAll())].sort(parNom);
  }

  /** Type_DOc, sortie du champ : HModifie(req_bannette). Bannette disparue : message de RADBLOQUE. */
  async modifierType(id: string, type: number): Promise<BannetteLocale> {
    verifierCompteExistant(await this.bannettes.findOne(id));
    return verifierCompteExistant(await this.bannettes.update(id, { Type: type }));
  }

  /** Synchronisation : rien n'est écrit si Bee-Fact ne renvoie aucune bannette. */
  async synchroniser(): Promise<ResultatSynchronisation> {
    const reponse = await this.beeFact.listeBannettes();
    controlerReponseBeeFact(reponse);
    const distantes = lireBannettesBeeFact(reponse.contenu);
    const plan = planSynchronisation(distantes, await this.bannettes.findAll());
    for (const renommee of plan.aRenommer) await this.bannettes.update(renommee.id, { Nom: renommee.nom });
    for (const nouvelle of plan.aCreer) await this.bannettes.create({ Nom: nouvelle.nom, UUID: nouvelle.uuid, Type: 0 });
    return { bannettes: await this.list(), message: MESSAGE_SYNCHRONISATION_TERMINEE };
  }
}
