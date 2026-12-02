import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Appliquer la bonification de degré › Valider : clBonificationsApports.ValiderBonif (docs/origine/procedures.md
 * l. 612-722), clApporteurBonif.BonifAAppliquer et ADesRepartitions (docs/origine/procedures-3.md l. 2191-2225).
 */

/** Apporteur à bonifier, tel que l'écran l'a calculé (Appliquer_Bonif et CalculerTotaux absents de docs/origine). */
export interface ApporteurBonif {
  codeApporteur?: string;
  raisonSociale?: string;
  alcpTotal: number;
  alcpBonif: number;
  degreMoyen?: number;
  degreBonifMoyen?: number;
}

/** BonifAAppliquer : renvoyer rALCPTotal <> rALCPBonif. */
export function bonifAAppliquer(apporteur: ApporteurBonif): boolean {
  return apporteur.alcpTotal !== apporteur.alcpBonif;
}

/** [COM-R42] tabApporteursBonif..Occurrence <= 0 → info « Aucune bonification à appliquer », renvoyer faux. */
export const MESSAGE_AUCUNE_BONIFICATION = 'Aucune bonification à appliquer';

export function verifierBonificationsAAppliquer(nombreApporteurs: number): void {
  if (nombreApporteurs <= 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_BONIFICATION);
}

/** [COM-R43] ouinon("Appliquer les bonifications à " + N + " apporteurs, sur " + M + " apports?"). */
export function questionBonification(nombreApporteurs: number, nombreApports: number): string {
  return `Appliquer les bonifications à ${nombreApporteurs} apporteurs, sur ${nombreApports} apports?`;
}

export function exigerConfirmationBonification(confirme: boolean, nombreApporteurs: number, nombreApports: number): void {
  exigerConfirmation(confirme, questionBonification(nombreApporteurs, nombreApports));
}

/** Apport d'un apporteur (clApportBonif) : analyse et répartition. */
export interface ApportBonif {
  FLAGANALYSE?: boolean | null;
  ID_REPARTION?: number | string | null;
}

/**
 * [COM-R46] ADesRepartitions : liste vide → Faux ; sinon tri sur « m_FLAGANALYSE;-m_ID_REPARTION » (analyse croissante,
 * répartition décroissante) et le premier doit être non analysé avec une répartition non nulle.
 */
export function aDesRepartitions(apports: readonly ApportBonif[]): boolean {
  if (apports.length === 0) return false;
  let premier = apports[0];
  for (const apport of apports) {
    const analyse = Number(apport.FLAGANALYSE === true) - Number(premier.FLAGANALYSE === true);
    if (analyse < 0 || (analyse === 0 && Number(apport.ID_REPARTION ?? 0) > Number(premier.ID_REPARTION ?? 0))) premier = apport;
  }
  return premier.FLAGANALYSE !== true && Number(premier.ID_REPARTION ?? 0) !== 0;
}

/** Arrondi(x, 2). */
const arrondi2 = (x: number): number => Math.round(x * 100) / 100;

/** Ligne « Bonifications appliquées » du compte rendu (niveau 1, l. 699-703). */
export function messageBonificationAppliquee(a: ApporteurBonif): string {
  return (
    `${a.codeApporteur ?? ''} -${a.raisonSociale ?? ''}\n` +
    `Alc. P. de ${a.alcpTotal} à ${a.alcpBonif}\n` +
    `D° moyen de ${arrondi2(a.degreMoyen ?? 0)} à ${arrondi2(a.degreBonifMoyen ?? 0)}`
  );
}

/** Ligne « Répartitions à refaire » du compte rendu (niveau 2, l. 704-707). */
export function messageRepartitionARefaire(a: ApporteurBonif): string {
  return `${a.codeApporteur ?? ''} -${a.raisonSociale ?? ''}`;
}

/** Ligne d'historique écrite pour un apport bonifié (l. 678-685). */
export function ligneHistorique(
  apport: { IDAPPORTS?: number | string | null; DEGRE?: number | string | null; ALCP?: number | string | null },
  degreBonif: number,
  alcpApres: number | string | null | undefined,
  precedente: number | string | undefined,
  maintenant: Date,
): {
  DegreAvant: number;
  DegreApres: number;
  ALCPAvant: number;
  ALCPApres: number;
  IDAPPORTS: number;
  IDHISTO_BONIFICATION_PRECEDENTE: number | undefined;
  DateHeureBonif: string;
} {
  return {
    DegreAvant: Number(apport.DEGRE ?? 0),
    DegreApres: degreBonif,
    ALCPAvant: Number(apport.ALCP ?? 0),
    ALCPApres: Number(alcpApres ?? 0),
    IDAPPORTS: Number(apport.IDAPPORTS),
    // nIdHistoBonifPrecedente = 0 sans historique : lien « aucun », NULL en base (ADR-03).
    IDHISTO_BONIFICATION_PRECEDENTE: precedente === undefined ? undefined : Number(precedente),
    DateHeureBonif: maintenant.toISOString(),
  };
}

/** Message de la cible (l'origine annule sans message, l. 692-694) : apport disparu pendant la bonification. */
export function messageApportIntrouvable(idApport: number | string): string {
  return `Bonification annulée : l'apport ${idApport} est introuvable.`;
}
