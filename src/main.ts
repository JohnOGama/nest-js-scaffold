import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { API_VERSION } from "./common/constants/app.constants";
import { ConfigService } from "@nestjs/config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Global prefix
  app.setGlobalPrefix(API_VERSION);

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = configService.getOrThrow<number>("app.port");
  await app.listen(port, "0.0.0.0");

  console.log("═══════════════════════════════════════════════════════════");
  console.log(`✅ Application is running successfully!`);
  console.log(`📍 Local URL: http://localhost:${port}/${API_VERSION}`);
  console.log(`🌐 Network URL: http://0.0.0.0:${port}/${API_VERSION}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
  console.log(`⏰ Started at: ${new Date().toISOString()}`);
  console.log("═══════════════════════════════════════════════════════════");
}
bootstrap().catch((err) => {
  console.error("═══════════════════════════════════════════════════════════");
  console.error("❌ Error starting server:");
  console.error("═══════════════════════════════════════════════════════════");
  console.error(err);
  if (err instanceof Error) {
    console.error(`   Message: ${err.message}`);
    console.error(`   Stack: ${err.stack}`);
  }
  console.error("═══════════════════════════════════════════════════════════");
  process.exit(1);
});
