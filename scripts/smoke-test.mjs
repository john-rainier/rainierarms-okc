import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const port = process.env.SMOKE_PORT || "3010";
const base = `http://127.0.0.1:${port}`;

const checks = [
  {
    path: "/",
    status: 200,
    includes: ["Rainier Arms", "Oklahoma City", "3208 Cooke Way"],
  },
  {
    path: "/staccato/",
    status: 200,
    includes: ["Staccato", "Oklahoma City"],
  },
  {
    path: "/contact/",
    status: 200,
    includes: ["Visit or Contact Rainier Arms Oklahoma City", "3208 Cooke Way", "(405) 764-0750"],
  },
  {
    path: "/ffl-transfers/",
    status: 200,
    includes: ["Oklahoma City FFL Transfers", "Non-NFA firearm transfers are $35"],
  },
  {
    path: "/gunsmithing/",
    status: 200,
    includes: ["Gunsmithing and custom AR builds in OKC", "3208 Cooke Way"],
  },
  {
    path: "/suppressors/",
    status: 200,
    includes: ["Buy a suppressor in Oklahoma City", "Form 4473"],
  },
  {
    path: "/ci-smoke-missing-page/nested/",
    status: 404,
    includes: ["This page is off the floor"],
  },
];

function startServer() {
  const child = spawn("npx", ["next", "start", "-p", port], {
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
    env: { ...process.env, PORT: port },
  });

  let output = "";
  const capture = (chunk) => {
    output += chunk.toString();
  };
  child.stdout.on("data", capture);
  child.stderr.on("data", capture);

  return { child, getOutput: () => output };
}

async function waitForServer(child, getOutput) {
  const started = Date.now();
  while (Date.now() - started < 60_000) {
    if (child.exitCode !== null) {
      throw new Error(
        `next start exited before becoming ready (code ${child.exitCode}).\n${getOutput()}`,
      );
    }
    try {
      const response = await fetch(`${base}/`, { redirect: "manual" });
      if (response.status > 0) return;
    } catch {
      // Server is still starting.
    }
    await delay(400);
  }
  throw new Error(`next start did not become ready.\n${getOutput()}`);
}

async function runChecks() {
  const failures = [];

  for (const check of checks) {
    const response = await fetch(`${base}${check.path}`, {
      redirect: "follow",
    });
    const body = await response.text();
    const missing = check.includes.filter((text) => !body.includes(text));

    if (response.status !== check.status || missing.length > 0) {
      failures.push(
        [
          `${check.path}: expected ${check.status}, got ${response.status}`,
          missing.length > 0 ? `missing text: ${missing.join(" | ")}` : null,
        ]
          .filter(Boolean)
          .join("; "),
      );
    } else {
      console.log(`ok ${response.status} ${check.path}`);
    }
  }

  if (failures.length > 0) {
    throw new Error(`Smoke test failed:\n- ${failures.join("\n- ")}`);
  }
}

function stopServer(child) {
  if (!child.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
}

const { child, getOutput } = startServer();
let exitCode = 0;

try {
  await waitForServer(child, getOutput);
  await runChecks();
  console.log("Smoke test passed.");
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  exitCode = 1;
} finally {
  stopServer(child);
  child.stdout.destroy();
  child.stderr.destroy();
  await delay(500);
  try {
    process.kill(-child.pid, "SIGKILL");
  } catch {
    // The process group already exited.
  }
}

process.exit(exitCode);
