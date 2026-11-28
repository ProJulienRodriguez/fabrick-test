import { useEffect, useId, useRef, type ReactNode } from 'react';

interface Props {
  titre: string;
  /** Icône du kit (`i-alert`, `i-edit`…), dans une bulle de ce ton. */
  icone?: string;
  ton?: 'info' | 'warning' | 'danger' | 'success';
  /** Échap ou fermeture : comme « Annuler » ou « Non ». */
  onFermer: () => void;
  /** Boutons du pied du dialogue. */
  actions: ReactNode;
  children?: ReactNode;
}

/** Dialogue modal du kit (`<dialog>`, classes `.dialog`) : la base de tous les dialogues. */
export default function Dialogue({ titre, icone, ton = 'info', onFermer, actions, children }: Readonly<Props>) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitre = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={idTitre}
      onCancel={(event) => {
        event.preventDefault();
        onFermer();
      }}
    >
      <div className="dialog__header">
        {icone && (
          <span className={`bubble bubble--${ton}`} aria-hidden="true">
            <i className={`icon ${icone}`}></i>
          </span>
        )}
        <h2 id={idTitre} className="card__title">
          {titre}
        </h2>
      </div>
      {children && <div className="dialog__body">{children}</div>}
      <div className="dialog__footer">{actions}</div>
    </dialog>
  );
}
