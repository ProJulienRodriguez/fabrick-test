import {
  contactsInvitationAg,
  dateClotureParDefaut,
  lignesExportAg,
  typeApportLu,
  type ApporteurExport,
  type ContactApporteur,
} from './export-ag';

const apporteur = (id: number, code: string, raison: string, estInactif = false): ApporteurExport => ({
  idApporteur: id,
  estInactif,
  codeApporteur: code,
  raisonSociale: raison,
  numMandat: `MAT-${id}`,
  nom: 'Essai',
  prenom: `Apporteur ${id}`,
  adresse1: 'Adresse masquée',
  adresse2: '',
  codePostal: '99999',
  ville: "Commune d'essai",
  adresseEmail: '',
});

const contact = (idApporteur: number, idContact: number, invitationAg: boolean): ContactApporteur => ({
  idApporteur,
  idContact,
  invitationAg,
  nom: 'Fictif',
  prenom: `Contact ${idContact}`,
  libelleFonction: 'Gérant',
  telephonePortable: '06 •• •• •• ••',
  adresse1: 'Adresse masquée',
  adresse2: '',
  codePostal: '99999',
  ville: "Commune d'essai",
  adresseEmail: '',
});

describe('Exportation des parts sociales Invitation AG (règles pures)', () => {
  it('Déclarations globales l. 77 : la date de clôture proposée est la campagne suivie des 4 derniers caractères du paramètre', () => {
    expect(dateClotureParDefaut(2025, '20240831')).toBe('20250831');
    expect(dateClotureParDefaut(2025, '')).toBe('2025');
  });

  it('l. 362 : le type d’apport lu est un entier, 0 si le paramètre n’est pas numérique', () => {
    expect(typeApportLu('3300')).toBe(3300);
    expect(typeApportLu('')).toBe(0);
    expect(typeApportLu('abc')).toBe(0);
  });

  it('l. 398-432 : seuls les trois premiers contacts « invitation AG » sont repris', () => {
    const contacts = [contact(1, 1, true), contact(1, 2, false), contact(1, 3, true), contact(1, 4, true), contact(1, 5, true)];
    expect(contactsInvitationAg(contacts).map((c) => c.idContact)).toEqual([1, 3, 4]);
  });

  it('l. 371 : un apporteur au solde de parts nul est écarté, un inactif au solde non nul est gardé', () => {
    const lignes = lignesExportAg({
      apporteurs: [apporteur(1, 'A1', 'Zeta'), apporteur(2, 'A2', 'Alpha', true), apporteur(3, 'A3', 'Beta')],
      soldes: new Map([
        [1, 4],
        [2, -2],
        [3, 0],
      ]),
      apports: [],
      contacts: [],
    });
    expect(lignes.map((l) => [l.nIDAPPORTEURS, l.nNbreParts, l.bInActif])).toEqual([
      [2, -2, true],
      [1, 4, false],
    ]);
  });

  it('l. 387-392 et 394-433 : sommes d’apports et contacts de l’apporteur, colonnes vides sinon ; tri par raison sociale', () => {
    const [premiere, seconde] = lignesExportAg({
      apporteurs: [apporteur(1, 'A1', 'Zeta'), apporteur(2, 'A2', 'Alpha')],
      soldes: new Map([
        [1, 3],
        [2, 1],
      ]),
      apports: [{ idApporteur: 1, poidsNet: 1200, volumeLies: 1.5, volumeVins: 10.25 }],
      contacts: [contact(1, 10, true), contact(1, 11, false), contact(1, 12, true), contact(2, 20, false)],
    });
    expect(premiere).toMatchObject({ nIDAPPORTEURS: 2, nPoidMarc: 0, mVolumelies: 0, mVolumevins: 0, sNomContact1: '', sPRENOMcontact2: '' });
    expect(seconde).toMatchObject({
      nIDAPPORTEURS: 1,
      sCodeApporteur: 'A1',
      nPoidMarc: 1200,
      mVolumelies: 1.5,
      mVolumevins: 10.25,
      sPRENOMContact1: 'Contact 10',
      sFonctionContact1: 'Gérant',
      sTelContact1: '06 •• •• •• ••',
      sPRENOMcontact2: 'Contact 12',
      sPRENOMcontact3: '',
    });
  });
});
