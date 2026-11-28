import { ArgumentsHost, Catch, type ExceptionFilter } from '@nestjs/common';
import { BusinessError, type ErrorCategory } from './business-error';

/** Réponse HTTP, réduite à ce que le filtre utilise (sans dépendre des types d'Express). */
interface HttpResponse {
  status(code: number): { json(body: unknown): void };
}

const STATUS: Record<ErrorCategory, [number, string]> = {
  invalid: [400, 'Bad Request'],
  not_found: [404, 'Not Found'],
  conflict: [409, 'Conflict'],
  forbidden: [403, 'Forbidden'],
  not_implemented: [501, 'Not Implemented'],
};

/** Traduit une BusinessError en réponse HTTP { statusCode, message, error } (forme NestJS). */
@Catch(BusinessError)
export class BusinessErrorFilter implements ExceptionFilter {
  catch(error: BusinessError, host: ArgumentsHost): void {
    const [statusCode, label] = STATUS[error.category];
    host
      .switchToHttp()
      .getResponse<HttpResponse>()
      .status(statusCode)
      .json({ statusCode, message: error.message, error: label });
  }
}
