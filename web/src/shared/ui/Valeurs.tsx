import type { ReactNode } from 'react';
import { Badge, Etiquette, Point } from '../ds';

interface ValeurProps {
  libelle: string;
  /** Valeur déjà formatée (formatMontant, formatDate…) ou élément (`EtatOuiNon`, `Badge`). */
  children: ReactNode;
  /** Repère de la recette porté par la valeur. */
  testid?: string;
  /** La valeur occupe toute la ligne de la grille (`field--full`). */
  pleineLargeur?: boolean;
}

/** Valeur affichée hors formulaire, sous son intitulé (`p.label` puis la valeur), dans une `Grille`. */
export function ValeurAffichee({ libelle, children, testid, pleineLargeur }: Readonly<ValeurProps>) {
  return (
    <div className={pleineLargeur ? 'field--full' : undefined}>
      <Etiquette>{libelle}</Etiquette>
      <p>{children}</p>
    </div>
  );
}

interface OuiNonProps {
  valeur: boolean | null | undefined;
  /** Repère de la recette. */
  testid?: string;
}

/** Booléen affiché en badge « Oui » (point et ton info) ou « Non » : le texte porte l'information, pas la couleur. */
export function EtatOuiNon({ valeur, testid }: Readonly<OuiNonProps>) {
  return valeur ? (
    <Badge ton="info">
      <Point />
      Oui
    </Badge>
  ) : (
    <Badge>Non</Badge>
  );
}
