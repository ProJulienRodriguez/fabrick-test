/*
 * Vérification de la bonification de degré et de ses feux (docs/origine/fen_appliquer_bonif_degre.md,
 * Actualiser_Feux ; docs/origine/procedures-3.md, ADesRepartitions ; docs/origine/procedures-4.md, Calculer_Degre).
 *
 * À reprendre : l'interface n'a pas encore de lanceur de tests (DECISIONS.md, lanceur de tests web) : ce fichier est
 * vérifié par les types ; `verifierBonification()` lève une erreur au premier cas faux.
 */
import type { Apports } from '../../../entities/apports';
import {
  TYPE_MARCS,
  aDesBonifAAppliquer,
  aDesRepartitions,
  actualiserFeux,
  appliquerBonif,
  calculerDegre,
  calculerMinMax,
  demandeBonification,
  lireDegre,
  regrouperParApporteur,
  type LigneApporteur,
} from './bonification';
import { couleurAAfficher, deverrouillerTous } from './feux';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function ligne(partiel: Partial<LigneApporteur>): LigneApporteur {
  return {
    idApporteur: 1,
    code: 'A1',
    raisonSociale: 'Apporteur un',
    apports: [{ IDAPPORTS: 1, FLAGANALYSE: false, ID_REPARTION: 0 }],
    nbApportsTotal: 1,
    alcpTotal: 10,
    degreMoyen: 8,
    nbNonAnalyses: 1,
    alcpNonAnalyse: 10,
    alcpBonif: 10,
    degreBonifMoyen: 8,
    bonifs: [],
    ...partiel,
  };
}

function messages(lignes: LigneApporteur[], min: number, max: number): string[] {
  return actualiserFeux(lignes, min, max).gestion.elements.map((e) => e.message);
}

