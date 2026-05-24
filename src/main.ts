import { NestFactory } from '@nestjs/core';
import { LibraryModule } from './library.module';
import { HttpExceptionFilter } from './filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(LibraryModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  await app.listen(3002);
}

void bootstrap();
