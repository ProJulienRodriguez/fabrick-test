interface Props {
  /** Message d'origine (Info, Erreur, Avertissement) ou de l'API, tel quel. */
  texte: string | null | undefined;
  ton?: 'info' | 'succes' | 'avertissement' | 'erreur';
}

const CLASSE = { info: 'notice', succes: 'notice notice--success', avertissement: 'notice notice--warning', erreur: 'notice notice--danger' };

/**
 * Message affiché à l'utilisateur, dans `.message` (la recette l'y cherche) : rien sans texte.
 * Une erreur s'annonce aux lecteurs d'écran (`role="alert"`), le reste poliment (`status`).
 */
export default function Message({ texte, ton = 'info' }: Readonly<Props>) {
  if (!texte) return null;
  return (
    <p className={`message ${CLASSE[ton]}`} role={ton === 'erreur' ? 'alert' : 'status'}>
      {texte}
    </p>
  );
}
