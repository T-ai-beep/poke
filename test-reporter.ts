import { report } from "./src/reporter/index.js";
import type { ScanResult } from "./src/shared/types.js";

const result: ScanResult = {
  target: "http://localhost:3000",
  startedAt: new Date(Date.now() - 3200),
  finishedAt: new Date(),
  pagesScanned: 5,
  findings: [
    { severity: "critical", title: "SQL Injection", detail: "User input flows into raw query in /login", cwe: "CWE-89", cvss: 9.8, fix: "Use parameterised queries", source: "attack" },
    { severity: "high",     title: "Missing HSTS",  detail: "Strict-Transport-Security header absent", cwe: "CWE-319", cvss: 7.4, fix: "Add Strict-Transport-Security: max-age=31536000" },
    { severity: "low",      title: "No X-Frame-Options", detail: "Clickjacking possible", fix: "Add X-Frame-Options: DENY" },
  ],
};

report(result, { color: true, showFixes: true, showCwe: true, showCvss: true });
console.log("\n--- JSON ---\n");
report(result, { color: true, showFixes: true, showCwe: true, showCvss: true }, { json: true });