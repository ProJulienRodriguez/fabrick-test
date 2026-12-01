import { Bouton, Espace, GroupeBoutons, Icone } from '../ds';
import { formatNombre } from './format';

interface Props {
  /** Rang (à partir de 1) de la première et de la dernière ligne affichées. */
  debut: number;
  fin: number;
  total: number;
  onPrecedent: () => void;
  onSuivant: () => void;
}

/** Pagination d'une longue liste (maquettes des listes) : « Lignes x à y sur n », Précédent, Suivant. */
export default function Pagination({ debut, fin, total, onPrecedent, onSuivant }: Readonly<Props>) {
  return (
    <nav className="row" aria-label="Pagination de la liste">
      <span className="muted">
        Lignes {formatNombre(debut)} à {formatNombre(fin)} sur {formatNombre(total)}
      </span>
      <Espace />
      <GroupeBoutons>
        <Bouton variante="fantome" taille="petit" disabled={debut <= 1} onClick={onPrecedent}>
          <Icone nom="up" />
          Précédent
        </Bouton>
        <Bouton variante="fantome" taille="petit" disabled={fin >= total} onClick={onSuivant}>
          Suivant
          <Icone nom="down" />
        </Bouton>
      </GroupeBoutons>
    </nav>
  );
}
