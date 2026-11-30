import type { TypesPrefacture } from '../domain/rules/controle-prefacture';

/** Jeton d'injection des valeurs de Cl_Prefacture_Entete::nTypeFacture_* (colonne PREFACTURES_ENTETES.TYPE). */
export const TYPES_PREFACTURE = Symbol('TYPES_PREFACTURE');

/**
 * Valeurs de Cl_Prefacture_Entete::nTypeFacture_* (seul endroit où elles sont définies) :
 * - collecte = 1, apport = 2, manuel = 3 : Selections.Renvoyer_SQL_ListeSelection décode PREFACTURES_ENTETES.TYPE par
 *   DECODE(TYPE, 1, 'Collecte', 2, 'Apport', 3, 'Manuel') (docs/origine/procedures-7.md l. 426 et l. 969) ;
 * - regroupement = 4 : HYPOTHÈSE du référent (DECISIONS.md), aucune source ; valeur suivante dans l'ordre de
 *   Genere_Num_Prefacture (docs/origine/procedures-4.md l. 2335-2348). Le type est écrit en base par
 *   Génération des préfactures (docs/origine/fen_generation_prefactures.md l. 1096 et 1147), mais le DECODE d'origine
 *   ne lui donne aucun libellé. À confirmer sur Cl_Prefacture_Entete.wdc.
 */
export const TYPES_PREFACTURE_D_ORIGINE: TypesPrefacture | null = { collecte: 1, apport: 2, manuel: 3, regroupement: 4 };

/** Message de la cible (absent de l'origine) : constantes de type absentes de la configuration du module. */
export const MESSAGE_TYPES_PREFACTURE_INCONNUS = 'Les types de préfacture ne sont pas encore paramétrés : contrôle impossible.';
