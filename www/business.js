/* ==========================================================================
   AuraBusiness — Standalone Global Business App
   Modes: Freelancer / Business | Tradie / Contractor | Uber / Rideshare / Gig
   25 Countries + 16 Languages via AuraGlobal + BYOK Gemini API Key ($0 cost)
   ========================================================================== */
(function () {
  'use strict';

  // Bridge Google OAuth callback from system browser back into standalone AuraBusiness Android app
  if (
    window.location.search.includes('app_auth=1') &&
    (window.location.hash.includes('access_token=') || window.location.search.includes('code='))
  ) {
    window.location.replace('app.aurabusiness.global://auth-callback' + window.location.search + window.location.hash);
    return;
  }

  const SUPABASE_URL = 'https://zhpypstnadeqqhffkehl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_u92G31bcbp32yJPkVpE2-Q_FAWo3aNX';
  const abSupabase = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  const STORE_KEY = 'aurabusiness_data_v1';
  const MODE_KEY = 'aurabusiness_mode_v1';
  const THEME_KEY = 'aurabusiness_theme_v1';
  const SCALE_KEY = 'aurabusiness_scale_v1';
  const ACCENT_KEY = 'aurabusiness_accent_v1';
  const VIP_KEY = 'aurabusiness_vip_v1';
  const USER_EMAIL_KEY = 'aurabusiness_user_email_v1';
  const GEMINI_KEY = 'aurabusiness_gemini_key_v1';
  const LOGO_KEY = 'aurabusiness_logo_v1';

  // LIVE Stripe Payment Links — Annual ($10 USD/yr) & Lifetime ($20 USD)
  const STRIPE_LINKS = {
    yearly: 'https://buy.stripe.com/28E6oJeAk4aF0OaauEes00k',   // $10 USD / year
    lifetime: 'https://buy.stripe.com/fZu14pbo836B40m1Y8es00l'  // $20 USD Lifetime
  };

  const $ = (id) => document.getElementById(id);
  const G = () => window.AuraGlobal;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const today = () => (G() && G().todayLocal ? G().todayLocal() : new Date().toISOString().slice(0, 10));
  const fmt = (n) => (G() ? G().formatMoney(Number(n) || 0) : `$${(Number(n) || 0).toFixed(2)}`);

  function seedData(c) {
    const sc = (usd) => (G() ? G().scaleFromUsd(usd, c) : usd);
    const m = (c && c.sampleMerchants) || ['Supermarket', 'Online Store', 'Fuel Station', 'Hardware Store', 'Cafe'];
    return {
      seedCountry: c.code,
      customized: false,
      biz: {
        name: `${c.name} Business Services`,
        taxId: c.bizIdPlaceholder || '',
        contact: 'hello@yourbusiness.com',
        payment: c.paymentPlaceholder || '',
        rate: sc(65)
      },
      invoices: [
        { id: 'INV-1001', client: 'Alex Rivera', address: c.name, date: today(), dueDays: 7, status: 'paid', includeTax: true, notes: 'Professional services completed.', items: [{ desc: 'Consultation & Service', qty: 4, rate: sc(65) }] },
        { id: 'INV-1002', client: 'Harbour Studio', address: c.name, date: today(), dueDays: 14, status: 'unpaid', includeTax: true, notes: 'Project milestone delivery.', items: [{ desc: 'Project Setup', qty: 1, rate: sc(420) }] }
      ],
      clients: [
        { id: 'c1', name: 'Alex Rivera', email: 'alex@example.com', phone: '', address: c.name, rate: sc(65), taxId: '' },
        { id: 'c2', name: 'Harbour Studio', email: 'billing@harbour.example', phone: '', address: c.name, rate: sc(80), taxId: '' }
      ],
      receipts: [
        { id: 'r1', merchant: m[3] || 'Hardware Store', amount: sc(55), date: today(), category: 'Tools & Materials', hasTax: true, img: '' },
        { id: 'r2', merchant: m[2] || 'Fuel Station', amount: sc(38), date: today(), category: 'Vehicle & Fuel', hasTax: true, img: '' }
      ],
      trips: [
        { id: 't1', date: today(), purpose: 'Client Site Visit', dist: 24 }
      ],
      ledger: [
        { id: 'l1', date: today(), desc: 'INV-1001 — Alex Rivera', category: 'Client Revenue', amount: sc(260) },
        { id: 'l2', date: today(), desc: m[3] || 'Tools & Supplies', category: 'Tools & Materials', amount: -sc(55) },
        { id: 'l3', date: today(), desc: m[2] || 'Fuel Station', category: 'Vehicle & Fuel', amount: -sc(38) }
      ],
      draftInv: {
        num: 'INV-1003',
        docType: 'invoice',
        client: 'Valued Client',
        address: c.name,
        dueDays: 7,
        includeTax: true,
        taxMode: 'exclusive',
        discountPct: 0,
        depositPaid: 0,
        theme: 'nordic-blue',
        scope: 'All materials, labour & standard warranty included.',
        notes: 'Thank you for your business.',
        items: [{ desc: 'Service / Labour', qty: 2, rate: sc(65) }]
      }
    };
  }

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (saved && saved.biz && Array.isArray(saved.ledger)) return saved;
    } catch (_) {}
    const fresh = seedData(G().getActiveCountry());
    saveData(fresh);
    return fresh;
  }

  function saveData(d) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (_) {}
  }

  let data = loadData();
  let activeTab = 'dashboard';
  let activeMode = localStorage.getItem(MODE_KEY) || 'freelancer';
  let timerSec = 0;
  let timerHandle = null;
  let gpsWatch = null;
  let gpsLast = null;
  let gpsDist = 0;

  function calcMetrics() {
    const c = G().getActiveCountry();
    const rev = data.ledger.filter((x) => x.amount > 0).reduce((s, x) => s + Number(x.amount), 0);
    const exp = data.ledger.filter((x) => x.amount < 0).reduce((s, x) => s + Math.abs(Number(x.amount)), 0);
    const profit = Math.max(0, rev - exp);
    const taxRate = Number(c.taxRate) || 0;
    const taxDiv = taxRate > 0 ? taxRate / (100 + taxRate) : 0;
    const taxCollected = rev * taxDiv;
    const taxCredits = exp * taxDiv;
    const netTax = Math.max(0, taxCollected - taxCredits);
    const incTax = profit * ((Number(c.incomeTaxEstRate) || 0) / 100);
    const retReserve = profit * ((Number(c.retirementRate) || 0) / 100);
    const safeToSpend = Math.max(0, rev - exp - netTax - incTax - retReserve);
    return { c, rev, exp, profit, taxCollected, taxCredits, netTax, incTax, retReserve, safeToSpend };
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.nav-item, .m-nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
    renderActiveTab();
  }

  const AB_I18N = {
    dashboard: { en:'Dashboard & Tax Vault', fa:'داشبورد و صندوق مالیات', ar:'لوحة التحكم والضرائب', hi:'डैशबोर्ड और टैक्स वॉल्ट', id:'Beranda & Tabungan Pajak', de:'Dashboard & Steuern', fr:'Tableau de bord', es:'Panel e Impuestos', it:'Dashboard e Tasse', pt:'Painel e Impostos', tr:'Panel ve Vergi Kasası', zh:'仪表板与税务', ja:'ダッシュボード', ko:'대시보드 및 세금', vi:'Tổng quan & Thuế', ru:'Обзор и налоги' },
    invoices: { en:'Invoices & Quotes', fa:'فاکتور و پیش‌فاکتور', ar:'الفواتير وعروض الأسعار', hi:'इनवॉइस और कोट्स', id:'Faktur & Penawaran', de:'Rechnungen & Angebote', fr:'Factures & Devis', es:'Facturas y Presupuestos', it:'Fatture e Preventivi', pt:'Faturas e Orçamentos', tr:'Faturalar ve Teklifler', zh:'发票与报价单', ja:'請求書・見積書', ko:'청구서 및 견적서', vi:'Hóa đơn & Báo giá', ru:'Счета и сметы' },
    ndis: { en:'NDIS & Care Shifts', fa:'شیفت NDIS و مراقبت', ar:'نوبات الرعاية و NDIS', hi:'NDIS और केयर शिफ्ट', id:'Shift Care & NDIS', de:'Pflege- & NDIS-Schichten', fr:'Gardes & Soins NDIS', es:'Turnos NDIS y Cuidado', it:'Turni Assistenza NDIS', pt:'Turnos NDIS e Cuidados', tr:'NDIS ve Bakım Vardiyası', zh:'NDIS 与护理排班', ja:'NDIS・介護シフト', ko:'NDIS 및 케어 근무', vi:'Ca chăm sóc & NDIS', ru:'Смены NDIS и уход' },
    crm: { en:'Clients & Timer', fa:'مشتریان و تایمر کار', ar:'العملاء والمؤقت', hi:'ग्राहक और टाइमर', id:'Klien & Timer', de:'Kunden & Timer', fr:'Clients & Chrono', es:'Clientes y Cronómetro', it:'Clienti e Timer', pt:'Clientes e Timer', tr:'Müşteriler ve Sayaç', zh:'客户与计时器', ja:'顧客・タイマー', ko:'고객 및 타이머', vi:'Khách hàng & Hẹn giờ', ru:'Клиенты и таймер' },
    receipts: { en:'Receipts & OCR', fa:'رسیدها و اسکن OCR', ar:'الإيصالات ومسح OCR', hi:'रसीदें और OCR', id:'Struk & OCR', de:'Belege & OCR', fr:'Reçus & OCR', es:'Recibos y OCR', it:'Ricevute e OCR', pt:'Recibos e OCR', tr:'Fişler ve OCR', zh:'收据与OCR扫描', ja:'領収書・OCR', ko:'영수증 및 OCR', vi:'Hóa đơn & OCR', ru:'Чеки и OCR' },
    gig: { en:'Uber / DiDi & GPS', fa:'اوبر، دیدی و GPS', ar:'أوبر والرحلات و GPS', hi:'उबर / राइडशेयर और GPS', id:'Driver & Log GPS', de:'Fahrtenbuch & GPS', fr:'VTC & GPS', es:'Uber / Viajes y GPS', it:'Corse & GPS', pt:'Uber / Corridas e GPS', tr:'Sürücü ve GPS', zh:'网约车与GPS记录', ja:'配車・GPS記録', ko:'운행 및 GPS 기록', vi:'Tài xế & Nhật ký GPS', ru:'Поездки и GPS' },
    reconcile: { en:'Bank Reconcile', fa:'تطبیق بانکی ۱-کلیک', ar:'مطابقة البنك بنقرة', hi:'बैंक रीकंसाइल', id:'Rekonsiliasi Bank', de:'Bankabgleich', fr:'Rapprochement Bancaire', es:'Conciliación Bancaria', it:'Riconciliazione Bancaria', pt:'Conciliação Bancária', tr:'Banka Mutabakatı', zh:'银行一键对账', ja:'銀行照合', ko:'은행 거래 대조', vi:'Đối soát ngân hàng', ru:'Сверка с банком' },
    toolkit: { en:'Global Tax Toolkit', fa:'ابزارک مالیاتی و WFH', ar:'أدوات الضرائب و WFH', hi:'ग्लोबल टैक्स टूलकिट', id:'Toolkit Pajak & WFH', de:'Steuer-Toolkit & WFH', fr:'Outils Fiscaux & WFH', es:'Kit Fiscal y Teletrabajo', it:'Toolkit Fiscale e WFH', pt:'Kit Fiscal e Home Office', tr:'Vergi Araçları ve WFH', zh:'全球税务工具箱', ja:'税務ツールキット', ko:'글로벌 세무 툴킷', vi:'Bộ công cụ Thuế & WFH', ru:'Налоговый инструментарий' },
    ledger: { en:'Business Ledger & CSV', fa:'دفتر کل و ورود CSV', ar:'دفتر الأعمال و CSV', hi:'बिज़नेस लेजर और CSV', id:'Buku Kas & CSV', de:'Buchhaltung & CSV', fr:'Grand livre & CSV', es:'Libro y CSV', it:'Registro e CSV', pt:'Livro Caixa e CSV', tr:'Defter ve CSV', zh:'商业总账与CSV', ja:'帳簿・CSV', ko:'비즈니스 장부 및 CSV', vi:'Sổ cái & CSV', ru:'Учёт и CSV' },
    tax: { en:'Tax & P&L Pack', fa:'گزارش مالیات و سود/زیان', ar:'تقرير الضرائب والأرباح', hi:'टैक्स और P&L पैक', id:'Laporan Pajak & Laba', de:'Steuer- & GuV-Paket', fr:'Pack Fiscal & Bilan', es:'Informe Fiscal y PyG', it:'Report Fiscale e Utili', pt:'Relatório Fiscal e DRE', tr:'Vergi ve Kâr/Zarar', zh:'税务与损益包', ja:'税金・損益レポート', ko:'세무 및 손익 리포트', vi:'Báo cáo Thuế & Lãi/Lỗ', ru:'Налоги и отчёт' },
    settings: { en:'Settings & AI Key', fa:'تنظیمات و کلید AI', ar:'الإعدادات ومفتاح AI', hi:'सेटिंग्स और AI कुंजी', id:'Pengaturan & Kunci AI', de:'Einstellungen & AI', fr:'Paramètres & Clé IA', es:'Ajustes y Clave IA', it:'Impostazioni e AI', pt:'Ajustes e Chave IA', tr:'Ayarlar ve AI Anahtarı', zh:'设置与AI密钥', ja:'設定・AIキー', ko:'설정 및 AI 키', vi:'Cài đặt & Khóa AI', ru:'Настройки и AI' }
  };

  function applyHeader() {
    const c = G().getActiveCountry();
    const lang = localStorage.getItem('aurastock_lang') || 'en';
    document.body.classList.toggle('rtl', lang === 'fa' || lang === 'ar');
    if ($('ab-lang-select')) $('ab-lang-select').value = lang;
    if ($('ab-country-btn')) $('ab-country-btn').textContent = `${c.flag} ${c.code} · ${c.currency}`;
    if ($('ab-brand-sub')) $('ab-brand-sub').textContent = `${c.name} · ${c.taxName} ${c.taxRate}%`;

    document.querySelectorAll('#ab-nav .nav-item').forEach((li) => {
      const k = li.dataset.tab;
      const sp = li.querySelector('span');
      if (sp && AB_I18N[k]) sp.textContent = AB_I18N[k][lang] || AB_I18N[k].en;
    });

    const modeTitles = {
      tradie: ['🔧 Tradie & Contractor Hub', `Quotes, 12-Theme Invoices, Presets, Materials & ${c.taxAuthority}`],
      uber: ['🚗 Uber / DiDi / Rideshare Hub', `Quarterly ${c.taxName}, Real GPS (${c.mileageUnit}) & Fuel Credits`],
      freelancer: ['💼 Freelancer & Gig Business Hub', `Voice Invoices, CRM, Live Timer & ${c.taxAuthority} ${c.taxName}`],
      ndis: ['🩺 NDIS & Care Support Hub', `${c.code === 'AU' ? '2025–26 NDIS Price Guide, Cap Guard & PRODA CSV' : `Care Shifts, Travel (${c.mileageUnit}) & Shift Notes`}`],
      ecommerce: ['🛒 E-Commerce & Retail Hub', `Sales, Receipts OCR, Bank Reconcile & ${c.taxAuthority} ${c.taxName}`],
      creator: ['🎬 Creator & Home Services Hub', `Brand Quotes, Deposits, WFH Diary & ${c.taxAuthority} Tax`]
    };
    const [t, s] = modeTitles[activeMode] || modeTitles.freelancer;
    if ($('ab-page-title')) $('ab-page-title').textContent = t;
    if ($('ab-page-sub')) $('ab-page-sub').textContent = s;

    document.querySelectorAll('.mode-btn, .m-mode-chip').forEach((b) => b.classList.toggle('active', b.dataset.mode === activeMode));
  }

  function renderActiveTab() {
    const c = G().getActiveCountry();
    if (activeTab === 'dashboard') renderDashboard();
    else if (activeTab === 'invoices') renderInvoices();
    else if (activeTab === 'ndis' && window.AuraBusinessExtras) window.AuraBusinessExtras.renderNdisTab($('tab-ndis'), window.AuraBusinessAPI);
    else if (activeTab === 'crm') renderCrm();
    else if (activeTab === 'receipts') renderReceipts();
    else if (activeTab === 'gig') renderGig();
    else if (activeTab === 'reconcile' && window.AuraBusinessExtras) window.AuraBusinessExtras.renderReconcileTab($('tab-reconcile'), window.AuraBusinessAPI);
    else if (activeTab === 'toolkit' && window.AuraBusinessExtras) window.AuraBusinessExtras.renderToolkitTab($('tab-toolkit'));
    else if (activeTab === 'ledger') renderLedger();
    else if (activeTab === 'tax') renderTax();
    else if (activeTab === 'settings') renderSettings();
    applyHeader();
    if (c.useJalali && $('ab-brand-sub')) {
      $('ab-brand-sub').textContent += ` · ${G().toJalali(today())}`;
    }
  }

  // --- DASHBOARD & AUTO-TAX VAULT ---
  function renderDashboard() {
    const m = calcMetrics();
    const unpaid = data.invoices.filter((i) => i.status !== 'paid').length;
    const totalDist = data.trips.reduce((s, t) => s + (Number(t.dist) || 0), 0);
    const el = $('tab-dashboard');
    el.innerHTML = `
      <div class="grid-4">
        <div class="card">
          <div class="sub">SAFE-TO-SPEND</div>
          <div class="kpi-val green">${esc(fmt(m.safeToSpend))}</div>
          <div class="sub">After ${esc(m.c.taxAuthority)} &amp; ${esc(m.c.retirementShort)}</div>
        </div>
        <div class="card">
          <div class="sub">REVENUE</div>
          <div class="kpi-val blue">${esc(fmt(m.rev))}</div>
          <div class="sub">${data.invoices.length} invoices (${unpaid} unpaid)</div>
        </div>
        <div class="card">
          <div class="sub">EXPENSES</div>
          <div class="kpi-val red">${esc(fmt(m.exp))}</div>
          <div class="sub">${data.receipts.length} receipts logged</div>
        </div>
        <div class="card">
          <div class="sub">${esc(m.c.taxName)} (${m.c.taxRate}%) RESERVE</div>
          <div class="kpi-val amber">${esc(fmt(m.netTax))}</div>
          <div class="sub">Income Tax Est: ${esc(fmt(m.incTax))} (${m.c.incomeTaxEstRate}%)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>⚡ All Business Modules</h3>
          <p class="sub">1-tap jump to every tool — Invoices, NDIS/Care, Uber/GPS, Receipts OCR, Bank Reconcile &amp; Tax Toolkit.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn primary" data-jump="invoices">🎙️ Invoices &amp; Quotes</button>
            <button type="button" class="btn" data-jump="ndis">🩺 NDIS / Care Shifts</button>
            <button type="button" class="btn" data-jump="gig">🚗 Uber / DiDi &amp; GPS</button>
            <button type="button" class="btn" data-jump="receipts">📸 Receipts &amp; OCR</button>
            <button type="button" class="btn" data-jump="reconcile">⚡ Bank Reconcile</button>
            <button type="button" class="btn" data-jump="toolkit">🧰 WFH &amp; Tax Toolkit</button>
            <button type="button" class="btn" data-jump="crm">👥 Clients &amp; Timer</button>
            <button type="button" class="btn" data-jump="ledger">💸 Ledger &amp; CSV</button>
            <button type="button" class="btn" data-jump="tax">🧾 Tax &amp; P&amp;L Pack</button>
          </div>
        </div>
        <div class="card">
          <h3>📊 Snapshot (${esc(m.c.flag)} ${esc(m.c.name)})</h3>
          <div class="row-item"><span>Net Profit (Before Tax)</span><strong class="amt green">${esc(fmt(m.profit))}</strong></div>
          <div class="row-item"><span>${esc(m.c.retirementName)} (${m.c.retirementRate}%)</span><strong class="amt blue">${esc(fmt(m.retReserve))}</strong></div>
          <div class="row-item"><span>Vehicle Logbook (${totalDist.toFixed(1)} ${esc(m.c.mileageUnit)})</span><strong class="amt">${esc(fmt(totalDist * m.c.mileageRate))}</strong></div>
        </div>
      </div>
    `;
    el.querySelectorAll('[data-jump]').forEach((b) => { b.onclick = () => switchTab(b.dataset.jump); });
  }

  // --- VOICE-TO-INVOICE & 12-THEME A4 STUDIO ---
  const INVOICE_THEMES = [
    { id: 'obsidian-gold', label: 'Obsidian Gold', bg: '#0f172a', accent: '#eab308' },
    { id: 'nordic-blue', label: 'Nordic Blue', bg: '#1e3a8a', accent: '#3b82f6' },
    { id: 'forest-sage', label: 'Forest Sage', bg: '#064e3b', accent: '#10b981' },
    { id: 'warm-terracotta', label: 'Terracotta', bg: '#9a3412', accent: '#f97316' },
    { id: 'pure-teal', label: 'Pure Teal', bg: '#115e59', accent: '#14b8a6' },
    { id: 'editorial-mono', label: 'Editorial Mono', bg: '#18181b', accent: '#71717a' },
    { id: 'soft-amber', label: 'Soft Amber', bg: '#fef3c7', accent: '#d97706' },
    { id: 'soft-sky', label: 'Soft Sky', bg: '#e0f2fe', accent: '#0284c7' },
    { id: 'soft-sage', label: 'Soft Sage', bg: '#ecfdf5', accent: '#059669' },
    { id: 'soft-rose', label: 'Soft Rose', bg: '#ffe4e6', accent: '#e11d48' },
    { id: 'soft-lavender', label: 'Soft Lavender', bg: '#f3e8ff', accent: '#9333ea' },
    { id: 'soft-sand', label: 'Soft Sand', bg: '#f5f5f4', accent: '#78716c' }
  ];
  const LEGACY_THEME_MAP = { ocean: 'nordic-blue', slate: 'editorial-mono', emerald: 'forest-sage', gold: 'obsidian-gold' };

  const INDUSTRY_PRESETS = {
    electrical: { label: '⚡ Electrical', items: [{ desc: 'Switchboard Safety Inspection & Testing', qty: 2, usd: 95 }, { desc: 'RCD Safety Switch & Cabling Materials', qty: 1, usd: 145 }] },
    carpentry: { label: '🪚 Carpentry', items: [{ desc: 'Custom Timber Framing & Decking Labour', qty: 6, usd: 85 }, { desc: 'Treated Pine Timber & Fasteners', qty: 1, usd: 320 }] },
    plumbing: { label: '🔧 Plumbing', items: [{ desc: 'Emergency Leak Repair & Pressure Test', qty: 2, usd: 105 }, { desc: 'Copper Fittings & Flexi Hoses', qty: 1, usd: 85 }] },
    landscaping: { label: '🌿 Landscaping', items: [{ desc: 'Garden Clean-Up, Mulching & Pruning', qty: 4, usd: 75 }, { desc: 'Organic Mulch & Green Waste Disposal', qty: 1, usd: 110 }] },
    cleaning: { label: '✨ Cleaning', items: [{ desc: 'End-of-Lease / Deep Commercial Clean', qty: 5, usd: 55 }, { desc: 'Carpet Steam Cleaning (3 Rooms)', qty: 1, usd: 120 }] },
    creative: { label: '🎨 Creative Studio', items: [{ desc: 'Brand Identity & Web UI Design Sprint', qty: 1, usd: 850 }, { desc: 'Social Media Launch Asset Pack', qty: 1, usd: 280 }] }
  };

  function calcDraftTotals(d, c) {
    const rawSub = (d.items || []).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
    const discPct = Math.max(0, Math.min(100, Number(d.discountPct) || 0));
    const discount = rawSub * (discPct / 100);
    const afterDisc = Math.max(0, rawSub - discount);
    const rate = Number(c.taxRate) || 0;
    let sub = afterDisc, tax = 0, total = afterDisc;
    if (d.includeTax && rate > 0) {
      if (d.taxMode === 'inclusive') {
        tax = afterDisc * (rate / (100 + rate));
        sub = afterDisc - tax;
        total = afterDisc;
      } else {
        tax = afterDisc * (rate / 100);
        sub = afterDisc;
        total = afterDisc + tax;
      }
    }
    const deposit = Math.max(0, Number(d.depositPaid) || 0);
    const balance = Math.max(0, total - deposit);
    return { rawSub, discPct, discount, sub, tax, total, deposit, balance, rate };
  }

  let lastCsvMsg = '';
  function buildInvoicePreviewHtml(d, c, logo) {
    const themeId = LEGACY_THEME_MAP[d.theme] || d.theme || 'nordic-blue';
    const tot = calcDraftTotals(d, c);
    const isQuote = d.docType === 'quote';
    const heading = isQuote ? 'QUOTE' : (d.includeTax ? 'TAX INVOICE' : 'INVOICE');
    const dueDt = new Date(Date.now() + (Number(d.dueDays) || 7) * 86400000).toISOString().slice(0, 10);
    return `
      <div class="inv-sheet theme-${esc(themeId)}">
        <div class="inv-head">
          <div>
            ${logo ? `<img src="${logo}" alt="Logo" style="max-height:46px;margin-bottom:6px;display:block;border-radius:6px;" />` : ''}
            <h2 style="margin:0;">${esc(data.biz.name)}</h2>
            <div style="font-size:0.78rem;opacity:0.85;">${esc(c.bizIdLabel.split('(')[0])}: ${esc(data.biz.taxId || '—')}</div>
            <div style="font-size:0.78rem;opacity:0.85;">${esc(data.biz.contact)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.35rem;font-weight:900;letter-spacing:0.03em;">${heading}</div>
            <div style="font-size:0.84rem;"><strong>${esc(d.num)}</strong></div>
            <div style="font-size:0.74rem;opacity:0.85;">Date: ${esc(G().formatDisplayDate(today()))}</div>
            <div style="font-size:0.74rem;opacity:0.85;">${isQuote ? 'Valid Until' : 'Due'}: ${esc(G().formatDisplayDate(dueDt))}</div>
          </div>
        </div>
        <div style="margin-bottom:10px;">
          <div style="font-size:0.72rem;text-transform:uppercase;color:#64748b;font-weight:700;">${isQuote ? 'Prepared For' : 'Bill To'}</div>
          <strong>${esc(d.client)}</strong>
          <div style="font-size:0.78rem;color:#475569;">${esc(d.address)}</div>
        </div>
        ${d.scope ? `<div class="inv-scope-box"><strong>Scope of Work:</strong> ${esc(d.scope)}</div>` : ''}
        <table class="inv-table">
          <thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
          <tbody>
            ${d.items.map((it) => `<tr><td>${esc(it.desc)}</td><td class="num">${it.qty}</td><td class="num">${esc(fmt(it.rate))}</td><td class="num">${esc(fmt((Number(it.qty) || 0) * (Number(it.rate) || 0)))}</td></tr>`).join('')}
          </tbody>
        </table>
        <div class="inv-totals">
          <div class="inv-tot-row"><span>Subtotal</span><span>${esc(fmt(tot.sub))}</span></div>
          ${tot.discount > 0 ? `<div class="inv-tot-row"><span>Discount (${tot.discPct}%)</span><span>-${esc(fmt(tot.discount))}</span></div>` : ''}
          ${d.includeTax ? `<div class="inv-tot-row"><span>${esc(c.taxName)} (${tot.rate}% ${d.taxMode === 'inclusive' ? 'Incl.' : 'Excl.'})</span><span>${esc(fmt(tot.tax))}</span></div>` : ''}
          <div class="inv-tot-row grand"><span>Total (${esc(c.currency)})</span><span>${esc(fmt(tot.total))}</span></div>
          ${tot.deposit > 0 ? `<div class="inv-tot-row"><span>Deposit Paid</span><span>-${esc(fmt(tot.deposit))}</span></div><div class="inv-tot-row grand"><span>Balance Due</span><span>${esc(fmt(tot.balance))}</span></div>` : ''}
        </div>
        <div style="margin-top:16px;padding-top:10px;border-top:1px solid #e2e8f0;font-size:0.78rem;color:#475569;">
          <strong>Payment:</strong> ${esc(data.biz.payment || c.paymentLabel)} · Ref: ${esc(d.num)}
        </div>
      </div>`;
  }

  function renderInvoices() {
    const c = G().getActiveCountry();
    const d = data.draftInv;
    if (LEGACY_THEME_MAP[d.theme]) d.theme = LEGACY_THEME_MAP[d.theme];
    if (!d.docType) d.docType = 'invoice';
    if (!d.taxMode) d.taxMode = 'exclusive';
    const logo = localStorage.getItem(LOGO_KEY) || '';
    const el = $('tab-invoices');

    el.innerHTML = `
      <div class="grid-2">
        <div class="card no-print">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
            <h3 style="margin:0;">🎙️ Voice-to-Invoice &amp; Quote Studio</h3>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn sm ${d.docType === 'invoice' ? 'primary' : ''}" id="inv-doc-inv">Invoice</button>
              <button type="button" class="btn sm ${d.docType === 'quote' ? 'primary' : ''}" id="inv-doc-quo">Quote</button>
              <button type="button" class="btn sm primary" id="inv-mic-btn">🎙️ Speak</button>
            </div>
          </div>
          <input type="text" dir="auto" id="inv-voice-txt" class="input" placeholder="e.g. 3 hours electrical repair at 85 for Sarah" />
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
            <button type="button" class="btn sm" id="inv-parse-btn">Parse Voice</button>
            ${Object.entries(INDUSTRY_PRESETS).map(([k, p]) => `<button type="button" class="btn sm" data-preset="${k}">${p.label}</button>`).join('')}
          </div>

          <h4 style="margin:12px 0 4px;font-size:0.78rem;color:var(--muted);">12 Designer Themes</h4>
          <div class="theme-swatches">
            ${INVOICE_THEMES.map((t) => `
              <button type="button" class="swatch-btn ${d.theme === t.id ? 'active' : ''}" data-th="${t.id}">
                <span class="swatch-dot" style="background:linear-gradient(135deg,${t.bg} 55%,${t.accent} 55%);"></span>${t.label}
              </button>
            `).join('')}
          </div>

          <div class="form-grid" style="margin-top:10px;">
            <div class="field"><label>Your Business</label><input dir="auto" id="inv-biz-name" class="input" value="${esc(data.biz.name)}" /></div>
            <div class="field"><label>${esc(c.bizIdLabel)}</label><input dir="auto" id="inv-biz-id" class="input" value="${esc(data.biz.taxId)}" placeholder="${esc(c.bizIdPlaceholder)}" /></div>
            <div class="field"><label>Payment (${esc(c.paymentLabel)})</label><input dir="auto" id="inv-biz-pay" class="input" value="${esc(data.biz.payment)}" placeholder="${esc(c.paymentPlaceholder)}" /></div>
            <div class="field"><label>${d.docType === 'quote' ? 'Quote #' : 'Invoice #'}</label><input dir="auto" id="inv-num" class="input" value="${esc(d.num)}" /></div>
            <div class="field"><label>Client Name</label><input dir="auto" id="inv-client" class="input" value="${esc(d.client)}" /></div>
            <div class="field"><label>Due / Valid (Days)</label><input type="number" id="inv-due" class="input" value="${d.dueDays || 7}" min="1" /></div>
            <div class="field"><label>Discount (%)</label><input type="number" id="inv-disc" class="input" value="${d.discountPct || 0}" min="0" max="100" step="1" /></div>
            <div class="field"><label>Deposit Paid (${esc(c.currency)})</label><input type="number" id="inv-dep" class="input" value="${d.depositPaid || 0}" min="0" step="${c.zeroDecimals ? '1' : '0.01'}" /></div>
          </div>

          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:6px 0;">
            <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;cursor:pointer;">
              <input type="checkbox" id="inv-tax-chk" ${d.includeTax ? 'checked' : ''} /> ${esc(c.taxName)} (${c.taxRate}%)
            </label>
            <select id="inv-tax-mode" class="select" style="width:auto;padding:5px 8px;font-size:0.78rem;">
              <option value="exclusive" ${d.taxMode === 'exclusive' ? 'selected' : ''}>Tax Exclusive (+${c.taxRate}%)</option>
              <option value="inclusive" ${d.taxMode === 'inclusive' ? 'selected' : ''}>Tax Inclusive</option>
            </select>
          </div>

          <div class="field" style="margin:6px 0;">
            <label>Scope of Work / Terms</label>
            <textarea dir="auto" id="inv-scope" class="input" rows="2" placeholder="Job scope, materials included, warranty...">${esc(d.scope || '')}</textarea>
          </div>

          <div style="display:flex;gap:8px;align-items:center;margin:6px 0;flex-wrap:wrap;">
            <label class="btn sm" style="cursor:pointer;">🖼️ Upload Logo <input type="file" id="inv-logo-file" accept="image/*" style="display:none;" /></label>
            ${logo ? '<button type="button" class="btn danger sm" id="inv-logo-clear">✕ Clear Logo</button>' : ''}
          </div>

          <h4 style="margin:10px 0 6px;font-size:0.82rem;">Line Items</h4>
          <div id="inv-items-edit">
            ${d.items.map((it, idx) => `
              <div class="form-grid" style="grid-template-columns:2fr 0.7fr 1fr auto;margin:4px 0;">
                <input dir="auto" class="input" data-it="${idx}" data-f="desc" value="${esc(it.desc)}" placeholder="Description" />
                <input class="input" type="number" data-it="${idx}" data-f="qty" value="${it.qty}" step="0.5" />
                <input class="input" type="number" data-it="${idx}" data-f="rate" value="${it.rate}" />
                <button type="button" class="btn danger sm" data-del-it="${idx}">✕</button>
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn sm" id="inv-add-item">+ Add Item</button>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn primary" id="inv-save-post">✓ Save &amp; Post to Ledger</button>
            <button type="button" class="btn" id="inv-print">🖨️ Print / PDF</button>
            <button type="button" class="btn" id="inv-wa">📲 WhatsApp</button>
            <button type="button" class="btn" id="inv-email">✉️ Email</button>
            <button type="button" class="btn" id="inv-copy">📋 Copy Msg</button>
          </div>
        </div>

        <div>
          <div id="ab-inv-preview-host">${buildInvoicePreviewHtml(d, c, logo)}</div>

          <div class="card no-print" style="margin-top:14px;">
            <h3>Saved Invoices &amp; Quotes (${data.invoices.length})</h3>
            ${data.invoices.map((inv) => {
              const t = calcDraftTotals(inv, c).total;
              return `<div class="row-item">
                <div><strong>${esc(inv.id)}</strong> — ${esc(inv.client)} <span class="badge ${inv.status === 'paid' ? 'ok' : 'warn'}">${inv.status === 'paid' ? 'Paid' : 'Unpaid'}</span></div>
                <div style="display:flex;gap:6px;align-items:center;">
                  <strong class="amt">${esc(fmt(t))}</strong>
                  <button type="button" class="btn sm" data-tog-inv="${esc(inv.id)}">${inv.status === 'paid' ? 'Mark Unpaid' : 'Mark Paid'}</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    const refreshPreviewOnly = () => {
      const h = $('ab-inv-preview-host');
      if (h) h.innerHTML = buildInvoicePreviewHtml(d, c, localStorage.getItem(LOGO_KEY) || '');
    };
    const bind = (id, fn) => { const x = $(id); if (x) x.oninput = (e) => { fn(e); data.customized = true; saveData(data); refreshPreviewOnly(); }; };
    bind('inv-biz-name', (e) => { data.biz.name = e.target.value; });
    bind('inv-biz-id', (e) => { data.biz.taxId = e.target.value; });
    bind('inv-biz-pay', (e) => { data.biz.payment = e.target.value; });
    bind('inv-num', (e) => { d.num = e.target.value; });
    bind('inv-client', (e) => { d.client = e.target.value; });
    bind('inv-due', (e) => { d.dueDays = parseInt(e.target.value, 10) || 7; });
    bind('inv-disc', (e) => { d.discountPct = parseFloat(e.target.value) || 0; });
    bind('inv-dep', (e) => { d.depositPaid = parseFloat(e.target.value) || 0; });
    bind('inv-scope', (e) => { d.scope = e.target.value; });

    $('inv-doc-inv').onclick = () => { d.docType = 'invoice'; if (d.num.startsWith('QUO-')) d.num = d.num.replace('QUO-', 'INV-'); saveData(data); renderInvoices(); };
    $('inv-doc-quo').onclick = () => { d.docType = 'quote'; if (d.num.startsWith('INV-')) d.num = d.num.replace('INV-', 'QUO-'); saveData(data); renderInvoices(); };
    el.querySelectorAll('[data-th]').forEach((b) => {
      b.onclick = () => {
        d.theme = b.dataset.th;
        saveData(data);
        el.querySelectorAll('[data-th]').forEach((x) => x.classList.toggle('active', x.dataset.th === d.theme));
        refreshPreviewOnly();
      };
    });
    el.querySelectorAll('[data-preset]').forEach((b) => {
      b.onclick = () => {
        const p = INDUSTRY_PRESETS[b.dataset.preset];
        if (!p) return;
        d.items = p.items.map((it) => ({ desc: it.desc, qty: it.qty, rate: G().scaleFromUsd(it.usd, c) }));
        data.customized = true;
        saveData(data);
        renderInvoices();
      };
    });
    $('inv-tax-chk').onchange = (e) => { d.includeTax = e.target.checked; saveData(data); refreshPreviewOnly(); };
    $('inv-tax-mode').onchange = (e) => { d.taxMode = e.target.value; saveData(data); refreshPreviewOnly(); };
    $('inv-logo-file').onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { localStorage.setItem(LOGO_KEY, r.result); } catch (_) {} renderInvoices(); };
      r.readAsDataURL(f);
    };
    $('inv-logo-clear')?.addEventListener('click', () => { localStorage.removeItem(LOGO_KEY); renderInvoices(); });
    el.querySelectorAll('[data-it]').forEach((inp) => {
      inp.oninput = () => {
        const i = Number(inp.dataset.it), f = inp.dataset.f;
        d.items[i][f] = f === 'desc' ? inp.value : (parseFloat(inp.value) || 0);
        data.customized = true;
        saveData(data);
        refreshPreviewOnly();
      };
    });
    el.querySelectorAll('[data-del-it]').forEach((b) => {
      b.onclick = () => { d.items.splice(Number(b.dataset.delIt), 1); saveData(data); renderInvoices(); };
    });
    $('inv-add-item').onclick = () => { d.items.push({ desc: 'New Item', qty: 1, rate: data.biz.rate || G().scaleFromUsd(50, c) }); saveData(data); renderInvoices(); };
    $('inv-print').onclick = () => window.print();
    const buildShareMsg = () => {
      const live = calcDraftTotals(d, c);
      const dueAmt = live.deposit > 0 ? live.balance : live.total;
      return `Hi ${d.client}, here is ${d.docType === 'quote' ? 'quote' : 'invoice'} ${d.num} from ${data.biz.name} for ${fmt(dueAmt)} (${c.currency}). Payment: ${data.biz.payment || c.paymentLabel} (Ref: ${d.num}).`;
    };
    $('inv-wa').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(buildShareMsg())}`, '_blank', 'noopener');
    $('inv-email').onclick = () => {
      window.location.href = `mailto:?subject=${encodeURIComponent(`${d.docType === 'quote' ? 'Quote' : 'Invoice'} ${d.num} — ${data.biz.name}`)}&body=${encodeURIComponent(buildShareMsg())}`;
    };
    $('inv-copy').onclick = () => {
      navigator.clipboard?.writeText(buildShareMsg());
      $('inv-copy').textContent = 'Copied ✓';
      setTimeout(() => { if ($('inv-copy')) $('inv-copy').textContent = '📋 Copy Msg'; }, 1500);
    };
    $('inv-save-post').onclick = () => {
      const liveTot = calcDraftTotals(d, c).total;
      const baseId = d.num.trim() || ('INV-' + Date.now());
      const uniqueId = data.invoices.some((x) => x.id === baseId) ? `${baseId}-${String(Date.now()).slice(-3)}` : baseId;
      const saved = { id: uniqueId, docType: d.docType, client: d.client, address: d.address, date: today(), dueDays: d.dueDays || 7, status: 'unpaid', includeTax: d.includeTax, taxMode: d.taxMode, discountPct: d.discountPct || 0, depositPaid: d.depositPaid || 0, items: JSON.parse(JSON.stringify(d.items)) };
      data.invoices.unshift(saved);
      if (d.docType !== 'quote') {
        data.ledger.unshift({ id: 'l-' + Date.now(), date: today(), desc: `${uniqueId} — ${d.client}`, category: 'Client Revenue', amount: liveTot });
      }
      d.num = (d.docType === 'quote' ? 'QUO-' : 'INV-') + (1000 + data.invoices.length + 1);
      data.customized = true;
      saveData(data);
      renderInvoices();
    };
    $('inv-parse-btn').onclick = () => {
      const txt = $('inv-voice-txt').value.trim();
      if (!txt) return;
      const mFor = txt.match(/\bfor\s+([A-Za-z\u0600-\u06FF]+(?:\s+[A-Za-z\u0600-\u06FF]+)?)\s*(?:$|,|\.)/i);
      if (mFor) d.client = mFor[1].trim();
      const mQtyRate = txt.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|units?|items?)?\s+(.+?)\s+(?:at|for|@)\s*[\$€£₹¥₩₫₦₱৳₺]?(\d+(?:\.\d+)?)/i);
      if (mQtyRate) {
        d.items = [{ desc: mQtyRate[3].trim(), qty: parseFloat(mQtyRate[1]) || 1, rate: parseFloat(mQtyRate[4]) || G().scaleFromUsd(50, c) }];
      }
      data.customized = true;
      saveData(data);
      renderInvoices();
    };
    $('inv-mic-btn').onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { alert('Voice recognition is not supported in this browser.'); return; }
      const rec = new SR();
      rec.lang = c.speechLocale || 'en-US';
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || '';
        if ($('inv-voice-txt')) $('inv-voice-txt').value = transcript;
        $('inv-parse-btn')?.click();
      };
      rec.start();
    };
    el.querySelectorAll('[data-tog-inv]').forEach((b) => {
      b.onclick = () => {
        const inv = data.invoices.find((x) => x.id === b.dataset.togInv);
        if (inv) { inv.status = inv.status === 'paid' ? 'unpaid' : 'paid'; saveData(data); renderInvoices(); }
      };
    });
  }

  // --- CRM & LIVE JOB TIMER ---
  function renderCrm() {
    const c = G().getActiveCountry();
    const el = $('tab-crm');
    const hh = String(Math.floor(timerSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((timerSec % 3600) / 60)).padStart(2, '0');
    const ss = String(timerSec % 60).padStart(2, '0');

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>👥 Client CRM</h3>
          <div class="form-grid">
            <input id="crm-name" class="input" placeholder="Client name" />
            <input id="crm-email" class="input" placeholder="Email" />
            <input id="crm-rate" class="input" type="number" placeholder="Rate / hr (${esc(c.currency)})" value="${data.biz.rate}" />
          </div>
          <button type="button" class="btn primary" id="crm-add">+ Save Client</button>
          <div style="margin-top:12px;">
            ${data.clients.map((cl) => `
              <div class="row-item">
                <div><strong>${esc(cl.name)}</strong><div class="sub">${esc(cl.email)} · ${esc(fmt(cl.rate))}/hr</div></div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn sm" data-inv-cl="${esc(cl.id)}">🧾 Invoice</button>
                  <button type="button" class="btn danger sm" data-del-cl="${esc(cl.id)}">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h3>⏱️ Live Job Timer</h3>
          <div class="timer-clock" id="ab-timer-disp">${hh}:${mm}:${ss}</div>
          <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
            <button type="button" class="btn primary" id="t-start">${timerHandle ? '⏸ Pause' : '▶ Start'}</button>
            <button type="button" class="btn" id="t-reset">Reset</button>
            <button type="button" class="btn" id="t-to-inv">🧾 Send to Invoice</button>
          </div>
          <div class="form-grid">
            <input id="t-desc" class="input" value="On-Site Work / Consulting" />
            <input id="t-rate" class="input" type="number" value="${data.biz.rate}" />
          </div>
        </div>
      </div>
    `;
    $('crm-add').onclick = () => {
      const name = $('crm-name').value.trim();
      if (!name) return;
      data.clients.unshift({ id: 'c-' + Date.now(), name, email: $('crm-email').value.trim(), rate: parseFloat($('crm-rate').value) || 50 });
      saveData(data); renderCrm();
    };
    el.querySelectorAll('[data-del-cl]').forEach((b) => { b.onclick = () => { data.clients = data.clients.filter((x) => x.id !== b.dataset.delCl); saveData(data); renderCrm(); }; });
    el.querySelectorAll('[data-inv-cl]').forEach((b) => {
      b.onclick = () => {
        const cl = data.clients.find((x) => x.id === b.dataset.invCl);
        if (!cl) return;
        data.draftInv.client = cl.name;
        data.draftInv.items = [{ desc: 'Professional Services', qty: 1, rate: cl.rate || 50 }];
        saveData(data); switchTab('invoices');
      };
    });
    $('t-start').onclick = () => {
      if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
      else {
        timerHandle = setInterval(() => {
          timerSec++;
          const d = $('ab-timer-disp');
          if (d) d.textContent = `${String(Math.floor(timerSec / 3600)).padStart(2, '0')}:${String(Math.floor((timerSec % 3600) / 60)).padStart(2, '0')}:${String(timerSec % 60).padStart(2, '0')}`;
        }, 1000);
      }
      renderCrm();
    };
    $('t-reset').onclick = () => { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } timerSec = 0; renderCrm(); };
    $('t-to-inv').onclick = () => {
      const hrs = Math.max(0.25, Math.round((timerSec / 3600) * 100) / 100);
      const rate = parseFloat($('t-rate').value) || data.biz.rate || 50;
      data.draftInv.items.push({ desc: $('t-desc').value.trim() || 'Tracked Work', qty: hrs, rate });
      saveData(data); switchTab('invoices');
    };
  }

  // --- RECEIPTS & EXPENSES (WITH PHOTO COMPRESSION + OPTIONAL BYOK GEMINI OCR) ---
  let pendingReceiptImg = '';
  function compressReceiptImage(file, maxW = 480) {
    return new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxW / (img.width || maxW));
          const cv = document.createElement('canvas');
          cv.width = Math.round(img.width * scale);
          cv.height = Math.round(img.height * scale);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL('image/jpeg', 0.72));
        };
        img.onerror = () => resolve('');
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }

  function renderReceipts() {
    const c = G().getActiveCountry();
    const rate = Number(c.taxRate) || 0;
    const div = rate > 0 ? rate / (100 + rate) : 0;
    const total = data.receipts.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const credits = data.receipts.reduce((s, r) => s + (r.hasTax ? (Number(r.amount) || 0) * div : 0), 0);
    const el = $('tab-receipts');

    el.innerHTML = `
      <div class="card">
        <h3>📸 Receipt Vault &amp; AI Photo OCR</h3>
        <div class="sub">${data.receipts.length} receipts · Total ${esc(fmt(total))} · ${esc(c.taxName)} Credits: <strong class="green">${esc(fmt(credits))}</strong></div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0;">
          <label class="btn primary" style="cursor:pointer;">📷 Snap / Upload Receipt <input type="file" id="r-photo" accept="image/*" capture="environment" style="display:none;" /></label>
          <span id="r-ocr-msg" class="sub">${pendingReceiptImg ? '✓ Photo attached' : 'Attach photo for thumbnail & optional Gemini OCR'}</span>
        </div>
        <div class="form-grid" style="margin-top:8px;">
          <input dir="auto" id="r-merch" class="input" placeholder="Merchant / Store" />
          <input id="r-amt" class="input" type="number" step="${c.zeroDecimals ? '1' : '0.01'}" placeholder="Amount (${esc(c.currency)})" />
          <select id="r-cat" class="select"><option>Tools &amp; Materials</option><option>Vehicle &amp; Fuel</option><option>Office Supplies</option><option>Software</option><option>Utilities</option></select>
          <input id="r-date" class="input" type="date" value="${today()}" />
        </div>
        <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;margin:6px 0;"><input type="checkbox" id="r-tax" checked /> Includes ${esc(c.taxName)} (${rate}%) Credit</label>
        <button type="button" class="btn primary" id="r-save">+ Save Receipt &amp; Post to Ledger</button>
        <div style="margin-top:12px;">
          ${data.receipts.map((r) => `
            <div class="row-item">
              <div style="display:flex;gap:10px;align-items:center;">
                ${r.img ? `<img src="${r.img}" alt="Receipt" class="receipt-thumb" />` : ''}
                <div><strong>${esc(r.merchant)}</strong><div class="sub">${esc(G().formatDisplayDate(r.date))} · ${esc(r.category)}</div></div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <strong class="amt red">${esc(fmt(r.amount))}</strong>
                <button type="button" class="btn danger sm" data-del-r="${esc(r.id)}">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    $('r-photo').onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      $('r-ocr-msg').textContent = '⏳ Compressing photo...';
      pendingReceiptImg = await compressReceiptImage(f, 480);
      const key = (localStorage.getItem(GEMINI_KEY) || '').trim();
      if (!key) {
        $('r-ocr-msg').textContent = '✓ Photo attached! (Add free Gemini Key in Settings for auto-OCR)';
        return;
      }
      $('r-ocr-msg').textContent = '✨ Scanning receipt with Gemini Vision...';
      try {
        const b64 = pendingReceiptImg.split(',')[1];
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [
              { text: 'Extract receipt JSON ONLY with keys: merchant (string), amount (number), date (YYYY-MM-DD), category (one of: Tools & Materials, Vehicle & Fuel, Office Supplies, Software, Utilities). No markdown.' },
              { inline_data: { mime_type: 'image/jpeg', data: b64 } }
            ] }]
          })
        });
        const j = await res.json();
        const raw = j?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
        if (parsed.merchant) $('r-merch').value = parsed.merchant;
        if (parsed.amount) $('r-amt').value = parsed.amount;
        if (parsed.date && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date)) $('r-date').value = parsed.date;
        if (parsed.category) $('r-cat').value = parsed.category;
        $('r-ocr-msg').textContent = '✓ Gemini OCR filled merchant & amount!';
      } catch (_) {
        $('r-ocr-msg').textContent = '✓ Photo attached (enter amount manually).';
      }
    };
    $('r-save').onclick = () => {
      const merchant = $('r-merch').value.trim();
      const amount = parseFloat($('r-amt').value) || 0;
      if (!merchant || amount <= 0) return;
      const dt = $('r-date').value || today();
      const cat = $('r-cat').value;
      const lid = 'l-' + Date.now();
      data.receipts.unshift({ id: 'r-' + Date.now(), ledgerId: lid, merchant, amount, date: dt, category: cat, hasTax: $('r-tax').checked, img: pendingReceiptImg });
      data.ledger.unshift({ id: lid, date: dt, desc: merchant, category: cat, amount: -amount });
      pendingReceiptImg = '';
      data.customized = true;
      saveData(data); renderReceipts();
    };
    el.querySelectorAll('[data-del-r]').forEach((b) => {
      b.onclick = () => {
        const rec = data.receipts.find((x) => x.id === b.dataset.delR);
        data.receipts = data.receipts.filter((x) => x.id !== b.dataset.delR);
        if (rec && rec.ledgerId) data.ledger = data.ledger.filter((x) => x.id !== rec.ledgerId);
        data.customized = true;
        saveData(data); renderReceipts();
      };
    });
  }

  // --- RIDESHARE / UBER TAX + REAL GPS LOGBOOK ---
  function renderGig() {
    const c = G().getActiveCountry();
    const totalDist = data.trips.reduce((s, t) => s + (Number(t.dist) || 0), 0);
    const el = $('tab-gig');

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>🚗 Rideshare / Delivery ${esc(c.taxName)} Calculator</h3>
          <p class="sub">${esc(c.taxAuthority)} · ${esc(c.taxName)} Rate: ${c.taxRate}%</p>
          <div class="form-grid">
            <div class="field"><label>Gross Fares (${esc(c.currency)})</label><input id="g-gross" class="input" type="number" value="${G().scaleFromUsd(8000, c)}" /></div>
            <div class="field"><label>Platform Fees</label><input id="g-fees" class="input" type="number" value="${G().scaleFromUsd(2000, c)}" /></div>
            <div class="field"><label>Fuel &amp; Car Costs</label><input id="g-fuel" class="input" type="number" value="${G().scaleFromUsd(1400, c)}" /></div>
            <div class="field"><label>Business Use %</label><input id="g-pct" class="input" type="number" value="80" min="0" max="100" /></div>
          </div>
          <div id="g-out" style="margin-top:10px;"></div>
        </div>

        <div class="card">
          <h3>🛰️ Real GPS Mileage Logbook (${esc(fmt(c.mileageRate))}/${esc(c.mileageUnit)})</h3>
          <div class="sub">Total Logged: <strong>${totalDist.toFixed(1)} ${esc(c.mileageUnit)}</strong> · Deduction: <strong class="green">${esc(fmt(totalDist * c.mileageRate))}</strong></div>
          <div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap;">
            <button type="button" class="btn primary" id="gps-btn">${gpsWatch ? '⏹ Stop & Save Trip' : '🛰️ Start GPS Trip'}</button>
            <span id="gps-status" class="sub" style="align-self:center;"></span>
          </div>
          <div class="form-grid" style="grid-template-columns:2fr 1fr auto;">
            <input id="gps-purpose" class="input" placeholder="Trip purpose" value="Client / Rideshare Shift" />
            <input id="gps-man" class="input" type="number" step="0.5" placeholder="${esc(c.mileageUnit)}" />
            <button type="button" class="btn" id="gps-add">+ Log</button>
          </div>
          <div style="margin-top:10px;">
            ${data.trips.map((t) => `
              <div class="row-item">
                <span><strong>${esc(t.purpose)}</strong> · ${esc(G().formatDisplayDate(t.date))}</span>
                <span><strong>${t.dist} ${esc(c.mileageUnit)}</strong> · <span class="green">${esc(fmt(t.dist * c.mileageRate))}</span> <button type="button" class="btn danger sm" data-del-t="${esc(t.id)}">✕</button></span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const calcGig = () => {
      const gross = parseFloat($('g-gross')?.value) || 0;
      const fees = parseFloat($('g-fees')?.value) || 0;
      const fuel = parseFloat($('g-fuel')?.value) || 0;
      const pct = Math.max(0, Math.min(100, parseFloat($('g-pct')?.value) || 0)) / 100;
      const r = Number(c.taxRate) || 0;
      const div = r > 0 ? r / (100 + r) : 0;
      const taxFares = gross * div;
      const taxCred = fuel * pct * div;
      const netTax = Math.max(0, taxFares - taxCred);
      const netProfit = gross - fees - fuel * pct - netTax;
      $('g-out').innerHTML = `
        <div class="row-item"><span>${esc(c.taxName)} on Gross Fares</span><strong class="amt">${esc(fmt(taxFares))}</strong></div>
        <div class="row-item"><span>${esc(c.taxName)} Credits (Fuel/Car)</span><strong class="amt green">-${esc(fmt(taxCred))}</strong></div>
        <div class="row-item"><span><strong>Net ${esc(c.taxName)} Payable</strong></span><strong class="amt amber">${esc(fmt(netTax))}</strong></div>
        <div class="row-item"><span><strong>Est. Net Take-Home</strong></span><strong class="amt green">${esc(fmt(netProfit))}</strong></div>
      `;
    };
    ['g-gross', 'g-fees', 'g-fuel', 'g-pct'].forEach((id) => $(id)?.addEventListener('input', calcGig));
    calcGig();

    $('gps-add').onclick = () => {
      const dist = parseFloat($('gps-man').value) || 0;
      if (dist <= 0) return;
      data.trips.unshift({ id: 't-' + Date.now(), date: today(), purpose: $('gps-purpose').value.trim() || 'Business Trip', dist });
      saveData(data); renderGig();
    };
    el.querySelectorAll('[data-del-t]').forEach((b) => { b.onclick = () => { data.trips = data.trips.filter((x) => x.id !== b.dataset.delT); saveData(data); renderGig(); }; });
    $('gps-btn').onclick = () => {
      if (gpsWatch) {
        navigator.geolocation.clearWatch(gpsWatch);
        gpsWatch = null;
        const mult = c.mileageUnit === 'mi' ? 0.621371 : 1;
        const logged = Math.max(0.5, Math.round(gpsDist * mult * 10) / 10);
        data.trips.unshift({ id: 't-' + Date.now(), date: today(), purpose: $('gps-purpose').value.trim() || 'GPS Trip', dist: logged });
        gpsDist = 0; gpsLast = null;
        saveData(data); renderGig();
      } else if ('geolocation' in navigator) {
        gpsDist = 0; gpsLast = null;
        const mult = c.mileageUnit === 'mi' ? 0.621371 : 1;
        gpsWatch = navigator.geolocation.watchPosition((pos) => {
          const { latitude, longitude } = pos.coords;
          if (gpsLast) {
            const R = 6371, dLat = (latitude - gpsLast.lat) * Math.PI / 180, dLon = (longitude - gpsLast.lon) * Math.PI / 180;
            const a = Math.sin(dLat / 2) ** 2 + Math.cos(gpsLast.lat * Math.PI / 180) * Math.cos(latitude * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
            const km = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            if (km > 0.015) gpsDist += km;
          }
          gpsLast = { lat: latitude, lon: longitude };
          if ($('gps-status')) $('gps-status').textContent = `Tracking: ${(gpsDist * mult).toFixed(2)} ${c.mileageUnit}`;
        }, () => {
          if (gpsWatch) { navigator.geolocation.clearWatch(gpsWatch); gpsWatch = null; }
          if ($('gps-btn')) $('gps-btn').textContent = '🛰️ Start GPS Trip';
          if ($('gps-status')) $('gps-status').textContent = 'GPS permission denied — enter distance manually below.';
        });
        if ($('gps-btn')) $('gps-btn').textContent = '⏹ Stop & Save Trip';
      }
    };
  }

  // --- BUSINESS LEDGER & UNIVERSAL CSV IMPORT ---
  function renderLedger() {
    const c = G().getActiveCountry();
    const el = $('tab-ledger');
    el.innerHTML = `
      <div class="card">
        <h3>💸 Business Ledger &amp; Bank CSV Import</h3>
        <div class="form-grid">
          <input id="l-desc" class="input" placeholder="Description" />
          <input id="l-amt" class="input" type="number" step="${c.zeroDecimals ? '1' : '0.01'}" placeholder="+Income / -Expense" />
          <input id="l-cat" class="input" placeholder="Category" value="Client Revenue" />
          <input id="l-date" class="input" type="date" value="${today()}" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn primary" id="l-add">+ Add Entry</button>
          <label class="btn" style="cursor:pointer;">📥 Import Bank CSV <input type="file" id="l-csv" accept=".csv" style="display:none;" /></label>
          <span id="l-csv-msg" class="sub green">${esc(lastCsvMsg)}</span>
        </div>
        <div style="margin-top:12px;">
          ${data.ledger.map((x) => `
            <div class="row-item">
              <div><strong>${esc(x.desc)}</strong><div class="sub">${esc(G().formatDisplayDate(x.date))} · ${esc(x.category)}</div></div>
              <div style="display:flex;gap:8px;align-items:center;">
                <strong class="amt ${x.amount >= 0 ? 'green' : 'red'}">${x.amount >= 0 ? '+' : ''}${esc(fmt(x.amount))}</strong>
                <button type="button" class="btn danger sm" data-del-l="${esc(x.id)}">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    $('l-add').onclick = () => {
      const desc = $('l-desc').value.trim();
      const amount = parseFloat($('l-amt').value);
      if (!desc || !Number.isFinite(amount) || amount === 0) return;
      data.ledger.unshift({ id: 'l-' + Date.now(), desc, amount, category: $('l-cat').value.trim() || 'General', date: $('l-date').value || today() });
      saveData(data); renderLedger();
    };
    el.querySelectorAll('[data-del-l]').forEach((b) => { b.onclick = () => { data.ledger = data.ledger.filter((x) => x.id !== b.dataset.delL); saveData(data); renderLedger(); }; });
    $('l-csv').onchange = async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const rows = G().parseBankCsv(await f.text());
      rows.forEach((r) => data.ledger.unshift({ id: 'l-' + Date.now() + Math.random().toString(36).slice(2, 5), desc: r.description, amount: r.amount, date: r.date, category: r.amount >= 0 ? 'Client Revenue' : 'Expenses' }));
      data.customized = true;
      saveData(data);
      lastCsvMsg = `✓ Imported ${rows.length} rows!`;
      renderLedger();
    };
  }

  // --- TAX & P&L PACK ---
  function renderTax() {
    const m = calcMetrics();
    const el = $('tab-tax');
    el.innerHTML = `
      <div class="card">
        <h3>🧾 ${esc(m.c.flag)} ${esc(m.c.taxAuthority)} ${esc(m.c.taxName)} (${m.c.taxRate}%) &amp; Profit &amp; Loss Pack</h3>
        <div class="grid-4" style="margin-top:12px;">
          <div class="card"><div class="sub">Total Sales</div><div class="kpi-val blue">${esc(fmt(m.rev))}</div></div>
          <div class="card"><div class="sub">${esc(m.c.taxName)} Collected</div><div class="kpi-val amber">${esc(fmt(m.taxCollected))}</div></div>
          <div class="card"><div class="sub">${esc(m.c.taxName)} Credits</div><div class="kpi-val green">${esc(fmt(m.taxCredits))}</div></div>
          <div class="card"><div class="sub">Net ${esc(m.c.taxName)} Payable</div><div class="kpi-val red">${esc(fmt(m.netTax))}</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn primary" id="tx-csv">Download Accountant CSV</button>
          <button type="button" class="btn" id="tx-copy">Copy Summary</button>
        </div>
      </div>
    `;
    $('tx-csv').onclick = () => {
      const rows = [
        [`${m.c.taxAuthority} ${m.c.taxName} & P&L Pack`, `Amount (${m.c.currency})`],
        ['Total Sales', m.rev.toFixed(2)],
        ['Total Expenses', m.exp.toFixed(2)],
        [`${m.c.taxName} Collected`, m.taxCollected.toFixed(2)],
        [`${m.c.taxName} Credits`, m.taxCredits.toFixed(2)],
        [`Net ${m.c.taxName} Payable`, m.netTax.toFixed(2)],
        ['Net Profit', m.profit.toFixed(2)]
      ];
      const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `AuraBusiness_${m.c.code}_Tax_PnL.csv`;
      a.click();
    };
    $('tx-copy').onclick = () => {
      const txt = `${m.c.taxAuthority} ${m.c.taxName} Summary (${m.c.currency})\nSales: ${fmt(m.rev)}\nExpenses: ${fmt(m.exp)}\nNet ${m.c.taxName}: ${fmt(m.netTax)}\nProfit: ${fmt(m.profit)}`;
      navigator.clipboard?.writeText(txt);
      $('tx-copy').textContent = 'Copied ✓';
      setTimeout(() => { if ($('tx-copy')) $('tx-copy').textContent = 'Copy Summary'; }, 1500);
    };
  }

  // --- SETTINGS & BYOK FREE GEMINI API KEY ---
  function renderSettings() {
    const curKey = localStorage.getItem(GEMINI_KEY) || '';
    const appVer = (window.AuraBusinessNative && typeof window.AuraBusinessNative.getAppVersion === 'function')
      ? `Android APK v${window.AuraBusinessNative.getAppVersion()}`
      : 'Web / PWA (Auto-Updated)';
    const el = $('tab-settings');
    el.innerHTML = `
      <div class="card">
        <h3>⚙️ Settings &amp; Bring Your Own Gemini API Key (Free)</h3>
        <p class="sub">Version: <strong>${esc(appVer)}</strong> · Stored locally on your device only. Get a free Gemini API key from Google AI Studio with zero credit card required.</p>
        <div class="field" style="margin:12px 0;">
          <label>Gemini API Key (Optional — BYOK)</label>
          <input type="password" id="ab-gem-key" class="input" value="${esc(curKey)}" placeholder="AQ... or AIza..." />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn primary" id="ab-gem-save">Save Key</button>
          <a href="gemini-api-guide.html" target="_blank" rel="noopener" class="btn primary">📖 Visual Guide (30s)</a>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="btn">🔑 Get Free Gemini Key →</a>
          <button type="button" class="btn danger" id="ab-reset-btn">Reset Demo Data</button>
        </div>
        <div id="ab-set-msg" class="sub" style="margin-top:8px;"></div>
      </div>
      ${(window.isPlayStoreBuild || (document.referrer || '').includes('android-app://com.android.vending')) ? '' : `
      <div class="card" style="margin-top:12px;">
        <h3>🔄 App Updates</h3>
        <p class="sub">Check, download &amp; install the latest AuraBusiness Android APK directly inside the app. (Automatically hidden in Google Play builds.)</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn primary" id="ab-check-update-btn">🔄 Check for Update</button>
          <button type="button" class="btn" id="ab-dl-apk-btn">⬇️ Download &amp; Install APK</button>
          <button type="button" class="btn" id="ab-refresh-cache-btn">♻️ Refresh Web Cache</button>
        </div>
        <div id="ab-update-status" class="sub" style="margin-top:8px;color:#38bdf8;"></div>
        <div id="ab-update-bar-wrap" style="display:none;margin-top:6px;height:6px;border-radius:999px;background:rgba(148,163,184,0.2);overflow:hidden;">
          <div id="ab-update-bar" style="height:100%;width:0%;background:linear-gradient(90deg,#ef4444,#f87171);transition:width 0.2s;"></div>
        </div>
      </div>`}
    `;
    window.auraOnUpdateProgress = (msg, pct) => {
      const s = $('ab-update-status');
      const bw = $('ab-update-bar-wrap');
      const b = $('ab-update-bar');
      if (s) s.textContent = msg || '';
      if (bw && b) {
        if (typeof pct === 'number' && pct >= 0) {
          bw.style.display = 'block';
          b.style.width = Math.min(100, pct) + '%';
        } else {
          bw.style.display = 'none';
        }
      }
    };
    $('ab-check-update-btn')?.addEventListener('click', () => {
      if (window.AuraBusinessNative && typeof window.AuraBusinessNative.checkForUpdate === 'function') {
        window.auraOnUpdateProgress('Checking for AuraBusiness updates...', -1);
        window.AuraBusinessNative.checkForUpdate();
        return;
      }
      if ('caches' in window) caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).then(() => location.reload());
      else location.reload();
    });
    $('ab-dl-apk-btn')?.addEventListener('click', () => {
      if (window.AuraBusinessNative && typeof window.AuraBusinessNative.downloadLatestApk === 'function') {
        window.auraOnUpdateProgress('Starting direct download...', 0);
        window.AuraBusinessNative.downloadLatestApk();
        return;
      }
      if (window.AuraBusinessNative && typeof window.AuraBusinessNative.checkForUpdate === 'function') {
        window.auraOnUpdateProgress('Checking & downloading update...', -1);
        window.AuraBusinessNative.checkForUpdate();
        return;
      }
      window.open('https://github.com/e30khan-a11y/aurabusiness/releases/latest', '_blank', 'noopener');
    });
    $('ab-refresh-cache-btn')?.addEventListener('click', () => {
      if ('caches' in window) caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).then(() => location.reload());
      else location.reload();
    });
    $('ab-gem-save').onclick = () => {
      localStorage.setItem(GEMINI_KEY, $('ab-gem-key').value.trim());
      $('ab-set-msg').textContent = '✓ Saved locally!';
    };
    $('ab-reset-btn').onclick = () => {
      if (!confirm('Reset all AuraBusiness data to fresh sample data for your active country?')) return;
      data = seedData(G().getActiveCountry());
      saveData(data);
      renderActiveTab();
    };
  }

  // --- COUNTRY MODAL ---
  function openCountryModal() {
    $('ab-country-modal').classList.add('open');
    renderCountryGrid('');
  }
  function renderCountryGrid(q) {
    const active = G().getActiveCountry();
    const low = String(q || '').toLowerCase().trim();
    const list = Object.values(G().COUNTRIES).filter((c) => !low || (c.name + ' ' + c.code + ' ' + c.currency + ' ' + c.taxAuthority).toLowerCase().includes(low));
    $('ab-cm-grid').innerHTML = list.map((c) => `
      <button type="button" class="country-card ${c.code === active.code ? 'active' : ''}" data-cc="${c.code}">
        <strong>${c.flag} ${esc(c.name)}</strong>
        <span class="sub">${esc(c.currency)} · ${esc(c.taxName)} ${c.taxRate}%</span>
      </button>
    `).join('');
    $('ab-cm-grid').querySelectorAll('.country-card').forEach((b) => {
      b.onclick = () => {
        G().setCountry(b.dataset.cc, false);
        $('ab-country-modal').classList.remove('open');
        renderActiveTab();
      };
    });
  }

  function init() {
    const applyDisplayPrefs = () => {
      const isLight = localStorage.getItem(THEME_KEY) === 'light';
      document.body.classList.toggle('light', isLight);
      const sc = Number(localStorage.getItem(SCALE_KEY) || 3);
      [1, 2, 3, 4, 5].forEach((n) => document.documentElement.classList.toggle(`ab-scale-${n}`, n === sc));
      const scaleNames = { 1: 'XS', 2: 'S', 3: 'M (Normal)', 4: 'L', 5: 'XL' };
      if ($('ab-scale-lbl')) $('ab-scale-lbl').textContent = scaleNames[sc] || 'M (Normal)';
      document.querySelectorAll('#ab-scale-row [data-scale]').forEach((b) => b.classList.toggle('primary', Number(b.dataset.scale) === sc));
      const acc = localStorage.getItem(ACCENT_KEY);
      if (acc) document.documentElement.style.setProperty('--accent', acc);
    };
    const GOOGLE_G_SVG = '<svg width="15" height="15" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    const USER_AVATAR_KEY = 'aurabusiness_user_avatar_v1';
    const USER_NAME_KEY = 'aurabusiness_user_name_v1';

    const syncSubAndUserUI = () => {
      const isVip = localStorage.getItem(VIP_KEY) === 'ehsunny';
      const email = (localStorage.getItem(USER_EMAIL_KEY) || '').trim();
      const pic = (localStorage.getItem(USER_AVATAR_KEY) || '').trim();
      const fullName = (localStorage.getItem(USER_NAME_KEY) || '').trim();
      const uBtn = $('ab-user-btn');
      if (uBtn) {
        if (email) {
          const initials = (fullName || email.split('@')[0]).split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || email.slice(0, 2).toUpperCase();
          uBtn.innerHTML = pic
            ? `<img src="${esc(pic)}" alt="${esc(initials)}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;display:block;" onerror="this.outerHTML='<span style=\\'font-weight:800;font-size:0.74rem;\\'>${esc(initials)}</span>'" />`
            : `<span style="width:22px;height:22px;border-radius:50%;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:0.72rem;">${esc(initials)}</span>`;
          uBtn.style.padding = '4px 6px';
        } else {
          uBtn.innerHTML = GOOGLE_G_SVG;
          uBtn.style.padding = '6px 9px';
        }
      }
      if ($('ab-acc-status')) $('ab-acc-status').textContent = email ? `Signed in as ${email}` : 'Sign in with Google or Email to link your business profile and subscription.';
      if ($('ab-acc-signedout')) $('ab-acc-signedout').style.display = email ? 'none' : 'flex';
      if ($('ab-acc-signedin')) $('ab-acc-signedin').style.display = email ? 'flex' : 'none';
      if ($('ab-prof-name') && email) $('ab-prof-name').value = fullName || email.split('@')[0];
      if ($('ab-prof-avatar-prev') && email) {
        const initials = (fullName || email.split('@')[0]).split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'U';
        $('ab-prof-avatar-prev').innerHTML = pic
          ? `<img src="${esc(pic)}" style="width:100%;height:100%;object-fit:cover;" />`
          : esc(initials);
      }
      if ($('ab-sub-status-banner')) {
        $('ab-sub-status-banner').innerHTML = isVip
          ? '<span>👑 <strong>Lifetime VIP Active</strong> — All Pro features unlocked forever!</span><span class="badge ok">Lifetime</span>'
          : '<span>🆓 <strong>Free Forever Active</strong> — Upgrade to Pro ($10/yr or $20 Lifetime) for AI &amp; Exports.</span><span class="badge warn">Free</span>';
      }
      if ($('ab-pricing-btn')) $('ab-pricing-btn').textContent = isVip ? '👑 Lifetime VIP Active' : '👑 $10/yr · $20 Lifetime';
    };
    applyDisplayPrefs();
    syncSubAndUserUI();

    document.querySelectorAll('.nav-item, .m-nav-btn').forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });
    const selectMode = (m) => {
      activeMode = m;
      localStorage.setItem(MODE_KEY, activeMode);
      if (activeMode === 'uber') switchTab('gig');
      else if (activeMode === 'ndis') switchTab('ndis');
      else if (activeMode === 'tradie' || activeMode === 'creator') switchTab('invoices');
      else if (activeMode === 'ecommerce') switchTab('tax');
      else switchTab('dashboard');
    };
    document.querySelectorAll('.mode-btn, .m-mode-chip').forEach((b) => {
      b.onclick = () => selectMode(b.dataset.mode);
    });
    $('ab-country-btn').onclick = openCountryModal;
    $('ab-cm-close').onclick = () => $('ab-country-modal').classList.remove('open');
    $('ab-cm-search').oninput = (e) => renderCountryGrid(e.target.value);
    $('ab-pricing-btn').onclick = () => { syncSubAndUserUI(); $('ab-pricing-modal').classList.add('open'); };
    $('ab-top-pricing-btn')?.addEventListener('click', () => { syncSubAndUserUI(); $('ab-pricing-modal').classList.add('open'); });
    $('ab-top-settings-btn')?.addEventListener('click', () => switchTab('settings'));
    $('ab-display-btn')?.addEventListener('click', () => { applyDisplayPrefs(); $('ab-display-modal').classList.add('open'); });
    $('ab-dm-close')?.addEventListener('click', () => $('ab-display-modal').classList.remove('open'));
    $('ab-mode-dark')?.addEventListener('click', () => { localStorage.setItem(THEME_KEY, 'dark'); applyDisplayPrefs(); });
    $('ab-mode-light')?.addEventListener('click', () => { localStorage.setItem(THEME_KEY, 'light'); applyDisplayPrefs(); });
    document.querySelectorAll('#ab-accent-row [data-accent]').forEach((b) => {
      b.onclick = () => { localStorage.setItem(ACCENT_KEY, b.dataset.accent); applyDisplayPrefs(); };
    });
    document.querySelectorAll('#ab-scale-row [data-scale]').forEach((b) => {
      b.onclick = () => { localStorage.setItem(SCALE_KEY, b.dataset.scale); applyDisplayPrefs(); };
    });
    $('ab-user-btn')?.addEventListener('click', () => { syncSubAndUserUI(); $('ab-account-modal').classList.add('open'); });
    $('ab-acc-close')?.addEventListener('click', () => $('ab-account-modal').classList.remove('open'));
    const showAccMsg = (msg, isErr) => {
      const el = $('ab-acc-msg');
      if (!el) return;
      el.style.display = 'block';
      el.style.background = isErr ? 'rgba(239,68,68,0.14)' : 'rgba(16,185,129,0.14)';
      el.style.color = isErr ? '#fca5a5' : '#6ee7b7';
      el.textContent = msg;
    };
    const resizeAbAvatar = (file) => new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onerror = () => reject(new Error('Could not read file'));
      r.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image'));
        img.onload = () => {
          const s = 180, c = document.createElement('canvas');
          c.width = s; c.height = s;
          const ctx = c.getContext('2d');
          const m = Math.min(img.width, img.height);
          ctx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
    const applyGoogleSession = (session) => {
      if (session && session.user && session.user.email) {
        const meta = session.user.user_metadata || {};
        localStorage.setItem(USER_EMAIL_KEY, session.user.email);
        if (!localStorage.getItem(USER_AVATAR_KEY)) localStorage.setItem(USER_AVATAR_KEY, meta.avatar_url || meta.picture || '');
        if (!localStorage.getItem(USER_NAME_KEY)) localStorage.setItem(USER_NAME_KEY, meta.full_name || meta.name || '');
        syncSubAndUserUI();
      }
    };
    if (abSupabase) {
      abSupabase.auth.getSession().then(({ data }) => { if (data && data.session) applyGoogleSession(data.session); }).catch(() => {});
      abSupabase.auth.onAuthStateChange((ev, session) => {
        if (session) applyGoogleSession(session);
        if (ev === 'PASSWORD_RECOVERY') {
          $('ab-account-modal')?.classList.add('open');
          setTimeout(() => $('ab-new-pass-1')?.focus(), 100);
        }
      });
      const isNativeApp = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
      if (isNativeApp && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
        window.Capacitor.Plugins.App.addListener('appUrlOpen', async (event) => {
          const url = (event && event.url) || '';
          if (!url.startsWith('app.aurabusiness.global://')) return;
          try {
            const hashPart = url.split('#')[1] || '';
            const hashParams = new URLSearchParams(hashPart);
            const access_token = hashParams.get('access_token');
            const refresh_token = hashParams.get('refresh_token');
            if (access_token && refresh_token) {
              const { data } = await abSupabase.auth.setSession({ access_token, refresh_token });
              if (data && data.session) applyGoogleSession(data.session);
              return;
            }
            const queryPart = (url.split('?')[1] || '').split('#')[0];
            const code = new URLSearchParams(queryPart).get('code');
            if (code && typeof abSupabase.auth.exchangeCodeForSession === 'function') {
              const { data } = await abSupabase.auth.exchangeCodeForSession(code);
              if (data && data.session) applyGoogleSession(data.session);
            }
          } catch (_) {}
        });
      }
    }
    $('ab-google-signin')?.addEventListener('click', async () => {
      if (!abSupabase) { alert('Google Auth SDK is loading — please try again.'); return; }
      const isNativeApp = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
      if (isNativeApp) {
        const redirectTo = 'app.aurabusiness.global://auth-callback';
        const { data, error } = await abSupabase.auth.signInWithOAuth({
          provider: 'google',
          options: { redirectTo, skipBrowserRedirect: true }
        });
        if (error) { alert(error.message); return; }
        if (data && data.url) {
          if (window.AuraBusinessNative && typeof window.AuraBusinessNative.openExternalUrl === 'function') {
            window.AuraBusinessNative.openExternalUrl(data.url);
          } else {
            window.open(data.url, '_system');
          }
        }
        return;
      }
      const { error } = await abSupabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + window.location.pathname }
      });
      if (error) alert(error.message);
    });
    $('ab-email-signin')?.addEventListener('click', async () => {
      if (!abSupabase) return showAccMsg('Auth SDK is loading — please try again.', true);
      const email = ($('ab-auth-email')?.value || '').trim();
      const password = $('ab-auth-pass')?.value || '';
      if (!email || password.length < 6) return showAccMsg('Enter a valid email and password (min 6 characters).', true);
      const { data: si, error: siErr } = await abSupabase.auth.signInWithPassword({ email, password });
      if (!siErr && si && si.session) {
        applyGoogleSession(si.session);
        $('ab-account-modal')?.classList.remove('open');
        return;
      }
      const { data: su, error: suErr } = await abSupabase.auth.signUp({
        email, password,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (suErr) return showAccMsg(suErr.message || siErr?.message || 'Authentication failed.', true);
      if (su && su.session) {
        applyGoogleSession(su.session);
        $('ab-account-modal')?.classList.remove('open');
      } else {
        showAccMsg('✓ Account created! Check your email inbox to confirm your address.', false);
      }
    });
    $('ab-forgot-pass-btn')?.addEventListener('click', async () => {
      if (!abSupabase) return;
      const email = ($('ab-auth-email')?.value || '').trim();
      if (!email || !email.includes('@')) return showAccMsg('Enter your email above first, then click Forgot password.', true);
      const { error } = await abSupabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname });
      if (error) return showAccMsg(error.message, true);
      showAccMsg('✓ Password reset link sent! Check your email inbox.', false);
    });
    $('ab-prof-avatar-btn')?.addEventListener('click', () => $('ab-prof-avatar-file')?.click());
    $('ab-prof-avatar-file')?.addEventListener('change', async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        const dataUrl = await resizeAbAvatar(f);
        localStorage.setItem(USER_AVATAR_KEY, dataUrl);
        syncSubAndUserUI();
        showAccMsg('✓ Profile photo updated & cached.', false);
      } catch (err) { showAccMsg(err.message, true); }
    });
    $('ab-prof-avatar-clear')?.addEventListener('click', () => {
      localStorage.removeItem(USER_AVATAR_KEY);
      syncSubAndUserUI();
    });
    $('ab-prof-save')?.addEventListener('click', async () => {
      const name = ($('ab-prof-name')?.value || '').trim();
      if (!name) return showAccMsg('Enter a display name.', true);
      localStorage.setItem(USER_NAME_KEY, name);
      if (abSupabase) await abSupabase.auth.updateUser({ data: { full_name: name, name } }).catch(() => {});
      syncSubAndUserUI();
      showAccMsg('✓ Profile saved.', false);
    });
    $('ab-change-pass-btn')?.addEventListener('click', async () => {
      if (!abSupabase) return;
      const p1 = $('ab-new-pass-1')?.value || '';
      const p2 = $('ab-new-pass-2')?.value || '';
      if (p1.length < 6) return showAccMsg('Password must be at least 6 characters.', true);
      if (p1 !== p2) return showAccMsg('Passwords do not match.', true);
      const { error } = await abSupabase.auth.updateUser({ password: p1 });
      if (error) return showAccMsg(error.message, true);
      if ($('ab-new-pass-1')) $('ab-new-pass-1').value = '';
      if ($('ab-new-pass-2')) $('ab-new-pass-2').value = '';
      showAccMsg('✓ Password updated successfully.', false);
    });
    $('ab-acc-signout')?.addEventListener('click', async () => {
      if (abSupabase) await abSupabase.auth.signOut().catch(() => {});
      localStorage.removeItem(USER_EMAIL_KEY);
      localStorage.removeItem(USER_AVATAR_KEY);
      localStorage.removeItem(USER_NAME_KEY);
      syncSubAndUserUI();
    });
    $('ab-acc-delete')?.addEventListener('click', async () => {
      const txt = prompt('Type DELETE to erase all local AuraBusiness data and sign out:');
      if (String(txt || '').trim().toUpperCase() !== 'DELETE') return;
      if (abSupabase) await abSupabase.auth.signOut().catch(() => {});
      [USER_EMAIL_KEY, USER_AVATAR_KEY, USER_NAME_KEY, DATA_KEY, VIP_KEY].forEach((k) => { try { localStorage.removeItem(k); } catch (_) {} });
      location.reload();
    });
    $('ab-promo-apply')?.addEventListener('click', () => {
      const code = ($('ab-promo-input')?.value || '').trim().toLowerCase();
      if (code === 'ehsunny') {
        localStorage.setItem(VIP_KEY, 'ehsunny');
        if ($('ab-promo-msg')) $('ab-promo-msg').textContent = '👑 VIP Unlimited unlocked!';
        if ($('ab-promo-input')) $('ab-promo-input').value = '';
        syncSubAndUserUI();
      } else if (code === 'nosub') {
        localStorage.removeItem(VIP_KEY);
        if ($('ab-promo-msg')) $('ab-promo-msg').textContent = '🔒 Subscription closed (Preview Mode).';
        if ($('ab-promo-input')) $('ab-promo-input').value = '';
        syncSubAndUserUI();
      } else {
        if ($('ab-promo-msg')) $('ab-promo-msg').textContent = 'Invalid access code.';
      }
    });
    $('ab-mobile-mode')?.addEventListener('change', (e) => selectMode(e.target.value));
    $('ab-pm-close').onclick = () => $('ab-pricing-modal').classList.remove('open');
    const startBusinessCheckout = (cycle) => {
      const isNativeApp = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
      const productId = cycle === 'lifetime' ? 'aura_business_lifetime' : 'aura_business_yearly';
      if (isNativeApp) {
        if (window.AuraPlayBilling && typeof window.AuraPlayBilling.purchase === 'function') {
          window.AuraPlayBilling.purchase(productId);
        } else {
          alert(`Google Play Billing ready (${productId}). Live purchases activate once published on Play Store.`);
        }
        return;
      }
      const base = cycle === 'lifetime' ? STRIPE_LINKS.lifetime : STRIPE_LINKS.yearly;
      if (base) {
        const email = (localStorage.getItem(USER_EMAIL_KEY) || '').trim();
        window.location.href = email ? `${base}?prefilled_email=${encodeURIComponent(email)}` : base;
      }
    };
    $('ab-pay-yearly').onclick = () => startBusinessCheckout('yearly');
    $('ab-pay-lifetime')?.addEventListener('click', () => startBusinessCheckout('lifetime'));
    $('ab-pay-monthly')?.addEventListener('click', () => startBusinessCheckout('lifetime'));
    $('ab-lang-select').onchange = (e) => { localStorage.setItem('aurastock_lang', e.target.value); renderActiveTab(); };
    window.addEventListener('aura:country-changed', () => {
      const nc = G().getActiveCountry();
      if (!data.customized && data.seedCountry && data.seedCountry !== nc.code) {
        data = seedData(nc);
        saveData(data);
      }
      renderActiveTab();
    });
    window.AuraBusinessAPI = {
      getMetrics: calcMetrics,
      getActiveTab: () => activeTab,
      switchTab,
      startTimer() {
        if (!timerHandle) {
          timerHandle = setInterval(() => {
            timerSec++;
            const d = $('ab-timer-disp');
            if (d) d.textContent = `${String(Math.floor(timerSec / 3600)).padStart(2, '0')}:${String(Math.floor((timerSec % 3600) / 60)).padStart(2, '0')}:${String(timerSec % 60).padStart(2, '0')}`;
          }, 1000);
        }
        if (activeTab === 'crm') renderCrm();
      },
      stopTimer() {
        if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
        if (activeTab === 'crm') renderCrm();
      },
      addExpense(merchant, amount, category) {
        const dt = today();
        const lid = 'l-' + Date.now();
        data.receipts.unshift({ id: 'r-' + Date.now(), ledgerId: lid, merchant, amount: Math.abs(amount), date: dt, category: category || 'Tools & Materials', hasTax: true, img: '' });
        data.ledger.unshift({ id: lid, date: dt, desc: merchant, category: category || 'Tools & Materials', amount: -Math.abs(amount) });
        data.customized = true;
        saveData(data);
        renderActiveTab();
      },
      addRevenue(desc, amount, category, date) {
        const dt = date || today();
        data.ledger.unshift({ id: 'l-' + Date.now(), date: dt, desc, category: category || 'Client Revenue', amount: Math.abs(amount) });
        data.customized = true;
        saveData(data);
        renderActiveTab();
      },
      sendItemsToInvoice(client, items, includeTax) {
        data.draftInv.client = client || data.draftInv.client;
        data.draftInv.items = Array.isArray(items) && items.length ? items : data.draftInv.items;
        if (typeof includeTax === 'boolean') data.draftInv.includeTax = includeTax;
        data.draftInv.docType = 'invoice';
        data.customized = true;
        saveData(data);
        switchTab('invoices');
      }
    };

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    renderActiveTab();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
