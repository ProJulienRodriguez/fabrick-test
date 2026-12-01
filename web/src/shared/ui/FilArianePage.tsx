import { FilAriane } from '../ds';

/** Étape du fil d'Ariane : une page parente (avec sa route) ou la page courante (sans route). */
export interface EtapeAriane {
  libelle: string;
  /** Route `#/<écran>` d'une page parente ; absente pour la page courante. */
  route?: string;
}

interface Props {
  etapes: EtapeAriane[];
}

/** Fil d'Ariane d'un écran (`nav.breadcrumb`) : pages parentes en liens, la dernière étape est la page courante. */
export default function FilArianePage({ etapes }: Readonly<Props>) {
  return (
    <FilAriane aria-label="Fil d'Ariane">
      {etapes.map((etape, rang) =>
        etape.route && rang < etapes.length - 1 ? (
          <a key={etape.libelle} href={`#/${etape.route}`}>
            {etape.libelle}
          </a>
        ) : (
          <span key={etape.libelle} aria-current={rang === etapes.length - 1 ? 'page' : undefined}>
            {etape.libelle}
          </span>
        ),
      )}
    </FilAriane>
  );
}
