import type { Banques } from '../../domain/banques';

/**
 * Jeu d'essai du lot L8 pour l'API en mémoire : mêmes lignes FICTIVES que database/jeu-essai/facturation-et-reglements.sql
 * (deux comptes, code banque 99999 inexistant, numéros masqués). Avec une base, c'est ce fichier SQL qui est chargé.
 */
const BANQUES_FICTIVES: readonly Banques[] = [
  {
    IDBANQUES: 100,
    T4RIBBANQ: '99999',
    T4RIBGUI: '00001',
    T4RIBCPTE: '00000000001',
    T4RIBCLE: '00',
    T4RIBTITU: 'Distillerie fictive',
    T4RIBNOMBANQ: 'Banque fictive A',
    T4RIBADRBANQ: 'Adresse fictive',
    T4RIBNO: '001',
    T4BICCodeBANQ: 'XXXX',
    T4BICCodeIsoPays: 'FR',
    T4BICLocalisation: 'XX',
    T4BICBranchCode: 'XXX',
    T4IBANCodePays: 'FR',
    T4IBANCle: '00',
    T4IBANBBAN: '9999900001000000000010',
    T4RUM: 'RUM-ESSAI-100',
    T4RUMDATE: '2024-01-15',
    T4FRST: false,
    NUM_CPT: '512100',
    CODE_JOURNAL_CPT: 'BQ1',
    PREFIXE_CPT: 'A',
    COMPTEUR_CPT: 0,
    Ville: "Commune d'essai",
    CodePostal: '99999',
    IDPAYS: 1,
  },
  {
    IDBANQUES: 101,
    T4RIBBANQ: '99999',
    T4RIBGUI: '00002',
    T4RIBCPTE: '00000000002',
    T4RIBCLE: '00',
    T4RIBTITU: 'Distillerie fictive',
    T4RIBNOMBANQ: 'Banque fictive B',
    T4RIBADRBANQ: 'Adresse fictive',
    T4RIBNO: '002',
    T4BICCodeBANQ: 'XXXX',
    T4BICCodeIsoPays: 'FR',
    T4BICLocalisation: 'XX',
    T4BICBranchCode: 'XXX',
    T4IBANCodePays: 'FR',
    T4IBANCle: '00',
    T4IBANBBAN: '9999900002000000000020',
    T4RUM: 'RUM-ESSAI-101',
    T4RUMDATE: '2024-06-01',
    T4FRST: true,
    NUM_CPT: '512200',
    CODE_JOURNAL_CPT: 'BQ2',
    PREFIXE_CPT: 'B',
    COMPTEUR_CPT: 12,
    Ville: "Commune d'essai",
    CodePostal: '99999',
    IDPAYS: 1,
  },
];

/** Premier et dernier identifiant des banques de volume (1 000 comptes fictifs). */
export const PREMIERE_BANQUE_VOLUME = 200;
export const DERNIERE_BANQUE_VOLUME = 1199;

function chiffres(n: number, longueur: number): string {
  return String(n).padStart(longueur, '0');
}

/**
 * Banques de volume : [FR-R53] (Ouvre_Fiche, Modele_Table_Mere, docs/origine/table_banques.md) ne pose sa question
 * « Vous avez demandé à passer en modification sur … fiche(s)… » qu'à partir de 1 000 lignes choisies.
 */
function banqueVolume(id: number): Banques {
  return {
    IDBANQUES: id,
    T4RIBBANQ: '99999',
    T4RIBGUI: chiffres(id, 5),
    T4RIBCPTE: chiffres(id, 11),
    // Couple (T4RIBCLE, T4RIBNO) unique par ligne, comme l'index ix_BANQUES_T4CLE de la base.
    T4RIBCLE: `V${Math.floor(id / 1000)}`,
    T4RIBTITU: 'Distillerie fictive',
    T4RIBNOMBANQ: `Banque volume ${chiffres(id, 4)}`,
    T4RIBADRBANQ: 'Adresse fictive',
    T4RIBNO: chiffres(id % 1000, 3),
    T4BICCodeBANQ: 'XXXX',
    T4BICCodeIsoPays: 'FR',
    T4BICLocalisation: 'XX',
    T4BICBranchCode: 'XXX',
    T4IBANCodePays: 'FR',
    T4IBANCle: '00',
    T4IBANBBAN: `99999${chiffres(id, 5)}${chiffres(id, 11)}00`,
    T4RUM: `RUM-VOLUME-${chiffres(id, 4)}`,
    T4RUMDATE: '2024-01-01',
    T4FRST: false,
    NUM_CPT: '512900',
    CODE_JOURNAL_CPT: 'BQV',
    PREFIXE_CPT: 'V',
    COMPTEUR_CPT: 0,
    Ville: "Commune d'essai",
    CodePostal: '99999',
    IDPAYS: 1,
  };
}

export const BANQUES_JEU_ESSAI: readonly Banques[] = [
  ...BANQUES_FICTIVES,
  ...Array.from({ length: DERNIERE_BANQUE_VOLUME - PREMIERE_BANQUE_VOLUME + 1 }, (_, i) => banqueVolume(PREMIERE_BANQUE_VOLUME + i)),
];
