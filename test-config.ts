import { loadConfig } from "./src/config/loader.js";
const cfg = await loadConfig();
console.log(JSON.stringify(cfg, null, 2));