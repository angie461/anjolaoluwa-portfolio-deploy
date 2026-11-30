#!/usr/bin/env node
// Gate 1 (commit) and Gate 2 (publish). Runs before every Bash command Claude Code makes.
// Exit 2 = block and tell Claude why. Exit 0 = allow.
import { execSync } from "node:child_process";

let raw = "";
process.stdin.on("data", (d) => (raw += d));
process.stdin.on("end", () => {
  let cmd = "";
  try { cmd = JSON.parse(raw).tool_input?.command ?? ""; } catch { process.exit(0); }

  const block = (msg) => { console.error("BLOCKED by safety gate: " + msg); process.exit(2); };
  const run = (c) => { try { return execSync(c, { encoding: "utf8" }).trim(); } catch { return ""; } };
  const secretLike = /(^|\/)(\.env(\..+)?|.*\.pem|id_rsa.*|.*\.p12|credentials\.json)$/;
  const allowed = /\.env\.example$/;
  const bad = (files) => files.split("\n").filter((f) => f && secretLike.test(f) && !allowed.test(f));

  // Always blocked
  if (/git\s+push\b[^|;&]*(--force\b|--force-with-lease|\s-f\b)/.test(cmd)) block("force-push is not allowed.");
  if (/\brm\s+-[a-zA-Z]*r[a-zA-Z]*f?\s+(\/|~|\$HOME)(\s|$)/.test(cmd)) block("deleting the whole drive or home folder is not allowed.");

  // Gate 1: saving work
  if (/\bgit\s+commit\b/.test(cmd)) {
    const hits = bad(run("git diff --cached --name-only"));
    if (hits.length) block("secret-style files are staged: " + hits.join(", ") + ". Unstage them (git reset <file>) and make sure .gitignore lists them.");
  }

  // Gate 2: publishing
  if (/\bgit\s+push\b/.test(cmd)) {
    const hits = bad(run("git ls-files"));
    if (hits.length) block("secret-style files are tracked by git: " + hits.join(", ") + ". Remove them from git before pushing.");
    if (!run("git check-ignore BUILD_LOG.md") && !run("git log -1 --format=%H -- BUILD_LOG.md")) block("BUILD_LOG.md has never been committed. Add a log entry first.");
  }
  process.exit(0);
});
