#!/usr/bin/env node
// Runs when Claude finishes a turn. If files changed but BUILD_LOG.md did not, ask Claude to add an entry.
import { execSync } from "node:child_process";
let raw = "";
process.stdin.on("data", (d) => (raw += d));
process.stdin.on("end", () => {
  try { if (JSON.parse(raw).stop_hook_active) process.exit(0); } catch {}
  let changed = "";
  try { changed = execSync("git status --porcelain", { encoding: "utf8" }); } catch { process.exit(0); }
  const files = changed.split("\n").filter(Boolean).map((l) => l.slice(3));
  const real = files.filter((f) => !/^(\.claude\/(state|hooks)\/|node_modules\/|dist\/)/.test(f));
  if (real.length && !real.includes("BUILD_LOG.md")) {
    console.error("You changed files but did not update BUILD_LOG.md. Add a short dated entry (what changed, why, how to check), then finish.");
    process.exit(2);
  }
  process.exit(0);
});
