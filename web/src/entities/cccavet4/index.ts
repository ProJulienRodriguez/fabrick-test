/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Cccavet4, PageCccavet4, RibDuBban } from './model/cccavet4';
export type { CompteurEnsemble, CritereOuiNon, DemandeSelectionRapide, ResultatSelectionRapide, SelectionDeLignes } from './model/selection-rapide';
export { cccavet4Gateway, type Cccavet4Gateway } from './api/cccavet4.gateway';
