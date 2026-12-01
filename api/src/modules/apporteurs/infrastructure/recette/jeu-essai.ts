import type { ContactEssai } from '../../application/ports/contacts-referentiel.port';
import type { ApporteursContacts } from '../../domain/apporteurs-contacts';
import type { Cccavet4 } from '../../domain/cccavet4';
import type { SousEntrepositaires } from '../../domain/sous-entrepositaires';

/*
 * RIB/IBAN du jeu d'essai (table CCCAVET4, propriété de L5) pour l'API en mémoire, mêmes lignes que
 * database/jeu-essai/apporteurs.sql (données fictives, code banque 99999 inexistant, adresses masquées) :
 * - 100 à 103 : RIB des apporteurs 1 et 2 du jeu fictif (fiche RIB/IBAN, onglet IBAN de la fiche apporteur) ;
 * - 1 001 RIB n° 1000 à 2000 : Liste des RIB/IBAN, sélection nombreuse [APP2-R24] (Ctrl+A, plus de 1 000 lignes) ;
 *   une ligne choisie puis retirée [APP2-R23] / [APP2-R25] ; une ligne choisie ouvre la fiche (Modifier, Consulter) ;
 *   aucune table ne les référence : leur suppression passe (« Supprimer (Suppr) », cas nominal).
 */
const ribEssai = (id: number, apporteur: number, valeurs: Partial<Cccavet4>): Cccavet4 => ({
  IDCCCAVET4: id,
  T4RIBBANQ: '99999',
  T4RIBNOMBANQ: 'Banque fictive',
  T4RIBADRBANQ: 'Adresse masquée',
  T4BICCodeBANQ: 'ESSA',
  T4BICCodeIsoPays: 'FR',
  T4BICLocalisation: 'PP',
  T4BICBranchCode: '',
  T4IBANCodePays: 'FR',
  CodePostal: '',
  Ville: '',
  AdresseSpecifique: false,
  IDAPPORTEURS: apporteur,
  ...valeurs,
});

export const CCCAVET4_JEU_ESSAI: readonly Cccavet4[] = [
  ribEssai(100, 1, {
    T4RIBGUI: '00001', T4RIBCPTE: '00000000001', T4RIBCLE: '15', T4RIBTITU: 'Titulaire fictif A', T4RIBNO: '01',
    T4IBANCle: '76', T4IBANBBAN: '99999000010000000000115', T4RUM: 'RUM-ESSAI-100', T4RUMDATE: '2025-01-15', T4FRST: true,
  }),
  ribEssai(101, 1, {
    T4RIBGUI: '00001', T4RIBCPTE: '00000000001', T4RIBCLE: '16', T4RIBTITU: 'Titulaire fictif A', T4RIBNO: '02',
    T4BICBranchCode: 'XXX', T4IBANCle: '76', T4IBANBBAN: '99999000010000000000115', T4RUM: 'RUM-ESSAI-101',
    T4RUMDATE: '2025-02-01', T4FRST: false,
  }),
  ribEssai(102, 2, {
    T4RIBGUI: '00002', T4RIBCPTE: '00000000002', T4RIBCLE: '94', T4RIBTITU: 'Titulaire fictif B', T4RIBNO: '01',
    T4BICCodeBANQ: 'ESS', T4IBANCle: '00', T4IBANBBAN: '99999000020000000000294', T4RUM: 'RUM-ESSAI-102',
    T4RUMDATE: '2025-03-01', T4FRST: true,
  }),
  ribEssai(103, 2, {
    T4RIBGUI: '00002', T4RIBCPTE: '00000000002', T4RIBCLE: '94', T4RIBTITU: 'Titulaire fictif B', T4RIBNO: '02',
    T4IBANCle: '76', T4IBANBBAN: '99999000020000000000294', T4RUM: 'RUM-ESSAI-103', T4RUMDATE: '2025-03-15',
    T4FRST: false, CodePostal: '99999', Ville: "Commune d'essai", IDPAYS: 1, AdresseSpecifique: true,
  }),
  ...Array.from({ length: 1001 }, (_, i): Cccavet4 => {
    const n = 1000 + i;
    const compte = String(n).padStart(11, '0');
    return ribEssai(n, n, {
      T4RIBGUI: '00003', T4RIBCPTE: compte, T4RIBCLE: '00', T4RIBTITU: `Exploitation d'essai n° ${n}`, T4RIBNO: '01',
      T4IBANCle: '00', T4IBANBBAN: `9999900003${compte}00`, T4RUM: `RUM-ESSAI-${n}`, T4RUMDATE: '2025-01-01', T4FRST: false,
    });
  }),
];

