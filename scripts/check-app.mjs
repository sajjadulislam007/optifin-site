#!/usr/bin/env node
// Is the website still in step with the app?
//
//   npm run check-app                       compare the site with the app in production
//   npm run check-app -- --to <ref>         compare with another app commit or branch
//   npm run check-app -- --production <ref> record the app commit now in production
//   npm run check-app -- --switch PAYPAL=ON record a production switch (repeatable)
//   npm run check-app -- --mark             record that the site now matches the
//                                           compared app commit (do this last)
//
// It reads the app's own files (plans, integrations, permissions, languages)
// at that commit, compares them with src/data/*.ts, and lists the app changes
// since the site was last matched that can affect what the site says. The app
// repository is only read, never changed. Exit code 1 means something differs.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync, symlinkSync, unlinkSync, readdirSync } from "node:fs";
import { register } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SITE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SYNC_FILE = path.join(SITE_ROOT, "app-sync.json");
const sync = JSON.parse(readFileSync(SYNC_FILE, "utf8"));
const APP_ROOT = path.resolve(SITE_ROOT, sync.app.repo);

// ---------------------------------------------------------------- arguments
const args = process.argv.slice(2);
const options = { to: null, production: null, switches: [], mark: false };
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--to") options.to = args[++i];
  else if (arg === "--production") options.production = args[++i];
  else if (arg === "--switch") options.switches.push(args[++i]);
  else if (arg === "--mark") options.mark = true;
  else if (arg === "--help" || arg === "-h") {
    console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 15).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
    process.exit(0);
  } else fail(`Unknown option ${arg}. Try --help.`);
}

function fail(message) {
  console.error(`check-app: ${message}`);
  process.exit(2);
}

const git = (...gitArgs) => execFileSync("git", ["-C", APP_ROOT, ...gitArgs], { encoding: "utf8" }).trim();
if (!existsSync(path.join(APP_ROOT, ".git"))) fail(`app repository not found at ${APP_ROOT}`);
try {
  git("fetch", "-q", "origin");
} catch {
  console.warn("check-app: could not fetch the app repository; using what is on this computer.");
}
const resolveCommit = (ref) => {
  try {
    return git("rev-parse", "--verify", "--quiet", `${ref}^{commit}`);
  } catch {
    return fail(`app commit or branch "${ref}" not found`);
  }
};

// ------------------------------------------------------- record-only options
let syncChanged = false;
if (options.production) {
  sync.production.commit = resolveCommit(options.production).slice(0, 12);
  syncChanged = true;
}
for (const item of options.switches) {
  const match = /^([A-Z_]+)=(ON|OFF)$/.exec(String(item).toUpperCase());
  if (!match) fail(`--switch expects KEY=ON or KEY=OFF, got "${item}"`);
  if (match[2] === "ON") sync.production.switches[match[1]] = "ON";
  else delete sync.production.switches[match[1]];
  sync.production.switchesCheckedOn = today();
  syncChanged = true;
}

const target = options.to || sync.production.commit || "origin/main";
const targetCommit = resolveCommit(target);
const checkedCommit = resolveCommit(sync.app.checkedCommit);
const switchOn = (key) => sync.production.switches[key] === "ON";

function today() {
  return new Date().toISOString().slice(0, 10);
}

// ------------------------------------------ the app's facts at that commit
const workDir = mkdtempSync(path.join(tmpdir(), "optifin-app-"));
let app;
try {
  const archive = path.join(workDir, "app.tar");
  git("archive", "--format=tar", "-o", archive, targetCommit, "app", "shopify.app.toml");
  // Relative name and cwd: GNU tar on Windows reads "C:\..." as a remote host.
  execFileSync("tar", ["-xf", "app.tar"], { cwd: workDir });
  // The app's i18n loads React, so borrow the app's installed packages.
  const appModules = path.join(APP_ROOT, "node_modules");
  if (!existsSync(appModules)) throw new Error(`run "npm ci" in ${APP_ROOT} first (its packages are needed to read it)`);
  symlinkSync(appModules, path.join(workDir, "node_modules"), "junction");
  const load = (file) => import(pathToFileURL(path.join(workDir, file)).href);
  const [plans, certification, release, locales] = await Promise.all([
    load("app/utils/planCatalog.js"),
    load("app/services/operations/providerCertificationSpec.js"),
    load("app/services/operations/releaseFeatureSpec.js"),
    load("app/i18n/locales.js").catch(() => ({ SUPPORTED_LANGUAGES: ["en"] })), // added 2026-12-24
  ]);
  const toml = readFileSync(path.join(workDir, "shopify.app.toml"), "utf8");
  app = {
    plans: plans.PLAN_CATALOG,
    yearlyAmount: plans.yearlyAmount,
    providers: certification.PROVIDER_CERTIFICATION_CATALOG,
    featureForProvider: release.releaseFeatureForProvider,
    languages: [...locales.SUPPORTED_LANGUAGES],
    scopes: (/^scopes\s*=\s*"([^"]*)"/m.exec(toml)?.[1] || "").split(",").map((s) => s.trim()).filter(Boolean),
  };
} finally {
  // Remove the link first so nothing can reach into the app's packages.
  try {
    unlinkSync(path.join(workDir, "node_modules"));
  } catch {
    // No link was made.
  }
  rmSync(workDir, { recursive: true, force: true });
}

