#!/usr/bin/env node
import { ensureEnvironment } from "./environment.mjs";
try {
  ensureEnvironment();
  console.log("RESULT: OK\nNODE: " + process.versions.node + "\nTYPECHECK: not-run (native type stripping only)");
} catch (error) {
  console.error("RESULT: FAIL | " + error.message);
  process.exitCode = 1;
}
