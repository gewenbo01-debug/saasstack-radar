#!/usr/bin/env node
import readline from "node:readline";
import { auditAffiliates, compareVendorsBySlug, runStackAnalysis } from "../src/analyzer.js";
import { CANONICAL_URL } from "../src/config.js";
import { handleMcpRequest } from "../src/mcp.js";

const args = process.argv.slice(2);

if (args.includes("--stdio")) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const req = JSON.parse(trimmed);
      const out = await handleMcpRequest({ body: req, headers: {}, baseUrl: CANONICAL_URL });
      process.stdout.write(JSON.stringify(out.body) + "\n");
    } catch (err) {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } }) + "\n"
      );
    }
  });
} else if (args.includes("--affiliates")) {
  const lifetimeOnly = args.includes("--lifetime");
  const audit = auditAffiliates({ lifetimeOnly });
  console.log(JSON.stringify(audit, null, 2));
} else if (args.includes("--compare")) {
  const idx = args.indexOf("--compare");
  const slug = args[idx + 1] || "vercel-vs-railway";
  const res = compareVendorsBySlug(slug);
  console.log(JSON.stringify(res || { error: "Unknown slug", slug }, null, 2));
} else if (args.includes("--calc")) {
  const idx = args.indexOf("--calc");
  const mau = Number(args[idx + 1] || 25000);
  const egressGb = Number(args[idx + 2] || 400);
  const gpuHours = Number(args[idx + 3] || 40);
  const gpuModel = args[idx + 4] || "H100";
  console.log(JSON.stringify(runStackAnalysis({ mau, egressGb, gpuHours, gpuModel }, { deep: false }), null, 2));
} else {
  console.log(
    [
      "SaaSStack Radar CLI (v1.0.0)",
      "Usage:",
      "  saasstack-radar --stdio",
      "  saasstack-radar --calc [mau] [egressGb] [gpuHours] [gpuModel]",
      "  saasstack-radar --affiliates [--lifetime]",
      "  saasstack-radar --compare <slug>",
    ].join("\n")
  );
}
