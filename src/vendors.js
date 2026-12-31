/**
 * Verified 2026 Cloud, DB, Auth, GPU Vendor Pricing & B2B SaaS Affiliate Minefield Dataset.
 */

export const VENDORS = {
  vercel: {
    id: "vercel",
    name: "Vercel",
    category: "hosting",
    pricingUrl: "https://vercel.com/pricing",
    freeLimit: "Hobby $0 (non-commercial only), 100 GB Fast Data Transfer",
    basePaidUsd: 20,
    seatUnit: "per developer seat/mo ($20 usage credit included)",
    overageSummary: "$0.15/GB Fast Data Transfer beyond included quota",
    traps: [
      "Hobby ($0) forbids commercial apps/SaaS",
      "Fast Data Transfer overages cost $0.15/GB after included quota",
      "Seat costs multiply at $20/seat/mo for teams",
    ],
    estimateMonthly({ seats = 1, egressGb = 50, commercial = true }) {
      const traps = [];
      if (!commercial && egressGb <= 100 && seats === 1) {
        return { monthlyUsd: 0, plan: "Hobby ($0)", traps };
      }
      if (commercial) traps.push("VERCEL_HOBBY_NON_COMMERCIAL: Commercial SaaS requires Pro ($20/seat/mo).");
      const base = Math.max(1, seats) * 20;
      const includedGb = 1000; // Pro includes 1TB Fast Data Transfer
      const extraGb = Math.max(0, egressGb - includedGb);
      const egressCost = extraGb * 0.15;
      if (extraGb > 0) traps.push(`VERCEL_EGRESS_OVERAGE: +$${egressCost.toFixed(2)}/mo for ${extraGb}GB extra transfer at $0.15/GB.`);
      return {
        monthlyUsd: Number((base + egressCost).toFixed(2)),
        plan: `Pro (${seats} seat${seats > 1 ? "s" : ""})`,
        traps,
      };
    },
  },

  "cloudflare-pages": {
    id: "cloudflare-pages",
    name: "Cloudflare Pages/Workers",
    category: "hosting",
    pricingUrl: "https://developers.cloudflare.com/workers/platform/pricing/",
    freeLimit: "Unlimited static bandwidth, 100K Workers req/day",
    basePaidUsd: 5,
    seatUnit: "$5/mo Workers Paid (10M req included, $0 static egress)",
    overageSummary: "$0 static egress; $0.30 per extra 1M Worker requests",
    traps: ["10ms CPU limit on free tier (30s on Workers Paid)"],
    estimateMonthly({ egressGb = 50, commercial = true }) {
      const traps = [];
      if (egressGb <= 200 && !commercial) return { monthlyUsd: 0, plan: "Free ($0)", traps };
      return {
        monthlyUsd: commercial ? 5 : 0,
        plan: commercial ? "Workers Paid ($5/mo)" : "Free ($0)",
        traps,
      };
    },
  },

  railway: {
    id: "railway",
    name: "Railway",
    category: "hosting",
    pricingUrl: "https://railway.com/pricing",
    freeLimit: "Free $1/mo usage credit ($5 30-day trial)",
    basePaidUsd: 5,
    seatUnit: "Hobby $5/mo ($5 credit) / Pro $20/workspace ($20 credit)",
    overageSummary: "~$20/vCPU/mo + ~$10/GB RAM/mo billed per second",
    traps: ["Free $1/mo credit exhausts in days for 24/7 always-on containers"],
    estimateMonthly({ alwaysOn = true, seats = 1, egressGb = 50 }) {
      const traps = [];
      const computeCost = alwaysOn ? 12 : 4;
      const netCost = Math.max(0, egressGb - 100) * 0.05;
      const total = Math.max(seats > 1 ? 20 : 5, computeCost + netCost);
      if (alwaysOn) traps.push("RAILWAY_FREE_CREDIT_EXHAUSTION: $1/mo free pool cannot sustain 24/7 services.");
      return {
        monthlyUsd: Number(total.toFixed(2)),
        plan: seats > 1 ? "Pro ($20+ usage)" : "Hobby ($5+ usage)",
        traps,
      };
    },
  },

  "fly-io": {
    id: "fly-io",
    name: "Fly.io",
    category: "hosting",
    pricingUrl: "https://fly.io/docs/about/pricing/",
    freeLimit: "Up to $5/mo usage credit (requires card; 3 small machines)",
    basePaidUsd: 5,
    seatUnit: "Pay-as-you-go per second ($5/mo free allowance)",
    overageSummary: "Per-second CPU/RAM + regional bandwidth ($0.02-$0.12/GB)",
    traps: ["Requires credit card on file for $5/mo free allowance ($1/7d without card)"],
    estimateMonthly({ alwaysOn = true, egressGb = 50 }) {
      const traps = [];
      const raw = (alwaysOn ? 11 : 3.5) + egressGb * 0.02;
      const billable = Math.max(0, raw - 5);
      if (raw > 5) traps.push("FLY_PAYG_BILLING: Usage above $5/mo allowance bills per-second PAYG.");
      return {
        monthlyUsd: Number(billable.toFixed(2)),
        plan: billable === 0 ? "Free Allowance ($0)" : "Pay-As-You-Go",
        traps,
      };
    },
  },

  render: {
    id: "render",
    name: "Render",
    category: "hosting",
    pricingUrl: "https://render.com/pricing",
    freeLimit: "750 hrs/mo (15-min idle sleep) + 30-day expiring free Postgres",
    basePaidUsd: 7,
    seatUnit: "Starter service $7/mo + Pro workspace $25/mo",
    overageSummary: "$0.15/GB outbound bandwidth beyond plan quota",
    traps: [
      "Free web services spin down after 15 minutes of inactivity (~60s cold start)",
      "Free PostgreSQL expires automatically after 30 days",
      "Bandwidth overage billed at $0.15/GB",
    ],
    estimateMonthly({ alwaysOn = true, seats = 1, egressGb = 50 }) {
      const traps = [];
      if (!alwaysOn && seats === 1 && egressGb <= 5) {
        traps.push("RENDER_SLEEP_AND_DB_EXPIRY: Free web spins down in 15m; free Postgres expires in 30d.");
        return { monthlyUsd: 0, plan: "Hobby ($0)", traps };
      }
      const ws = seats > 1 ? 25 : 0;
      const service = alwaysOn ? 7 : 0;
      const extraGb = Math.max(0, egressGb - (seats > 1 ? 500 : 100));
      const egressCost = extraGb * 0.15;
      if (extraGb > 0) traps.push(`RENDER_EGRESS_OVERAGE: +$${egressCost.toFixed(2)}/mo at $0.15/GB.`);
      return {
        monthlyUsd: Number((ws + service + egressCost).toFixed(2)),
        plan: seats > 1 ? "Pro Workspace + Starter" : "Starter ($7/mo)",
        traps,
      };
    },
  },

  supabase: {
    id: "supabase",
    name: "Supabase",
    category: "database",
    pricingUrl: "https://supabase.com/pricing",
    freeLimit: "2 active projects, 50K MAU, 500 MB DB, 5 GB egress (pauses 7d idle)",
    basePaidUsd: 25,
    seatUnit: "Pro $25/mo ($10 compute credit included)",
    overageSummary: "$0.125/GB DB storage, $0.09/GB egress beyond 250GB",
    traps: ["Free projects pause after 7 days of complete inactivity"],
    estimateMonthly({ mau = 5000, dbGb = 1, egressGb = 50, alwaysOn = true }) {
      const traps = [];
      if (mau <= 50000 && dbGb <= 0.5 && egressGb <= 5 && !alwaysOn) {
        traps.push("SUPABASE_7D_PAUSE: Free project pauses after 7 days without traffic.");
        return { monthlyUsd: 0, plan: "Free ($0)", traps };
      }
      const dbExtra = Math.max(0, dbGb - 8) * 0.125;
      const egressExtra = Math.max(0, egressGb - 250) * 0.09;
      const mauExtra = Math.max(0, mau - 100000) * 0.00325;
      if (mau > 100000) traps.push("SUPABASE_MAU_OVERAGE: Above 100K MAU adds $0.00325/MAU.");
      return {
        monthlyUsd: Number((25 + dbExtra + egressExtra + mauExtra).toFixed(2)),
        plan: "Pro ($25/mo base)",
        traps,
      };
    },
  },

  neon: {
    id: "neon",
    name: "Neon",
    category: "database",
    pricingUrl: "https://neon.tech/pricing",
    freeLimit: "100 projects, 100 CU-hrs/mo, 1 GB storage (sleeps 5 min idle)",
    basePaidUsd: 0,
    seatUnit: "Launch PAYG ($0.106/CU-hr, $0.35/GB-month storage)",
    overageSummary: "Pure usage billing per active CU-hour and GB-month",
    traps: ["Scales to zero (sleeps) after 5 minutes of inactivity on Free"],
    estimateMonthly({ dbGb = 1, alwaysOn = true }) {
      const traps = [];
      if (!alwaysOn && dbGb <= 1) {
        traps.push("NEON_5M_SLEEP: Free databases sleep after 5 min idle (~500ms wake latency).");
        return { monthlyUsd: 0, plan: "Free ($0)", traps };
      }
      const cuHours = alwaysOn ? 360 * 0.5 : 80 * 0.5;
      const total = cuHours * 0.106 + dbGb * 0.35;
      return {
        monthlyUsd: Number(total.toFixed(2)),
        plan: "Launch (PAYG)",
        traps,
      };
    },
  },

  turso: {
    id: "turso",
    name: "Turso (libSQL)",
    category: "database",
    pricingUrl: "https://turso.tech/pricing",
    freeLimit: "Starter $0 (500 DBs, 5 GB storage, 500M row reads)",
    basePaidUsd: 29,
    seatUnit: "Developer $4.99 / Scaler $29/mo",
    overageSummary: "Row read/write volume above generous free caps",
    traps: ["SQLite/libSQL semantics (not drop-in Postgres RLS)"],
    estimateMonthly({ dbGb = 1 }) {
      if (dbGb <= 5) return { monthlyUsd: 0, plan: "Starter ($0)", traps: [] };
      return { monthlyUsd: 29, plan: "Scaler ($29/mo)", traps: [] };
    },
  },

  clerk: {
    id: "clerk",
    name: "Clerk",
    category: "auth",
    pricingUrl: "https://clerk.com/pricing",
    freeLimit: "50,000 Monthly Retained Users (MRU) free on Hobby",
    basePaidUsd: 25,
    seatUnit: "Pro $25/mo + $0.02 per extra MRU above 50,000",
    overageSummary: "$0.02/MRU above 50,000 MRU ($2,000/mo per extra 100K users)",
    traps: ["CLERK_50K_MRU_CLIFF: Exceeding 50K MRU triggers $0.02/extra user/mo."],
    estimateMonthly({ mau = 5000, commercial = true }) {
      const traps = [];
      if (mau <= 50000 && !commercial) return { monthlyUsd: 0, plan: "Hobby ($0)", traps };
      const extraUsers = Math.max(0, mau - 50000);
      const overage = extraUsers * 0.02;
      if (extraUsers > 0) {
        traps.push(`CLERK_50K_MRU_CLIFF: ${extraUsers.toLocaleString()} extra MRU adds +$${overage.toFixed(2)}/mo.`);
      }
      return {
        monthlyUsd: Number((25 + overage).toFixed(2)),
        plan: "Pro ($25/mo + MRU)",
        traps,
      };
    },
  },

  "better-auth": {
    id: "better-auth",
    name: "BetterAuth / Auth.js",
    category: "auth",
    pricingUrl: "https://www.better-auth.com/",
    freeLimit: "MIT Open Source — Unlimited MAU on your own DB",
    basePaidUsd: 0,
    seatUnit: "$0/mo license",
    overageSummary: "$0 per-user tax; runs inside your existing Postgres/SQLite",
    traps: ["Requires maintaining auth routes inside your own codebase"],
    estimateMonthly() {
      return { monthlyUsd: 0, plan: "MIT Self-Hosted ($0)", traps: [] };
    },
  },

  "vast-ai": {
    id: "vast-ai",
    name: "Vast.ai",
    category: "gpu",
    pricingUrl: "https://vast.ai/pricing",
    freeLimit: "Pay-per-second P2P marketplace (no free tier)",
    basePaidUsd: 0,
    seatUnit: "H100 ~$1.50/hr verified ($0.90+ community), RTX 4090 ~$0.29/hr",
    overageSummary: "Disk storage & host egress fees vary by host",
    traps: ["Unverified community hosts vary in uptime and network speed"],
    rates: { RTX4090: 0.29, T4: 0.14, A100: 0.85, H100: 1.65 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      const cost = gpuHours * rate;
      const traps = gpuHours > 0 ? ["VAST_HOST_VARIANCE: Filter verified >99% uptime hosts for production."] : [];
      return { monthlyUsd: Number(cost.toFixed(2)), plan: `Verified ${gpuModel} ($${rate}/hr)`, traps };
    },
  },

  "runpod-community": {
    id: "runpod-community",
    name: "RunPod Community Cloud",
    category: "gpu",
    pricingUrl: "https://www.runpod.io/pricing",
    freeLimit: "Pay-per-second (no free GPU credits)",
    basePaidUsd: 0,
    seatUnit: "RTX 4090 ~$0.34/hr, A100 ~$1.19/hr, H100 ~$2.39/hr",
    overageSummary: "Network volume $0.07/GB/mo",
    traps: ["Community pods lack Tier-4 data center compliance SLA"],
    rates: { RTX4090: 0.34, T4: 0.22, A100: 1.19, H100: 2.39 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      return { monthlyUsd: Number((gpuHours * rate).toFixed(2)), plan: `${gpuModel} Community ($${rate}/hr)`, traps: [] };
    },
  },

  "runpod-secure": {
    id: "runpod-secure",
    name: "RunPod Secure Cloud",
    category: "gpu",
    pricingUrl: "https://www.runpod.io/pricing",
    freeLimit: "Pay-per-second SLA-backed Tier-3/4 data centers",
    basePaidUsd: 0,
    seatUnit: "RTX 4090 ~$0.89/hr, A100 ~$1.49/hr, H100 ~$3.49/hr",
    overageSummary: "Serverless Flex H100 ~$4.79-$5.89/hr active worker",
    traps: ["Serverless active workers cost ~35-65% more per hr than dedicated pods"],
    rates: { RTX4090: 0.89, T4: 0.45, A100: 1.49, H100: 3.49 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      return { monthlyUsd: Number((gpuHours * rate).toFixed(2)), plan: `${gpuModel} Secure ($${rate}/hr)`, traps: [] };
    },
  },

  modal: {
    id: "modal",
    name: "Modal",
    category: "gpu",
    pricingUrl: "https://modal.com/pricing",
    freeLimit: "$30/month free compute credits on Starter",
    basePaidUsd: 0,
    seatUnit: "T4 $0.90/hr, L4 $0.80/hr, A10G $1.10/hr, H100 $3.95-$4.29/hr",
    overageSummary: "Up to 3x multiplier for non-preemptible or pinned-region runs",
    traps: ["MODAL_NON_PREEMPTIBLE_3X: Non-preemptible or region-pinned jobs can multiply GPU cost up to 3x."],
    rates: { RTX4090: 1.1, T4: 0.9, A100: 2.5, H100: 3.95 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      const gross = gpuHours * rate;
      const net = Math.max(0, gross - 30);
      const traps = gross > 30 ? ["MODAL_3X_WARNING: Avoid non-preemptible flag unless strict SLA requires it."] : [];
      return { monthlyUsd: Number(net.toFixed(2)), plan: `${gpuModel} ($${rate}/hr, -$30 free credit)`, traps };
    },
  },

  replicate: {
    id: "replicate",
    name: "Replicate",
    category: "gpu",
    pricingUrl: "https://replicate.com/pricing",
    freeLimit: "Pay-per-second or per-output unit",
    basePaidUsd: 0,
    seatUnit: "T4 $0.81/hr, A100 80GB $5.04/hr, H100 $5.49/hr",
    overageSummary: "25-39% hardware markup over raw Serverless / Modal",
    traps: ["High per-second hardware markup at scale vs Modal or RunPod"],
    rates: { RTX4090: 1.4, T4: 0.81, A100: 5.04, H100: 5.49 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      return { monthlyUsd: Number((gpuHours * rate).toFixed(2)), plan: `${gpuModel} ($${rate}/hr)`, traps: [] };
    },
  },

  "together-ai": {
    id: "together-ai",
    name: "Together AI",
    category: "gpu",
    pricingUrl: "https://www.together.ai/pricing",
    freeLimit: "Serverless token API + 50% batch discount",
    basePaidUsd: 0,
    seatUnit: "Dedicated H100 ~$5.49/hr ($3.99/hr reserved)",
    overageSummary: "Per-token or dedicated GPU endpoint hourly",
    traps: ["Dedicated endpoints bill 24/7 unless torn down"],
    rates: { RTX4090: 1.5, T4: 0.8, A100: 2.99, H100: 5.49 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      return { monthlyUsd: Number((gpuHours * rate).toFixed(2)), plan: `Dedicated ${gpuModel} ($${rate}/hr)`, traps: [] };
    },
  },

  "fireworks-ai": {
    id: "fireworks-ai",
    name: "Fireworks AI",
    category: "gpu",
    pricingUrl: "https://fireworks.ai/pricing",
    freeLimit: "Serverless tokens from $0.05/1M input + prompt caching",
    basePaidUsd: 0,
    seatUnit: "On-demand H100 ~$8.00/hr; serverless per-1M tokens",
    overageSummary: "Priority/Ultra-fast tiers and dedicated GPUs carry higher $/hr",
    traps: ["Dedicated on-demand GPU hourly (~$8/hr H100) exceeds raw GPU clouds if under-utilized"],
    rates: { RTX4090: 2.0, T4: 1.0, A100: 4.0, H100: 8.0 },
    estimateMonthly({ gpuHours = 0, gpuModel = "H100" }) {
      const rate = this.rates[gpuModel] || this.rates.H100;
      return { monthlyUsd: Number((gpuHours * rate).toFixed(2)), plan: `On-Demand ${gpuModel} ($${rate}/hr)`, traps: [] };
    },
  },
};

