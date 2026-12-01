/*
 * Fonctions de la page « Compilation annuelle des expéditions d'alcool FranceAgrimer »
 * (docs/origine/fen_export_sorties.md, docs/specs/fen_export_sorties.md), sans React.
 * Aucune règle métier n'est recodée ici : la sélection des expéditions (Req_Table_OPERATIONS_LIGNES) est faite
 * par le serveur, appelé par le port de l'entité (expeditionsAlcool).
 */
import type { EtatFragrimerEnteteGateway, ExpeditionAlcool, NombreExpedition } from '../../../entities/etat-fragrimer-entete';
import { formatDate, formatNombre } from '../../../shared/ui';

/** Ligne du tableau des expéditions (colonnes de Table_ExportSortie). */
export interface LigneExpedition {
  DATE_MVT: string;
  CAMPAGNE: string;
  NOMSITES_DISTILLERIES: string;
  DIESITES_DISTILLERIES: string;
  NOMSOUS_ENTREPOSITAIRE: string;
  DIESOUS_ENTREPOSITAIRE: string;
  NUM_DAE: string;
  CLIENT: string;
  DESTINATAIRE: string;
  PRODUIT: string;
  VOLUME: NombreExpedition;
  DEGRE: NombreExpedition;
  VOLUMEAP: NombreExpedition;
}

/** Saisie des critères à l'écran. */
export interface SaisieCompilation {
  campagne: string;
  idSite: string;
  dateDu: string;
  dateAu: string;
}

/**
 * Saisie complète pour lancer la lecture (SaisieInvalideDétecte : « Période du » et « au » sont obligatoires).
 * Déduction : la validation d'origine porte sur les champs obligatoires de la fenêtre, ici les deux dates.
 */
export function saisieComplete(saisie: SaisieCompilation): boolean {
  return saisie.dateDu.trim() !== '' && saisie.dateAu.trim() !== '';
}

/** Ligne de l'API mise au format du tableau (valeurs absentes : chaîne vide ou 0). */
export function versLigneExpedition(ligne: ExpeditionAlcool): LigneExpedition {
  return {
    DATE_MVT: ligne.DATE_MVT ?? '',
    CAMPAGNE: ligne.CAMPAGNE === undefined ? '' : String(ligne.CAMPAGNE),
    NOMSITES_DISTILLERIES: ligne.NOMSITES_DISTILLERIES ?? '',
    DIESITES_DISTILLERIES: ligne.DIESITES_DISTILLERIES ?? '',
    NOMSOUS_ENTREPOSITAIRE: ligne.NOMSOUS_ENTREPOSITAIRE ?? '',
    DIESOUS_ENTREPOSITAIRE: ligne.DIESOUS_ENTREPOSITAIRE ?? '',
    NUM_DAE: ligne.NUM_DAE ?? '',
    CLIENT: ligne.CLIENT ?? '',
    DESTINATAIRE: ligne.DESTINATAIRE ?? '',
    PRODUIT: ligne.PRODUIT ?? '',
    VOLUME: ligne.VOLUME ?? 0,
    DEGRE: ligne.DEGRE ?? 0,
    VOLUMEAP: ligne.VOLUMEAP ?? 0,
  };
}

/**
 * « Visualiser » (Visualiser → RAD_AFFICHE) : critères transmis au serveur (période du / au ; campagne si elle n'est
 * pas vide ; site s'il est > 0), puis lignes triées par date (TableTrie(Table_ExportSortie, "DATE_MVT")).
 */
export async function chargerExpeditions(port: Pick<EtatFragrimerEnteteGateway, 'expeditionsAlcool'>, saisie: SaisieCompilation): Promise<LigneExpedition[]> {
  const idSite = Number(saisie.idSite);
  const campagne = saisie.campagne.trim();
  const lignes = await port.expeditionsAlcool({
    dateDu: saisie.dateDu,
    dateAu: saisie.dateAu,
    ...(campagne === '' ? {} : { campagne }),
    ...(Number.isFinite(idSite) && idSite > 0 ? { idSite } : {}),
  });
  return trierParDate(lignes.map(versLigneExpedition));
}

/** Option d'une liste déroulante. */
export interface OptionSite {
  valeur: string;
  libelle: string;
}

