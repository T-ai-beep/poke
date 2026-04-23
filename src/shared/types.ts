export type Severity = "critical" | "high" | "medium" | "low" | "info" | "error";

export interface Finding {
  severity: Severity;
  title: string;
  detail: string;
  fix?: string;
  cwe?: string;
  cvss?: number;
  source?: "attack" | "audit";
  location?: string; // file:line for audit findings
}

export interface ScanResult {
  target: string;
  startedAt: Date;
  finishedAt: Date;
  findings: Finding[];
  pagesScanned?: number;
}

export interface CommandOptions {
  json?: boolean;
  check?: boolean;
  safety?: boolean;
  exploit?: boolean;
  report?: boolean;
}

export interface AttackOptions extends CommandOptions {
  crawl?: boolean;
  pages?: number;
  allowExternal?: boolean;
}

export interface AuditOptions extends CommandOptions {
  lang?: string[];
  only?: string[];
  branch?: string;
  depth?: number;
}
