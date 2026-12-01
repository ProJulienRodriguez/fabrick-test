import {
  controleDepotDrm,
  controlerOperation,
  MESSAGES,
  messageDateManquant,
  messageDrmDeposee,
  messageSiteSansCompteur,
  messageSousEntrepositaireDifferent,
  type ContexteControle,
  type Feu,
  type OperationSaisie,
} from './controle-operation';
import { TYPE_OPERATION as T } from './types-operation';

const SANS_ENTREES = new Set<number>([T.Inventaire, T.RelogementSortie, T.Vente]);
const SANS_SORTIES = new Set<number>([T.Apport, T.Achat, T.RelogementEntree]);

/** Opération valide du type donné (aucun feu), puis valeurs modifiées. */
function operation(type: number, modifs: Partial<OperationSaisie> = {}): OperationSaisie {
  return {
    DATE_MVT: '2025-03-14T10:30:00',
    LIBELLE_OPERATION: 'Opération de test',
    IDTYPE_OPERATION: type,
    IDSITES_DISTILLERIES: 1,
    LIBELLE_SITE: 'Site A',
    IDSOUS_ENTREPOSITAIRES: 1,
    IDSITES_DISTILLERIES_EXTERNE: 2,
    IDSOUS_ENTREPOSITAIRES_EXTERNE: 2,
    CODE_SOUS_ENTREPOSITAIRE: 'SE1',
    CODE_SOUS_ENTREPOSITAIRE_EXTERNE: 'SE1',
    NUM_TIMBRE: 'T-100',
    NUM_DOC_ACCOMPAGNEMENT: 'DA-100',
    IDFOURNISSEURS: 1,
    IDCLIENTS: 1,
    IDTYPE_SORTIE: 1,
    IDTYPE_REGIE: 1,
    IDCOMPTEURS_ALCOOL: 1,
    INDEX_ALCOOL_APRES: 10,
    INDEX_VOLUME_APRES: 20,
    lignesEntrees: SANS_ENTREES.has(type) ? [] : [{}],
    lignesSorties: SANS_SORTIES.has(type) ? [] : [{ SAISIE_PAR_OPERATEUR: true }],
    ...modifs,
  };
}

const CONTEXTE: ContexteControle = { drmDeposeeAAAAMM: '202502', dateManquant: '20240314', siteAUnCompteur: true };

const feux = (op: OperationSaisie, ctx: Partial<ContexteControle> = {}): Feu[] => controlerOperation(op, { ...CONTEXTE, ...ctx });
const messages = (op: OperationSaisie, ctx: Partial<ContexteControle> = {}): string[] => feux(op, ctx).map((f) => f.message);

interface Cas {
  titre: string;
  type: number;
  modifs: Partial<OperationSaisie>;
  ctx?: Partial<ContexteControle>;
  message: string;
  niveau: 1 | 2;
}

const SANS_TIMBRE = { NUM_TIMBRE: '', NUM_DOC_ACCOMPAGNEMENT: '' };

