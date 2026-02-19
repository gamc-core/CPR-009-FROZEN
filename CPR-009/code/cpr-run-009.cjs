/****************************************************************************************
 * [GREEN] CPR-RUN-009 — FROZEN ARTIFACT
 * [GREEN] This file is sealed.
 * [GREEN] It does not execute. It testifies.
 ****************************************************************************************/

const FROZEN = true;

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const RUN_ID = "cpr-run-009";
const ROOT = process.cwd();
const DIR = path.join(ROOT, "logs", RUN_ID);

const logFile = path.join(DIR, "runtime.log");
const stateFile = path.join(DIR, "state.json");
const summaryFile = path.join(DIR, "summary.json");

/****************************************************************************************
 * [GREEN] FROZEN GUARD — HARD STOP
 * [GREEN] If FROZEN === true, NOTHING below executes.
 * [GREEN] No logs, no folders, no timers, no side effects.
 ****************************************************************************************/

if (FROZEN) {
  process.stdout.write(
    `[CPR] ${RUN_ID} — FROZEN ARTIFACT\n` +
    `No execution performed.\n` +
    `This file exists as an operational fossil.\n`
  );
  process.exit(0);
}

/****************************************************************************************
 * [GREEN] BELOW THIS LINE: OPERATIONAL CODE
 * [GREEN] This section NEVER RUNS while FROZEN === true
 * [GREEN] Editing this section breaks fossil status.
 ****************************************************************************************/

if (!fs.existsSync(DIR)) {
  fs.mkdirSync(DIR, { recursive: true });
}

function log(msg) {
  const line = msg + "\n";
  process.stdout.write(line);
  fs.appendFileSync(logFile, line);
}

/****************************************************************************************
 * [GREEN] CONFIG LOAD
 ****************************************************************************************/

const cfg = JSON.parse(
  fs.readFileSync(path.join(__dirname, `budget-${RUN_ID}.json`), "utf-8")
);

let state = "DORMANT";
let history = [];

/****************************************************************************************
 * [GREEN] MEMORY SAMPLING
 ****************************************************************************************/

function listPids() {
  const out = execSync(
    "wmic process get Name,ProcessId,WorkingSetSize /FORMAT:CSV",
    { encoding: "utf-8" }
  );

  return out
    .split("\n")
    .slice(1)
    .map(l => l.trim())
    .filter(Boolean)
    .map(line => {
      const parts = line.split(",");
      return {
        name: parts[1] || "unknown",
        pid: Number(parts[2]),
        rssMb: Number(parts[3] || 0) / 1024 / 1024
      };
    })
    .filter(p => Number.isFinite(p.rssMb) && p.rssMb > 0);
}

/****************************************************************************************
 * [GREEN] STATISTICS
 ****************************************************************************************/

function percentile(arr, p) {
  if (!arr.length) return null;
  const sorted = [...arr].sort((a, b) => a - b);
  const i = Math.floor((p / 100) * sorted.length);
  return sorted[i];
}

/****************************************************************************************
 * [GREEN] MAIN LOOP
 ****************************************************************************************/

function loop() {
  const now = Date.now();
  const iso = new Date().toISOString();
  const mem = listPids().reduce((s, p) => s + p.rssMb, 0);

  // [GREEN] Cold start guard
  if (mem < 100) {
    log(`[CPR] ${iso} INIT waiting-for-valid-mem mem=${mem.toFixed(0)}MB`);
    return;
  }

  const pressure = mem / cfg.memory_budget_mb;

  history.push({ t: now, p: pressure });
  history = history.filter(x => now - x.t <= cfg.baseline_window_ms);

  const baseline = percentile(
    history.map(x => x.p),
    cfg.baseline_percentile
  );

  log(
    `[CPR] ${iso} ${state} mem=${mem.toFixed(0)}MB ` +
    `pressure=${pressure.toFixed(2)} baseline=${baseline?.toFixed(2)}`
  );

  if (state === "DORMANT" && pressure > cfg.entry_threshold) {
    state = "ACTIVE";
    log("[CPR] → ACTIVE");
  }

  if (state === "ACTIVE" && baseline && pressure < baseline * cfg.exit_factor) {
    state = "WITHDRAWN";
    log("[CPR] → WITHDRAWN");
  }

  fs.writeFileSync(
    stateFile,
    JSON.stringify({ state, baseline }, null, 2)
  );

  fs.writeFileSync(
    summaryFile,
    JSON.stringify(
      { timestamp: iso, state, pressure, baseline },
      null,
      2
    )
  );
}

/****************************************************************************************
 * [GREEN] LOOP START
 ****************************************************************************************/

log(`[CPR] START ${RUN_ID}`);
setInterval(loop, cfg.loop_ms);