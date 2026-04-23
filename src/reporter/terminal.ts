import type { Finding, ScanResult } from "../shared/types.js";
import type { ReporterConfig } from "../config/types.js";
import { SEVERITY_ORDER, SEVERITY_META, sortBySeverity, countBySeverity } from "../shared/severity.js";

const R = "\x1b[0m";          // reset
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";
const GREEN = "\x1b[32;1m";
const WHITE = "\x1b[37;1m";
const CYAN = "\x1b[36m";

function colorize(cfg: ReporterConfig, text: string, ansi: string): string {
  return cfg.color ? `${ansi}${text}${R}` : text;
}

function hr(cfg: ReporterConfig, char = "━", len = 60): string {
  const line = char.repeat(len);
  return cfg.color ? `${BOLD}${line}${R}` : line;
}

function severityTag(cfg: ReporterConfig, severity: Finding["severity"]): string {
  const meta = SEVERITY_META[severity];
  const tag = `[${meta.label}]`;
  return cfg.color ? `${meta.ansi}${tag}${R}` : tag;
}

export function printTerminalReport(result: ScanResult, cfg: ReporterConfig): void {
  const { findings, target } = result;
  const duration = ((result.finishedAt.getTime() - result.startedAt.getTime()) / 1000).toFixed(1);

  console.log("\n");
  console.log(hr(cfg));
  console.log(
    cfg.color
      ? `${BOLD}${WHITE}  🔍 poke report — ${target}${R}`
      : `  poke report — ${target}`
  );
  if (result.pagesScanned !== undefined) {
    console.log(cfg.color ? `${DIM}  Pages scanned: ${result.pagesScanned}${R}` : `  Pages scanned: ${result.pagesScanned}`);
  }
  console.log(cfg.color ? `${DIM}  Scan time: ${duration}s${R}` : `  Scan time: ${duration}s`);
  console.log(hr(cfg));

  if (findings.length === 0) {
    console.log(
      cfg.color
        ? `\n${GREEN}  ✅ No issues found! Your target looks clean.\n${R}`
        : "\n  ✅ No issues found!\n"
    );
    return;
  }

  const sorted = sortBySeverity(findings);
  const counts = countBySeverity(sorted);

  // Summary
  console.log(cfg.color ? `\n${BOLD}  Summary:${R}` : "\n  Summary:");
  for (const sev of SEVERITY_ORDER) {
    const n = counts[sev];
    if (!n) continue;
    const tag = severityTag(cfg, sev);
    console.log(`    ${tag}  ${n} issue${n > 1 ? "s" : ""}`);
  }
  console.log("\n" + hr(cfg) + "\n");

  // Findings
  for (const f of sorted) {
    const tag = severityTag(cfg, f.severity);

    console.log(`  ${tag} ${cfg.color ? BOLD : ""}${f.title}${cfg.color ? R : ""}`);
    console.log(`  ${cfg.color ? DIM : ""}Problem:${cfg.color ? R : ""} ${f.detail}`);

    if (f.location) {
      console.log(`  ${cfg.color ? DIM : ""}Location:${cfg.color ? R : ""} ${f.location}`);
    }

    if (cfg.showCwe && f.cwe) {
      console.log(`  ${cfg.color ? CYAN : ""}CWE:${cfg.color ? R : ""} ${f.cwe}`);
    }

    if (cfg.showCvss && f.cvss !== undefined) {
      const cvssColor = f.cvss >= 9.0 ? "\x1b[31;1m" : f.cvss >= 7.0 ? "\x1b[33;1m" : "\x1b[36m";
      const cvssStr = `CVSS ${f.cvss.toFixed(1)}`;
      console.log(`  ${cfg.color ? cvssColor : ""}${cvssStr}${cfg.color ? R : ""}`);
    }

    if (cfg.showFixes && f.fix) {
      console.log(`  ${cfg.color ? GREEN : ""}Fix:${cfg.color ? R : ""} ${f.fix}`);
    }

    console.log();
  }

  console.log(hr(cfg));
  console.log(
    cfg.color
      ? `${DIM}\n  Total: ${sorted.length} issue${sorted.length > 1 ? "s" : ""} found in ${duration}s\n${R}`
      : `\n  Total: ${sorted.length} issue${sorted.length > 1 ? "s" : ""} found in ${duration}s\n`
  );
}
