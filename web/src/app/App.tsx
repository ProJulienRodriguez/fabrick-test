import { PageDesignSystem } from '../shared/ds';
import { DialogueCourant, useDialogues, useRoute } from '../shared/router';
import { LienEvitement } from '../shared/ui';
import MenuPrincipal from './MenuPrincipal';
import { DESIGN_SYSTEM, DIALOGUES, MODULES, START } from './routes';

const PROJECT = 'ClientX';

/** Titre d'un dialogue ouvert par son adresse (son adresse mise en forme), ou undefined. */
function titreDeDialogue(route: string): string | undefined {
  if (!(route in DIALOGUES)) return undefined;
  const mots = route.replace(/-/g, ' ');
  return mots.charAt(0).toUpperCase() + mots.slice(1);
}

/**
 * Cadre de l'application, celui retenu dans Concevoir (docs/design-system-cadre.html, classes du kit) :
 * lien d'évitement, marque, en-tête, menu latéral, écran courant dans `main#contenu`, dialogues ouverts
 * par-dessus. Un écran ne recrée aucun de ces éléments.
 */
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
      <LienEvitement />
      <div className="app__brand">
        <a href={`#/${START}`} aria-label={`${PROJECT}, écran principal`}>
          <span className="app__logo" aria-hidden="true">
            {PROJECT.charAt(0)}
          </span>
          {PROJECT}
        </a>
      </div>
      <header className="app__header">
        <span className="app__header-title">{title ?? ''}</span>
        {/*
          À reprendre : recherche globale (« Rechercher dans ClientX »), notifications et utilisateur
          connecté du cadre retenu : aucune spécification ne dit ce que la recherche parcourt, et
          l'utilisateur connecté vient de la session du lot L19 (Connexion).
        */}
      </header>
      <MenuPrincipal route={route} />
      <main className="app__main" id="contenu">
        {Screen ? <Screen /> : <p>Écran introuvable.</p>}
      </main>
      {dialogues.map((ouvert, rang) => {
        const Dialogue = DIALOGUES[ouvert.route];
        return Dialogue ? (
          <DialogueCourant.Provider key={`${ouvert.route}-${rang}`} value={ouvert.valeurs}>
            <Dialogue />
          </DialogueCourant.Provider>
        ) : null;
      })}
    </div>
  );
}
