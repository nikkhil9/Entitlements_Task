import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: ['http://localhost:3001', 'https://example.com'], // Allowed origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',       // Allowed HTTP methods
    credentials: true,                                        // Allow cookies
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
