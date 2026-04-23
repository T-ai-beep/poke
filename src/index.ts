#!/usr/bin/env node

import { loadConfig } from "./config/loader.js";

const BOLD  = "\x1b[1m";
const DIM   = "\x1b[2m";
const WHITE = "\x1b[37;1m";
const CYAN  = "\x1b[36;1m";
const RED   = "\x1b[31;1m";
const R     = "\x1b[0m";

function printHelp(): void {
  console.log(`
${BOLD}${WHITE}  🛡️  poke — Security Scanner${R}

  ${BOLD}Usage:${R}
    poke ${CYAN}attack${R} <url> [options]
    poke ${CYAN}audit${R}  <path|github-url> [options]

  ${BOLD}attack${R} — Active HTTP vulnerability scanner
    --crawl              Crawl and scan all discovered pages
    --pages=N            Max pages to crawl (default: 20)
    --allow-external     Allow scanning non-localhost targets
    --json               Machine-readable JSON output
    --check              AI triage: kill false positives, confidence scores
    --safety             AI fix guidance ordered by priority
    --exploit            AI: exact payloads, CVSS scores, CVE drafts
    --report             AI: full disclosure document (markdown)

  ${BOLD}audit${R} — Static source code analysis
    --lang js,ts,py,...  Languages to scan (default: all)
    --only taint,auth,...Detectors to run (default: all)
    --branch <name>      Git branch (GitHub URLs only)
    --depth <n>          Clone depth (GitHub URLs only)
    --json               Machine-readable JSON output
    --check / --safety / --exploit / --report   (same as attack)

  ${BOLD}Examples:${R}
    ${DIM}poke attack http://localhost:3000${R}
    ${DIM}poke attack http://localhost:3000 --crawl --pages=50${R}
    ${DIM}poke attack https://staging.example.com --allow-external --check${R}
    ${DIM}poke audit ./my-app${R}
    ${DIM}poke audit https://github.com/org/repo --only secrets,taint${R}
    ${DIM}poke audit ./my-app --exploit --json${R}
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
    printHelp();
    process.exit(0);
  }

  const [command, ...rest] = args;

  if (command !== "attack" && command !== "audit") {
    console.error(`${RED}  ✖  Unknown command: ${command}${R}`);
    console.error(`  Run ${DIM}poke --help${R} for usage.\n`);
    process.exit(1);
  }

  // Load config (merges poke.config.ts with defaults)
  const config = await loadConfig();

  if (command === "attack") {
    const { runAttack } = await import("./attack/index.js");
    await runAttack(rest, config);
  } else {
    const { runAudit } = await import("./audit/index.js");
    await runAudit(rest, config);
  }
}

main().catch((err) => {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(`\n  ${RED}Fatal error:${R} ${msg}\n`);
  process.exit(1);
});
