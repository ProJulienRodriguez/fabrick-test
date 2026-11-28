import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { env } from './core/config/env';
import { BusinessErrorFilter } from './core/errors/business-error.filter';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new BusinessErrorFilter());
  // HOST=0.0.0.0 dans un conteneur (docker-compose.yml) ; 127.0.0.1 par défaut, sur le poste.
  await app.listen(env.port, env.host);
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
