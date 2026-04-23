import type { Severity } from "./types.js";

export const SEVERITY_ORDER: Severity[] = [
  "critical",
  "high",
  "medium",
  "low",
  "info",
  "error",
];

export interface SeverityMeta {
  label: string;
  /** ANSI color code — used by terminal reporter */
  ansi: string;
  /** Emoji badge */
  badge: string;
}

export const SEVERITY_META: Record<Severity, SeverityMeta> = {
  critical: { label: "CRITICAL", ansi: "\x1b[41;37;1m", badge: "🔴" },
  high:     { label: "HIGH",     ansi: "\x1b[31;1m",    badge: "🟠" },
  medium:   { label: "MEDIUM",   ansi: "\x1b[33;1m",    badge: "🟡" },
  low:      { label: "LOW",      ansi: "\x1b[36m",      badge: "🔵" },
  info:     { label: "INFO",     ansi: "\x1b[90m",      badge: "⚪" },
  error:    { label: "ERROR",    ansi: "\x1b[41;37;1m", badge: "💥" },
};

export function sortBySeverity<T extends { severity: Severity }>(findings: T[]): T[] {
  return [...findings].sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity)
  );
}

export function countBySeverity<T extends { severity: Severity }>(
  findings: T[]
): Partial<Record<Severity, number>> {
  const counts: Partial<Record<Severity, number>> = {};
  for (const f of findings) {
    counts[f.severity] = (counts[f.severity] ?? 0) + 1;
  }
  return counts;
}

/** Returns true if the severity is critical or high. */
export function isCriticalOrHigh(severity: Severity): boolean {
  return severity === "critical" || severity === "high";
}
