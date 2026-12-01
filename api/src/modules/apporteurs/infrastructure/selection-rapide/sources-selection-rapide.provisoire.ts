import { BusinessError } from '../../../../core/errors/business-error';
import { SelectionRapideSourcesPort } from '../../application/ports/selection-rapide-sources.port';
import { Cccavet4Repository } from '../../application/ports/cccavet4.repository';
import type { AdressesEmailApporteur, LigneRattachee } from '../../domain/selection-rapide';

/** Message de la cible (absent de l'origine) : lecture dont la surface du propriétaire n'est pas encore livrée. */
export function messageCritereIndisponible(libelle: string): string {
  return `Sélection rapide : « ${libelle} » n’est pas encore disponible.`;
}

function indisponible(libelle: string): never {
  throw new BusinessError('not_implemented', messageCritereIndisponible(libelle));
}

/** Lignes de CCCAVET4 rattachées à un apporteur (IDAPPORTEURS renseigné). */
export function lignesDeRib(lignes: ReadonlyArray<{ IDCCCAVET4?: number | string; IDAPPORTEURS?: number | string | null }>): LigneRattachee[] {
  return lignes
    .filter((ligne) => ligne.IDCCCAVET4 !== undefined && ligne.IDAPPORTEURS !== undefined && ligne.IDAPPORTEURS !== null)
    .map((ligne) => ({ id: Number(ligne.IDCCCAVET4), idApporteur: Number(ligne.IDAPPORTEURS) }));
}

/**
 * Adaptateur provisoire du port SelectionRapideSourcesPort.
 * CCCAVET4 (table du lot) est lue par son dépôt. Les autres lectures attendent la surface `public/` de leur
 * propriétaire (DEC-31) et sont refusées en 501 sans lire la table d'un autre module (règle `modules-isoles`) :
 * - APPORTEURS (tous les apporteurs, liaisons d'intégrité interdite, adresses e-mail) et DECLARATION_RECOLTE : L10 ;
 * - PARTS_HISTORIQUE_MVT : tranche « parts » de L16 (DEC-31) ;
 * - SV8_VOLUME et APPORTS : leurs lots propriétaires ;
 * - campagne en cours (Variables.nCampagneEnCours) : socle (question au lead back).
 * À reprendre : EmailVérifieAdresse — fonction native de l'origine dont les règles exactes ne sont pas dans l'espace ;
 * aucun équivalent n'est choisi ici (question posée), la lecture des adresses étant de toute façon indisponible.
 * Quand une surface sera livrée, remplacer la méthode correspondante par son appel (apporteurs.module.ts).
 */
export class SourcesSelectionRapideProvisoires extends SelectionRapideSourcesPort {
  constructor(private readonly cccavet4: Cccavet4Repository) {
    super();
  }

  async apporteurs(): Promise<number[]> {
    return indisponible('Apporteurs');
  }

  async apporteursNonSupprimables(): Promise<number[]> {
    return indisponible('Peut être supprimé');
  }

  async adressesEmail(): Promise<AdressesEmailApporteur[]> {
    return indisponible('E-mail');
  }

  estAdresseEmailValide(): boolean {
    return indisponible('E-mail');
  }

  async campagneEnCours(): Promise<number> {
    return indisponible('Campagne en cours');
  }

  async mouvementsDeParts(): Promise<LigneRattachee[]> {
    return indisponible('Historique parts sociales');
  }

  async apporteursAvecParts(): Promise<number[]> {
    return indisponible('Possède des parts');
  }

  async apporteursAvecDeclaration(): Promise<number[]> {
    return indisponible('Possède une DR');
  }

  async apporteursAvecSv8(): Promise<number[]> {
    return indisponible('Possède du SV8');
  }

  async apports(): Promise<LigneRattachee[]> {
    return indisponible('Apports');
  }

  async apporteursAvecApports(): Promise<number[]> {
    return indisponible('Possède des apports n-1');
  }

  async ribs(): Promise<LigneRattachee[]> {
    return lignesDeRib(await this.cccavet4.findAll());
  }
}
