import type { PokeConfig } from "./src/config/types.js";

const config: Partial<PokeConfig> = {
  // Uncomment and set a password to enable scanning external targets with --allow-external
  // externalAccessCode: "your-secret-password-here",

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
    // Set to "check" to auto-run AI triage on every scan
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

export default config;
