import { useId, useState } from 'react';
import { Bouton } from '../ds';
import Dialogue from './Dialogue';

interface Props {
  titre: string;
  /** Texte d'origine de la saisie (`Saisie` de WinDev). */
  texte: string;
  etiquette: string;
  valeurInitiale?: string;
  /** Saisie masquée (mot de passe) : les caractères ne s'affichent pas. */
  masque?: boolean;
  onValider: (valeur: string) => void;
  onAnnuler: () => void;
}

/** Saisie d'une valeur dans un dialogue : champ prérempli (ou masqué), « Valider » ou « Annuler ». */
export default function DialogueSaisie({ titre, texte, etiquette, valeurInitiale = '', masque = false, onValider, onAnnuler }: Readonly<Props>) {
  const [valeur, setValeur] = useState(valeurInitiale);
  const idChamp = useId();
  return (
    <Dialogue
      titre={titre}
      icone={masque ? 'i-lock' : 'i-edit'}
      onFermer={onAnnuler}
      actions={
        <>
          <Bouton variante="fantome" onClick={onAnnuler}>
            Annuler
          </Bouton>
          <Bouton variante="principal" onClick={() => onValider(valeur)}>
            Valider
          </Bouton>
        </>
      }
    >
      <p>{texte}</p>
      <div className="field">
        <label htmlFor={idChamp}>{etiquette}</label>
        <input
          id={idChamp}
          type={masque ? 'password' : 'text'}
          autoComplete={masque ? 'current-password' : undefined}
          value={valeur}
          autoFocus
          onChange={(event) => setValeur(event.target.value)}
        />
      </div>
    </Dialogue>
  );
}
