import type { ReactNode } from 'react';
import { MenuDeroulant } from '../ds';

interface Props {
  /** Libellé du bouton qui ouvre le menu ; « Plus d'actions » par défaut, comme dans les maquettes. */
  libelle?: string;
  /** Entrées du menu : `Bouton` ou liens `.btn` (une suppression : `variante="danger"`). */
  children: ReactNode;
  /** Menu toujours ouvert, liste dans le flux (variante `toujoursOuvert` de `MenuDeroulant`). */
  toujoursOuvert?: boolean;
}

/** Menu des actions secondaires d'une barre ou d'un socle (`details.menu`), sans script. */
export default function MenuActions({ libelle = "Plus d'actions", children, toujoursOuvert = false }: Readonly<Props>) {
  return (
    <MenuDeroulant libelle={libelle} toujoursOuvert={toujoursOuvert}>
      {children}
    </MenuDeroulant>
  );
}
