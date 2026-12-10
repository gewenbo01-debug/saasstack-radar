/**
 * HTTP Router for SaaSStack Radar (Vercel Serverless + Node HTTP).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { auditAffiliates, compareVendorsBySlug, runStackAnalysis } from "./analyzer.js";
import { CANONICAL_URL, PRICING, SERVICE_ID, SERVICE_VERSION } from "./config.js";
import {
  buildLlmsTxt,
  buildMcpDiscovery,
  buildOpenApiSpec,
  buildRobotsTxt,
  buildSitemapXml,
  buildX402Discovery,
} from "./discovery.js";
import { handleMcpRequest } from "./mcp.js";
import {
  renderAffiliatesPage,
  renderBadgeSvg,
  renderComparePage,
  renderHomePage,
  renderReportPage,
} from "./pages.js";
import {
  buildZipBuffer,
  getKitManifest,
  verifyOnChainStablecoinOrder,
  verifyOrderToken,
} from "./txVerifier.js";
import { resolveOutboundUrl } from "./vendors.js";
import {
  buildPaymentRequiredBody,
  encodeBase64Json,
  extractPaymentHeader,
  verifyAndSettleX402,
} from "./x402.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ICON_PATH = path.resolve(__dirname, "../public/icon.svg");
const OG_IMAGE_PATH = path.resolve(__dirname, "../public/og.png");

function getBaseUrl(req) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (!host) return CANONICAL_URL;
  const proto =
    req.headers["x-forwarded-proto"] ||
    (String(host).startsWith("127.0.0.1") || String(host).startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

function corsHeaders(extra = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS, HEAD",
    "Access-Control-Allow-Headers": "Content-Type, PAYMENT-SIGNATURE, X-PAYMENT, Mcp-Session-Id",
    "Access-Control-Expose-Headers": "PAYMENT-REQUIRED, PAYMENT-RESPONSE, X-PAYMENT-RESPONSE",
    ...extra,
  };
}

function send(res, status, contentType, body, extraHeaders = {}, isHead = false) {
  res.writeHead(status, corsHeaders({ "Content-Type": contentType, ...extraHeaders }));
  res.end(isHead ? undefined : body);
}

function sendJson(res, status, data, extraHeaders = {}, isHead = false) {
  send(res, status, "application/json; charset=utf-8", JSON.stringify(data, null, 2), extraHeaders, isHead);
}

function sendHtml(res, status, html, isHead = false) {
  send(res, status, "text/html; charset=utf-8", html, {}, isHead);
}

function sendText(res, status, text, contentType = "text/plain; charset=utf-8", isHead = false) {
  send(res, status, contentType, text, {}, isHead);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

export async function routeRequest(req, res, deps = {}) {
  const rawMethod = (req.method || "GET").toUpperCase();
  const isHead = rawMethod === "HEAD";
  const method = isHead ? "GET" : rawMethod;

  if (rawMethod === "OPTIONS") {
    return send(res, 204, "text/plain; charset=utf-8", "");
  }

  const baseUrl = getBaseUrl(req);
  const urlObj = new URL(req.url || "/", baseUrl);
  const pathname = urlObj.pathname;
  const query = Object.fromEntries(urlObj.searchParams.entries());

  if (pathname === "/icon.svg" && method === "GET") {
    return sendText(res, 200, fs.readFileSync(ICON_PATH, "utf8"), "image/svg+xml; charset=utf-8", isHead);
  }

  if (pathname === "/og.png" && method === "GET" && fs.existsSync(OG_IMAGE_PATH)) {
    return send(res, 200, "image/png", fs.readFileSync(OG_IMAGE_PATH), {}, isHead);
  }

  if (pathname === "/api/health" && method === "GET") {
    return sendJson(res, 200, { ok: true, service: SERVICE_ID, version: SERVICE_VERSION }, {}, isHead);
  }

  if ((pathname === "/.well-known/x402.json" || pathname === "/.well-known/x402") && method === "GET") {
    return sendJson(res, 200, buildX402Discovery(baseUrl), {}, isHead);
  }

  if (pathname === "/.well-known/mcp.json" && method === "GET") {
    return sendJson(res, 200, buildMcpDiscovery(baseUrl), {}, isHead);
  }

  if (pathname === "/openapi.json" && method === "GET") {
    return sendJson(res, 200, buildOpenApiSpec(baseUrl), {}, isHead);
  }

  if (pathname === "/llms.txt" && method === "GET") {
    return sendText(res, 200, buildLlmsTxt(baseUrl), "text/plain; charset=utf-8", isHead);
  }

  if (pathname === "/robots.txt" && method === "GET") {
    return sendText(res, 200, buildRobotsTxt(baseUrl), "text/plain; charset=utf-8", isHead);
  }

  if (pathname === "/sitemap.xml" && method === "GET") {
    return sendText(res, 200, buildSitemapXml(baseUrl), "application/xml; charset=utf-8", isHead);
  }

  if (pathname === "/api/kit-manifest" && method === "GET") {
    return sendJson(res, 200, getKitManifest(), {}, isHead);
  }

  if (pathname === "/api/stack-calc" && method === "GET") {
    const result = runStackAnalysis(query, { deep: false });
    return sendJson(res, 200, result, {}, isHead);
  }

  if (pathname === "/api/affiliates" && method === "GET") {
    const result = auditAffiliates({
      category: query.category || "",
      minCookieDays: query.minCookieDays || 0,
      lifetimeOnly: query.lifetimeOnly === "true" || query.lifetimeOnly === "1",
    });
    return sendJson(res, 200, result, {}, isHead);
  }

  if (pathname.startsWith("/go/") && method === "GET") {
    const vendorId = decodeURIComponent(pathname.slice(4).replace(/\/+$/, ""));
    const resolved = resolveOutboundUrl(vendorId);
    if (!resolved) {
      return sendJson(res, 404, { error: "Unknown vendor or affiliate program", vendorId }, {}, isHead);
    }
    res.writeHead(302, corsHeaders({ Location: resolved.url, "X-Link-Source": resolved.source }));
    return res.end();
  }

  if (pathname === "/api/stack-audit" && (method === "GET" || rawMethod === "POST")) {
    const resourceUrl = `${baseUrl}/api/stack-audit`;
    const description = "Full 16-vendor SaaS/GPU TCO audit, migration playbook & affiliate LTV matrix ($0.01 Base USDC)";
    const sig = extractPaymentHeader(req.headers);

    if (!sig) {
      const reqBody = buildPaymentRequiredBody({
        amountAtomic: PRICING.stackAuditAtomic,
        resourceUrl,
        description,
      });
      return sendJson(res, 402, reqBody, { "PAYMENT-REQUIRED": encodeBase64Json(reqBody) }, isHead);
    }

    const bodyParams = rawMethod === "POST" ? await readJsonBody(req).catch(() => ({})) : {};
    const params = { ...query, ...bodyParams };

    const payment = await verifyAndSettleX402(
      {
        headers: req.headers,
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
      return sendJson(
        res,
        402,
        { ...reqBody, error: `Payment verification failed: ${payment.reason}` },
        { "PAYMENT-REQUIRED": encodeBase64Json(reqBody) },
        isHead
      );
    }

    const result = runStackAnalysis(params, { deep: true });
    result.settlement = { txHash: payment.txHash, network: payment.network, payer: payment.payer };
    const encodedResp = encodeBase64Json(payment.settlement || { success: true, txHash: payment.txHash });
    return sendJson(
      res,
      200,
      result,
      { "PAYMENT-RESPONSE": encodedResp, "X-PAYMENT-RESPONSE": encodedResp },
      isHead
    );
  }

  if (pathname === "/api/verify-tx" && rawMethod === "POST") {
    try {
      const body = await readJsonBody(req);
      const result = await verifyOnChainStablecoinOrder(
        { chain: body.chain || "base", txHash: body.txHash || "", tier: body.tier || "kit" },
        deps.fetch || fetch
      );
      return sendJson(res, result.verified ? 200 : 400, result);
    } catch (err) {
      return sendJson(res, 400, { verified: false, error: err.message });
    }
  }

  if (pathname === "/api/download-kit" && method === "GET") {
    const check = verifyOrderToken(query.token || "");
    if (!check.valid) {
      return sendJson(res, 403, { error: "Invalid or missing download token", reason: check.reason }, {}, isHead);
    }
    const zip = buildZipBuffer();
    return send(
      res,
      200,
      "application/zip",
      zip,
      { "Content-Disposition": 'attachment; filename="saasstack-pseo-kit-v1.0.zip"' },
      isHead
    );
  }

  if (pathname === "/mcp" && rawMethod === "POST") {
    try {
      const body = await readJsonBody(req);
      const result = await handleMcpRequest({ body, headers: req.headers, baseUrl }, deps);
      return sendJson(res, result.status, result.body, result.headers || {});
    } catch (err) {
      return sendJson(res, 400, { jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } });
    }
  }

  if (pathname === "/mcp" && method === "GET") {
    return sendJson(res, 200, buildMcpDiscovery(baseUrl), {}, isHead);
  }

  if (pathname === "/badge.svg" && method === "GET") {
    const analysis = runStackAnalysis(query, { deep: false });
    return sendText(res, 200, renderBadgeSvg(analysis), "image/svg+xml; charset=utf-8", isHead);
  }

  if (pathname === "/report" && method === "GET") {
    const analysis = runStackAnalysis(query, { deep: false });
    return sendHtml(res, 200, renderReportPage(analysis), isHead);
  }

  if (pathname === "/affiliates" && method === "GET") {
    const audit = auditAffiliates();
    return sendHtml(res, 200, renderAffiliatesPage(audit), isHead);
  }

  if (pathname.startsWith("/compare/") && method === "GET") {
    const slug = decodeURIComponent(pathname.slice(9).replace(/\/+$/, ""));
    const data = compareVendorsBySlug(slug);
    if (!data) {
      return sendJson(res, 404, { error: "Comparison page not found", slug }, {}, isHead);
    }
    return sendHtml(res, 200, renderComparePage(data), isHead);
  }

  if (pathname === "/" && method === "GET") {
    const analysis = runStackAnalysis(query, { deep: false });
    const affiliateAudit = auditAffiliates();
    const manifest = getKitManifest();
    return sendHtml(res, 200, renderHomePage({ analysis, affiliateAudit, manifest, baseUrl }), isHead);
  }

  return sendJson(res, 404, { error: "Not Found", path: pathname }, {}, isHead);
}
