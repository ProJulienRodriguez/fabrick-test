/*
 * Comportement commun des listes du lot (modèle de fenêtre d'origine Modele_Table_Mere, docs/origine/table_banques.md,
 * procédures Ouvre_Fiche, Supprimer, Garder, ToutVoir) : sélection des lignes, ouverture de la fiche en dialogue,
 * suppression confirmée, « Garder » et « Tout Voir ».
 */
import { useEffect, useState } from 'react';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import type { MessageDocumente } from '../../../shared/ui';

export type ModeFiche = 'Création' | 'Modif' | 'Visu';
export type TonAvis = 'info' | 'succes' | 'erreur';

export interface AvisListe {
  texte: string;
  ton: TonAvis;
}

/** Messages d'origine du modèle de liste (Ouvre_Fiche, Supprimer). */
export const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';
export const ENREGISTRE = 'Enregistré.';
/** [FR-R53] : question posée à partir de 1 000 lignes choisies. */
export const SEUIL_LIGNES_NOMBREUSES = 1000;
export const LIGNES_PAR_PAGE = 50;

export function questionLongue(nombre: string): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Messages communs des listes, rangés dans le repli « Messages de la liste et de la fiche ». */
export const MESSAGES_LISTE: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  { nature: 'Question', texte: questionLongue('[nombre]'), contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · la suppression d\'une ligne est refusée ; la suppression s\'arrête' },
  { nature: 'Erreur', texte: 'Accès protégé niveau [niveau] refusé.', contexte: 'Nouveau (Inser) · mot de passe d\'un niveau insuffisant' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre d\'affichage mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · même cas' },
  { nature: 'Contrôle', texte: 'Le paramètre [famille] [clé] n\'est pas défini comme un paramètre valide', contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre inconnu' },
];

