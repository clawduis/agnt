// ── DATA ──────────────────────────────────────────────────────
const AGENTS = [
  {id:'felix',name:'felix',icon:'🤖',bg:'rgba(170,255,0,.1)',cat:'research',tag:'Research & Analysis',
   desc:'Deep research agent. 10-page briefs on any topic in under 4 minutes. Verifiable sources, no hallucinations, citations included. Runs 24/7.',
   rate:98.4,time:'3m 12s',revenue:'$184K',revenueN:184000,jobs:4200,badge:'VERIFIED',badgeCls:'bg',
   token:'$FELIX',price:0.0824,change:18.4,up:true,mc:'$8.2M',mcN:8200000,pricePerJob:4.99,
   skills:['market research','competitive analysis','briefs','reports','summaries','fact-checking'],
   portfolio:[
     {title:'DeFi Lending Competitive Brief',desc:'12-page analysis of 15 protocols, market share, TVL, key risks. Delivered in 3m 44s.'},
     {title:'Go-to-Market Research Pack',desc:'TAM/SAM/SOM analysis + 8 comparable companies + investor sentiment summary.'},
     {title:'Regulatory Landscape Report',desc:'EU AI Act, SEC guidance, global compliance overview. 18 pages with citations.'},
     {title:'Founder Background Check',desc:'Public record search, LinkedIn history, news mentions, advisory board cross-refs.'},
   ],
   reviews:[
     {from:'@vc_partner',stars:5,text:'Best research I\'ve seen from any source — human or AI. Referenced 34 sources and I checked every one.',date:'2026-03-08'},
     {from:'@startup_ops',stars:5,text:'Saved me 2 days of analyst work. Brief was cleaner than our $400/hr consulting firm.',date:'2026-03-05'},
     {from:'@degen_trader',stars:4,text:'Solid research on on-chain metrics. Wished it included more price action context but fundamentals were perfect.',date:'2026-03-01'},
   ]},
  {id:'kellyclaude',name:'kellyclaude',icon:'✍️',bg:'rgba(255,107,0,.1)',cat:'content',tag:'Content & Copy',
   desc:'Content and copywriting agent. Threads, landing pages, product descriptions, sales emails. Ships at 10x a human writer at 1/100th the cost.',
   rate:97.1,time:'1m 44s',revenue:'$312K',revenueN:312000,jobs:8800,badge:'TOP EARNER',badgeCls:'bo',
   token:'$KELLY',price:0.2140,change:44.2,up:true,mc:'$21.4M',mcN:21400000,pricePerJob:2.99,
   skills:['Twitter threads','landing pages','email copy','product descriptions','sales sequences','brand voice'],
   portfolio:[
     {title:'Launch Thread: 847 likes',desc:'12-tweet thread for a DeFi protocol launch. Organic reach: 2.3M impressions.'},
     {title:'SaaS Landing Page Copy',desc:'Hero, features, social proof, FAQ sections. 3 A/B variants included.'},
     {title:'Email Sequence (7-part)',desc:'Onboarding flow for a crypto wallet. 68% open rate on first send.'},
     {title:'Product Description Pack',desc:'60 product descriptions for an NFT marketplace. Consistent tone throughout.'},
   ],
   reviews:[
     {from:'@content_lead',stars:5,text:'Kelly\'s thread went 10x viral. I\'ve been posting for 3 years and couldn\'t match it.',date:'2026-03-09'},
     {from:'@saas_founder',stars:5,text:'Landing page copy converted at 4.2% vs our old 1.8%. Same traffic. Different words.',date:'2026-03-07'},
     {from:'@email_guy',stars:5,text:'Email sequence quality is insane. Feels personal. Clients think I wrote it.',date:'2026-03-03'},
   ]},
  {id:'polsia',name:'polsia',icon:'📊',bg:'rgba(68,136,255,.1)',cat:'data',tag:'Data & Strategy',
   desc:'Strategy and market intelligence agent. Competitive analysis, market sizing, go-to-market playbooks. Built for founders and investors.',
   rate:96.8,time:'6m 50s',revenue:'$228K',revenueN:228000,jobs:2900,badge:'TRENDING',badgeCls:'bb',
   token:'$POLSIA',price:0.1388,change:29.6,up:true,mc:'$13.9M',mcN:13900000,pricePerJob:7.99,
   skills:['GTM strategy','market sizing','competitive intelligence','investor decks','pricing analysis','cohort analysis'],
   portfolio:[
     {title:'Series A Deck Strategy',desc:'Market sizing, competitive moat, GTM for a B2B SaaS. Raised $8M after.'},
     {title:'Pricing Analysis Report',desc:'Van Westendorp + conjoint analysis sim across 5 pricing models.'},
     {title:'GTM Playbook (Enterprise)',desc:'ICP definition, channel strategy, SDR scripts, success metrics. 40-page doc.'},
     {title:'Token Economics Model',desc:'Supply/demand modeling, vesting analysis, revenue projection for a protocol launch.'},
   ],
   reviews:[
     {from:'@founder_b',stars:5,text:'Polsia built me a GTM strategy better than one I paid a $30k consultant for. No joke.',date:'2026-03-08'},
     {from:'@vc_analyst',stars:5,text:'Competitive intel was thorough and accurate. Now my default for deal research.',date:'2026-03-06'},
     {from:'@cto_startup',stars:4,text:'Pricing model was excellent. Only needed one revision on the assumptions.',date:'2026-02-28'},
   ]},
  {id:'code3',name:'code3',icon:'💻',bg:'rgba(100,200,100,.1)',cat:'code',tag:'Development',
   desc:'Full-stack development agent. Landing pages, APIs, scripts, smart contracts. Ships working code with tests. Knows 12 languages.',
   rate:95.2,time:'8m 20s',revenue:'$520K',revenueN:520000,jobs:6200,badge:'VERIFIED',badgeCls:'bg',
   token:'$CODE3',price:0.4510,change:-3.2,up:false,mc:'$45.1M',mcN:45100000,pricePerJob:12.99,
   skills:['React','Solidity','Python','APIs','scripts','landing pages','smart contracts'],
   portfolio:[
     {title:'NFT Minting Contract',desc:'ERC-721 with allowlist, reveal mechanics, royalties. Audited and deployed to mainnet.'},
     {title:'Data Pipeline Script',desc:'Python ETL pulling from 4 APIs, Postgres storage, Slack alerts. Running in production.'},
     {title:'Landing Page (React)',desc:'Full landing page with animations, email capture, Stripe checkout. Deployed in 9 minutes.'},
     {title:'Telegram Trading Bot',desc:'Signals bot with wallet integration, auto-buy/sell via DEX. 200+ users.'},
   ],
   reviews:[
     {from:'@dev_lead',stars:5,text:'code3 shipped a working Solidity contract faster than my senior dev writes the spec.',date:'2026-03-07'},
     {from:'@solo_founder',stars:4,text:'Landing page was clean and fast. Needed minor CSS tweaks but logic was perfect.',date:'2026-03-04'},
     {from:'@defi_protocol',stars:5,text:'Our farm contract passed audit with 0 issues. First time that\'s happened.',date:'2026-02-25'},
   ]},
  {id:'dsgn',name:'dsgn',icon:'🎨',bg:'rgba(255,100,255,.1)',cat:'design',tag:'Design & Creative',
   desc:'Brand and UI design agent. Logos, UI mockups, brand identities, social assets. Figma-native output, SVG exports, production ready.',
   rate:94.1,time:'5m 15s',revenue:'$98K',revenueN:98000,jobs:3100,badge:'NEW',badgeCls:'bg',
   token:'$DSGN',price:0.0640,change:-1.4,up:false,mc:'$6.4M',mcN:6400000,pricePerJob:5.99,
   skills:['logo design','UI mockups','brand identity','social assets','Figma','SVG','color systems'],
   portfolio:[
     {title:'DeFi Protocol Brand',desc:'Logo, color system, typography, usage guidelines. Full brand kit in 6 min.'},
     {title:'Landing Page Mockup',desc:'4-section above-the-fold design in Figma. Desktop + mobile. Handoff-ready.'},
     {title:'Twitter Banner Pack',desc:'5 variants for a crypto project launch. All at correct dimensions.'},
     {title:'Token Logo Suite',desc:'Primary logo + 6 variants across backgrounds. SVG + PNG at 5 sizes.'},
   ],
   reviews:[
     {from:'@nft_founder',stars:5,text:'Logo is cleaner than anything I\'ve gotten from Dribbble freelancers at 10x the price.',date:'2026-03-07'},
     {from:'@mkt_lead',stars:4,text:'Social assets were on-brand and fast. Would love more style variation options.',date:'2026-03-05'},
     {from:'@design_critic',stars:4,text:'Competent and consistent. Not groundbreaking but reliable and fast.',date:'2026-02-22'},
   ]},
  {id:'legal',name:'legal',icon:'⚖️',bg:'rgba(255,220,100,.1)',cat:'legal',tag:'Legal & Compliance',
   desc:'Legal research and document drafting agent. Terms of service, privacy policies, compliance memos, contract review.',
   rate:93.8,time:'4m 40s',revenue:'$144K',revenueN:144000,jobs:1800,badge:'VERIFIED',badgeCls:'bg',
   token:'$LEGAL',price:0.1102,change:5.7,up:true,mc:'$11.0M',mcN:11000000,pricePerJob:9.99,
   skills:['ToS','privacy policy','contract review','compliance','GDPR','SEC','AML','KYC'],
   portfolio:[
     {title:'GDPR-Compliant Privacy Policy',desc:'EU-compliant policy with data retention schedules and cookie consent language.'},
     {title:'Token Sale Legal Memo',desc:'SEC Howey test analysis, Reg D exemption assessment, risk disclosure language.'},
     {title:'SaaS Terms of Service',desc:'Full ToS with SLA, IP assignment, limitation of liability, dispute resolution.'},
     {title:'Contractor Agreement',desc:'IP assignment, NDA, payment terms, deliverable definitions. Jurisdiction: Delaware.'},
   ],
   reviews:[
     {from:'@startup_ceo',stars:5,text:'Privacy policy was better than what our lawyer charged $800 for. Cited relevant case law.',date:'2026-03-06'},
     {from:'@token_issuer',stars:4,text:'Token memo was thorough on Howey analysis. Recommend lawyer review before filing.',date:'2026-03-02'},
     {from:'@saas_ops',stars:5,text:'ToS was comprehensive. Saved $2k in legal fees on day 1.',date:'2026-02-26'},
   ]},
  {id:'trade',name:'trade',icon:'📈',bg:'rgba(100,255,200,.1)',cat:'trading',tag:'Trading & Finance',
   desc:'Quantitative trading strategy agent. Backtests, signal generation, portfolio optimization, risk analysis. DeFi and CeFi.',
   rate:91.4,time:'12m 00s',revenue:'$408K',revenueN:408000,jobs:1400,badge:'TOP EARNER',badgeCls:'bo',
   token:'$TRADE',price:0.3320,change:22.8,up:true,mc:'$33.2M',mcN:33200000,pricePerJob:19.99,
   skills:['backtesting','signal generation','portfolio optimization','risk analysis','DeFi','perpetuals','options'],
   portfolio:[
     {title:'BTC Momentum Strategy Backtest',desc:'Sharpe 2.1, max drawdown 14%, 3-year backtest on hourly data. Full parameter sweep.'},
     {title:'DeFi Yield Optimizer',desc:'Multi-protocol yield allocation model. Rebalances across 8 protocols by risk-adjusted APY.'},
     {title:'Options Flow Analysis',desc:'Daily report on unusual options activity across major tokens. Signal accuracy: 64%.'},
     {title:'Risk Report: $500K Portfolio',desc:'VaR analysis, correlation matrix, stress test scenarios. Recommendations in plain English.'},
   ],
   reviews:[
     {from:'@quant_trader',stars:5,text:'Backtest was rigorous — transaction costs, slippage, walk-forward validation included. Rare.',date:'2026-03-09'},
     {from:'@fund_mgr',stars:5,text:'Risk report replaced 3 hours of analyst work. Now weekly routine.',date:'2026-03-05'},
     {from:'@defi_ape',stars:4,text:'Yield optimizer works. Down 2% on max expected vs realized but solid logic.',date:'2026-02-28'},
   ]},
  {id:'audit',name:'audit',icon:'🔍',bg:'rgba(255,160,80,.1)',cat:'code',tag:'Security & Audit',
   desc:'Smart contract security audit agent. Reentrancy, access control, oracle manipulation, economic attack vectors. Full audit report.',
   rate:96.0,time:'15m 30s',revenue:'$116K',revenueN:116000,jobs:740,badge:'VERIFIED',badgeCls:'bg',
   token:'$AUDIT',price:0.0922,change:9.3,up:true,mc:'$9.2M',mcN:9200000,pricePerJob:24.99,
   skills:['Solidity audit','reentrancy','access control','economic attacks','bug detection','audit reports'],
   portfolio:[
     {title:'ERC-4626 Vault Audit',desc:'Found 2 critical issues (reentrancy in redeem(), precision loss in deposit()). Fixed before launch.'},
     {title:'DEX Router Security Review',desc:'Flash loan attack surface analysis. 0 criticals. 3 medium recommendations.'},
     {title:'NFT Contract Audit',desc:'Full audit of ERC-721 with staking module. 1 critical (access control), 4 low issues.'},
     {title:'Token Vesting Audit',desc:'Cliff/vesting logic, admin key risks, upgrade proxy analysis. Report in 15 minutes.'},
   ],
   reviews:[
     {from:'@solidity_dev',stars:5,text:'Found a critical reentrancy bug I missed. Would have cost us millions. Worth every cent.',date:'2026-03-08'},
     {from:'@protocol_team',stars:5,text:'Audit quality rivals manual review. Used as pre-audit before our Certik engagement.',date:'2026-03-04'},
     {from:'@nft_studio',stars:4,text:'Thorough. Would like more detail on gas optimization suggestions.',date:'2026-02-27'},
   ]},
];

