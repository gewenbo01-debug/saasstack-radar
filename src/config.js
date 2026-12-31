export const PORT = Number(process.env.PORT || 3000);
export const CANONICAL_URL = "https://saasstack.psyverse.fun";
export const SERVICE_ID = "io.github.gewenbo01-debug/saasstack-radar";
export const SERVICE_NAME = "SaaSStack Radar";
export const SERVICE_VERSION = "1.0.0";
export const REPO_URL = "https://github.com/gewenbo01-debug/saasstack-radar";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const ENS_NAME = "gewenbo.eth";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payai.network";

export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_KIT_URL = "https://paypal.me/gewenbo888/29";
export const PAYPAL_SPONSOR_URL = "https://paypal.me/gewenbo888/99";
export const HUB_URL = "https://sovereign-ai.psyverse.fun";

export const LICENSE_SIGNING_SECRET =
  process.env.LICENSE_SIGNING_SECRET || "saasstack-radar-v1-hmac-signing-key-gewenbo";

export const PRICING = {
  stackAuditUsd: 0.01,
  stackAuditAtomic: "10000", // $0.01 USDC (6 decimals)
  kitUsd: 29,
  sponsorUsd: 99,
};

export const EVM_PAYMENT_CHAINS = {
  base: {
    id: "base",
    chainId: 8453,
    name: "Base Mainnet",
    rpc: process.env.BASE_RPC_URL || "https://mainnet.base.org",
    tokens: {
      USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    },
    decimals: 6,
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    id: "arbitrum",
    chainId: 42161,
    name: "Arbitrum One",
    rpc: process.env.ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
    tokens: {
      USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      USDT: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9",
    },
    decimals: 6,
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    id: "polygon",
    chainId: 137,
    name: "Polygon PoS",
    rpc: process.env.POLYGON_RPC_URL || "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
      USDT: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F",
    },
    decimals: 6,
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    id: "ethereum",
    chainId: 1,
    name: "Ethereum Mainnet",
    rpc: process.env.ETH_RPC_URL || "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    },
    decimals: 6,
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    id: "optimism",
    chainId: 10,
    name: "Optimism",
    rpc: process.env.OPTIMISM_RPC_URL || "https://mainnet.optimism.io",
    tokens: {
      USDC: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85",
      USDT: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58",
    },
    decimals: 6,
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const COMPARE_SLUGS = [
  {
    slug: "vercel-vs-railway",
    vendorA: "vercel",
    vendorB: "railway",
    category: "hosting",
    title: "Vercel vs Railway Pricing 2026: Overage Traps & Real TCO",
    description: "Exact 2026 TCO comparison between Vercel Pro ($20/seat + $0.15/GB Fast Data Transfer) and Railway ($5-$20 usage pool) across 1K to 100K MAU.",
    verdict: "Use Vercel for static/edge frontends under 100GB egress, but move stateful APIs and workers to Railway or Hetzner before commercial seat and bandwidth fees compound.",
    faqs: [
      {
        q: "Can I run a commercial SaaS on Vercel's $0 Hobby plan?",
        a: "No. Vercel Hobby is strictly for personal, non-commercial projects. Commercial apps require Pro ($20 per developer seat/month).",
      },
      {
        q: "How much does Vercel bandwidth overage cost vs Railway?",
        a: "Vercel Pro charges $0.15/GB beyond included Fast Data Transfer credits, while Railway includes usage credits ($5 Hobby / $20 Pro) and lower raw egress/compute billing.",
      },
      {
        q: "Which is cheaper for always-on cron jobs and background workers?",
        a: "Railway runs persistent containers billed per second of CPU/RAM without cold starts or serverless execution timeouts.",
      },
    ],
  },
  {
    slug: "vercel-vs-fly-io",
    vendorA: "vercel",
    vendorB: "fly-io",
    category: "hosting",
    title: "Vercel vs Fly.io Pricing 2026: Global Edge vs MicroVMs",
    description: "Compare Vercel Pro seat pricing and $0.15/GB egress against Fly.io per-second Firecracker MicroVMs.",
    verdict: "Choose Vercel for zero-config Next.js DX; choose Fly.io when you need multi-region WebSockets, persistent volumes, or predictable per-second container bills.",
    faqs: [
      {
        q: "Does Fly.io still have a permanent free tier?",
        a: "Fly.io provides $5/month of free usage once a card is added (up to 3 small shared-cpu-1x 256MB machines), after which Pay-As-You-Go per-second billing applies.",
      },
      {
        q: "Where do Vercel costs spike unexpectedly?",
        a: "Seat multiplication ($20/seat/mo) and uncached media/SSR bandwidth overages at $0.15/GB.",
      },
      {
        q: "Can Fly.io run SQLite/Litestream in production?",
        a: "Yes—Fly Volumes let you attach local NVMe storage directly to Firecracker VMs for zero-latency SQLite or Turso replicas.",
      },
    ],
  },
  {
    slug: "railway-vs-render",
    vendorA: "railway",
    vendorB: "render",
    category: "hosting",
    title: "Railway vs Render Pricing 2026: Sleep Traps & DB Expiry",
    description: "Side-by-side 2026 cost breakdown of Railway ($5 Hobby) vs Render ($7+ Starter + $25 Pro workspace) including 15-min cold starts and 30-day free DB expiry.",
    verdict: "Railway wins for bursty indie workloads via pay-per-second usage credits; Render's free PostgreSQL expires after 30 days and free services sleep after 15 minutes.",
    faqs: [
      {
        q: "What happens to Render's free PostgreSQL database?",
        a: "Render free Postgres instances expire automatically after 30 days unless upgraded to a paid plan (starting around $6/mo).",
      },
      {
        q: "Does Railway sleep services after 15 minutes?",
        a: "No—Railway keeps services running until your monthly usage credit ($1 free / $5 Hobby / $20 Pro) is exhausted.",
      },
      {
        q: "How does Render Pro workspace billing work?",
        a: "Render Pro charges $25/mo per workspace plus per-service compute ($7+ always-on) and $0.15/GB bandwidth overages.",
      },
    ],
  },
  {
    slug: "vercel-vs-cloudflare-pages",
    vendorA: "vercel",
    vendorB: "cloudflare-pages",
    category: "hosting",
    title: "Vercel vs Cloudflare Pages/Workers 2026: Zero Egress TCO",
    description: "Why high-egress pSEO directories and static SaaS frontends save 85%+ moving from Vercel $0.15/GB egress to Cloudflare's unlimited static bandwidth.",
    verdict: "Cloudflare Pages/Workers crushes Vercel on bandwidth economics ($0 static egress) for programmatic SEO directories and image-heavy sites.",
    faqs: [
      {
        q: "Does Cloudflare Pages charge per GB for static egress?",
        a: "No—Cloudflare Pages offers unlimited static requests and bandwidth on Free ($0) and Workers Paid ($5/mo).",
      },
      {
        q: "When is Vercel still worth $20/seat/mo?",
        a: "When your team relies heavily on Next.js ISR, preview comment workflows, and zero-ops Node serverless functions.",
      },
      {
        q: "How much can a 1TB/mo pSEO site save on Cloudflare?",
        a: "On Vercel Pro, 1TB of Fast Data Transfer overages can add ~$135/mo, whereas Cloudflare Workers Paid stays flat at ~$5/mo.",
      },
    ],
  },
  {
    slug: "supabase-vs-neon",
    vendorA: "supabase",
    vendorB: "neon",
    category: "database",
    title: "Supabase vs Neon Pricing 2026: Pause Rules & CU-Hour Math",
    description: "Compare Supabase ($0 50K MAU / 7-day pause, $25 Pro) against Neon Serverless Postgres ($0 100 CU-hrs / 5-min sleep, $0.106/CU-hr).",
    verdict: "Pick Supabase when you want Auth + Storage + Postgres bundled under 50K MAU; pick Neon when you want branching, scale-to-zero, and pure Postgres pay-as-you-go.",
    faqs: [
      {
        q: "Why do Supabase free projects pause?",
        a: "Supabase pauses free-tier databases after 7 days of inactivity and limits free accounts to 2 active projects.",
      },
      {
        q: "How does Neon compute billing work on Launch?",
        a: "Neon bills ~$0.106 per active CU-hour and $0.35/GB-month of storage, scaling down to zero after 5 minutes of inactivity.",
      },
      {
        q: "Which database has a lower cold-start risk?",
        a: "Supabase Pro ($25/mo) keeps your Postgres instance always warm; Neon free sleeps in 5 minutes unless configured with scale-to-zero disabled on paid plans.",
      },
    ],
  },
  {
    slug: "supabase-vs-turso",
    vendorA: "supabase",
    vendorB: "turso",
    category: "database",
    title: "Supabase vs Turso (libSQL) 2026: Read-Heavy Directory TCO",
    description: "Compare Supabase Postgres ($25 Pro) vs Turso edge-replicated libSQL ($0 Starter / $29 Scaler) for multi-region programmatic SEO and read-heavy SaaS.",
    verdict: "For read-heavy directories and multi-tenant edge apps, Turso's embedded replicas eliminate round-trip latency; for Auth + RLS + Storage, Supabase remains all-in-one.",
    faqs: [
      {
        q: "When does Turso beat Postgres?",
        a: "When you have thousands of read queries per second on pSEO catalogs or per-tenant databases close to edge users.",
      },
      {
        q: "Does Turso include authentication like Supabase?",
        a: "No—Turso is pure libSQL/SQLite storage; pair it with BetterAuth or Auth.js to avoid Clerk's MAU tax.",
      },
      {
        q: "What is Supabase's free MAU limit?",
        a: "Supabase Free includes 50,000 Monthly Active Users, 500 MB DB storage, and 5 GB egress across 2 active projects.",
      },
    ],
  },
  {
    slug: "clerk-vs-better-auth",
    vendorA: "clerk",
    vendorB: "better-auth",
    category: "auth",
    title: "Clerk vs BetterAuth Pricing 2026: The $0.02/MRU Scale Cliff",
    description: "Calculate the exact cost of Clerk ($25 Pro + $0.02/MRU above 50K) vs self-hosted BetterAuth/Auth.js ($0 license) as your user base scales.",
    verdict: "Clerk ships fastest before 10K users, but at 150K MRU Clerk costs ~$2,025/mo while self-hosted BetterAuth on your own Postgres costs $0 in auth tax.",
    faqs: [
      {
        q: "What is Clerk's free tier limit in 2026?",
        a: "Clerk Hobby supports up to 50,000 Monthly Retained Users (MRU) free, while Pro ($25/mo) unlocks passkeys, MFA, and removes Clerk branding.",
      },
      {
        q: "How expensive is Clerk above 50,000 MRU?",
        a: "Above 50K MRU, Clerk charges ~$0.02 per extra Monthly Retained User—meaning 100K extra users adds $2,000/mo.",
      },
      {
        q: "Is BetterAuth production-ready for multi-tenant SaaS?",
        a: "Yes—BetterAuth runs directly inside your Node/Next.js app against Supabase, Neon, or Turso with zero per-user fees.",
      },
    ],
  },
  {
    slug: "runpod-vs-vast-ai",
    vendorA: "runpod-secure",
    vendorB: "vast-ai",
    category: "gpu",
    title: "RunPod vs Vast.ai GPU Pricing 2026: H100 & RTX 4090 TCO",
    description: "Compare RunPod Secure Cloud ($2.89-$4.39/hr H100, $0.89/hr 4090) vs Vast.ai decentralized marketplace ($0.90-$2.27/hr H100) for AI workloads.",
    verdict: "Use Vast.ai for fault-tolerant batch training/rendering to cut GPU bills 40-65%; use RunPod Secure Cloud or Serverless when SLA and fast cold-starts matter.",
    faqs: [
      {
        q: "Why is Vast.ai up to 60% cheaper than RunPod Secure Cloud?",
        a: "Vast.ai is a P2P GPU marketplace with community hosts, whereas RunPod Secure Cloud provides audited Tier-3/4 data centers.",
      },
      {
        q: "What is the biggest trap on Vast.ai?",
        a: "Unverified hosts can have slow network egress or unexpected interruptions; always filter for verified hosts and >99% reliability for production.",
      },
      {
        q: "Does RunPod charge per second?",
        a: "Yes—RunPod bills compute per second on both Pods and Serverless endpoints.",
      },
    ],
  },
  {
    slug: "runpod-vs-modal",
    vendorA: "runpod-secure",
    vendorB: "modal",
    category: "gpu",
    title: "RunPod Serverless vs Modal Pricing 2026: Scale-to-Zero Math",
    description: "Compare Modal ($30/mo free credit, ~$3.95-$4.29/hr H100, up to 3x non-preemptible multiplier) vs RunPod Serverless/On-Demand.",
    verdict: "Modal gives unbeatable Python DX and $30/mo free credits for bursty inference; watch out for the 3x multiplier if you disable preemption or pin regions.",
    faqs: [
      {
        q: "How much free GPU credit does Modal include?",
        a: "Modal's Starter tier includes $30/month in free compute credits with true per-second scale-to-zero billing.",
      },
      {
        q: "When does Modal get expensive?",
        a: "Requesting non-preemptible instances or strict region pinning can apply up to a 3x rate multiplier on Modal.",
      },
      {
        q: "Which is cheaper for steady 24/7 GPU usage?",
        a: "Always-on dedicated RunPod On-Demand Pods or Vast.ai beats serverless per-second rates once utilization exceeds ~45%.",
      },
    ],
  },
  {
    slug: "modal-vs-replicate",
    vendorA: "modal",
    vendorB: "replicate",
    category: "gpu",
    title: "Modal vs Replicate Pricing 2026: Custom Python vs Model API",
    description: "Compare Modal ($0.80/hr L4, $3.95/hr H100) vs Replicate ($0.81/hr T4, $5.04/hr A100, $5.49/hr H100) for open-weights model hosting.",
    verdict: "Use Replicate for one-line public model calls; move custom pipelines to Modal to save 22-30% per GPU-hour plus $30/mo free credits.",
    faqs: [
      {
        q: "How much does Replicate charge for A100 and H100 GPUs?",
        a: "Replicate bills per second at ~$5.04/hr for A100 80GB and ~$5.49/hr for H100 hardware.",
      },
      {
        q: "Why do teams migrate off Replicate at scale?",
        a: "Moving custom Cog containers to Modal or RunPod Serverless saves ~25% on hardware markup and reduces cold-start overhead.",
      },
      {
        q: "Does Modal require Dockerfiles?",
        a: "No—Modal defines container dependencies right inside Python decorators.",
      },
    ],
  },
  {
    slug: "together-ai-vs-fireworks",
    vendorA: "together-ai",
    vendorB: "fireworks-ai",
    category: "gpu",
    title: "Together AI vs Fireworks AI Pricing 2026: Token & Batch Costs",
    description: "Compare serverless token pricing, prompt caching discounts, 50% batch inference, and dedicated H100 endpoints ($5.49/hr vs $8.00/hr).",
    verdict: "Fireworks AI leads on ultra-low serverless token latency ($0.05/1M+ input), while Together AI offers cheaper on-demand dedicated H100 clusters ($5.49/hr).",
    faqs: [
      {
        q: "How much does a dedicated H100 cost on Together AI vs Fireworks?",
        a: "Together AI prices dedicated H100 endpoints around $5.49/hr ($3.99/hr reserved), while Fireworks on-demand H100 sits around $8.00/hr.",
      },
      {
        q: "Do both offer 50% batch inference discounts?",
        a: "Yes—both Together AI and Fireworks support asynchronous batch APIs that cut token spend significantly for offline pipelines.",
      },
      {
        q: "When should I rent raw GPUs instead of token APIs?",
        a: "Once steady throughput exceeds ~30-40% of a dedicated GPU's capacity, raw H100/4090 hosting beats per-token pricing.",
      },
    ],
  },
  {
    slug: "partnerstack-vs-firstpromoter",
    vendorA: "partnerstack",
    vendorB: "firstpromoter",
    category: "affiliate",
    title: "PartnerStack vs FirstPromoter 2026: Affiliate ROI & 12-Mo Caps",
    description: "Audit B2B SaaS affiliate networks: PartnerStack's marketplace + consolidated payouts vs FirstPromoter's Stripe-native lifetime rev-share.",
    verdict: "PartnerStack gives faster B2B discovery (Reclaim 40%), but watch for 12-month commission caps; FirstPromoter programs more often pay true lifetime recurring.",
    faqs: [
      {
        q: "What is the #1 hidden trap in B2B SaaS affiliate programs?",
        a: "The 12-month recurring cap: programs advertise '30-40% recurring', but quietly stop paying after month 12 even if the customer stays for 4 years.",
      },
      {
        q: "Why do Stripe-native SaaS tools prefer FirstPromoter?",
        a: "FirstPromoter hooks directly into Stripe/Paddle webhooks so upgrades, downgrades, and refunds sync automatically without clawback disputes.",
      },
      {
        q: "What cookie window should affiliates demand for dev tools?",
        a: "At least 60-90 days, because developers test free tiers and sandboxes for weeks before putting a corporate card on file.",
      },
    ],
  },
  {
    slug: "zendesk-vs-cedesk-self-hosted",
    vendorA: "zendesk",
    vendorB: "cedesk",
    category: "support",
    title: "Zendesk vs CeDesk (MIT Self-Hosted) 2026: Seat & Copilot Math",
    description: "Exact 2026 TCO comparison between Zendesk Suite ($55-$115/agent/mo + $50 AI Copilot add-on) and MIT self-hosted CeDesk ($0/seat + $8 VPS).",
    verdict: "Replace Zendesk's $139/agent/mo Suite + Copilot bill with MIT-licensed self-hosted CeDesk to save 90%+ as your support team and AI ticket volume scale.",
    faqs: [
      {
        q: "How much does Zendesk cost for a 4-agent team with AI Copilot?",
        a: "At $89/agent/mo Suite Growth plus $50/agent/mo Copilot add-on and resolution overages, a 4-agent desk easily exceeds $550-$650/month.",
      },
      {
        q: "Does self-hosted CeDesk charge per seat or per AI resolution?",
        a: "No—CeDesk is MIT-licensed and self-hosted, so adding unlimited agents costs $0 in license fees and AI triage runs at raw BYO LLM token rates.",
      },
      {
        q: "When does keeping Zendesk still make sense?",
        a: "Choose Zendesk Suite if enterprise procurement requires SOC2 vendor indemnification, built-in CTI call-center routing, and zero DevOps ownership.",
      },
      {
        q: "How fast can an engineering team deploy self-hosted CeDesk?",
        a: "Because CeDesk ships as an MIT-licensed container with Postgres, most teams spin up staging on a $5-$8/mo VPS or Railway instance in under 20 minutes.",
      },
      {
        q: "What hidden costs exist when migrating off Zendesk to self-hosted helpdesks?",
        a: "Budget 2-4 hours for ticket CSV export, inbound MX/DKIM email forwarding, and webhook signature checks—after that, recurring seat fees drop to $0.",
      },
    ],
  },
  {
    slug: "intercom-vs-cedesk-self-hosted",
    vendorA: "intercom",
    vendorB: "cedesk",
    category: "support",
    title: "Intercom + Fin AI vs CeDesk (Self-Hosted) 2026: $0.99/Resolution Trap",
    description: "Calculate Intercom seat fees ($85/seat/mo) plus $0.99 per Fin AI resolution against self-hosted MIT CeDesk running on a $8/mo container.",
    verdict: "Intercom's $0.99/resolution Fin tax turns product launch traffic spikes into $500-$1,500/mo bills; self-hosted CeDesk keeps support triage under $20/mo.",
    faqs: [
      {
        q: "Why do Intercom bills spike during a Product Hunt or Hacker News launch?",
        a: "Fin AI bills $0.99 per resolved conversation on top of seat fees, so 500 launch-week AI resolutions immediately add $495 to that month's invoice.",
      },
      {
        q: "How much cheaper is BYO LLM triage in CeDesk vs Fin AI?",
        a: "A typical multi-turn support ticket costs roughly $0.002-$0.005 in direct LLM API tokens—over 99% cheaper than $0.99 per resolution.",
      },
      {
        q: "When should you still choose Intercom over self-hosted CeDesk?",
        a: "Choose Intercom if enterprise growth teams need turnkey in-app product tours, mobile SDK push campaigns, and zero-ops managed hosting.",
      },
      {
        q: "What should teams verify before migrating from Intercom to self-hosted helpdesk?",
        a: "Ensure automated Postgres backups, inbound email DKIM/DMARC routing, and webhook signature verification are tested before cutover.",
      },
      {
        q: "Can AI agents resolve tickets directly via CeDesk using BYO LLM keys?",
        a: "Yes—routing routine FAQ tickets through Gemini Flash or DeepSeek with prompt caching keeps cost near $0.002 per resolution with full data ownership.",
      },
    ],
  },
];
