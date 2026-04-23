import type { ScanResult } from "../shared/types.js";
import type { ReporterConfig } from "../config/types.js";
import { printTerminalReport } from "./terminal.js";
import { printJsonReport } from "./json.js";

export interface ReportOptions {
  json?: boolean;
}

export function report(
  result: ScanResult,
  cfg: ReporterConfig,
  opts: ReportOptions = {}
): void {
  if (opts.json) {
    printJsonReport(result);
  } else {
    printTerminalReport(result, cfg);
  }
}
