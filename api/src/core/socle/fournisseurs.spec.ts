import { Injectable, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { CourrielPort } from '../courriel/courriel';
import { IdentifiantsPort } from '../ids/identifiants';
import { CoffrePort } from '../securite/coffre';
import { TestFiltrePort } from '../persistence/test-filtre';
import { TransactionPort } from '../persistence/unite-de-travail';
import { VerrouPort } from '../persistence/verrou';
import { AutorisationPort } from '../securite/autorisation';
import { EmpreinteMotDePassePort } from '../securite/empreinte-mot-de-passe';
import { SessionsPort } from '../securite/sessions';
import { ClockPort } from '../time/clock';
import { FOURNISSEURS_DU_SOCLE } from './fournisseurs';
import { ChampsComplementairesPort } from './champs-complementaires';
import { ModulesActifsPort } from './modules-actifs';
import { JournalPort, NumerotationPort, ParametresPort } from './ports-du-socle';

@Injectable()
class ServiceA {
  constructor(readonly sessions: SessionsPort) {}
}

@Injectable()
class ServiceB {
  constructor(readonly sessions: SessionsPort) {}
}

@Module({ providers: [ServiceA, ...FOURNISSEURS_DU_SOCLE] })
class ModuleA {}

@Module({ providers: [ServiceB, ...FOURNISSEURS_DU_SOCLE] })
class ModuleB {}

describe('FOURNISSEURS_DU_SOCLE', () => {
  it('fournit chaque port du socle', async () => {
    const ref = await Test.createTestingModule({ providers: FOURNISSEURS_DU_SOCLE }).compile();
    for (const port of [
      ClockPort,
      IdentifiantsPort,
      EmpreinteMotDePassePort,
      SessionsPort,
      AutorisationPort,
      JournalPort,
      ParametresPort,
      NumerotationPort,
      TransactionPort,
      TestFiltrePort,
      VerrouPort,
      ModulesActifsPort,
      ChampsComplementairesPort,
      CoffrePort,
      CourrielPort,
    ]) {
      expect(ref.get(port)).toBeInstanceOf(port);
    }
  });

  it('partage une seule instance entre les modules (sessions vues de partout)', async () => {
    const ref = await Test.createTestingModule({ imports: [ModuleA, ModuleB] }).compile();
    const a = ref.get(ServiceA);
    const b = ref.get(ServiceB);
    const session = await a.sessions.ouvrir('essai');
    expect(await b.sessions.estConnecte('essai')).toBe(true);
    await b.sessions.fermer(session.jeton);
  });
});
