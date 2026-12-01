import { amorcerLignes } from '../../../../core/persistence/amorcage';
import type { ApportTransfertRepository } from '../../application/ports/apport-transfert.repository';
import type { ApportTransfert } from '../../domain/apport-transfert';
import type { BonLivraisonRepository } from '../../application/ports/bon-livraison.repository';
import type { BonLivraison } from '../../domain/bon-livraison';

/*
 * Jeu d'essai du lot pour l'API sans base (DATABASE_URL absent : dépôts en mémoire, recette du poste, tests
 * de bout en bout). Mêmes transferts FICTIFS que database/jeu-essai/transferts-et-livraisons.sql, qui les charge
 * dans la base ; avec une base, rien n'est amorcé ici. Une ligne déjà présente n'est jamais modifiée.
 * Sans ces lignes, la liste des transferts était vide sans base : « Modifier (Ctrl+M) » ne trouvait aucune ligne à
 * choisir et affichait [TRA-R23] au lieu d'ouvrir la fiche.
 */

/** Transferts 100 à 103 (cas de la fiche : feux, sites, liaison SV8 en base). */
const TRANSFERTS_DE_LA_FICHE: readonly ApportTransfert[] = [
  {
    IDAPPORT_TRANSFERT: 100, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2,
    DATE_MVT: '2025-03-14T10:30:00.000', LIBELLE: 'Transfert d’apports essai du 14/03/2025', IDPRODUITS: 1, IDTRANSPORTEURS: 1,
    NUM_TIMBRE: 'TIMBRE-T100', NUM_DOC_ACCOMPAGNEMENT: 'DA-T100', POIDSNET: 12000, VOLUME: 0, DEGRE: 0,
    OBSERVATION: "Transfert lié à l'apurement SV8", ALCP: 0, IDVITI_RECETTES_DOUANES: 1, NUM_TICKET: 'TK-T100',
    DATE_ARRIVEE: '2025-03-15T08:00:00.000', FLAGFACTURETRANSPORTEUR: false,
  },
  {
    IDAPPORT_TRANSFERT: 101, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 2, IDSITES_DISTILLERIES_DESTINATION: 1,
    DATE_MVT: '2025-03-20T14:00:00.000', LIBELLE: 'Transfert d’apports essai du 20/03/2025', IDPRODUITS: 1, IDTRANSPORTEURS: 1,
    POIDSNET: 8000, VOLUME: 0, DEGRE: 0, ALCP: 0, FLAGFACTURETRANSPORTEUR: true, NUMFACTURETRANSPORTEUR: 'FT-ESSAI-101',
    DATEFACTURETRANSPORTEUR: '2025-03-31', IDOPERATIONS_ENTETES_SORTIE: 1,
  },
  {
    IDAPPORT_TRANSFERT: 102, CAMPAGNE: 2025, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2,
    DATE_MVT: '2025-04-02T09:15:00.000', LIBELLE: 'Transfert d’apports essai du 02/04/2025', IDPRODUITS: 2, IDTRANSPORTEURS: 1,
    NUM_TIMBRE: 'TIMBRE-T102', NUM_DOC_ACCOMPAGNEMENT: 'DA-T102', POIDSNET: 0, VOLUME: 25.5, DEGRE: 8.5, ALCP: 2.1675,
    IDVITI_RECETTES_DOUANES: 1, NUM_TICKET: 'TK-T102', FLAGFACTURETRANSPORTEUR: false,
  },
  {
    IDAPPORT_TRANSFERT: 103, CAMPAGNE: 1, IDAPPORT_TYPE: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2,
    DATE_MVT: '2025-04-10T11:00:00.000', LIBELLE: 'Transfert d’apports essai du 10/04/2025', IDPRODUITS: 1, IDTRANSPORTEURS: 1,
    NUM_TIMBRE: 'TIMBRE-T103', NUM_DOC_ACCOMPAGNEMENT: 'DA-T103', POIDSNET: 0, VOLUME: 4, DEGRE: 10.5, ALCP: 0.42,
    IDVITI_RECETTES_DOUANES: 1, FLAGFACTURETRANSPORTEUR: false,
  },
];

const JOUR_MS = 24 * 60 * 60 * 1000;

/** Date du n-ième transfert nombreux : 2 janvier 2025 à 8 h, plus (n − 1000) modulo 300 jours (comme le SQL). */
function dateDuTransfert(n: number): string {
  const date = new Date(Date.UTC(2025, 0, 2, 8, 0, 0) + ((n - 1000) % 300) * JOUR_MS);
  return date.toISOString().replace('Z', '');
}

/**
 * Sélection nombreuse [TRA-R24] : 1 001 transferts de la campagne 1, n° 1000 à 2000, du site 2 vers le site 1,
 * sans opération de sortie ni liaison SV8 (ils se suppriment, « Supprimer (Suppr) », cas nominal).
 */
