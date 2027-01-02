import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const port = process.env.SMOKE_PORT || "3010";
const base = `http://127.0.0.1:${port}`;

const checks = [
  {
    path: "/",
    status: 200,
    title: "Rainier Arms OKC - Oklahoma City Gun Store",
    h1: "Oklahoma City Gun Store, Gunsmithing & FFL Transfers",
    includes: ["3208 Cooke Way", "Plan your visit"],
  },
  {
    path: "/staccato/",
    status: 200,
    title: "Staccato 2011 Dealer in Oklahoma City | Rainier Arms OKC",
    h1: "Staccato 2011 pistols on the OKC floor",
    includes: ["Staccato 2011, Oklahoma City"],
  },
  {
    path: "/gunsmithing/",
    status: 200,
    title: "Gunsmith in Oklahoma City | Custom AR Builds | Rainier Arms",
    h1: "Gunsmithing and custom AR builds in OKC",
    includes: ["On-Site Gunsmithing"],
  },
  {
    path: "/ffl-transfers/",
    status: 200,
    title: "FFL Transfers in Oklahoma City | Rainier Arms OKC",
    h1: "Oklahoma City FFL Transfers ($35 Firearm / $75 NFA)",
    includes: ["Non-NFA firearm transfers are $35"],
  },
  {
    path: "/suppressors/",
    status: 200,
    title: "Buy a Suppressor in Oklahoma City, OK | 4473, Same Day | Rainier Arms OKC",
    h1: "Buy a suppressor in Oklahoma City, OK",
    includes: ["Form 4473", "SilencerCo, HUXWRX, Dead Air, and SureFire"],
  },
  {
    path: "/brands/",
    status: 200,
    title: "Top Brands We Carry | Rainier Arms OKC",
    h1: "Top brands we carry",
    includes: ["Staccato, Nighthawk Custom, Wilson Combat"],
  },
  {
    path: "/gunsmithing/pricing/",
    status: 200,
    title: "Gunsmithing Prices in OKC | Full Price List | Rainier Arms",
    h1: "Gunsmithing Prices in Oklahoma City",
    includes: ["Download Price Sheet"],
  },
  {
    path: "/contact/",
    status: 200,
    title: "Contact Our Oklahoma City Gun Store | Rainier Arms OKC",
    h1: "Visit or Contact Rainier Arms Oklahoma City",
    includes: ["3208 Cooke Way", "(405) 764-0750"],
  },
  {
    path: "/about/",
    status: 200,
    title: "About Rainier Arms Oklahoma City | Rainier Arms OKC",
    h1: "About Rainier Arms Oklahoma City",
    includes: ["started by enthusiasts for enthusiasts"],
  },
  {
    path: "/faq/",
    status: 200,
    title: "Oklahoma City Gun Store FAQ | Rainier Arms OKC",
    h1: "Rainier Arms OKC Frequently Asked Questions",
    includes: ["Where is Rainier Arms Oklahoma City located?"],
  },
  {
    path: "/blog/",
    status: 200,
    title: "Oklahoma City Gun Store Journal | Rainier Arms OKC",
    h1: "Notes from the OKC store",
    includes: ["Product launches, event recaps"],
  },
  {
    path: "/events/",
    status: 200,
    title: "Cars & Calibers and Demo Days in Oklahoma City | Rainier Arms OKC",
    h1: "Cars & Calibers and industry demo days",
    includes: ["Cars & Calibers"],
  },
  {
    path: "/our-stores/",
    status: 200,
    title: "Rainier Arms Store Locations | Rainier Arms OKC",
    h1: "Oklahoma City, Auburn, and Wichita",
    includes: ["3208 Cooke Way"],
  },
  {
    path: "/apply/",
    status: 200,
    title: "Careers at Rainier Arms Oklahoma City | Rainier Arms OKC",
    h1: "Work the OKC floor",
    includes: ["Submit Application"],
  },
  {
    path: "/cars-calibers-the-ultimate-car-meet-in-oklahoma/",
    status: 200,
    title: "Cars & Calibers – The Ultimate Car Meet in Oklahoma | Rainier Arms OKC",
    h1: "Cars & Calibers – The Ultimate Car Meet in Oklahoma",
    includes: ["Oklahoma"],
  },
  {
    path: "/robots.txt",
    status: 200,
    includes: ["Sitemap:", "Disallow: /studio"],
  },
  {
    path: "/sitemap.xml",
    status: 200,
    includes: ["https://rainierarmsokc.com/staccato/", "https://rainierarmsokc.com/suppressors/"],
  },
  {
    path: "/ci-smoke-missing-page/",
    status: 404,
    includes: ["This page is off the floor"],
  },
];

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&#8211;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&#8212;/g, "—");
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtml(match[1].replace(/\s+/g, " ").trim()) : "";
}

function extractH1(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (!match) return "";
  return decodeHtml(match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
}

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
    // Local `next start` can answer 200 on the first request for a never-seen
    // [slug], then 404 on the next request. Production (rainierarmsokc.com) and
    // the Vercel preview return 404 on that first request, so this is not a
    // live soft-404. The extra request only primes the local/CI server.
    if (check.status === 404) {
      await fetch(`${base}${check.path}`, { redirect: "follow" });
    }
    const response = await fetch(`${base}${check.path}`, {
      redirect: "follow",
    });
    const body = await response.text();
    const missing = (check.includes || []).filter((text) => !body.includes(text));
    const title = extractTitle(body);
    const h1 = extractH1(body);
    const titleMismatch = check.title && title !== check.title;
    const h1Mismatch = check.h1 && h1 !== check.h1;

    if (
      response.status !== check.status ||
      missing.length > 0 ||
      titleMismatch ||
      h1Mismatch
    ) {
      failures.push(
        [
          `${check.path}: expected ${check.status}, got ${response.status}`,
          titleMismatch ? `expected title "${check.title}", got "${title}"` : null,
          h1Mismatch ? `expected H1 "${check.h1}", got "${h1}"` : null,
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
