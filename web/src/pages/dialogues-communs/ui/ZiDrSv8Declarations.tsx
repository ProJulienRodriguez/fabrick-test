import { Saisie } from '../../../shared/ds';
import { formatNombre, TableauDonnees, type ColonneTableau } from '../../../shared/ui';
import { volumeSv8EnEcart, type ChampDr, type LigneDr } from './zi-dr-sv8.lignes';

interface Props {
  lignes: LigneDr[];
  /** nIDAPPORTEURS reçu (0 = tous) : colonnes RS, CODEAPPORTEUR, CVI, GROUPEMENT visibles, ALCOOL_EN_FRANCHISE masquée. */
  idApporteur: number;
  /** bSaisieMultiCampagne : colonne CAMPAGNE visible. */
  saisieMultiCampagne: boolean;
  /** nIDSV8_PRODUIT_Defaut > 0 : VOLUME_SV8 et ALCOOL_SV8 saisissables (sinon AffichageSeulement). */
  sv8Saisissable: boolean;
  selection: number | null;
  onEntree: (rang: number) => void;
  onModifier: (rang: number, champ: ChampDr, valeur: string) => void;
  onValider: (rang: number) => void;
}

const nombre = (valeur: string | null): string => (valeur === null || valeur === '' ? '' : formatNombre(Number(valeur)));

/** Valeur de la colonne dans sa saisie : la campagne 0 (ligne vide) s'affiche vide. */
function valeurSaisie(ligne: LigneDr, champ: ChampDr): string {
  if (champ !== 'CAMPAGNE') return ligne[champ];
  return ligne.CAMPAGNE === 0 ? '' : String(ligne.CAMPAGNE);
}

/** Événement 21 : fond orange clair de « Volume SV8 » en écart. */
function styleEnEcart(enEcart: boolean): { backgroundColor: string } | undefined {
  return enEcart ? { backgroundColor: 'var(--warning-soft)' } : undefined;
}

/** Valeur affichée hors saisie : la campagne telle quelle, les décimaux formatés. */
function valeurAffichee(ligne: LigneDr, champ: ChampDr): string {
  return champ === 'CAMPAGNE' ? valeurSaisie(ligne, champ) : nombre(ligne[champ]);
}

/**
 * Table_Req_Table_DECLARATION_RECOLTE (plan 1 de ZI_DR_SV8). Comme dans la table d'origine, on saisit dans la ligne où
 * l'on entre (Événement 19) : seule la ligne sélectionnée porte des champs de saisie, les autres affichent leurs
 * valeurs. La grille liste tous les apporteurs sans apporteur reçu (plus d'un millier de lignes possibles) : un champ
 * par cellule rendait l'écran trop lent à afficher.
 */
