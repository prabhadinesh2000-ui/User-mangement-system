import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { testConnection } from './database/database';
// import * as cookieParser from 'cookie-parser';
// import cookieParser from 'cookie-parser';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.use(cookieParser());
    await testConnection();

  app.enableCors({
      origin: 'http://localhost:5173', // React app
      credentials: true,
    });
    await app.listen(process.env.PORT ?? 3000);
  }
bootstrap();
