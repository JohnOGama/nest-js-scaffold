import * as fs from "fs";
import * as path from "path";

/**
 * Dynamically imports all .entity files under a given base directory.
 * Works with both .ts (development) and .js (production) files.
 */
export async function importEntities(baseDir: string): Promise<Record<string, any>> {
  const entities: Record<string, any> = {};

  async function importSchemasRecursively(dir: string) {
    if (!fs.existsSync(dir)) {
      console.warn(`Directory does not exist: ${dir}`);
      return;
    }

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await importSchemasRecursively(fullPath);
      } else if (entry.isFile() && (entry.name.endsWith(".entity.js") || entry.name.endsWith(".entity.ts"))) {
        try {
          // Convert to absolute path
          const absolutePath = path.resolve(fullPath);
          const modulePath = absolutePath.endsWith(".js") ? absolutePath.replace(/\.js$/, "") : absolutePath;

          const module = await import(modulePath);
          Object.assign(entities, module);
        } catch (error) {
          console.error(`Failed to import ${fullPath}:`, error);
          throw error;
        }
      }
    }
  }

  await importSchemasRecursively(baseDir);
  return entities;
}
