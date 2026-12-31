import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { auditAffiliates, compareVendorsBySlug, runStackAnalysis } from "../src/analyzer.js";
import { COMPARE_SLUGS, PAY_TO_ADDRESS } from "../src/config.js";
import { routeRequest } from "../src/router.js";
import { buildZipBuffer, getKitManifest, verifyOnChainStablecoinOrder, verifyOrderToken } from "../src/txVerifier.js";
import { resolveOutboundUrl } from "../src/vendors.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

function testStackTcoAndTraps() {
  const highScale = runStackAnalysis({ mau: 120000, egressGb: 2000, dbGb: 10, gpuHours: 50, gpuModel: "H100", seats: 2, commercial: true });
  assert.equal(highScale.summary.typicalMonthlyUsd > 1600, true, "Typical stack at 120K MAU + 2TB egress must exceed $1600");
  assert.equal(highScale.summary.monthlySavingsUsd > 1400, true, "Optimal stack should save >$1400/mo");
  assert.equal(
    highScale.trapsTriggered.some((t) => t.warning.includes("CLERK_50K_MRU_CLIFF")),
    true,
    "Should trigger Clerk 50K MRU cliff"
  );
  assert.equal(
    highScale.trapsTriggered.some((t) => t.warning.includes("VERCEL_EGRESS_OVERAGE")),
    true,
    "Should trigger Vercel $0.15/GB egress overage"
  );

  const paid = runStackAnalysis({ mau: 50000, egressGb: 500, gpuHours: 20 }, { deep: true });
  assert.equal(paid.mode, "stack_audit_paid");
  assert.equal(Array.isArray(paid.migrationPlaybook), true);
  assert.equal(paid.recommendedAffiliateStack.length, 4);
  console.log("PASS testStackTcoAndTraps");
}

function testAffiliateMinefieldsAndOutbound() {
  const all = auditAffiliates();
  assert.equal(all.totalPrograms, 12);
  assert.equal(all.highMinefieldCount >= 3, true);

  const lifetime = auditAffiliates({ lifetimeOnly: true });
  assert.equal(lifetime.programs.every((p) => p.isLifetime), true);

  const def = resolveOutboundUrl("reclaim-ai");
  assert.equal(def.source, "official_program");
  assert.equal(def.url.startsWith("https://"), true);

  process.env.AFFILIATE_LINKS_JSON = JSON.stringify({ "reclaim-ai": "https://reclaim.ai/?via=psyverse" });
  const ov = resolveOutboundUrl("reclaim-ai");
  assert.equal(ov.url, "https://reclaim.ai/?via=psyverse");
  assert.equal(ov.source, "affiliate_json");
  delete process.env.AFFILIATE_LINKS_JSON;

  console.log("PASS testAffiliateMinefieldsAndOutbound");
}

function testCompareGuides() {
  assert.equal(COMPARE_SLUGS.length, 14);
  const cmp1 = compareVendorsBySlug("clerk-vs-better-auth");
  assert.equal(cmp1.tiers.length, 3);
  assert.equal(cmp1.tiers[2].a.monthlyUsd > 1400, true);
  assert.equal(cmp1.tiers[2].b.monthlyUsd, 0);

  const cmp2 = compareVendorsBySlug("partnerstack-vs-firstpromoter");
  assert.equal(cmp2.isAffiliateCompare, true);

  const cmp3 = compareVendorsBySlug("zendesk-vs-cedesk-self-hosted");
  assert.equal(cmp3.tiers.length, 3);
  assert.equal(cmp3.tiers[1].a.monthlyUsd > 500, true);
  assert.equal(cmp3.tiers[1].b.monthlyUsd < 20, true);

  const cmp4 = compareVendorsBySlug("intercom-vs-cedesk-self-hosted");
  assert.equal(cmp4.tiers.length, 3);
  assert.equal(cmp4.tiers[1].a.monthlyUsd > 400, true);
  console.log("PASS testCompareGuides");
}

