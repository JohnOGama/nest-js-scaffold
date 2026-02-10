import { Module } from "@nestjs/common";
import { DatabaseModule, DRIZZLE } from "../database/database.module";
import authConnection from "src/config/auth";

export const AUTH = Symbol("AUTH");

@Module({
  imports: [DatabaseModule],
  providers: [
    {
      provide: AUTH,
      inject: [DRIZZLE],
      useFactory: (db) => {
        return authConnection(db);
      },
    },
  ],
  exports: [AUTH],
})
export class AuthModule {}
