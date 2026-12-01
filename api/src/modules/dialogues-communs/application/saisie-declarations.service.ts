import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { DeclarationRecolte } from '../domain/declaration-recolte';
import type { Sv8Volume } from '../domain/sv8-volume';
import { lignesDeclarationsSaisie, sommesSv8, type FiltreSaisieEnMasse, type LigneDeclarationSaisie } from '../domain/rules/affichage-dr';
import { campagneRetenue, campagneRetireLaLigne, verifierCampagneSaisie } from '../domain/rules/campagne-saisie';
import { questionSuppressionDeclaration } from '../domain/rules/confirmations';
import { versTexte, type ValeurDecimale } from '../domain/rules/decimal';
import {
  CLEF_PRODUIT_SV8_DEFAUT,
  CLEF_RENDEMENT_PREVISIONNEL,
  CLEF_ZONE_VITICOLE_DEFAUT,
  FAMILLE_DR_SV8,
  valeurEntiereDuParametre,
  verifierParametreLisible,
} from '../domain/rules/parametres-dr-sv8';
import {
  dejaAffecte,
  produitParDefautRenseigne,
  sv8AEcrire,
  tauxARechercher,
  valeursSv8DeLaDeclaration,
  zoneDeLaLigneSv8,
} from '../domain/rules/saisie-sv8';
import { entier, type ValeurEntiere } from '../domain/rules/valeurs';
import { ecrireDansLeDepot } from './ecriture-du-depot';
import { ApporteursRepository } from './ports/apporteurs.repository';
import { DeclarationRecolteRepository } from './ports/declaration-recolte.repository';
import { ReferentielSaisiePort } from './ports/referentiel-saisie.port';
import { Sv8VolumeRepository } from './ports/sv8-volume.repository';

/** Ligne saisie dans la grille des déclarations de ZI_DR_SV8 (Table_Req_Table_DECLARATION_RECOLTE). */
export interface SaisieDeclaration {
  IDDECLARATION_RECOLTE?: ValeurEntiere;
  IDAPPORTEURS: ValeurEntiere;
  CAMPAGNE: ValeurEntiere;
  VOLUME?: ValeurDecimale;
  DEGRE?: ValeurDecimale;
  VOLUME_LIES?: ValeurDecimale;
  SURFACE?: ValeurDecimale;
  ALCOOL_EN_FRANCHISE?: ValeurDecimale;
  RENDEMENT_KG_HL?: ValeurDecimale;
  ALCOOL_APPORTE_AILLEURS?: ValeurDecimale;
  /** Colonne « Volume SV8 » et son indicateur de modification (VOLUME_SV8..Modifié). */
  VOLUME_SV8?: ValeurDecimale;
  VOLUME_SV8_MODIFIE?: boolean;
  /** Colonne « Alcool SV8 » et son indicateur de modification (ALCOOL_SV8..Modifié). */
  ALCOOL_SV8?: ValeurDecimale;
  ALCOOL_SV8_MODIFIE?: boolean;
}

/** Réglages lus à l'ouverture de ZI_DR_SV8 (Déclarations globales). */
export interface ReglagesDrSv8 {
  IDSV8_PRODUIT_Defaut: number;
  IDZONE_VITICOLE_Defaut: number;
  RENDEMENT_PREVISIONNEL: number;
}

/** Réponse de l'enregistrement : la déclaration (null si retirée) et le SV8 de l'apporteur sur la campagne relu (Req_Somme_SV8). */
export interface DeclarationEnregistree {
  declaration: DeclarationRecolte | null;
  VOLUME_SV8: string;
  ALCOOL_SV8: string;
}

const introuvable = (id: string): BusinessError => new BusinessError('not_found', `DECLARATION_RECOLTE ${id} introuvable`);

