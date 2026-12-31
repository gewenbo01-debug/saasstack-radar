/**
 * Stack TCO Calculator, Hidden Trap Detector, Affiliate Minefield Auditor,
 * and Programmatic 3-Tier Vendor Comparison Engine.
 */

import { COMPARE_SLUGS } from "./config.js";
import { AFFILIATE_PROGRAMS, SUPPORT_VENDORS, VENDORS } from "./vendors.js";

function clampInt(val, fallback, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function clampFloat(val, fallback, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function normalizeStackParams(raw = {}) {
  const validModels = ["RTX4090", "T4", "A100", "H100"];
  const rawModel = String(raw.gpuModel || "H100").toUpperCase();
  const gpuModel = validModels.includes(rawModel) ? rawModel : "H100";
  const boolVal = (v, def) => (v === undefined || v === null || v === "" ? def : String(v) !== "false" && v !== false && v !== "0");

  return {
    mau: clampInt(raw.mau, 25000, 0, 5000000),
    egressGb: clampInt(raw.egressGb, 400, 0, 100000),
    dbGb: clampFloat(raw.dbGb, 5, 0.1, 5000),
    gpuHours: clampInt(raw.gpuHours, 40, 0, 10000),
    gpuModel,
    seats: clampInt(raw.seats, 2, 1, 100),
    alwaysOn: boolVal(raw.alwaysOn, true),
    commercial: boolVal(raw.commercial, true),
  };
}

export function runStackAnalysis(rawParams = {}, { deep = false } = {}) {
  const params = normalizeStackParams(rawParams);

  const byCategory = { hosting: [], database: [], auth: [], gpu: [] };
  for (const vendor of Object.values(VENDORS)) {
    const est = vendor.estimateMonthly(params);
    byCategory[vendor.category].push({
      id: vendor.id,
      name: vendor.name,
      category: vendor.category,
      monthlyUsd: est.monthlyUsd,
      plan: est.plan,
      traps: est.traps,
      pricingUrl: vendor.pricingUrl,
    });
  }

  for (const cat of Object.keys(byCategory)) {
    byCategory[cat].sort((a, b) => a.monthlyUsd - b.monthlyUsd);
  }

  const bestHosting = byCategory.hosting[0];
  const bestDb = byCategory.database[0];
  const bestAuth = byCategory.auth[0];
  const bestGpu = byCategory.gpu[0];

  // Typical default stack: Vercel + Supabase + Clerk + Replicate
  const typicalIds = ["vercel", "supabase", "clerk", "replicate"];
  const typicalBreakdown = typicalIds.map((id) => {
    const v = VENDORS[id];
    const est = v.estimateMonthly(params);
    return { id, name: v.name, category: v.category, monthlyUsd: est.monthlyUsd, plan: est.plan, traps: est.traps };
  });

  const optimalMonthlyUsd = Number(
    (bestHosting.monthlyUsd + bestDb.monthlyUsd + bestAuth.monthlyUsd + bestGpu.monthlyUsd).toFixed(2)
  );
  const typicalMonthlyUsd = Number(
    typicalBreakdown.reduce((acc, row) => acc + row.monthlyUsd, 0).toFixed(2)
  );
  const monthlySavingsUsd = Number(Math.max(0, typicalMonthlyUsd - optimalMonthlyUsd).toFixed(2));
  const annualSavingsUsd = Number((monthlySavingsUsd * 12).toFixed(2));

  const trapsTriggered = [];
  for (const row of typicalBreakdown) {
    for (const t of row.traps) {
      trapsTriggered.push({ vendor: row.name, category: row.category, warning: t });
    }
  }
  if (params.egressGb > 1000) {
    trapsTriggered.push({
      vendor: "Vercel / Render",
      category: "hosting",
      warning: `HIGH_EGRESS_CLIFF: At ${params.egressGb}GB/mo, $0.15/GB overage destroys SaaS gross margin vs Cloudflare $0 static egress.`,
    });
  }

  const savingsPct = typicalMonthlyUsd > 0 ? Math.round((monthlySavingsUsd / typicalMonthlyUsd) * 100) : 0;
  const grade =
    monthlySavingsUsd === 0 ? "A" : savingsPct >= 60 ? "D" : savingsPct >= 35 ? "C" : "B";

  const baseResult = {
    mode: deep ? "stack_audit_paid" : "stack_calc_free",
    inputs: params,
    summary: {
      grade,
      typicalMonthlyUsd,
      optimalMonthlyUsd,
      monthlySavingsUsd,
      annualSavingsUsd,
      savingsPct,
      recommendedStack: {
        hosting: `${bestHosting.name} ($${bestHosting.monthlyUsd}/mo)`,
        database: `${bestDb.name} ($${bestDb.monthlyUsd}/mo)`,
        auth: `${bestAuth.name} ($${bestAuth.monthlyUsd}/mo)`,
        gpu: `${bestGpu.name} ($${bestGpu.monthlyUsd}/mo)`,
      },
    },
    trapsTriggered,
    categories: byCategory,
  };

  if (deep) {
    baseResult.migrationPlaybook = [
      {
        priority: 1,
        action: `Switch Auth from Clerk ($${VENDORS.clerk.estimateMonthly(params).monthlyUsd}/mo) to BetterAuth ($0/mo)`,
        monthlySavedUsd: VENDORS.clerk.estimateMonthly(params).monthlyUsd,
        reason: "Eliminates $0.02/MRU scaling cliff above 50,000 retained users.",
      },
      {
        priority: 2,
        action: `Route static/pSEO egress via ${bestHosting.name} instead of Vercel Pro`,
        monthlySavedUsd: Number(Math.max(0, VENDORS.vercel.estimateMonthly(params).monthlyUsd - bestHosting.monthlyUsd).toFixed(2)),
        reason: "Avoids $20/seat multiplication and $0.15/GB Fast Data Transfer overages.",
      },
      {
        priority: 3,
        action: `Move batch/async GPU inference from Replicate to ${bestGpu.name}`,
        monthlySavedUsd: Number(Math.max(0, VENDORS.replicate.estimateMonthly(params).monthlyUsd - bestGpu.monthlyUsd).toFixed(2)),
        reason: "Cuts hourly H100/4090 markup by 30-70% with identical open-weights models.",
      },
    ].filter((step) => step.monthlySavedUsd > 0);
    baseResult.recommendedAffiliateStack = auditAffiliates({ lifetimeOnly: false }).programs.slice(0, 4);
  }

  return baseResult;
}

export function auditAffiliates({ category = "", minCookieDays = 0, lifetimeOnly = false } = {}) {
  const catFilter = String(category || "").trim().toLowerCase();
  const minCookie = Number(minCookieDays) || 0;

  const enriched = AFFILIATE_PROGRAMS.map((p) => {
    const monthlyPerSub = (p.avgPlanUsd * p.commissionRatePct) / 100;
    const months24 = p.durationMonths === null ? 24 : Math.min(24, p.durationMonths);
    const ltv24Per10CustomersUsd = Number((monthlyPerSub * months24 * 10).toFixed(2));
    const ltv12Per10CustomersUsd = Number((monthlyPerSub * Math.min(12, p.durationMonths ?? 12) * 10).toFixed(2));
    return {
      ...p,
      isLifetime: p.durationMonths === null,
      ltv12Per10CustomersUsd,
      ltv24Per10CustomersUsd,
      goPath: `/go/${p.id}`,
    };
  }).filter((p) => {
    if (catFilter && !p.category.toLowerCase().includes(catFilter) && !p.network.toLowerCase().includes(catFilter)) {
      return false;
    }
    if (p.cookieDays < minCookie) return false;
    if (lifetimeOnly && !p.isLifetime) return false;
    return true;
  });

  enriched.sort((a, b) => b.ltv24Per10CustomersUsd - a.ltv24Per10CustomersUsd);

  return {
    totalPrograms: enriched.length,
    lifetimeCount: enriched.filter((p) => p.isLifetime).length,
    highMinefieldCount: enriched.filter((p) => p.minefieldSeverity === "HIGH").length,
    programs: enriched,
  };
}

export function compareVendorsBySlug(slug) {
  const guide = COMPARE_SLUGS.find((g) => g.slug === slug);
  if (!guide) return null;

  const tiers = [
    { label: "Indie Launch (1K MAU / 50GB / 10 GPU hrs)", mau: 1000, egressGb: 50, dbGb: 1, gpuHours: 10, seats: 1, alwaysOn: true, commercial: true },
    { label: "Growth SaaS (25K MAU / 400GB / 50 GPU hrs)", mau: 25000, egressGb: 400, dbGb: 8, gpuHours: 50, seats: 2, alwaysOn: true, commercial: true },
    { label: "Scale (120K MAU / 2TB / 200 GPU hrs)", mau: 120000, egressGb: 2000, dbGb: 30, gpuHours: 200, seats: 4, alwaysOn: true, commercial: true },
  ];

  // Special handling for affiliate comparison slug
  if (guide.category === "affiliate") {
    const partnerstack = AFFILIATE_PROGRAMS.filter((p) => p.network.includes("PartnerStack"));
    const firstpromoter = AFFILIATE_PROGRAMS.filter((p) => p.network.includes("FirstPromoter") || p.network === "Direct");
    return {
      guide,
      isAffiliateCompare: true,
      vendorA: { name: "PartnerStack Programs", summary: "Consolidated monthly payouts + B2B marketplace, but watch 12-month caps.", samples: partnerstack },
      vendorB: { name: "FirstPromoter / Direct", summary: "Stripe-native webhook attribution and higher share of lifetime recurring plans.", samples: firstpromoter },
      tiers: [],
    };
  }

  const va = VENDORS[guide.vendorA] || SUPPORT_VENDORS[guide.vendorA];
  const vb = VENDORS[guide.vendorB] || SUPPORT_VENDORS[guide.vendorB];
  const matrix = tiers.map((t) => ({
    label: t.label,
    a: va.estimateMonthly(t),
    b: vb.estimateMonthly(t),
  }));

  return {
    guide,
    isAffiliateCompare: false,
    vendorA: va,
    vendorB: vb,
    tiers: matrix,
  };
}
