import type { ScanResult } from "../shared/types.js";
import { sortBySeverity, countBySeverity } from "../shared/severity.js";

export interface JsonReport {
  version: string;
  target: string;
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  pagesScanned?: number;
  summary: {
    total: number;
    critical?: number;
    high?: number;
    medium?: number;
    low?: number;
    info?: number;
  };
  findings: Array<{
    severity: string;
    title: string;
    detail: string;
    fix?: string;
    cwe?: string;
    cvss?: number;
    source?: string;
    location?: string;
  }>;
}

export function buildJsonReport(result: ScanResult): JsonReport {
  const sorted = sortBySeverity(result.findings);
  const counts = countBySeverity(sorted);

  return {
    version: "1.0.0",
    target: result.target,
    startedAt: result.startedAt.toISOString(),
    finishedAt: result.finishedAt.toISOString(),
    durationMs: result.finishedAt.getTime() - result.startedAt.getTime(),
    ...(result.pagesScanned !== undefined && { pagesScanned: result.pagesScanned }),
    summary: {
      total: sorted.length,
      ...counts,
    },
    findings: sorted.map((f) => ({
      severity: f.severity,
      title: f.title,
      detail: f.detail,
      ...(f.fix      && { fix: f.fix }),
      ...(f.cwe      && { cwe: f.cwe }),
      ...(f.cvss !== undefined && { cvss: f.cvss }),
      ...(f.source   && { source: f.source }),
      ...(f.location && { location: f.location }),
    })),
  };
}

export function printJsonReport(result: ScanResult): void {
  const report = buildJsonReport(result);
  process.stdout.write(JSON.stringify(report, null, 2) + "\n");
}
