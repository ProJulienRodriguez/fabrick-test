import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Création d'apports : Création d'apports.controles_champs et RAD_VALIDE (docs/origine/fen_creationapports.md l. 106-203).
 * RAD_VALIDE : SI PAS Controle_Feux(Faux, Faux) → RETOUR ; sinon les valeurs sont rendues à la fiche (EcranVersSource),
 * rien n'est enregistré par cet écran.
 */

export interface SaisieCreationApport {
  IDSITES_DISTILLERIES?: number | null;
  IDAPPORT_TYPE?: number | null;
  TypeMLV?: string | null;
  /** Date (AAAA-MM-JJ). */
  DATE?: string | null;
}

const TYPES_MLV: readonly string[] = ['M', 'L', 'V', 'S', 'F'];

/** DateValide(Date) : date AAAA-MM-JJ existante. */
export function dateValide(date: string | null | undefined): boolean {
  const correspondance = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date ?? '');
  if (!correspondance) return false;
  const [annee, mois, jour] = correspondance.slice(1).map(Number);
  const joursDuMois = [31, annee % 4 === 0 && (annee % 100 !== 0 || annee % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return mois >= 1 && mois <= 12 && jour >= 1 && jour <= joursDuMois[mois - 1];
}

/** Feux rouges (niveau 2, non débloquables), dans l'ordre de controles_champs. */
export function feuxRougesCreation(s: SaisieCreationApport): string[] {
  const feux: string[] = [];
  if ((s.IDSITES_DISTILLERIES ?? 0) <= 0) feux.push("Site d'apport obligatoire");
  if ((s.IDAPPORT_TYPE ?? 0) <= 0) feux.push("Type d'apport obligatoire");
  else if (!TYPES_MLV.includes(s.TypeMLV ?? '')) feux.push('Type de produit obligatoire');
  if (!dateValide(s.DATE)) feux.push("Date d'apport obligatoire");
  return feux;
}

/** Controle_Feux(Faux, Faux) : un feu rouge allumé refuse la validation (messages d'origine, un par ligne). */
export function verifierCreationApport(s: SaisieCreationApport): void {
  const feux = feuxRougesCreation(s);
  if (feux.length > 0) throw new BusinessError('invalid', feux.join('\n'));
}

/** Feu orange (niveau 1, débloquable) : gauche(Date, 6) <> gauche(gdate, 6) (année et mois, AAAAMM). */
export const MESSAGE_MOIS_DIFFERENT = "Le mois et l'année de l'apport ne correspond au mois et année en cours";

export function avertissementsCreation(s: SaisieCreationApport, aujourdhui: string): string[] {
  const aaaamm = (date: string | null | undefined): string => (date ?? '').replace(/-/g, '').slice(0, 6);
  return aaaamm(s.DATE) === aaaamm(aujourdhui) ? [] : [MESSAGE_MOIS_DIFFERENT];
}
