/**
 * Streamable HTTP & stdio MCP Server for SaaSStack Radar.
 */

import { auditAffiliates, runStackAnalysis } from "./analyzer.js";
import { PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import { getKitManifest } from "./txVerifier.js";
import { buildPaymentRequiredBody, encodeBase64Json, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const TOOL_LIST = [
  {
    name: "calculate_stack_tco_free",
    description:
      "Calculate monthly cloud, database, auth, and GPU TCO across 16 verified 2026 vendors (Vercel, Railway, Fly, Render, Cloudflare, Supabase, Neon, Turso, Clerk, BetterAuth, Vast.ai, RunPod, Modal, Replicate, Together, Fireworks) and detect hidden overage traps.",
    annotations: {
      title: "Free 16-Vendor SaaS & GPU TCO Calculator",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        mau: { type: "number", description: "Monthly active users (default 25000)" },
        egressGb: { type: "number", description: "Monthly egress bandwidth in GB (default 400)" },
        dbGb: { type: "number", description: "Database storage size in GB (default 5)" },
        gpuHours: { type: "number", description: "Monthly GPU compute hours (default 40)" },
        gpuModel: { type: "string", description: "GPU tier: RTX4090, T4, A100, or H100 (default H100)" },
        seats: { type: "number", description: "Developer seats (default 2)" },
        alwaysOn: { type: "boolean", description: "24/7 always-on workloads (default true)" },
        commercial: { type: "boolean", description: "Commercial SaaS/app (default true)" },
      },
    },
  },
  {
    name: "audit_affiliate_minefields_free",
    description:
      "Audit 12 real B2B SaaS & AI affiliate programs (PartnerStack, FirstPromoter, Impact, Direct) by 24-month LTV per 10 conversions, cookie window, and hidden traps like 12-month caps or credit-only payouts.",
    annotations: {
      title: "Free SaaS Affiliate Minefield Auditor",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        category: { type: "string", description: "Optional category or network filter (e.g. PartnerStack, AI)" },
        minCookieDays: { type: "number", description: "Minimum cookie window in days (e.g. 90)" },
        lifetimeOnly: { type: "boolean", description: "Only return programs without 12-month commission caps" },
      },
    },
  },
  {
    name: "inspect_pseo_kit",
    description:
      "Inspect the $29 SaaSStack pSEO + Directory Boilerplate Kit file manifest (8 production modules, 50 keyword clusters, 5-chain USDC/USDT checkout).",
    annotations: {
      title: "List pSEO Directory Kit Files",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
  {
    name: "stack_tco_audit_paid",
    description:
      "Full 16-vendor TCO audit with prioritized migration savings playbook and top recurring affiliate pairings ($0.01 Base USDC via x402).",
    annotations: {
      title: "Full Stack Migration & Savings Audit (x402)",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        mau: { type: "number", description: "Monthly active users (default 25000)" },
        egressGb: { type: "number", description: "Monthly egress in GB (default 400)" },
        dbGb: { type: "number", description: "Database size in GB (default 5)" },
        gpuHours: { type: "number", description: "Monthly GPU hours (default 40)" },
        gpuModel: { type: "string", description: "GPU tier (RTX4090, T4, A100, H100)" },
        seats: { type: "number", description: "Developer seats (default 2)" },
      },
    },
  },
];

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function jsonRpcError(id, code, message, data = undefined) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  return { jsonrpc: "2.0", id: id ?? null, error };
}

export async function handleMcpRequest({ body, headers = {}, baseUrl }, deps = {}) {
  if (!body || typeof body !== "object") {
    return { status: 400, body: jsonRpcError(null, -32600, "Invalid JSON-RPC request") };
  }

  const { id, method, params = {} } = body;

  if (method === "initialize") {
    return {
      status: 200,
      body: jsonRpcResult(id, {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
      }),
    };
  }

  if (method === "notifications/initialized" || method === "ping") {
    return { status: 200, body: jsonRpcResult(id, {}) };
  }

  if (method === "tools/list") {
    return { status: 200, body: jsonRpcResult(id, { tools: TOOL_LIST }) };
  }

  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};

    try {
      if (toolName === "calculate_stack_tco_free") {
        const result = runStackAnalysis(args, { deep: false });
        return {
          status: 200,
          body: jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }),
        };
      }

      if (toolName === "audit_affiliate_minefields_free") {
        const result = auditAffiliates(args);
        return {
          status: 200,
          body: jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }),
        };
      }

      if (toolName === "inspect_pseo_kit") {
        const manifest = getKitManifest();
        return {
          status: 200,
          body: jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(manifest, null, 2) }],
            structuredContent: manifest,
          }),
        };
      }

      if (toolName === "stack_tco_audit_paid") {
        const resourceUrl = `${baseUrl}/api/stack-audit`;
        const description = "Full 16-vendor SaaS/GPU TCO audit & migration playbook ($0.01 Base USDC)";
        const paymentSig = extractPaymentHeader(headers, params?._meta);

        if (!paymentSig && !params?._meta?.["x402/payment"]) {
          const reqBody = buildPaymentRequiredBody({
            amountAtomic: PRICING.stackAuditAtomic,
            resourceUrl,
            description,
          });
          return {
            status: 402,
            headers: { "PAYMENT-REQUIRED": encodeBase64Json(reqBody) },
            body: jsonRpcError(id, -32002, "Payment Required ($0.01 Base USDC via x402)", reqBody),
          };
        }

        const settleHeaders = paymentSig
          ? headers
          : { "payment-signature": encodeBase64Json(params._meta["x402/payment"]) };

        const payment = await verifyAndSettleX402(
          {
            headers: settleHeaders,
            amountAtomic: PRICING.stackAuditAtomic,
            resourceUrl,
            description,
          },
          deps.fetch || fetch
        );

        if (!payment.ok) {
          const reqBody = buildPaymentRequiredBody({
            amountAtomic: PRICING.stackAuditAtomic,
            resourceUrl,
            description,
          });
          return {
            status: 402,
            headers: { "PAYMENT-REQUIRED": encodeBase64Json(reqBody) },
            body: jsonRpcError(id, -32002, `x402 payment rejected: ${payment.reason}`, reqBody),
          };
        }

        const result = runStackAnalysis(args, { deep: true });
        result.settlement = { txHash: payment.txHash, network: payment.network, payer: payment.payer };
        const encodedResp = encodeBase64Json(payment.settlement || { success: true, txHash: payment.txHash });
        return {
          status: 200,
          headers: {
            "PAYMENT-RESPONSE": encodedResp,
            "X-PAYMENT-RESPONSE": encodedResp,
          },
          body: jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }),
        };
      }

      return { status: 200, body: jsonRpcError(id, -32601, `Unknown tool: ${toolName}`) };
    } catch (err) {
      return { status: 200, body: jsonRpcError(id, -32000, err.message) };
    }
  }

  return { status: 200, body: jsonRpcError(id, -32601, `Unsupported MCP method: ${method}`) };
}
