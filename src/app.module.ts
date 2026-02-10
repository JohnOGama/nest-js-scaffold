import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import configuration from "./config/configuration";
import { validate } from "./config/env.validation";
import { DatabaseModule } from "./shared/database/database.module";
import { LoggerModule } from "./shared/logger/logger.module";
import { HealthModule } from "./modules/health/health.module";
import { AuthModule } from "./shared/auth/auth.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate,
      envFilePath: "./src/env/.env",
    }),
    LoggerModule,
    HealthModule,
    DatabaseModule,
    AuthModule,
  ],
})
export class AppModule {}
