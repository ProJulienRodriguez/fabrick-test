import { ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common';
import { BusinessError, type ErrorCategory } from './business-error';

/** Réponse HTTP, réduite à ce que le filtre utilise (sans dépendre des types d'Express). */
interface HttpResponse {
  status(code: number): { json(body: unknown): void };
}

/** Statut HTTP de chaque catégorie d'erreur métier. */
export const STATUT_HTTP: Readonly<Record<ErrorCategory, [number, string]>> = {
  invalid: [400, 'Bad Request'],
  not_found: [404, 'Not Found'],
  conflict: [409, 'Conflict'],
  forbidden: [403, 'Forbidden'],
  not_implemented: [501, 'Not Implemented'],
};

/** Corps de réponse d'une BusinessError : { statusCode, message, error } (forme NestJS), plus `code` s'il existe. */
export function corpsDeReponse(error: BusinessError): { statusCode: number; message: string; error: string; code?: string } {
  const [statusCode, label] = STATUT_HTTP[error.category];
  const corps = { statusCode, message: error.message, error: label };
  return error.code === undefined ? corps : { ...corps, code: error.code };
}

/** Traduit une BusinessError en réponse HTTP { statusCode, message, error } (forme NestJS). */
@Catch(BusinessError)
export class BusinessErrorFilter implements ExceptionFilter {
  catch(error: BusinessError, host: ArgumentsHost): void {
    const corps = corpsDeReponse(error);
    host.switchToHttp().getResponse<HttpResponse>().status(corps.statusCode).json(corps);
  }
}
