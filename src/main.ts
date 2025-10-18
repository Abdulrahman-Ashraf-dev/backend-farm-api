import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { config } from 'dotenv';

async function bootstrap() {
  config();
  console.log('DB_HOST:', process.env.DB_HOST); // ✅ Test here
  console.log('DB_PORT:', process.env.DB_PORT); // ✅ Test here
  console.log('DB_USER:', process.env.DB_USER); // ✅ Test here
  console.log('DB_PASS:', process.env.DB_PASS); // ✅ Test here
  console.log('DB_NAME:', process.env.DB_NAME); // ✅ Test here
  console.log('NODE_ENV:', process.env.NODE_ENV); // ✅ Test here
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((err) => {
  console.error('❌ Error starting NestJS app:', err);
});
