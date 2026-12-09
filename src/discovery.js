/**
 * Machine-readable discovery documents & XML sitemap for SaaSStack Radar.
 */

import { COMPARE_SLUGS, PAY_TO_ADDRESS, PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";

export function buildX402Discovery(baseUrl) {
  return {
    version: 2,
    service: SERVICE_ID,
    name: SERVICE_NAME,
    network: "eip155:8453",
    payTo: PAY_TO_ADDRESS,
    resources: [`${baseUrl}/api/stack-audit`],
    endpoints: [
      {
        path: "/api/stack-audit",
        method: "GET",
        priceUsd: "0.01",
        amountAtomic: PRICING.stackAuditAtomic,
        description:
          "Full 16-vendor SaaS/AI GPU TCO audit, overage cliff alerts, prioritized migration savings plan & affiliate LTV matrix ($0.01 Base USDC).",
      },
    ],
    freeEndpoints: [
      "/api/health",
      "/api/stack-calc",
      "/api/affiliates",
      "/api/kit-manifest",
      "/mcp",
    ],
  };
}

export function buildOpenApiSpec(baseUrl) {
  return {
    openapi: "3.1.0",
    info: {
      title: SERVICE_NAME,
      version: SERVICE_VERSION,
      description:
        "2026 SaaS & AI GPU Cloud TCO Calculator, Overage Trap Detector (Vercel $0.15/GB, Clerk $0.02/MRU, Render 30d DB expiry, Modal 3x multiplier), Affiliate Program Minefield Auditor, and Programmatic SEO Directory Boilerplate.",
      "x-guidance":
        "Use FREE GET /api/stack-calc?mau=25000&egressGb=400&gpuHours=40&gpuModel=H100 for instant TCO comparison and FREE GET /api/affiliates for B2B SaaS affiliate minefields. Use PAID GET /api/stack-audit ($0.01 Base USDC via x402) for full migration playbook and top recurring affiliate pairings.",
      contact: {
        name: "GeWenbo (gewenbo.eth)",
        url: "https://psyverse.fun/payment",
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: { operationId: "healthCheck", summary: "Service health", security: [], responses: { 200: { description: "OK" } } },
      },
      "/api/stack-calc": {
        get: {
          operationId: "calculateStackTcoFree",
          summary: "Free 16-vendor SaaS & AI GPU TCO and overage trap calculator",
          security: [],
          parameters: [
            { name: "mau", in: "query", required: false, schema: { type: "number" } },
            { name: "egressGb", in: "query", required: false, schema: { type: "number" } },
            { name: "dbGb", in: "query", required: false, schema: { type: "number" } },
            { name: "gpuHours", in: "query", required: false, schema: { type: "number" } },
            { name: "gpuModel", in: "query", required: false, schema: { type: "string" } },
            { name: "seats", in: "query", required: false, schema: { type: "number" } },
          ],
          responses: { 200: { description: "16-vendor cost comparison and triggered traps" } },
        },
      },
      "/api/affiliates": {
        get: {
          operationId: "auditAffiliateMinefieldsFree",
          summary: "Free B2B SaaS & AI affiliate program minefield auditor (12-mo caps, credit-only traps, 24-mo LTV)",
          security: [],
          parameters: [
            { name: "category", in: "query", required: false, schema: { type: "string" } },
            { name: "minCookieDays", in: "query", required: false, schema: { type: "number" } },
            { name: "lifetimeOnly", in: "query", required: false, schema: { type: "boolean" } },
          ],
          responses: { 200: { description: "Ranked affiliate programs and minefield warnings" } },
        },
      },
      "/api/stack-audit": {
        get: {
          operationId: "stackTcoAuditPaid",
          summary: "Full stack TCO audit, prioritized migration playbook & affiliate pairings ($0.01 Base USDC via x402)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.01", currency: "USD" },
          },
          parameters: [
            { name: "mau", in: "query", required: false, schema: { type: "number" } },
            { name: "egressGb", in: "query", required: false, schema: { type: "number" } },
            { name: "dbGb", in: "query", required: false, schema: { type: "number" } },
            { name: "gpuHours", in: "query", required: false, schema: { type: "number" } },
            { name: "gpuModel", in: "query", required: false, schema: { type: "string" } },
          ],
          responses: {
            200: { description: "Full stack migration playbook & savings audit" },
            402: { description: "x402 Payment Required" },
          },
        },
      },
      "/api/verify-tx": {
        post: {
          operationId: "verifyKitOrSponsorOrder",
          summary: "Verify 5-chain USDC/USDT txHash ($29 Kit or $99 Sponsor Slot) and issue download token",
          security: [],
          responses: { 200: { description: "Order verified and token issued" } },
        },
      },
    },
  };
}

