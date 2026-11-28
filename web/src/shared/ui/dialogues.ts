import type { ReactNode } from 'react';

/** Bouton du pied d'un dialogue : `data-testid` = bouton d'origine (attendu par la recette). */
export interface ActionDialogue {
  nom: string;
  libelle: string;
  principal?: boolean;
  danger?: boolean;
  onClick: () => void;
}

/** Champ d'un dialogue : `data-testid` = champ d'origine. */
export interface ChampDialogue {
  nom: string;
  libelle: string;
  type?: 'texte' | 'nombre' | 'date' | 'case' | 'liste';
  options?: string[];
}

/** Ce que partagent tous les organismes de dialogue. */
export interface BaseDialogue {
  /** Fenêtre d'origine (`data-ecran`). */
  ecran: string;
  titre: string;
  actions: ActionDialogue[];
  onFermer: () => void;
  /** Message de l'écran (erreur de l'API, « Enregistré. »). */
  message?: string;
  /** Ce que l'organisme ne prévoit pas (à placer par l'agent front). */
  children?: ReactNode;
}