export const AFFILIATE_PROGRAMS = [
  {
    id: "reclaim-ai",
    name: "Reclaim.ai",
    category: "AI Productivity",
    network: "PartnerStack",
    commissionModel: "40% recurring (12-mo cap) + work email signup bonus",
    commissionRatePct: 40,
    durationMonths: 12,
    cookieDays: 90,
    payoutMinUsd: 25,
    payoutMethods: ["PayPal", "Stripe"],
    avgPlanUsd: 18,
    minefieldSeverity: "MEDIUM",
    minefields: ["12-month commission cap after conversion", "Must target work-email signups for bonus"],
    officialProgramUrl: "https://reclaim.ai/affiliates",
    envKey: "AFF_LINK_RECLAIM",
  },
  {
    id: "manychat",
    name: "ManyChat",
    category: "AI Chat & DM Automation",
    network: "PartnerStack",
    commissionModel: "50% recurring",
    commissionRatePct: 50,
    durationMonths: 12,
    cookieDays: 120,
    payoutMinUsd: 25,
    payoutMethods: ["PayPal", "Stripe"],
    avgPlanUsd: 45,
    minefieldSeverity: "LOW",
    minefields: ["Requires active creator/agency traffic verification on PartnerStack"],
    officialProgramUrl: "https://manychat.com/affiliate-program",
    envKey: "AFF_LINK_MANYCHAT",
  },
  {
    id: "getresponse",
    name: "GetResponse AI",
    category: "Email & Marketing Automation",
    network: "Direct / CJ",
    commissionModel: "40%-60% lifetime recurring (or $100-$150 bounty)",
    commissionRatePct: 45,
    durationMonths: null,
    cookieDays: 90,
    payoutMinUsd: 50,
    payoutMethods: ["PayPal", "Wire", "ACH"],
    avgPlanUsd: 59,
    minefieldSeverity: "LOW",
    minefields: ["60% tier requires high monthly volume; base tier starts at 33-40%"],
    officialProgramUrl: "https://www.getresponse.com/affiliate-programs",
    envKey: "AFF_LINK_GETRESPONSE",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM & Breeze AI",
    network: "Impact",
    commissionModel: "30% recurring (12-mo cap)",
    commissionRatePct: 30,
    durationMonths: 12,
    cookieDays: 180,
    payoutMinUsd: 50,
    payoutMethods: ["PayPal", "Bank Transfer"],
    avgPlanUsd: 120,
    minefieldSeverity: "MEDIUM",
    minefields: ["12-month cap despite high B2B retention", "Strict brand bidding ban on paid search"],
    officialProgramUrl: "https://www.hubspot.com/partners/affiliates",
    envKey: "AFF_LINK_HUBSPOT",
  },
  {
    id: "systeme-io",
    name: "Systeme.io",
    category: "Funnels & Digital Storefront",
    network: "Direct",
    commissionModel: "60% lifetime recurring",
    commissionRatePct: 60,
    durationMonths: null,
    cookieDays: 180,
    payoutMinUsd: 30,
    payoutMethods: ["PayPal", "Wise"],
    avgPlanUsd: 47,
    minefieldSeverity: "LOW",
    minefields: ["Lifetime attribution uses last-click email/lead match; lower enterprise ASP"],
    officialProgramUrl: "https://systeme.io/affiliate-program",
    envKey: "AFF_LINK_SYSTEME",
  },
  {
    id: "firstpromoter-saas",
    name: "FirstPromoter-Powered Indie SaaS",
    category: "Stripe-Native SaaS Stack",
    network: "FirstPromoter",
    commissionModel: "25%-40% lifetime recurring (webhook-tracked)",
    commissionRatePct: 30,
    durationMonths: null,
    cookieDays: 90,
    payoutMinUsd: 50,
    payoutMethods: ["PayPal", "Wise", "Crypto/Manual"],
    avgPlanUsd: 49,
    minefieldSeverity: "LOW",
    minefields: ["Each vendor sets own payout threshold & 30-day refund hold"],
    officialProgramUrl: "https://firstpromoter.com/",
    envKey: "AFF_LINK_FIRSTPROMOTER",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "AI Voice & Audio",
    network: "PartnerStack",
    commissionModel: "22% recurring (12-mo cap)",
    commissionRatePct: 22,
    durationMonths: 12,
    cookieDays: 90,
    payoutMinUsd: 25,
    payoutMethods: ["PayPal", "Stripe"],
    avgPlanUsd: 22,
    minefieldSeverity: "MEDIUM",
    minefields: ["12-month cap + many hobby users stay on $5 Starter plan"],
    officialProgramUrl: "https://elevenlabs.io/affiliates",
    envKey: "AFF_LINK_ELEVENLABS",
  },
  {
    id: "digitalocean",
    name: "DigitalOcean",
    category: "Cloud & GPU Droplets",
    network: "Impact / CJ",
    commissionModel: "$200 user credit + 10% spend for 12 months",
    commissionRatePct: 10,
    durationMonths: 12,
    cookieDays: 60,
    payoutMinUsd: 50,
    payoutMethods: ["PayPal", "Bank"],
    avgPlanUsd: 48,
    minefieldSeverity: "HIGH",
    minefields: ["First $200 spent by referred user is free credit -> $0 affiliate commission until month 4+"],
    officialProgramUrl: "https://www.digitalocean.com/affiliates",
    envKey: "AFF_LINK_DIGITALOCEAN",
  },
  {
    id: "runpod-ref",
    name: "RunPod Referral",
    category: "GPU Cloud",
    network: "Direct",
    commissionModel: "Credits / Rev-share on GPU spend",
    commissionRatePct: 5,
    durationMonths: 12,
    cookieDays: 30,
    payoutMinUsd: 50,
    payoutMethods: ["Platform Credit / Payout"],
    avgPlanUsd: 180,
    minefieldSeverity: "HIGH",
    minefields: ["Credit-heavy rewards are illiquid vs cash PayPal/USDC payouts; short 30-day cookie"],
    officialProgramUrl: "https://www.runpod.io/",
    envKey: "AFF_LINK_RUNPOD",
  },
  {
    id: "cloudways",
    name: "Cloudways",
    category: "Managed Cloud Hosting",
    network: "Direct / Impact",
    commissionModel: "Slab CPA ($50-$125/sale) or $30 + 7% lifetime",
    commissionRatePct: 7,
    durationMonths: null,
    cookieDays: 90,
    payoutMinUsd: 250,
    payoutMethods: ["PayPal", "Wire"],
    avgPlanUsd: 54,
    minefieldSeverity: "MEDIUM",
    minefields: ["High $250 minimum payout threshold for new affiliates"],
    officialProgramUrl: "https://www.cloudways.com/en/affiliate.php",
    envKey: "AFF_LINK_CLOUDWAYS",
  },
  {
    id: "paddle-lemonsqueezy",
    name: "Merchant of Record Stack (Paddle / LemonSqueezy)",
    category: "SaaS Checkout & Tax",
    network: "PartnerStack / Direct",
    commissionModel: "No cash recurring on processing fees (or low referral)",
    commissionRatePct: 0,
    durationMonths: 0,
    cookieDays: 30,
    payoutMinUsd: 50,
    payoutMethods: ["Stripe / Bank"],
    avgPlanUsd: 0,
    minefieldSeverity: "HIGH",
    minefields: ["Payment processors rarely share recurring fee cuts; sell boilerplates/checkout kits directly for 100% margin"],
    officialProgramUrl: "https://www.paddle.com/",
    envKey: "AFF_LINK_PADDLE",
  },
  {
    id: "sovereign-kit",
    name: "SaaSStack Direct Checkout (0% Platform Fee)",
    category: "Self-Hosted Kit & Sponsor",
    network: "5-Chain USDC/USDT + PayPal Direct",
    commissionModel: "100% direct net margin ($29 kit / $99 sponsor)",
    commissionRatePct: 100,
    durationMonths: null,
    cookieDays: 365,
    payoutMinUsd: 0,
    payoutMethods: ["Base/Arb/Poly/ETH/OP USDC/USDT", "PayPal", "WeChat/Alipay"],
    avgPlanUsd: 29,
    minefieldSeverity: "LOW",
    minefields: ["Zero platform clawback or 12-mo cap — instant settlement to 0x240C...9F8C"],
    officialProgramUrl: "https://saasstack.psyverse.fun/",
    envKey: "AFF_LINK_SOVEREIGN",
  },
];

