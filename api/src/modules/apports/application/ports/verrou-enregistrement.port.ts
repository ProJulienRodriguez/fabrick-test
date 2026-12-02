/**
 * Blocage d'un enregistrement (Bloque_Enregistrement / ZRechercheAvecBlocage / DeBloque_Enregistrement) : un seul poste
 * modifie une ligne à la fois. Port du module en attendant la convention commune demandée au lead back (cœur de l'API) ;
 * adaptateur actuel : verrou nommé du cœur « <TABLE>:<id> » (infrastructure/verrou-enregistrement.ts).
 */
export abstract class VerrouEnregistrementPort {
  /** Vrai si la ligne est bloquée pour ce traitement ; faux, sans attendre, si un autre poste la tient. */
  abstract bloquer(table: string, id: string): Promise<boolean>;
  /** Rend la ligne ; sans effet si elle n'est pas tenue par ce traitement. */
  abstract debloquer(table: string, id: string): Promise<void>;
}