// ------------------------------------------------------- the site's facts
register(pathToFileURL(path.join(SITE_ROOT, "scripts/lib/ts-hooks.mjs")).href);
const site = await import(pathToFileURL(path.join(SITE_ROOT, "src/data/site.ts")).href);
const { INTEGRATIONS } = await import(pathToFileURL(path.join(SITE_ROOT, "src/data/integrations.ts")).href);

const differences = [];
const notes = [];
const differ = (area, problem, fix) => differences.push({ area, problem, fix });

// ------------------------------------------------------- plans and prices
const money = (n) => `$${Number(n).toFixed(2)}`;
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const count = (word) => WORDS[String(word).toLowerCase()] ?? Number(word);

for (const appPlan of Object.values(app.plans)) {
  const key = appPlan.key.toLowerCase();
  const sitePlan = site.PLANS.find((plan) => plan.key === key);
  const offered = key !== "plus" || switchOn("PLUS_PLAN");
  if (!sitePlan) {
    if (offered) differ("Plans", `${appPlan.name} is sold in the app but missing from the site.`, "Add it to PLANS in src/data/site.ts.");
    continue;
  }
  if (!offered) differ("Plans", `${appPlan.name} is on the site but PLUS_PLAN is OFF in production.`, "Hide it, or record the switch if it is ON.");
  if (sitePlan.price !== appPlan.baseAmount) differ("Plans", `${appPlan.name} costs ${money(appPlan.baseAmount)} in the app, ${money(sitePlan.price)} on the site.`, "Fix price in PLANS.");
  const yearly = app.yearlyAmount(appPlan.baseAmount);
  if (sitePlan.yearly !== yearly) differ("Plans", `${appPlan.name} yearly is ${money(yearly)} in the app, ${money(sitePlan.yearly)} on the site.`, "Fix yearly in PLANS.");
  if (sitePlan.orders !== appPlan.includedOrders) differ("Plans", `${appPlan.name} includes ${appPlan.includedOrders} orders in the app, ${sitePlan.orders} on the site.`, "Fix orders in PLANS.");

  const e = appPlan.entitlements || {};
  for (const line of sitePlan.lines) {
    const check = (label, siteValue, appValue) => {
      if ((siteValue ?? null) !== (appValue ?? null)) differ("Plans", `${appPlan.name}: the site says "${line}", the app allows ${appValue ?? "no limit"} (${label}).`, "Fix the plan line in PLANS (and PLAN_TABLE).");
    };
    let m;
    if ((m = /^(\w+) scheduled reports?$/i.exec(line))) check("scheduled reports", count(m[1]), e.maxActiveSchedules);
    else if ((m = /^(\w+) saved custom reports?$/i.exec(line))) check("saved custom reports", count(m[1]), e.maxSavedCustomReports);
    else if ((m = /^(\w+) ad platforms?$/i.exec(line))) check("ad platforms", count(m[1]), e.maxAdIntegrations);
    else if (/^All supported ad platforms$/i.test(line)) check("ad platforms", undefined, e.maxAdIntegrations);
    else if ((m = /^(\d+) days of history$/i.exec(line))) check("days of history", Number(m[1]), e.historyDays);
    else if (/full year of history/i.test(line)) check("days of history", 365, e.historyDays);
    else if (/^Full order history$/i.test(line)) check("days of history", undefined, e.historyDays);
  }
}

