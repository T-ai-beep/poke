import type { PokeConfig } from "../config/types.js";

// Phase 3+ will fully implement this.
export async function runAudit(args: string[], config: PokeConfig): Promise<void> {
  console.log("  ⚙  audit command — coming in Phase 3");
  console.log(`  Args: ${args.join(" ") || "(none)"}`);
}