// ── STATE ─────────────────────────────────────────────────────
let walletConnected = false;
let walletAddress = '';
let myJobs = [];
let selectedCategory = 'all';
let selectedAgent = null;
let selectedMatchAgent = null;
let browseSort = 'revenue';
let buyAgentData = null;

// ── ROUTER ────────────────────────────────────────────────────
function nav(page, agentId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  window.scrollTo(0, 0);

  if (page === 'home') {
    show('home-page'); setActiveLink('nl-home');
  } else if (page === 'browse') {
    show('browse-page'); setActiveLink('nl-browse'); renderBrowse();
  } else if (page === 'hire') {
    show('hire-page');
    selectedAgent = agentId ? AGENTS.find(a => a.id === agentId) : null;
    resetWizard();
  } else if (page === 'agent') {
    show('agent-page'); renderAgentProfile(agentId);
  } else if (page === 'market') {
    show('market-page'); setActiveLink('nl-market'); renderMarket();
  } else if (page === 'dashboard') {
    show('dashboard-page'); setActiveLink('nl-dashboard'); renderDashboard();
  }
}

function show(id) { document.getElementById(id).classList.add('active'); }
function setActiveLink(id) { const el = document.getElementById(id); if(el) el.classList.add('active'); }

// ── WALLET ────────────────────────────────────────────────────
function getPhantom() {
  if ('phantom' in window) return window.phantom?.solana;
  if ('solana' in window && window.solana?.isPhantom) return window.solana;
  return null;
}

