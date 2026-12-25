/* ==========================================================================
   AuraBusiness — Aura Voice & AI Assistant + Pull-to-Refresh + Android Back
   Half-screen chat panel, Android WebView 60fps safe (no blur, textarea IME safe),
   Built-in Offline Business Brain + BYOK Free Gemini 2.5 Flash AI.
   ========================================================================== */
(function () {
  'use strict';

  const AI_MODE_KEY = 'aurabusiness_ai_mode_v1';
  const TTS_KEY = 'aurabusiness_tts_v1';
  const GEMINI_KEY = 'aurabusiness_gemini_key_v1';
  const $ = (id) => document.getElementById(id);
  const G = () => window.AuraGlobal;

  const SPEECH_MAP = {
    en: 'en-US', fa: 'fa-IR', ar: 'ar-SA', hi: 'hi-IN', id: 'id-ID',
    de: 'de-DE', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', pt: 'pt-BR',
    tr: 'tr-TR', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', vi: 'vi-VN', ru: 'ru-RU'
  };

  function getSpeechLang() {
    const lang = localStorage.getItem('aurastock_lang') || 'en';
    if (lang === 'en') {
      const c = G()?.getActiveCountry?.();
      if (c && c.speechLocale && c.speechLocale.startsWith('en-')) return c.speechLocale;
    }
    return SPEECH_MAP[lang] || 'en-US';
  }

  function speak(text) {
    if (!('speechSynthesis' in window) || localStorage.getItem(TTS_KEY) === 'off') return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text || '').replace(/[✓✕⚠🎙️⚡🧾🚗💼🔧✨📊]/g, '').slice(0, 260));
      u.lang = /[\u0600-\u06FF]/.test(text) ? (localStorage.getItem('aurastock_lang') === 'ar' ? 'ar-SA' : 'fa-IR') : getSpeechLang();
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function runOfflineBrain(q) {
    const low = q.toLowerCase();
    const api = window.AuraBusinessAPI;
    const c = G()?.getActiveCountry?.() || { name: 'Global', currency: 'USD', taxName: 'VAT', taxRate: 10, taxAuthority: 'Tax', mileageRate: 0.7, mileageUnit: 'km' };
    const fmt = (n) => (G() ? G().formatMoney(n) : `$${(Number(n) || 0).toFixed(2)}`);

    if (/(safe to spend|tax vault|how much.*spend|چقدر میتونم خرج|مالیات)/i.test(low) && api) {
      const m = api.getMetrics();
      return `📊 Auto-Tax Vault (${c.name}):\n• Safe-to-Spend: ${fmt(m.safeToSpend)}\n• Revenue: ${fmt(m.rev)} | Expenses: ${fmt(m.exp)}\n• ${c.taxName} (${c.taxRate}%) Reserve: ${fmt(m.netTax)}\n• Income Tax (${c.incomeTaxEstRate}%): ${fmt(m.incTax)}`;
    }
    if (/(start|resume).*(timer|clock|job)/i.test(low) && api) {
      api.startTimer();
      return '✓ Live Job Timer started! Say "Stop timer" when finished.';
    }
    if (/(stop|pause).*(timer|clock|job)/i.test(low) && api) {
      api.stopTimer();
      return '✓ Live Job Timer paused. Open Clients & Timer to send hours to an Invoice.';
    }
    if (/(start|begin).*(gps|trip|drive)/i.test(low) && api) {
      api.switchTab('gig');
      return `✓ Opened GPS Mileage Logbook (${fmt(c.mileageRate)}/${c.mileageUnit}). Tap Start GPS Trip or enter distance.`;
    }
    const rcpM = q.match(/(?:log|add|spent|paid)\s+(?:receipt|expense)?\s*[\$€£₹¥₩₫₦₱৳₺]?(\d+(?:\.\d+)?)\s*(?:bucks|dollars|aud|usd|eur|inr|idr|rp|toman|تومان)?\s*(?:at|for|on|from)?\s*(.*)/i);
    if (rcpM && api) {
      const amt = parseFloat(rcpM[1]);
      const merch = (rcpM[2] || 'Business Expense').trim();
      api.addExpense(merch, amt, /fuel|petrol|gas|shell|ampol|pertamina/i.test(low) ? 'Vehicle & Fuel' : 'Tools & Materials');
      return `✓ Logged ${fmt(amt)} for "${merch}" into Receipts & Business Ledger!`;
    }
    if (/(invoice|فاکتور|فاتورة|factura|rechnung|fatura)/i.test(low) && api) {
      api.switchTab('invoices');
      if (q.length > 14 && $('inv-voice-txt')) {
        $('inv-voice-txt').value = q;
        $('inv-parse-btn')?.click();
        return '✓ Parsed your request into Voice-to-Invoice Studio! Review & tap Print/PDF or WhatsApp.';
      }
      return '✓ Opened Voice-to-Invoice Studio.';
    }
    if (/(open|go to|show)\s+.*(crm|client|timer)/i.test(low) && api) { api.switchTab('crm'); return '✓ Opened Clients & Timer.'; }
    if (/(open|go to|show)\s+.*(receipt|expense)/i.test(low) && api) { api.switchTab('receipts'); return '✓ Opened Receipts & Expenses.'; }
    if (/(open|go to|show)\s+.*(uber|gig|rideshare|gps)/i.test(low) && api) { api.switchTab('gig'); return '✓ Opened Rideshare & GPS Logbook.'; }
    if (/(open|go to|show)\s+.*(ledger|csv)/i.test(low) && api) { api.switchTab('ledger'); return '✓ Opened Business Ledger & CSV Import.'; }
    if (/(open|go to|show)\s+.*(tax|p&l|bas|vat|gst)/i.test(low) && api) { api.switchTab('tax'); return '✓ Opened Tax & P&L Pack.'; }
    if (/(open|go to|show)\s+.*(setting|key|api|update)/i.test(low) && api) { api.switchTab('settings'); return '✓ Opened Settings & Gemini AI Key.'; }
    if (/(open|go to|show)\s+.*(dashboard|home)/i.test(low) && api) { api.switchTab('dashboard'); return '✓ Back on Dashboard.'; }

    return null;
  }

  async function askGeminiByok(prompt) {
    const key = (localStorage.getItem(GEMINI_KEY) || '').trim();
    if (!key) {
      return '🔑 Add your free Gemini API key in Settings (aistudio.google.com/apikey) to use Gemini AI, or switch to ⚡ Built-in (Offline) mode for instant local commands!';
    }
    const c = G()?.getActiveCountry?.() || { name: 'Global', currency: 'USD', taxName: 'VAT', taxRate: 10, taxAuthority: 'Tax' };
    const m = window.AuraBusinessAPI?.getMetrics?.();
    const fmt = (n) => (G() ? G().formatMoney(n) : `$${(Number(n) || 0).toFixed(2)}`);
    const sys = `You are Aura, a concise, helpful business finance assistant inside AuraBusiness. Reply in the exact same language the user writes in (2-4 short sentences). Active Country: ${c.name} (${c.currency}), ${c.taxAuthority} ${c.taxName} ${c.taxRate}%, Income Tax Est ${c.incomeTaxEstRate}%. Live Business Vault: Safe-to-Spend=${m ? fmt(m.safeToSpend) : '0'}, Revenue=${m ? fmt(m.rev) : '0'}, Expenses=${m ? fmt(m.exp) : '0'}.`;

    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sys }] },
          contents: [{ role: 'user', parts: [{ text: prompt }] }]
        })
      });
      const json = await res.json().catch(() => ({}));
      const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (txt) return txt.trim();
      if (json?.error?.message) return `⚠️ Gemini API: ${json.error.message}`;
      return 'Could not get a reply from Gemini right now.';
    } catch (_) {
      return '⚠️ Network offline — try ⚡ Built-in (Offline) mode.';
    }
  }

  function mountAiWidget() {
    if ($('ab-ai-fab')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <button type="button" class="ab-ai-fab no-print" id="ab-ai-fab">🎙️ Ask Aura AI</button>
      <div class="ab-ai-backdrop no-print" id="ab-ai-backdrop"></div>
      <aside class="ab-ai-panel no-print" id="ab-ai-panel">
        <div class="ab-ai-head">
          <div>
            <strong>✨ Aura Business AI</strong>
            <div class="sub">Voice · Invoices · Tax Vault</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn sm" id="ab-ai-tts">🔊</button>
            <button type="button" class="btn sm" id="ab-ai-close">✕</button>
          </div>
        </div>
        <div class="ab-ai-modes">
          <button type="button" class="ab-mode-pill" id="ab-mode-offline" data-m="offline">⚡ Built-in (Offline)</button>
          <button type="button" class="ab-mode-pill" id="ab-mode-gemini" data-m="gemini">✨ Gemini AI (BYOK)</button>
        </div>
        <div class="ab-ai-chips">
          <button type="button" class="ab-chip" data-q="How much is safe to spend?">Safe to spend?</button>
          <button type="button" class="ab-chip" data-q="Log receipt 65 Hardware Supplies">Log Expense</button>
          <button type="button" class="ab-chip" data-q="Start timer">Start Timer</button>
          <button type="button" class="ab-chip" data-q="Invoice 3 hours service at 85 for Alex">Voice Invoice</button>
        </div>
        <div class="ab-ai-msgs" id="ab-ai-msgs">
          <div class="ab-msg bot">Hi! I'm Aura Business AI. Ask about your Safe-to-Spend Tax Vault, log a receipt, start your Job Timer, or dictate an invoice!</div>
        </div>
        <div class="ab-ai-input-row">
          <button type="button" class="btn sm" id="ab-ai-mic" title="Voice Input">🎙️</button>
          <textarea id="ab-ai-input" class="ab-ai-textarea" rows="1" dir="auto" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Ask or dictate..."></textarea>
          <button type="button" class="btn primary sm" id="ab-ai-send">↑</button>
        </div>
      </aside>
    `;
    document.body.appendChild(wrap);

    let aiMode = localStorage.getItem(AI_MODE_KEY) || 'offline';
    const syncMode = () => {
      $('ab-mode-offline')?.classList.toggle('active', aiMode === 'offline');
      $('ab-mode-gemini')?.classList.toggle('active', aiMode === 'gemini');
    };
    syncMode();
    $('ab-mode-offline').onclick = () => { aiMode = 'offline'; localStorage.setItem(AI_MODE_KEY, aiMode); syncMode(); };
    $('ab-mode-gemini').onclick = () => { aiMode = 'gemini'; localStorage.setItem(AI_MODE_KEY, aiMode); syncMode(); };

    const addMsg = (txt, who) => {
      const box = $('ab-ai-msgs');
      const d = document.createElement('div');
      d.className = `ab-msg ${who}`;
      d.dir = /[\u0600-\u06FF]/.test(txt) ? 'rtl' : 'ltr';
      d.textContent = txt;
      box.appendChild(d);
      box.scrollTop = box.scrollHeight;
      return d;
    };

    const openPanel = () => { $('ab-ai-panel').classList.add('open'); $('ab-ai-backdrop').classList.add('open'); };
    const closePanel = () => { $('ab-ai-panel').classList.remove('open'); $('ab-ai-backdrop').classList.remove('open'); };
    $('ab-ai-fab').onclick = openPanel;
    $('ab-ai-close').onclick = closePanel;
    $('ab-ai-backdrop').onclick = closePanel;

    const updateTtsBtn = () => { $('ab-ai-tts').textContent = localStorage.getItem(TTS_KEY) === 'off' ? '🔇' : '🔊'; };
    updateTtsBtn();
    $('ab-ai-tts').onclick = () => {
      const next = localStorage.getItem(TTS_KEY) === 'off' ? 'on' : 'off';
      localStorage.setItem(TTS_KEY, next);
      if (next === 'off') window.speechSynthesis?.cancel();
      updateTtsBtn();
    };

    const send = async (raw) => {
      const text = String(raw || '').trim();
      if (!text) return;
      $('ab-ai-input').value = '';
      addMsg(text, 'user');
      const offlineHit = runOfflineBrain(text);
      if (offlineHit) {
        addMsg(offlineHit, 'bot');
        speak(offlineHit);
        return;
      }
      if (aiMode === 'offline') {
        const fallback = '⚡ Offline mode understands: "Safe to spend?", "Log receipt 50 Fuel", "Invoice 2 hours at 80 for John", "Start timer", "Open GPS / Tax / Ledger". Switch to ✨ Gemini AI (BYOK) for open-ended questions!';
        addMsg(fallback, 'bot');
        return;
      }
      const thinking = addMsg('Thinking...', 'bot');
      const reply = await askGeminiByok(text);
      thinking.textContent = reply;
      thinking.dir = /[\u0600-\u06FF]/.test(reply) ? 'rtl' : 'ltr';
      speak(reply);
    };

    $('ab-ai-send').onclick = () => send($('ab-ai-input').value);
    $('ab-ai-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send($('ab-ai-input').value); }
    });
    wrap.querySelectorAll('.ab-chip').forEach((ch) => { ch.onclick = () => send(ch.dataset.q); });
    $('ab-ai-mic').onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { addMsg('Voice recognition is not supported on this device.', 'bot'); return; }
      const rec = new SR();
      rec.lang = getSpeechLang();
      $('ab-ai-mic').textContent = '🔴';
      rec.onresult = (ev) => {
        const t = ev.results?.[0]?.[0]?.transcript || '';
        $('ab-ai-input').value = t;
      };
      rec.onend = () => { $('ab-ai-mic').textContent = '🎙️'; };
      rec.start();
    };
  }

  // Pull-to-Refresh + Native Android Back Button Handler
  function setupPullAndBack() {
    window.auraHandleBack = function () {
      if ($('ab-ai-panel')?.classList.contains('open')) {
        $('ab-ai-close')?.click();
        return true;
      }
      if ($('ab-country-modal')?.classList.contains('open')) {
        $('ab-cm-close')?.click();
        return true;
      }
      if ($('ab-pricing-modal')?.classList.contains('open')) {
        $('ab-pm-close')?.click();
        return true;
      }
      if ($('ab-display-modal')?.classList.contains('open')) {
        $('ab-dm-close')?.click();
        return true;
      }
      if ($('ab-account-modal')?.classList.contains('open')) {
        $('ab-acc-close')?.click();
        return true;
      }
      if (window.AuraBusinessAPI && window.AuraBusinessAPI.getActiveTab() !== 'dashboard') {
        window.AuraBusinessAPI.switchTab('dashboard');
        return true;
      }
      return false;
    };

    // Pull-to-Show Tap-to-Refresh (click to refresh; auto-hides after 2s or on next touch/scroll)
    let startY = 0, pulling = false, armed = false, hideTimer = null;
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'ab-ptr-pill no-print';
    pill.textContent = '↻ Tap to Refresh';
    document.body.appendChild(pill);

    const hidePill = () => {
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      armed = false;
      pill.style.transform = 'translate(-50%, -110px)';
    };

    pill.addEventListener('click', async (e) => {
      e.stopPropagation();
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      pill.textContent = '🔄 Refreshing...';
      try { const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch (_) {}
      setTimeout(() => location.reload(), 180);
    });

    document.addEventListener('touchstart', (e) => {
      if (e.target === pill || pill.contains(e.target)) return;
      if (armed) hidePill();
      if (window.scrollY > 4) return;
      if ($('ab-ai-panel')?.classList.contains('open')) return;
      if ($('ab-country-modal')?.classList.contains('open') || $('ab-pricing-modal')?.classList.contains('open')) return;
      if (e.target.closest('input, textarea, select, .modal-card')) return;
      startY = e.touches[0].clientY;
      pulling = true;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!pulling) return;
      const dy = e.touches[0].clientY - startY;
      if (dy <= 14) { if (!armed) hidePill(); return; }
      if (dy >= 55) {
        armed = true;
        pill.textContent = '↻ Tap to Refresh';
        pill.style.transform = 'translate(-50%, 16px)';
      } else {
        pill.textContent = '↓ Pull for Refresh';
        pill.style.transform = `translate(-50%, ${Math.min(16, dy - 40)}px)`;
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (!pulling) return;
      pulling = false;
      if (armed) {
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(hidePill, 2000);
      } else {
        hidePill();
      }
    }, { passive: true });

    window.addEventListener('scroll', () => {
      if (armed && window.scrollY > 6) hidePill();
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mountAiWidget(); setupPullAndBack(); });
  } else {
    mountAiWidget();
    setupPullAndBack();
  }
})();
