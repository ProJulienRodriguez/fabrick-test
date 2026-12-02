import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { VerrouPort } from '../../../core/persistence/verrou';
import { AutorisationPort } from '../../../core/securite/autorisation';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { PartsHistoriqueMvt } from '../domain/parts-historique-mvt';
import {
  exigerMotDePasse,
  NIVEAU_DEVALIDATION,
  verifierEnregistrementLibre,
  verifierNiveauAccorde,
} from '../domain/rules/devalidation';
import {
  contrepartieAttendue,
  mouvementDeContrepartie,
  numeroContrepartie,
  numeroPrincipal,
  prefixeNumerique,
  prochainPrefixe,
} from '../domain/rules/numero-et-contrepartie';
import {
  appliquerEtatDesChamps,
  dateDernierArreteRetenue,
  estContrepartie,
  estPrincipal,
  etatDesChamps,
  soldeAControler,
  verifierChampsObligatoires,
  verifierDateApresDernierArrete,
  verifierMouvementModifiable,
  verifierSoldeSuffisant,
  type CodeMouvement,
  type EtatChamps,
} from '../domain/rules/saisie-mouvement';
import {
  QUESTION_SUPPRESSION,
  QUESTION_SUPPRESSION_LISTE,
  verifierSelectionNonVide,
  verifierSelectionSupprimable,
} from '../domain/rules/suppression-mouvement';
import { CLEF_DATE_DERNIER_ARRETE, FAMILLE_PARTS, lireParametre } from './lecture-parametre';
import { ContextePartsPort } from './ports/contexte-parts.port';
import { PartsHistoriqueMvtRepository } from './ports/parts-historique-mvt.repository';

const introuvable = (id: string): BusinessError => new BusinessError('not_found', `PARTS_HISTORIQUE_MVT ${id} introuvable`);

/**
 * Cas d'usage de la ressource PARTS_HISTORIQUE_MVT (Liste de l'historique des parts sociales, Fiche mouvement part sociale). Une règle
 * de gestion s'écrit dans domain/rules/ (fonction pure, testée) et s'appelle ici ; elle lève une BusinessError,
 * traduite en statut HTTP par le filtre du socle.
 *
 * Règles d'origine sans identifiant, traduites (docs/origine/fiche_parts_historique_mvt.md) :
 * - Maj_champ (l. 767-810) : débit, crédit et contrepartie saisissables selon le code mouvement, remis à zéro sinon.
 * - Controle_Fiche_Local l. 22-39 : champs obligatoires ; l. 57 : date antérieure au dernier arrêté (création) ;
 *   l. 71 et l. 78 : solde de parts insuffisant.
 * - RADAffiche (l. 290-306) : mouvement de contrepartie ou validé non modifiable.
 * Trigger.Trigger_PARTS_HISTORIQUE_MVT et Gestion_Parts_Sociales.Genere_Mouvement_Contre_Partie (cités par
 * procedures-2.md l. 889, code absent) : mise en œuvre standard décidée par le référent (domain/rules/numero-et-contrepartie.ts),
 * NUM_ORDRE et contrepartie générés en transaction, sous verrou. À relire par l'atelier métier, le PO et le lead back.
 * À reprendre : Generation_Libelle_Auto (l. 945-951) et le choix d'un libellé type (Bouton1) sont des aides de saisie
 * de l'écran (libellé proposé), sans contrôle : ils reviennent à l'interface.
 */
@Injectable()
export class PartsHistoriqueMvtService {
  constructor(
    private readonly repository: PartsHistoriqueMvtRepository,
    private readonly contexte: ContextePartsPort,
    private readonly parametres: ParametresPort,
    private readonly autorisation: AutorisationPort,
    private readonly verrou: VerrouPort,
    private readonly transaction: TransactionPort,
  ) {}

