import { ElementListe, ListeElements } from '../ds';

/** Lien vers un écran : son libellé, une précision, sa route et son repère de recette. */
export interface LienEcran {
  libelle: string;
  detail?: string;
  /** Route `#/<écran>`. */
  route: string;
  testid?: string;
}

interface Props {
  liens: LienEcran[];
}

/** Liste de liens vers des écrans (`ul.list`, `a.list__main`), comme les rubriques de l'écran principal. */
export default function ListeNavigation({ liens }: Readonly<Props>) {
  return (
    <ListeElements>
      {liens.map((lien) => (
        <ElementListe key={`${lien.route}-${lien.libelle}`}>
          <a className="list__main" href={`#/${lien.route}`}>
            <strong>{lien.libelle}</strong>
            {lien.detail && <small>{lien.detail}</small>}
          </a>
        </ElementListe>
      ))}
    </ListeElements>
  );
}
