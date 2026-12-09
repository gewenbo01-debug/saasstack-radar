/**
 * Real production source files packaged into the $29 SaaSStack pSEO + Directory Boilerplate Kit ZIP.
 */

import { AFFILIATE_PROGRAMS, VENDORS } from "./vendors.js";

const PSE_KEYWORDS_50 = [
  "vercel vs railway pricing 2026",
  "vercel vs cloudflare pages egress cost",
  "vercel vs fly io latency and cost",
  "railway vs render free tier limits",
  "supabase vs neon serverless postgres",
  "supabase vs turso libsql edge",
  "clerk vs better auth pricing cliff",
  "runpod vs vast ai h100 hourly",
  "runpod serverless vs modal gpu",
  "modal vs replicate cold start cost",
  "together ai vs fireworks ai pricing",
  "partnerstack vs firstpromoter saas",
  "best recurring ai affiliate programs",
  "shipfast alternative zero dependency",
  "makerkit vs supastarter boilerplate",
  "hetzner vs digitalocean saas hosting",
  "stripe vs paddle merchant of record",
  "paddle vs lemonsqueezy fees 2026",
  "x402 usdc vs stripe microtransactions",
  "programmatic seo directory starter kit",
  "best gpu cloud for comfyui inference",
  "cheapest h100 rental verified hosts",
  "vercel hobby commercial terms trap",
  "render 30 day free postgres expiry",
  "supabase 7 day pause workaround",
  "clerk 50000 mru pricing calculator",
  "neon compute unit cu hour cost",
  "elevenlabs vs kokoro tts cost",
  "openai batch api vs together batch",
  "anthropic prompt caching margin math",
  "best saas affiliate programs 90 day cookie",
  "saas affiliate 12 month cap warning",
  "b2b ai tool directory monetization",
  "sponsored listing checkout crypto usdc",
  "mcp server remote monetization x402",
  "base usdc payment verification node",
  "zero fee indie hacker checkout stack",
  "cloudflare workers paid 5 dollar limits",
  "fly io microvm persistent volume cost",
  "self hosted auth.js vs clerk tco",
  "turso embedded replicas nextjs cost",
  "fireworks ai prompt caching pricing",
  "modal 3x non preemptible multiplier",
  "vast ai verified vs unverified hosts",
  "reclaim ai partnerstack 40 percent",
  "systeme io 60 percent lifetime affiliate",
  "digitalocean 200 credit affiliate trap",
  "cloudways 250 minimum payout threshold",
  "indie directory faqpage json ld template",
  "llms txt discovery spec for saas",
];