  list(): Promise<PartsHistoriqueMvt[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PartsHistoriqueMvt> {
    const row = await this.repository.findOne(id);
    if (!row) throw introuvable(id);
    return row;
  }

  /**
   * Écriture générique d'openapi.json (POST /api/parts_historique_mvt), sans règle : comme les autres modules (DEC-26,
   * écritures par cas d'usage), les règles de la fiche sont portées par creer() (POST …/creer). La protection du CRUD
   * générique est à décider par le lead back (DECISIONS.md, question L7 sur les champs obligatoires).
   */
  create(input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    return this.repository.create(input);
  }

  /** Écriture générique (PUT /api/parts_historique_mvt/:id), sans règle : voir modifier(). */
  async update(id: string, input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    const row = await this.repository.update(id, input);
    if (!row) throw introuvable(id);
    return row;
  }

  /** Suppression générique (DELETE /api/parts_historique_mvt/:id), sans règle : voir supprimer(). */
  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw introuvable(id);
  }

  /** Fiche en création (OK F5, Nouveau) : Maj_champ puis Controle_Fiche_Local, mode « creation ». */
  async creer(input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    const code = await this.codeDe(input);
    const etat = etatDesChamps(code);
    // Identifiant attribué par la base ; NUM_ORDRE généré par le serveur (la valeur envoyée est ignorée).
    const saisie: Partial<PartsHistoriqueMvt> = { ...input };
    delete saisie.IDPARTS_HISTORIQUE;
    delete saisie.NUM_ORDRE;
    const mouvement = appliquerEtatDesChamps(saisie, etat);
    verifierChampsObligatoires(mouvement, etat);
    // Controle_Fiche_Local l. 880-900 : seulement en création.
    verifierDateApresDernierArrete(mouvement.DATE_MVT, await this.dateDernierArrete());
    await this.verifierSolde(mouvement, etat);
    return this.sousVerrouNumerotation(() =>
      this.transaction.executer(async () => {
        const prefixe = prochainPrefixe((await this.repository.findAll()).map((m) => m.NUM_ORDRE));
        const principal = await this.repository.create({ ...mouvement, NUM_ORDRE: numeroPrincipal(prefixe) });
        if (contrepartieAttendue(code, principal)) await this.repository.create(mouvementDeContrepartie(principal, prefixe));
        return principal;
      }),
    );
  }

  /** Fiche en modification (OK F5) : RADAffiche, Maj_champ puis Controle_Fiche_Local (POST …/:id/modifier). */
  async modifier(id: string, input: Partial<PartsHistoriqueMvt>): Promise<PartsHistoriqueMvt> {
    // Règles d'origine relevées sur les écrans (rattachées à la modification par le générateur) :
    // Arrêté des parts sociales (Écran principal) : traduites dans ArreteDesPartsService (arrete-des-parts.service.ts),
    // opération POST /api/parts_historique_mvt/arreter — [COM-R237], [COM-R238], [COM-R3], [COM-R4], [COM-R5], [COM-R7].
    // - [COM-R220] Ecran Principal › bouton « Utilitaires parts » › Arrêté des parts sociales : si nID_Module < 0 OU nID_Module > 5 → le message « N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module » est affiché
    //   À reprendre : garde de programmation du menu de l'écran principal (WCP2_Ecran:Affiche_Menu_Par_Module, code absent) ; aucune donnée saisie n'y conduit.
    // - [COM-R221] … si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(…) → « Abandon du programme [CMP_Securite.S__RaisonEchec()] »
    //   À reprendre : contrôle de licence du composant CMP_Securite (sources absentes, DEC-11), propre au poste WinDev.
    // - [COM-R222] … si Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin() → « Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence »
    //   À reprendre : même raison que [COM-R221] (licence par poste, CMP_Securite sans sources).
    // - [COM-R111] … si PAS (Ouvre(Sélection, objet, …)) → `maSelection:Selectionner` renvoie Faux
    //   Écran de sélection appelé par l'arrêté inconnu : l'arrêté porte sur tous les apporteurs (décision du référent,
    //   ArreteDesPartsService).
    // - [COM-R127] à [COM-R138] … contrôles d'écriture d'un paramètre (Parametre_Ecrit) pendant l'arrêté : appliqués par
    //   ArreteDesPartsService (écriture de Parts[Préférences] / DateDernierArrete par socle/public/ecriture-parametre.ts),
    //   sauf [COM-R133], [COM-R137] et [COM-R138], laissés « À reprendre » par le socle (voir arrete-des-parts.service.ts).
    // Dévalider (Fiche mouvement part sociale) : traduites dans devalider() ci-dessous — [COM-R6], [COM-R9], [COM-R10].
    // - [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours renvoie Faux (aucun enregistrement en cours dans la
    //   classe fiche) : hors objet côté serveur, l'enregistrement est désigné par son identifiant ; absent → 404.
    const existant = await this.get(id);
    // RADAffiche (l. 290-306) : contrepartie ou mouvement validé → modification impossible ; une contrepartie n'est
    // jamais modifiable directement (elle est recalculée depuis son principal, décision du référent).
    verifierMouvementModifiable(existant, estContrepartie(existant) || (await this.codeDe(existant)) !== undefined);
    const code = await this.codeDe({ ...existant, ...input });
    const etat = etatDesChamps(code);
    // NUM_ORDRE n'est jamais modifié après la création.
    const mouvement = appliquerEtatDesChamps({ ...existant, ...input, NUM_ORDRE: existant.NUM_ORDRE }, etat);
    verifierChampsObligatoires(mouvement, etat);
    await this.verifierSolde(mouvement, etat);
    return this.transaction.executer(async () => {
      const row = await this.repository.update(id, mouvement);
      if (!row) throw introuvable(id);
      await this.recalculerContrepartie(row, code);
      return row;
    });
  }

