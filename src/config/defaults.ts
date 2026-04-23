import type { PokeConfig } from "./types.js";

export const DEFAULT_CONFIG: PokeConfig = {
  externalAccessCode: undefined,

  attack: {
    crawl: false,
    pages: 20,
    json: false,
  },

  audit: {
    languages: ["js", "ts", "py", "go", "rs", "java"],
    detectors: ["taint", "auth", "secrets", "pollution", "deserialize"],
    json: false,
  },

  ai: {
    defaultFlag: null,
    model: "claude-sonnet-4-20250514",
  },

  reporter: {
    color: true,
    showFixes: true,
    showCwe: true,
    showCvss: true,
  },
};