const CAS: Cas[] = [
  { titre: '[COM-R48] date de l’opération invalide refusée', type: T.Achat, modifs: { DATE_MVT: '2025-02-30T10:00' }, message: MESSAGES.date, niveau: 2 },
  { titre: '[COM-R49] DRM du mois déjà déposée refusée', type: T.Achat, modifs: {}, ctx: { drmDeposeeAAAAMM: '202503' }, message: 'D.R.M de Mars 2025 déjà déposée', niveau: 2 },
  { titre: '[COM-R50] heure de l’opération à zéro refusée', type: T.Achat, modifs: { DATE_MVT: '2025-03-14T00:00:00' }, message: MESSAGES.heure, niveau: 2 },
  { titre: '[COM-R51] libellé vide refusé', type: T.Achat, modifs: { LIBELLE_OPERATION: '   ' }, message: MESSAGES.libelle, niveau: 2 },
  { titre: '[COM-R52] type d’opération non défini refusé', type: 0, modifs: {}, message: MESSAGES.type, niveau: 2 },
  { titre: '[COM-R53] site apporteur non saisi refusé', type: T.Achat, modifs: { IDSITES_DISTILLERIES: 0 }, message: MESSAGES.site, niveau: 2 },
  { titre: '[COM-R54] inventaire sans produit refusé', type: T.Inventaire, modifs: { lignesSorties: [] }, message: MESSAGES.inventaireVide, niveau: 2 },
  { titre: '[COM-R55] inventaire sans quantité saisie refusé', type: T.Inventaire, modifs: { lignesSorties: [{ SAISIE_PAR_OPERATEUR: false }] }, message: MESSAGES.inventaireNonSaisi, niveau: 2 },
  { titre: '[COM-R56] jour et mois différents du paramétrage de manquant : avertissement', type: T.Inventaire, modifs: {}, ctx: { dateManquant: '20240315' }, message: messageDateManquant('20250314', '20240315'), niveau: 1 },
  { titre: '[COM-R57] apport avec produit en sortie refusé', type: T.Apport, modifs: { lignesSorties: [{}] }, message: MESSAGES.sortieApport, niveau: 2 },
  { titre: '[COM-R58] apport sans produit en entrée refusé', type: T.Apport, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R59] apport sans timbre ni accompagnement : avertissement timbre', type: T.Apport, modifs: SANS_TIMBRE, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R60] apport sans timbre ni accompagnement : avertissement accompagnement', type: T.Apport, modifs: SANS_TIMBRE, message: MESSAGES.accompagnement, niveau: 1 },
  { titre: '[COM-R61] achat avec produit en sortie refusé', type: T.Achat, modifs: { lignesSorties: [{}] }, message: MESSAGES.sortieAchat, niveau: 2 },
  { titre: '[COM-R62] achat sans produit en entrée refusé', type: T.Achat, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R63] achat sans fournisseur refusé', type: T.Achat, modifs: { IDFOURNISSEURS: 0 }, message: MESSAGES.fournisseur, niveau: 2 },
  { titre: '[COM-R64] achat sans timbre ni accompagnement : avertissement timbre', type: T.Achat, modifs: SANS_TIMBRE, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R65] achat sans timbre ni accompagnement : avertissement accompagnement', type: T.Achat, modifs: SANS_TIMBRE, message: MESSAGES.accompagnement, niveau: 1 },
  { titre: '[COM-R66] relogement entrée avec produit en sortie refusé', type: T.RelogementEntree, modifs: { lignesSorties: [{}] }, message: MESSAGES.sortieAchat, niveau: 2 },
  { titre: '[COM-R67] relogement entrée sans produit en entrée refusé', type: T.RelogementEntree, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R68] relogement entrée sans site d’origine : avertissement', type: T.RelogementEntree, modifs: { IDSITES_DISTILLERIES_EXTERNE: 0 }, message: MESSAGES.siteOrigine, niveau: 1 },
  { titre: '[COM-R69] relogement entrée depuis le même site refusé', type: T.RelogementEntree, modifs: { IDSITES_DISTILLERIES_EXTERNE: 1, IDSOUS_ENTREPOSITAIRES_EXTERNE: 1 }, message: MESSAGES.siteOrigineIdentique, niveau: 2 },
  { titre: '[COM-R70] relogement entrée sans timbre ni accompagnement : avertissement timbre', type: T.RelogementEntree, modifs: SANS_TIMBRE, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R71] relogement entrée sans timbre ni accompagnement : avertissement accompagnement', type: T.RelogementEntree, modifs: SANS_TIMBRE, message: MESSAGES.accompagnement, niveau: 1 },
  { titre: '[COM-R72] distillation sans produit en entrée refusée', type: T.Distillation, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R73] distillation sans produit en sortie refusée', type: T.Distillation, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R74] distillation sans compteur sur un site qui en a refusée', type: T.Distillation, modifs: { IDCOMPTEURS_ALCOOL: 0 }, message: MESSAGES.compteur, niveau: 2 },
  { titre: '[COM-R75] distillation sur un site sans compteur refusée', type: T.Distillation, modifs: { IDCOMPTEURS_ALCOOL: 0 }, ctx: { siteAUnCompteur: false }, message: messageSiteSansCompteur('Site A'), niveau: 2 },
  { titre: '[COM-R76] distillation sans compteur ni site refusée', type: T.Distillation, modifs: { IDCOMPTEURS_ALCOOL: 0, IDSITES_DISTILLERIES: 0 }, ctx: { siteAUnCompteur: false }, message: MESSAGES.compteur, niveau: 2 },
  { titre: '[COM-R77] distillation avec index alcool après à 0 refusée', type: T.Distillation, modifs: { INDEX_ALCOOL_APRES: 0 }, message: MESSAGES.indexAlcool, niveau: 2 },
  { titre: '[COM-R78] distillation avec index volume après à 0 refusée', type: T.Distillation, modifs: { INDEX_VOLUME_APRES: '0' }, message: MESSAGES.indexVolume, niveau: 2 },
  { titre: '[COM-R79] repasse sans produit en entrée refusée', type: T.Repasse, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R80] repasse sans produit en sortie refusée', type: T.Repasse, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R81] repasse sans compteur sur un site qui en a refusée', type: T.Repasse, modifs: { IDCOMPTEURS_ALCOOL: 0 }, message: MESSAGES.compteur, niveau: 2 },
  { titre: '[COM-R82] repasse sur un site sans compteur refusée', type: T.Repasse, modifs: { IDCOMPTEURS_ALCOOL: 0 }, ctx: { siteAUnCompteur: false }, message: messageSiteSansCompteur('Site A'), niveau: 2 },
  { titre: '[COM-R83] repasse sans compteur ni site refusée', type: T.Repasse, modifs: { IDCOMPTEURS_ALCOOL: 0, IDSITES_DISTILLERIES: 0 }, message: MESSAGES.compteur, niveau: 2 },
  { titre: '[COM-R84] repasse avec index alcool après à 0 refusée', type: T.Repasse, modifs: { INDEX_ALCOOL_APRES: 0 }, message: MESSAGES.indexAlcool, niveau: 2 },
  { titre: '[COM-R85] repasse avec index volume après à 0 refusée', type: T.Repasse, modifs: { INDEX_VOLUME_APRES: 0 }, message: MESSAGES.indexVolume, niveau: 2 },
  { titre: '[COM-R86] dilution sans produit en entrée refusée', type: T.DilutionAlcoolique, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R87] dilution sans produit en sortie refusée', type: T.DilutionAlcoolique, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R88] dilution sans timbre : avertissement', type: T.DilutionAlcoolique, modifs: { NUM_TIMBRE: '' }, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R89] embouteillage sans produit en entrée refusé', type: T.Embouteillage, modifs: { lignesEntrees: [] }, message: MESSAGES.aucuneEntree, niveau: 2 },
  { titre: '[COM-R90] embouteillage sans produit en sortie refusé', type: T.Embouteillage, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R91] embouteillage sans timbre : avertissement', type: T.Embouteillage, modifs: { NUM_TIMBRE: '' }, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R92] régularisation sans aucun produit refusée', type: T.Regularisation, modifs: { lignesEntrees: [], lignesSorties: [] }, message: MESSAGES.aucunProduit, niveau: 2 },
  { titre: '[COM-R93] relogement sortie avec produit en entrée refusé', type: T.RelogementSortie, modifs: { lignesEntrees: [{}] }, message: MESSAGES.entreeRelogementSortie, niveau: 2 },
  { titre: '[COM-R94] relogement sortie sans produit en sortie refusé', type: T.RelogementSortie, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R95] relogement sortie sans site de destination : avertissement', type: T.RelogementSortie, modifs: { IDSITES_DISTILLERIES_EXTERNE: 0 }, message: MESSAGES.siteDestination, niveau: 1 },
  { titre: '[COM-R95] relogement sortie sans site de destination avec génération de l’entrée refusé', type: T.RelogementSortie, modifs: { IDSITES_DISTILLERIES_EXTERNE: 0, GENERATION_RELOGEMENT_ENTREE: true }, message: MESSAGES.siteDestination, niveau: 2 },
  { titre: '[COM-R96] relogement sortie vers le même site refusé', type: T.RelogementSortie, modifs: { IDSITES_DISTILLERIES_EXTERNE: 1, IDSOUS_ENTREPOSITAIRES_EXTERNE: 1 }, message: MESSAGES.siteDestinationIdentique, niveau: 2 },
  { titre: '[COM-R97] relogement sortie vers un autre sous-entrepositaire : avertissement', type: T.RelogementSortie, modifs: { CODE_SOUS_ENTREPOSITAIRE_EXTERNE: 'SE2' }, message: messageSousEntrepositaireDifferent('SE1', 'SE2'), niveau: 1 },
  { titre: '[COM-R98] relogement sortie sans timbre ni accompagnement : avertissement timbre', type: T.RelogementSortie, modifs: SANS_TIMBRE, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R99] relogement sortie sans timbre ni accompagnement : avertissement accompagnement', type: T.RelogementSortie, modifs: SANS_TIMBRE, message: MESSAGES.accompagnement, niveau: 1 },
  { titre: '[COM-R100] vente avec produit en entrée refusée', type: T.Vente, modifs: { lignesEntrees: [{}] }, message: MESSAGES.entreeVente, niveau: 2 },
  { titre: '[COM-R101] vente sans produit en sortie refusée', type: T.Vente, modifs: { lignesSorties: [] }, message: MESSAGES.aucuneSortie, niveau: 2 },
  { titre: '[COM-R102] vente sans client refusée', type: T.Vente, modifs: { IDCLIENTS: 0 }, message: MESSAGES.client, niveau: 2 },
  { titre: '[COM-R103] vente sans timbre ni accompagnement : avertissement timbre', type: T.Vente, modifs: SANS_TIMBRE, message: MESSAGES.timbre, niveau: 1 },
  { titre: '[COM-R104] vente sans timbre ni accompagnement : avertissement accompagnement', type: T.Vente, modifs: SANS_TIMBRE, message: MESSAGES.accompagnement, niveau: 1 },
  { titre: '[COM-R105] vente sans type de sortie refusée', type: T.Vente, modifs: { IDTYPE_SORTIE: 0 }, message: MESSAGES.typeSortie, niveau: 2 },
  { titre: '[COM-R106] vente sans type de régie refusée', type: T.Vente, modifs: { IDTYPE_REGIE: 0 }, message: MESSAGES.typeRegie, niveau: 2 },
];