  /**
   * Contrepartie recalculée quand le principal est modifié : créée ou mise à jour si le code mouvement en prévoit une et
   * que la contrepartie est renseignée ; supprimée sinon (déduction : elle n'a plus de raison d'être).
   */
  private async recalculerContrepartie(principal: PartsHistoriqueMvt, code: CodeMouvement | undefined): Promise<void> {
    const prefixe = prefixeNumerique(principal.NUM_ORDRE);
    if (prefixe === undefined || !estPrincipal(principal)) return;
    const actuelle = (await this.repository.findAll()).find((m) => m.NUM_ORDRE === numeroContrepartie(prefixe));
    const idActuelle = actuelle === undefined ? undefined : String(actuelle.IDPARTS_HISTORIQUE);
    if (!contrepartieAttendue(code, principal)) {
      if (idActuelle !== undefined) await this.repository.remove(idActuelle);
      return;
    }
    const contrepartie = mouvementDeContrepartie(principal, prefixe);
    if (idActuelle === undefined) await this.repository.create(contrepartie);
    else await this.repository.update(idActuelle, contrepartie);
  }

  /** Numérotation sous verrou nommé (deux créations simultanées ne prennent pas le même préfixe). */
  private async sousVerrouNumerotation<R>(travail: () => Promise<R>): Promise<R> {
    const nom = 'PARTS_HISTORIQUE_MVT/NUM_ORDRE';
    verifierEnregistrementLibre(await this.verrou.prendre(nom));
    try {
      return await travail();
    } finally {
      await this.verrou.liberer(nom);
    }
  }

  /** Suppression d'un mouvement (POST …/:id/supprimer, fiche apporteur et fiche mouvement). */
  async supprimer(id: string, confirme: boolean): Promise<void> {
    // Règles d'origine relevées sur les écrans :
    // - [APP2-R39] Fiche Apporteur › Enlever / Supprimer : OuiNon("Dissocier ce contact de l'apporteur ?")
    //   Hors objet : règle des contacts de l'apporteur (APPORTEURS_CONTACTS, L10), pas des mouvements de parts.
    // - [APP2-R40] Fiche Apporteur › Enlever / Supprimer : OuiNon("Supprimer ce mouvement de part sociale ?").
    // - [COM-R37] [COM-R38] contrepartie puis mouvement validé : verifierSelectionSupprimable.
    // - [COM-R6] Demande_Autorisation à la suppression : jamais déclenchée pour PARTS_HISTORIQUE_MVT, bDemandePassWord
    //   reste à Faux et la demande ne vise que PREFACTURES_ENTETES (procedures.md l. 45, 109-131, 140-142 ; DECISIONS.md,
    //   « Périmètre du lot L11 »). Le cas PARTS_HISTORIQUE_MVT / nAction = 3 ne contient que [COM-R37] et [COM-R38]
    //   (l. 60-74). Option (a) confirmée par l'équipe : aucun mot de passe à la suppression ; le niveau 3 ne sert qu'à
    //   « Dévalider » (devalider() ci-dessous).
    // - [APP2-R41] Fiche Apporteur › Enlever / Supprimer : OuiNon("Supprimer cet IBAN ?")
    //   Hors objet : règle des coordonnées bancaires (CCCAVET4, L10), pas des mouvements de parts.
    exigerConfirmation(confirme, QUESTION_SUPPRESSION);
    const existant = await this.get(id);
    verifierSelectionSupprimable([existant]);
    await this.remove(id);
  }

