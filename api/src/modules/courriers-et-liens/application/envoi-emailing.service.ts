import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import type { EmailingDetail } from '../domain/emailing-detail';
import type { EmailingEntete } from '../domain/emailing-entete';
import {
  type CasesAdresses,
  destinataires,
  estEnvoiEmail,
  ligneRetenue,
  MESSAGE_ENVOI_TERMINE,
  type ModeEnvoi,
  modeEnvoiParDefaut,
  nomPieceJointe,
  questionAvantEnvoi,
  statutApresEnvoi,
  statutEntete,
  verifierCasesCochees,
  verifierListeNonVide,
  verifierSessionOuverte,
} from '../domain/rules/envoi-emailing';
import { sansEspace, texteDuChamp } from '../domain/rules/texte-wlangage';
import { CourrielPort, type MessageCourriel, type PieceJointeCourriel } from './ports/courriel.port';
import { EmailingDetailRepository } from './ports/emailing-detail.repository';
import { EmailingEnteteRepository } from './ports/emailing-entete.repository';

/** Famille des paramètres lus par la fiche (Composant_Parametres.Parametre_Lit). */
export const FAMILLE_PREFERENCES = 'Dossier[Préférences]';

/** Message de la cible (absent de l'origine) : génération des fichiers pour Jade non reprise dans ce lot. */
export const MESSAGE_JADE_NON_DISPONIBLE = 'La génération des fichiers pour Jade n’est pas encore disponible.';

/** Une ligne cochée de l'onglet « Envois par E-Mailing ». */
export interface SelectionLigne extends CasesAdresses {
  IDEMAILING_DETAIL: number | string;
}

export interface DemandeEnvoi {
  IDEMAILING_ENTETE: number | string;
  modeEnvoi: ModeEnvoi;
  lignes: SelectionLigne[];
}

export interface LigneEnvoyee {
  IDEMAILING_DETAIL: number | string;
  STATUTENVOI: string;
}

export interface ResultatEnvoi {
  /** Statut de l'en-tête après l'envoi (inchangé s'il n'y a aucune ligne). */
  STATUTENVOI: string | undefined;
  lignes: LigneEnvoyee[];
  message: string;
}

const estEnvoiParEmail = (ligne: EmailingDetail): boolean => ligne.ENVOIPARCOURRIER !== true;

/**
 * Fiche envoi de courriel › Envoyer (Fiche envoi de courriel.ENVOYER — Clic) et mode proposé à l'ouverture.
 * Envoi côté serveur par le port « courriel » (DEC-42), pour les modes 1 et 3.
 */
@Injectable()
export class EnvoiEmailingService {
  constructor(
    private readonly entetes: EmailingEnteteRepository,
    private readonly details: EmailingDetailRepository,
    private readonly courriel: CourrielPort,
    private readonly parametres: ParametresPort,
  ) {}

  /** Déclarations globales de la fiche (l. 33-41) : mode d'envoi proposé d'après « EmailingModeEnvoi ». */
  async modeEnvoi(login?: string): Promise<{ modeEnvoi: ModeEnvoi }> {
    return { modeEnvoi: modeEnvoiParDefaut(await this.parametres.lire(FAMILLE_PREFERENCES, 'EmailingModeEnvoi', login)) };
  }

  /** Lignes d'envoi par e-mail du courriel (Req_Table_EMAILING_DETAIL avec PENVOIPARCOURRIER = Faux). */
  private async lignesEmail(idEntete: number | string): Promise<EmailingDetail[]> {
    const toutes = await this.details.findAll();
    return toutes.filter((ligne) => String(ligne.IDEMAILING_ENTETE) === String(idEntete) && estEnvoiParEmail(ligne));
  }

  async envoyer(demande: DemandeEnvoi, confirme: boolean, login?: string): Promise<ResultatEnvoi> {
    const entete = await this.entetes.findOne(String(demande.IDEMAILING_ENTETE));
    if (!entete) throw new BusinessError('not_found', `EMAILING_ENTETE ${demande.IDEMAILING_ENTETE} introuvable`);
    const lignes = await this.lignesEmail(demande.IDEMAILING_ENTETE);
    // [COU-R18] Table_emailing vide : traitement interrompu.
    verifierListeNonVide(lignes.length);
    const cases = new Map(demande.lignes.map((selection) => [String(selection.IDEMAILING_DETAIL), selection]));
    for (const ligne of lignes) {
      const selection = cases.get(String(ligne.IDEMAILING_DETAIL));
      if (selection) verifierCasesCochees(selection, ligne);
    }
    // [COU-R19] / [COU-R28] OuiNon avant le traitement : Non → retour.
    exigerConfirmation(confirme, questionAvantEnvoi(demande.modeEnvoi));
    // À reprendre : génération des fichiers pour Jade (mode 2, l. 1615-1742) — répertoire « RepPiecesJointes » du
    // poste, Detail_Mailing.txt et Genere_Ligne_Detail_Mailing_PDF : production de fichiers sans port défini (DEC-15, DEC-16).
    if (!estEnvoiEmail(demande.modeEnvoi)) throw new BusinessError('not_implemented', MESSAGE_JADE_NON_DISPONIBLE);
    const envoyees = await this.envoyerLesEmails(entete, lignes, cases, demande.modeEnvoi, login);
    const statut = await this.mettreAJourStatutEntete(entete, demande.IDEMAILING_ENTETE);
    return { STATUTENVOI: statut, lignes: envoyees, message: MESSAGE_ENVOI_TERMINE };
  }

