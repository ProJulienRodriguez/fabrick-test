import { Body, Controller, HttpCode, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { estConfirme } from '../../../../core/confirmation';
import { parseOrBadRequest } from '../../../../core/validation';
import { ImportContactsService } from '../../application/import-contacts.service';
import { ImportsTraitementsService } from '../../application/imports-traitements.service';
import type { FeuImport, LigneContactImport } from '../../domain/rules/controle-import-contacts';
import { ConfirmationImportSchema, ImportContactsSchema, SaisieImportContactsSchema } from '../schemas/imports.schema';

/** Plafond du fichier téléversé (5 Mo) : limite technique de la cible, absente de l'origine. */
const TAILLE_MAX_FICHIER = 5 * 1024 * 1024;

/** /imports : traitements des écrans d'import (Fen_Import_*), voir CONTRAT.md. */
@Controller('imports')
export class ImportsController {
  constructor(
    private readonly contacts: ImportContactsService,
    private readonly traitements: ImportsTraitementsService,
  ) {}

  /** Importation des contacts, SelFichier → MAJ_fichier_Import : fichier Excel téléversé (champ « fichier »). */
  @Post('contacts/lire')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('fichier', { limits: { fileSize: TAILLE_MAX_FICHIER, files: 1 } }))
  async lireContacts(@UploadedFile() fichier: { buffer?: Buffer } | undefined): Promise<{ lignes: LigneContactImport[] }> {
    return { lignes: await this.contacts.lire(fichier?.buffer) };
  }

  /** Importation des contacts, « Actualiser » (controles_champs). */
  @Post('contacts/controler')
  @HttpCode(200)
  controlerContacts(@Body() body: unknown): Promise<{ feux: FeuImport[]; importPossible: boolean }> {
    return this.contacts.controler(parseOrBadRequest(SaisieImportContactsSchema, body));
  }

  /** Importation des contacts, « Valider » (RAD_VALIDE). */
  @Post('contacts')
  @HttpCode(200)
  importerContacts(@Body() body: unknown): Promise<{ importes: number; message: string }> {
    const saisie = parseOrBadRequest(ImportContactsSchema, body);
    return this.contacts.importer({ nomFichier: saisie.nomFichier, lignes: saisie.lignes }, estConfirme(saisie));
  }

  /** Importation des apporteurs, « Valider ». */
  @Post('apporteurs')
  @HttpCode(200)
  importerApporteurs(@Body() body: unknown): Promise<never> {
    return this.traitements.importerApporteurs(estConfirme(parseOrBadRequest(ConfirmationImportSchema, body ?? {})));
  }

  /** Importation des données de Violes, « Valider ». */
  @Post('violes')
  @HttpCode(200)
  importerVioles(@Body() body: unknown): Promise<never> {
    return this.traitements.importerVioles(estConfirme(parseOrBadRequest(ConfirmationImportSchema, body ?? {})));
  }

  /** Importation des collectes, « Valider ». */
  @Post('collectes')
  @HttpCode(200)
  importerCollectes(@Body() body: unknown): Promise<never> {
    return this.traitements.importerCollectes(estConfirme(parseOrBadRequest(ConfirmationImportSchema, body ?? {})));
  }

  /** Importation des apports, « Valider ». */
  @Post('apports')
  @HttpCode(200)
  importerApports(@Body() body: unknown): Promise<never> {
    return this.traitements.importerApports(estConfirme(parseOrBadRequest(ConfirmationImportSchema, body ?? {})));
  }
}
