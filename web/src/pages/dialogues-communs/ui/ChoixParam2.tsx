// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useEffect, useMemo, useState } from 'react';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton } from '../../../shared/ds';
import { Dialogue, DialogueSelection } from '../../../shared/ui';
import {
  QUESTION_SUPPRIMER_CHOIX_2,
  fermeAOuverture2,
  lireParametres2,
  rangPreselectionne2,
  retourApresQuestion2,
  retourFermeture,
  valeurChoisie,
} from '../model/choix-param-2';

/**
 * Écran d'origine Choix param 2 (« Choix param 2 »), lot L20 — Dialogues communs.
 * Ouvert par `ouvrir("choix-param-2", { tListe, sValeur, bAutoriseSuppression })` (Recup_Param d'origine,
 * tListe = lignes [affichée, mémorisée]) ; renvoie à l'appelant, par `fermer(valeur)`, la valeur
 * « affichée|mémorisée » choisie (Fen_Choix_Param..ValeurRenvoyée).
 */
export default function ChoixParam2() {
  const valeurs = useValeursDialogue();
  const parametres = useMemo(() => lireParametres2(valeurs), [valeurs]);
  const [selection, setSelection] = useState<number[]>(() => rangPreselectionne2(parametres.tListe, parametres.sValeur));
  const [question, setQuestion] = useState(false);

  // Fin d'initialisation : « SI nNombreLigne=0 ALORS Ferme(Fen_Choix_Param) ».
  useEffect(() => {
    if (fermeAOuverture2(valeurs)) fermer(lireParametres2(valeurs).sValeur);
  }, [valeurs]);

  // Liste_Param (événement 66050) : ValeurRenvoyée = affichée + "|" + mémorisée, puis ferme.
  function choisir(rangs: number[]) {
    setSelection(rangs);
    const rang = rangs[0];
    const ligne = rang === undefined ? undefined : parametres.tListe[rang];
    if (ligne !== undefined) fermer(valeurChoisie(ligne));
  }

  // Fermeture de la fenêtre sans choix : ValeurRenvoyée vaut encore sValeur (fin d'initialisation).
  function fermerSansChoix() {
    const retour = retourFermeture(parametres.sValeur, parametres);
    if (retour === 'question') setQuestion(true);
    else fermer(retour.valeur);
  }

  function repondre(supprimer: boolean) {
    setQuestion(false);
    fermer(retourApresQuestion2(supprimer, parametres.sValeur));
  }

  return (
    <>
      <DialogueSelection
        ecran={"choix-param-2"}
        titre={"Choix param"}
        colonnes={[{ nom: 'valeur', libelle: 'Valeur' }]}
        lignes={parametres.tListe.map((ligne) => ({ valeur: ligne.affichee }))}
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
          titre={QUESTION_SUPPRIMER_CHOIX_2}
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