/**
 * Fenêtre interne ZI_DR_SV8, grille des déclarations de récolte (ouverte par Déclaration de récolte / SV8).
 * Règles d'origine (docs/origine/zi_dr_sv8.md, docs/specs/zi_dr_sv8.md) :
 * - Déclarations globales : Parametre_Lit("Apporteurs[DRSV8]", …) — [COM-R3], [COM-R4], [COM-R5] (domain/rules/parametres-dr-sv8.ts).
 * - AFFICHE_DR : lignes de la grille (domain/rules/affichage-dr.ts).
 * - VALIDE_SAISIE_DR (Événement 20 et « Voir ») : déclaration écrite, puis la ligne SV8 du produit par défaut si le
 *   volume ou l'alcool SV8 a été modifié (domain/rules/saisie-sv8.ts).
 * - CAMPAGNE (entrée / sortie) : domain/rules/campagne-saisie.ts.
 * - Supp_DECLARATION : question puis hsupprime (domain/rules/confirmations.ts).
 * - [COM-R11] ZI_DR_SV8 › Voir : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché.
 *   Chaque écriture de DECLARATION_RECOLTE et de SV8_VOLUME refusée par la base renvoie ce message
 *   (domain/rules/echec-enregistrement.ts, DECISIONS.md l. 1833-1837) ; texte du message 22 à remplacer à réception
 *   de l'export des messages.
 * - CALCUL_RENDEMENT_KG_HL : À reprendre — Gestion_DR.Renvoi_Rendement_Marcs_Kg_Hl lit la requête
 *   REQ_PoidsVolumeApport_Apporteurs, absente des documents ; la valeur saisie de RENDEMENT_KG_HL est enregistrée telle quelle.
 */
@Injectable()
export class SaisieDeclarationsService {
  constructor(
    private readonly declarations: DeclarationRecolteRepository,
    private readonly sv8: Sv8VolumeRepository,
    private readonly apporteurs: ApporteursRepository,
    private readonly referentiel: ReferentielSaisiePort,
    private readonly parametres: ParametresPort,
    private readonly transaction: TransactionPort,
  ) {}

  /** Composant_Parametres.Parametre_Lit(FAMILLE_DR_SV8, clef) : [COM-R3], [COM-R4], [COM-R5] puis la valeur, en entier. */
  private async lireParametre(clef: string): Promise<number> {
    verifierParametreLisible(FAMILLE_DR_SV8, clef, await this.parametres.estDefini(FAMILLE_DR_SV8, clef));
    return valeurEntiereDuParametre(await this.parametres.lire(FAMILLE_DR_SV8, clef));
  }

  async reglages(): Promise<ReglagesDrSv8> {
    return {
      IDSV8_PRODUIT_Defaut: await this.lireParametre(CLEF_PRODUIT_SV8_DEFAUT),
      IDZONE_VITICOLE_Defaut: await this.lireParametre(CLEF_ZONE_VITICOLE_DEFAUT),
      RENDEMENT_PREVISIONNEL: await this.lireParametre(CLEF_RENDEMENT_PREVISIONNEL),
    };
  }

  /** Rendement prévisionnel pour le poids estimé ; absent si le paramètre ne peut pas être lu (l'erreur est rendue par `reglages`). */
  private async rendementSiLisible(): Promise<number | undefined> {
    try {
      return await this.lireParametre(CLEF_RENDEMENT_PREVISIONNEL);
    } catch (erreur) {
      if (erreur instanceof BusinessError) return undefined;
      throw erreur;
    }
  }

  async lister(filtre: FiltreSaisieEnMasse): Promise<LigneDeclarationSaisie[]> {
    const [apporteurs, declarations, sv8] = await Promise.all([this.apporteurs.findAll(), this.declarations.findAll(), this.sv8.findAll()]);
    return lignesDeclarationsSaisie(apporteurs, declarations, sv8, filtre, await this.rendementSiLisible());
  }

  async enregistrer(saisie: SaisieDeclaration): Promise<DeclarationEnregistree> {
    return this.transaction.executer(async () => {
      const declaration = await this.ecrireDeclaration(saisie);
      if (!declaration) return { declaration: null, VOLUME_SV8: versTexte(0n), ALCOOL_SV8: versTexte(0n) };
      const campagne = entier(declaration.CAMPAGNE);
      const idApporteur = entier(declaration.IDAPPORTEURS);
      if (sv8AEcrire(saisie.VOLUME_SV8_MODIFIE === true, saisie.ALCOOL_SV8_MODIFIE === true)) {
        const produitDefaut = await this.lireParametre(CLEF_PRODUIT_SV8_DEFAUT);
        if (produitParDefautRenseigne(produitDefaut)) await this.ecrireSv8(saisie, campagne, idApporteur, produitDefaut);
      }
      const cumul = sommesSv8(await this.sv8.findAll(), { IDAPPORTEURS: idApporteur, CAMPAGNE: campagne })[0];
      return { declaration, VOLUME_SV8: cumul?.HLPRO ?? versTexte(0n), ALCOOL_SV8: cumul?.ALCLIV ?? versTexte(0n) };
    });
  }

