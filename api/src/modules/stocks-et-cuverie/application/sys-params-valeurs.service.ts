import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParamsValeurs } from '../domain/sys-params-valeurs';
import { controlerLigneParametre } from './controle-ecriture-parametre';
import { ControleEcritureParametrePort } from './ports/controle-ecriture-parametre.port';
import { DefinitionsParametresPort } from './ports/definitions-parametres.port';
import { SysParamsValeursRepository } from './ports/sys-params-valeurs.repository';

/**
 * Cas d'usage de la ressource SYS_PARAMS_VALEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine. Le générateur avait recopié ici, pour la création et la modification, les règles de tous les
 * écrans qui écrivent un paramètre (environ 5 600 lignes) ; aucune ne vient d'un écran du lot L16. Elles sont
 * ramenées ci-dessous à leur identifiant et à l'endroit où elles sont codées.
 *
 * 1. Écriture d'un paramètre (Composant_Parametres, relevées sur Ecran Principal › Quitter, › Journal… et sur
 *    Wgt_Bouton, Validation du dépôt de la DRM, SMTP, Paramètres, préfactures, Importation des apports). Une ligne de
 *    SYS_PARAMS_VALEURS est la valeur d'un paramètre : `create` et `update` appliquent ces contrôles avant d'écrire,
 *    en appelant ceux du socle (socle/public/ecriture-parametre.ts, DEC-13), sans les recopier :
 *    - [COM-R127] si taille(sFamille) = 0 OU taille(sFamille) > 50 → « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » : traduite (socle), testée ici.
 *    - [COM-R128] si Taille(sClef) = 0 OU Taille(sClef) > 50 → « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » : traduite (socle), testée ici.
 *    - [COM-R129] si Taille(sValeur) > 255 → « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » : traduite (socle), testée ici.
 *    - [COM-R130] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » : traduite (socle), testée ici.
 *    - [COM-R131] si … Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → « Le paramètre [Titre] doit être un booléen (0,1) » : traduite (socle), testée ici.
 *    - [COM-R132] si … Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → « Le paramètre [Titre] doit être numérique » : traduite (socle), testée ici.
 *    - [COM-R133] si … Type_De_Valeur = "N" ET NombreDecimale > Nombre_Decimale → « Le paramètre [Titre] a comme nombre de décimale(s) : [Nombre_Decimale] ».
 *      À reprendre (socle) : calcul de NombreDecimale non décrit, la règle n'est pas appliquée par le socle.
 *    - [COM-R134] si … Type_De_Valeur = "N" ET Borne_Min <> "" ET val(sValeur) < val(Borne_Min) → « Le paramètre [Titre] a comme borne minimum : [Borne_Min] » : traduite (socle), testée ici.
 *    - [COM-R135] si … Type_De_Valeur = "N" ET Borne_Max <> "" ET val(sValeur) > val(Borne_Max) → « Le paramètre [Titre] a comme borne maximum : [Borne_Max] » : traduite (socle), testée ici.
 *    - [COM-R136] si … Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → « Le paramètre [Titre] doit être une date » : traduite (socle), testée ici.
 *    - [COM-R137] si … Type_De_Valeur = "D" ET Borne_Min <> "" ET val(sValeur) < val(Borne_Min) → « … borne minimum : [DateVersChaîne(Borne_Min)] ».
 *      À reprendre (socle) : conversion val() d'une date et format de DateVersChaîne non décrits.
 *    - [COM-R138] si … Type_De_Valeur = "D" ET Borne_Max <> "" ET val(sValeur) > val(Borne_Max) → « … borne maximum : [DateVersChaîne(Borne_Max)] ».
 *      À reprendre (socle) : même raison que [COM-R137].
 * 2. Lecture d'un paramètre (Parametre_Lit) : [COM-R3], [COM-R4], [COM-R5], [COM-R7]. Portées par le cœur
 *    (core/socle/parametre-lit.ts, ParametresPort.lire) et le socle (socle/domain/rules/parametre-famille-clef.ts) ;
 *    la lecture d'une ligne par son identifiant (`list`, `get`) n'est pas un Parametre_Lit.
 * 3. Règles des écrans appelants, sans condition sur une ligne de SYS_PARAMS_VALEURS ; codées par leur lot :
 *    - [SOC-R1], [SOC-R2], [COM-R188] (Ecran Principal › Quitter, Sortir) : lot L0 Socle.
 *    - [COM-R8] (MDIFenetre_En_Cours) : fenêtres MDI, hors périmètre (DEC-30).
 *    - [COM-R6] (Demande_Autorisation) : socle/domain/rules/autorisation-niveau.ts.
 *    - [COM-R41], [COM-R111], [COM-R181], [COM-R190] à [COM-R214] (éditions, sélection d'impression, passage en
 *      factures, e-mailing) : lots des écrans d'édition — L0 (écran principal), L8 (facturation-et-reglements,
 *      préfactures), L3 (États France Agrimer), L9 (courriers-et-liens, e-mailing).
 *    - [COM-R215] à [COM-R222], [COM-R240] à [COM-R245] (Export DC-2, Export annexe) : lot L0 (écran principal) ;
 *      [COM-R222] hors périmètre (licence, DECISIONS.md « Périmètre du lot L0 »).
 *    - [COM-R237], [COM-R238] (Arrêté des parts sociales) : parts-sociales (domain/rules/arrete-des-parts.ts).
 *    - [DR-R1] à [DR-R8] (Validation du dépôt de la DRM) : declarations-reglementaires (domain/rules/depot-drm.ts).
 *    - [COM-R279] à [COM-R291] (Paramètres › OK) : lot L4 Paramétrage.
 *    - [FR-R6], [COM-R294] à [COM-R305] (Fiche préfacture › Edition) : facturation-et-reglements (L8).
 *    - [IMP-R43] à [IMP-R51], [COM-R114] à [COM-R126] (Importation des apports) : lot des imports (imports-de-donnees).
 */
@Injectable()
export class SysParamsValeursService {
  constructor(
    private readonly repository: SysParamsValeursRepository,
    private readonly definitions: DefinitionsParametresPort,
    private readonly controle: ControleEcritureParametrePort,
  ) {}

  list(): Promise<SysParamsValeurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParamsValeurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMS_VALEURS ${id} introuvable`);
    return row;
  }

  async create(input: Partial<SysParamsValeurs>): Promise<SysParamsValeurs> {
    // [COM-R127] à [COM-R138] : contrôles d'écriture du socle, avant toute écriture (voir l'en-tête).
    await this.controlerEcriture(input);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParamsValeurs>): Promise<SysParamsValeurs> {
    const courante = await this.repository.findOne(id);
    if (!courante) throw new BusinessError('not_found', `SYS_PARAMS_VALEURS ${id} introuvable`);
    // [COM-R127] à [COM-R138] : contrôlés sur la ligne telle qu'elle sera enregistrée.
    await this.controlerEcriture({ ...courante, ...input });
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMS_VALEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Aucune règle d'origine ne porte sur la suppression d'une valeur de paramètre.
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_PARAMS_VALEURS ${id} introuvable`);
  }

  /** Contrôles d'écriture du socle sur la ligne (controle-ecriture-parametre.ts). */
  private controlerEcriture(ligne: Partial<SysParamsValeurs>): Promise<void> {
    return controlerLigneParametre(this.definitions, this.controle, ligne);
  }
}