// ------------------------------------------------- features switched on
const LAUNCH_SWITCH = {
  metaAds: "META_ADS",
  googleAds: "GOOGLE_ADS",
  productFunnel: "PRODUCT_FUNNEL",
  surveys: "POST_PURCHASE_SURVEY",
  alerts: "ALERTS",
  reportDelivery: "REPORT_DELIVERY",
  googleSheets: "REPORT_DELIVERY",
  multiStore: "MULTI_STORE",
  sidekick: "SIDEKICK",
  shipStation: "SHIPSTATION",
  stripe: "STRIPE",
  paypal: "PAYPAL",
  shippo: "SHIPPO",
  printful: "PRINTFUL",
  gelato: "GELATO",
  recharge: "RECHARGE",
};
for (const [flag, value] of Object.entries(site.LAUNCH)) {
  const key = LAUNCH_SWITCH[flag];
  if (!key) {
    notes.push(`LAUNCH.${flag} has no known app switch; check it by hand.`);
    continue;
  }
  if (Boolean(value) !== switchOn(key)) {
    differ("Features", `LAUNCH.${flag} is ${value} on the site, but ${key} is ${switchOn(key) ? "ON" : "OFF"} in production.`, `Set LAUNCH.${flag} to ${switchOn(key)} in src/data/site.ts.`);
  }
}

// ------------------------------------------------------------ integrations
const comingSoonText = site.COMING_SOON.map((item) => `${item.title} ${item.body}`).join(" \n ");
const released = [];
const SITE_LABEL = { live: "Available", early: "Early access", soon: "Coming soon" };
for (const provider of app.providers) {
  const feature = app.featureForProvider(provider.provider || provider.key);
  const on = feature ? switchOn(feature) : false;
  const expected = !on ? "off" : provider.releaseClassification === "PRODUCTION_READY" ? "live" : provider.releaseClassification === "MERCHANT_BETA" ? "early" : "off";
  const name = provider.label;
  const page = INTEGRATIONS.find((item) => item.name.toLowerCase() === name.toLowerCase());
  const siteStatus = page ? page.status : comingSoonText.toLowerCase().includes(name.replace(/ Ads$/, "").toLowerCase()) ? "soon" : "absent";

  if (expected === "off") {
    if (siteStatus === "live" || siteStatus === "early") {
      differ("Integrations", `${name} is shown as ${SITE_LABEL[siteStatus]} on the site, but merchants cannot use it in production.`, `Set its status to "soon" in src/data/integrations.ts.`);
    }
    if (provider.releaseClassification === "PRODUCTION_READY" && feature) {
      notes.push(`${name} is ready in the app; it goes on the site when ${feature} is ON in production.`);
    }
    continue;
  }
  const label = expected === "live" ? "Available" : "Early access";
  if (siteStatus === "absent") differ("Integrations", `${name} is ${label} in production but the site does not mention it.`, "Add an integration page (src/data/integrations.ts) or name it in the feature and docs pages.");
  else if (siteStatus === "soon") differ("Integrations", `${name} is ${label} in production but the site still says Coming soon.`, "Move it out of Coming soon (ROADMAP in site.ts) and give it a page.");
  else if (siteStatus !== expected) differ("Integrations", `${name} is ${label} in production but ${SITE_LABEL[siteStatus]} on the site.`, `Set its status to "${expected}" in src/data/integrations.ts.`);
  if (expected !== "off") released.push({ name, expected, label });
}

// Pages, components and docs also name integrations in their own text (home
// page tiles, integrations index, comparisons, docs). Find the places that
// still call a released integration "Coming soon", or an Available one
// "Early access".
for (const file of listFiles(path.join(SITE_ROOT, "src"))) {
  const relative = path.relative(SITE_ROOT, file).replaceAll("\\", "/");
  if (relative === "src/data/integrations.ts") continue; // checked above
  if (relative === "src/pages/changelog.astro") continue; // dated history, true when written
  const lines = readFileSync(file, "utf8").split("\n");
  const comingSoonPage = /coming-soon/.test(relative);
  lines.forEach((line, index) => {
    // A line that picks its text with a LAUNCH flag holds both texts; its
    // "Coming soon" branch is chosen by LAUNCH, which is checked above.
    const guarded = /\bLAUNCH\.\w+\s*\?/.test(line);
    for (const { name, expected, label } of released) {
      let from = line.indexOf(name);
      while (from !== -1) {
        // The text about this item only: in long markup lines the item's own
        // element, otherwise the sentence (or table cell) that names it.
        let text;
        if (line.length > 400 && !/\.mdx?$/.test(relative)) { // Markdown is prose: always by sentence
          const end = ["</button>", "</li>", "},"].map((stop) => line.indexOf(stop, from)).filter((i) => i !== -1);
          const start = Math.max(line.lastIndexOf("<button", from), line.lastIndexOf("{", from), 0);
          text = line.slice(start, Math.min(...end, from + 300));
        } else {
          const before = Math.max(...[". ", "! ", "? ", " | ", "; ", "\", \""].map((stop) => { const i = line.lastIndexOf(stop, from); return i === -1 ? 0 : i + stop.length; }));
          const ends = [". ", "! ", "? ", " | ", "; "].map((stop) => line.indexOf(stop, from)).filter((i) => i !== -1);
          text = line.slice(before, ends.length ? Math.min(...ends) + 1 : undefined);
        }
        const stale =
          expected === "live" && /early access/i.test(text) ? "Early access"
          : !guarded && (/coming soon|\"soon\"/i.test(text) || comingSoonPage) && !/\bavailable\b/i.test(text) ? "Coming soon"
          : null;
        if (stale) {
          differ("Integrations", `${relative}:${index + 1} calls ${name} "${stale}", but it is ${label} in production.`, "Update that text.");
          break;
        }
        from = line.indexOf(name, from + name.length);
      }
    }
  });
}

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full);
    return /\.(astro|ts|md|mdx)$/.test(entry.name) ? [full] : [];
  });
}

