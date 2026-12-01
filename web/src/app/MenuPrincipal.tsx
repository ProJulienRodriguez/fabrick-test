import { Fragment } from 'react';
import { Icone } from '../shared/ds';
import { ACCUEIL, MENU, type LienMenu } from './menu';

interface Props {
  /** Route de l'écran affiché : son lien est marqué « page courante » et son groupe déplié. */
  route: string;
}

function Lien({ lien, route }: Readonly<{ lien: LienMenu; route: string }>) {
  const courant = lien.route === route;
  return (
    <a href={`#/${lien.route}`} className={courant ? 'is-active' : undefined} aria-current={courant ? 'page' : undefined}>
      <Icone nom={lien.icone} />
      {lien.title}
    </a>
  );
}

/**
 * Menu latéral du cadre (`nav.app__nav`, docs/design-system-cadre.html) : écran principal, puis les
 * rubriques et leurs groupes repliables sans script ; le groupe de l'écran courant est déplié.
 */
export default function MenuPrincipal({ route }: Readonly<Props>) {
  return (
    <nav className="app__nav" aria-label="Menu principal">
      <Lien lien={ACCUEIL} route={route} />
      {MENU.map((rubrique) => (
        <Fragment key={rubrique.name}>
          <span className="app__nav-title">{rubrique.name}</span>
          {rubrique.groupes.map((groupe) => (
            <details key={groupe.name} open={groupe.items.some((lien) => lien.route === route) || undefined}>
              <summary>
                <Icone nom={groupe.icone} />
                {groupe.name}
              </summary>
              {groupe.items.map((lien) => (
                <Lien key={lien.route} lien={lien} route={route} />
              ))}
            </details>
          ))}
        </Fragment>
      ))}
      <div className="app__nav-footer">
        <span>ClientX</span>
        {/* À reprendre : bouton « Se déconnecter » du cadre retenu ; il suppose la session ouverte par le lot L19 (Connexion), pas encore fournie au cadre. */}
      </div>
    </nav>
  );
}
