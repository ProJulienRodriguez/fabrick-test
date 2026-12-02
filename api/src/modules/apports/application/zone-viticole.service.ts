import { Injectable } from '@nestjs/common';
import { exigerConfirmationZone, verifierZoneSelectionnee } from '../domain/rules/zone-viticole';
import { ApportsRepository } from './ports/apports.repository';
import { VerrouEnregistrementPort } from './ports/verrou-enregistrement.port';
import type { CompteRenduTraitement } from './supprimer-apports.service';

/** Corps de POST /api/apports/zone-viticole (CONTRAT.md). */
export interface DemandeZoneViticole {
  ids: ReadonlyArray<number | string>;
  IDZONE_VITICOLE: number;
  confirme?: boolean;
}

/**
 * Mise à jour de la zone viticole sur les apports › Valider (Mise à jour de la zone viticole sur les apports.RAD_VALIDE, l. 100-117).
 *
 * Règles d'origine traduites (domain/rules/zone-viticole.ts) :
 * - controles_champs : zone viticole < 1 → « Il faut sélectionner une zone viticole » (feu rouge, Valider grisé).
 * - [APP-R7] confirmation « Valider la modification de la zone viticoles… sauvegarde au préalable. ».
 * - Pour chaque apport : HLitRecherchePremier(…, hBlocageEcriture) ; s'il est bloqué par un autre poste
 *   (VerrouEnregistrementPort), il est sauté sans message ; sinon IDZONE_VITICOLE est modifiée. Apport introuvable : sauté.
 * - À reprendre : feu rouge « Impossible de mettre la nouvelle zone viticole sur l'apport <NUM_APPORT> <CODE_APPORTEUR>
 *   <RAISON_SOCIALE> » quand REQ_ProduitsAutorisesContrat ne rend aucune ligne : SQL de la requête absent de docs/origine.
 */
@Injectable()
export class ZoneViticoleService {
  constructor(
    private readonly repository: ApportsRepository,
    private readonly verrou: VerrouEnregistrementPort,
  ) {}

  async modifier(demande: DemandeZoneViticole): Promise<CompteRenduTraitement> {
    verifierZoneSelectionnee(demande.IDZONE_VITICOLE);
    exigerConfirmationZone(demande.confirme === true);
    let traites = 0;
    for (const id of demande.ids.map(String)) {
      if (!(await this.verrou.bloquer('APPORTS', id))) continue;
      try {
        if (await this.repository.update(id, { IDZONE_VITICOLE: demande.IDZONE_VITICOLE })) traites += 1;
      } finally {
        await this.verrou.debloquer('APPORTS', id);
      }
    }
    return { traites, messages: [] };
  }
}