// ------------------------------------------------- Shopify permissions
const shopifyPage = INTEGRATIONS.find((item) => item.slug === "shopify");
if (shopifyPage) {
  const siteScopes = shopifyPage.permission.split(",").map((s) => s.trim()).filter(Boolean);
  const missing = app.scopes.filter((s) => !siteScopes.includes(s));
  const extra = siteScopes.filter((s) => !app.scopes.includes(s));
  if (missing.length || extra.length) {
    differ("Permissions", `The Shopify page lists different permissions from the app${missing.length ? `; missing: ${missing.join(", ")}` : ""}${extra.length ? `; not asked by the app: ${extra.join(", ")}` : ""}.`, "Update the Shopify integration (reads and permission) and the privacy page.");
  }
}

// ---------------------------------------------------------------- languages
const siteMentionsLanguages = /\blanguages?\b/i.test(
  ["src/data/site.ts", "src/data/nav.ts"].map((file) => readFileSync(path.join(SITE_ROOT, file), "utf8")).join("\n"),
);
if (!siteMentionsLanguages) notes.push(`The app is in ${app.languages.length} languages (${app.languages.join(", ")}); the site does not say so.`);

// --------------------------------------- app changes since the last match
const TOPICS = [
  ["Plans and prices", ["app/utils/planCatalog.js", "app/data/pricing.js"]],
  ["Integrations", ["app/services/operations/providerCertificationSpec.js", "app/services/operations/releaseFeatureSpec.js"]],
  ["Permissions and privacy", ["shopify.app.toml", "extensions", "docs/modules/CURRENT_PRODUCT_BOUNDARIES.md"]],
  ["Languages", ["app/i18n/locales.js"]],
];
const range = `${checkedCommit.slice(0, 12)}..${targetCommit.slice(0, 12)}`;
const total = Number(git("rev-list", "--count", "--no-merges", range) || 0);
const changes = TOPICS.map(([topic, paths]) => {
  const log = git("log", "--no-merges", "--date=short", "--format=%h %ad %s", range, "--", ...paths);
  return [topic, log ? log.split("\n") : []];
});

// ------------------------------------------------------------------ report
const short = (sha) => sha.slice(0, 12);
console.log(`Website check against the app`);
console.log(`  site last matched: ${short(checkedCommit)} (${sync.app.checkedOn})`);
console.log(`  compared with:     ${short(targetCommit)} (${target}${sync.production.commit || options.to ? "" : ", production commit not recorded"})`);
console.log(`  switches recorded: ${sync.production.switchesCheckedOn} (${Object.keys(sync.production.switches).join(", ") || "none"} ON)`);
console.log("");
if (differences.length) {
  console.log(`Differences (${differences.length}):`);
  for (const d of differences) console.log(`  - [${d.area}] ${d.problem}\n      Fix: ${d.fix}`);
} else console.log("Differences: none. Plans, features, integrations and permissions match.");
if (notes.length) {
  console.log("\nWorth a look:");
  for (const note of notes) console.log(`  - ${note}`);
}
console.log(`\nApp changes since the site was last matched: ${total} commits.`);
for (const [topic, lines] of changes) {
  if (!lines.length) continue;
  console.log(`  ${topic}:`);
  for (const line of lines.slice(0, 15)) console.log(`    ${line}`);
  if (lines.length > 15) console.log(`    ... and ${lines.length - 15} more`);
}
console.log("  Read the rest with: git -C ../optifin log --oneline --no-merges " + range);

if (options.mark) {
  if (differences.length) fail("not marked: fix the differences above first.");
  sync.app.checkedCommit = short(targetCommit);
  sync.app.checkedOn = today();
  syncChanged = true;
  console.log(`\nMarked: the site now matches app ${short(targetCommit)}.`);
}
if (syncChanged) writeFileSync(SYNC_FILE, `${JSON.stringify(sync, null, 2)}\n`);
process.exit(differences.length ? 1 : 0);
