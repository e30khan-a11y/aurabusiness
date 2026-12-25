/* ==========================================================================
   AuraBusiness — Standalone Global Business App
   Modes: Freelancer / Business | Tradie / Contractor | Uber / Rideshare / Gig
   25 Countries + 16 Languages via AuraGlobal + BYOK Gemini API Key ($0 cost)
   ========================================================================== */
(function () {
  'use strict';

  const STORE_KEY = 'aurabusiness_data_v1';
  const MODE_KEY = 'aurabusiness_mode_v1';
  const THEME_KEY = 'aurabusiness_theme_v1';
  const GEMINI_KEY = 'aurabusiness_gemini_key_v1';
  const LOGO_KEY = 'aurabusiness_logo_v1';

  // Configure your Stripe Payment Links here
  const STRIPE_LINKS = {
    monthly: 'https://buy.stripe.com/7sY7sN2RCcHbdAW46ges004', // $5/mo
    yearly: '' // TODO: paste your $50/yr Stripe Payment Link here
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
        client: 'Valued Client',
        address: c.name,
        dueDays: 7,
        includeTax: true,
        theme: 'ocean',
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
    invoices: { en:'Voice Invoices', fa:'فاکتور صوتی و PDF', ar:'الفواتير الصوتية', hi:'वॉइस इनवॉइस', id:'Faktur Suara', de:'Sprachrechnungen', fr:'Factures vocales', es:'Facturas por voz', it:'Fatture vocali', pt:'Faturas por voz', tr:'Sesli Faturalar', zh:'语音发票', ja:'音声請求書', ko:'음성 청구서', vi:'Hóa đơn giọng nói', ru:'Голосовые счета' },
    crm: { en:'Clients & Timer', fa:'مشتریان و تایمر کار', ar:'العملاء والمؤقت', hi:'ग्राहक और टाइमर', id:'Klien & Timer', de:'Kunden & Timer', fr:'Clients & Chrono', es:'Clientes y Cronómetro', it:'Clienti e Timer', pt:'Clientes e Timer', tr:'Müşteriler ve Sayaç', zh:'客户与计时器', ja:'顧客・タイマー', ko:'고객 및 타이머', vi:'Khách hàng & Hẹn giờ', ru:'Клиенты и таймер' },
    receipts: { en:'Receipts & Expenses', fa:'رسیدها و هزینه‌ها', ar:'الإيصالات والمصاريف', hi:'रसीदें और खर्च', id:'Struk & Pengeluaran', de:'Belege & Ausgaben', fr:'Reçus & Dépenses', es:'Recibos y Gastos', it:'Ricevute e Spese', pt:'Recibos e Despesas', tr:'Fişler ve Giderler', zh:'收据与支出', ja:'領収書・経費', ko:'영수증 및 경비', vi:'Hóa đơn & Chi phí', ru:'Чеки и расходы' },
    gig: { en:'Rideshare & GPS Log', fa:'رانندگان و GPS', ar:'الرحلات وسجل GPS', hi:'राइडशेयर और GPS लॉग', id:'Driver & Log GPS', de:'Fahrtenbuch & GPS', fr:'Trajets & GPS', es:'Viajes y GPS', it:'Viaggi e GPS', pt:'Corridas e GPS', tr:'Sürücü ve GPS', zh:'网约车与GPS记录', ja:'配車・GPS記録', ko:'운행 및 GPS 기록', vi:'Tài xế & Nhật ký GPS', ru:'Поездки и GPS' },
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
      freelancer: ['💼 Freelancer & Business Hub', `Invoices, CRM, Receipts & ${c.taxAuthority} ${c.taxName}`],
      tradie: ['🔧 Tradie & Contractor Hub', `Quotes, Jobs, Materials, GPS Logbook & ${c.taxAuthority}`],
      uber: ['🚗 Uber / Rideshare & Gig Hub', `Quarterly ${c.taxName}, GPS (${c.mileageUnit}) & Fuel Credits`]
    };
    const [t, s] = modeTitles[activeMode] || modeTitles.freelancer;
    if ($('ab-page-title')) $('ab-page-title').textContent = t;
    if ($('ab-page-sub')) $('ab-page-sub').textContent = s;

    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === activeMode));
  }

  function renderActiveTab() {
    const c = G().getActiveCountry();
    if (activeTab === 'dashboard') renderDashboard();
    else if (activeTab === 'invoices') renderInvoices();
    else if (activeTab === 'crm') renderCrm();
    else if (activeTab === 'receipts') renderReceipts();
    else if (activeTab === 'gig') renderGig();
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
          <h3>⚡ Quick Business Actions</h3>
          <p class="sub">Jump straight into daily invoicing, job tracking, or expense logging.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn primary" id="qa-inv">🎙️ New Voice Invoice</button>
            <button type="button" class="btn" id="qa-rcp">📸 Log Receipt</button>
            <button type="button" class="btn" id="qa-gps">🚗 Start GPS / Gig Log</button>
            <button type="button" class="btn" id="qa-tax">🧾 Export Tax &amp; P&amp;L</button>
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
    $('qa-inv').onclick = () => switchTab('invoices');
    $('qa-rcp').onclick = () => switchTab('receipts');
    $('qa-gps').onclick = () => switchTab('gig');
    $('qa-tax').onclick = () => switchTab('tax');
  }

  // --- VOICE-TO-INVOICE & A4 STUDIO ---
  function calcDraftTotals(d, c) {
    const sub = (d.items || []).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.rate) || 0), 0);
    const rate = Number(c.taxRate) || 0;
    const tax = d.includeTax ? sub * (rate / 100) : 0;
    return { sub, tax, total: sub + tax, rate };
  }

  let lastCsvMsg = '';
  function buildInvoicePreviewHtml(d, c, logo) {
    const tot = calcDraftTotals(d, c);
    return `
      <div class="inv-sheet theme-${esc(d.theme)}">
        <div class="inv-head">
          <div>
            ${logo ? `<img src="${logo}" alt="Logo" style="max-height:44px;margin-bottom:6px;display:block;" />` : ''}
            <h2 style="margin:0;">${esc(data.biz.name)}</h2>
            <div style="font-size:0.78rem;color:#475569;">${esc(c.bizIdLabel.split('(')[0])}: ${esc(data.biz.taxId || '—')}</div>
            <div style="font-size:0.78rem;color:#475569;">${esc(data.biz.contact)}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:1.35rem;font-weight:900;">${d.includeTax ? 'TAX INVOICE' : 'INVOICE'}</div>
            <div style="font-size:0.82rem;"><strong>${esc(d.num)}</strong></div>
            <div style="font-size:0.76rem;color:#475569;">${esc(G().formatDisplayDate(today()))}</div>
          </div>
        </div>
        <div style="margin-bottom:10px;">
          <div style="font-size:0.72rem;text-transform:uppercase;color:#64748b;font-weight:700;">Bill To</div>
          <strong>${esc(d.client)}</strong>
          <div style="font-size:0.78rem;color:#475569;">${esc(d.address)}</div>
        </div>
        <table class="inv-table">
          <thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
          <tbody>
            ${d.items.map((it) => `<tr><td>${esc(it.desc)}</td><td class="num">${it.qty}</td><td class="num">${esc(fmt(it.rate))}</td><td class="num">${esc(fmt((Number(it.qty) || 0) * (Number(it.rate) || 0)))}</td></tr>`).join('')}
          </tbody>
        </table>
        <div class="inv-totals">
          <div class="inv-tot-row"><span>Subtotal</span><span>${esc(fmt(tot.sub))}</span></div>
          ${d.includeTax ? `<div class="inv-tot-row"><span>${esc(c.taxName)} (${tot.rate}%)</span><span>${esc(fmt(tot.tax))}</span></div>` : ''}
          <div class="inv-tot-row grand"><span>Total (${esc(c.currency)})</span><span>${esc(fmt(tot.total))}</span></div>
        </div>
        <div style="margin-top:16px;padding-top:10px;border-top:1px solid #e2e8f0;font-size:0.78rem;color:#475569;">
          <strong>Payment:</strong> ${esc(data.biz.payment || c.paymentLabel)} · Ref: ${esc(d.num)}
        </div>
      </div>`;
  }

  function renderInvoices() {
    const c = G().getActiveCountry();
    const d = data.draftInv;
    const logo = localStorage.getItem(LOGO_KEY) || '';
    const el = $('tab-invoices');

    el.innerHTML = `
      <div class="grid-2">
        <div class="card no-print">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3 style="margin:0;">🎙️ Voice-to-Invoice Editor</h3>
            <button type="button" class="btn sm primary" id="inv-mic-btn">🎙️ Speak Job</button>
          </div>
          <input type="text" dir="auto" id="inv-voice-txt" class="input" placeholder="e.g. 3 hours electrical repair at 85 for Sarah" />
          <button type="button" class="btn sm" id="inv-parse-btn" style="margin-top:6px;">Parse into Invoice</button>

          <div class="form-grid" style="margin-top:12px;">
            <div class="field"><label>Your Business</label><input dir="auto" id="inv-biz-name" class="input" value="${esc(data.biz.name)}" /></div>
            <div class="field"><label>${esc(c.bizIdLabel)}</label><input dir="auto" id="inv-biz-id" class="input" value="${esc(data.biz.taxId)}" placeholder="${esc(c.bizIdPlaceholder)}" /></div>
            <div class="field"><label>Payment (${esc(c.paymentLabel)})</label><input dir="auto" id="inv-biz-pay" class="input" value="${esc(data.biz.payment)}" placeholder="${esc(c.paymentPlaceholder)}" /></div>
            <div class="field"><label>Invoice #</label><input dir="auto" id="inv-num" class="input" value="${esc(d.num)}" /></div>
            <div class="field"><label>Client Name</label><input dir="auto" id="inv-client" class="input" value="${esc(d.client)}" /></div>
            <div class="field"><label>Theme</label>
              <select id="inv-theme" class="select">
                <option value="ocean" ${d.theme === 'ocean' ? 'selected' : ''}>Ocean Blue</option>
                <option value="slate" ${d.theme === 'slate' ? 'selected' : ''}>Executive Slate</option>
                <option value="emerald" ${d.theme === 'emerald' ? 'selected' : ''}>Emerald Green</option>
                <option value="gold" ${d.theme === 'gold' ? 'selected' : ''}>Obsidian Gold</option>
              </select>
            </div>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;margin:6px 0;cursor:pointer;">
            <input type="checkbox" id="inv-tax-chk" ${d.includeTax ? 'checked' : ''} /> Add ${esc(c.taxName)} (${c.taxRate}%)
          </label>
          <div class="field" style="margin-bottom:8px;">
            <label>Business Logo (Local)</label>
            <input type="file" id="inv-logo-file" accept="image/*" class="input" />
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
          </div>
        </div>

        <div>
          <div id="ab-inv-preview-host">${buildInvoicePreviewHtml(d, c, logo)}</div>

          <div class="card no-print" style="margin-top:14px;">
            <h3>Saved Invoices (${data.invoices.length})</h3>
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
    $('inv-theme').onchange = (e) => { d.theme = e.target.value; saveData(data); refreshPreviewOnly(); };
    $('inv-tax-chk').onchange = (e) => { d.includeTax = e.target.checked; saveData(data); refreshPreviewOnly(); };
    $('inv-logo-file').onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => { try { localStorage.setItem(LOGO_KEY, r.result); } catch (_) {} refreshPreviewOnly(); };
      r.readAsDataURL(f);
    };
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
    $('inv-wa').onclick = () => {
      const liveTot = calcDraftTotals(d, c).total;
      const msg = encodeURIComponent(`Hi ${d.client}, here is invoice ${d.num} from ${data.biz.name} for ${fmt(liveTot)} (${c.currency}). Payment: ${data.biz.payment || c.paymentLabel} (Ref: ${d.num}).`);
      window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
    };
    $('inv-save-post').onclick = () => {
      const liveTot = calcDraftTotals(d, c).total;
      const baseId = d.num.trim() || ('INV-' + Date.now());
      const uniqueId = data.invoices.some((x) => x.id === baseId) ? `${baseId}-${String(Date.now()).slice(-3)}` : baseId;
      const saved = { id: uniqueId, client: d.client, address: d.address, date: today(), dueDays: 7, status: 'unpaid', includeTax: d.includeTax, items: JSON.parse(JSON.stringify(d.items)) };
      data.invoices.unshift(saved);
      data.ledger.unshift({ id: 'l-' + Date.now(), date: today(), desc: `${uniqueId} — ${d.client}`, category: 'Client Revenue', amount: liveTot });
      d.num = 'INV-' + (1000 + data.invoices.length + 1);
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

  // --- RECEIPTS & EXPENSES ---
  function renderReceipts() {
    const c = G().getActiveCountry();
    const rate = Number(c.taxRate) || 0;
    const div = rate > 0 ? rate / (100 + rate) : 0;
    const total = data.receipts.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const credits = data.receipts.reduce((s, r) => s + (r.hasTax ? (Number(r.amount) || 0) * div : 0), 0);
    const el = $('tab-receipts');

    el.innerHTML = `
      <div class="card">
        <h3>📸 Receipt Vault &amp; Expense Logger</h3>
        <div class="sub">${data.receipts.length} receipts · Total ${esc(fmt(total))} · ${esc(c.taxName)} Credits: <strong class="green">${esc(fmt(credits))}</strong></div>
        <div class="form-grid" style="margin-top:12px;">
          <input id="r-merch" class="input" placeholder="Merchant / Store" />
          <input id="r-amt" class="input" type="number" step="${c.zeroDecimals ? '1' : '0.01'}" placeholder="Amount (${esc(c.currency)})" />
          <select id="r-cat" class="select"><option>Tools &amp; Materials</option><option>Vehicle &amp; Fuel</option><option>Office Supplies</option><option>Software</option><option>Utilities</option></select>
          <input id="r-date" class="input" type="date" value="${today()}" />
        </div>
        <label style="display:flex;align-items:center;gap:6px;font-size:0.8rem;margin:6px 0;"><input type="checkbox" id="r-tax" checked /> Includes ${esc(c.taxName)} (${rate}%) Credit</label>
        <button type="button" class="btn primary" id="r-save">+ Save Receipt &amp; Post to Ledger</button>
        <div style="margin-top:12px;">
          ${data.receipts.map((r) => `
            <div class="row-item">
              <div><strong>${esc(r.merchant)}</strong><div class="sub">${esc(G().formatDisplayDate(r.date))} · ${esc(r.category)}</div></div>
              <div style="display:flex;gap:8px;align-items:center;">
                <strong class="amt red">${esc(fmt(r.amount))}</strong>
                <button type="button" class="btn danger sm" data-del-r="${esc(r.id)}">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    $('r-save').onclick = () => {
      const merchant = $('r-merch').value.trim();
      const amount = parseFloat($('r-amt').value) || 0;
      if (!merchant || amount <= 0) return;
      const dt = $('r-date').value || today();
      const cat = $('r-cat').value;
      const lid = 'l-' + Date.now();
      data.receipts.unshift({ id: 'r-' + Date.now(), ledgerId: lid, merchant, amount, date: dt, category: cat, hasTax: $('r-tax').checked });
      data.ledger.unshift({ id: lid, date: dt, desc: merchant, category: cat, amount: -amount });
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
          <input type="password" id="ab-gem-key" class="input" value="${esc(curKey)}" placeholder="AIza..." />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn primary" id="ab-gem-save">Save Key</button>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="btn">🔑 Get Free Gemini Key →</a>
          <button type="button" class="btn" id="ab-update-btn">🔄 Check for Update</button>
          <button type="button" class="btn danger" id="ab-reset-btn">Reset Demo Data</button>
        </div>
        <div id="ab-set-msg" class="sub" style="margin-top:8px;"></div>
      </div>
    `;
    $('ab-gem-save').onclick = () => {
      localStorage.setItem(GEMINI_KEY, $('ab-gem-key').value.trim());
      $('ab-set-msg').textContent = '✓ Saved locally!';
    };
    $('ab-update-btn').onclick = async () => {
      if (window.AuraBusinessNative && typeof window.AuraBusinessNative.checkForUpdate === 'function') {
        $('ab-set-msg').textContent = '🔄 Checking GitHub Releases & syncing latest update...';
        window.AuraBusinessNative.checkForUpdate();
      } else {
        $('ab-set-msg').textContent = '🔄 Refreshing latest web version...';
        try { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch (_) {}
        setTimeout(() => location.reload(), 300);
      }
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
    if (localStorage.getItem(THEME_KEY) === 'light') document.body.classList.add('light');
    document.querySelectorAll('.nav-item, .m-nav-btn').forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });
    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.onclick = () => {
        activeMode = b.dataset.mode;
        localStorage.setItem(MODE_KEY, activeMode);
        if (activeMode === 'uber') switchTab('gig');
        else if (activeMode === 'tradie') switchTab('invoices');
        else renderActiveTab();
      };
    });
    $('ab-country-btn').onclick = openCountryModal;
    $('ab-cm-close').onclick = () => $('ab-country-modal').classList.remove('open');
    $('ab-cm-search').oninput = (e) => renderCountryGrid(e.target.value);
    $('ab-pricing-btn').onclick = () => $('ab-pricing-modal').classList.add('open');
    $('ab-top-pricing-btn')?.addEventListener('click', () => $('ab-pricing-modal').classList.add('open'));
    $('ab-top-settings-btn')?.addEventListener('click', () => switchTab('settings'));
    $('ab-mobile-mode')?.addEventListener('change', (e) => {
      activeMode = e.target.value;
      localStorage.setItem(MODE_KEY, activeMode);
      if (activeMode === 'uber') switchTab('gig');
      else if (activeMode === 'tradie') switchTab('invoices');
      else renderActiveTab();
    });
    $('ab-pm-close').onclick = () => $('ab-pricing-modal').classList.remove('open');
    $('ab-pay-monthly').onclick = () => { if (STRIPE_LINKS.monthly) window.location.href = STRIPE_LINKS.monthly; };
    $('ab-pay-yearly').onclick = () => {
      if (STRIPE_LINKS.yearly) window.location.href = STRIPE_LINKS.yearly;
      else alert('Paste your $50/yr Stripe Payment Link into business.js (STRIPE_LINKS.yearly)!');
    };
    $('ab-lang-select').onchange = (e) => { localStorage.setItem('aurastock_lang', e.target.value); renderActiveTab(); };
    $('ab-theme-btn').onclick = () => {
      document.body.classList.toggle('light');
      localStorage.setItem(THEME_KEY, document.body.classList.contains('light') ? 'light' : 'dark');
    };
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
        data.receipts.unshift({ id: 'r-' + Date.now(), merchant, amount, date: dt, category: category || 'Tools & Materials', hasTax: true });
        data.ledger.unshift({ id: 'l-' + Date.now(), date: dt, desc: merchant, category: category || 'Tools & Materials', amount: -Math.abs(amount) });
        saveData(data);
        renderActiveTab();
      }
    };

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    renderActiveTab();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
