import { Injectable } from '@nestjs/common';
import { executerApresConfirmation } from '../../../core/confirmation';
import { verifierVersion, versionDeLigne } from '../../../core/concurrence';
import { BusinessError } from '../../../core/errors/business-error';
import { CoffrePort, nomDeSecret } from '../../../core/securite/coffre';
import type { CompteFacturation, FicheCompteFacturation } from '../domain/compte-facturation';
import {
  controlerCompte,
  MESSAGE_COMPTE_BLOQUE,
  messageCompteIndisponible,
  QUESTION_SUPPRESSION,
  resultatValiditeCompte,
  secretPourBeeFact,
  verifierCompteExistant,
  type ValiditeCompte,
} from '../domain/rules/compte';
import { BeeFactPort } from './ports/bee-fact.port';
import { CompteFacturationRepository } from './ports/compte-facturation.repository';

/** Saisie de la fiche Compte (OK) : `Secret` absent ou vide en modification = secret déjà rangé, inchangé. */
export interface SaisieCompteFacturation {
  readonly Nom?: string;
  readonly Identifiant?: string;
  readonly Secret?: string;
  readonly IP_publique?: string;
}

/** Nom du secret d'un compte au coffre (DF_COMPTE.Secret, chiffré par ICS_CRYPTE_AES_256 à l'origine). */
export const nomSecretCompte = (id: string | number): string => nomDeSecret('DF_COMPTE', `${id}/Secret`);

const parNom = (a: CompteFacturation, b: CompteFacturation): number => {
  const na = a.Nom ?? '';
  const nb = b.Nom ?? '';
  if (na === nb) return 0;
  return na < nb ? -1 : 1;
};

const nonVide = (valeur: string | undefined): valeur is string => valeur !== undefined && valeur.trim() !== '';

/**
 * Liste de comptes (Liste de comptes, `#/liste-de-comptes`) et Compte (fiche) (Compte (fiche), `#/compte-fiche`).
 *
 * Règles d'origine (docs/specs/fenbeefact_compte_tab.md, docs/specs/fenbeefact_compte_fic.md, docs/origine), traduites
 * dans domain/rules/compte.ts :
 * - RAD_CONTROLE l. 8, 11, 14, 17 : IP publique, secret, nom, identifiant obligatoires, dans cet ordre.
 * - RAD_AFFICHE (Modif, Consultation) : compte introuvable → « Le compte du  … n'est pas disponible. / Non enregistré. » ;
 *   HErreurBlocage → « Fichier DF_COMPTE bloqué par un autre poste. Le libérer », repris par le contrôle de version (DEC-26).
 * - SUPPRIME : RADBLOQUE l. 19 (« L'enregistrement vient d'être supprimé par un autre poste. »), puis
 *   Zouinon(non, « Voulez-vous supprimer l'enregistrement ? ») ; refus d'intégrité de la base → 400 (core/persistence/refus-base).
 * - Contrôle de validité de compte (GBEEFACT_IN_Validite_Compte l. 41) : « Compte bien actif ! » / « Compte non
 *   valide. », alerte « 401 / Connexion à Bee-Fact refusée ».
 * - RAD_ECRAN_VERS_FICHIER / RAD_FICHIER_VERS_ECRAN : identifiant, secret et IP chiffrés par ICS_CRYPTE_AES_256. Le
 *   secret va au coffre (DEC-42, jamais renvoyé par l'API) ; À reprendre : chiffrement de l'identifiant et de l'IP
 *   (algorithme et clé d'ICS_CRYPTE_AES_256 absents des documents, DEC-11).
 * - MODIFIER / SUPPRIME (RADBLOQUE l. 15, « L'enregistrement est en cours de modification sur un autre poste. ») et
 *   Zdebloquenumenr (« Problèmes grave lors d'un déblocage… ») : blocage HFSQL du poste, remplacé par le contrôle de
 *   version (DEC-26) ; aucun verrou gardé, ces messages ne peuvent plus survenir.
 * - RAD_AFFICHE AUTRE CAS (« Mode d'appel de fenêtre incorrect: … ») : mode de la fenêtre, porté par la route de
 *   l'interface ; aucune requête de l'API ne reçoit de mode.
 * À reprendre : bMultiSociete et NomLogiciel (variables globales dont l'initialisation est absente) : filtre des comptes
 *   par DF_COMPTE_SOCIETE (Déclarations globales), écriture et suppression de DF_COMPTE_SOCIETE (RAD_VALIDE, SUPPRIME).
 * À reprendre : utilisateurs associés (Table_Uilisateur : ZchargeCMB_GPW absente de procedures.md ; enregistre_Users et
 *   affiche_Users écrivent et lisent DF_USER selon NomLogiciel) et message « L'utilisateur … est déjà affecté à un autre
 *   compte du … » : dépendent de ces données inconnues.
 * À reprendre : IP publique = GET_IpPublique() en création (procédure absente : IP publique du poste).
 * À reprendre : HErreurDoublon → « Erreur de doublon sur clé unique » : clés uniques de DF_COMPTE inconnues (analyse
 *   de Composant_DematFacture absente).
 */
