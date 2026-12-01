import { http } from '../../../shared/api';
import type { CompteUtilisateur, GroupeUtilisateurs, ResultatVerrouillage, SysCompteurJDB } from '../model/sys-compteurjdb';
import type { SysCompteurJDBGateway } from '../api/sys-compteurjdb.gateway';

/** Message de la demande de mot de passe (CONTRAT-LOT.md : 409 `autorisation_requise`). */
const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

/** Adaptateur HTTP du port : ressource /sys_compteurjdb de l'API. */
export const sysCompteurJDBHttp: SysCompteurJDBGateway = {
  list: () => http.get<SysCompteurJDB[]>("/sys_compteurjdb"),
  create: (input) => http.post<SysCompteurJDB>("/sys_compteurjdb", input),
  update: (id, input) => http.put<SysCompteurJDB>(`/sys_compteurjdb/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_compteurjdb/${encodeURIComponent(id)}`),
  verrouiller: async (demande) => {
    try {
      const accorde = await http.post<{ niveau: number; dureeMs: number | null }>('/verrouillage/verrouiller', demande);
      return { statut: 'verrouille', niveau: accorde.niveau, dureeMs: accorde.dureeMs } satisfies ResultatVerrouillage;
    } catch (cause) {
      // À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni
      // son `code` ; la demande de mot de passe (409 `autorisation_requise`) se reconnaît à son message.
      if (cause instanceof Error && cause.message === QUESTION_MOT_DE_PASSE) {
        return { statut: 'autorisation_requise', question: cause.message } satisfies ResultatVerrouillage;
      }
      throw cause;
    }
  },
  listerGroupes: async () => (await http.get<GroupeRecu[]>('/groupes')).map(versGroupe),
  creerGroupe: async (groupe) => versGroupe(await http.post<GroupeRecu>('/groupes/creer', groupe)),
  modifierGroupe: async (groupe) => versGroupe(await http.post<GroupeRecu>('/groupes/modifier', groupe)),
  supprimerGroupe: async (codeGroupe) => {
    await http.post<void>('/groupes/supprimer', { CodeGroupe: codeGroupe });
  },
  listerUtilisateurs: async () => (await http.get<CompteRecu[]>('/utilisateurs')).map(versCompte),
  lireUtilisateur: async (login) => versCompte(await http.get<CompteRecu>(`/utilisateurs/${encodeURIComponent(login)}`)),
  creerUtilisateur: async (saisie) => versCompte(await http.post<CompteRecu>('/utilisateurs/creer', saisie)),
  modifierUtilisateur: async (saisie) => versCompte(await http.post<CompteRecu>('/utilisateurs/modifier', saisie)),
  supprimerUtilisateur: async (login) => {
    // Envoyé après « Oui » à la question d'origine (Dialogue « Etes-vous sûr… ») : confirmation donnée.
    await http.post<void>('/utilisateurs/supprimer', { Login: login, confirme: true });
  },
};

/** Compte tel que l'API le renvoie (CONTRAT.md) : Superviseur en booléen, 1/0, "1"/"0" ou "true"/"false". */
interface CompteRecu {
  Login?: string | null;
  Nom?: string | null;
  Prenom?: string | null;
  CodeGroupe?: string | null;
  Superviseur?: unknown;
}

function versCompte(recu: CompteRecu): CompteUtilisateur {
  return {
    Login: recu.Login ?? '',
    Nom: recu.Nom ?? '',
    Prenom: recu.Prenom ?? '',
    CodeGroupe: recu.CodeGroupe ?? '',
    Superviseur: estCoche(recu.Superviseur),
  };
}

/** Groupe tel que l'API le renvoie : interrupteurs en booléen, 1/0, "1"/"0" ou "true"/"false" (CONTRAT-LOT.md). */
interface GroupeRecu {
  CodeGroupe?: string | null;
  DroitLecture?: unknown;
  DroitEcriture?: unknown;
  DroitSuppression?: unknown;
}

/** Interrupteur reçu de l'API : absent ou `null` = non coché (CONTRAT-LOT.md, conventions). */
function estCoche(valeur: unknown): boolean {
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}

function versGroupe(recu: GroupeRecu): GroupeUtilisateurs {
  return {
    CodeGroupe: recu.CodeGroupe ?? '',
    DroitLecture: estCoche(recu.DroitLecture),
    DroitEcriture: estCoche(recu.DroitEcriture),
    DroitSuppression: estCoche(recu.DroitSuppression),
  };
}
