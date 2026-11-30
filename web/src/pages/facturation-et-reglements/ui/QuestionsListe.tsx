import { Bouton } from '../../../shared/ds';
import { Dialogue, Message, QuestionOuiNon } from '../../../shared/ui';
import { QUESTION_SUPPRESSION, type QuestionLongueEnCours } from '../model/liste';

interface Props {
  longue: QuestionLongueEnCours | null;
  onFermerLongue: () => void;
  aSupprimer: number[] | null;
  onSupprimer: () => void;
  onNePasSupprimer: () => void;
}

/**
 * Questions du modèle de liste : [FR-R53] « Passer » / « Ne pas passer » avant d'ouvrir beaucoup de fiches, et la
 * confirmation de suppression (Supprimer, `Dialogue("%1", sMessage, sVerbeConfirmation)`).
 */
export default function QuestionsListe({ longue, onFermerLongue, aSupprimer, onSupprimer, onNePasSupprimer }: Readonly<Props>) {
  return (
    <>
      {longue && (
        <Dialogue
          titre={longue.action}
          icone="i-alert"
          ton="warning"
          onFermer={onFermerLongue}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={onFermerLongue}>
                Ne pas passer
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  onFermerLongue();
                  longue.onPasser();
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          <Message texte={longue.texte} ton="avertissement" />
        </Dialogue>
      )}
      {aSupprimer && <QuestionOuiNon question={QUESTION_SUPPRESSION} danger onOui={onSupprimer} onNon={onNePasSupprimer} />}
    </>
  );
}