/**
 * « Campagne 1 » (Table_ExportSortie, événement 21) : CAMPAGNE + "/" + (val(CAMPAGNE) + 1).
 * Exemple : « 2025 » → « 2025/2026 ». Vide si la campagne n'est pas numérique (déduction : val() vaut 0).
 */
export function campagneSuivante(campagne: string): string {
  const numero = Number.parseInt(campagne, 10);
  return `${campagne}/${Number.isNaN(numero) ? 1 : numero + 1}`;
}

/**
 * Options de « Site apporteur : » (IDSITES_DISTILLERIES, initialisation : Charge_Combo_Sur_Table sur LIBELLE,
 * ligne « Tous ») : « Tous » (valeur 0) puis les sites triés par libellé.
 */
export function optionsSites(sites: ReadonlyArray<{ IDSITES_DISTILLERIES?: number; LIBELLE?: string }>): OptionSite[] {
  const tries = [...sites].sort((a, b) => (a.LIBELLE ?? '').localeCompare(b.LIBELLE ?? '', 'fr'));
  return [{ valeur: '0', libelle: 'Tous' }, ...tries.map((site) => ({ valeur: String(site.IDSITES_DISTILLERIES ?? 0), libelle: site.LIBELLE ?? '' }))];
}

/** Lignes triées par date de mouvement croissante (TableTrie(Table_ExportSortie, "DATE_MVT")) ; copie, l'entrée n'est pas modifiée. */
export function trierParDate(lignes: ReadonlyArray<LigneExpedition>): LigneExpedition[] {
  return [...lignes].sort((a, b) => a.DATE_MVT.localeCompare(b.DATE_MVT));
}

const ENTETES_CSV = [
  'Date',
  'Campagne',
  'Campagne 1',
  'Numéro DAE',
  'Distillerie',
  'N° DIE',
  'Distillerie sous-entrepositaire',
  'N° DIE sous-entrepositaire',
  'Sté com. ou acheteur',
  'Destinataire',
  'Produit',
  'Volume en hl à 20°',
  'Degré',
  'Volume en hl AP',
] as const;

function celluleCsv(valeur: string): string {
  return /[;"\n\r]/.test(valeur) ? `"${valeur.replaceAll('"', '""')}"` : valeur;
}

/**
 * Contenu CSV (séparateur « ; ») des colonnes affichées : équivalent web de l'export vers tableur
 * (Exporter : ExécuteFAA(faaTableVersExcel)). Vide si le tableau est vide (« si pas Table_ExportSortie..vide »).
 */
export function lignesCsv(lignes: ReadonlyArray<LigneExpedition>): string {
  if (lignes.length === 0) return '';
  const corps = lignes.map((ligne) =>
    [
      formatDate(ligne.DATE_MVT),
      ligne.CAMPAGNE,
      campagneSuivante(ligne.CAMPAGNE),
      ligne.NUM_DAE,
      ligne.NOMSITES_DISTILLERIES,
      ligne.DIESITES_DISTILLERIES,
      ligne.NOMSOUS_ENTREPOSITAIRE,
      ligne.DIESOUS_ENTREPOSITAIRE,
      ligne.CLIENT,
      ligne.DESTINATAIRE,
      ligne.PRODUIT,
      formatNombre(ligne.VOLUME),
      formatNombre(ligne.DEGRE),
      formatNombre(ligne.VOLUMEAP),
    ]
      .map(celluleCsv)
      .join(';'),
  );
  return [ENTETES_CSV.join(';'), ...corps].join('\r\n');
}

/**
 * Messages des contrôles de paramètres à l'ouverture, textes de la spécification (docs/specs/fen_export_sorties.md
 * l. 64-85, dont l'orthographe d'origine) ; ils sont renvoyés par le serveur, la page ne les calcule pas.
 */
export const MESSAGES_PARAMETRES: ReadonlyArray<{ texte: string; contexte: string }> = [
  { texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères' },
  { texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères' },
  { texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
  { texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1" },
  { texte: 'Le paramètre [titre] doit être numérique', contexte: 'Ouverture · paramètre numérique non numérique' },
  { texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', contexte: 'Ouverture · trop de décimales' },
  { texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', contexte: 'Ouverture · valeur numérique ou date sous la borne minimum' },
  { texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', contexte: 'Ouverture · valeur numérique ou date au-dessus de la borne maximum' },
  { texte: 'Le paramètre [titre] doit être une date', contexte: "Ouverture · paramètre date dont la valeur n'est pas une date" },
];