describe('Controle_Operation (règles pures)', () => {
  it.each(Object.values(T))('une opération complète de type %s n’allume aucun feu', (type) => {
    expect(feux(operation(type))).toEqual([]);
  });

  for (const cas of CAS) {
    it(cas.titre, () => {
      const allume = feux(operation(cas.type, cas.modifs), cas.ctx).find((f) => f.message === cas.message);
      expect(allume?.niveau).toBe(cas.niveau);
      // Le même écart corrigé n'allume plus ce feu.
      expect(messages(operation(cas.type === 0 ? T.Achat : cas.type))).not.toContain(cas.message);
    });
  }

  it('[COM-R48] une date valide n’allume pas le feu de date et un 29 février bissextile est accepté', () => {
    expect(messages(operation(T.Achat, { DATE_MVT: '2024-02-29T08:00:00' }), { drmDeposeeAAAAMM: '' })).not.toContain(MESSAGES.date);
  });

  it('[COM-R49] sans mois de dépôt, ou avec un dépôt antérieur, la saisie est admise ; borne incluse refusée', () => {
    expect(controleDepotDrm(undefined, '202503')).toBe(true);
    expect(controleDepotDrm('202502', '202503')).toBe(true);
    expect(controleDepotDrm('202503', '202503')).toBe(false);
    expect(messageDrmDeposee('202501')).toBe('D.R.M de Janvier 2025 déjà déposée');
  });

  it('[COM-R50] une date sans heure est refusée (heure à zéro)', () => {
    expect(messages(operation(T.Achat, { DATE_MVT: '2025-03-14' }))).toContain(MESSAGES.heure);
  });

  it('[COM-R59] un seul des deux numéros suffit à éteindre l’avertissement', () => {
    expect(messages(operation(T.Apport, { NUM_TIMBRE: '' }))).toEqual([]);
  });

  it('[COM-R56] message d’origine avec les dates au format JJ/MM', () => {
    expect(messageDateManquant('20250314', '20240315')).toBe(
      "Jour et mois de l'opération : 14/03 ne correspondent pas  au paramétrage du jour et mois de manquant : 15/03",
    );
  });
});
