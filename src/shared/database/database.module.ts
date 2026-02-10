import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { poolConnection } from "./utils/pool-connection";
import * as path from "path";
import { importEntities } from "./utils/import-entities";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
export const DRIZZLE = Symbol("DRIZZLE");

@Module({
  providers: [
    {
      provide: DRIZZLE,
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const databaseUrl = configService.getOrThrow<string>("database.url");
        const pool = poolConnection(databaseUrl);
        const isCompiled = __filename.includes(path.sep + "dist" + path.sep);
        const schemaDir = isCompiled
          ? path.join(process.cwd(), "dist/modules")
          : path.join(process.cwd(), "src/modules");
        const schema = await importEntities(schemaDir);
        return drizzle(pool, { schema }) as NodePgDatabase<typeof schema>;
      },
    },
  ],
  exports: [DRIZZLE],
})
export class DatabaseModule {}