function transfertsNombreux(): ApportTransfert[] {
  const lignes: ApportTransfert[] = [];
  for (let n = 1000; n <= 2000; n++) {
    const volume = 10 + (n % 20);
    lignes.push({
      IDAPPORT_TRANSFERT: n, CAMPAGNE: 1, IDAPPORT_TYPE: 2, IDSITES_DISTILLERIES_ORIGINE: 2, IDSITES_DISTILLERIES_DESTINATION: 1,
      DATE_MVT: dateDuTransfert(n), LIBELLE: `Transfert d’apports essai n° ${n}`, IDPRODUITS: 2, IDTRANSPORTEURS: 1,
      NUM_TIMBRE: `TIMBRE-T${n}`, NUM_DOC_ACCOMPAGNEMENT: `DA-T${n}`, POIDSNET: 0, VOLUME: volume, DEGRE: 8.5,
      ALCP: Math.round(volume * 0.085 * 1e6) / 1e6, IDVITI_RECETTES_DOUANES: 1, FLAGFACTURETRANSPORTEUR: false,
    });
  }
  return lignes;
}

/** Tous les transferts du jeu d'essai, dans l'ordre du fichier SQL. */
export function transfertsJeuEssai(): ApportTransfert[] {
  return [...TRANSFERTS_DE_LA_FICHE, ...transfertsNombreux()];
}

/** Crée dans le dépôt en mémoire les transferts absents du jeu d'essai ; rend le dépôt. */
export async function amorcerTransferts<D extends ApportTransfertRepository>(depot: D): Promise<D> {
  await amorcerLignes(depot, transfertsJeuEssai(), (ligne) => String(ligne.IDAPPORT_TRANSFERT ?? ''));
  return depot;
}

/** Bons 100 à 102 (bons complets de la fiche). */
const BONS_DE_LA_FICHE: readonly BonLivraison[] = [
  {
    IDBON_LIVRAISON: 100, CAMPAGNE: 2025, IDAPPORTEURS: 1, IDTRANSPORTEURS: 1, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1,
    QUANTITE: 12.5, CODEPOSTAL: '99999', VILLE: "Commune d'essai A", NUM_ENVELOPPE: 100, DATE_ENVELOPPE: '2025-03-14',
  },
  {
    IDBON_LIVRAISON: 101, CAMPAGNE: 2025, IDAPPORTEURS: 2, IDTRANSPORTEURS: 1, IDPRODUITS: 1, IDSITES_DISTILLERIES: 1,
    QUANTITE: 8, CODEPOSTAL: '99999', VILLE: "Commune d'essai A", NUM_ENVELOPPE: 100, DATE_ENVELOPPE: '2025-03-14',
  },
  {
    IDBON_LIVRAISON: 102, CAMPAGNE: 2025, IDAPPORTEURS: 1, IDTRANSPORTEURS: 2, IDPRODUITS: 2, IDSITES_DISTILLERIES: 2,
    QUANTITE: 20, CODEPOSTAL: '99998', VILLE: "Commune d'essai B", NUM_ENVELOPPE: 101, DATE_ENVELOPPE: '2025-03-21',
  },
];

/** Sélection nombreuse [TRA-R19] : 1 001 bons de la campagne 1, enveloppes n° 1000 à 2000 (comme le SQL). */
function bonsNombreux(): BonLivraison[] {
  const lignes: BonLivraison[] = [];
  for (let n = 1000; n <= 2000; n++) {
    const alterne = 1 + (n % 2);
    lignes.push({
      IDBON_LIVRAISON: n, CAMPAGNE: 1, IDAPPORTEURS: alterne, IDTRANSPORTEURS: 1, IDPRODUITS: alterne, IDSITES_DISTILLERIES: alterne,
      QUANTITE: 5 + (n % 15), CODEPOSTAL: '99999', VILLE: "Commune d'essai A", NUM_ENVELOPPE: n,
      DATE_ENVELOPPE: dateDuTransfert(n).slice(0, 10),
    });
  }
  return lignes;
}

/** Tous les bons de livraison du jeu d'essai, dans l'ordre du fichier SQL. */
export function bonsJeuEssai(): BonLivraison[] {
  return [...BONS_DE_LA_FICHE, ...bonsNombreux()];
}

/** Crée dans le dépôt en mémoire les bons de livraison absents du jeu d'essai ; rend le dépôt. */
export async function amorcerBons<D extends BonLivraisonRepository>(depot: D): Promise<D> {
  await amorcerLignes(depot, bonsJeuEssai(), (ligne) => String(ligne.IDBON_LIVRAISON ?? ''));
  return depot;
}