async function testZipAnd5ChainVerification() {
  const manifest = getKitManifest();
  assert.equal(manifest.totalFiles, 8);
  const zip = buildZipBuffer();
  assert.equal(zip.slice(0, 2).toString("utf8"), "PK");

  // Mock Arbitrum USDT $99 Sponsor payment
  const paddedTo = `0x${PAY_TO_ADDRESS.toLowerCase().replace(/^0x/, "").padStart(64, "0")}`;
  const amountHex = `0x${(99n * 1000000n).toString(16).padStart(64, "0")}`;
  const mockFetch = async () => ({
    ok: true,
    json: async () => ({
      result: {
        status: "0x1",
        from: "0x1111111111111111111111111111111111111111",
        logs: [
          {
            address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
            topics: [
              "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
              "0x0000000000000000000000001111111111111111111111111111111111111111",
              paddedTo,
            ],
            data: amountHex,
          },
        ],
      },
    }),
  });

  const txHash = "0x" + "a".repeat(64);
  const res = await verifyOnChainStablecoinOrder({ chain: "arbitrum", txHash, tier: "sponsor" }, mockFetch);
  assert.equal(res.verified, true);
  assert.equal(res.sku, "SAASSTACK-SPONSOR-V1");
  assert.equal(res.amountUsd, 99);

  const check = verifyOrderToken(res.token);
  assert.equal(check.valid, true);
  assert.equal(verifyOrderToken(res.token + "x").valid, false);
  console.log("PASS testZipAnd5ChainVerification");
}

async function testHttpRouterAndCli() {
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const home = await fetch(`${base}/`);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.equal(html.includes("dashboard.psyverse.fun/tracker.js"), true);
    assert.equal(html.includes("saasstack.psyverse.fun/og.png"), true);

    const headHome = await fetch(`${base}/`, { method: "HEAD" });
    assert.equal(headHome.status, 200);

    const headSite = await fetch(`${base}/sitemap.xml`, { method: "HEAD" });
    assert.equal(headSite.status, 200);

    const aff = await fetch(`${base}/affiliates`);
    assert.equal(aff.status, 200);

    const cmp = await fetch(`${base}/compare/vercel-vs-railway`);
    assert.equal(cmp.status, 200);
    const cmpHtml = await cmp.text();
    assert.equal(cmpHtml.includes("FAQPage"), true);

    const cmpCedesk = await fetch(`${base}/compare/zendesk-vs-cedesk-self-hosted`);
    assert.equal(cmpCedesk.status, 200);
    const cmpCedeskHtml = await cmpCedesk.text();
    assert.equal(cmpCedeskHtml.includes("CeDesk"), true);
    assert.equal(cmpCedeskHtml.includes("FAQPage"), true);

    const goRes = await fetch(`${base}/go/reclaim-ai`, { redirect: "manual" });
    assert.equal(goRes.status, 302);
    assert.equal(goRes.headers.get("location"), "https://reclaim.ai/affiliates");

    const paid = await fetch(`${base}/api/stack-audit?mau=25000`);
    assert.equal(paid.status, 402);
    assert.ok(paid.headers.get("payment-required"));
    assert.equal(paid.headers.get("access-control-expose-headers").includes("PAYMENT-REQUIRED"), true);

    const mcpList = await fetch(`${base}/mcp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    });
    assert.equal(mcpList.status, 200);
    const mcpJson = await mcpList.json();
    assert.equal(mcpJson.result.tools.length, 4);
    assert.equal(mcpJson.result.tools.every((t) => t.annotations?.readOnlyHint === true), true);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  // CLI stdio test
  const cliPath = path.join(PROJECT_ROOT, "bin/cli.mjs");
  const initLine = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }) + "\n" +
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n";
  const spawnRes = spawnSync("node", [cliPath, "--stdio"], { input: initLine, encoding: "utf8" });
  assert.equal(spawnRes.status, 0);
  const lines = spawnRes.stdout.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(lines.length, 2);
  assert.equal(lines[1].result.tools.length, 4);

  const calcOut = execFileSync("node", [cliPath, "--calc", "60000", "500", "20", "H100"], { encoding: "utf8" });
  assert.equal(JSON.parse(calcOut).summary.monthlySavingsUsd > 0, true);

  console.log("PASS testHttpRouterAndCli");
}

testStackTcoAndTraps();
testAffiliateMinefieldsAndOutbound();
testCompareGuides();
await testZipAnd5ChainVerification();
await testHttpRouterAndCli();
console.log("ALL SAASSTACK-RADAR TESTS PASSED");
