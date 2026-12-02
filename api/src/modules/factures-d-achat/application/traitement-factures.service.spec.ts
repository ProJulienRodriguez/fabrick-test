import { BusinessError } from '../../../core/errors/business-error';
import { FixedClock } from '../../../core/time/clock';
import { MESSAGE_BEE_FACT_401, MESSAGE_BEE_FACT_405, MESSAGE_BEE_FACT_429 } from '../domain/rules/reponse-bee-fact';
import { MESSAGE_AUCUNE_FACTURE_A_IMPORTER, MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER } from '../domain/rules/selection-factures';
import { BeeFactEnMemoire } from '../infrastructure/bee-fact/bee-fact.adapters';
import { InMemoryBannetteLocaleRepository } from '../infrastructure/persistence/comptes-et-bannettes.repository';
import { BANNETTES_JEU_ESSAI, BEE_FACT_JEU_ESSAI } from '../infrastructure/recette/jeu-essai';
import { TraitementFacturesService } from './traitement-factures.service';

const B100 = 'bannette-essai-100';
const B101 = 'bannette-essai-101';
const periode = { typeDate: 1, du: '2025-08-01', au: '2025-10-06' };

async function preparer(): Promise<{ service: TraitementFacturesService; beeFact: BeeFactEnMemoire }> {
  const bannettes = new InMemoryBannetteLocaleRepository();
  for (const ligne of BANNETTES_JEU_ESSAI) await bannettes.create(ligne);
  const beeFact = new BeeFactEnMemoire(BEE_FACT_JEU_ESSAI);
  return { service: new TraitementFacturesService(beeFact, bannettes, new FixedClock(new Date(2025, 9, 6, 10, 0, 0))), beeFact };
}

