import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EmailEditon } from '../domain/email-editon';
import { verifierCorpsSansTabulation } from '../domain/rules/redaction-email';
import { texteDuChamp } from '../domain/rules/texte-wlangage';
import { EmailEditonRepository } from './ports/email-editon.repository';

/** Saisie de Préparation d'un E-Mail : référence de l'état (paramètre de la fenêtre), objet et corps. */
export interface RedactionEmail {
  ReferenceEtat: string;
  Objetemail: string;
  CorpsEmail: string;
}

/**
 * Cas d'usage de la ressource EMAIL_EDITON. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EmailEditonService {
  constructor(private readonly repository: EmailEditonRepository) {}

  list(): Promise<EmailEditon[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EmailEditon> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
    return row;
  }

  async create(input: Partial<EmailEditon>): Promise<EmailEditon> {
    // Règles d'origine relevées sur les écrans :
    // - [COU-R6] Préparation d'un E-Mail › Valider : si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB) → `controleSaisie` renvoie Faux
    //   → traduite : domain/rules/redaction-email.ts (Valider s'arrête sans écrire).
    verifierCorpsSansTabulation(input.CorpsEmail);
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EmailEditon>): Promise<EmailEditon> {
    // Règles d'origine relevées sur les écrans :
    // - [COU-R6] Préparation d'un E-Mail › Valider : si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB) → `controleSaisie` renvoie Faux
    //   → traduite : domain/rules/redaction-email.ts (Valider s'arrête sans écrire).
    verifierCorpsSansTabulation(input.CorpsEmail);
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
  }

  /**
   * Préparation d'un E-Mail › Valider (Préparation d'un E-Mail.Valider) : [COU-R6] ControleSaisie, puis
   * Ecrit_EmailEdition(sReferenceEtat, sCorps, sObjet) (docs/origine/procedures-2.md l. 455-471) : la ligne de même
   * ReferenceEtat est modifiée si elle existe, créée sinon.
   */
  async ecrire(saisie: RedactionEmail): Promise<EmailEditon> {
    verifierCorpsSansTabulation(saisie.CorpsEmail);
    const existante = (await this.repository.findAll()).find((ligne) => texteDuChamp(ligne.ReferenceEtat) === saisie.ReferenceEtat);
    const valeurs: Partial<EmailEditon> = { ReferenceEtat: saisie.ReferenceEtat, CorpsEmail: saisie.CorpsEmail, Objetemail: saisie.Objetemail };
    if (existante?.IDEMAIL_EDITON === undefined) return this.repository.create(valeurs);
    const id = String(existante.IDEMAIL_EDITON);
    const row = await this.repository.update(id, valeurs);
    if (!row) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
    return row;
  }
}
