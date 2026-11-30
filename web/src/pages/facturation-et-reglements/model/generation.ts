/*
 * Feux de la génération des préfactures (Génération des préfactures.controles_champs,
 * docs/origine/fen_generation_prefactures.md l. 197-264) : contrôles de la saisie, sans lecture de données.
 */

/** Type de génération (nType_generation, Onglet_Selection) : 1 collectes, 2 apports. */
export type TypeGeneration = 1 | 2;

export interface SaisieGeneration {
  type: TypeGeneration;
  /** Produit de paiement choisi (Combo_MC) et son paramétrage du montant (PRODUITS_PAIEMENT.PARAM_MONTANT). */
  idProduit?: number;
  paramMontantProduit?: number;
  dateGeneration: string;
  dateReglement: string;
  idTypeApport?: number;
  idSite?: number;
  /** Paramètre Dossier[Options] / ComptabilitéParSIte = "1". */
  comptaParSite: boolean;
  /** bVisuOK : « Visualiser » a été lancé. */
  visuOk: boolean;
  /** COL_ValEtat des préfactures visualisées : 0 correcte, 1 alerte, 2 erreur. */
  etats: number[];
}

export interface FeuGeneration {
  cle: string;
  /** 2 rouge, 1 orange. */
  niveau: 1 | 2;
  message: string;
  /** Feu rouge que « Déverrouiller les erreurs bloquantes » rend non bloquant. */
  debrayable?: boolean;
}

/** DateValide : une date AAAA-MM-JJ du calendrier. */
export function dateValide(valeur: string): boolean {
  const jour = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valeur);
  if (!jour) return false;
  const [annee, mois, quantieme] = [Number(jour[1]), Number(jour[2]), Number(jour[3])];
  if (mois < 1 || mois > 12 || quantieme < 1) return false;
  const joursDuMois = [31, annee % 4 === 0 && (annee % 100 !== 0 || annee % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return quantieme <= joursDuMois[mois - 1];
}

/** Cas 1, collectes (l. 205-220). */
function feuxCollectes(s: SaisieGeneration): FeuGeneration[] {
  const feux: FeuGeneration[] = [];
  if ((s.idProduit ?? 0) < 1) {
    feux.push({ cle: 'PRODUIT_PAIEMENT_MANQUANT', niveau: 2, message: 'Produit de paiement non sélectionné' });
  } else if (s.paramMontantProduit === 2) {
    feux.push({
      cle: 'PRODUIT_PAIEMENT_PARAM_MONTANT',
      niveau: 1,
      message: "Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur",
    });
  }
  if (!dateValide(s.dateGeneration)) feux.push({ cle: 'DATE_MANQUANT', niveau: 2, message: 'Date de génération non sélectionnée' });
  if (!dateValide(s.dateReglement)) feux.push({ cle: 'DATE_REGLEMENT_MANQUANT', niveau: 2, message: 'Date de règlement non sélectionnée' });
  return feux;
}

/** Cas 2, apports (l. 226-236). */
function feuxApports(s: SaisieGeneration): FeuGeneration[] {
  const feux: FeuGeneration[] = [];
  if (!dateValide(s.dateGeneration)) feux.push({ cle: 'DATE_MANQUANT', niveau: 2, message: 'Date de génération non sélectionnée' });
  if ((s.idTypeApport ?? 0) < 1) feux.push({ cle: 'TYPE_APPORT_MANQUANT', niveau: 2, message: "Type d'apport non sélectionné" });
  if ((s.idSite ?? 0) < 1 && s.comptaParSite) feux.push({ cle: 'SITE_APPORT_MANQUANT', niveau: 2, message: "Site d'apport non sélectionné" });
  return feux;
}

/** Préfactures visualisées (l. 243-260). */
function feuxVisualisation(s: SaisieGeneration): FeuGeneration[] {
  if (!s.visuOk) return [{ cle: 'VISU_MANQUANT', niveau: 2, message: 'Visualisation des préfactures non lancée' }];
  if (s.etats.length === 0) return [{ cle: 'PREFACTURE_MANQUANT', niveau: 2, message: 'Aucune préfacture à générer' }];
  if (!s.etats.includes(2)) return [];
  if (!s.etats.includes(0) && !s.etats.includes(1)) return [{ cle: 'PREFACTURE_TOUT_ERREUR', niveau: 2, message: 'Toutes les préfactures sont en erreur' }];
  return [{ cle: 'PREFACTURE_ERREUR', niveau: 2, message: 'Présence de préfactures en erreur', debrayable: true }];
}

/**
 * Controle_Feux(Vrai) après Debloquer_TousFeuxRouge : un feu rouge débrayable (Ajouter_Element(…, Vrai, …), l. 254)
 * ne bloque plus une fois les erreurs déverrouillées.
 */
export function feuxBloquants(feux: FeuGeneration[], deverrouille: boolean): FeuGeneration[] {
  return feux.filter((feu) => feu.niveau === 2 && !(deverrouille && feu.debrayable));
}

/** Feux allumés, dans l'ordre d'origine. */
export function feuxGeneration(s: SaisieGeneration): FeuGeneration[] {
  return [...(s.type === 1 ? feuxCollectes(s) : feuxApports(s)), ...feuxVisualisation(s)];
}

/** Visualiser..Grisé (l. 222 et l. 238) : « Visualiser » n'est possible que si la saisie est complète. */
export function visualisationPossible(s: SaisieGeneration): boolean {
  if (s.type === 1) return (s.idProduit ?? 0) >= 1 && dateValide(s.dateGeneration) && dateValide(s.dateReglement);
  return dateValide(s.dateGeneration) && (s.idTypeApport ?? 0) >= 1 && !((s.idSite ?? 0) < 1 && s.comptaParSite);
}
