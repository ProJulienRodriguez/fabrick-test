import { Bouton } from '../ds';
import Dialogue from './Dialogue';

interface Props {
  /** Texte d'origine de la question (`OuiNon` de WinDev). */
  question: string;
  /** Précision sous la question (lignes suivantes du `OuiNon` d'origine). */
  detail?: string;
  onOui: () => void;
  onNon: () => void;
  /** « Oui » détruit ou efface (suppression, remise à zéro) : bouton de danger. */
  danger?: boolean;
}

/** Question Oui/Non d'origine : « Non » a le focus (Échap vaut « Non »), « Oui » en principal ou en danger. */
export default function QuestionOuiNon({ question, detail, onOui, onNon, danger = false }: Readonly<Props>) {
  return (
    <Dialogue
      titre={question}
      icone="i-alert"
      ton="warning"
      onFermer={onNon}
      actions={
        <>
          <Bouton variante="fantome" autoFocus onClick={onNon}>
            Non
          </Bouton>
          <Bouton variante={danger ? 'danger' : 'principal'} onClick={onOui}>
            Oui
          </Bouton>
        </>
      }
    >
      {detail && <p>{detail}</p>}
    </Dialogue>
  );
}
