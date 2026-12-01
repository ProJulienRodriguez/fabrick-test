// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer, useValeursDialogue } from '../../../shared/router';

import { DialogueSelection } from '../../../shared/ui';

/**
 * Écran d'origine Choix imprimante (« Choix imprimante »), lot L20 — Dialogues communs.
 * Source : docs/origine/fen_choix_imprimante.md.
 *
 * Ouverture : `Choix imprimante(sValeur)` ; l'appelant (Paramètres, Selecteur_Repertoire) passe la
 * valeur courante dans `valeurs.sValeur`.
 *
 * Fin d'initialisation : la liste reçoit `iListeImprimante()` (imprimantes du poste), la valeur reçue est
 * sélectionnée si elle y figure (`ListeCherche` / `ListeSelectPlus`) et sert de valeur renvoyée par défaut.
 * Équivalent web : le navigateur ne donne pas la liste des imprimantes du poste (le choix de l'imprimante se
 * fait dans la fenêtre d'impression du navigateur) ; la liste présente donc la valeur reçue, seule connue.
 *
 * Liste_Param (événement 66050, choix d'une ligne) : renvoie la valeur affichée et ferme.
 * Fermeture : si rien n'a été renvoyé et que sValeur n'est pas vide, sValeur est renvoyée.
 */
export default function ChoixImprimante() {
  const ouverture = useValeursDialogue();
  const sValeur = typeof ouverture.sValeur === 'string' ? ouverture.sValeur : '';
  const lignes = sValeur === '' ? [] : [{ imprimante: sValeur }];
  // ListeCherche(Liste_Param, sValeur) <> 0 → ListeSelectPlus
  const [selection, setSelection] = useState<number[]>(lignes.length > 0 ? [0] : []);

  function choisir(rangs: number[]) {
    setSelection(rangs);
    const ligne = rangs.length > 0 ? lignes[rangs[0]] : undefined;
    // Choix imprimante..ValeurRenvoyée = Liste_Param..ValeurAffichée ; ferme(MaFenêtre)
    if (ligne) fermer(ligne.imprimante);
  }

  // Fermeture : ValeurRenvoyée = "" et sValeur <> "" → ValeurRenvoyée = sValeur (sinon la valeur initiale, sValeur).
  const fermerFenetre = () => fermer(sValeur);

  return (
    <DialogueSelection
      ecran={"choix-imprimante"}
      titre={"Choix imprimante"}
      colonnes={[{ nom: 'imprimante', libelle: 'Imprimante' }]}
      lignes={lignes}
      selection={selection}
      onSelection={choisir}
      actions={[{ nom: 'Fermer', libelle: 'Fermer', onClick: fermerFenetre }]}
      onFermer={fermerFenetre}
    />
  );
}
