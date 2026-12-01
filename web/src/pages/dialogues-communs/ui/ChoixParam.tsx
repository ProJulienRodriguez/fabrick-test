// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useEffect, useMemo, useState } from 'react';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton } from '../../../shared/ds';
import { Dialogue, DialogueSelection } from '../../../shared/ui';
import {
  QUESTION_SUPPRIMER_CHOIX,
  decouperListe,
  fermeAOuverture,
  lireParametres,
  rangPreselectionne,
  retourApresQuestion,
  retourSansChoix,
} from '../model/choix-param';

/**
 * Écran d'origine Choix param (« Choix param »), lot L20 —
 * Dialogues communs. Ouvert par `ouvrir("choix-param", { sListe, sValeur, bAutoriseSuppression })`
 * (Recup_Param d'origine) ; renvoie à l'appelant, par `fermer(valeur)`, la valeur choisie
 * (Fen_Choix_Param..ValeurRenvoyée).
 */
export default function ChoixParam() {
  const valeurs = useValeursDialogue();
  const parametres = useMemo(() => lireParametres(valeurs), [valeurs]);
  const choix = useMemo(() => decouperListe(parametres.sListe), [parametres.sListe]);
  const [selection, setSelection] = useState<number[]>(() => rangPreselectionne(choix, parametres.sValeur));
  const [question, setQuestion] = useState(false);

  // Fin d'initialisation : « si sListe="" alors ferme(Fen_Choix_Param) » (liste transmise vide).
  useEffect(() => {
    if (fermeAOuverture(valeurs)) fermer('');
  }, [valeurs]);

  // Liste_Param (événement 66050) : ValeurRenvoyée = valeur affichée, puis ferme.
  function choisir(rangs: number[]) {
    setSelection(rangs);
    const rang = rangs[0];
    if (rang !== undefined && choix[rang] !== undefined) fermer(choix[rang]);
  }

  // Fermeture de la fenêtre sans choix.
  function fermerSansChoix() {
    const retour = retourSansChoix(parametres);
    if (retour === 'question') setQuestion(true);
    else fermer(retour.valeur);
  }

  function repondre(supprimer: boolean) {
    setQuestion(false);
    fermer(retourApresQuestion(supprimer, parametres.sValeur));
  }

  return (
    <>
      <DialogueSelection
        ecran={"choix-param"}
        titre={"Choix param"}
        colonnes={[{ nom: 'valeur', libelle: 'Valeur' }]}
        lignes={choix.map((valeur) => ({ valeur }))}
        selection={selection}
        onSelection={choisir}
        actions={[
          // Équivalent web de la case de fermeture de la fenêtre d'origine.
          { nom: 'Fermer', libelle: 'Fermer', onClick: fermerSansChoix },
        ]}
        onFermer={fermerSansChoix}
      />
      {question && (
        <Dialogue
          titre={QUESTION_SUPPRIMER_CHOIX}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestion(false)}
          actions={
            <>
              <Bouton variante="danger" onClick={() => repondre(true)}>
                Supprimer
              </Bouton>
              <Bouton variante="fantome" autoFocus onClick={() => repondre(false)}>
                Ne pas supprimer
              </Bouton>
            </>
          }
        />
      )}
    </>
  );
}