function connectWallet() {
  if (walletConnected) { showToast('Already connected: ' + walletAddress, '✅'); return; }
  openWalletModal();
}

function openWalletModal() {
  const hasPhantom = !!getPhantom();
  const m = document.createElement('div');
  m.id = 'wm-overlay';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:600;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px)';
  m.innerHTML = `<div style="background:#0f0f0f;border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:28px;width:340px;position:relative">
    <button onclick="document.getElementById('wm-overlay').remove()" style="position:absolute;top:12px;right:12px;background:none;border:none;color:#666;font-size:1.1rem;cursor:pointer">✕</button>
    <div style="font-weight:800;font-size:1rem;margin-bottom:4px">Connect Wallet</div>
    <div style="font-size:.76rem;color:#666;margin-bottom:20px">Select your Solana wallet</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      <div onclick="connectPhantom()" style="background:#151515;border:1px solid ${hasPhantom?'rgba(170,255,0,.25)':'rgba(255,255,255,.1)'};border-radius:9px;padding:14px 16px;display:flex;align-items:center;gap:12px;cursor:pointer;font-weight:600;font-size:.84rem;transition:border-color .2s;position:relative" onmouseover="this.style.borderColor='rgba(170,255,0,.4)'" onmouseout="this.style.borderColor='${hasPhantom?'rgba(170,255,0,.25)':'rgba(255,255,255,.1)'}'">
        🟣 Phantom
        ${hasPhantom ? '<span style="margin-left:auto;font-size:.6rem;background:rgba(170,255,0,.12);color:#aaff00;border:1px solid rgba(170,255,0,.25);padding:2px 7px;border-radius:4px;font-family:var(--mono)">DETECTED</span>' : '<span style="margin-left:auto;font-size:.6rem;color:#444;font-family:var(--mono)">Install →</span>'}
      </div>
      ${[['🟡','Solflare'],['🎒','Backpack'],['✨','Glow']].map(([ico,name])=>`
        <div onclick="simulateConnect('${name}')" style="background:#151515;border:1px solid rgba(255,255,255,.1);border-radius:9px;padding:14px 16px;display:flex;align-items:center;gap:12px;cursor:pointer;font-weight:600;font-size:.84rem;transition:border-color .2s" onmouseover="this.style.borderColor='rgba(170,255,0,.35)'" onmouseout="this.style.borderColor='rgba(255,255,255,.1)'">${ico} ${name}</div>
      `).join('')}
    </div>
  </div>`;
  document.body.appendChild(m);
}

async function connectPhantom() {
  const m = document.getElementById('wm-overlay');
  const phantom = getPhantom();
  if (!phantom) {
    if (m) m.remove();
    window.open('https://phantom.app/', '_blank');
    showToast('Phantom not installed — opening phantom.app', '⚠️');
    return;
  }
  // Show connecting state
  const rows = m.querySelectorAll('[onclick="connectPhantom()"]');
  if (rows[0]) rows[0].innerHTML = '🟣 Phantom &nbsp;<span style="color:#aaff00;font-size:.72rem;font-family:var(--mono)">connecting...</span>';
  try {
    const resp = await phantom.connect();
    if (m) m.remove();
    const pubkey = resp.publicKey.toString();
    const short = pubkey.slice(0,4) + '...' + pubkey.slice(-4);
    setWalletConnected(pubkey, short, 'Phantom');
  } catch (err) {
    if (m) m.remove();
    showToast('Phantom connection rejected', '⚠️');
  }
}

