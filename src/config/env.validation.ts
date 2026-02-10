import { plainToInstance } from "class-transformer";
import { IsEnum, IsString, validateSync } from "class-validator";

enum Environment {
  Development = "development",
  Production = "production",
}

class EnvironmentVariables {
  @IsEnum(Environment, {
    message: "NODE_ENV must be one of: development, production",
  })
  NODE_ENV: string;

  @IsString({
    message: "PORT must be a valid number string",
  })
  PORT: string;

  @IsString({
    message: "DATABASE_URL must be a string",
  })
  DATABASE_URL: string;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) => {
        if (error.constraints) {
          return `${error.property}: ${Object.values(error.constraints).join(", ")}`;
        }
        return `${error.property} has failed validation`;
      })
      .join("; ");
    throw new Error(`Environment validation failed: ${errorMessages}`);
  }
  return validatedConfig;
}