export function verifierBonification(): void {
  attendre(messages([], 0, 9).includes(' Il faut saisir un degré minimum'), '[APP-R51] degré minimum non saisi');
  attendre(!messages([], 8, 9).some((m) => m.includes('degré minimum')), '[APP-R51] degré minimum saisi : pas de message');
  attendre(messages([], 8, 0).includes(' Il faut saisir un degré maximum'), '[APP-R52] degré maximum non saisi');
  attendre(!actualiserFeux([], 8, 0).bonifSaisissable, '[APP-R52] colonne « Bonifié » grisée sans les deux degrés');

  const sousMin = ligne({ alcpBonif: 9, alcpMin: 9.5, alcpMax: 12 });
  attendre(
    messages([sousMin], 8, 9).includes('A1 - Apporteur un Alc. P. Bonifié inférieur au seuil de contrôle'),
    '[APP-R53] Alc. P. bonifié sous le minimum',
  );
  attendre(!messages([ligne({ alcpBonif: 9.5, alcpMin: 9.5 })], 8, 9).some((m) => m.includes('inférieur')), '[APP-R53] borne stricte');
  attendre(actualiserFeux([sousMin], 8, 9).etats[0] === 'erreur', '[APP-R53] ligne en erreur');
  const surMax = ligne({ alcpBonif: 13, alcpMin: 9, alcpMax: 12 });
  attendre(
    messages([surMax], 8, 9).includes('A1 - Apporteur un Alc. P. Bonifié supérieur au seuil de contrôle'),
    '[APP-R54] Alc. P. bonifié au-dessus du maximum',
  );
  attendre(!messages([surMax], 8, 0).some((m) => m.includes('supérieur')), '[APP-R54] contrôle du maximum inactif');

  const repartie = ligne({ alcpBonif: 11, apports: [{ IDAPPORTS: 1, FLAGANALYSE: false, ID_REPARTION: 4 }] });
  attendre(
    messages([repartie], 8, 9).includes('A1 - Apporteur un: il y a des apports répartis, vous devrez procéder à une répartition '),
    '[APP-R55] apports répartis',
  );
  attendre(!messages([ligne({ apports: repartie.apports })], 8, 9).some((m) => m.includes('répartis')), '[APP-R55] sans bonification : pas de message');

  attendre(messages([ligne({})], 8, 9).includes('Aucune bonification saisie'), '[APP-R56] aucune bonification saisie');
  attendre(!messages([ligne({ alcpBonif: 11 })], 8, 9).includes('Aucune bonification saisie'), '[APP-R56] une bonification saisie');
  attendre(
    messages([ligne({ alcpBonif: 11, nbNonAnalyses: 0 })], 8, 9).includes('Aucune bonification saisie'),
    '[APP-R56] apporteur sans non analysé ignoré',
  );

  // Purge : les clés déverrouillées sont gardées par Actualiser_Feux(faux), oubliées par Actualiser_Feux(vrai).
  const avant = deverrouillerTous(actualiserFeux([repartie], 8, 9).gestion);
  attendre(couleurAAfficher(actualiserFeux([repartie], 8, 9, avant, false).gestion) === 1, 'déverrouillage gardé');
  attendre(couleurAAfficher(actualiserFeux([repartie], 8, 9, avant, true).gestion) === -2, 'déverrouillage purgé');

  const analysee: Apports = { FLAGANALYSE: true, ID_REPARTION: 7 };
  attendre(!aDesRepartitions([]), '[COM-R46] sans apport : faux');
  attendre(!aDesRepartitions([analysee]), 'ADesRepartitions : apport analysé réparti : faux');
  attendre(aDesRepartitions([analysee, { FLAGANALYSE: false, ID_REPARTION: 3 }]), 'ADesRepartitions : non analysé réparti');
  attendre(!aDesBonifAAppliquer([ligne({})]), 'ADesBonifAAppliquer : rien de saisi');

  attendre(calculerDegre(TYPE_MARCS, 50, 0, 1000) === 500, 'Calculer_Degre : solide, ALCP / poids × 10 000');
  attendre(calculerDegre('L', 10, 120, 0) === 8.33, 'Calculer_Degre : liquide, ALCP / volume × 100, arrondi');
  attendre(lireDegre('Essai') === 0 && lireDegre('8,5') === 8.5, 'lecture du degré saisi');

  const lignes = regrouperParApporteur(
    [
      { IDAPPORTEURS: 2, ALCP: 3, POIDSNET: 100 },
      { IDAPPORTEURS: 1, ALCP: 1, POIDSNET: 100, FLAGANALYSE: true },
      { IDAPPORTEURS: 2, ALCP: 2, POIDSNET: 100 },
    ],
    [
      { IDAPPORTEURS: 1, CODE_APPORTEUR: 'B', RAISON_SOCIALE: 'Zeta' },
      { IDAPPORTEURS: 2, CODE_APPORTEUR: 'A', RAISON_SOCIALE: 'Alpha' },
    ],
    TYPE_MARCS,
  );
  attendre(lignes.map((l) => l.raisonSociale).join(',') === 'Alpha,Zeta', 'ChargerDonnees : tri par raison sociale');
  attendre(lignes[0].nbApportsTotal === 2 && lignes[0].alcpTotal === 5, 'ChargerDonnees : rupture sur l’apporteur');
  attendre(lignes[1].nbNonAnalyses === 0, 'totaux : apports non analysés');
  attendre(lignes[0].alcpBonif === lignes[0].alcpTotal && !aDesBonifAAppliquer(lignes), 'départ : Alc. P. bonifié = Alc. P. total');

  // Apporteur : un apport analysé (ALCP 2, poids 100) et deux non analysés (ALCP 3 et 1, poids 100 et 50), marcs.
  const [mixte] = regrouperParApporteur(
    [
      { IDAPPORTS: 1, IDAPPORTEURS: 5, ALCP: 2, POIDSNET: 100, DEGRE: 200, FLAGANALYSE: true },
      { IDAPPORTS: 2, IDAPPORTEURS: 5, ALCP: 3, POIDSNET: 100, DEGRE: 300 },
      { IDAPPORTS: 3, IDAPPORTEURS: 5, ALCP: 1, POIDSNET: 50, DEGRE: 200 },
    ],
    [{ IDAPPORTEURS: 5, CODE_APPORTEUR: 'C', RAISON_SOCIALE: 'Mixte' }],
    TYPE_MARCS,
  );
  const seuils = calculerMinMax(mixte, 100, 400, TYPE_MARCS);
  attendre(seuils.alcpMin === 3.5 && seuils.alcpMax === 8, 'CalculerMinMax : ALCP analysés + poids × degré / 10 000 des non analysés');
  const bonifiee = appliquerBonif(mixte, 10, TYPE_MARCS);
  attendre(bonifiee.bonifs[0].alcpBonif === 6 && bonifiee.bonifs[1].alcpBonif === 2, 'AppliquerBonif : reste réparti au prorata des Alc. P.');
  attendre(bonifiee.bonifs[0].degreBonif === 600 && bonifiee.bonifs[1].degreBonif === 400, 'AppliquerBonif : degré bonifié par Calculer_Degre');
  attendre(bonifiee.alcpBonif === 10 && bonifiee.degreBonifMoyen === 400, 'CalculerALCPBonif : somme et D° bonifié moyen');
  attendre(appliquerBonif(ligne({ alcpNonAnalyse: 0 }), 20, TYPE_MARCS).alcpBonif === 10, 'AppliquerBonif : sans non analysé, pas de répartition');
  const demande = demandeBonification([bonifiee]).apporteurs[0].apports;
  attendre(demande.length === 2 && demande[0].idApport === 2 && demande[0].degreAvant === 300 && demande[0].alcpAvant === 3, 'demande : apports non analysés seuls');
}
