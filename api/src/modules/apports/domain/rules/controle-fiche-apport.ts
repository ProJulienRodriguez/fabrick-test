import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Fiche apport › Valider : feux rouges (niveau 2, non débloquables) de Fiche apport.Actualiser_Feux
 * (docs/origine/fiche_apports.md l. 1108-1299) ; la validation est refusée tant qu'un feu rouge est allumé.
 */

/** Valeurs de la fiche contrôlées par les feux. */
export interface FicheApport {
  TypeMLV?: string | null;
  POIDSBRUT?: number | string | null;
  TARE?: number | string | null;
  POIDSNET?: number | string | null;
  VOLUME?: number | string | null;
  IDAPPORTEURS?: number | string | null;
  IDZONE_VITICOLE?: number | string | null;
  IDTRANSPORTEURS?: number | string | null;
  IDPRODUITS?: number | string | null;
  NUM_DOC_ACCOMPAGNEMENT?: string | number | null;
}

const n = (v: number | string | null | undefined): number => Number(v ?? 0) || 0;

/** bApportSolide = Autres fluides DANS ("M", "S") (fiche_apports.md l. 838). */
export function apportSolide(typeMlv: string | null | undefined): boolean {
  return typeMlv === 'M' || typeMlv === 'S';
}

/** Feux rouges allumés, dans l'ordre de Actualiser_Feux. */
export function feuxRougesFiche(f: FicheApport): string[] {
  const feux: string[] = [];
  const solide = apportSolide(f.TypeMLV);
  // si bapportsolide ALORS si pas Poids brut - Tare = Poids net (l. 1124-1126).
  if (solide && n(f.POIDSBRUT) - n(f.TARE) !== n(f.POIDSNET)) feux.push('Incohérence dans les poids saisis');
  if (n(f.IDAPPORTEURS) <= 0) feux.push('Apporteur obligatoire');
  if (n(f.IDZONE_VITICOLE) === 0) feux.push('Zone obligatoire');
  if (n(f.IDTRANSPORTEURS) === 0) feux.push('Transporteur obligatoire');
  if (n(f.IDPRODUITS) === 0) feux.push('Produit obligatoire');
  // SAI_NUM_DOC_ACCOMPAGNEMENT = 0 : lu comme « vide ou 0 » (déduction : la colonne est un texte).
  const numDoc = String(f.NUM_DOC_ACCOMPAGNEMENT ?? '').trim();
  if (numDoc === '' || numDoc === '0') feux.push("N° document d'accompagnement obligatoire");
  if (solide && n(f.POIDSNET) <= 0) feux.push('Poids net obligatoire');
  if (!solide && n(f.VOLUME) <= 0) feux.push('Volume obligatoire');
  return feux;
}

/** Controle_Feux : un feu rouge allumé refuse l'enregistrement (messages d'origine, un par ligne). */
export function verifierFicheApport(f: FicheApport): void {
  const feux = feuxRougesFiche(f);
  if (feux.length > 0) throw new BusinessError('invalid', feux.join('\n'));
}
