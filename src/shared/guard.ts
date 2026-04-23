import { createInterface } from "readline";
import type { PokeConfig } from "../config/types.js";

const LOCALHOST_PATTERNS = [
  /^localhost$/i,
  /^127\.\d+\.\d+\.\d+$/,
  /^::1$/,
  /^0\.0\.0\.0$/,
  /^\[::1\]$/,
];

export function isLocalhost(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return LOCALHOST_PATTERNS.some((p) => p.test(hostname));
  } catch {
    return false;
  }
}

function prompt(question: string): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

/**
 * Enforces the localhost guard.
 *
 * - Localhost targets: always allowed.
 * - External targets with no accessCode configured: hard block.
 * - External targets with accessCode configured: prompt for it.
 *
 * Returns true if the scan should proceed, false (or throws) if it should not.
 */
export async function enforceGuard(
  url: string,
  config: Pick<PokeConfig, "externalAccessCode">,
  allowExternal = false
): Promise<boolean> {
  if (isLocalhost(url)) return true;

  const reset = "\x1b[0m";
  const red   = "\x1b[31;1m";
  const yellow = "\x1b[33;1m";
  const dim   = "\x1b[2m";

  if (!allowExternal) {
    console.error(
      `\n  ${red}✖  External targets are blocked by default.${reset}\n` +
      `  ${dim}Use --allow-external to scan non-localhost targets.${reset}\n` +
      `  ${dim}You are responsible for having explicit permission to test this target.${reset}\n`
    );
    process.exit(1);
  }

  if (!config.externalAccessCode) {
    console.error(
      `\n  ${red}✖  External targets require an access code.${reset}\n` +
      `  ${dim}Set externalAccessCode in poke.config.ts to enable external scanning.${reset}\n`
    );
    process.exit(1);
  }

  console.log(
    `\n  ${yellow}⚠  External target detected: ${url}${reset}\n` +
    `  ${dim}You must have explicit written permission to scan this target.${reset}`
  );

  const entered = await prompt("  Enter access code: ");

  if (entered !== config.externalAccessCode) {
    console.error(`\n  ${red}✖  Incorrect access code. Aborting.${reset}\n`);
    process.exit(1);
  }

  console.warn(
    `\n  ${yellow}⚠  Proceeding. You accept full responsibility for this scan.${reset}\n`
  );

  return true;
}
