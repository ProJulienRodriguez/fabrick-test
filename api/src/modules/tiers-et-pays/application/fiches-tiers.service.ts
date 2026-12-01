import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { FicheEnregistree, FicheTiers, SaisieFiche } from '../domain/fiches-tiers';
import { verifierChampsObligatoires } from '../domain/rules/controle-fiche-tiers';
import { valeursInitialesCreation } from '../domain/rules/valeurs-initiales';
import { FichesTiersRepository } from './ports/fiches-tiers.repository';

/**
 * Cas d'usage des fiches de tiers du lot L7 (Fiche client, courtier, fournisseur, transporteur).
 *
 * Règles d'origine :
 * - <Fiche>.Controle_Fiche_Local + WCP2_CWDFiche_Sur_Modele.Controle_Champ_Obligatoire : code et raison sociale
 *   obligatoires, « Saisie de la fiche incorrecte. Les champs * sont obligatoires. » — traduite
 *   (domain/rules/controle-fiche-tiers.ts), appliquée avant toute création ou modification.
 * - Fiche client / Fiche transporteur.RADAffiche_Local : PAYS="FRA" en création — traduite
 *   (domain/rules/valeurs-initiales.ts), rendue par valeursInitiales.
 * - À reprendre : SC_CP_Ville / COMBO_ZCODESPOSTAUX (sortie du champ) : une ville absente de ZCODESPOSTAUX est
 *   refusée (combo rouverte, sans message) sauf si `bAutoriseVilleSansCP` est vrai et le code postal vide ; alors
 *   « La ville '%1' n'est pas référencée dans la table des villes existantes. Confirmez-vous votre saisie et son
 *   ajout dans la table des villes  ? » puis ajout dans ZCODESPOSTAUX. `bAutoriseVilleSansCP` n'est défini dans
 *   aucun document fourni (ni procédure, ni paramètre) : sa valeur serait inventée. L'ajout de la ville écrirait de
 *   plus ZCODESPOSTAUX, propriété de `nomenclatures-douanieres`, sans surface publique.
 * - Table_<TIERS>.Ouvre_Fiche : BDD.Controle_Avant_Modifications(sNomFic, "", 1) n'a aucun cas pour CLIENTS,
 *   COURTIERS, FOURNISSEURS, TRANSPORTEURS ni PAYS et renvoie toujours vrai (docs/origine/procedures.md l. 59-144) :
 *   rien à traduire. « Aucune ligne sélectionnée dans la liste en cours » et la confirmation « Vous avez demandé à
 *   passer en modification sur %1 fiche(s)… » (≥ 1000 lignes) portent sur la sélection de l'écran de liste
 *   (page générée, non reconstruite) : aucune règle côté API.
 * - Fiche PAYS : aucun contrôle local ; la liste et la fiche des pays restent sur le CRUD `/api/pays` du socle.
 */
@Injectable()
export class FichesTiersService {
  constructor(private readonly repository: FichesTiersRepository) {}

  /** Lignes de la table de la fiche (liste). */
  list(fiche: FicheTiers): Promise<FicheEnregistree[]> {
    return this.repository.findAll(fiche);
  }

  /** Valeurs proposées à l'ouverture de la fiche en création (RADAffiche_Local). */
  valeursInitiales(fiche: FicheTiers): Readonly<Record<string, string>> {
    return valeursInitialesCreation(fiche);
  }

  /** Contrôle de la fiche (Controle_Fiche_Local), sans enregistrer. */
  controler(fiche: FicheTiers, saisie: SaisieFiche): void {
    verifierChampsObligatoires(fiche, saisie);
  }

  /** OK (F5) / Nouveau (Ins.) en création : contrôle, puis enregistrement. */
  async creer(fiche: FicheTiers, saisie: SaisieFiche): Promise<FicheEnregistree> {
    this.controler(fiche, saisie);
    const ligne = await this.repository.create(fiche, saisie);
    return ligne;
  }

  /** OK (F5) en modification : contrôle de la fiche complète, puis enregistrement. */
  async modifier(fiche: FicheTiers, id: string, saisie: SaisieFiche): Promise<FicheEnregistree> {
    this.controler(fiche, saisie);
    const ligne = await this.repository.update(fiche, id, saisie);
    if (!ligne) throw new BusinessError('not_found', `${fiche.toUpperCase()} ${id} introuvable`);
    return ligne;
  }
}
