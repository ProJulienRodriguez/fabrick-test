import { BusinessError } from '../../../core/errors/business-error';
import { ChampsComplementairesListe } from '../../../core/socle/champs-complementaires';
import { MESSAGE_NOM_CHAMP_OBLIGATOIRE, type TableAChampsComplementaires } from '../domain/rules/champ-complementaire';
import type { SysChampsComplementsDefinition } from '../domain/sys-champs-complements-definition';
import { InMemorySysChampsComplementsDefinitionRepository } from '../infrastructure/persistence/sys-champs-complements-definition.repository';
import {
  TablesChampsComplementairesDuSocle,
  TablesChampsComplementairesEnMemoire,
} from '../infrastructure/tables-champs-complementaires-provisoire';
import { SysChampsComplementsDefinitionService } from './sys-champs-complements-definition.service';

/** Liste FICTIVE de tables à champs complémentaires (la liste réelle n'est pas dans les sources). */
const LISTE: TableAChampsComplementaires[] = [
  { table: 'APPORTEURS', parCampagne: '0' },
  { table: 'DECLARATION_RECOLTE', parCampagne: '1' },
];

const DEFINITION: Partial<SysChampsComplementsDefinition> = {
  IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 100,
  Complement_Numero: 1,
  Table_Lie: 'DECLARATION_RECOLTE',
  Nom_Champ: 'Parcelle principale',
  Type_Champ: 1,
  Obligatoire: false,
  Nombre_Caracteres: 30,
  ValeurMultiCampagne: false,
  ReporterValeur: false,
};

async function preparer(liste: readonly TableAChampsComplementaires[] = LISTE) {
  const depot = new InMemorySysChampsComplementsDefinitionRepository();
  await depot.create(DEFINITION);
  await depot.create({ ...DEFINITION, IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 101, Table_Lie: 'APPORTEURS', Nom_Champ: 'Zone libre 1' });
  const service = new SysChampsComplementsDefinitionService(depot, new TablesChampsComplementairesEnMemoire(liste));
  return { depot, service };
}

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('refus attendu');
}

describe('SysChampsComplementsDefinitionService (écran Compléments)', () => {
  it('la liste renvoie les définitions enregistrées', async () => {
    const { service } = await preparer();
    const lignes = await service.list();
    expect(lignes.map((ligne) => ligne.Nom_Champ)).toEqual(['Parcelle principale', 'Zone libre 1']);
  });

  it('OK : une saisie valide est enregistrée', async () => {
    const { service, depot } = await preparer();
    await service.update('100', { Nom_Champ: 'Parcelle', Nombre_Caracteres: 40 });
    expect(await depot.findOne('100')).toMatchObject({ Nom_Champ: 'Parcelle', Nombre_Caracteres: 40 });
  });

  it('[COM-R277] OK : un nom de champ vide est refusé avec le message d’origine, rien n’est enregistré', async () => {
    const { service, depot } = await preparer();
    const erreur = await refus(service.update('100', { Nom_Champ: '', Nombre_Caracteres: 99 }));
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur.category).toBe('invalid');
    expect(erreur.message).toBe(MESSAGE_NOM_CHAMP_OBLIGATOIRE);
    expect(await depot.findOne('100')).toMatchObject({ Nom_Champ: 'Parcelle principale', Nombre_Caracteres: 30 });
  });

  it('[COM-R277] valider : un nom de champ vide est refusé aussi avec une table liée', async () => {
    const { service } = await preparer();
    const erreur = await refus(service.valider('100', { tableHfLie: 'DECLARATION_RECOLTE', champs: { Nom_Champ: '' } }));
    expect(erreur.message).toBe(MESSAGE_NOM_CHAMP_OBLIGATOIRE);
  });

  it('[COM-R277] un nom non transmis vaut celui de l’enregistrement : accepté s’il est renseigné', async () => {
    const { service, depot } = await preparer();
    await service.update('100', { Obligatoire: true });
    expect(await depot.findOne('100')).toMatchObject({ Nom_Champ: 'Parcelle principale', Obligatoire: true });
  });

  it('[COM-R113] table liée gérée par campagne : ValeurMultiCampagne est enregistrée à faux', async () => {
    const { service, depot } = await preparer();
    await service.valider('100', { tableHfLie: 'DECLARATION_RECOLTE', champs: { ValeurMultiCampagne: true } });
    expect((await depot.findOne('100'))?.ValeurMultiCampagne).toBe(false);
  });

  it('[COM-R113] table liée non gérée par campagne : ValeurMultiCampagne saisie est gardée', async () => {
    const { service, depot } = await preparer();
    await service.valider('101', { tableHfLie: 'APPORTEURS', champs: { ValeurMultiCampagne: true } });
    expect((await depot.findOne('101'))?.ValeurMultiCampagne).toBe(true);
  });

  it('[COM-R113] sans table liée (menu principal, sTableHF_Lie = "") : Est_Table_Par_Campagne renvoie Faux, valeur gardée', async () => {
    const { service, depot } = await preparer();
    await service.update('100', { ValeurMultiCampagne: true });
    expect((await depot.findOne('100'))?.ValeurMultiCampagne).toBe(true);
  });

  it('[COM-R113] liste lue sur le port du socle : table marquée « 1 » → ValeurMultiCampagne à faux', async () => {
    const depot = new InMemorySysChampsComplementsDefinitionRepository();
    await depot.create(DEFINITION);
    const socle = new ChampsComplementairesListe([{ table: 'DECLARATION_RECOLTE', parCampagne: '1' }]);
    const service = new SysChampsComplementsDefinitionService(depot, new TablesChampsComplementairesDuSocle(socle));
    await service.valider('100', { tableHfLie: 'DECLARATION_RECOLTE', champs: { ValeurMultiCampagne: true } });
    expect((await depot.findOne('100'))?.ValeurMultiCampagne).toBe(false);
  });

  it('[COM-R113] liste du socle vide (contenu d’origine non fourni) : aucune table n’est gérée par campagne', async () => {
    const depot = new InMemorySysChampsComplementsDefinitionRepository();
    await depot.create(DEFINITION);
    const service = new SysChampsComplementsDefinitionService(depot, new TablesChampsComplementairesDuSocle(new ChampsComplementairesListe()));
    await service.valider('100', { tableHfLie: 'DECLARATION_RECOLTE', champs: { ValeurMultiCampagne: true } });
    expect((await depot.findOne('100'))?.ValeurMultiCampagne).toBe(true);
  });

  it('Liste des champs complémentaires : colonnes de la table, sans « Zone libre », triées par numéro', async () => {
    const { service, depot } = await preparer();
    await depot.create({ ...DEFINITION, IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 102, Complement_Numero: 0, Nom_Champ: 'Cépage' });
    const colonnes = await service.colonnes('DECLARATION_RECOLTE');
    expect(colonnes.map((c) => [c.nomColonne, c.definition.Nom_Champ])).toEqual([
      ['COL_CC_102', 'Cépage'],
      ['COL_CC_100', 'Parcelle principale'],
    ]);
    expect(await service.colonnes('APPORTEURS')).toEqual([]);
  });

  it('un champ complémentaire inconnu est introuvable', async () => {
    const { service } = await preparer();
    expect((await refus(service.update('999', { Nom_Champ: 'X' }))).category).toBe('not_found');
  });
});
