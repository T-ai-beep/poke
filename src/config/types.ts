export interface AttackConfig {
  crawl: boolean;
  pages: number;
  json: boolean;
}

export interface AuditConfig {
  languages: string[];
  detectors: string[];
  json: boolean;
}

export interface AiConfig {
  /** Which AI flag to auto-run on every scan. Set to null to disable. */
  defaultFlag: "check" | "safety" | "exploit" | "report" | null;
  model: string;
}

export interface ReporterConfig {
  color: boolean;
  showFixes: boolean;
  showCwe: boolean;
  showCvss: boolean;
}

export interface PokeConfig {
  /**
   * Password required to scan external (non-localhost) targets.
   * If not set, external targets are hard-blocked even with --allow-external.
   */
  externalAccessCode?: string;

  attack: AttackConfig;
  audit: AuditConfig;
  ai: AiConfig;
  reporter: ReporterConfig;
}