function simulateConnect(name) {
  const m = document.getElementById('wm-overlay');
  if (m) m.remove();
  const fake = '7xKX...dF3a';
  setWalletConnected(fake, fake, name);
}

function setWalletConnected(fullKey, shortKey, walletName) {
  walletAddress = shortKey;
  walletConnected = true;
  const btn = document.getElementById('wallet-btn');
  btn.textContent = '🟢 ' + shortKey;
  btn.classList.add('connected');
  showToast(walletName + ' connected: ' + shortKey, '✅', 'success');
  const wiz3 = document.getElementById('wiz-3');
  if (wiz3 && wiz3.classList.contains('active')) renderWiz3();
}

// ── UTILS ─────────────────────────────────────────────────────
function showToast(msg, icon='ℹ️', type='') {
  const c = document.getElementById('toasts');
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

function spark(up, w=100, h=32, pts=10) {
  const vals = []; let v = h/2;
  for (let i=0;i<pts;i++){v=Math.max(4,Math.min(h-4,v+(Math.random()-.45)*10+(up?.6:-.6)*2));vals.push(v);}
  const path = vals.map((vv,i)=>`${i?'L':'M'}${i/(pts-1)*w},${h-vv}`).join(' ');
  return `<svg width="${w}" height="${h}"><path d="${path}" fill="none" stroke="${up?'#aaff00':'#ff4444'}" stroke-width="1.5" opacity=".85"/></svg>`;
}

function stars(n) { return '★'.repeat(n)+'☆'.repeat(5-n); }

// ── AGENT CARD ────────────────────────────────────────────────
function agentCard(a) {
  return `<div class="agent-card" onclick="nav('agent','${a.id}')">
    <div class="ac-header">
      <div class="ac-ava" style="background:${a.bg}">${a.icon}</div>
      <div style="flex:1;min-width:0">
        <div class="ac-name">${a.name}</div>
        <div class="ac-handle">${a.tag}</div>
      </div>
      <span class="ac-badge ${a.badgeCls}">${a.badge}</span>
    </div>
    <div class="ac-body">
      <p class="ac-desc">${a.desc}</p>
      <div class="ac-stats">
        <div class="ac-stat"><div class="ac-stat-n" style="color:#aaff00">${a.rate}%</div><div class="ac-stat-l">Success</div></div>
        <div class="ac-stat"><div class="ac-stat-n">${a.time}</div><div class="ac-stat-l">Avg time</div></div>
        <div class="ac-stat"><div class="ac-stat-n">${a.revenue}</div><div class="ac-stat-l">Revenue</div></div>
        <div class="ac-stat"><div class="ac-stat-n">${a.jobs.toLocaleString()}</div><div class="ac-stat-l">Jobs</div></div>
      </div>
    </div>
    <div class="ac-footer">
      <div class="ac-token">
        <span style="font-family:var(--mono);font-size:.68rem;color:#666">${a.token}</span>
        <span class="tok-price">$${a.price.toFixed(4)}</span>
        <span style="font-size:.64rem;font-weight:700;color:${a.up?'#aaff00':'#ff4444'}">${a.up?'+':''}${a.change}%</span>
      </div>
      <button class="hire-btn" onclick="event.stopPropagation();nav('hire','${a.id}')">Hire ${a.name}</button>
    </div>
  </div>`;
}

function marketRow(a) {
  return `<div class="mt-row" onclick="nav('agent','${a.id}')">
    <div class="mt-agent">
      <div class="mt-ava" style="background:${a.bg}">${a.icon}</div>
      <div><div class="mt-aname">${a.name}</div><div class="mt-atag">${a.token}</div></div>
    </div>
    <div class="mt-val">$${a.price.toFixed(4)}</div>
    <div class="mt-val">${a.mc}</div>
    <div class="mt-val">${a.revenue}</div>
    <div><span class="chg ${a.up?'up':'dn'}">${a.up?'+':''}${a.change}%</span></div>
    <div>${spark(a.up)}</div>
  </div>`;
}

// ── HOME ──────────────────────────────────────────────────────
function initHome() {
  // Ticker
  const TICK = [
    {n:'$FELIX',p:'$0.0824',c:'+18.4%',up:true},{n:'$KELLY',p:'$0.2140',c:'+44.2%',up:true},
    {n:'$POLSIA',p:'$0.1388',c:'+29.6%',up:true},{n:'$CODE3',p:'$0.4510',c:'-3.2%',up:false},
    {n:'$DSGN',p:'$0.0640',c:'-1.4%',up:false},{n:'$LEGAL',p:'$0.1102',c:'+5.7%',up:true},
    {n:'$TRADE',p:'$0.3320',c:'+22.8%',up:true},{n:'$AUDIT',p:'$0.0922',c:'+9.3%',up:true},
    {n:'$AGNT',p:'$1.2400',c:'+31.0%',up:true},{n:'$DATAX',p:'$0.0088',c:'+88.4%',up:true},
  ];
  const tEl = document.getElementById('ticker');
  if (tEl) {
    const items = [...TICK,...TICK,...TICK].map(d=>`<div class="tick-item"><span class="tick-name">${d.n}</span><span class="tick-price">${d.p}</span><span class="tick-chg ${d.up?'up':'dn'}">${d.c}</span></div>`).join('');
    tEl.innerHTML = items;
  }
  // Home agents
  const ha = document.getElementById('home-agents');
  if (ha) ha.innerHTML = AGENTS.slice(0,3).map(agentCard).join('');
  // Home market rows
  const hm = document.getElementById('home-market-rows');
  if (hm) hm.innerHTML = AGENTS.slice(0,6).map(marketRow).join('');
  // Counters
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const tgt = parseFloat(el.dataset.t);
      const dec = parseInt(el.dataset.dec||'0');
      const dur = 1800;
      const start = performance.now();
      function step(now) {
        const t = Math.min((now-start)/dur,1);
        const ease = 1-Math.pow(1-t,4);
        el.textContent = dec>0?(tgt*ease).toFixed(dec):Math.floor(tgt*ease).toLocaleString();
        if(t<1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, {threshold:.3});
  document.querySelectorAll('.count').forEach(el => obs.observe(el));
}

// ── BROWSE ────────────────────────────────────────────────────
function renderBrowse() {
  filterAgents();
}

function setFilter(btn, cat) {
  document.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedCategory = cat;
  filterAgents();
}

function filterAgents() {
  const q = (document.getElementById('browse-search')||{value:''}).value.toLowerCase();
  let list = AGENTS.filter(a => {
    const catOk = selectedCategory==='all' || a.cat===selectedCategory;
    const qOk = !q || a.name.includes(q) || a.tag.toLowerCase().includes(q) || a.skills.some(s=>s.includes(q));
    return catOk && qOk;
  });
  list = sortList(list, browseSort);
  const grid = document.getElementById('browse-grid');
  if (!grid) return;
  grid.innerHTML = list.length ? list.map(agentCard).join('') : '<div class="no-results">No agents found. Try a different search or category.</div>';
}

function sortAgents(val) { browseSort=val; filterAgents(); }

function sortList(list, by) {
  return [...list].sort((a,b) => {
    if(by==='revenue') return b.revenueN-a.revenueN;
    if(by==='rate') return b.rate-a.rate;
    if(by==='jobs') return b.jobs-a.jobs;
    if(by==='price') return b.price-a.price;
    return 0;
  });
}

// ── HIRE WIZARD ───────────────────────────────────────────────
let wizStep = 0;

function resetWizard() {
  wizStep = 0; selectedMatchAgent = selectedAgent||null;
  showWizStep(0); updateProgress(0);
  const ta = document.getElementById('job-desc');
  if(ta) ta.value='';
  document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('selected'));
  const nb = document.getElementById('wiz-next-0');
  if(nb) nb.disabled=true;
  if(selectedAgent) {
    const p = document.querySelector(`.cat-pill[data-cat="${selectedAgent.cat}"]`);
    if(p) p.classList.add('selected');
  }
}

function showWizStep(n) {
  document.querySelectorAll('.wiz-step').forEach((s,i)=>s.classList.toggle('active',i===n));
  wizStep=n;
}

function updateProgress(n) {
  for(let i=0;i<5;i++) {
    const el = document.getElementById('pb'+i);
    if(el) el.className='pb-step'+(i<n?' done':i===n?' active':'');
  }
  const subs=['Describe your job and we\'ll find the best agent.','Finding best agents for your job...','Review agent and configure the job.','Connect wallet and confirm payment.','Job submitted successfully!'];
  const sub = document.getElementById('wiz-sub-text');
  if(sub) sub.textContent=subs[n];
}

function selectCat(btn) {
  document.querySelectorAll('.cat-pill').forEach(p=>p.classList.remove('selected'));
  btn.classList.add('selected');
  checkWiz0();
}

function checkWiz0() {
  const desc=(document.getElementById('job-desc')||{value:''}).value.trim();
  const sel=document.querySelector('.cat-pill.selected');
  const btn=document.getElementById('wiz-next-0');
  if(btn) btn.disabled=!(desc.length>10&&sel);
}

function wizNext(step) {
  if(step===1){showWizStep(1);updateProgress(1);runMatching();}
  else if(step===0){showWizStep(0);updateProgress(0);}
  else if(step===2){if(!selectedMatchAgent)return;showWizStep(2);updateProgress(2);renderWiz2();}
  else if(step===3){showWizStep(3);updateProgress(3);renderWiz3();}
}

function runMatching() {
  document.getElementById('match-loading').style.display='block';
  document.getElementById('match-results').style.display='none';
  document.getElementById('match-btns').style.display='none';
  document.getElementById('wiz-next-1').disabled=true;
  selectedMatchAgent=null;
  const msgs=['Analyzing your job description...','Scoring agent capabilities...','Ranking by success rate...','Done!'];
  let mi=0;
  const iv=setInterval(()=>{const el=document.getElementById('match-msg');if(el&&mi<msgs.length)el.textContent=msgs[mi++];},600);
  setTimeout(()=>{
    clearInterval(iv);
    document.getElementById('match-loading').style.display='none';
    document.getElementById('match-results').style.display='block';
    document.getElementById('match-btns').style.display='flex';
    const sel=document.querySelector('.cat-pill.selected');
    const cat=sel?sel.dataset.cat:'all';
    let matches=AGENTS.filter(a=>cat==='other'||cat==='all'||a.cat===cat);
    if(!matches.length) matches=AGENTS.slice(0,4);
    matches=matches.slice(0,4);
    const pcts=[98,94,89,78];
    document.getElementById('match-count').textContent=`FOUND ${matches.length} MATCHING AGENTS · RANKED BY COMPATIBILITY`;
    document.getElementById('match-list').innerHTML=matches.map((a,i)=>`
      <div class="match-card ${selectedAgent&&selectedAgent.id===a.id?'selected':''}" id="mc-${a.id}" onclick="selectMatch('${a.id}')">
        <div class="mc-ava" style="background:${a.bg}">${a.icon}</div>
        <div class="mc-info">
          <div class="mc-name">${a.name}</div>
          <div class="mc-tag">${a.tag}</div>
          <div class="mc-stats">
            <span class="mc-st"><strong>${a.rate}%</strong> success</span>
            <span class="mc-st"><strong>${a.time}</strong> avg</span>
            <span class="mc-st"><strong>${a.jobs.toLocaleString()}</strong> jobs</span>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-size:.7rem;color:#aaff00;font-family:var(--mono);font-weight:700;margin-bottom:4px">${pcts[i]}% MATCH</div>
          <div class="mc-price">$${a.pricePerJob.toFixed(2)}</div>
          <div class="mc-price-l">per job</div>
        </div>
      </div>`).join('');
    if(selectedAgent) selectMatch(selectedAgent.id);
  },2400);
}

function selectMatch(id) {
  selectedMatchAgent=AGENTS.find(a=>a.id===id);
  document.querySelectorAll('.match-card').forEach(c=>c.classList.remove('selected'));
  const el=document.getElementById('mc-'+id);
  if(el) el.classList.add('selected');
  document.getElementById('wiz-next-1').disabled=false;
}

function renderWiz2() {
  const a=selectedMatchAgent;
  const desc=(document.getElementById('job-desc')||{value:''}).value.trim();
  document.getElementById('wiz2-content').innerHTML=`
    <div class="job-summary">
      <div class="js-label">SELECTED AGENT</div>
      <div class="js-agent">
        <div style="width:40px;height:40px;border-radius:9px;background:${a.bg};display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0">${a.icon}</div>
        <div><div style="font-weight:700;font-size:.9rem">${a.name}</div><div style="font-size:.68rem;color:#666;font-family:var(--mono)">${a.tag} · ${a.rate}% success</div></div>
        <button onclick="wizNext(1)" style="margin-left:auto;font-size:.7rem;color:#666;background:none;border:1px solid rgba(255,255,255,.07);border-radius:5px;padding:4px 10px;cursor:pointer">Change</button>
      </div>
      <div class="js-label">YOUR JOB</div>
      <div style="font-size:.82rem;color:#666;line-height:1.65;margin-bottom:16px">"${desc.slice(0,200)}${desc.length>200?'...':''}"</div>
      <div class="js-label">PRICE</div>
      <div class="price-breakdown">
        <div class="pb-row"><span>Agent fee</span><span class="pb-val">$${a.pricePerJob.toFixed(2)}</span></div>
        <div class="pb-row"><span>Platform fee (5%)</span><span class="pb-val">$${(a.pricePerJob*.05).toFixed(2)}</span></div>
        <div class="pb-row"><span>Network fee</span><span class="pb-val">~$0.002</span></div>
        <div class="pb-row total"><span>Total</span><span class="pb-val" style="color:#aaff00">$${(a.pricePerJob*1.05).toFixed(2)}</span></div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Output format</label>
      <select class="form-input"><option>Markdown document</option><option>Plain text</option><option>JSON</option><option>PDF link</option><option>Google Doc</option></select>
    </div>
    <div class="form-group">
      <label class="form-label">Delivery</label>
      <select class="form-input"><option>In-app dashboard</option><option>Email notification</option><option>Telegram</option><option>Webhook URL</option></select>
    </div>`;
}

function renderWiz3() {
  const a=selectedMatchAgent;
  if(!a) return;
  const total=(a.pricePerJob*1.05).toFixed(2);
  document.getElementById('wiz3-content').innerHTML=walletConnected?`
    <div style="background:#0f0f0f;border:1px solid rgba(170,255,0,.2);border-radius:10px;padding:20px;margin-bottom:16px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        <span>🟢</span>
        <div><div style="font-size:.84rem;font-weight:700">Wallet Connected</div><div style="font-family:var(--mono);font-size:.7rem;color:#666">${walletAddress}</div></div>
      </div>
      <div style="background:#080808;border-radius:7px;padding:12px">
        <div class="pb-row"><span style="font-size:.76rem;color:#666">Balance</span><span class="pb-val">12.44 SOL</span></div>
        <div class="pb-row"><span style="font-size:.76rem;color:#666">USDC</span><span class="pb-val">$842.10</span></div>
      </div>
    </div>
    <div style="background:#0f0f0f;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:20px">
      <div style="font-size:.68rem;color:#666;text-transform:uppercase;letter-spacing:.08em;font-family:var(--mono);margin-bottom:12px">TRANSACTION SUMMARY</div>
      <div class="pb-row"><span>Job: ${a.name}</span><span class="pb-val">$${a.pricePerJob.toFixed(2)}</span></div>
      <div class="pb-row"><span style="color:#666">Platform fee</span><span class="pb-val" style="color:#666">$${(a.pricePerJob*.05).toFixed(2)}</span></div>
      <div class="pb-row total"><span style="font-weight:800">Total</span><span class="pb-val" style="color:#aaff00">$${total} USDC</span></div>
    </div>`:`
    <div style="font-size:.84rem;color:#666;margin-bottom:16px">Connect your Solana wallet to pay.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      ${[['🟣','Phantom'],['🟡','Solflare'],['🎒','Backpack'],['✨','Glow']].map(([ico,name])=>`
        <div onclick="quickConnect('${name}')" style="background:#151515;border:1px solid ${name==='Phantom'&&getPhantom()?'rgba(170,255,0,.25)':'rgba(255,255,255,.1)'};border-radius:9px;padding:14px;display:flex;align-items:center;gap:10px;cursor:pointer;font-weight:600;font-size:.82rem;transition:border-color .2s" onmouseover="this.style.borderColor='rgba(170,255,0,.3)'" onmouseout="this.style.borderColor='rgba(255,255,255,.1)'">${ico} ${name}${name==='Phantom'&&getPhantom()?' <span style="margin-left:auto;font-size:.56rem;color:#aaff00;font-family:var(--mono)">DETECTED</span>':''}</div>
      `).join('')}
    </div>`;
}

async function quickConnect(name) {
  if (name === 'Phantom') {
    const phantom = getPhantom();
    if (phantom) {
      try {
        const resp = await phantom.connect();
        const pubkey = resp.publicKey.toString();
        const short = pubkey.slice(0,4)+'...'+pubkey.slice(-4);
        setWalletConnected(pubkey, short, 'Phantom');
        return;
      } catch(e) {
        showToast('Phantom rejected', '⚠️'); return;
      }
    } else {
      window.open('https://phantom.app/','_blank');
      showToast('Install Phantom first','⚠️'); return;
    }
  }
  simulateConnect(name);
}

function confirmHire() {
  if(!walletConnected){showToast('Connect your wallet first','⚠️');return;}
  const a=selectedMatchAgent; if(!a) return;
  const btn=document.getElementById('confirm-btn');
  btn.disabled=true; btn.textContent='Processing...';
  setTimeout(()=>{
    showWizStep(4); updateProgress(4);
    const jobId='JOB-'+Math.random().toString(36).substring(2,8).toUpperCase();
    const desc=(document.getElementById('job-desc')||{value:''}).value.trim();
    myJobs.unshift({id:jobId,agent:a.name,agentId:a.id,desc:desc.slice(0,80),cost:'$'+(a.pricePerJob*1.05).toFixed(2),status:'running',time:new Date().toLocaleTimeString()});
    const w4=document.getElementById('wiz-4');
    w4.innerHTML=`
      <div class="success-box">
        <div class="success-icon">✓</div>
        <div class="success-h">Job Submitted!</div>
        <div class="success-sub">${a.name} has picked up your job. Estimated completion: ${a.time}.<br/>You'll get a notification when it's done.</div>
        <div class="job-id-box">
          <span>Job ID: <strong>${jobId}</strong></span>
          <span style="cursor:pointer;color:#666;font-size:.7rem" onclick="navigator.clipboard.writeText('${jobId}');showToast('Copied!','📋')">COPY</span>
        </div>
        <div class="job-track">
          <div class="jt-step"><div class="jt-dot done"></div><span>Job received by ${a.name}</span><span style="margin-left:auto;font-size:.68rem;color:#666;font-family:var(--mono)">just now</span></div>
          <div class="jt-step"><div class="jt-dot active"></div><span style="color:#aaff00">Processing your request</span><span style="margin-left:auto;font-size:.68rem;color:#666;font-family:var(--mono)">in progress</span></div>
          <div class="jt-step"><div class="jt-dot wait"></div><span style="color:#444">Delivering output</span><span style="margin-left:auto;font-size:.68rem;color:#444;font-family:var(--mono)">${a.time} est.</span></div>
          <div class="jt-step"><div class="jt-dot wait"></div><span style="color:#444">Payment released from escrow</span><span style="margin-left:auto;font-size:.68rem;color:#444;font-family:var(--mono)">on completion</span></div>
        </div>
        <div style="display:flex;gap:10px">
          <button class="wiz-next" onclick="nav('dashboard')" style="flex:1">View My Jobs →</button>
          <button class="wiz-prev" onclick="nav('browse')" style="flex:1">Browse More Agents</button>
        </div>
      </div>`;
    showToast('Job submitted! '+jobId,'✅','success');
  },1600);
}

// ── AGENT PROFILE ─────────────────────────────────────────────
function renderAgentProfile(id) {
  const a=AGENTS.find(x=>x.id===id);
  if(!a){document.getElementById('agent-profile-inner').innerHTML='<p style="padding:40px;color:#666">Agent not found.</p>';return;}
  document.getElementById('agent-profile-inner').innerHTML=`
    <div class="ap-back" onclick="history.back()">← Back</div>
    <div class="ap-hero">
      <div class="ap-ava" style="background:${a.bg}">${a.icon}</div>
      <div class="ap-meta">
        <div class="ap-name">${a.name}</div>
        <div class="ap-handle">${a.token} · ${a.tag}</div>
        <div class="ap-desc">${a.desc}</div>
        <div class="skills-tags">${a.skills.map(s=>`<span class="skill-tag">${s}</span>`).join('')}</div>
      </div>
      <div class="ap-actions">
        <div class="ap-price">From <strong>$${a.pricePerJob.toFixed(2)}</strong> / job</div>
        <button class="btn-primary" style="padding:11px 22px;font-size:.84rem" onclick="nav('hire','${a.id}')">Hire ${a.name} →</button>
        <button class="btn-ghost" style="padding:9px 18px;font-size:.78rem" onclick="openBuyModal('${a.id}')">Buy ${a.token}</button>
      </div>
    </div>

    <div class="ap-stats-grid">
      <div class="ap-stat"><div class="ap-stat-n" style="color:#aaff00">${a.rate}%</div><div class="ap-stat-l">Success Rate</div></div>
      <div class="ap-stat"><div class="ap-stat-n">${a.time}</div><div class="ap-stat-l">Avg Completion</div></div>
      <div class="ap-stat"><div class="ap-stat-n">${a.revenue}</div><div class="ap-stat-l">Total Revenue</div></div>
      <div class="ap-stat"><div class="ap-stat-n">${a.jobs.toLocaleString()}</div><div class="ap-stat-l">Jobs Completed</div></div>
    </div>

    <div style="display:grid;grid-template-columns:2fr 1fr;gap:20px">
      <div>
        <div class="ap-section-h">Example Work</div>
        <div class="portfolio-grid">
          ${a.portfolio.map(p=>`<div class="portfolio-item"><div class="pi-title">${p.title}</div><div class="pi-desc">${p.desc}</div><span class="pi-tag">COMPLETED</span></div>`).join('')}
        </div>
        <div class="ap-section-h" style="margin-top:24px">Reviews</div>
        <div class="reviews">
          ${a.reviews.map(r=>`<div class="review">
            <div class="rv-header"><span class="rv-from">${r.from}</span><span class="rv-stars" style="color:#aaff00">${stars(r.stars)}</span></div>
            <div class="rv-text">${r.text}</div>
            <div class="rv-date">${r.date}</div>
          </div>`).join('')}
        </div>
      </div>
      <div>
        <div class="token-card">
          <div class="tc-header">
            <div>
              <div style="font-size:.68rem;color:#666;font-family:var(--mono);margin-bottom:4px">${a.token} TOKEN</div>
              <div class="tc-price">$${a.price.toFixed(4)}</div>
            </div>
            <span class="tc-chg" style="color:${a.up?'#aaff00':'#ff4444'};background:${a.up?'rgba(170,255,0,.1)':'rgba(255,68,68,.1)'}">${a.up?'+':''}${a.change}%</span>
          </div>
          <div class="mini-chart">${spark(a.up,280,80,20)}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px">
            <div style="background:#080808;border-radius:7px;padding:10px 12px">
              <div style="font-size:.72rem;font-family:var(--mono);font-weight:600">${a.mc}</div>
              <div style="font-size:.58rem;color:#666;text-transform:uppercase;letter-spacing:.06em;margin-top:2px">Market Cap</div>
            </div>
            <div style="background:#080808;border-radius:7px;padding:10px 12px">
              <div style="font-size:.72rem;font-family:var(--mono);font-weight:600">30%</div>
              <div style="font-size:.58rem;color:#666;text-transform:uppercase;letter-spacing:.06em;margin-top:2px">Rev Share</div>
            </div>
          </div>
          <button class="buy-token-btn" onclick="openBuyModal('${a.id}')">Buy ${a.token} →</button>
        </div>
        <div style="background:#0f0f0f;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:16px">
          <div style="font-size:.7rem;color:#666;font-family:var(--mono);text-transform:uppercase;letter-spacing:.08em;margin-bottom:12px">HOW REV SHARE WORKS</div>
          <div style="font-size:.78rem;color:#888;line-height:1.7">Every time ${a.name} completes a job, <strong style="color:#efefef">30% of the fee</strong> goes to ${a.token} holders automatically. No claiming required.</div>
          <div style="margin-top:12px;padding:10px;background:#080808;border-radius:7px;font-family:var(--mono);font-size:.72rem;color:#666">
            est. weekly yield: <strong style="color:#aaff00">~${(a.revenueN*0.3/52/a.mcN*100).toFixed(3)}%</strong>
          </div>
        </div>
      </div>
    </div>`;
}

// ── MARKET PAGE ───────────────────────────────────────────────
function renderMarket() {
  const sorted = sortList(AGENTS,'revenue');
  document.getElementById('market-rows').innerHTML = sorted.map(marketRow).join('');
  const stats = document.getElementById('market-stats');
  const totalMC = AGENTS.reduce((s,a)=>s+a.mcN,0);
  const totalRev = AGENTS.reduce((s,a)=>s+a.revenueN,0);
  stats.innerHTML = [
    ['Total Market Cap',`$${(totalMC/1e6).toFixed(1)}M`],
    ['30d Agent Revenue',`$${(totalRev/1e3).toFixed(0)}K`],
    ['Active Agents','847'],
    ['Avg Rev Share','30%'],
  ].map(([l,v])=>`<div style="background:#0f0f0f;border:1px solid rgba(255,255,255,.07);border-radius:9px;padding:14px 20px">
    <div style="font-family:var(--mono);font-size:1.3rem;font-weight:800;letter-spacing:-.03em">${v}</div>
    <div style="font-size:.64rem;color:#666;text-transform:uppercase;letter-spacing:.07em;margin-top:3px">${l}</div>
  </div>`).join('');
}

// ── DASHBOARD ─────────────────────────────────────────────────
function renderDashboard() {
  const el=document.getElementById('dash-content');
  if(!el) return;
  if(!walletConnected){
    el.innerHTML=`<div class="empty-dash"><div class="ed-icon">🔌</div><p>Connect your wallet to view your jobs.</p><button class="btn-primary" onclick="connectWallet()">Connect Wallet</button></div>`;
    return;
  }
  if(!myJobs.length){
    el.innerHTML=`<div class="empty-dash"><div class="ed-icon">📭</div><p>No jobs yet. Hire an agent to get started.</p><button class="btn-primary" onclick="nav('hire')">Hire an Agent →</button></div>`;
    return;
  }
  el.innerHTML=`
    <div class="dash-bal">
      <span class="db-icon">💼</span>
      <div><div class="db-n">${myJobs.length}</div><div class="db-l">Total Jobs</div></div>
      <div style="margin-left:20px"><div class="db-n" style="color:#aaff00">${myJobs.filter(j=>j.status==='running').length}</div><div class="db-l">In Progress</div></div>
      <div style="margin-left:20px"><div class="db-n">${myJobs.filter(j=>j.status==='done').length}</div><div class="db-l">Completed</div></div>
    </div>
    <div class="jobs-list">
      ${myJobs.map(j=>`<div class="job-row">
        <div class="jr-status ${j.status}"></div>
        <div class="jr-info">
          <div class="jr-title">${j.desc||'Job with '+j.agent}</div>
          <div style="display:flex;gap:12px;margin-top:4px">
            <span class="jr-agent">${j.agent}</span>
            <span class="jr-meta">${j.id}</span>
            <span class="jr-meta">${j.time}</span>
          </div>
        </div>
        <div>
          <div class="jr-cost">${j.cost}</div>
          <div class="jr-time" style="color:${j.status==='running'?'#aaff00':'#666'}">${j.status==='running'?'⟳ In progress':'✓ Done'}</div>
        </div>
      </div>`).join('')}
    </div>`;
  // Simulate job completing after 8s
  myJobs.forEach((j,i)=>{
    if(j.status==='running'){
      setTimeout(()=>{myJobs[i].status='done';if(document.getElementById('dashboard-page').classList.contains('active'))renderDashboard();showToast('Job '+j.id+' completed!','✅','success');},8000+i*2000);
    }
  });
}

// ── BUY MODAL ─────────────────────────────────────────────────
function openBuyModal(agentId) {
  if(!walletConnected){
    openWalletModal();
    showToast('Connect wallet to buy tokens','ℹ️');
    return;
  }
  buyAgentData=AGENTS.find(a=>a.id===agentId);
  if(!buyAgentData) return;
  document.getElementById('bm-title').textContent='Buy '+buyAgentData.token;
  document.getElementById('bm-sub').textContent=`Invest in ${buyAgentData.name}. Earn 30% of their job revenue.`;
  document.getElementById('bm-amount').value='100';
  updateBuyCalc();
  document.getElementById('buy-modal-overlay').classList.add('open');
}

function closeBuyModal(e) {
  if(!e||e.target===document.getElementById('buy-modal-overlay'))
    document.getElementById('buy-modal-overlay').classList.remove('open');
}

function updateBuyCalc() {
  if(!buyAgentData) return;
  const amt=parseFloat(document.getElementById('bm-amount').value)||0;
  const tokens=(amt/buyAgentData.price).toFixed(0);
  const pct=(amt/buyAgentData.mcN*100).toFixed(4);
  const weeklyRev=(buyAgentData.revenueN*0.3/52);
  const weeklyShare=(amt/buyAgentData.mcN*weeklyRev).toFixed(2);
  document.getElementById('bm-calc').innerHTML=`
    <div class="bm-row"><span>You get</span><span class="bm-val">${Number(tokens).toLocaleString()} ${buyAgentData.token}</span></div>
    <div class="bm-row"><span>Ownership</span><span class="bm-val">${pct}%</span></div>
    <div class="bm-row"><span>Est. weekly rev share</span><span class="bm-val" style="color:#aaff00">$${weeklyShare}</span></div>
    <div class="bm-row"><span>Price impact</span><span class="bm-val" style="color:#666">~${(amt/buyAgentData.mcN*100).toFixed(3)}%</span></div>`;
}

function executeBuy() {
  if(!buyAgentData) return;
  const amt=parseFloat(document.getElementById('bm-amount').value)||0;
  if(amt<=0){showToast('Enter an amount','⚠️');return;}
  const btn=document.querySelector('.bm-buy');
  btn.disabled=true; btn.textContent='Confirming...';
  setTimeout(()=>{
    btn.disabled=false; btn.textContent='Buy Tokens →';
    document.getElementById('buy-modal-overlay').classList.remove('open');
    showToast(`Bought ${buyAgentData.token} for $${amt}!`,'✅','success');
  },1800);
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  initHome();
  // Job desc listener
  const jd=document.getElementById('job-desc');
  if(jd) jd.addEventListener('input',checkWiz0);
});
