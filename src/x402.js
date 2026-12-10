/**
 * x402 Payment Required (v2 + v1) verification and settlement via PayAI Facilitator on Base Mainnet.
 */

import { BASE_USDC_ADDRESS, FACILITATOR_URL, PAYMENT_PORTAL, PAY_TO_ADDRESS } from "./config.js";

export function buildPaymentRequirements({ amountAtomic, resourceUrl, description }) {
  return {
    scheme: "exact",
    network: "eip155:8453",
    amount: String(amountAtomic),
    asset: BASE_USDC_ADDRESS,
    payTo: PAY_TO_ADDRESS,
    maxTimeoutSeconds: 120,
    extra: {
      name: "USD Coin",
      version: "2",
      resource: resourceUrl,
      description,
    },
  };
}

export function buildPaymentRequiredBody({
  amountAtomic,
  resourceUrl,
  description,
  bazaarMeta = null,
}) {
  const requirements = buildPaymentRequirements({ amountAtomic, resourceUrl, description });
  const priceUsd = (Number(amountAtomic) / 1e6).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  const queryParams = bazaarMeta?.queryParams || {
    mau: "25000",
    egressGb: "400",
    dbGb: "5",
    gpuHours: "40",
    gpuModel: "H100",
  };
  const outputExample = bazaarMeta?.outputExample || {
    mode: "stack_audit_paid",
    summary: {
      grade: "D",
      typicalMonthlyUsd: 309.6,
      optimalMonthlyUsd: 71,
      monthlySavingsUsd: 238.6,
      annualSavingsUsd: 2863.2,
    },
    trapsTriggered: [
      { vendor: "Vercel", category: "hosting", warning: "VERCEL_HOBBY_NON_COMMERCIAL: Commercial SaaS requires Pro ($20/seat/mo)." },
    ],
  };

  return {
    x402Version: 2,
    error: "Payment Required",
    message: `This endpoint requires $${priceUsd} USDC on Base (eip155:8453) via x402.`,
    resource: {
      url: resourceUrl,
      description,
      mimeType: "application/json",
    },
    accepts: [requirements],
    extensions: {
      bazaar: {
        name: "SaaSStack Radar",
        discoverable: true,
        category: "developer-economics",
        tags: ["saas-pricing", "gpu-cloud", "affiliate-audit", "programmatic-seo", "base-usdc", "x402"],
        info: {
          input: {
            type: "http",
            method: "GET",
            queryParams,
            headers: {
              "PAYMENT-SIGNATURE": "x402 EIP-3009 USDC payment signature (Base mainnet)",
            },
          },
          output: {
            type: "json",
            example: outputExample,
          },
        },
        schema: {
          $schema: "https://json-schema.org/draft/2020-12/schema",
          type: "object",
          properties: {
            input: {
              type: "object",
              properties: {
                method: { type: "string", const: "GET" },
                queryParams: bazaarMeta?.querySchema || {
                  type: "object",
                  properties: {
                    mau: { type: "string", description: "Monthly active users (e.g. 25000)" },
                    egressGb: { type: "string", description: "Monthly bandwidth egress in GB (e.g. 400)" },
                    dbGb: { type: "string", description: "Database size in GB (e.g. 5)" },
                    gpuHours: { type: "string", description: "Monthly GPU compute hours (e.g. 40)" },
                    gpuModel: { type: "string", description: "GPU tier (RTX4090, T4, A100, H100)" },
                  },
                },
              },
              required: ["method", "queryParams"],
            },
            output: {
              type: "object",
              properties: {
                type: { type: "string", const: "json" },
                example: { type: "object" },
              },
            },
          },
        },
      },
    },
    human_fallback: {
      payment_portal: PAYMENT_PORTAL,
      ens: "gewenbo.eth",
      wallet: PAY_TO_ADDRESS,
      note: "For the $29 SaaSStack pSEO + Directory Boilerplate Kit ZIP or $99 Sponsor Slot, visit psyverse.fun/payment.",
    },
  };
}

export function encodeBase64Json(obj) {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64");
}

export function extractPaymentHeader(headers, meta = null) {
  const rawV2 = headers["payment-signature"] || headers["PAYMENT-SIGNATURE"];
  const rawV1 = headers["x-payment"] || headers["X-PAYMENT"];
  const raw = rawV2 || rawV1;
  if (!raw) return null;
  try {
    const decoded = JSON.parse(Buffer.from(String(raw).trim(), "base64").toString("utf8"));
    return {
      raw: String(raw).trim(),
      version: rawV2 ? 2 : 1,
      payload: decoded,
      meta,
    };
  } catch {
    return {
      raw: String(raw).trim(),
      version: rawV2 ? 2 : 1,
      payload: raw,
      meta,
    };
  }
}

function normalizePaymentPayload(decodedPayload, requirements, version = 2) {
  if (!decodedPayload || typeof decodedPayload !== "object") return decodedPayload;
  if (version === 1) return { ...decodedPayload, x402Version: 1 };
  if (decodedPayload.accepted?.amount) return decodedPayload;
  return {
    ...decodedPayload,
    x402Version: 2,
    accepted: {
      ...requirements,
      ...(decodedPayload.accepted || {}),
      amount: String(decodedPayload.accepted?.amount || requirements.amount),
    },
  };
}

export async function verifyAndSettleX402(
  { headers, amountAtomic, resourceUrl, description },
  fetchImpl = fetch
) {
  const extracted = extractPaymentHeader(headers);
  if (!extracted) {
    return { ok: false, status: 402, reason: "missing_payment_header" };
  }

  const v2Requirements = buildPaymentRequirements({ amountAtomic, resourceUrl, description });
  const version = Number(extracted.payload?.x402Version || (extracted.payload?.network === "base" ? 1 : 0) || extracted.version || 2);
  const paymentPayload = normalizePaymentPayload(extracted.payload, v2Requirements, version);
  const paymentRequirements =
    version === 1
      ? {
          scheme: "exact",
          network: "base",
          maxAmountRequired: String(amountAtomic),
          resource: resourceUrl,
          description,
          mimeType: "application/json",
          payTo: PAY_TO_ADDRESS,
          maxTimeoutSeconds: 120,
          asset: BASE_USDC_ADDRESS,
          extra: { name: "USD Coin", version: "2" },
        }
      : v2Requirements;
  const body = {
    x402Version: version,
    paymentPayload,
    paymentRequirements,
  };

  try {
    const verifyRes = await fetchImpl(`${FACILITATOR_URL}/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!verifyRes.ok) {
      return { ok: false, status: 402, reason: `facilitator_verify_http_${verifyRes.status}` };
    }

    const verifyData = await verifyRes.json();
    if (!verifyData?.isValid) {
      return { ok: false, status: 402, reason: verifyData?.invalidReason || "invalid_payment" };
    }

    const settleRes = await fetchImpl(`${FACILITATOR_URL}/settle`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!settleRes.ok) {
      return { ok: false, status: 402, reason: `facilitator_settle_http_${settleRes.status}` };
    }

    const settleData = await settleRes.json();
    if (!settleData?.success) {
      return { ok: false, status: 402, reason: settleData?.errorReason || "settle_failed" };
    }

    return {
      ok: true,
      txHash: settleData.transaction || settleData.txHash || "",
      network: settleData.network || "eip155:8453",
      payer: settleData.payer || verifyData.payer || "",
      settlement: settleData,
    };
  } catch (err) {
    return { ok: false, status: 402, reason: `facilitator_error:${err.message}` };
  }
}
