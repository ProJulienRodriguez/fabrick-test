import { http } from '../../../shared/api';
import type {
  DrapeauxEnregistrement,
  FeuTransfert,
  FiltreProduitsDisponibles,
  ProduitsDisponibles,
  ResultatEnregistrement,
} from '../model/actions-transfert';
import type { ApportTransfert } from '../model/apport-transfert';
import type { ApportTransfertGateway } from '../api/apport-transfert.gateway';

/*
 * À reprendre : le client HTTP du socle ne transmet que le message de l'erreur, pas son statut ni son
 * `code` ; les réponses 409 du contrat (CONTRAT-LOT.md) se reconnaissent donc à leur message.
 */

/** 409 sur un feu rouge débloquable (clé `Quantite`, Actualiser_Feux l. 76 et l. 86). */
const MESSAGES_DEBLOCABLES = [
  'Le poids saisi est supérieur au poids disponible pour ce produit!',
  'Le volume saisi est supérieur au volume disponible pour ce produit!',
];
/** Début de la question 409 `confirmation_requise` de la liaison SV8 (Validation_Local l. 23). */
const DEBUT_QUESTION_SV8 = "Des éléments impactant les apports liés aux transferts dans l'apurement SV8";

function messageDe(cause: unknown): string | undefined {
  return cause instanceof Error ? cause.message : undefined;
}

/** Adresse de l'enregistrement, avec les drapeaux posés (`?deverrouille=true&confirme=true`). */
function avecDrapeaux(chemin: string, drapeaux: DrapeauxEnregistrement): string {
  const parametres = new URLSearchParams();
  if (drapeaux.deverrouille) parametres.set('deverrouille', 'true');
  if (drapeaux.confirme) parametres.set('confirme', 'true');
  const texte = parametres.toString();
  return texte ? `${chemin}?${texte}` : chemin;
}

/** Paramètres des produits disponibles : seuls les entiers renseignés sont envoyés. */
function requeteDisponibles(filtre: FiltreProduitsDisponibles): string {
  const parametres = new URLSearchParams();
  const ajouter = (nom: string, valeur: number | undefined) => {
    if (valeur !== undefined) parametres.set(nom, String(valeur));
  };
  ajouter('idApportType', filtre.idApportType);
  ajouter('idSiteOrigine', filtre.idSiteOrigine);
  ajouter('idTransfert', filtre.idTransfert);
  ajouter('idProduit', filtre.idProduit);
  const texte = parametres.toString();
  return texte ? `?${texte}` : '';
}

/** Enregistrement par cas d'usage, les réponses 409 rendues comme une issue à traiter. */
async function enregistrer(appel: () => Promise<ApportTransfert>): Promise<ResultatEnregistrement> {
  try {
    return { statut: 'enregistre', transfert: await appel() };
  } catch (cause) {
    const message = messageDe(cause);
    if (message !== undefined && MESSAGES_DEBLOCABLES.includes(message)) {
      return { statut: 'deverrouillage_requis', message };
    }
    if (message?.startsWith(DEBUT_QUESTION_SV8)) {
      return { statut: 'confirmation_requise', question: message };
    }
    throw cause;
  }
}

/** Adaptateur HTTP du port : ressource /apport_transfert de l'API. */
export const apportTransfertHttp: ApportTransfertGateway = {
  list: () => http.get<ApportTransfert[]>("/apport_transfert"),
  get: (id) => http.get<ApportTransfert>(`/apport_transfert/${encodeURIComponent(id)}`),
  create: (input) => http.post<ApportTransfert>("/apport_transfert", input),
  update: (id, input) => http.put<ApportTransfert>(`/apport_transfert/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apport_transfert/${encodeURIComponent(id)}`),
  controler: async (transfert) => (await http.post<{ elements: FeuTransfert[] }>('/apport_transfert/controler', transfert)).elements,
  produitsDisponibles: (filtre) => http.get<ProduitsDisponibles>(`/apport_transfert/produits-disponibles${requeteDisponibles(filtre)}`),
  creer: (transfert, drapeaux) => enregistrer(() => http.post<ApportTransfert>(avecDrapeaux('/apport_transfert/creer', drapeaux), transfert)),
  modifier: (id, transfert, drapeaux) =>
    enregistrer(() => http.post<ApportTransfert>(avecDrapeaux(`/apport_transfert/${encodeURIComponent(id)}/modifier`, drapeaux), transfert)),
};