  private async ecrireDeclaration(saisie: SaisieDeclaration): Promise<DeclarationRecolte | null> {
    const id = entier(saisie.IDDECLARATION_RECOLTE);
    const existante = id > 0 ? await this.declarations.findOne(String(id)) : undefined;
    if (id > 0 && !existante) throw introuvable(String(id));
    const campagne = campagneRetenue(existante?.CAMPAGNE, saisie.CAMPAGNE, existante !== undefined);
    if (campagneRetireLaLigne(campagne)) {
      if (existante) await ecrireDansLeDepot(() => this.declarations.remove(String(id)));
      return null;
    }
    verifierCampagneSaisie(campagne);
    const valeurs = {
      IDAPPORTEURS: entier(saisie.IDAPPORTEURS),
      CAMPAGNE: campagne,
      VOLUME: saisie.VOLUME,
      DEGRE: saisie.DEGRE,
      VOLUME_LIES: saisie.VOLUME_LIES,
      SURFACE: saisie.SURFACE,
      ALCOOL_EN_FRANCHISE: saisie.ALCOOL_EN_FRANCHISE,
      RENDEMENT_KG_HL: saisie.RENDEMENT_KG_HL,
      ALCOOL_APPORTE_AILLEURS: saisie.ALCOOL_APPORTE_AILLEURS,
    } as unknown as Partial<DeclarationRecolte>;
    if (!existante) return ecrireDansLeDepot(() => this.declarations.create(valeurs));
    const modifiee = await ecrireDansLeDepot(() => this.declarations.update(String(id), valeurs));
    if (!modifiee) throw introuvable(String(id));
    return modifiee;
  }

  /** VALIDE_SAISIE_DR : ligne SV8 (campagne, apporteur, produit par défaut) créée ou modifiée (HEnregistre). */
  private async ecrireSv8(saisie: SaisieDeclaration, campagne: number, idApporteur: number, produitDefaut: number): Promise<void> {
    const lignes = await this.sv8.findAll();
    const deja = dejaAffecte(lignes, campagne, idApporteur, produitDefaut);
    const existante = lignes.find(
      (l) => entier(l.CAMPAGNE) === campagne && entier(l.IDAPPORTEURS) === idApporteur && entier(l.IDSV8_PRODUIT) === produitDefaut,
    );
    const zone = existante ? zoneDeLaLigneSv8(existante, 0, 0) : await this.zoneDeLaNouvelleLigne(idApporteur);
    const recherche = tauxARechercher(saisie.VOLUME_SV8_MODIFIE === true, saisie.ALCOOL_SV8_MODIFIE === true, zone);
    const taux = recherche ? await this.referentiel.taux(zone, produitDefaut) : undefined;
    const valeurs = valeursSv8DeLaDeclaration({ VOLUME_SV8: saisie.VOLUME_SV8, ALCOOL_SV8: saisie.ALCOOL_SV8 }, deja, recherche, taux);
    // Décimaux en chaîne (DEC-33) : la base les convertit ; l'entité générée les type en nombre.
    const ligne = { CAMPAGNE: campagne, IDSV8_PRODUIT: produitDefaut, IDAPPORTEURS: idApporteur, IDZONE_VITICOLE: zone, ...valeurs } as unknown as Partial<Sv8Volume>;
    // [COM-R11] HEnregistre(SV8_VOLUME) (docs/origine/zi_dr_sv8.md l. 746).
    if (existante) await ecrireDansLeDepot(() => this.sv8.update(String(entier(existante.IDSV8_VOLUME)), ligne));
    else await ecrireDansLeDepot(() => this.sv8.create(ligne));
  }

  /** Zone d'une nouvelle ligne : celle de l'apporteur, sinon le paramètre ZONE_VITICOLEDefaut (lu seulement s'il le faut). */
  private async zoneDeLaNouvelleLigne(idApporteur: number): Promise<number> {
    const zoneApporteur = entier((await this.apporteurs.findOne(String(idApporteur)))?.IDZONE_VITICOLE);
    const zoneDefaut = zoneApporteur === 0 ? await this.lireParametre(CLEF_ZONE_VITICOLE_DEFAUT) : 0;
    return zoneDeLaLigneSv8(undefined, zoneApporteur, zoneDefaut);
  }

  async supprimer(id: string, confirme: boolean): Promise<void> {
    const declaration = await this.declarations.findOne(id);
    if (!declaration) throw introuvable(id);
    const apporteur = await this.apporteurs.findOne(String(entier(declaration.IDAPPORTEURS)));
    exigerConfirmation(confirme, questionSuppressionDeclaration(apporteur?.RAISON_SOCIALE, declaration.CAMPAGNE));
    if (!(await ecrireDansLeDepot(() => this.declarations.remove(id)))) throw introuvable(id);
  }
}
