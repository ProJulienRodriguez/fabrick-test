import { Injectable } from '@nestjs/common';
import { ClockPort } from '../../../core/time/clock';
import type { Bannette, EtapeCycleDeVie, FactureAchat, FactureSelectionnee } from '../domain/facture-achat';
import { bannettesDeTraitement, lireBannettesBeeFact } from '../domain/rules/bannettes';
import {
  dernierCycleDeVie,
  enleverMouvement,
  filtrerSurMouvement,
  lireCycleDeVie,
  MOUVEMENT_ENTREE_BANNETTE,
} from '../domain/rules/cycle-de-vie';
import { construireFiltreFactures, lireFacturesDeBannette, periodeParDefaut, type CriteresFactures, type Periode } from '../domain/rules/liste-factures';
import { controlerReponseBeeFact } from '../domain/rules/reponse-bee-fact';
import {
  factureAImporter,
  facturesADeplacer,
  messageApplicationStatut,
  messageDeplacement,
  STATUT_PRISE_EN_CHARGE,
} from '../domain/rules/selection-factures';
import { BannetteLocaleRepository } from './ports/bannette-locale.repository';
import { BeeFactPort } from './ports/bee-fact.port';

/** Critères de la liste : bannettes cochées (Bannettes à traiter), puis SEL_Date, Date_Du, Date_Au, SIREN. */
export interface DemandeListeFactures extends CriteresFactures {
  readonly bannettes: readonly string[];
}

/** Facture importée (Importe_Facture) : la facture complète renvoyée par Bee-Fact et son PDF. */
export interface FactureImportee {
  readonly uuid: string;
  readonly facture: unknown;
  readonly pdfBase64: string;
}

/** Résultat d'une demande envoyée à Bee-Fact (déplacement, statut) : message d'origine affiché, s'il y en a un. */
export interface DemandeEnvoyee {
  readonly factures: string[];
  readonly message?: string;
}

/** PDF d'une facture (Affiche_PDF). */
export interface PdfFacture {
  readonly nom: string;
  readonly contenuBase64: string;
}

const enBase64 = (contenu: unknown): string => {
  if (contenu instanceof Uint8Array) return Buffer.from(contenu).toString('base64');
  if (typeof contenu === 'string') return Buffer.from(contenu, 'binary').toString('base64');
  return '';
};

/**
 * Traitement factures d'achat (Traitement factures d'achat, `#/traitement-factures-d-achat`) : lectures et demandes
 * envoyées à Bee-Fact. Rien n'est enregistré dans la base de l'application.
 *
 * Règles d'origine (docs/specs/fenachat_traitement_facture.md, docs/origine/fenachat_traitement_facture.md,
 * docs/origine/procedures.md), traduites dans domain/rules :
 * - Ouverture, « Visualiser (F5) », « Bannettes à traiter », « Importer » : réponse 405 → « 405 / Requête refusée par
 *   Bee-Fact », 429 → « 429 / Dépassement du nombre de requêtes envoyées par minute », 401 → « 401 / Connexion à
 *   Bee-Fact refusée » (GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token, GBEEFACT_IN_Genere_Token) : reponse-bee-fact.ts.
 *   Écart : à l'origine le message s'affiche et la liste continue avec les autres bannettes ; ici la lecture s'arrête
 *   sur le premier refus (signalé au rapport).
 * - Importer l. 2 et l. 6 : aucune facture, ou plus d'une → messages d'origine (selection-factures.ts). Puis
 *   Importe_Facture : facture et PDF récupérés, statut fr_e_invoicing_204 (« Prise en charge ») appliqué.
 * - Facture_Deplace_Vers_Bannette, Facture_Applique_Statut : demandes par facture et messages de confirmation.
 * - Déclarations globales : période proposée (liste-factures.ts) ; Charge_Liste_Bannette : bannettes de type 2 cochées.
 * - Renvoi_Dernier_Cycle_De_Vie, Affiche_Cycle_De_Vie_Facture, Affiche_Cycle_De_Vie_Bannette : cycle-de-vie.ts.
 * - Les messages « [Wlib1] … [Wlib10] » de la spécification viennent de la procédure d'affichage générique des
 *   messages (Zerreur / Zinfo) : ce sont les messages ci-dessus, pas des règles distinctes (déduction).
 * À reprendre : la saisie assistée du fournisseur (ChargeSaisieAssistee, Fournisseur) part de tTabFournisseurs reçu
 * de l'écran appelant, inconnu (l'écran est ouvert depuis Menu de la facturation électronique sans paramètre) : le SIREN est transmis tel quel.
 * À reprendre : Enum_Statut_Destinataire_Facture_Achat (statuts proposés par « Appliquer statut ») n'est pas dans les
 * documents ; seul fr_e_invoicing_204 est connu. Le statut demandé est transmis tel quel à Bee-Fact.
 */