  /**
   * Liste de l'historique des parts sociales.Supprimer (docs/origine/table_parts_historique_mvt.md l. 563-639) : sélection vide →
   * « Aucune ligne sélectionnée dans la liste en cours » ; Dialogue de confirmation ; [COM-R37] [COM-R38] sur toute la
   * sélection avant de supprimer quoi que ce soit ; puis suppression ligne à ligne.
   */
  async supprimerSelection(ids: readonly string[], confirme: boolean): Promise<void> {
    verifierSelectionNonVide(ids.length);
    exigerConfirmation(confirme, QUESTION_SUPPRESSION_LISTE);
    const selection: PartsHistoriqueMvt[] = [];
    for (const id of ids) selection.push(await this.get(id));
    verifierSelectionSupprimable(selection);
    for (const id of ids) {
      if (!(await this.repository.remove(id))) throw introuvable(id);
    }
  }

  /**
   * Dévalider (Dévalider, l. 1959-1975) : [COM-R6] Demande_Autorisation(3) ; [COM-R9] [COM-R10] lecture bloquante
   * (verrou nommé du cœur) ; MOUVEMENT_VALIDE = Faux.
   */
  async devalider(id: string, motDePasse: string | undefined): Promise<PartsHistoriqueMvt> {
    exigerMotDePasse(motDePasse);
    verifierNiveauAccorde(await this.autorisation.niveauAccorde(motDePasse), NIVEAU_DEVALIDATION);
    const nom = `PARTS_HISTORIQUE_MVT/${id}`;
    verifierEnregistrementLibre(await this.verrou.prendre(nom));
    try {
      await this.get(id);
      const row = await this.repository.update(id, { MOUVEMENT_VALIDE: false });
      if (!row) throw introuvable(id);
      return row;
    } finally {
      await this.verrou.liberer(nom);
    }
  }

  private async codeDe(mouvement: Partial<PartsHistoriqueMvt>): Promise<CodeMouvement | undefined> {
    const id = Number(mouvement.IDPARTS_CODEMVT ?? 0);
    return id > 0 ? this.contexte.codeMouvement(id) : undefined;
  }

  /** Controle_Fiche_Local l. 881-890 : paramètre, sinon dernier mouvement principal validé. */
  private async dateDernierArrete(): Promise<string> {
    const parametre = await lireParametre(this.parametres, FAMILLE_PARTS, CLEF_DATE_DERNIER_ARRETE);
    if ((parametre ?? '') !== '') return parametre as string;
    return dateDernierArreteRetenue(parametre, await this.repository.findAll());
  }

  /**
   * Controle_Fiche_Local l. 902-920 : Renvoi_Solde_Parts_Sociales(apporteur) sur la campagne en cours (valeur par défaut
   * du paramètre nCampagne). Sans société, la campagne vaut 0 (déduction : entier WinDev non renseigné).
   */
  private async verifierSolde(mouvement: Partial<PartsHistoriqueMvt>, etat: EtatChamps): Promise<void> {
    const controle = soldeAControler(mouvement, etat);
    if (!controle) return;
    const campagne = (await this.contexte.campagneEnCours()) ?? 0;
    const solde = await this.contexte.soldeParts(controle.idApporteur, campagne);
    verifierSoldeSuffisant((await this.contexte.codeApporteur(controle.idApporteur)) ?? '', solde, controle.quantite);
  }
}
