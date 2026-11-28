import * as modules from "node:module";
export function ensureEnvironment() {
  const [major, minor] = process.versions.node.split(".").map(Number);
  if (major < 22 || (major === 22 && minor < 13) || typeof modules.stripTypeScriptTypes !== "function") {
    throw new Error("NODE_UNSUPPORTED: HOTA requires Node 22.13+ with stripTypeScriptTypes. Use a supported Node executable; no npm install is required.");
  }
  return modules.stripTypeScriptTypes;
}