export default function ZiDrSv8Declarations({ lignes, idApporteur, saisieMultiCampagne, sv8Saisissable, selection, onEntree, onModifier, onValider }: Readonly<Props>) {
  const saisie = (champ: ChampDr, libelle: string, options: { lectureSeule?: (l: LigneDr) => boolean; enEcart?: (l: LigneDr) => boolean } = {}) =>
    (ligne: LigneDr, rang: number) => {
      // Événement 21 : « Volume SV8 » en orange clair s'il diffère du volume récolté.
      const style = styleEnEcart(options.enEcart?.(ligne) === true);
      if (rang !== selection) return <span style={style}>{valeurAffichee(ligne, champ)}</span>;
      return (
        <Saisie
          aria-label={`${libelle} — ${ligne.RAISON_SOCIALE} ${ligne.CAMPAGNE || ''}`.trim()}
          inputMode={champ === 'CAMPAGNE' ? 'numeric' : 'decimal'}
          value={valeurSaisie(ligne, champ)}
          readOnly={options.lectureSeule?.(ligne) ?? false}
          style={style}
          onFocus={() => onEntree(rang)}
          onChange={(event) => onModifier(rang, champ, event.target.value)}
          onBlur={() => onValider(rang)}
        />
      );
    };

  const colonnes: Array<ColonneTableau<LigneDr>> = [
    { cle: 'IDDECLARATION_RECOLTE', libelle: 'Identifiant', numerique: true, rendu: (l) => (l.IDDECLARATION_RECOLTE > 0 ? String(l.IDDECLARATION_RECOLTE) : '') },
    ...(idApporteur === 0
      ? [
          { cle: 'CODE_APPORTEUR', libelle: 'Code' },
          { cle: 'RAISON_SOCIALE', libelle: 'Raison sociale' },
          { cle: 'NOCVI_EVV', libelle: 'CVI' },
          { cle: 'GROUPEMENT', libelle: 'Code apporteur groupement' },
        ]
      : []),
    // CAMPAGNE › Entrée : SI IDDECLARATION_RECOLTE > 0 → RepriseSaisie (non saisissable sur une ligne enregistrée).
    ...(saisieMultiCampagne
      ? [{ cle: 'CAMPAGNE', libelle: 'Campagne', numerique: true, rendu: saisie('CAMPAGNE', 'Campagne', { lectureSeule: (l) => l.IDDECLARATION_RECOLTE > 0 }) }]
      : []),
    { cle: 'VOLUME', libelle: 'Volume récolté', numerique: true, rendu: saisie('VOLUME', 'Volume récolté') },
    { cle: 'DEGRE', libelle: 'Degré', numerique: true, rendu: saisie('DEGRE', 'Degré') },
    { cle: 'VOLUME_LIES', libelle: 'Volume lies ligne 16', numerique: true, rendu: saisie('VOLUME_LIES', 'Volume lies ligne 16') },
    { cle: 'SURFACE', libelle: 'Surface', numerique: true, rendu: saisie('SURFACE', 'Surface') },
    { cle: 'RENDEMENT', libelle: 'Rdt hl/ha', numerique: true, rendu: (l) => nombre(l.RENDEMENT) },
    ...(idApporteur === 0
      ? []
      : [{ cle: 'ALCOOL_EN_FRANCHISE', libelle: 'Alcool en franchise', numerique: true, rendu: saisie('ALCOOL_EN_FRANCHISE', 'Alcool en franchise') }]),
    { cle: 'ALCOOL_APPORTE_AILLEURS', libelle: 'Alcool apporté ailleurs', numerique: true, rendu: saisie('ALCOOL_APPORTE_AILLEURS', 'Alcool apporté ailleurs') },
    {
      cle: 'VOLUME_SV8',
      libelle: 'Volume SV8',
      numerique: true,
      rendu: saisie('VOLUME_SV8', 'Volume SV8', { lectureSeule: () => !sv8Saisissable, enEcart: volumeSv8EnEcart }),
    },
    { cle: 'ALCOOL_SV8', libelle: 'Alcool SV8', numerique: true, rendu: saisie('ALCOOL_SV8', 'Alcool SV8', { lectureSeule: () => !sv8Saisissable }) },
    // À reprendre : calcul du « Rdt kg/hl » à la sortie du volume (Renvoi_Rendement_Marcs_Kg_Hl, requête absente des documents).
    { cle: 'RENDEMENT_KG_HL', libelle: 'Rdt kg/hl', numerique: true, rendu: saisie('RENDEMENT_KG_HL', 'Rdt kg/hl') },
    { cle: 'POIDSESTIME', libelle: 'Poids estimé', numerique: true, rendu: (l) => nombre(l.POIDSESTIME) },
    // À reprendre : « Poids bon de livraison » (visible si des bons de livraison sont saisis) : requête
    // Req_BonLivraison_somme absente des documents, table BON_LIVRAISON hors du lot.
  ];

  return (
    <TableauDonnees
      legende="Déclarations de récolte"
      colonnes={colonnes}
      lignes={lignes}
      cleLigne={(ligne, rang) => `${ligne.IDAPPORTEURS}-${ligne.IDDECLARATION_RECOLTE}-${rang}`}
      selection={selection === null ? [] : [selection]}
      onSelection={onEntree}
    />
  );
}