describe('Traitement factures d’achat (TraitementFacturesService)', () => {
  it('à l’ouverture, la période proposée va du 1er du mois deux mois plus tôt à la date du jour', async () => {
    const { service } = await preparer();
    expect(service.periodeParDefaut()).toEqual({ du: '2025-08-01', au: '2025-10-06' });
  });

  it('[Charge_Liste_Bannette l. 164] la liste des bannettes coche d’office celles de type 2', async () => {
    const { service } = await preparer();
    expect(await service.bannettes()).toEqual([
      { uuid: B100, nom: 'Factures à traiter', type: 2, aTraiter: true },
      { uuid: B101, nom: 'Factures traitées', type: 1, aTraiter: false },
    ]);
  });

  it('la liste renvoie les factures des bannettes cochées, avec leur dernier cycle de vie et le filtre d’origine', async () => {
    const { service, beeFact } = await preparer();
    const factures = await service.listerFactures({ ...periode, bannettes: [B100, B101] });
    expect(factures.map((f) => [f.numero, f.fournisseur, f.montantHT, f.montantTTC, f.nomBannette, f.cycleDeVie])).toEqual([
      ['FA-ESSAI-100', 'Fournisseur fictif A', '1000.00', '1200.00', 'Factures à traiter', 'fr_e_invoicing_200'],
      ['FA-ESSAI-101', 'Fournisseur fictif B', '250.50', '300.60', 'Factures à traiter', ''],
      ['FA-ESSAI-102', 'Fournisseur fictif A', '80.00', '96.00', 'Factures traitées', 'fr_e_invoicing_204'],
    ]);
    expect(beeFact.filtres[0]).toBe('createdAt[gte]=2025-08-01T00:00:00&createdAt[lte]=2025-10-06T23:59:59');
  });

  it('[Affiche_Liste_Facture_Achat] sans bannette cochée, la liste est vide et Bee-Fact n’est pas appelé', async () => {
    const { service, beeFact } = await preparer();
    expect(await service.listerFactures({ ...periode, bannettes: [] })).toEqual([]);
    expect(beeFact.filtres).toEqual([]);
  });

  it('[GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token l. 44] « Visualiser » refusé par Bee-Fact (405) affiche le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    beeFact.imposer({ codeEtat: 405 });
    await expect(service.listerFactures({ ...periode, bannettes: [B100] })).rejects.toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_405));
  });

  it('[GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token l. 46] l’ouverture refusée pour trop de requêtes (429) affiche le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    beeFact.imposer({ codeEtat: 429 });
    await expect(service.bannettes()).rejects.toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_429));
  });

  it('[Btn_Importer.Clic l. 2] « Importer » sans sélection est refusé avec le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    await expect(service.importer([])).rejects.toThrow(new BusinessError('invalid', MESSAGE_AUCUNE_FACTURE_A_IMPORTER));
    expect(beeFact.statutsAppliques).toEqual([]);
  });

  it('[Btn_Importer.Clic l. 6] « Importer » avec deux factures est refusé avec le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    await expect(service.importer(['facture-essai-100', 'facture-essai-101'])).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER),
    );
    expect(beeFact.statutsAppliques).toEqual([]);
  });

  it('[Importe_Facture] une facture importée est renvoyée avec son PDF et passe au statut « Prise en charge »', async () => {
    const { service, beeFact } = await preparer();
    const importee = await service.importer(['facture-essai-100']);
    expect((importee.facture as { id: string }).id).toBe('FA-ESSAI-100');
    expect(importee.pdfBase64).not.toBe('');
    expect(beeFact.statutsAppliques).toEqual([{ uuid: 'facture-essai-100', statut: 'fr_e_invoicing_204' }]);
  });

  it('[GBEEFACT_IN_Genere_Token l. 38] « Importer » avec une connexion refusée (401) affiche le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    beeFact.imposer({ codeEtat: 401 });
    await expect(service.importer(['facture-essai-100'])).rejects.toThrow(new BusinessError('invalid', MESSAGE_BEE_FACT_401));
  });

  it('[Facture_Deplace_Vers_Bannette] seules les factures hors de la bannette cible sont déplacées, avec le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    const resultat = await service.deplacer(
      [
        { uuid: 'facture-essai-100', numero: 'FA-ESSAI-100', uuidBannette: B100 },
        { uuid: 'facture-essai-102', numero: 'FA-ESSAI-102', uuidBannette: B101 },
      ],
      B101,
    );
    expect(beeFact.deplacements).toEqual([{ uuid: 'facture-essai-100', bannette: B101 }]);
    expect(resultat.message).toBe('La demande de déplacement des factures FA-ESSAI-100 a été envoyée.');
  });

  it('[Facture_Applique_Statut] le statut est demandé pour chaque facture, avec le message d’origine', async () => {
    const { service, beeFact } = await preparer();
    const resultat = await service.appliquerStatut(
      [
        { uuid: 'facture-essai-100', numero: 'FA-ESSAI-100' },
        { uuid: 'facture-essai-101', numero: 'FA-ESSAI-101' },
      ],
      'fr_e_invoicing_204',
    );
    expect(beeFact.statutsAppliques.map((s) => s.uuid)).toEqual(['facture-essai-100', 'facture-essai-101']);
    expect(resultat.message).toBe("La demande d'application de statut pour les factures FA-ESSAI-100 - FA-ESSAI-101 a été envoyée.");
  });

  it('[Affiche_Cycle_De_Vie_Facture] [Affiche_Cycle_De_Vie_Bannette] chaque vue sépare les entrées en bannette', async () => {
    const { service } = await preparer();
    expect((await service.cycleDeVie('facture-essai-102', 'facture')).map((e) => e.nom)).toEqual(['fr_e_invoicing_204']);
    expect((await service.cycleDeVie('facture-essai-102', 'bannette')).map((e) => e.motif)).toEqual(['Factures traitées']);
  });

  it('[Affiche_PDF] le PDF d’une facture est renvoyé sous son nom', async () => {
    const { service } = await preparer();
    const pdf = await service.pdf('facture-essai-101');
    expect(pdf.nom).toBe('facture-essai-101.pdf');
    expect(Buffer.from(pdf.contenuBase64, 'base64').toString()).toContain('%PDF');
  });
});
