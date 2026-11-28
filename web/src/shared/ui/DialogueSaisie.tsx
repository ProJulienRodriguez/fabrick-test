import { useId, useState } from 'react';
import Dialogue from './Dialogue';

interface Props {
  titre: string;
  /** Texte d'origine de la saisie (`Saisie` de WinDev). */
  texte: string;
  etiquette: string;
  valeurInitiale?: string;
  onValider: (valeur: string) => void;
  onAnnuler: () => void;
}

/** Saisie d'une valeur dans un dialogue : champ prérempli, « Valider » ou « Annuler ». */
export default function DialogueSaisie({ titre, texte, etiquette, valeurInitiale = '', onValider, onAnnuler }: Readonly<Props>) {
  const [valeur, setValeur] = useState(valeurInitiale);
  const idChamp = useId();
  return (
    <Dialogue
      titre={titre}
      icone="i-edit"
      onFermer={onAnnuler}
      actions={
        <>
          <button type="button" className="btn btn--ghost" data-testid="BTN_Annuler" onClick={onAnnuler}>
            Annuler
          </button>
          <button type="button" className="btn btn--primary" data-testid="BTN_Valider" onClick={() => onValider(valeur)}>
            Valider
          </button>
        </>
      }
    >
      <p>{texte}</p>
      <div className="field">
        <label htmlFor={idChamp}>{etiquette}</label>
        <input id={idChamp} type="text" value={valeur} autoFocus onChange={(event) => setValeur(event.target.value)} />
      </div>
    </Dialogue>
  );
}