  private async envoyerLesEmails(
    entete: EmailingEntete,
    lignes: EmailingDetail[],
    cases: Map<string, SelectionLigne>,
    mode: ModeEnvoi,
    login?: string,
  ): Promise<LigneEnvoyee[]> {
    // [COU-R23] Session impossible à ouvrir : « Impossible d'établir la connexion », rien n'est envoyé.
    verifierSessionOuverte(await this.courriel.ouvrirSession());
    const resultats: LigneEnvoyee[] = [];
    try {
      // Mode 3 : MonMessage.Expediteur = Parametre_Lit(…, "EmailingSMTPExpediteur") (l. 1586).
      const expediteur = mode === 3 ? await this.parametres.lire(FAMILLE_PREFERENCES, 'EmailingSMTPExpediteur', login) : undefined;
      const complementaire = pieceComplementaire(entete);
      for (const ligne of lignes) {
        const selection = cases.get(String(ligne.IDEMAILING_DETAIL));
        // l. 1532 : aucune case cochée → ligne ignorée ; l. 1545 : pas de pièce jointe extraite → ligne ignorée.
        if (!ligneRetenue(selection) || sansEspace(ligne.PIECEJOINTE) === '') continue;
        const message = messageDeLaLigne(entete, ligne, selection, complementaire, expediteur);
        // [COU-R26] / [COU-R27] Envoi refusé : statut « Impossible d'envoyer l'email : » + motif, on continue.
        const STATUTENVOI = statutApresEnvoi(await this.courriel.envoyer(message));
        await this.details.update(String(ligne.IDEMAILING_DETAIL), { STATUTENVOI });
        resultats.push({ IDEMAILING_DETAIL: ligne.IDEMAILING_DETAIL as number, STATUTENVOI });
      }
    } finally {
      await this.courriel.fermerSession();
    }
    return resultats;
  }

  /** l. 1746-1774 : statut de l'en-tête recalculé sur les lignes d'envoi par e-mail, puis enregistré. */
  private async mettreAJourStatutEntete(entete: EmailingEntete, id: number | string): Promise<string | undefined> {
    const statut = statutEntete((await this.lignesEmail(id)).map((ligne) => ligne.STATUTENVOI));
    if (statut === undefined) return entete.STATUTENVOI;
    await this.entetes.update(String(id), { STATUTENVOI: statut });
    return statut;
  }
}

/** Pièce jointe complémentaire (l. 1517-1518, 1559-1567) : présente si son nom est renseigné. */
function pieceComplementaire(entete: EmailingEntete): PieceJointeCourriel | undefined {
  const nom = sansEspace(entete.PIECEJOINTE_COMPLEMENTAIRE_NOM);
  if (nom === '') return undefined;
  return { nom, contenu: texteDuChamp(entete.PIECEJOINTE_COMPLEMENTAIRE), type: 'application/pdf', description: texteDuChamp(entete.OBJETDUMAIL) };
}

/** Message d'une ligne (l. 1546-1576) : pièce jointe de la ligne, pièce complémentaire, destinataires, objet, corps. */
function messageDeLaLigne(
  entete: EmailingEntete,
  ligne: EmailingDetail,
  cases: CasesAdresses,
  complementaire: PieceJointeCourriel | undefined,
  expediteur: string | undefined,
): MessageCourriel {
  const piece: PieceJointeCourriel = {
    nom: nomPieceJointe(entete.LIBELLE, ligne.IDEMAILING_DETAIL ?? ''),
    contenu: texteDuChamp(ligne.PIECEJOINTE),
    type: 'application/pdf',
    description: texteDuChamp(entete.OBJETDUMAIL),
  };
  return {
    destinataires: destinataires(cases, ligne),
    sujet: texteDuChamp(entete.OBJETDUMAIL),
    corps: texteDuChamp(entete.CORPSDUMAIL),
    confirmationLecture: entete.DEMANDEACCUSEDELECTURE === true,
    piecesJointes: complementaire ? [piece, complementaire] : [piece],
    ...(expediteur === undefined ? {} : { expediteur }),
  };
}
