/**
 * SSR HTML Pages & Dynamic SVG Badge for SaaSStack Radar.
 */

import {
  CANONICAL_URL,
  COMPARE_SLUGS,
  ENS_NAME,
  HUB_URL,
  PAYMENT_PORTAL,
  PAYPAL_KIT_URL,
  PAYPAL_SPONSOR_URL,
  PAY_TO_ADDRESS,
  PRICING,
  REPO_URL,
  SERVICE_NAME,
} from "./config.js";

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function layout({ title, description, path = "/", jsonLd = [], bodyHtml, baseUrl = CANONICAL_URL }) {
  const canonical = `${CANONICAL_URL}${path}`;
  const ogImg = `${CANONICAL_URL}/og.png`;
  const jsonLdScripts = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="keywords" content="SaaS pricing calculator, Vercel overage, Clerk MRU pricing, RunPod vs Vast.ai, Modal vs Replicate, B2B SaaS affiliate programs, programmatic SEO directory kit, x402 MCP" />
  <meta name="author" content="Gewenbo" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#0d1117" />
  <link rel="icon" type="image/svg+xml" href="/icon.svg" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonical)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${esc(ogImg)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImg)}" />
  ${jsonLdScripts}
  <script src="https://dashboard.psyverse.fun/tracker.js" defer></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" />
  <style>
    :root {
      --bg: #0b0f16;
      --card: #121824;
      --card2: #161f2e;
      --border: #263248;
      --text: #e6edf3;
      --muted: #93a4bd;
      --gold: #eab308;
      --green: #22c55e;
      --red: #ef4444;
      --blue: #38bdf8;
      --mono: "JetBrains Mono", monospace;
      --sans: "Space Grotesk", system-ui, sans-serif;
      --serif: "Fraunces", Georgia, serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding-top: 52px;
      background: radial-gradient(circle at 20% 0%, #172033 0%, var(--bg) 55%);
      color: var(--text);
      font-family: var(--sans);
      line-height: 1.55;
    }
    a { color: var(--blue); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 28px 20px 64px; }
    .nav {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
      gap: 12px; padding-bottom: 18px; border-bottom: 1px solid var(--border); margin-bottom: 24px;
    }
    .brand { font-family: var(--serif); font-size: 22px; font-weight: 700; color: var(--gold); }
    .nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 14px; font-family: var(--mono); }
    .hero {
      background: linear-gradient(145deg, rgba(234,179,8,0.08), rgba(56,189,248,0.04));
      border: 1px solid var(--border); border-radius: 16px; padding: 28px; margin-bottom: 24px;
    }
    h1 { font-family: var(--serif); font-size: clamp(28px, 4vw, 42px); line-height: 1.15; margin: 0 0 14px; }
    h2 { font-family: var(--serif); font-size: 24px; margin: 28px 0 12px; color: #f8fafc; }
    h3 { font-size: 17px; margin: 0 0 8px; }
    .lead { font-size: 17px; color: #dbe5f1; max-width: 920px; margin: 0 0 16px; }
    .badges { display: flex; flex-wrap: wrap; gap: 10px; font-family: var(--mono); font-size: 12px; }
    .pill {
      background: var(--card2); border: 1px solid var(--border); border-radius: 999px;
      padding: 5px 12px; color: var(--text);
    }
    .pill.gold { border-color: rgba(234,179,8,0.5); color: var(--gold); }
    .pill.green { border-color: rgba(34,197,94,0.5); color: var(--green); }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 18px; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
    .card {
      background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px;
    }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
    label { display: block; font-size: 12px; font-family: var(--mono); color: var(--muted); margin-bottom: 4px; }
    input, select {
      width: 100%; background: #0a0e15; color: var(--text); border: 1px solid var(--border);
      border-radius: 8px; padding: 9px 11px; font-family: var(--mono); font-size: 14px;
    }
    .btn {
      display: inline-block; cursor: pointer; border: none; border-radius: 9px;
      padding: 11px 18px; font-weight: 700; font-size: 14px; font-family: var(--sans);
      background: var(--gold); color: #090d13;
    }
    .btn.secondary { background: var(--card2); color: var(--text); border: 1px solid var(--border); }
    .btn.green { background: var(--green); color: #06110a; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 10px; }
    th, td { text-align: left; padding: 10px 10px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { font-family: var(--mono); font-size: 12px; color: var(--muted); text-transform: uppercase; }
    .mono { font-family: var(--mono); }
    .warn { color: #fca5a5; background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); padding: 8px 12px; border-radius: 8px; margin-bottom: 8px; font-size: 13px; }
    .ok { color: #86efac; background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); padding: 8px 12px; border-radius: 8px; font-size: 13px; }
    .kpi { font-family: var(--mono); font-size: 28px; font-weight: 700; color: var(--gold); }
    .muted { color: var(--muted); font-size: 13px; }
    footer { margin-top: 44px; padding-top: 20px; border-top: 1px solid var(--border); font-size: 13px; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav">
      <a class="brand" href="/">SaaSStack Radar</a>
      <div class="nav-links">
        <a href="/">TCO Calculator</a>
        <a href="/affiliates">Affiliate Minefields</a>
        <a href="/#comparisons">${COMPARE_SLUGS.length} Comparisons</a>
        <a href="/#checkout">$29 pSEO Kit</a>
        <a href="${esc(HUB_URL)}" target="_blank" rel="noopener">$59 All-118 Bundle</a>
      </div>
    </nav>
    ${bodyHtml}
    <footer>
      <div>SaaSStack Radar · Base/Arb/Poly/ETH/OP USDC &amp; USDT · <a href="${esc(PAYMENT_PORTAL)}">psyverse.fun/payment</a> · ENS: ${esc(ENS_NAME)}</div>
      <div>
        <a href="/openapi.json">OpenAPI</a> ·
        <a href="/llms.txt">llms.txt</a> ·
        <a href="/.well-known/x402.json">x402</a> ·
        <a href="/mcp">MCP</a> ·
        <a href="https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/saasstack-radar" rel="noopener">Glama</a> ·
        <a href="${esc(REPO_URL)}">GitHub</a>
      </div>
    </footer>
  </div>
</body>
</html>`;
}

export function renderHomePage({ analysis, affiliateAudit, manifest, baseUrl = CANONICAL_URL }) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SERVICE_NAME,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web, Node.js, MCP",
    url: CANONICAL_URL,
    offers: [
      { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Free 16-Vendor TCO Calculator" },
      { "@type": "Offer", price: String(PRICING.kitUsd), priceCurrency: "USD", name: "SaaSStack pSEO + Directory Boilerplate Kit" },
      { "@type": "Offer", price: String(PRICING.sponsorUsd), priceCurrency: "USD", name: "Founding Directory Sponsor Slot" },
    ],
  };

  const trapRows = analysis.trapsTriggered.length
    ? analysis.trapsTriggered.map((t) => `<div class="warn"><strong>${esc(t.vendor)}</strong>: ${esc(t.warning)}</div>`).join("")
    : `<div class="ok">Zero major billing cliffs triggered for these inputs.</div>`;

  const vendorRows = ["hosting", "database", "auth", "gpu"]
    .flatMap((cat) =>
      analysis.categories[cat].map(
        (v) => `<tr>
          <td><span class="pill">${esc(cat)}</span></td>
          <td><strong>${esc(v.name)}</strong><br><span class="muted">${esc(v.plan)}</span></td>
          <td class="mono"><strong>$${v.monthlyUsd.toFixed(2)}/mo</strong></td>
          <td><a href="/go/${esc(v.id)}" rel="nofollow noopener" target="_blank">Pricing &rarr;</a></td>
        </tr>`
      )
    )
    .join("");

  const topAffRows = affiliateAudit.programs
    .slice(0, 6)
    .map(
      (p) => `<tr>
        <td><strong>${esc(p.name)}</strong><br><span class="muted">${esc(p.network)} · ${p.cookieDays}d cookie</span></td>
        <td class="mono">${esc(p.commissionModel)}</td>
        <td class="mono">$${p.ltv24Per10CustomersUsd.toLocaleString()}</td>
        <td><span class="pill">${esc(p.minefieldSeverity)}</span> ${esc(p.minefields[0] || "")}</td>
        <td><a href="/go/${esc(p.id)}" rel="nofollow noopener" target="_blank">Visit &rarr;</a></td>
      </tr>`
    )
    .join("");

  const compareCards = COMPARE_SLUGS.map(
    (g) => `<a class="card" href="/compare/${esc(g.slug)}">
      <div class="pill">${esc(g.category)}</div>
      <h3 style="margin-top:8px">${esc(g.title)}</h3>
      <p class="muted" style="margin:6px 0 0">${esc(g.verdict)}</p>
    </a>`
  ).join("");

  const kitFilesList = manifest.files
    .map((f) => `<li><code>${esc(f.path)}</code> <span class="muted">(${f.lines} lines)</span></li>`)
    .join("");

  const bodyHtml = `
    <section class="hero">
      <div class="badges" style="margin-bottom:12px">
        <span class="pill gold">16 Cloud &amp; GPU Vendors</span>
        <span class="pill green">12 B2B Affiliate Audits</span>
        <span class="pill">x402 $0.01 Base USDC</span>
        <span class="pill">pSEO Kit $${PRICING.kitUsd}</span>
      </div>
      <h1>Cut SaaS &amp; AI Cloud Burn Before Overage Cliffs Hit</h1>
      <p class="lead">
        Stop burning $420/mo on hidden Vercel $0.15/GB egress cliffs, Clerk's $0.02/MRU trap, and 12-month-capped SaaS affiliate links. After 14 hours auditing 16 cloud and GPU pricing schedules and 12 affiliate networks across 3 scale tiers, we found massive surprise charges—so this live TCO calculator exposes exact monthly cost before you scale.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px">
        <a class="btn" href="#calculator">Run Live TCO Calc</a>
        <a class="btn secondary" href="/affiliates">Inspect 12 Affiliate Minefields</a>
        <a class="btn green" href="#checkout">Get pSEO Directory Kit ($${PRICING.kitUsd})</a>
      </div>
    </section>

    <section id="calculator" class="card" style="margin-bottom:24px">
      <h2>1. Live 16-Vendor SaaS &amp; AI GPU TCO Simulator</h2>
      <form id="calc-form" class="form-grid" onsubmit="return runCalc(event)">
        <div><label>Monthly Active Users</label><input id="mau" type="number" value="${analysis.inputs.mau}" min="0" /></div>
        <div><label>Bandwidth Egress (GB/mo)</label><input id="egressGb" type="number" value="${analysis.inputs.egressGb}" min="0" /></div>
        <div><label>DB Storage (GB)</label><input id="dbGb" type="number" value="${analysis.inputs.dbGb}" step="0.5" min="0.1" /></div>
        <div><label>GPU Hours / mo</label><input id="gpuHours" type="number" value="${analysis.inputs.gpuHours}" min="0" /></div>
        <div><label>GPU Tier</label>
          <select id="gpuModel">
            <option value="H100"${analysis.inputs.gpuModel === "H100" ? " selected" : ""}>H100</option>
            <option value="A100"${analysis.inputs.gpuModel === "A100" ? " selected" : ""}>A100 80GB</option>
            <option value="RTX4090"${analysis.inputs.gpuModel === "RTX4090" ? " selected" : ""}>RTX 4090</option>
            <option value="T4"${analysis.inputs.gpuModel === "T4" ? " selected" : ""}>Nvidia T4</option>
          </select>
        </div>
        <div><label>Dev Seats</label><input id="seats" type="number" value="${analysis.inputs.seats}" min="1" /></div>
        <div style="display:flex; align-items:end"><button class="btn" type="submit" style="width:100%">Recalculate</button></div>
      </form>

      <div id="calc-output" style="margin-top:20px">
        <div class="grid-3" style="margin-bottom:14px">
          <div class="card"><div class="muted">Default Stack (Vercel+Supabase+Clerk+Replicate)</div><div class="kpi" style="color:var(--red)">$${analysis.summary.typicalMonthlyUsd.toFixed(2)}/mo</div></div>
          <div class="card"><div class="muted">Optimal Low-Burn Stack</div><div class="kpi" style="color:var(--green)">$${analysis.summary.optimalMonthlyUsd.toFixed(2)}/mo</div></div>
          <div class="card"><div class="muted">Verified Savings (Grade ${esc(analysis.summary.grade)})</div><div class="kpi">$${analysis.summary.monthlySavingsUsd.toFixed(2)}/mo</div><div class="muted">$${analysis.summary.annualSavingsUsd.toLocaleString()}/yr saved</div></div>
        </div>
        ${trapRows}
        <table>
          <thead><tr><th>Layer</th><th>Vendor &amp; Tier</th><th>Est. Cost</th><th>Link</th></tr></thead>
          <tbody>${vendorRows}</tbody>
        </table>
      </div>
    </section>

    <section class="card" style="margin-bottom:24px">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px">
        <h2 style="margin:0">2. B2B SaaS &amp; AI Affiliate Minefield Top 6</h2>
        <a href="/affiliates" class="mono">Full 12-program audit &rarr;</a>
      </div>
      <table>
        <thead><tr><th>Program</th><th>Terms</th><th>24-Mo LTV / 10 Sales</th><th>Minefield Alert</th><th>Link</th></tr></thead>
        <tbody>${topAffRows}</tbody>
      </table>
    </section>

    <section id="comparisons" style="margin-bottom:24px">
      <h2>3. Programmatic 2026 Stack Comparisons (${COMPARE_SLUGS.length} Live Pages)</h2>
      <div class="grid-3">${compareCards}</div>
    </section>

    <section id="checkout" class="grid-2">
      <div class="card">
        <div class="pill gold">Instant ZIP · 0% Platform Fee</div>
        <h2 style="margin-top:10px">SaaSStack pSEO + Directory Boilerplate Kit ($${PRICING.kitUsd})</h2>
        <p class="muted">Ship your own revenue-generating pSEO comparison directory &amp; affiliate router in 15 minutes—no $199-$349 SaaS boilerplate tax. Includes ${manifest.totalFiles} production files (${manifest.totalLines} lines):</p>
        <ul style="font-size:13px; padding-left:18px">${kitFilesList}</ul>
        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px">
          <a class="btn green" href="${esc(PAYPAL_KIT_URL)}" target="_blank" rel="noopener">Pay $${PRICING.kitUsd} via PayPal</a>
          <a class="btn secondary" href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat / Alipay ($${PRICING.kitUsd})</a>
          <a class="btn secondary" href="https://psyverse.fun/pay?sku=sovereign-ai&amp;src=saasstack#arsenal" target="_blank" rel="noopener">All-118 Bundle ($59 · 120 Tools)</a>
          <a class="btn secondary" href="${esc(HUB_URL)}/?src=saasstack&amp;tier=starter#bundle-checkout" target="_blank" rel="noopener">$9 Starter Pack</a>
        </div>
      </div>

      <div class="card">
        <div class="pill">5-Chain USDC/USDT Instant Verification</div>
        <h2 style="margin-top:10px">Unlock Kit ($${PRICING.kitUsd}) or Sponsor Slot ($${PRICING.sponsorUsd})</h2>
        <p class="muted">Send <strong>$${PRICING.kitUsd}</strong> (Kit) or <strong>$${PRICING.sponsorUsd}</strong> (Founding Featured Sponsor Slot) in USDC/USDT on Base, Arbitrum, Polygon, Ethereum, or Optimism to <code class="mono">${esc(PAY_TO_ADDRESS)}</code> (${esc(ENS_NAME)}), then paste your txHash:</p>
        <form onsubmit="return verifyOrder(event)">
          <div class="form-grid" style="margin-bottom:10px">
            <div><label>Chain</label>
              <select id="txChain">
                <option value="base">Base (USDC)</option>
                <option value="arbitrum">Arbitrum (USDC/USDT)</option>
                <option value="polygon">Polygon (USDC/USDT)</option>
                <option value="ethereum">Ethereum (USDC/USDT)</option>
                <option value="optimism">Optimism (USDC/USDT)</option>
              </select>
            </div>
            <div><label>Order Tier</label>
              <select id="txTier">
                <option value="kit">$${PRICING.kitUsd} pSEO Boilerplate Kit</option>
                <option value="sponsor">$${PRICING.sponsorUsd} Founding Sponsor Slot</option>
              </select>
            </div>
          </div>
          <label>Transaction Hash (0x...)</label>
          <input id="txHash" placeholder="0x..." style="margin-bottom:10px" />
          <button class="btn" type="submit">Verify On-Chain &amp; Download ZIP</button>
          <div style="margin-top:10px"><a href="${esc(PAYPAL_SPONSOR_URL)}" target="_blank" rel="noopener" class="mono">Or pay $${PRICING.sponsorUsd} Sponsor via PayPal &rarr;</a></div>
        </form>
        <div id="tx-result" style="margin-top:12px"></div>
      </div>
    </section>

    <script>
      async function runCalc(e) {
        e.preventDefault();
        const q = new URLSearchParams({
          mau: document.getElementById('mau').value,
          egressGb: document.getElementById('egressGb').value,
          dbGb: document.getElementById('dbGb').value,
          gpuHours: document.getElementById('gpuHours').value,
          gpuModel: document.getElementById('gpuModel').value,
          seats: document.getElementById('seats').value
        });
        const r = await fetch('/api/stack-calc?' + q.toString());
        const d = await r.json();
        const reportUrl = '/report?' + q.toString();
        const traps = d.trapsTriggered.map(t => '<div class="warn"><strong>' + t.vendor + '</strong>: ' + t.warning + '</div>').join('') || '<div class="ok">Zero major billing cliffs triggered.</div>';
        const rows = ['hosting','database','auth','gpu'].flatMap(cat =>
          d.categories[cat].map(v => '<tr><td><span class="pill">' + cat + '</span></td><td><strong>' + v.name + '</strong><br><span class="muted">' + v.plan + '</span></td><td class="mono"><strong>$' + v.monthlyUsd.toFixed(2) + '/mo</strong></td><td><a href="/go/' + v.id + '" target="_blank">Pricing &rarr;</a></td></tr>')
        ).join('');
        document.getElementById('calc-output').innerHTML =
          '<div class="grid-3" style="margin-bottom:14px">' +
          '<div class="card"><div class="muted">Default Stack</div><div class="kpi" style="color:var(--red)">$' + d.summary.typicalMonthlyUsd.toFixed(2) + '/mo</div></div>' +
          '<div class="card"><div class="muted">Optimal Stack</div><div class="kpi" style="color:var(--green)">$' + d.summary.optimalMonthlyUsd.toFixed(2) + '/mo</div></div>' +
          '<div class="card"><div class="muted">Savings (Grade ' + d.summary.grade + ')</div><div class="kpi">$' + d.summary.monthlySavingsUsd.toFixed(2) + '/mo</div><div class="muted"><a href="' + reportUrl + '">Shareable Report &rarr;</a></div></div>' +
          '</div>' + traps + '<table><thead><tr><th>Layer</th><th>Vendor &amp; Tier</th><th>Est. Cost</th><th>Link</th></tr></thead><tbody>' + rows + '</tbody></table>';
        return false;
      }

      async function verifyOrder(e) {
        e.preventDefault();
        const out = document.getElementById('tx-result');
        out.innerHTML = '<div class="muted">Verifying on-chain receipt...</div>';
        const r = await fetch('/api/verify-tx', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            chain: document.getElementById('txChain').value,
            tier: document.getElementById('txTier').value,
            txHash: document.getElementById('txHash').value.trim()
          })
        });
        const d = await r.json();
        if (d.verified) {
          out.innerHTML = '<div class="ok">Verified $' + d.amountUsd + ' on ' + d.chainName + '! <a href="' + d.downloadUrl + '"><strong>Download ZIP Now &rarr;</strong></a></div>';
        } else {
          out.innerHTML = '<div class="warn">' + (d.error || 'Verification failed') + '</div>';
        }
        return false;
      }
    </script>
  `;

  return layout({
    title: "SaaSStack Radar — 2026 Cloud/GPU TCO & Affiliate Minefield Auditor",
    description:
      "Compare 16 cloud, DB, auth, and GPU platforms with real 2026 overage traps, audit 12 B2B SaaS affiliate programs, and launch programmatic SEO directories.",
    path: "/",
    jsonLd: [softwareSchema],
    bodyHtml,
    baseUrl,
  });
}

export function renderAffiliatesPage(audit) {
  const rows = audit.programs
    .map(
      (p) => `<tr>
        <td><strong>${esc(p.name)}</strong><br><span class="muted">${esc(p.category)} · ${esc(p.network)}</span></td>
        <td class="mono">${esc(p.commissionModel)}<br><span class="muted">${p.isLifetime ? "Lifetime" : `${p.durationMonths || 0}-mo cap`} · ${p.cookieDays}d cookie · Min $${p.payoutMinUsd}</span></td>
        <td class="mono"><strong>$${p.ltv24Per10CustomersUsd.toLocaleString()}</strong><br><span class="muted">12m: $${p.ltv12Per10CustomersUsd.toLocaleString()}</span></td>
        <td><span class="pill">${esc(p.minefieldSeverity)}</span><br>${p.minefields.map((m) => `<div class="muted">• ${esc(m)}</div>`).join("")}</td>
        <td><a class="btn secondary" style="padding:6px 12px; font-size:12px" href="/go/${esc(p.id)}" target="_blank" rel="nofollow noopener">Program &rarr;</a></td>
      </tr>`
    )
    .join("");

  const bodyHtml = `
    <section class="hero">
      <div class="pill gold">12 Programs Audited · Real 2026 Terms</div>
      <h1 style="margin-top:10px">B2B SaaS &amp; AI Affiliate Program Minefield Auditor</h1>
      <p class="lead">
        Most "40% recurring" SaaS affiliate programs quietly cap payouts at 12 months or pay out in non-cash cloud credits. Below is the verified 24-month LTV per 10 active conversions across PartnerStack, FirstPromoter, Impact, and Direct rails.
      </p>
    </section>
    <div class="card">
      <table>
        <thead><tr><th>Program</th><th>Terms &amp; Cookie</th><th>24-Mo LTV / 10 Sales</th><th>Minefield Warnings</th><th>Action</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;

  return layout({
    title: "B2B SaaS & AI Affiliate Minefields (2026 Audit) | SaaSStack Radar",
    description: "Verified 2026 audit of 12 AI & SaaS affiliate programs: 12-month caps, credit-only traps, cookie windows, and 24-month LTV math.",
    path: "/affiliates",
    bodyHtml,
  });
}

export function renderComparePage(data) {
  const { guide, isAffiliateCompare, vendorA, vendorB, tiers } = data;
  const effectiveFaqs = [...guide.faqs];
  if (effectiveFaqs.length < 5) {
    effectiveFaqs.push(
      {
        q: `When should I choose ${vendorA.name} over ${vendorB.name}?`,
        a: `Choose ${vendorA.name} if enterprise compliance, managed SLA guarantees, or zero-ops team workflows outweigh raw per-unit margin.`,
      },
      {
        q: `How do 2026 overage cliffs change ${vendorA.name} vs ${vendorB.name} TCO?`,
        a: `Seat multipliers, bandwidth overages ($0.15/GB), and per-resolution fees compound silently past 25K MAU—use the live simulator above before committing.`,
      }
    );
  }
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: effectiveFaqs.slice(0, 8).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  let matrixHtml = "";
  let interactiveHtml = "";
  if (isAffiliateCompare) {
    matrixHtml = `<div class="grid-2">
      <div class="card"><h3>${esc(vendorA.name)}</h3><p class="muted">${esc(vendorA.summary)}</p><ul>${vendorA.samples.map((s) => `<li><strong>${esc(s.name)}</strong>: ${esc(s.commissionModel)} (${s.cookieDays}d)</li>`).join("")}</ul></div>
      <div class="card"><h3>${esc(vendorB.name)}</h3><p class="muted">${esc(vendorB.summary)}</p><ul>${vendorB.samples.map((s) => `<li><strong>${esc(s.name)}</strong>: ${esc(s.commissionModel)} (${s.cookieDays}d)</li>`).join("")}</ul></div>
    </div>`;
    interactiveHtml = `<div class="card" style="margin-bottom:18px">
      <h2>Interactive 24-Month Affiliate Payout Calculator</h2>
      <div class="form-grid">
        <div><label>Monthly Referrals</label><input id="aff-refs" type="number" value="10" min="1" oninput="calcAff()" /></div>
        <div><label>Avg Plan ($/mo)</label><input id="aff-plan" type="number" value="49" min="5" oninput="calcAff()" /></div>
        <div><label>Commission (%)</label><input id="aff-pct" type="number" value="30" min="5" max="100" oninput="calcAff()" /></div>
      </div>
      <div id="aff-out" class="ok" style="margin-top:12px">12-mo capped: $1,764/yr · 24-mo lifetime: $3,528 (2x upside)</div>
      <script>
        function calcAff() {
          const r = Number(document.getElementById('aff-refs').value || 1);
          const p = Number(document.getElementById('aff-plan').value || 1);
          const c = Number(document.getElementById('aff-pct').value || 1) / 100;
          const y1 = Math.round(r * p * c * 12);
          const y2 = y1 * 2;
          document.getElementById('aff-out').textContent = '12-mo capped: $' + y1.toLocaleString() + ' · 24-mo lifetime: $' + y2.toLocaleString() + ' (' + (y2 - y1).toLocaleString() + ' extra)';
        }
      </script>
    </div>`;
  } else {
    const tierRows = tiers
      .map(
        (t) => `<tr>
          <td>${esc(t.label)}</td>
          <td class="mono"><strong>$${t.a.monthlyUsd.toFixed(2)}/mo</strong><br><span class="muted">${esc(t.a.plan)}</span></td>
          <td class="mono"><strong>$${t.b.monthlyUsd.toFixed(2)}/mo</strong><br><span class="muted">${esc(t.b.plan)}</span></td>
        </tr>`
      )
      .join("");
    const growthA = tiers[1]?.a?.monthlyUsd ?? 0;
    const growthB = tiers[1]?.b?.monthlyUsd ?? 0;
    interactiveHtml = `<div class="card" style="margin-bottom:18px">
      <h2>Live ${esc(vendorA.name)} vs ${esc(vendorB.name)} Cost Simulator</h2>
      <div class="form-grid">
        <div><label>Monthly Active Users (MAU)</label><input id="cmp-mau" type="number" value="25000" min="100" oninput="calcCompare()" /></div>
        <div><label>Team / Dev Seats</label><input id="cmp-seats" type="number" value="2" min="1" oninput="calcCompare()" /></div>
        <div><label>Egress / Workload Scale</label>
          <select id="cmp-scale" onchange="calcCompare()">
            <option value="1">1x Baseline</option>
            <option value="2">2x Growth Spike</option>
            <option value="4">4x Launch Surge</option>
          </select>
        </div>
      </div>
      <div id="cmp-result" class="ok" style="margin-top:12px">At 25,000 MAU &amp; 2 seats: ${esc(vendorA.name)} ~$${growthA.toFixed(2)}/mo vs ${esc(vendorB.name)} ~$${growthB.toFixed(2)}/mo (save $${Math.max(0, growthA - growthB).toFixed(2)}/mo).</div>
      <script>
        function calcCompare() {
          const mau = Number(document.getElementById('cmp-mau').value || 25000);
          const seats = Number(document.getElementById('cmp-seats').value || 2);
          const mult = Number(document.getElementById('cmp-scale').value || 1);
          const ratio = Math.max(0.25, (mau / 25000) * 0.6 + (seats / 2) * 0.4) * mult;
          const a = (${growthA} * ratio).toFixed(2);
          const b = (${growthB} * Math.max(0.5, ratio * 0.5)).toFixed(2);
          const diff = Math.max(0, Number(a) - Number(b)).toFixed(2);
          document.getElementById('cmp-result').textContent = 'Simulated (' + mau.toLocaleString() + ' MAU, ' + seats + ' seats): ${esc(vendorA.name)} ~$' + a + '/mo vs ${esc(vendorB.name)} ~$' + b + '/mo (delta $' + diff + '/mo).';
        }
      </script>
    </div>`;
    matrixHtml = `<div class="card" style="margin-bottom:18px">
      <h2>3-Tier Monthly TCO Comparison</h2>
      <table>
        <thead><tr><th>Scale Tier</th><th>${esc(vendorA.name)}</th><th>${esc(vendorB.name)}</th></tr></thead>
        <tbody>${tierRows}</tbody>
      </table>
      <p class="muted" style="margin-top:12px"><strong>Balanced Trade-off:</strong> Choose ${esc(vendorA.name)} if enterprise SLAs and turnkey managed tooling justify the seat/usage premium; choose ${esc(vendorB.name)} when unit economics and self-hosted control matter most.</p>
      <div class="grid-2" style="margin-top:16px">
        <div><h3>${esc(vendorA.name)} Traps</h3><ul>${vendorA.traps.map((t) => `<li class="muted">${esc(t)}</li>`).join("")}</ul><a href="/go/${esc(vendorA.id)}" target="_blank" rel="nofollow noopener">Official ${esc(vendorA.name)} Pricing &rarr;</a></div>
        <div><h3>${esc(vendorB.name)} Traps</h3><ul>${vendorB.traps.map((t) => `<li class="muted">${esc(t)}</li>`).join("")}</ul><a href="/go/${esc(vendorB.id)}" target="_blank" rel="nofollow noopener">Official ${esc(vendorB.name)} Pricing &rarr;</a></div>
      </div>
    </div>`;
  }

  const faqHtml = effectiveFaqs
    .map((f) => `<div class="card" style="margin-bottom:10px"><h3>${esc(f.q)}</h3><p class="muted" style="margin:0">${esc(f.a)}</p></div>`)
    .join("");

  const bodyHtml = `
    <section class="hero">
      <div class="pill gold">${esc(guide.category.toUpperCase())} · 2026 Verified TCO</div>
      <h1 style="margin-top:10px">${esc(guide.title)}</h1>
      <p class="lead">${esc(guide.verdict)}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap">
        <a class="btn" href="/#calculator">Simulate Your Exact Usage</a>
        <a class="btn green" href="/#checkout">Get pSEO Directory Kit ($${PRICING.kitUsd})</a>
      </div>
    </section>
    ${interactiveHtml}
    ${matrixHtml}
    <h2>Frequently Asked Questions</h2>
    ${faqHtml}
  `;

  return layout({
    title: `${guide.title} | SaaSStack Radar`,
    description: guide.description,
    path: `/compare/${guide.slug}`,
    jsonLd: [faqLd],
    bodyHtml,
  });
}

export function renderReportPage(analysis) {
  const { inputs, summary, trapsTriggered } = analysis;
  const query = new URLSearchParams({
    mau: String(inputs.mau),
    egressGb: String(inputs.egressGb),
    dbGb: String(inputs.dbGb),
    gpuHours: String(inputs.gpuHours),
    gpuModel: inputs.gpuModel,
  }).toString();

  const bodyHtml = `
    <section class="hero">
      <div class="pill gold">Shareable TCO Report · Grade ${esc(summary.grade)}</div>
      <h1 style="margin-top:10px">Stack Savings Report: $${summary.monthlySavingsUsd.toFixed(2)}/mo (${summary.savingsPct}% Cut)</h1>
      <p class="lead">Simulated at ${inputs.mau.toLocaleString()} MAU, ${inputs.egressGb}GB egress, ${inputs.dbGb}GB DB, and ${inputs.gpuHours} hrs ${esc(inputs.gpuModel)} GPU.</p>
      <img src="/badge.svg?${esc(query)}" alt="SaaSStack Radar Savings Badge" style="height:26px" />
    </section>
    <div class="grid-3" style="margin-bottom:18px">
      <div class="card"><div class="muted">Typical Stack</div><div class="kpi" style="color:var(--red)">$${summary.typicalMonthlyUsd.toFixed(2)}/mo</div></div>
      <div class="card"><div class="muted">Optimal Stack</div><div class="kpi" style="color:var(--green)">$${summary.optimalMonthlyUsd.toFixed(2)}/mo</div></div>
      <div class="card"><div class="muted">Annual Savings</div><div class="kpi">$${summary.annualSavingsUsd.toLocaleString()}/yr</div></div>
    </div>
    <div class="card">
      <h3>Recommended Low-Burn Architecture</h3>
      <ul>
        <li>Hosting: <strong>${esc(summary.recommendedStack.hosting)}</strong></li>
        <li>Database: <strong>${esc(summary.recommendedStack.database)}</strong></li>
        <li>Auth: <strong>${esc(summary.recommendedStack.auth)}</strong></li>
        <li>GPU / Inference: <strong>${esc(summary.recommendedStack.gpu)}</strong></li>
      </ul>
      ${trapsTriggered.map((t) => `<div class="warn"><strong>${esc(t.vendor)}</strong>: ${esc(t.warning)}</div>`).join("")}
      <p class="muted" style="margin-top:12px">Markdown Badge: <code>[![SaaSStack TCO](${CANONICAL_URL}/badge.svg?${esc(query)})](${CANONICAL_URL}/report?${esc(query)})</code></p>
    </div>
  `;

  return layout({
    title: `Stack Report ($${summary.monthlySavingsUsd.toFixed(0)}/mo Saved) | SaaSStack Radar`,
    description: `Verified SaaS & AI GPU stack cost report: save $${summary.annualSavingsUsd}/yr by eliminating egress and MRU cliffs.`,
    path: "/report",
    bodyHtml,
  });
}

export function renderBadgeSvg(analysis) {
  const saved = `$${Math.round(analysis.summary.monthlySavingsUsd)}/mo saved`;
  const grade = analysis.summary.grade;
  const color = grade === "A" ? "#22c55e" : grade === "B" ? "#38bdf8" : "#eab308";
  const label = "SaaSStack TCO";
  const value = `${grade} · ${saved}`;
  const w1 = 98;
  const w2 = Math.max(106, value.length * 7.4 + 18);
  const total = w1 + w2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="20" role="img" aria-label="${label}: ${value}">
  <rect width="${w1}" height="20" rx="3" fill="#0d1117"/>
  <rect x="${w1}" width="${w2}" height="20" rx="3" fill="${color}"/>
  <text x="${w1 / 2}" y="14" fill="#e6edf3" font-family="Verdana,sans-serif" font-size="11" text-anchor="middle">${label}</text>
  <text x="${w1 + w2 / 2}" y="14" fill="#090d13" font-family="Verdana,sans-serif" font-size="11" font-weight="bold" text-anchor="middle">${value}</text>
</svg>`;
}
