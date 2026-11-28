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

/** Question Oui/Non d'origine. Boutons `data-testid` BTN_Oui / BTN_Non, attendus par la recette. */
export default function QuestionOuiNon({ question, detail, onOui, onNon, danger = false }: Readonly<Props>) {
  return (
    <Dialogue
      titre={question}
      icone="i-alert"
      ton="warning"
      onFermer={onNon}
      actions={
        <>
          <button type="button" className="btn btn--ghost" data-testid="BTN_Non" autoFocus onClick={onNon}>
            Non
          </button>
          <button type="button" className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`} data-testid="BTN_Oui" onClick={onOui}>
            Oui
          </button>
        </>
      }
    >
      {detail && <p>{detail}</p>}
    </Dialogue>
  );
}
