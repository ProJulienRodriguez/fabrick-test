import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import type { BusinessError } from '../../../core/errors/business-error';
import { ImportsTraitementsService } from './imports-traitements.service';

async function erreurDe(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('aucune erreur levée');
}

describe('ImportsTraitementsService (Valider des imports apporteurs, Violes, collectes, apports)', () => {
  const service = new ImportsTraitementsService();

  it.each([
    ['[IMP-R30] Importation des apporteurs', (c: boolean) => service.importerApporteurs(c), "Confirmez-vous l'importation du fichier apporteur ?"],
    ['[IMP-R42] Importation des données de Violes', (c: boolean) => service.importerVioles(c), "Confirmez-vous l'importation des fichiers de Violes ?"],
    ['[IMP-R34] Importation des collectes', (c: boolean) => service.importerCollectes(c), "Confirmez-vous l'importation des collectes ?"],
    ['[IMP-R52] Importation des apports', (c: boolean) => service.importerApports(c), "Valider l'import des tickets valides?"],
  ])('%s › Valider sans confirmation : refus 409 avec la question d’origine', async (_titre, valider, question) => {
    const erreur = await erreurDe(valider(false));
    expect(erreur.category).toBe('conflict');
    expect(erreur.code).toBe(CODE_CONFIRMATION_REQUISE);
    expect(erreur.message).toBe(question);
  });

  it.each([
    ['[IMP-R30]', (c: boolean) => service.importerApporteurs(c)],
    ['[IMP-R42]', (c: boolean) => service.importerVioles(c)],
    ['[IMP-R34]', (c: boolean) => service.importerCollectes(c)],
    ['[IMP-R52]', (c: boolean) => service.importerApports(c)],
  ])('%s › Valider confirmé : le traitement, pas encore branché sur le propriétaire des tables, est refusé en 501', async (_id, valider) => {
    const erreur = await erreurDe(valider(true));
    expect(erreur.category).toBe('not_implemented');
  });
});