export function resolveOutboundUrl(vendorId) {
  let overrides = {};
  if (process.env.AFFILIATE_LINKS_JSON) {
    try {
      overrides = JSON.parse(process.env.AFFILIATE_LINKS_JSON);
    } catch {
      overrides = {};
    }
  }
  if (overrides[vendorId]) return { url: overrides[vendorId], source: "affiliate_json" };
  const aff = AFFILIATE_PROGRAMS.find((a) => a.id === vendorId);
  if (aff) {
    if (process.env[aff.envKey]) return { url: process.env[aff.envKey], source: "affiliate_env" };
    return { url: aff.officialProgramUrl, source: "official_program" };
  }
  const vendor = VENDORS[vendorId] || SUPPORT_VENDORS[vendorId];
  if (vendor) return { url: vendor.pricingUrl, source: "official_pricing" };
  return null;
}

export const SUPPORT_VENDORS = {
  zendesk: {
    id: "zendesk",
    name: "Zendesk Suite",
    category: "support",
    pricingUrl: "https://www.zendesk.com/pricing/",
    freeLimit: "14-day trial only ($0 permanent free tier discontinued)",
    basePaidUsd: 55,
    seatUnit: "$55-$115/agent/mo + $50/agent/mo Copilot add-on",
    overageSummary: "$1.50-$2.00 per automated AI resolution above small included quota",
    traps: [
      "Per-agent seat pricing ($55-$115/agent/mo) multiplies rapidly as support/ops team grows",
      "Advanced AI / Copilot requires an extra $50/agent/mo add-on on top of Suite seats",
      "Per-resolution AI billing ($1.50-$2/resolution) creates unpredictable support spikes",
    ],
    estimateMonthly({ seats = 2, mau = 25000 }) {
      const agents = Math.max(2, seats * 2);
      const ticketsEst = Math.round(mau * 0.02);
      const seatCost = agents * 89;
      const aiAddon = agents * 50;
      const resOverages = Math.max(0, ticketsEst - 100) * 0.15;
      return {
        monthlyUsd: Number((seatCost + aiAddon + resOverages).toFixed(2)),
        plan: `Suite Growth + Copilot (${agents} agents)`,
        traps: this.traps,
      };
    },
  },
  intercom: {
    id: "intercom",
    name: "Intercom + Fin AI",
    category: "support",
    pricingUrl: "https://www.intercom.com/pricing",
    freeLimit: "14-day trial only",
    basePaidUsd: 29,
    seatUnit: "$29-$132/seat/mo + $0.99 per Fin AI resolution",
    overageSummary: "$0.99 per Fin AI resolution + proactive messaging & WhatsApp surcharges",
    traps: [
      "Fin AI charges $0.99 per resolved conversation on top of monthly seat fees",
      "Advanced workflows & multiple team inboxes jump to $85-$132/seat/mo",
      "High-volume launch spikes turn customer questions into an uncapped variable bill",
    ],
    estimateMonthly({ seats = 2, mau = 25000 }) {
      const agents = Math.max(2, seats * 2);
      const finResolutions = Math.round(mau * 0.012);
      const seatCost = agents * 85;
      const finCost = finResolutions * 0.99;
      return {
        monthlyUsd: Number((seatCost + finCost).toFixed(2)),
        plan: `Advanced (${agents} seats + ~${finResolutions} Fin resolutions)`,
        traps: this.traps,
      };
    },
  },
  cedesk: {
    id: "cedesk",
    name: "CeDesk (MIT Self-Hosted)",
    category: "support",
    pricingUrl: "https://github.com/Cevanos/CeDesk",
    freeLimit: "MIT open-source license ($0/seat forever)",
    basePaidUsd: 0,
    seatUnit: "$0/seat license (runs on $5-$15/mo VPS or Railway + BYO LLM)",
    overageSummary: "$0 per-resolution markup; pay only raw VPS + LLM tokens (~$0.002/ticket)",
    traps: [
      "Self-hosted deployment requires managing your own Docker/Postgres backups and SMTP/webhook keys",
    ],
    estimateMonthly({ mau = 25000 }) {
      const infra = mau >= 100000 ? 20 : 8;
      const llmTokens = Number(((mau * 0.012) * 0.003).toFixed(2));
      return {
        monthlyUsd: Number((infra + llmTokens).toFixed(2)),
        plan: `MIT Self-Hosted ($${infra} VPS + BYO LLM)`,
        traps: this.traps,
      };
    },
  },
};
