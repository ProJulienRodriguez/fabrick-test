/*
 * Cl_Prefacture_Entete.Charge_Prefacture(nIDPREFACTURES_ENTETES, bBloqueOp = Vrai) (docs/origine/procedures.md
 * l. 671-748) : avec bBloqueOp, la préfacture est lue avec blocage en écriture (HLitRecherchePremier(…, hBlocageEcriture)) ;
 * le blocage tenu par un autre poste (hErreurBlocage) ou une préfacture absente fait échouer le chargement.
 * Le passage en factures « CO-FA-02 » appelle Charge_Prefacture(nIDPREFACTURES_ENTETES) avec bBloqueOp = Vrai
 * (docs/origine/procedures-4.md l. 223) ; la fiche l'appelle avec Faux (docs/origine/fiche_prefactures_entetes.md l. 336).
 * Le blocage de l'origine devient le verrou nommé commun du cœur (VerrouPort), pris par le service.
 */

/** Nom du verrou commun d'une préfacture : le fichier et l'enregistrement bloqués par l'origine. */
export function nomVerrouPrefacture(idPrefacture: number): string {
  return `PREFACTURES_ENTETES/${idPrefacture}`;
}

/**
 * Pas de message à l'origine (Charge_Prefacture renvoie Faux sans rien afficher) : phrase courte de la cible, signalée
 * dans le rapport du lot. Elle suit le format des rejets du passage en factures ([COM-R203]).
 */
export const MESSAGE_PREFACTURE_BLOQUEE = 'Préfacture en cours de traitement sur un autre poste';

/**
 * [COM-R304] SI bBloqueOp ET PAS bLectureOK → Charge_Prefacture renvoie Faux (bLectureOK = PAS hErreurBlocage() ET HTrouve)
 * [COM-R305] SI PAS (bBloqueOp) ET PAS HLitRecherchePremier(PREFACTURES_ENTETES, …) → Charge_Prefacture renvoie Faux
 */
export function prefactureChargee(bloqueOp: boolean, verrouObtenu: boolean, trouvee: boolean): boolean {
  if (bloqueOp) return verrouObtenu && trouvee;
  return trouvee;
}

/** Rejet du passage en factures pour une préfacture qui n'a pas pu être chargée ([COM-R304]) ; aucun sinon. */
export function rejetsDeChargement(numero: string, chargee: boolean): string[] {
  return chargee ? [] : [`Préfacture N ° ${numero}\n${MESSAGE_PREFACTURE_BLOQUEE}`];
}
