import type { ReactNode } from 'react';

interface Props {
  titre: string;
  sousTitre?: string;
  /** Valeur clé de l'écran (volume, montant, campagne), au corps du titre. */
  valeur?: ReactNode;
  /** Boutons d'action de l'écran, à droite du titre. */
  actions?: ReactNode;
}

/** En-tête d'un écran : titre `h1` de la fenêtre d'origine, sous-titre, valeur clé et actions (`.page-header`). */
export default function EnTetePage({ titre, sousTitre, valeur, actions }: Readonly<Props>) {
  return (
    <div className="page-header">
      <div>
        <h1 className="page-title">{titre}</h1>
        {sousTitre && <p className="page-subtitle">{sousTitre}</p>}
      </div>
      {valeur !== undefined && <strong className="amount">{valeur}</strong>}
      {actions && <div className="btn-group">{actions}</div>}
    </div>
  );
}
