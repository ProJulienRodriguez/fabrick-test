import { PageDesignSystem } from '../shared/ds';
import { useDialogues, useRoute } from '../shared/router';
import { DESIGN_SYSTEM, DIALOGUES, MENU, MODULES, START } from './routes';

const PROJECT = "ClientX";

/**
 * Cadre de l'application, celui des maquettes (kit.css) : marque, en-tête, menus de l'application
 * d'origine, écran courant dans la zone principale.
 */
/** Titre d'un dialogue ouvert par son adresse (son adresse mise en forme), ou undefined. */
function titreDeDialogue(route: string): string | undefined {
  if (!(route in DIALOGUES)) return undefined;
  const mots = route.replace(/-/g, ' ');
  return mots.charAt(0).toUpperCase() + mots.slice(1);
}

export default function App() {
  const route = useRoute(START);
  const dialogues = useDialogues();
  const current = MODULES.flatMap((module) => module.screens).find((screen) => screen.route === route);
  const designSystem = route === DESIGN_SYSTEM;
  // Design system (#/design-system) : page du socle, hors menu métier. Une fiche ou une modale a
  // aussi son adresse (#/<dialogue>) : un lien direct l'ouvre, au lieu d'« Écran introuvable ».
  const Screen = designSystem ? PageDesignSystem : (current?.component ?? DIALOGUES[route]);
  const title = designSystem ? 'Design system' : (current?.title ?? titreDeDialogue(route));
  return (
    <div className="app">
      <a className="app__brand" href={`#/${START}`}>
        <span className="app__logo">{PROJECT.charAt(0)}</span>
        {PROJECT}
      </a>
      <header className="app__header">
        <span className="app__header-title">{title ?? ''}</span>
      </header>
      <nav className="app__nav" aria-label="Menu principal">
        {MENU.map((group) => (
          <div key={group.name} className="app__nav-group">
            <span className="app__nav-title">{group.name}</span>
            {group.items.map((item) => (
              <a key={item.route} href={`#/${item.route}`} className={item.route === route ? 'is-active' : undefined}>
                {item.title}
              </a>
            ))}
          </div>
        ))}
      </nav>
      <main className="app__main">{Screen ? <Screen /> : <p>Écran introuvable.</p>}</main>
      {dialogues.map((cle, rang) => {
        const Dialogue = DIALOGUES[cle];
        return Dialogue ? <Dialogue key={`${cle}-${rang}`} /> : null;
      })}
    </div>
  );
}
