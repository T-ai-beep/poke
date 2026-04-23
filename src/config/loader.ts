import { existsSync } from "fs";
import { resolve, join } from "path";
import { pathToFileURL } from "url";
import { DEFAULT_CONFIG } from "./defaults.js";
import type { PokeConfig } from "./types.js";

function deepMerge<T extends object>(base: T, override: Partial<T>): T {
  const result = { ...base };
  for (const key of Object.keys(override) as (keyof T)[]) {
    const v = override[key];
    if (v !== undefined && v !== null) {
      if (
        typeof v === "object" &&
        !Array.isArray(v) &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        (result as Record<string, unknown>)[key as string] = deepMerge(
          base[key] as object,
          v as object
        );
      } else {
        result[key] = v as T[typeof key];
      }
    }
  }
  return result;
}

/**
 * Loads poke.config.ts (or poke.config.js) from the current working directory.
 * Falls back to DEFAULT_CONFIG if no config file is found.
 */
export async function loadConfig(cwd?: string): Promise<PokeConfig> {
  const dir = cwd ?? process.cwd();

  const candidates = [
    join(dir, "poke.config.ts"),
    join(dir, "poke.config.js"),
    join(dir, "poke.config.mjs"),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      try {
        const fileUrl = pathToFileURL(resolve(candidate)).href;
        // ts-node / tsx will handle .ts if the user runs via those runtimes.
        // For plain node, only .js / .mjs will work at runtime.
        const mod = await import(fileUrl);
        const userConfig: Partial<PokeConfig> = mod.default ?? mod;
        return deepMerge(DEFAULT_CONFIG, userConfig);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.warn(`  ⚠  Could not load ${candidate}: ${msg}`);
        console.warn(`  ⚠  Falling back to default config.\n`);
      }
    }
  }

  return { ...DEFAULT_CONFIG };
}