export function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Nombre entier strictement positif lu d'une valeur reçue, sinon `undefined`. */
export function identifiant(valeur: unknown): number | undefined {
  const n = Number(valeur);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

/** Clic : la ligne seule ; Ctrl+clic : ajoutée ou retirée (sélection multiple de la table d'origine). */
export function basculer(courant: ReadonlySet<number>, id: number, ajout: boolean): ReadonlySet<number> {
  if (!ajout) return new Set([id]);
  const suivant = new Set(courant);
  if (suivant.has(id)) suivant.delete(id);
  else suivant.add(id);
  return suivant;
}

/** Question « longue » ([FR-R53]) en attente de réponse. */
export interface QuestionLongueEnCours {
  action: string;
  texte: string;
  onPasser: () => void;
}

interface OptionsListe<T> {
  /** Page (adresse) de la liste et route de dialogue de sa fiche. */
  fiche: string;
  charger: () => Promise<T[]>;
  idDe: (ligne: T) => number | undefined;
  supprimerLigne: (id: number) => Promise<void>;
  /** Formatage d'un nombre pour les messages (socle : formatNombre). */
  nombre: (valeur: number) => string;
  /**
   * Filtres propres à l'écran (campagne, type, recherche) : une ligne choisie puis masquée par eux ne compte plus dans la
   * sélection (TableSelectOccurrence d'origine ne compte que les lignes de la table affichée). Par défaut, toutes.
   */
  estAffichee?: (ligne: T) => boolean;
}

/**
 * État et actions d'une liste du modèle Modele_Table_Mere. La fiche s'ouvre au-dessus de la liste (`ouvrir`) avec
 * le mode (« Création », « Modif », « Visu ») et l'identifiant de la première ligne choisie ; à sa fermeture, la liste
 * est relue (Set_Refresh_Sur_Focus).
 */
export function useListe<T>({ fiche, charger, idDe, supprimerLigne, nombre, estAffichee }: OptionsListe<T>) {
  const [lignes, setLignes] = useState<T[]>([]);
  const [choisies, setChoisies] = useState<ReadonlySet<number>>(new Set());
  const [gardees, setGardees] = useState<ReadonlySet<number> | null>(null);
  const [avis, setAvis] = useState<AvisListe | null>(null);
  const [aSupprimer, setASupprimer] = useState<number[] | null>(null);
  const [longue, setLongue] = useState<QuestionLongueEnCours | null>(null);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === fiche);

  const afficher = (texte: string, ton: TonAvis) => setAvis({ texte, ton });

  /** RAD_AFFICHE : la requête de la liste, relue à l'ouverture, après suppression, au retour de la fiche, par « Tout Voir ». */
  async function relire() {
    try {
      setLignes(await charger());
    } catch (cause) {
      afficher(messageErreur(cause), 'erreur');
    }
  }

  /** Premier chargement terminé (réussi ou non) : la fenêtre d'origine ne s'affiche qu'avec sa table remplie. */
  const [chargee, setChargee] = useState(false);

  useEffect(() => {
    void relire().finally(() => setChargee(true));
  }, []);

  const visibles = lignes.filter((ligne) => {
    const id = idDe(ligne);
    return gardees === null || (id !== undefined && gardees.has(id));
  });
  const affichees = estAffichee === undefined ? visibles : visibles.filter(estAffichee);
  const idsChoisis = affichees.map(idDe).filter((id): id is number => id !== undefined && choisies.has(id));

  function afficherFiche(mode: ModeFiche, ids: number[]) {
    if (ficheOuverte) return;
    const valeurs: Record<string, unknown> = { mode, ids: ids.map(String).join('|') };
    if (ids.length > 0) valeurs.id = ids[0];
    ouvrir(fiche, valeurs, () => void relire());
  }

  /**
   * Règle d'origine : [FR-R52] Modifier / Consulter sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [FR-R53] 1 000 lignes choisies ou plus → question « Vous avez demandé à passer en modification sur
   * [nNombreLigne] fiche(s)… » ; « Passer » ouvre la fiche, « Ne pas passer » arrête.
   */
  function ouvrirFiche(mode: ModeFiche, action: string, ids: number[]) {
    if (ids.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    if (ids.length >= SEUIL_LIGNES_NOMBREUSES) {
      setLongue({ action, texte: questionLongue(nombre(ids.length)), onPasser: () => afficherFiche(mode, ids) });
      return;
    }
    afficherFiche(mode, ids);
  }

  /**
   * Règle d'origine : [FR-R51] `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` faux → la création s'arrête. Ce contrôle
   * ne porte de règle que pour PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md,
   * Controle_Avant_Modifications) ; pour PREFACTURES_ENTETES, la demande de mot de passe [COM-R6] ne vise que la suppression.
   * Règle d'origine : [COM-R1] / [COM-R2] : transferts d'apports seulement, sans effet ici.
   */
  function nouveau() {
    setAvis(null);
    afficherFiche('Création', []);
  }

  /**
   * Règle d'origine : [FR-R54] aucune ligne choisie → « Aucune ligne sélectionnée dans la liste en cours » ; sinon la
   * question d'origine, puis la suppression ligne à ligne ([FR-R55] : le contrôle avant modification relève du serveur,
   * son refus est affiché tel quel).
   * À l'origine (Supprimer, l. 578-579), une table vide n'a aucune ligne choisie : le même message s'affiche.
   * À reprendre : [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement), sans équivalent web.
   */
  function supprimer() {
    if (idsChoisis.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    setASupprimer(idsChoisis);
  }

  async function confirmerSuppression() {
    const ids = aSupprimer ?? [];
    setASupprimer(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await supprimerLigne(id);
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setChoisies(new Set());
    await relire();
    if (refus === null) afficher(ENREGISTRE, 'succes');
    else afficher(`${SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, 'erreur');
  }

  /** Garder : la liste n'affiche plus que les lignes choisies, jusqu'à « Tout Voir ». */
  function garder() {
    if (idsChoisis.length === 0) return;
    setGardees(new Set(idsChoisis));
  }

  /** ToutVoir : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    void relire();
  }

  /** Sélectionner (BtnOK) : rend les identifiants choisis (Genere_Filtre, séparés par « | ») à l'appelant. */
  function selectionner() {
    if (idsChoisis.length === 0) return;
    fermer(idsChoisis.map(String).join('|'));
  }

  /** Fermer : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  return {
    chargee,
    lignes,
    visibles,
    choisies,
    idsChoisis,
    avis,
    afficher,
    effacerAvis: () => setAvis(null),
    relire,
    choisir: (id: number, ajout: boolean) => setChoisies((courant) => basculer(courant, id, ajout)),
    toutChoisir: (ids: number[]) => setChoisies(new Set(ids)),
    nouveau,
    modifier: () => ouvrirFiche('Modif', 'Modifier (Ctrl+M)', idsChoisis),
    consulter: () => ouvrirFiche('Visu', 'Consulter', idsChoisis),
    consulterLigne: (id: number) => {
      setChoisies(new Set([id]));
      ouvrirFiche('Visu', 'Consulter', [id]);
    },
    supprimer,
    aSupprimer,
    confirmerSuppression,
    annulerSuppression: () => setASupprimer(null),
    longue,
    fermerLongue: () => setLongue(null),
    garder,
    toutVoir,
    selectionner,
    fermerListe,
  };
}