export function buildKitFiles() {
  const readme = `# SaaSStack pSEO + Directory Boilerplate Kit (v1.0)

Zero-dependency Node.js / ESM kit to launch a data-rich Programmatic SEO comparison directory,
outbound affiliate link router, 16-vendor TCO calculator, and 0%-fee 5-chain USDC/USDT + PayPal checkout.

## Included Files (8 Production Modules)
1. \`README.md\` — Architecture & deployment guide
2. \`src/pseo-router.mjs\` — Dynamic \`/compare/:slug\` SSR + \`/sitemap.xml\` + \`FAQPage\` JSON-LD
3. \`src/tco-engine.mjs\` — 16-vendor Cloud/DB/Auth/GPU TCO & overage trap math
4. \`src/affiliate-router.mjs\` — \`/go/:vendor\` outbound tracker + env-based affiliate URL injection
5. \`src/checkout-5chain.mjs\` — Base/Arbitrum/Polygon/ETH/Optimism USDC & USDT receipt verifier
6. \`data/vendors-2026.json\` — Verified 2026 pricing tiers & hidden cost traps
7. \`data/affiliates-minefield.json\` — 12 B2B/AI SaaS affiliate programs + trap flags
8. \`data/pseo-keywords-50.json\` — 50 high-intent commercial pSEO keyword clusters

## Quickstart
\`\`\`bash
export AFFILIATE_LINKS_JSON='{"reclaim-ai":"https://reclaim.ai/?via=yourcode"}'
node src/pseo-router.mjs
\`\`\`

Built by Gewenbo (gewenbo.eth) — https://saasstack.psyverse.fun
`;

  const pseoRouter = `import http from "node:http";
import fs from "node:fs";
import { computeStack } from "./tco-engine.mjs";
import { routeAffiliate } from "./affiliate-router.mjs";

const vendors = JSON.parse(fs.readFileSync(new URL("../data/vendors-2026.json", import.meta.url), "utf8"));
const keywords = JSON.parse(fs.readFileSync(new URL("../data/pseo-keywords-50.json", import.meta.url), "utf8"));

export function renderComparisonHtml({ slug, a, b, faqs = [] }) {
  const resA = computeStack(a, { mau: 25000, egressGb: 400, gpuHours: 40 });
  const resB = computeStack(b, { mau: 25000, egressGb: 400, gpuHours: 40 });
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return \`<!doctype html><html><head><meta charset="utf-8"><title>\${a} vs \${b} (2026 TCO)</title>
<script type="application/ld+json">\${JSON.stringify(faqSchema)}</script></head>
<body><h1>\${a} vs \${b}</h1>
<p>\${a}: $\${resA.monthlyUsd}/mo | \${b}: $\${resB.monthlyUsd}/mo</p>
<a href="/go/\${a}">Check \${a}</a> · <a href="/go/\${b}">Check \${b}</a></body></html>\`;
}

export function buildSitemap(baseUrl, slugs) {
  const urls = slugs.map((s) => \`<url><loc>\${baseUrl}/compare/\${s}</loc></url>\`).join("");
  return \`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\${urls}</urlset>\`;
}

if (process.argv[1]?.endsWith("pseo-router.mjs")) {
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, "http://127.0.0.1");
    if (u.pathname.startsWith("/go/")) {
      const target = routeAffiliate(u.pathname.slice(4));
      if (!target) { res.writeHead(404); return res.end("Unknown vendor"); }
      res.writeHead(302, { Location: target.url });
      return res.end();
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, vendorsCount: Object.keys(vendors).length, keywordsCount: keywords.length }));
  });
  server.listen(4010, () => console.log("pSEO Kit preview on http://127.0.0.1:4010"));
}
`;

  const tcoEngine = `import fs from "node:fs";

const vendors = JSON.parse(fs.readFileSync(new URL("../data/vendors-2026.json", import.meta.url), "utf8"));

export function computeStack(vendorId, { mau = 25000, egressGb = 400, gpuHours = 40, seats = 2 } = {}) {
  const v = vendors[vendorId];
  if (!v) return { vendorId, monthlyUsd: 0, note: "unknown_vendor" };
  let total = Number(v.basePaidUsd || 0);
  if (vendorId === "vercel") {
    total = seats * 20 + Math.max(0, egressGb - 1000) * 0.15;
  } else if (vendorId === "clerk") {
    total = 25 + Math.max(0, mau - 50000) * 0.02;
  } else if (v.rates && v.rates.H100) {
    total = gpuHours * v.rates.H100;
    if (vendorId === "modal") total = Math.max(0, total - 30);
  }
  return { vendorId, name: v.name, monthlyUsd: Number(total.toFixed(2)), traps: v.traps || [] };
}
`;

  const affiliateRouter = `import fs from "node:fs";

const programs = JSON.parse(fs.readFileSync(new URL("../data/affiliates-minefield.json", import.meta.url), "utf8"));

export function routeAffiliate(id) {
  let overrides = {};
  try { overrides = JSON.parse(process.env.AFFILIATE_LINKS_JSON || "{}"); } catch {}
  if (overrides[id]) return { id, url: overrides[id], mode: "affiliate" };
  const p = programs.find((item) => item.id === id);
  if (!p) return null;
  const envUrl = process.env[p.envKey];
  return { id, url: envUrl || p.officialProgramUrl, mode: envUrl ? "affiliate" : "official" };
}
`;

  const checkout5Chain = `const TRANSFER_TOPIC = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";

export const CHAINS = {
  base: { rpc: "https://mainnet.base.org", usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" },
  arbitrum: { rpc: "https://arb1.arbitrum.io/rpc", usdc: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", usdt: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9" },
  polygon: { rpc: "https://polygon-bor-rpc.publicnode.com", usdc: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", usdt: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F" },
  ethereum: { rpc: "https://ethereum-rpc.publicnode.com", usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", usdt: "0xdAC17F958D2ee523a2206206994597C13D831ec7" },
  optimism: { rpc: "https://mainnet.optimism.io", usdc: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", usdt: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58" },
};

export async function verifyStablecoinTx({ chain = "base", txHash, payTo, minUsd = 29 }) {
  const cfg = CHAINS[chain];
  if (!cfg) throw new Error("Unsupported chain");
  const resp = await fetch(cfg.rpc, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_getTransactionReceipt", params: [txHash] }),
  });
  const { result: receipt } = await resp.json();
  if (!receipt || receipt.status !== "0x1") return { verified: false, reason: "tx_not_confirmed" };
  const target = payTo.toLowerCase().replace(/^0x/, "").padStart(64, "0");
  const allowedTokens = new Set([cfg.usdc, cfg.usdt].filter(Boolean).map((a) => a.toLowerCase()));
  let paidAtomic = 0n;
  for (const log of receipt.logs || []) {
    if (!allowedTokens.has((log.address || "").toLowerCase())) continue;
    if ((log.topics?.[0] || "").toLowerCase() !== TRANSFER_TOPIC) continue;
    if ((log.topics?.[2] || "").toLowerCase() !== \`0x\${target}\`) continue;
    paidAtomic += BigInt(log.data || "0x0");
  }
  const amountUsd = Number(paidAtomic) / 1e6;
  return { verified: amountUsd >= minUsd, amountUsd };
}
`;

  const vendorsSnapshot = {};
  for (const [k, v] of Object.entries(VENDORS)) {
    vendorsSnapshot[k] = {
      id: v.id,
      name: v.name,
      category: v.category,
      pricingUrl: v.pricingUrl,
      freeLimit: v.freeLimit,
      basePaidUsd: v.basePaidUsd,
      seatUnit: v.seatUnit,
      overageSummary: v.overageSummary,
      traps: v.traps,
      rates: v.rates || null,
    };
  }

  return [
    { name: "README.md", content: readme },
    { name: "src/pseo-router.mjs", content: pseoRouter },
    { name: "src/tco-engine.mjs", content: tcoEngine },
    { name: "src/affiliate-router.mjs", content: affiliateRouter },
    { name: "src/checkout-5chain.mjs", content: checkout5Chain },
    { name: "data/vendors-2026.json", content: JSON.stringify(vendorsSnapshot, null, 2) },
    { name: "data/affiliates-minefield.json", content: JSON.stringify(AFFILIATE_PROGRAMS, null, 2) },
    { name: "data/pseo-keywords-50.json", content: JSON.stringify(PSE_KEYWORDS_50, null, 2) },
  ];
}
