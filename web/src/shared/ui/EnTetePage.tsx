import type { ReactNode } from 'react';

interface Props {
  titre: string;
  sousTitre?: string;
  /** Boutons d'action de l'écran, à droite du titre. */
  actions?: ReactNode;
}

/** En-tête d'un écran : titre de la fenêtre d'origine, sous-titre, actions (classes du kit). */
export default function EnTetePage({ titre, sousTitre, actions }: Readonly<Props>) {
  return (
    <div className="page-header">
      <div>
        <h1 className="page-title">{titre}</h1>
        {sousTitre && <p className="page-subtitle">{sousTitre}</p>}
      </div>
      {actions && <div className="btn-group">{actions}</div>}
    </div>
  );
}
