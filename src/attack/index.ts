import type { PokeConfig } from "../config/types.js";

// Phase 2 will fully implement this.
export async function runAttack(args: string[], config: PokeConfig): Promise<void> {
  console.log("  ⚙  attack command — coming in Phase 2");
  console.log(`  Args: ${args.join(" ") || "(none)"}`);
}
