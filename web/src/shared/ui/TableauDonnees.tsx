import type { KeyboardEvent, ReactNode } from 'react';
import { Tableau, ZoneTableau } from '../ds';

/** Colonne d'un tableau de données. */
export interface ColonneTableau<L> {
  /** Rubrique de la ligne affichée par défaut ; repère `data-colonne` de l'en-tête. */
  cle: string;
  libelle: ReactNode;
  /** Nombre ou montant : aligné à droite (`table__num`). */
  numerique?: boolean;
  /** Contenu de la cellule (valeur formatée, lien, badge) ; à défaut, la rubrique `cle` en texte. */
  rendu?: (ligne: L, rang: number) => ReactNode;
}

interface Props<L> {
  /** Légende du tableau (`caption`), obligatoire pour un tableau de données (RGAA 5.4). */
  legende: string;
  colonnes: Array<ColonneTableau<L>>;
  lignes: L[];
  /** Clé stable d'une ligne (identifiant) ; à défaut, son rang. */
  cleLigne?: (ligne: L, rang: number) => string | number;
  /** Colonne d'actions collée à droite (`table__actions`). */
  actions?: { libelle?: string; rendu: (ligne: L, rang: number) => ReactNode };
  /** Rangs des lignes sélectionnées (`aria-selected`). */
  selection?: number[];
  /** Choix d'une ligne, au clic ou au clavier (Entrée, Espace) : la ligne devient focalisable. */
  onSelection?: (rang: number) => void;
  /** Contenu affiché quand il n'y a aucune ligne (texte d'origine de l'écran). */
  vide?: ReactNode;
  /** Ligne(s) de total (`tfoot`), en `<tr>`. */
  pied?: ReactNode;
  /** Colonne triée et son sens (`aria-sort`). */
  tri?: { cle: string; sens: 'ascending' | 'descending' };
}

/** Texte d'une rubrique simple (texte, nombre, booléen) ; rien pour une valeur absente ou composée. */
function texte(valeur: unknown): string {
  if (typeof valeur === 'string') return valeur;
  if (typeof valeur === 'number' || typeof valeur === 'boolean') return String(valeur);
  return '';
}

function cellule<L>(colonne: ColonneTableau<L>, ligne: L, rang: number): ReactNode {
  if (colonne.rendu) return colonne.rendu(ligne, rang);
  return texte((ligne as Record<string, unknown>)[colonne.cle]);
}

/**
 * Tableau de données du kit dans sa zone qui défile (`.table-wrap`) : légende, en-têtes `th scope="col"`,
 * colonnes numériques à droite, colonne d'actions collée, sélection au clavier, état vide, totaux.
 */
export default function TableauDonnees<L>({ legende, colonnes, lignes, cleLigne, actions, selection = [], onSelection, vide, pied, tri }: Readonly<Props<L>>) {
  const largeur = colonnes.length + (actions ? 1 : 0);
  const auClavier = (rang: number) => (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onSelection?.(rang);
  };
  return (
    <ZoneTableau>
      <Tableau>
        <caption>{legende}</caption>
        <thead>
          <tr>
            {colonnes.map((colonne) => (
              <th key={colonne.cle} scope="col" className={colonne.numerique ? 'table__num' : undefined} aria-sort={tri?.cle === colonne.cle ? tri.sens : undefined}>
                {colonne.libelle}
              </th>
            ))}
            {actions && (
              <th scope="col" className="table__actions">
                {actions.libelle ?? 'Actions'}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {lignes.length === 0 && vide !== undefined && (
            <tr>
              <td colSpan={largeur}>{vide}</td>
            </tr>
          )}
          {lignes.map((ligne, rang) => {
            const choisie = selection.includes(rang);
            return (
              <tr
                key={cleLigne ? cleLigne(ligne, rang) : rang}
                className={choisie ? 'is-selected' : undefined}
                aria-selected={onSelection ? choisie : undefined}
                tabIndex={onSelection ? 0 : undefined}
                onClick={onSelection ? () => onSelection(rang) : undefined}
                onKeyDown={onSelection ? auClavier(rang) : undefined}
              >
                {colonnes.map((colonne) => (
                  <td key={colonne.cle} className={colonne.numerique ? 'table__num' : undefined}>
                    {cellule(colonne, ligne, rang)}
                  </td>
                ))}
                {actions && <td className="table__actions">{actions.rendu(ligne, rang)}</td>}
              </tr>
            );
          })}
        </tbody>
        {pied && <tfoot>{pied}</tfoot>}
      </Tableau>
    </ZoneTableau>
  );
}
