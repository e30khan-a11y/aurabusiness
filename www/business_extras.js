/* ==========================================================================
   AuraBusiness Extras — NDIS 2025-26 / Global Care Shifts + PRODA CSV,
   1-Click Bank Reconciliation Queue & Global Tax Toolkit (WFH + Tax ID + Checklist)
   ========================================================================== */
(function () {
  'use strict';

  const NDIS_KEY = 'aurabiz_ndis_shifts_v1';
  const REC_KEY = 'aurabiz_rec_queue_v1';
  const WFH_KEY = 'aurabiz_wfh_log_v1';
  const CHK_KEY = 'aurabiz_tax_chk_v1';

  const NDIS_CATALOGUE = {
    '01_011_0107_1_1': { label: 'Self-Care — Weekday Daytime (6am–8pm)', cap: 70.23, unit: 'hrs' },
    '01_002_0107_1_1': { label: 'Self-Care — Weekday Evening (8pm–12am)', cap: 77.38, unit: 'hrs' },
    '01_015_0107_1_1': { label: 'Self-Care — Weekday Night (12am–6am)', cap: 78.81, unit: 'hrs' },
    '01_013_0107_1_1': { label: 'Self-Care — Saturday', cap: 98.83, unit: 'hrs' },
    '01_014_0107_1_1': { label: 'Self-Care — Sunday', cap: 127.43, unit: 'hrs' },
    '01_012_0107_1_1': { label: 'Self-Care — Public Holiday', cap: 156.03, unit: 'hrs' },
    '01_010_0107_1_1': { label: 'Night-Time Sleepover (Per Shift)', cap: 297.60, unit: 'shift' },
    '04_104_0125_6_1': { label: 'Social & Community Access — Weekday', cap: 70.23, unit: 'hrs' },
    '04_105_0125_6_1': { label: 'Social & Community Access — Saturday', cap: 98.83, unit: 'hrs' },
    '04_106_0125_6_1': { label: 'Social & Community Access — Sunday', cap: 127.43, unit: 'hrs' }
  };

  const CHECKLIST_ITEMS = [
    { id: 'c1', text: 'Annual Income Statements, Invoices & Bank Interest Summaries' },
    { id: 'c2', text: 'Work From Home (WFH) Log & Home Utility / Internet Bills' },
    { id: 'c3', text: 'Business Vehicle GPS / Mileage Logbook & Fuel / Maintenance Receipts' },
    { id: 'c4', text: 'Platform / Rideshare / E-Commerce Annual Payout Summary' },
    { id: 'c5', text: 'Tools, Laptop, Camera & Equipment Receipts (Asset Write-Off)' },
    { id: 'c6', text: 'Protective Gear, Uniforms, Software & Professional Licenses' },
    { id: 'c7', text: 'Business Insurance, Accounting Fees & Education Courses' },
    { id: 'c8', text: 'Retirement / Super / Pension Contribution & Charity Receipts' }
  ];

  const $ = (id) => document.getElementById(id);
  const G = () => window.AuraGlobal;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const today = () => (G() && G().todayLocal ? G().todayLocal() : new Date().toISOString().slice(0, 10));
  const fmt = (n) => (G() ? G().formatMoney(Number(n) || 0) : `$${(Number(n) || 0).toFixed(2)}`);

  function loadJ(k, fb) { try { const r = JSON.parse(localStorage.getItem(k) || 'null'); return r ?? fb; } catch (_) { return fb; } }
  function saveJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

  // =========================================================================
  // 1. NDIS 2025-26 & GLOBAL CARE SHIFT HUB + PRODA BULK CSV
  // =========================================================================
  function renderNdisTab(el, api) {
    const c = G().getActiveCountry();
    const isAU = c.code === 'AU';
    const shifts = loadJ(NDIS_KEY, []);
    const kmRate = isAU ? 1.00 : (Number(c.mileageRate) || 0.70);
    const unit = c.mileageUnit || 'km';
    const totalClaim = shifts.reduce((s, x) => s + (Number(x.total) || 0), 0);

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>🩺 ${isAU ? 'NDIS Support Worker Hub (2025–26 Price Guide)' : `${esc(c.flag)} ${esc(c.name)} Care &amp; Support Shift Hub`}</h3>
          <p class="sub">${isAU ? 'Official NDIS Item Codes, Price Cap Guard, $1.00/km Travel, Voice Shift Notes &amp; NDIA PRODA Bulk CSV (GST-Free P2).' : `Log care/support shifts, travel (${esc(fmt(kmRate))}/${esc(unit)}), shift notes &amp; send straight to Invoice.`}</p>

          <div class="form-grid">
            <div class="field"><label>${isAU ? 'Participant Name' : 'Client Name'}</label><input dir="auto" id="nd-part" class="input" placeholder="e.g. Daniel Cooper" /></div>
            <div class="field"><label>${isAU ? 'NDIS # (9 Digits)' : 'Client / Plan ID'}</label><input dir="auto" id="nd-num" class="input" placeholder="${isAU ? '431 289 504' : 'ID-001'}" /></div>
            <div class="field"><label>Date</label><input type="date" id="nd-date" class="input" value="${today()}" /></div>
            <div class="field"><label>${isAU ? 'NDIS Support Item' : 'Shift Type'}</label>
              <select id="nd-code" class="select">
                ${Object.entries(NDIS_CATALOGUE).map(([k, v]) => `<option value="${k}">${isAU ? `${k} — ` : ''}${esc(v.label)}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Hours</label><input type="number" id="nd-hrs" class="input" value="3" step="0.5" min="0" /></div>
            <div class="field"><label>Rate (${esc(c.currency)})</label><input type="number" id="nd-rate" class="input" value="${isAU ? 70.23 : G().scaleFromUsd(45, c)}" step="${c.zeroDecimals ? '1' : '0.01'}" /></div>
            <div class="field"><label>Travel (${esc(unit)})</label><input type="number" id="nd-km" class="input" value="15" step="1" min="0" /></div>
          </div>

          <div class="field" style="margin:6px 0;">
            <label>Audit-Ready Shift Note (Type or Dictate)</label>
            <textarea dir="auto" id="nd-note" class="input" rows="2" placeholder="Supported participant with community access, groceries and meal prep..."></textarea>
          </div>
          <div id="nd-preview" class="row-item" style="margin-top:8px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn primary" id="nd-save">+ Save Shift &amp; Post</button>
            <button type="button" class="btn" id="nd-to-inv">🧾 Send to Invoice</button>
            <button type="button" class="btn" id="nd-proda">📥 ${isAU ? 'Export PRODA CSV (P2)' : 'Export Shifts CSV'}</button>
          </div>
        </div>

        <div class="card">
          <h3>Saved Shifts (${shifts.length}) · <span class="green amt">${esc(fmt(totalClaim))}</span></h3>
          ${shifts.map((sh) => `
            <div class="row-item">
              <div>
                <strong>${esc(sh.participant || 'Client')}</strong> ${isAU ? `<span class="badge">${esc(sh.code)}</span>` : ''}
                <div class="sub">${esc(G().formatDisplayDate(sh.date))} · ${sh.hrs}h + ${sh.km} ${esc(unit)}</div>
                ${sh.note ? `<div class="sub" style="margin-top:2px;">📝 ${esc(sh.note.slice(0, 90))}</div>` : ''}
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <strong class="amt green">${esc(fmt(sh.total))}</strong>
                <button type="button" class="btn danger sm" data-del-nd="${esc(sh.id)}">✕</button>
              </div>
            </div>
          `).join('') || '<div class="sub">No shifts logged yet.</div>'}
        </div>
      </div>
    `;

    const calcPrev = () => {
      const code = $('nd-code').value;
      const item = NDIS_CATALOGUE[code] || NDIS_CATALOGUE['01_011_0107_1_1'];
      const hrs = parseFloat($('nd-hrs').value) || 0;
      const rate = parseFloat($('nd-rate').value) || 0;
      const km = parseFloat($('nd-km').value) || 0;
      const total = (item.unit === 'shift' ? rate : hrs * rate) + km * kmRate;
      const overCap = isAU && rate > item.cap + 0.01;
      $('nd-preview').innerHTML = `
        <span>${isAU ? `2025–26 Cap: ${fmt(item.cap)}/${item.unit}` : 'Shift Total'} ${overCap ? '<span class="badge danger">⚠ Over NDIS Cap!</span>' : '<span class="badge ok">✓ Ready</span>'}</span>
        <strong class="amt green" style="font-size:1.05rem;">${esc(fmt(total))}</strong>
      `;
      return { code, item, hrs, rate, km, total };
    };
    $('nd-code').onchange = () => {
      if (isAU) {
        const it = NDIS_CATALOGUE[$('nd-code').value];
        if (it) $('nd-rate').value = it.cap;
      }
      calcPrev();
    };
    ['nd-hrs', 'nd-rate', 'nd-km'].forEach((id) => $(id).oninput = calcPrev);
    calcPrev();

    $('nd-save').onclick = () => {
      const p = calcPrev();
      const participant = $('nd-part').value.trim() || 'Client';
      const sh = { id: 'nd-' + Date.now(), participant, ndisNum: $('nd-num').value.trim(), date: $('nd-date').value || today(), code: p.code, hrs: p.hrs, rate: p.rate, km: p.km, note: $('nd-note').value.trim(), total: p.total };
      shifts.unshift(sh);
      saveJ(NDIS_KEY, shifts.slice(0, 120));
      api.addRevenue(`${isAU ? 'NDIS Shift' : 'Care Shift'} — ${participant}`, p.total, 'Care Services', sh.date);
      renderNdisTab(el, api);
    };
    $('nd-to-inv').onclick = () => {
      const p = calcPrev();
      const participant = $('nd-part').value.trim() || 'Client';
      api.sendItemsToInvoice(participant, [
        { desc: `${isAU ? p.code + ' ' : ''}${p.item.label}`, qty: p.item.unit === 'shift' ? 1 : p.hrs, rate: p.rate },
        ...(p.km > 0 ? [{ desc: `Provider Travel (${unit})`, qty: p.km, rate: kmRate }] : [])
      ], !isAU);
    };
    $('nd-proda').onclick = () => {
      if (!shifts.length) { alert('Save at least one shift first.'); return; }
      const rows = isAU
        ? [['RegistrationNumber','NDISNumber','SupportsDeliveredFrom','SupportsDeliveredTo','SupportNumber','ClaimReference','Quantity','Hours','UnitPrice','GSTCode','AuthorisedBy','ParticipantApproved','InKindFundingProgram','ClaimType','CancellationReason','ABN of Support Provider']]
        : [['Date','Client','ID','Hours','Rate','Travel','Total','Note']];
      shifts.forEach((sh) => {
        if (isAU) rows.push(['', (sh.ndisNum || '').replace(/\D/g, ''), sh.date, sh.date, sh.code, `NDIS-${String(sh.id).slice(-5)}`, '', sh.hrs, Number(sh.rate).toFixed(2), 'P2', '', 'Y', '', '', '', '']);
        else rows.push([sh.date, `"${sh.participant}"`, sh.ndisNum, sh.hrs, sh.rate, sh.km, sh.total.toFixed(2), `"${(sh.note || '').replace(/"/g, '""')}"`]);
      });
      const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = isAU ? `NDIS_PRODA_Bulk_Claim_${today()}.csv` : `Care_Shifts_${today()}.csv`;
      a.click();
    };
    el.querySelectorAll('[data-del-nd]').forEach((b) => {
      b.onclick = () => { saveJ(NDIS_KEY, shifts.filter((x) => x.id !== b.dataset.delNd)); renderNdisTab(el, api); };
    });
  }

  // =========================================================================
  // 2. 1-CLICK BANK RECONCILIATION QUEUE
  // =========================================================================
  function seedRecFeed(c) {
    const m = c.sampleMerchants || ['Supermarket', 'Online Store', 'Fuel Station', 'Hardware Store', 'Cafe'];
    const sc = (u) => G().scaleFromUsd(u, c);
    return [
      { id: 'rec-1', date: today(), merchant: `CLIENT TRANSFER — INV-1002`, amount: sc(420), cat: 'Client Revenue' },
      { id: 'rec-2', date: today(), merchant: (m[3] || 'HARDWARE SUPPLIES').toUpperCase(), amount: -sc(95), cat: 'Tools & Materials' },
      { id: 'rec-3', date: today(), merchant: (m[2] || 'FUEL STATION').toUpperCase(), amount: -sc(52), cat: 'Vehicle & Fuel' },
      { id: 'rec-4', date: today(), merchant: 'INTERNET & PHONE PLAN', amount: -sc(48), cat: 'Utilities' }
    ];
  }

  function renderReconcileTab(el, api) {
    const c = G().getActiveCountry();
    let queue = loadJ(REC_KEY, null);
    if (!Array.isArray(queue)) { queue = seedRecFeed(c); saveJ(REC_KEY, queue); }
    const total = Math.max(4, queue.length);
    const pct = Math.min(100, Math.round(((4 - queue.length) / 4) * 100));

    el.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <h3>⚡ 1-Click Bank Feed Reconciliation</h3>
            <p class="sub">${queue.length} items remaining · Match bank feeds directly into your Business Ledger &amp; ${esc(c.taxName)} report.</p>
          </div>
          <button type="button" class="btn sm" id="rec-reset">↻ Load Demo Feed</button>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.max(0, pct)}%"></div></div>
        <div style="margin-top:12px;">
          ${queue.map((item) => `
            <div class="row-item">
              <div>
                <strong>${esc(item.merchant)}</strong>
                <div class="sub">${esc(G().formatDisplayDate(item.date))} · Suggested: <span class="badge">${esc(item.cat)}</span></div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <strong class="amt ${item.amount >= 0 ? 'green' : 'red'}">${item.amount >= 0 ? '+' : ''}${esc(fmt(item.amount))}</strong>
                <button type="button" class="btn primary sm" data-rec-ok="${esc(item.id)}">✓ Match</button>
              </div>
            </div>
          `).join('') || '<div class="row-item"><span>🎉 All bank feeds reconciled!</span></div>'}
        </div>
      </div>
    `;
    $('rec-reset').onclick = () => { saveJ(REC_KEY, seedRecFeed(c)); renderReconcileTab(el, api); };
    el.querySelectorAll('[data-rec-ok]').forEach((b) => {
      b.onclick = () => {
        const hit = queue.find((x) => x.id === b.dataset.recOk);
        if (hit) {
          if (hit.amount >= 0) api.addRevenue(hit.merchant, hit.amount, hit.cat, hit.date);
          else api.addExpense(hit.merchant, Math.abs(hit.amount), hit.cat);
          saveJ(REC_KEY, queue.filter((x) => x.id !== hit.id));
          renderReconcileTab(el, api);
        }
      };
    });
  }

  // =========================================================================
  // 3. GLOBAL TAX TOOLKIT (WFH DIARY + TAX ID VALIDATOR + THRESHOLD + CHECKLIST)
  // =========================================================================
  function validateTaxId(raw, c) {
    const cleaned = String(raw || '').trim().toUpperCase();
    const digits = cleaned.replace(/\D/g, '');
    if (!cleaned) return { ok: false, msg: `Enter your ${c.bizIdLabel}...` };
    if (c.code === 'AU') {
      if (digits.length !== 11) return { ok: false, msg: `ABN must be 11 digits (currently ${digits.length}).` };
      const w = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
      let sum = 0;
      for (let i = 0; i < 11; i++) sum += (parseInt(digits[i], 10) - (i === 0 ? 1 : 0)) * w[i];
      return sum % 89 === 0
        ? { ok: true, msg: `✓ Valid Official Australian ABN (${digits.slice(0,2)} ${digits.slice(2,5)} ${digits.slice(5,8)} ${digits.slice(8,11)}) — Passed ATO Mod-89!` }
        : { ok: false, msg: '✕ Invalid ABN Checksum (ATO Mod-89 failed).' };
    }
    const rules = {
      US: /^\d{9}$/, IN: /^(\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]|[A-Z]{5}\d{4}[A-Z])$/,
      ID: /^\d{15,16}$/, DE: /^DE\d{9}$/, FR: /^(\d{14}|FR[A-Z0-9]{2}\d{9})$/,
      UK: /^((GB)?\d{9}(\d{3})?|\d{10})$/, CA: /^\d{9}(RT\d{4})?$/, BR: /^(\d{11}|\d{14})$/,
      MX: /^[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}$/, JP: /^T\d{13}$/, TR: /^(\d{10}|\d{11})$/,
      AE: /^\d{15}$/, SA: /^\d{15}$/, IR: /^\d{10,12}$/
    };
    const compact = cleaned.replace(/[\s\-./]/g, '');
    const re = rules[c.code];
    const ok = re ? (re.test(compact) || re.test(digits)) : compact.length >= 6;
    return ok ? { ok: true, msg: `✓ Valid ${c.name} ${c.bizIdLabel} format!` } : { ok: false, msg: `✕ Expected format: ${c.bizIdPlaceholder}` };
  }

  function renderToolkitTab(el) {
    const c = G().getActiveCountry();
    const wfh = loadJ(WFH_KEY, []);
    const checks = loadJ(CHK_KEY, {});
    const totalUnits = wfh.reduce((s, x) => s + (Number(x.qty) || 0), 0);
    const totalDed = totalUnits * (Number(c.wfhRate) || 0.70);
    const doneCnt = CHECKLIST_ITEMS.filter((i) => checks[i.id]).length;
    const chkPct = Math.round((doneCnt / CHECKLIST_ITEMS.length) * 100);
    const limit = Number(c.gstThreshold) || 75000;

    el.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3>🏠 ${esc(c.flag)} Work From Home Diary (${esc(fmt(c.wfhRate))}/${esc(c.wfhUnit)})</h3>
          <div class="row-item">
            <span>${totalUnits.toFixed(1)} ${esc(c.wfhUnit)} logged</span>
            <strong class="amt green">${esc(fmt(totalDed))}</strong>
          </div>
          <div class="form-grid">
            <input type="date" id="tk-date" class="input" value="${today()}" />
            <input type="number" id="tk-qty" class="input" value="7.5" step="0.5" placeholder="${esc(c.wfhUnit)}" />
            <input type="text" dir="auto" id="tk-note" class="input" placeholder="Note" />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn primary sm" id="tk-add">+ Log WFH</button>
            <button type="button" class="btn sm" id="tk-csv">Export CSV</button>
          </div>
          <div style="margin-top:10px;">
            ${wfh.slice(0, 8).map((x) => `<div class="row-item"><span>${esc(G().formatDisplayDate(x.date))} · ${x.qty} ${esc(c.wfhUnit)}</span><span><strong class="amt green">${esc(fmt(x.qty * c.wfhRate))}</strong> <button type="button" class="btn danger sm" data-del-wfh="${esc(x.id)}">✕</button></span></div>`).join('')}
          </div>
        </div>

        <div class="card">
          <h3>🔍 ${esc(c.bizIdLabel)} Validator &amp; ${esc(c.taxName)} Threshold</h3>
          <input type="text" dir="auto" id="tk-id-inp" class="input" value="${c.code === 'AU' ? '51 824 753 556' : ''}" placeholder="${esc(c.bizIdPlaceholder)}" />
          <div id="tk-id-res" class="sub" style="margin:6px 0 12px;font-weight:700;"></div>

          <div class="field"><label>Annual Turnover (${esc(c.currency)}) — Threshold: ${esc(fmt(limit))}</label>
            <input type="number" id="tk-turn" class="input" value="${Math.round(limit * 0.6)}" step="1000" />
          </div>
          <div class="progress-track"><div class="progress-fill" id="tk-t-fill" style="width:60%"></div></div>
          <div id="tk-t-msg" class="sub" style="font-weight:700;"></div>

          <h3 style="margin-top:14px;">✅ ${esc(c.fyEndLabel)} Checklist (${doneCnt}/${CHECKLIST_ITEMS.length} · ${chkPct}%)</h3>
          <div class="progress-track"><div class="progress-fill" style="width:${chkPct}%"></div></div>
          ${CHECKLIST_ITEMS.map((it) => `
            <label style="display:flex;gap:8px;align-items:flex-start;font-size:0.8rem;margin:6px 0;cursor:pointer;">
              <input type="checkbox" data-chk="${it.id}" ${checks[it.id] ? 'checked' : ''} />
              <span style="${checks[it.id] ? 'text-decoration:line-through;opacity:0.6;' : ''}">${esc(it.text)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;

    $('tk-add').onclick = () => {
      const qty = parseFloat($('tk-qty').value) || 0;
      if (qty <= 0) return;
      wfh.unshift({ id: 'w-' + Date.now(), date: $('tk-date').value || today(), qty, note: $('tk-note').value.trim() });
      saveJ(WFH_KEY, wfh); renderToolkitTab(el);
    };
    el.querySelectorAll('[data-del-wfh]').forEach((b) => { b.onclick = () => { saveJ(WFH_KEY, wfh.filter((x) => x.id !== b.dataset.delWfh)); renderToolkitTab(el); }; });
    $('tk-csv').onclick = () => {
      const rows = [['Date', c.wfhUnit, 'Rate', `Deduction (${c.currency})`, 'Note']];
      wfh.forEach((x) => rows.push([x.date, x.qty, c.wfhRate, (x.qty * c.wfhRate).toFixed(2), `"${(x.note || '').replace(/"/g, '""')}"`]));
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
      a.download = `${c.code}_WFH_Diary.csv`;
      a.click();
    };
    const runIdCheck = () => {
      const r = validateTaxId($('tk-id-inp').value, c);
      $('tk-id-res').style.color = r.ok ? '#34d399' : '#fbbf24';
      $('tk-id-res').textContent = r.msg;
    };
    $('tk-id-inp').oninput = runIdCheck;
    runIdCheck();

    const runThresh = () => {
      const v = parseFloat($('tk-turn').value) || 0;
      const pct = Math.min(100, Math.round((v / limit) * 100));
      $('tk-t-fill').style.width = `${pct}%`;
      $('tk-t-msg').style.color = v >= limit ? '#f87171' : '#34d399';
      $('tk-t-msg').textContent = v >= limit ? `⚠ ${pct}% — ${c.taxName} Registration Threshold Reached!` : `${pct}% of ${fmt(limit)} (${fmt(limit - v)} remaining)`;
    };
    $('tk-turn').oninput = runThresh;
    runThresh();

    el.querySelectorAll('[data-chk]').forEach((cb) => {
      cb.onchange = () => { checks[cb.dataset.chk] = cb.checked; saveJ(CHK_KEY, checks); renderToolkitTab(el); };
    });
  }

  window.AuraBusinessExtras = {
    renderNdisTab,
    renderReconcileTab,
    renderToolkitTab
  };
})();