@Injectable()
export class TraitementFacturesService {
  constructor(
    private readonly beeFact: BeeFactPort,
    private readonly bannettesLocales: BannetteLocaleRepository,
    private readonly horloge: ClockPort,
  ) {}

  /** Déclarations globales : Date_Du et Date_Au proposés à l'ouverture. */
  periodeParDefaut(): Periode {
    return periodeParDefaut(this.horloge.now());
  }

  /** Charge_Liste_Bannette (GFA_Renvoi_Liste_Bannettes) : bannettes de Bee-Fact, type local, cochées si type 2. */
  async bannettes(): Promise<Bannette[]> {
    const reponse = await this.beeFact.listeBannettes();
    controlerReponseBeeFact(reponse);
    const distantes = lireBannettesBeeFact(reponse.contenu);
    if (distantes.length === 0) return [];
    return bannettesDeTraitement(distantes, await this.bannettesLocales.findAll());
  }

  /** Affiche_Liste_Facture_Achat : rien sans bannette cochée ; sinon factures de chaque bannette et dernier cycle de vie. */
  async listerFactures(demande: DemandeListeFactures): Promise<FactureAchat[]> {
    if (demande.bannettes.length === 0) return [];
    const filtre = construireFiltreFactures(demande);
    const factures: FactureAchat[] = [];
    for (const uuidBannette of demande.bannettes) {
      const reponse = await this.beeFact.facturesDeBannette(uuidBannette, filtre);
      controlerReponseBeeFact(reponse);
      factures.push(...lireFacturesDeBannette(reponse.contenu));
    }
    const resultat: FactureAchat[] = [];
    for (const facture of factures) {
      resultat.push({ ...facture, cycleDeVie: dernierCycleDeVie(await this.etapes(facture.uuid)) });
    }
    return resultat;
  }

  /** GFA_Renvoi_Cycle_De_Vie_Facture. */
  private async etapes(uuidFacture: string): Promise<EtapeCycleDeVie[]> {
    const reponse = await this.beeFact.cycleDeVie(uuidFacture);
    controlerReponseBeeFact(reponse);
    return lireCycleDeVie(reponse.contenu);
  }

  /** Clic sur les colonnes « Cycle de vie » (vue facture) ou « Bannette » (vue bannette) d'une ligne. */
  async cycleDeVie(uuidFacture: string, vue: 'facture' | 'bannette'): Promise<EtapeCycleDeVie[]> {
    const etapes = await this.etapes(uuidFacture);
    return vue === 'bannette' ? filtrerSurMouvement(etapes, MOUVEMENT_ENTREE_BANNETTE) : enleverMouvement(etapes, MOUVEMENT_ENTREE_BANNETTE);
  }

  /** Affiche_PDF (GFA_Renvoi_PDF). */
  async pdf(uuidFacture: string): Promise<PdfFacture> {
    const reponse = await this.beeFact.pdf(uuidFacture);
    controlerReponseBeeFact(reponse);
    return { nom: `${uuidFacture.trim()}.pdf`, contenuBase64: enBase64(reponse.contenu) };
  }

  /** Importer : une seule facture sélectionnée, puis Importe_Facture (facture, PDF, statut « Prise en charge »). */
  async importer(uuids: readonly string[]): Promise<FactureImportee> {
    const uuid = factureAImporter(uuids);
    const facture = await this.beeFact.facture(uuid);
    controlerReponseBeeFact(facture);
    const pdf = await this.beeFact.pdf(uuid);
    controlerReponseBeeFact(pdf);
    controlerReponseBeeFact(await this.beeFact.appliquerStatut(uuid, STATUT_PRISE_EN_CHARGE));
    return { uuid, facture: facture.contenu, pdfBase64: enBase64(pdf.contenu) };
  }

  /** Facture_Deplace_Vers_Bannette : les factures déjà dans la bannette cible sont laissées. */
  async deplacer(selection: readonly FactureSelectionnee[], uuidBannette: string): Promise<DemandeEnvoyee> {
    const aDeplacer = facturesADeplacer(selection, uuidBannette);
    for (const facture of aDeplacer) controlerReponseBeeFact(await this.beeFact.deplacer(facture.uuid, uuidBannette));
    const message = messageDeplacement(aDeplacer);
    return { factures: aDeplacer.map((f) => f.uuid), ...(message === undefined ? {} : { message }) };
  }

  /** Facture_Applique_Statut : le statut est demandé pour chaque facture sélectionnée. */
  async appliquerStatut(selection: readonly FactureSelectionnee[], statut: string): Promise<DemandeEnvoyee> {
    for (const facture of selection) controlerReponseBeeFact(await this.beeFact.appliquerStatut(facture.uuid, statut));
    const message = messageApplicationStatut(selection);
    return { factures: selection.map((f) => f.uuid), ...(message === undefined ? {} : { message }) };
  }
}
