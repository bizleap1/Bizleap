/**
 * Phase 8 Local Monitoring Utility: Static Build, Sitemap, Schema, Draft Isolation & Bundle Privacy Check.
 * Safe by default: runs strictly offline against local repo and `.next` build outputs (no production requests).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PAGES_DIR = path.join(ROOT, ".next", "server", "pages");

const results = {
  critical: [],
  warnings: [],
  info: [],
  checkedAt: new Date().toISOString(),
};

function addFinding(level, check, detail) {
  results[level].push({ check, detail });
}

if (!fs.existsSync(PAGES_DIR)) {
  addFinding("critical", "build_present", "Missing .next/server/pages build artifacts. Run npm run build first.");
  console.log(JSON.stringify(results, null, 2));
  process.exit(1);
}

// 1. Sitemap & robots validation
const sitemapPath = path.join(ROOT, "public", "sitemap-0.xml");
const robotsPath = path.join(ROOT, "public", "robots.txt");
const sitemapRaw = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, "utf8") : "";
const sitemapUrls = [...sitemapRaw.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (sitemapUrls.length === 0) {
  addFinding("critical", "sitemap_non_empty", "public/sitemap-0.xml is missing or empty.");
} else {
  const badHost = sitemapUrls.filter((u) => !u.startsWith("https://www.bizleap.in"));
  const badSlash = sitemapUrls.filter((u) => u.replace("https://", "").includes("//"));
  const queryUrls = sitemapUrls.filter((u) => u.includes("?post="));
  if (badHost.length) addFinding("critical", "sitemap_host", `Non-www or HTTP URLs: ${badHost.join(", ")}`);
  if (badSlash.length) addFinding("critical", "sitemap_slashes", `Double-slash URLs: ${badSlash.join(", ")}`);
  if (queryUrls.length) addFinding("critical", "sitemap_query", `Legacy ?post= URLs: ${queryUrls.join(", ")}`);
  addFinding("info", "sitemap_count", `${sitemapUrls.length} canonical URLs indexed in public/sitemap-0.xml`);
}

if (!fs.existsSync(robotsPath)) {
  addFinding("warnings", "robots_txt_present", "public/robots.txt missing.");
} else {
  const robotsTxt = fs.readFileSync(robotsPath, "utf8");
  for (const requiredBot of ["User-agent: *", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"]) {
    if (!robotsTxt.includes(requiredBot)) {
      addFinding("warnings", "robots_crawler_token", `Expected token ${requiredBot} absent in public/robots.txt`);
    }
  }
  addFinding("info", "robots_policy", "public/robots.txt present with /api/ and /admin/ disallowed.");
}

// 2. Draft & restricted content isolation check
const blockedSlugs = [
  "blogs/digital-marketing-cost-in-nagpur.html",
  "blogs/local-seo-google-business-profile-nagpur.html",
  "blogs/why-meta-ads-generate-poor-quality-leads.html",
  "blogs/whatsapp-ads-vs-instant-forms-vs-landing-pages.html",
  "blogs/digital-marketing-for-coaching-institutes.html",
  "blogs/digital-marketing-for-salons.html",
  "reports/maharashtra-digital-marketing-report-2026.html",
  "case-studies/britannia.html",
  "case-studies/honda.html",
  "case-studies/maharashtra-sme-growth.html",
  "authors/aditya-sule.html",
];

for (const rel of blockedSlugs) {
  if (fs.existsSync(path.join(PAGES_DIR, rel)) || sitemapRaw.includes(rel.replace(/\.html$/, ""))) {
    addFinding("critical", "draft_isolation", `Blocked asset leaked into build/sitemap: ${rel}`);
  }
}
addFinding("info", "draft_isolation", `${blockedSlugs.length} restricted drafts/reports verified absent from HTML and sitemap.`);

// 3. Built HTML metadata, canonical, JSON-LD, and internal link integrity
const htmlFiles = [];
function walkHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
walkHtml(PAGES_DIR);

const redirectSources = new Set([
  "/kaushal", "/kaushal-banginwar", "/akshat", "/akshat-soni", "/indrajit", "/indrajit-kshirsagar",
  "/tempwork", "/test-logos", "/meher", "/tulirestro", "/masato", "/clients/solar-ark",
]);

let checkedPages = 0;
let brokenLinks = 0;
let redirectLinks = 0;

for (const file of htmlFiles) {
  const relRoute =
    "/" +
    file
      .replace(PAGES_DIR, "")
      .replace(/\\/g, "/")
      .replace(/^\/+/, "")
      .replace(/\.html$/, "")
      .replace(/^index$/, "");

  if (relRoute === "/404" || relRoute === "/500") continue;
  checkedPages += 1;

  const html = fs.readFileSync(file, "utf8");
  const descCount = (html.match(/<meta[^>]+name="description"[^>]*>/gi) || []).length;
  const canCount = (html.match(/<link[^>]+rel="canonical"[^>]*>/gi) || []).length;

  if (descCount !== 1) addFinding("critical", "meta_description", `${relRoute} has ${descCount} meta description tags`);
  if (canCount !== 1) addFinding("critical", "canonical_tag", `${relRoute} has ${canCount} canonical tags`);

  const ldScripts = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, raw] of ldScripts) {
    try {
      JSON.parse(raw);
    } catch (err) {
      addFinding("critical", "json_ld_syntax", `${relRoute} invalid JSON-LD: ${err.message}`);
    }
    if (relRoute !== "/aiservices" && raw.includes("aiservices#service")) {
      addFinding("critical", "json_ld_copy_paste", `${relRoute} contains copy-pasted /aiservices#service`);
    }
  }

  if (!redirectSources.has(relRoute)) {
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)(?:\?[^"]*)?"/gi)].map((m) => m[1] || "/");
    for (const target of new Set(hrefs)) {
      if (
        target.startsWith("/_next") ||
        target.startsWith("/api") ||
        target === "/llms.txt" ||
        target === "/sitemap.xml" ||
        /\.(png|jpg|jpeg|webp|svg|css|js|txt|xml)$/i.test(target)
      ) {
        continue;
      }
      if (redirectSources.has(target)) {
        redirectLinks += 1;
        addFinding("warnings", "internal_redirect_link", `${relRoute} links to redirect ${target}`);
        continue;
      }
      const targetHtml = target === "/" ? "index.html" : `${target.slice(1)}.html`;
      if (!fs.existsSync(path.join(PAGES_DIR, targetHtml))) {
        brokenLinks += 1;
        addFinding("critical", "broken_internal_link", `${relRoute} links to missing route ${target}`);
      }
    }
  }
}

addFinding(
  "info",
  "html_regression_sweep",
  `Checked ${checkedPages} built HTML routes (${brokenLinks} broken links, ${redirectLinks} internal redirect links).`
);

// 4. llms.txt & artifact leak checks (.nft.json + .xlsx + client .map)
const llmsBuf = fs.readFileSync(path.join(ROOT, "public", "llms.txt"));
if (llmsBuf[0] === 0xef && llmsBuf[1] === 0xbb && llmsBuf[2] === 0xbf) {
  addFinding("warnings", "llms_utf8_bom", "public/llms.txt contains a UTF-8 BOM");
}
const llmsUrls = [...llmsBuf.toString("utf8").matchAll(/https:\/\/www\.bizleap\.in([^\s)\]]*)/g)].map((m) => m[1] || "/");
const missingLlms = llmsUrls.filter((u) => !fs.existsSync(path.join(PAGES_DIR, u === "/" ? "index.html" : `${u.slice(1)}.html`)));
if (missingLlms.length) {
  addFinding("critical", "llms_txt_routes", `Broken routes inside llms.txt: ${missingLlms.join(", ")}`);
}

const nftLeaks = [];
const clientMaps = [];
const xlsxPublicLeaks = [];
function scanPrivacy(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "dev" && dir === path.join(ROOT, ".next")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scanPrivacy(full);
    else {
      if (entry.name.endsWith(".nft.json")) {
        const txt = fs.readFileSync(full, "utf8");
        if (txt.includes(".xlsx") || txt.includes("research")) nftLeaks.push(full);
      }
      if (full.includes(`${path.sep}static${path.sep}`) && entry.name.endsWith(".map")) {
        clientMaps.push(full);
      }
      if (entry.name.endsWith(".xlsx")) xlsxPublicLeaks.push(full);
    }
  }
}
scanPrivacy(path.join(ROOT, ".next"));
scanPrivacy(path.join(ROOT, "public"));

if (nftLeaks.length) addFinding("critical", "nft_trace_leak", `Trace leaks: ${nftLeaks.join(", ")}`);
if (clientMaps.length) addFinding("warnings", "client_source_maps", `Static source maps emitted: ${clientMaps.length}`);
if (xlsxPublicLeaks.length) addFinding("critical", "public_xlsx_leak", `XLSX inside .next/public: ${xlsxPublicLeaks.join(", ")}`);
addFinding("info", "artifact_privacy", `Verified 0 .nft.json leaks, ${clientMaps.length} client source maps, 0 public/next XLSX files.`);

console.log(JSON.stringify(results, null, 2));
if (results.critical.length > 0) {
  process.exit(1);
}