export function buildMcpDiscovery(baseUrl) {
  return {
    mcpVersion: "2024-11-05",
    name: SERVICE_NAME,
    serverId: SERVICE_ID,
    version: SERVICE_VERSION,
    transport: "streamable-http",
    endpoint: `${baseUrl}/mcp`,
    openapi: `${baseUrl}/openapi.json`,
    x402: `${baseUrl}/.well-known/x402.json`,
    tools: [
      "calculate_stack_tco_free",
      "audit_affiliate_minefields_free",
      "inspect_pseo_kit",
      "stack_tco_audit_paid",
    ],
  };
}

export function buildLlmsTxt(baseUrl) {
  const compareLines = COMPARE_SLUGS.map((g) => `- ${g.title}: ${baseUrl}/compare/${g.slug}`);
  return [
    `# ${SERVICE_NAME}`,
    "",
    "> 2026 SaaS & AI GPU Cloud TCO Calculator, Overage Trap Detector, B2B Affiliate Minefield Auditor, and Programmatic SEO Directory Boilerplate Kit ($29).",
    "",
    "## Free Endpoints & Pages",
    `- Calculator UI: ${baseUrl}/`,
    `- Affiliate Minefield Auditor: ${baseUrl}/affiliates`,
    `- Shareable Stack Report: ${baseUrl}/report?mau=25000&egressGb=400&gpuHours=40&gpuModel=H100`,
    `- Live Savings Badge (SVG): ${baseUrl}/badge.svg?mau=25000&egressGb=400&gpuHours=40`,
    `- Free Stack API: ${baseUrl}/api/stack-calc?mau=25000&egressGb=400&gpuHours=40`,
    `- Free Affiliate Audit API: ${baseUrl}/api/affiliates`,
    "",
    "## Programmatic SEO Comparison Pages",
    ...compareLines,
    "",
    "## Paid x402 Endpoint ($0.01 USDC on Base eip155:8453)",
    `- ${baseUrl}/api/stack-audit?mau=25000&egressGb=400&gpuHours=40&gpuModel=H100`,
    "",
    "## MCP & Discovery",
    `- Streamable HTTP MCP: ${baseUrl}/mcp`,
    `- OpenAPI 3.1: ${baseUrl}/openapi.json`,
    `- x402 Manifest: ${baseUrl}/.well-known/x402.json`,
    "",
    "## Digital Product & Sponsor Checkout (0% Platform Fee)",
    `- $29 SaaSStack pSEO + Directory Boilerplate Kit (8 files, 5-chain USDC/USDT + PayPal): ${baseUrl}/#checkout`,
    `- $99 Founding Sponsor Slot: ${baseUrl}/#checkout`,
    `- Payment Portal: https://psyverse.fun/payment`,
  ].join("\n");
}

export function buildRobotsTxt(baseUrl) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
}

export function buildSitemapXml(baseUrl) {
  const urls = [
    `${baseUrl}/`,
    `${baseUrl}/affiliates`,
    `${baseUrl}/report`,
    ...COMPARE_SLUGS.map((g) => `${baseUrl}/compare/${g.slug}`),
  ];
  const entries = urls
    .map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq><priority>${u.endsWith("/") ? "1.0" : "0.8"}</priority></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}
