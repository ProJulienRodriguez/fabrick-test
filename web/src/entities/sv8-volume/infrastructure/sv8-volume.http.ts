import { http } from '../../../shared/api';
import type { Sv8Volume } from '../model/sv8-volume';
import type { DetailSv8, LigneSv8, ResultatChangementZone, TauxSv8 } from '../model/saisie-sv8';
import type { Sv8VolumeGateway } from '../api/sv8-volume.gateway';

/**
 * Début de la question d'origine de RAZ_SV8_APPORTEUR (docs/origine/zi_dr_sv8.md l. 248), rendue en 409
 * `confirmation_requise`. Le client HTTP du socle ne transmet que le message : la question se reconnaît à son texte.
 */
const QUESTION_REINITIALISATION = 'Confirmez-vous la réinitialisation du SV8 sur la zone : ';

/** Adaptateur HTTP du port : ressource /sv8_volume de l'API. */
export const sv8VolumeHttp: Sv8VolumeGateway = {
  list: () => http.get<Sv8Volume[]>("/sv8_volume"),
  create: (input) => http.post<Sv8Volume>("/sv8_volume", input),
  update: (id, input) => http.put<Sv8Volume>(`/sv8_volume/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sv8_volume/${encodeURIComponent(id)}`),
  voir: (IDAPPORTEURS, CAMPAGNE) => http.post<DetailSv8>('/sv8_volume/voir', { IDAPPORTEURS, CAMPAGNE }),
  changerZone: async (IDAPPORTEURS, CAMPAGNE, IDZONE_VITICOLE, confirme) => {
    try {
      const detail = await http.post<DetailSv8>('/sv8_volume/zone', { IDAPPORTEURS, CAMPAGNE, IDZONE_VITICOLE, confirme });
      return { statut: 'fait', detail } satisfies ResultatChangementZone;
    } catch (cause) {
      if (cause instanceof Error && cause.message.startsWith(QUESTION_REINITIALISATION)) {
        return { statut: 'confirmation_requise', question: cause.message } satisfies ResultatChangementZone;
      }
      throw cause;
    }
  },
  enregistrerSaisie: (saisie) => http.post<LigneSv8>('/sv8_volume/saisie', saisie),
  taux: ({ IDZONE_VITICOLE, IDSV8_PRODUIT, HLPRO, TAUX, ALCLIV }) => {
    const query = new URLSearchParams({
      IDZONE_VITICOLE: String(IDZONE_VITICOLE),
      IDSV8_PRODUIT: String(IDSV8_PRODUIT),
      HLPRO,
      TAUX,
      ALCLIV,
    });
    return http.get<TauxSv8>(`/sv8_volume/taux?${query.toString()}`);
  },
};