/*
 * Liens apporteur–contact du jeu d'essai (table APPORTEURS_CONTACTS, propriété de L5) pour l'API en mémoire. La fiche
 * apporteur s'ouvre sur le premier apporteur de la liste : en mémoire, le groupement 103 (premier apporteur amorcé par
 * le lot dialogues-communs) ; avec une base, l'apporteur 1 (database/jeu-essai/apporteurs.sql, liens 100, 101 et 103).
 * Deux contacts liés : « Enlever le contact » pose [APP2-R39] « Dissocier ce contact de l'apporteur ? » (« Non » :
 * le lien reste ; « Oui » : il est supprimé, cas nominal).
 */
export const APPORTEURS_CONTACTS_JEU_ESSAI: readonly ApporteursContacts[] = [
  { IDAPPORTEURS_CONTACTS: 100, IDCONTACTS: 100, IDAPPORTEURS: 103 },
  { IDAPPORTEURS_CONTACTS: 101, IDCONTACTS: 101, IDAPPORTEURS: 103 },
];

/*
 * Sous-entrepositaires du jeu d'essai (table SOUS_ENTREPOSITAIRES, propriété de L5), mêmes lignes que
 * database/jeu-essai/apporteurs.sql : 100 et 101 du site 1, 102 du site 2, 103 à 105 du site d'essai 100
 * (« SITE-ESSAI-100 ») : sa fiche montre trois lignes ; « Enlever » pose [APP2-R50] « Supprimer ce sous
 * entrepositaire ? ». Les sites (SITES_DISTILLERIES) sont propriété de L18, qui les amorce en mémoire de son côté
 * (DECISIONS.md, réponse à la question L5 sur CONTACTS, même règle pour les autres propriétaires de tables).
 */
const sousEntrepositaire = (id: number, site: number): SousEntrepositaires => ({
  IDSOUS_ENTREPOSITAIRES: id,
  IDSITES_DISTILLERIES: site,
  CODE_SOUS_ENTREPOSITAIRE: `SE-ESSAI-${id}`,
  LIBELLE: `Sous-entrepositaire d'essai ${id}`,
  NUM_ACCISE: `ACCISE-ESSAI-${id}`,
  CodeFRAgrimer: `SE${id}`,
});

export const SOUS_ENTREPOSITAIRES_JEU_ESSAI: readonly SousEntrepositaires[] = [
  sousEntrepositaire(100, 1),
  sousEntrepositaire(101, 1),
  sousEntrepositaire(102, 2),
  sousEntrepositaire(103, 100),
  sousEntrepositaire(104, 100),
  sousEntrepositaire(105, 100),
];

/*
 * Jeu d'essai du lot L5 pour l'API en mémoire (recette sans base) : mêmes contacts fictifs que
 * database/jeu-essai/apporteurs.sql (téléphones et adresses masqués).
 * - 100 et 101 (fonction 1 du jeu fictif) ; 100 est lié à l'apporteur 1 dans le fichier SQL.
 * - 1 001 contacts « Essai Contact 1000 » à « … 2000 », sans fonction ni apporteur : sélection nombreuse [APP2-R58],
 *   ligne choisie puis retirée [APP2-R57] / [APP2-R59], suppression depuis la liste (aucune table ne les référence).
 */

const TELEPHONE_MASQUE = '01 •• •• •• ••';

export const CONTACTS_JEU_ESSAI: readonly ContactEssai[] = [
  {
    IDCONTACTS: 100,
    NOM: 'Fictif',
    PRENOM: 'Contact A',
    TELEPHONE1: TELEPHONE_MASQUE,
    TELEPHONE2: '',
    TELEPHONEPORTABLE: '06 •• •• •• ••',
    ENVOI_EMAILING: true,
    IDCONTACT_FONCTION: 1,
    ADRESSE1: 'Adresse masquée',
    ADRESSE2: '',
    CODEPOSTAL: '99999',
    VILLE: "Commune d'essai",
    PAYS: 'FR',
    NUM_MANDAT: 'MAT-CT-100',
    OBSERVATIONS: 'Contact lié à un apporteur',
    INVITATIONAG: true,
  },
  {
    IDCONTACTS: 101,
    NOM: 'Fictif',
    PRENOM: 'Contact B',
    TELEPHONE1: TELEPHONE_MASQUE,
    TELEPHONE2: '',
    TELEPHONEPORTABLE: '',
    ENVOI_EMAILING: false,
    IDCONTACT_FONCTION: 1,
    ADRESSE1: 'Adresse masquée',
    ADRESSE2: '',
    CODEPOSTAL: '99999',
    VILLE: "Commune d'essai",
    PAYS: 'FR',
    NUM_MANDAT: '',
    OBSERVATIONS: 'Contact sans apporteur',
    INVITATIONAG: false,
  },
  ...Array.from({ length: 1001 }, (_, i): ContactEssai => ({
    IDCONTACTS: 1000 + i,
    NOM: 'Essai',
    PRENOM: `Contact ${1000 + i}`,
    TELEPHONE1: TELEPHONE_MASQUE,
    ENVOI_EMAILING: false,
    CODEPOSTAL: '99999',
    VILLE: "Commune d'essai",
    PAYS: 'FR',
    INVITATIONAG: false,
  })),
];