@Injectable()
export class ComptesFacturationService {
  constructor(
    private readonly comptes: CompteFacturationRepository,
    private readonly coffre: CoffrePort,
    private readonly beeFact: BeeFactPort,
  ) {}

  /** req_Compte_Societe : SELECT * FROM DF_COMPTE ORDER BY Nom. */
  async list(): Promise<CompteFacturation[]> {
    return [...(await this.comptes.findAll())].sort(parNom);
  }

  private async lire(id: string): Promise<CompteFacturation> {
    const compte = await this.comptes.findOne(id);
    if (compte === undefined) throw new BusinessError('not_found', messageCompteIndisponible());
    return compte;
  }

  /** RAD_AFFICHE (Modif, Consultation) : la ligne, sa version et l'indication qu'un secret est rangé. */
  async get(id: string): Promise<FicheCompteFacturation> {
    const compte = await this.lire(id);
    const secret = await this.coffre.lire(nomSecretCompte(id));
    return { ...compte, version: versionDeLigne(compte as Record<string, unknown>), secretRenseigne: nonVide(secret) };
  }

  /** RAD_VALIDE (Création) : RAD_CONTROLE, puis HAjoute(DF_COMPTE) et le secret au coffre. */
  async creer(saisie: SaisieCompteFacturation): Promise<CompteFacturation> {
    controlerCompte(saisie);
    const cree = await this.comptes.create({ Nom: saisie.Nom, Identifiant: saisie.Identifiant, IP_publique: saisie.IP_publique });
    const id = String(cree.IDDF_COMPTE);
    try {
      await this.coffre.ranger(nomSecretCompte(id), saisie.Secret ?? '');
    } catch (erreur) {
      await this.comptes.remove(id);
      throw erreur;
    }
    return cree;
  }

  /** RAD_VALIDE (Modif) : version (DEC-26), RAD_CONTROLE sur le secret retenu, puis HModifie et le secret s'il est saisi. */
  async modifier(id: string, saisie: SaisieCompteFacturation, version?: string): Promise<CompteFacturation> {
    const actuel = await this.lire(id);
    verifierVersion(version, versionDeLigne(actuel as Record<string, unknown>), MESSAGE_COMPTE_BLOQUE);
    const secretSaisi = nonVide(saisie.Secret);
    const secret = secretSaisi ? saisie.Secret : await this.coffre.lire(nomSecretCompte(id));
    controlerCompte({ ...saisie, Secret: secret });
    if (secretSaisi) await this.coffre.ranger(nomSecretCompte(id), saisie.Secret ?? '');
    const modifie = await this.comptes.update(id, { Nom: saisie.Nom, Identifiant: saisie.Identifiant, IP_publique: saisie.IP_publique });
    if (modifie === undefined) throw new BusinessError('not_found', messageCompteIndisponible());
    return modifie;
  }

  /** SUPPRIME : RADBLOQUE (compte disparu), puis confirmation, puis HSupprime(DF_COMPTE). */
  async supprimer(id: string, confirme: boolean): Promise<void> {
    verifierCompteExistant(await this.comptes.findOne(id));
    await executerApresConfirmation(confirme, QUESTION_SUPPRESSION, async () => {
      if (!(await this.comptes.remove(id))) verifierCompteExistant(undefined);
    });
  }

  /**
   * Contrôle de validité de compte : GBEEFACT_IN_Validite_Compte(Identifiant, Secret). Secret non transmis
   * par la fiche d'un compte enregistré : celui rangé au coffre (la fiche d'origine l'affiche déchiffré).
   */
  async validite(identifiant: string, secret?: string, id?: string): Promise<ValiditeCompte> {
    const retenu = nonVide(secret) || id === undefined ? (secret ?? '') : ((await this.coffre.lire(nomSecretCompte(id))) ?? '');
    return resultatValiditeCompte(await this.beeFact.validiteCompte(identifiant, secretPourBeeFact(retenu)));
  }
}
