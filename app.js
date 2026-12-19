// ==================== CẤU HÌNH FIREBASE (DÁN CONFIG CỦA BẠN VÀO ĐÂY) ====================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAdxvncCeqyR3OYDXlESqKyvFzfNfq6Cj0",
  authDomain: "it-translate-bun.firebaseapp.com",
  projectId: "it-translate-bun",
  storageBucket: "it-translate-bun.firebasestorage.app",
  messagingSenderId: "804508423897",
  appId: "1:804508423897:web:18575168101445c32010c8",
  measurementId: "G-T78SJ0KFQG"
};

let fbAuth = null;
let fbDb = null;
let currentUser = null;
let authMode = 'login'; // 'login' | 'register'

function isFirebaseConfigured() {
  return FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('PASTE_');
}

// ==================== IT GLOSSARY DATABASE ====================
    let IT_GLOSSARY = Array.isArray(window.IT_GLOSSARY_DATA) ? window.IT_GLOSSARY_DATA : [];

    const STORAGE_KEYS = {
      saved: 'it_translate_saved_v1',
      history: 'it_translate_history_v1',
      theme: 'it_translate_theme_v1'
    };

    const CATEGORY_LABELS = {
      all: 'Tổng hợp IT',
      OOP: 'Lập trình & OOP',
      DSA: 'CTDL & Giải thuật',
      Web: 'Web & API',
      Database: 'CSDL & SQL',
      Network: 'Hệ điều hành & Mạng',
      DevOps: 'Git & DevOps',
      AI: 'AI & ML',
      Security: 'Bảo mật'
    };

    // ==================== STATE ====================
    let state = {
      tab: 'translate',
      srcLang: 'en',
      tgtLang: 'vi',
      domain: 'all',
      currentTranslation: '',
      currentSourceType: '',
      currentDetected: [],
      saved: loadStorage(STORAGE_KEYS.saved, []),
      history: loadStorage(STORAGE_KEYS.history, []),
      activeModalTerm: null
    };

    let debounceTimer = null;
    let activeRequestId = 0;

    // ==================== STORAGE HELPERS ====================
    function loadStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function saveStorage(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {
        // Ignore storage errors
      }
    }

    // ==================== UTILITY HELPERS ====================
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function escapeRegex(str) {
      return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.remove('opacity-0');
      toast.classList.add('opacity-100');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
      }, 2200);
    }

    function copyText(text) {
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast('Đã sao chép bản dịch'))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Đã sao chép bản dịch');
      } catch (e) {
        showToast('Không thể sao chép tự động');
      }
    }

    function speakText(text, lang) {
      if (!text) return;
      if (!('speechSynthesis' in window)) {
        showToast('Trình duyệt không hỗ trợ đọc văn bản');
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang === 'en' ? 'en-US' : 'vi-VN';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      } catch (e) {
        showToast('Không thể phát âm lúc này');
      }
    }

    // ==================== THEME ====================
    function initTheme() {
      const savedTheme = loadStorage(STORAGE_KEYS.theme, 'light');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);
      applyTheme(isDark);
    }

    function applyTheme(isDark) {
      document.documentElement.classList.toggle('dark', isDark);
      document.getElementById('sunIcon').classList.toggle('hidden', !isDark);
      document.getElementById('moonIcon').classList.toggle('hidden', isDark);
      saveStorage(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    }

    // ==================== NAVIGATION ====================
    function switchTab(tabName) {
      state.tab = tabName;
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      document.getElementById('tab-' + tabName).classList.remove('hidden');

      document.querySelectorAll('.nav-tab').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.className = btn.className
          .replace(/bg-\[#e8f0fe\]|dark:bg-\[#1e3a5f\]|text-\[#1967d2\]|dark:text-\[#8ab4f8\]|text-\[#5f6368\]|dark:text-\[#bdc1c6\]|hover:bg-\[#f1f3f4\]|dark:hover:bg-\[#303134\]/g, '')
          .trim();
        if (active) {
          btn.classList.add('bg-[#e8f0fe]', 'dark:bg-[#1e3a5f]', 'text-[#1967d2]', 'dark:text-[#8ab4f8]');
        } else {
          btn.classList.add('text-[#5f6368]', 'dark:text-[#bdc1c6]', 'hover:bg-[#f1f3f4]', 'dark:hover:bg-[#303134]');
        }
      });

      if (tabName === 'glossary') renderGlossary();
      if (tabName === 'saved') renderSaved();
      if (tabName === 'history') renderHistory();
    }

    // ==================== DOMAIN & LANG UI ====================
    function updateDomainButtons() {
      document.querySelectorAll('.domain-btn').forEach(btn => {
        const active = btn.dataset.domain === state.domain;
        if (active) {
          btn.className = 'domain-btn px-3 py-1.5 rounded-full text-xs font-medium border transition-colors shrink-0 bg-[#1a73e8] text-white border-[#1a73e8] shadow-sm';
        } else {
          btn.className = 'domain-btn px-3 py-1.5 rounded-full text-xs font-medium border transition-colors shrink-0 bg-white dark:bg-[#1e1f20] text-[#5f6368] dark:text-[#bdc1c6] border-[#dadce0] dark:border-[#3c4043] hover:border-[#1a73e8]';
        }
      });
    }

    function updateLangButtons() {
      const activeCls = 'border-[#1a73e8] text-[#1a73e8] dark:border-[#8ab4f8] dark:text-[#8ab4f8]';
      const inactiveCls = 'border-transparent text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-white';

      const setStyle = (el, active) => {
        el.className = 'lang-btn px-3 h-12 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ' + (active ? activeCls : inactiveCls);
      };

      setStyle(document.getElementById('srcEnBtn'), state.srcLang === 'en');
      setStyle(document.getElementById('srcViBtn'), state.srcLang === 'vi');
      setStyle(document.getElementById('tgtViBtn'), state.tgtLang === 'vi');
      setStyle(document.getElementById('tgtEnBtn'), state.tgtLang === 'en');

      const input = document.getElementById('sourceInput');
      input.placeholder = state.srcLang === 'en'
        ? 'Nhập thuật ngữ IT, câu lệnh lỗi, commit message hoặc đoạn tài liệu kỹ thuật...'
        : 'Nhập cụm từ tiếng Việt chuyên ngành IT cần dịch sang tiếng Anh...';
    }

    function swapLanguages() {
      const tmp = state.srcLang;
      state.srcLang = state.tgtLang;
      state.tgtLang = tmp;
      updateLangButtons();

      const input = document.getElementById('sourceInput');
      if (state.currentTranslation) {
        input.value = state.currentTranslation;
        updateCharCount();
        runTranslation(true);
      }
    }

    function updateCharCount() {
      const val = document.getElementById('sourceInput').value;
      document.getElementById('charCount').textContent = `${val.length} / 2000`;
      document.getElementById('clearInputBtn').classList.toggle('hidden', val.length === 0);
      document.getElementById('welcomeHighlights').classList.toggle('hidden', val.trim().length > 0);
    }

    // ==================== GLOSSARY MATCHING & TRANSLATION ====================
    function detectITTerms(text, direction) {
      if (!text || !text.trim()) return [];
      const lower = text.toLowerCase();
      const sorted = [...IT_GLOSSARY].sort((a, b) => {
        const lenA = direction === 'en-vi' ? a.en.length : a.vi.length;
        const lenB = direction === 'en-vi' ? b.en.length : b.vi.length;
        return lenB - lenA;
      });

      const found = [];
      const seenEn = new Set();

      for (const item of sorted) {
        if (seenEn.has(item.en)) continue;
        if (direction === 'en-vi') {
          const pattern = new RegExp(`(?<![a-zA-Z0-9])${escapeRegex(item.en.toLowerCase())}(?:s|es|ed|ing)?(?![a-zA-Z0-9])`, 'i');
          if (pattern.test(lower)) {
            found.push(item);
            seenEn.add(item.en);
          }
        } else {
          // Match clean Vietnamese phrase (strip parenthetical notes)
          const cleanVi = item.vi.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
          if (cleanVi.length >= 3 && lower.includes(cleanVi)) {
            found.push(item);
            seenEn.add(item.en);
          }
        }
      }

      // Prioritize active domain
      if (state.domain !== 'all') {
        found.sort((a, b) => {
          const aMatch = a.cat === state.domain || (state.domain === 'OOP' && a.cat === 'DSA');
          const bMatch = b.cat === state.domain || (state.domain === 'OOP' && b.cat === 'DSA');
          return (bMatch ? 1 : 0) - (aMatch ? 1 : 0);
        });
      }
      return found;
    }

    function findExactGlossaryMatch(text, direction) {
      const norm = text.trim().toLowerCase().replace(/[.!?,;:]+$/, '');
      if (!norm) return null;
      return IT_GLOSSARY.find(item => {
        if (direction === 'en-vi') return item.en.toLowerCase() === norm;
        const cleanVi = item.vi.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
        return item.vi.toLowerCase() === norm || cleanVi === norm;
      }) || null;
    }

    async function fetchExternalTranslation(text, src, tgt) {
      const pair = `${src}|${tgt}`;
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pair)}`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (data && data.responseData && data.responseData.translatedText) {
          const out = data.responseData.translatedText;
          // Detect quota error message returned inside translatedText
          if (out.includes('MYMEMORY WARNING') || out.includes('QUERY LENGTH LIMIT')) {
            throw new Error('Rate limited');
          }
          return out;
        }
        throw new Error('Invalid response');
      } catch (e) {
        clearTimeout(timeout);
        throw e;
      }
    }

    function buildOfflineSmartTranslation(text, detected, direction) {
      let result = text;
      for (const item of detected) {
        if (direction === 'en-vi') {
          const cleanVi = item.vi.replace(/\s*\([^)]*\)/g, '').trim();
          const re = new RegExp(`(?<![a-zA-Z0-9])${escapeRegex(item.en)}(?:s|es|ed|ing)?(?![a-zA-Z0-9])`, 'gi');
          result = result.replace(re, cleanVi);
        } else {
          const cleanVi = item.vi.replace(/\s*\([^)]*\)/g, '').trim();
          const re = new RegExp(escapeRegex(cleanVi), 'gi');
          result = result.replace(re, item.en);
        }
      }
      return result;
    }

    function setEngineStatus(text, colorClass) {
      const el = document.getElementById('engineStatus');
      el.innerHTML = `<span class="w-2 h-2 rounded-full ${colorClass}"></span><span>${escapeHtml(text)}</span>`;
    }

    async function runTranslation(saveToHistory = false) {
      const rawText = document.getElementById('sourceInput').value;
      const text = rawText.trim();
      const reqId = ++activeRequestId;

      const outputEl = document.getElementById('outputText');
      const loadingEl = document.getElementById('loadingIndicator');
      const ipaLine = document.getElementById('ipaLine');
      const metaEl = document.getElementById('translationMeta');
      const badgeEl = document.getElementById('sourceBadge');
      const analysisPanel = document.getElementById('itAnalysisPanel');

      if (!text) {
        state.currentTranslation = '';
        state.currentDetected = [];
        outputEl.innerHTML = '<span class="text-[#80868b]">Bản dịch sẽ hiển thị ở đây</span>';
        loadingEl.classList.add('hidden');
        ipaLine.classList.add('hidden');
        metaEl.classList.add('hidden');
        badgeEl.classList.add('hidden');
        analysisPanel.classList.add('hidden');
        updateSaveIcon();
        return;
      }

      const direction = `${state.srcLang}-${state.tgtLang}`;
      const exactMatch = findExactGlossaryMatch(text, direction);
      const detected = detectITTerms(text, direction);
      state.currentDetected = detected;

      // 1. Exact IT Glossary match (instant & most accurate!)
      if (exactMatch) {
        loadingEl.classList.add('hidden');
        const translated = direction === 'en-vi' ? exactMatch.vi : exactMatch.en;
        state.currentTranslation = translated;
        state.currentSourceType = 'Từ điển IT chuẩn';
        outputEl.textContent = translated;
        ipaLine.textContent = `${exactMatch.en}  ${exactMatch.ipa}  (${exactMatch.pos}.)`;
        ipaLine.classList.remove('hidden');

        metaEl.innerHTML = `
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#e8f0fe] text-[#1967d2] dark:bg-[#1e3a5f] dark:text-[#8ab4f8]">${escapeHtml(CATEGORY_LABELS[exactMatch.cat] || exactMatch.cat)}</span>
          <span class="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Khớp chính xác thuật ngữ chuyên ngành</span>
        `;
        metaEl.classList.remove('hidden');
        badgeEl.textContent = 'Từ điển IT nội bộ';
        badgeEl.classList.remove('hidden');
        setEngineStatus('Từ điển IT chuẩn • Tức thì', 'bg-emerald-500');
        renderDetectedTerms([exactMatch]);
        updateSaveIcon();
        if (saveToHistory) addHistory(text, translated, state.srcLang, state.tgtLang, 'glossary');
        return;
      }

      // 2. Full sentence or phrase: show loading and call public translation API with offline fallback
      loadingEl.classList.remove('hidden');
      outputEl.classList.add('opacity-50');
      ipaLine.classList.add('hidden');
      metaEl.classList.add('hidden');

      let finalTranslation = '';
      let sourceLabel = '';

      try {
        const apiResult = await fetchExternalTranslation(text, state.srcLang, state.tgtLang);
        if (reqId !== activeRequestId) return;
        finalTranslation = apiResult;
        sourceLabel = detected.length > 0 ? 'Dịch câu + Từ điển IT' : 'Dịch máy trực tuyến';
        setEngineStatus('Trực tuyến • Đã đối chiếu IT', 'bg-emerald-500');
      } catch (err) {
        if (reqId !== activeRequestId) return;
        if (detected.length > 0) {
          finalTranslation = buildOfflineSmartTranslation(text, detected, direction);
          sourceLabel = 'Chế độ ngoại tuyến (Từ điển IT)';
          setEngineStatus('Ngoại tuyến • Thay thế thuật ngữ IT', 'bg-amber-500');
        } else {
          finalTranslation = text;
          sourceLabel = 'Không kết nối được máy chủ dịch';
          setEngineStatus('Ngoại tuyến • Không tìm thấy từ khớp', 'bg-red-500');
        }
      }

      loadingEl.classList.add('hidden');
      outputEl.classList.remove('opacity-50');
      state.currentTranslation = finalTranslation;
      state.currentSourceType = sourceLabel;

      renderHighlightedOutput(outputEl, finalTranslation, detected, state.tgtLang);

      badgeEl.textContent = sourceLabel;
      badgeEl.classList.remove('hidden');

      if (detected.length > 0) {
        metaEl.innerHTML = `<span class="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Gợi ý: Bấm vào các thuật ngữ IT gạch chân hoặc xem thẻ giải thích bên dưới.</span>`;
        metaEl.classList.remove('hidden');
        renderDetectedTerms(detected);
      } else {
        metaEl.classList.add('hidden');
        analysisPanel.classList.add('hidden');
      }

      updateSaveIcon();
      if (saveToHistory && finalTranslation !== text) {
        addHistory(text, finalTranslation, state.srcLang, state.tgtLang, detected.length > 0 ? 'hybrid' : 'api');
      }
    }

    function renderHighlightedOutput(container, text, detected, tgtLang) {
      if (!detected || detected.length === 0) {
        container.textContent = text;
        return;
      }
      // Escape HTML first, then highlight known target phrases
      let safe = escapeHtml(text);
      const sorted = [...detected].sort((a, b) => {
        const lenA = tgtLang === 'vi' ? a.vi.length : a.en.length;
        const lenB = tgtLang === 'vi' ? b.vi.length : b.en.length;
        return lenB - lenA;
      });

      const tokens = [];
      for (const item of sorted) {
        const phrase = tgtLang === 'vi'
          ? item.vi.replace(/\s*\([^)]*\)/g, '').trim()
          : item.en;
        if (!phrase || phrase.length < 2) continue;
        const re = new RegExp(`(${escapeRegex(escapeHtml(phrase))})`, 'gi');
        safe = safe.replace(re, (match) => {
          const idx = tokens.length;
          tokens.push({ match, en: item.en });
          return `__TERM_${idx}__`;
        });
      }

      tokens.forEach((t, idx) => {
        safe = safe.replace(
          `__TERM_${idx}__`,
          `<span class="term-highlight text-[#174ea6] dark:text-[#8ab4f8] font-medium" data-en="${escapeHtml(t.en)}" title="Bấm xem giải thích IT">${t.match}</span>`
        );
      });

      container.innerHTML = safe;
      container.querySelectorAll('.term-highlight').forEach(el => {
        el.addEventListener('click', () => {
          const found = IT_GLOSSARY.find(x => x.en === el.dataset.en);
          if (found) openTermModal(found);
        });
      });
    }

    function renderDetectedTerms(list) {
      const panel = document.getElementById('itAnalysisPanel');
      const grid = document.getElementById('detectedTermsGrid');
      const count = document.getElementById('detectedCount');

      if (!list || list.length === 0) {
        panel.classList.add('hidden');
        return;
      }

      panel.classList.remove('hidden');
      count.textContent = `${list.length} thuật ngữ`;

      grid.innerHTML = list.map(item => `
        <div class="bg-white dark:bg-[#1e1f20] rounded-xl border border-[#dadce0] dark:border-[#3c4043] p-4 hover:border-[#1a73e8] dark:hover:border-[#8ab4f8] transition-colors cursor-pointer detected-card" data-en="${escapeHtml(item.en)}">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="font-mono font-semibold text-[#1a73e8] dark:text-[#8ab4f8]">${escapeHtml(item.en)}</span>
              <span class="text-[11px] font-mono text-[#5f6368] dark:text-[#9aa0a6] ml-1.5">${escapeHtml(item.ipa)}</span>
            </div>
            <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1967d2] dark:bg-[#1e3a5f] dark:text-[#8ab4f8] shrink-0">${escapeHtml(CATEGORY_LABELS[item.cat] || item.cat)}</span>
          </div>
          <div class="mt-1 text-sm font-semibold text-[#202124] dark:text-[#e3e3e3]">${escapeHtml(item.vi)}</div>
          ${item.note ? `<div class="mt-1.5 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 px-2.5 py-1.5 rounded-lg">${escapeHtml(item.note)}</div>` : ''}
          <div class="mt-2 pt-2 border-t border-[#f1f3f4] dark:border-[#303134] text-xs space-y-0.5">
            <div class="text-[#202124] dark:text-[#e3e3e3]">${escapeHtml(item.exEn)}</div>
            <div class="text-[#5f6368] dark:text-[#9aa0a6]">${escapeHtml(item.exVi)}</div>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('.detected-card').forEach(card => {
        card.addEventListener('click', () => {
          const found = IT_GLOSSARY.find(x => x.en === card.dataset.en);
          if (found) openTermModal(found);
        });
      });
    }

    // ==================== SAVE & HISTORY ====================
    function isCurrentSaved() {
      const src = document.getElementById('sourceInput').value.trim();
      if (!src || !state.currentTranslation) return false;
      return state.saved.some(s => s.src.toLowerCase() === src.toLowerCase() && s.srcLang === state.srcLang);
    }

    function updateSaveIcon() {
      const saved = isCurrentSaved();
      const icon = document.getElementById('saveIcon');
      if (saved) {
        icon.setAttribute('fill', '#fbbc04');
        icon.setAttribute('stroke', '#fbbc04');
      } else {
        icon.setAttribute('fill', 'none');
        icon.setAttribute('stroke', 'currentColor');
      }
      document.getElementById('savedCountBadge').textContent = state.saved.length;
    }

    function toggleSaveCurrent() {
      const src = document.getElementById('sourceInput').value.trim();
      const tgt = state.currentTranslation;
      if (!src || !tgt) {
        showToast('Chưa có bản dịch để lưu');
        return;
      }
      const idx = state.saved.findIndex(s => s.src.toLowerCase() === src.toLowerCase() && s.srcLang === state.srcLang);
      if (idx >= 0) {
        state.saved.splice(idx, 1);
        showToast('Đã bỏ lưu bản dịch');
      } else {
        state.saved.unshift({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          src,
          tgt,
          srcLang: state.srcLang,
          tgtLang: state.tgtLang,
          ts: Date.now()
        });
        showToast('Đã lưu vào bộ sưu tập');
      }
      saveStorage(STORAGE_KEYS.saved, state.saved);
      updateSaveIcon();
      if (state.tab === 'saved') renderSaved();
      pushSavedToCloud();
    }

    function addHistory(src, tgt, srcLang, tgtLang, type) {
      if (state.history.length > 0 && state.history[0].src === src && state.history[0].srcLang === srcLang) {
        return;
      }
      state.history.unshift({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        src,
        tgt,
        srcLang,
        tgtLang,
        type,
        ts: Date.now()
      });
      if (state.history.length > 40) state.history = state.history.slice(0, 40);
      saveStorage(STORAGE_KEYS.history, state.history);
    }

    function renderSaved() {
      const list = document.getElementById('savedList');
      if (state.saved.length === 0) {
        list.innerHTML = `<div class="bg-white dark:bg-[#1e1f20] rounded-2xl border border-dashed border-[#dadce0] dark:border-[#3c4043] p-10 text-center text-sm text-[#5f6368] dark:text-[#9aa0a6]">Chưa có thuật ngữ nào được lưu. Bấm biểu tượng ngôi sao ở khung dịch để lưu lại học nhé!</div>`;
        return;
      }
      list.innerHTML = state.saved.map(item => `
        <div class="bg-white dark:bg-[#1e1f20] rounded-xl border border-[#dadce0] dark:border-[#3c4043] p-4 flex items-start justify-between gap-3">
          <div class="flex-1 min-w-0 cursor-pointer load-saved" data-id="${item.id}">
            <div class="flex items-center gap-2 text-[11px] text-[#5f6368] dark:text-[#9aa0a6] mb-1">
              <span class="uppercase font-medium">${item.srcLang} → ${item.tgtLang}</span>
              <span>•</span>
              <span>${new Date(item.ts).toLocaleString('vi-VN')}</span>
            </div>
            <div class="text-sm font-medium text-[#202124] dark:text-[#e3e3e3] break-words">${escapeHtml(item.src)}</div>
            <div class="text-sm text-[#1a73e8] dark:text-[#8ab4f8] mt-1 break-words">${escapeHtml(item.tgt)}</div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button class="p-2 rounded-full hover:bg-[#f1f3f4] dark:hover:bg-[#303134] text-[#5f6368] speak-saved" data-text="${escapeHtml(item.src)}" data-lang="${item.srcLang}" title="Nghe">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button class="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-[#5f6368] hover:text-red-600 del-saved" data-id="${item.id}" title="Xóa">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2m-9 0v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V6"/></svg>
            </button>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('.load-saved').forEach(el => {
        el.addEventListener('click', () => {
          const item = state.saved.find(x => x.id === el.dataset.id);
          if (item) loadIntoTranslator(item.src, item.srcLang, item.tgtLang);
        });
      });
      list.querySelectorAll('.speak-saved').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          speakText(el.dataset.text, el.dataset.lang);
        });
      });
      list.querySelectorAll('.del-saved').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          state.saved = state.saved.filter(x => x.id !== el.dataset.id);
          saveStorage(STORAGE_KEYS.saved, state.saved);
          updateSaveIcon();
          renderSaved();
          pushSavedToCloud();
          showToast('Đã xóa mục đã lưu');
        });
      });
    }

    function renderHistory() {
      const list = document.getElementById('historyList');
      if (state.history.length === 0) {
        list.innerHTML = `<div class="bg-white dark:bg-[#1e1f20] rounded-2xl border border-dashed border-[#dadce0] dark:border-[#3c4043] p-10 text-center text-sm text-[#5f6368] dark:text-[#9aa0a6]">Lịch sử dịch đang trống.</div>`;
        return;
      }
      list.innerHTML = state.history.map(item => `
        <div class="bg-white dark:bg-[#1e1f20] rounded-xl border border-[#dadce0] dark:border-[#3c4043] p-4 flex items-start justify-between gap-3">
          <div class="flex-1 min-w-0 cursor-pointer load-hist" data-id="${item.id}">
            <div class="flex items-center gap-2 text-[11px] text-[#5f6368] dark:text-[#9aa0a6] mb-1">
              <span class="uppercase font-medium">${item.srcLang} → ${item.tgtLang}</span>
              <span>•</span>
              <span>${new Date(item.ts).toLocaleString('vi-VN')}</span>
            </div>
            <div class="text-sm font-medium text-[#202124] dark:text-[#e3e3e3] break-words">${escapeHtml(item.src)}</div>
            <div class="text-sm text-[#5f6368] dark:text-[#bdc1c6] mt-1 break-words">${escapeHtml(item.tgt)}</div>
          </div>
          <button class="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-[#5f6368] hover:text-red-600 del-hist shrink-0" data-id="${item.id}" title="Xóa">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      `).join('');

      list.querySelectorAll('.load-hist').forEach(el => {
        el.addEventListener('click', () => {
          const item = state.history.find(x => x.id === el.dataset.id);
          if (item) loadIntoTranslator(item.src, item.srcLang, item.tgtLang);
        });
      });
      list.querySelectorAll('.del-hist').forEach(el => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          state.history = state.history.filter(x => x.id !== el.dataset.id);
          saveStorage(STORAGE_KEYS.history, state.history);
          renderHistory();
        });
      });
    }

    function loadIntoTranslator(text, srcLang, tgtLang) {
      state.srcLang = srcLang;
      state.tgtLang = tgtLang;
      updateLangButtons();
      document.getElementById('sourceInput').value = text;
      updateCharCount();
      switchTab('translate');
      runTranslation(false);
    }

    // ==================== GLOSSARY TAB ====================
    function isGlossaryTermSaved(en) {
      return state.saved.some(s => s.src.toLowerCase() === en.toLowerCase() && s.srcLang === 'en');
    }

    function toggleSaveGlossaryTerm(item) {
      const idx = state.saved.findIndex(s => s.src.toLowerCase() === item.en.toLowerCase() && s.srcLang === 'en');
      if (idx >= 0) {
        state.saved.splice(idx, 1);
        showToast(`Đã bỏ lưu "${item.en}"`);
      } else {
        state.saved.unshift({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          src: item.en,
          tgt: item.vi,
          srcLang: 'en',
          tgtLang: 'vi',
          ts: Date.now()
        });
        showToast(`Đã lưu "${item.en}"`);
      }
      saveStorage(STORAGE_KEYS.saved, state.saved);
      updateSaveIcon();
      renderGlossary();
      pushSavedToCloud();
    }

    function renderGlossary() {
      const q = document.getElementById('glossarySearch').value.trim().toLowerCase();
      const cat = document.getElementById('glossaryCategoryFilter').value;

      const filtered = IT_GLOSSARY.filter(item => {
        if (cat !== 'all' && item.cat !== cat) return false;
        if (!q) return true;
        return item.en.toLowerCase().includes(q)
          || item.vi.toLowerCase().includes(q)
          || item.exEn.toLowerCase().includes(q)
          || (item.note && item.note.toLowerCase().includes(q));
      });

      document.getElementById('glossaryStats').textContent = `Hiển thị ${filtered.length} / ${IT_GLOSSARY.length} thuật ngữ IT cốt lõi`;

      const grid = document.getElementById('glossaryGrid');
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white dark:bg-[#1e1f20] rounded-2xl border border-dashed border-[#dadce0] dark:border-[#3c4043] p-8 text-center text-sm text-[#5f6368]">Không tìm thấy thuật ngữ phù hợp.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(item => {
        const saved = isGlossaryTermSaved(item.en);
        return `
        <div class="bg-white dark:bg-[#1e1f20] rounded-xl border border-[#dadce0] dark:border-[#3c4043] p-4 hover:border-[#1a73e8] dark:hover:border-[#8ab4f8] transition-colors cursor-pointer gloss-card flex flex-col justify-between" data-en="${escapeHtml(item.en)}">
          <div>
            <div class="flex items-start justify-between gap-2">
              <span class="font-mono font-semibold text-base text-[#1a73e8] dark:text-[#8ab4f8]">${escapeHtml(item.en)}</span>
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1967d2] dark:bg-[#1e3a5f] dark:text-[#8ab4f8]">${escapeHtml(CATEGORY_LABELS[item.cat] || item.cat)}</span>
                <button type="button" class="gloss-star-btn p-1 rounded-full hover:bg-[#f1f3f4] dark:hover:bg-[#303134] transition-colors" data-en="${escapeHtml(item.en)}" title="${saved ? 'Bỏ lưu' : 'Lưu thuật ngữ'}" aria-label="${saved ? 'Bỏ lưu' : 'Lưu thuật ngữ'}">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${saved ? '#fbbc04' : 'none'}" stroke="${saved ? '#fbbc04' : '#9aa0a6'}" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="text-[11px] font-mono text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">${escapeHtml(item.ipa)} (${escapeHtml(item.pos)}.)</div>
            <div class="text-sm font-semibold mt-1.5 text-[#202124] dark:text-[#e3e3e3]">${escapeHtml(item.vi)}</div>
          </div>
          <div class="mt-2.5 pt-2 border-t border-[#f1f3f4] dark:border-[#303134] text-xs text-[#5f6368] dark:text-[#9aa0a6] line-clamp-2">${escapeHtml(item.exEn)}</div>
        </div>
      `;
      }).join('');

      grid.querySelectorAll('.gloss-star-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const found = IT_GLOSSARY.find(x => x.en === btn.dataset.en);
          if (found) toggleSaveGlossaryTerm(found);
        });
      });

      grid.querySelectorAll('.gloss-card').forEach(card => {
        card.addEventListener('click', () => {
          const found = IT_GLOSSARY.find(x => x.en === card.dataset.en);
          if (found) openTermModal(found);
        });
      });
    }

    // ==================== MODAL ====================
    function openTermModal(item) {
      state.activeModalTerm = item;
      document.getElementById('modalTerm').textContent = item.en;
      document.getElementById('modalPos').textContent = item.pos + '.';
      document.getElementById('modalCat').textContent = CATEGORY_LABELS[item.cat] || item.cat;
      document.getElementById('modalIpa').textContent = item.ipa;
      document.getElementById('modalVi').textContent = item.vi;
      document.getElementById('modalExEn').textContent = item.exEn;
      document.getElementById('modalExVi').textContent = item.exVi;

      const noteWrap = document.getElementById('modalNoteWrap');
      if (item.note) {
        document.getElementById('modalNote').textContent = item.note;
        noteWrap.classList.remove('hidden');
      } else {
        noteWrap.classList.add('hidden');
      }
      document.getElementById('termModal').classList.remove('hidden');
    }

    function closeTermModal() {
      document.getElementById('termModal').classList.add('hidden');
      state.activeModalTerm = null;
    }

    // ==================== VOICE INPUT ====================
    let recognition = null;
    function setupVoiceInput() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const micBtn = document.getElementById('micBtn');
      if (!SpeechRec) {
        micBtn.addEventListener('click', () => showToast('Trình duyệt không hỗ trợ nhập giọng nói'));
        return;
      }
      micBtn.addEventListener('click', () => {
        if (recognition) {
          recognition.stop();
          recognition = null;
          micBtn.classList.remove('text-red-500', 'bg-red-50', 'dark:bg-red-900/20');
          return;
        }
        try {
          recognition = new SpeechRec();
          recognition.lang = state.srcLang === 'en' ? 'en-US' : 'vi-VN';
          recognition.interimResults = false;
          micBtn.classList.add('text-red-500', 'bg-red-50', 'dark:bg-red-900/20');
          showToast('Đang lắng nghe...');
          recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            document.getElementById('sourceInput').value = transcript;
            updateCharCount();
            runTranslation(true);
          };
          recognition.onerror = () => showToast('Không nhận diện được giọng nói');
          recognition.onend = () => {
            micBtn.classList.remove('text-red-500', 'bg-red-50', 'dark:bg-red-900/20');
            recognition = null;
          };
          recognition.start();
        } catch (err) {
          showToast('Không thể bật micro');
          recognition = null;
        }
      });
    }

    // ==================== INIT & EVENT BINDING ====================
    function init() {
      initTheme();
      updateDomainButtons();
      updateLangButtons();
      updateSaveIcon();
      switchTab('translate');

      document.getElementById('glossaryTotalHint').textContent =
        `Tích hợp sẵn ${IT_GLOSSARY.length} thuật ngữ IT cốt lõi kèm phiên âm IPA, ví dụ câu song ngữ và lưu ý tránh dịch sai.`;

      // Theme toggle
      document.getElementById('themeToggle').addEventListener('click', () => {
        applyTheme(!document.documentElement.classList.contains('dark'));
      });

      // Nav tabs
      document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
      });

      // Domain buttons
      document.querySelectorAll('.domain-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.domain = btn.dataset.domain;
          updateDomainButtons();
          if (document.getElementById('sourceInput').value.trim()) {
            runTranslation(false);
          }
        });
      });

      // Language selection
      document.getElementById('srcEnBtn').addEventListener('click', () => {
        if (state.srcLang === 'en') return;
        swapLanguages();
      });
      document.getElementById('srcViBtn').addEventListener('click', () => {
        if (state.srcLang === 'vi') return;
        swapLanguages();
      });
      document.getElementById('tgtViBtn').addEventListener('click', () => {
        if (state.tgtLang === 'vi') return;
        swapLanguages();
      });
      document.getElementById('tgtEnBtn').addEventListener('click', () => {
        if (state.tgtLang === 'en') return;
        swapLanguages();
      });
      document.getElementById('swapLangBtn').addEventListener('click', swapLanguages);

      // Input handling
      const sourceInput = document.getElementById('sourceInput');
      sourceInput.addEventListener('input', () => {
        updateCharCount();
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => runTranslation(false), 450);
      });

      document.getElementById('clearInputBtn').addEventListener('click', () => {
        sourceInput.value = '';
        updateCharCount();
        runTranslation(false);
        sourceInput.focus();
      });

      document.getElementById('translateNowBtn').addEventListener('click', () => {
        clearTimeout(debounceTimer);
        runTranslation(true);
      });

      document.getElementById('pasteBtn').addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          if (text) {
            sourceInput.value = text.slice(0, 2000);
            updateCharCount();
            runTranslation(true);
          }
        } catch (e) {
          showToast('Hãy nhấn Ctrl + V để dán văn bản');
        }
      });

      // Speech & Copy & Save
      document.getElementById('speakSourceBtn').addEventListener('click', () => {
        speakText(sourceInput.value.trim(), state.srcLang);
      });
      document.getElementById('speakTargetBtn').addEventListener('click', () => {
        speakText(state.currentTranslation, state.tgtLang);
      });
      document.getElementById('copyTargetBtn').addEventListener('click', () => {
        copyText(state.currentTranslation);
      });
      document.getElementById('saveBtn').addEventListener('click', toggleSaveCurrent);



      // Glossary filters
      document.getElementById('glossarySearch').addEventListener('input', renderGlossary);
      document.getElementById('glossaryCategoryFilter').addEventListener('change', renderGlossary);

      // Clear saved / history
      document.getElementById('clearSavedBtn').addEventListener('click', () => {
        if (state.saved.length === 0) return;
        state.saved = [];
        saveStorage(STORAGE_KEYS.saved, []);
        updateSaveIcon();
        renderSaved();
        pushSavedToCloud();
        showToast('Đã xóa tất cả mục đã lưu');
      });
      document.getElementById('clearHistoryBtn').addEventListener('click', () => {
        if (state.history.length === 0) return;
        state.history = [];
        saveStorage(STORAGE_KEYS.history, []);
        renderHistory();
        showToast('Đã xóa lịch sử dịch');
      });

      // Modal events
      document.getElementById('closeModalBtn').addEventListener('click', closeTermModal);
      document.getElementById('termModal').addEventListener('click', (e) => {
        if (e.target.id === 'termModal') closeTermModal();
      });
      document.getElementById('modalSpeakBtn').addEventListener('click', () => {
        if (state.activeModalTerm) speakText(state.activeModalTerm.en, 'en');
      });
      document.getElementById('modalUseBtn').addEventListener('click', () => {
        if (state.activeModalTerm) {
          const term = state.activeModalTerm.en;
          closeTermModal();
          loadIntoTranslator(term, 'en', 'vi');
        }
      });

      // Keyboard shortcuts
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { closeTermModal(); closeAuthModal(); }
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(debounceTimer);
          runTranslation(true);
        }
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') {
          e.preventDefault();
          swapLanguages();
        }
      });

      setupVoiceInput();
    }


    // ==================== FIREBASE AUTH & CLOUD SYNC ====================
    function mergeSavedLists(localList, cloudList) {
      const map = new Map();
      [...cloudList, ...localList].forEach(item => {
        if (!item || !item.src) return;
        const key = `${item.src.trim().toLowerCase()}|${item.srcLang || 'en'}`;
        if (!map.has(key) || (item.ts || 0) > (map.get(key).ts || 0)) {
          map.set(key, item);
        }
      });
      return Array.from(map.values()).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    }

    function setSyncStatus(text, isError = false) {
      const el = document.getElementById('syncStatusText');
      if (!el) return;
      el.textContent = text;
      el.className = isError
        ? 'text-[11px] text-red-600 dark:text-red-400 mt-0.5'
        : 'text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5';
    }

    async function pushSavedToCloud() {
      if (!currentUser || !fbDb) return;
      try {
        setSyncStatus('Đang đồng bộ lên mây...');
        await fbDb.collection('users').doc(currentUser.uid).set({
          saved: state.saved,
          updatedAt: Date.now(),
          email: currentUser.email || ''
        }, { merge: true });
        setSyncStatus(`Đã đồng bộ (${state.saved.length} mục)`);
      } catch (e) {
        setSyncStatus('Lỗi đồng bộ đám mây', true);
      }
    }

    async function syncWithCloudOnLogin(user) {
      if (!user || !fbDb) return;
      try {
        setSyncStatus('Đang tải từ vựng đã lưu...');
        const docRef = fbDb.collection('users').doc(user.uid);
        const snap = await docRef.get();
        const cloudSaved = snap.exists && Array.isArray(snap.data().saved) ? snap.data().saved : [];
        state.saved = mergeSavedLists(state.saved, cloudSaved);
        saveStorage(STORAGE_KEYS.saved, state.saved);
        updateSaveIcon();
        if (state.tab === 'saved') renderSaved();
        if (state.tab === 'glossary') renderGlossary();
        await docRef.set({
          saved: state.saved,
          updatedAt: Date.now(),
          email: user.email || ''
        }, { merge: true });
        setSyncStatus(`Đã đồng bộ (${state.saved.length} mục)`);
      } catch (e) {
        setSyncStatus('Không thể tải dữ liệu đám mây', true);
      }
    }

    function updateAccountUI(user) {
      currentUser = user;
      const avatarEl = document.getElementById('accountAvatar');
      const labelEl = document.getElementById('accountBtnLabel');
      const loggedOut = document.getElementById('authLoggedOutView');
      const loggedIn = document.getElementById('authLoggedInView');
      const notice = document.getElementById('firebaseSetupNotice');

      if (notice) notice.classList.toggle('hidden', isFirebaseConfigured());

      if (user) {
        const displayName = user.displayName || (user.email ? user.email.split('@')[0] : 'Tài khoản');
        const initial = displayName.charAt(0).toUpperCase();
        if (labelEl) labelEl.textContent = displayName;
        if (user.photoURL) {
          if (avatarEl) avatarEl.innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="" class="w-full h-full object-cover" />`;
          document.getElementById('profileAvatar').innerHTML = `<img src="${escapeHtml(user.photoURL)}" alt="" class="w-full h-full object-cover" />`;
        } else {
          if (avatarEl) avatarEl.textContent = initial;
          document.getElementById('profileAvatar').textContent = initial;
        }
        document.getElementById('profileName').textContent = displayName;
        document.getElementById('profileEmail').textContent = user.email || '';
        loggedOut.classList.add('hidden');
        loggedIn.classList.remove('hidden');
      } else {
        if (labelEl) labelEl.textContent = 'Đăng nhập';
        if (avatarEl) avatarEl.innerHTML = `<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
        if (loggedOut) loggedOut.classList.remove('hidden');
        if (loggedIn) loggedIn.classList.add('hidden');
      }
    }

    function openAuthModal() {
      const err = document.getElementById('authErrorMsg');
      if (err) err.classList.add('hidden');
      const modal = document.getElementById('authModal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeAuthModal() {
      const modal = document.getElementById('authModal');
      if (modal) modal.classList.add('hidden');
    }

    function setAuthMode(mode) {
      authMode = mode;
      const loginTab = document.getElementById('authTabLogin');
      const regTab = document.getElementById('authTabRegister');
      const submitBtn = document.getElementById('emailAuthSubmitBtn');
      const nameInput = document.getElementById('authDisplayName');
      const confirmInput = document.getElementById('authConfirmPassword');
      const isReg = mode === 'register';
      const activeCls = 'py-1.5 rounded-lg bg-white dark:bg-[#1e1f20] text-[#1a73e8] dark:text-[#8ab4f8] shadow-sm transition-colors';
      const inactiveCls = 'py-1.5 rounded-lg text-[#5f6368] dark:text-[#9aa0a6] transition-colors';
      loginTab.className = isReg ? inactiveCls : activeCls;
      regTab.className = isReg ? activeCls : inactiveCls;
      submitBtn.textContent = isReg ? 'Tạo tài khoản' : 'Đăng nhập';
      if (nameInput) nameInput.classList.toggle('hidden', !isReg);
      if (confirmInput) {
        confirmInput.classList.toggle('hidden', !isReg);
        confirmInput.required = isReg;
      }
      document.getElementById('authErrorMsg').classList.add('hidden');
    }

    function showAuthError(msg) {
      const el = document.getElementById('authErrorMsg');
      el.textContent = msg;
      el.classList.remove('hidden');
    }

    function initFirebaseAndAuth() {
      const accountBtn = document.getElementById('accountBtn');
      if (!accountBtn) return;

      accountBtn.addEventListener('click', openAuthModal);
      document.getElementById('closeAuthModalBtn').addEventListener('click', closeAuthModal);
      document.getElementById('authModal').addEventListener('click', (e) => {
        if (e.target.id === 'authModal') closeAuthModal();
      });
      document.getElementById('authTabLogin').addEventListener('click', () => setAuthMode('login'));
      document.getElementById('authTabRegister').addEventListener('click', () => setAuthMode('register'));

      // Export / Import JSON backup (always works!)
      document.getElementById('exportBackupBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ saved: state.saved, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'it_translate_saved_backup.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Đã xuất file sao lưu .json');
      });

      document.getElementById('importBackupInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(reader.result);
            const list = Array.isArray(data) ? data : (Array.isArray(data.saved) ? data.saved : []);
            if (list.length === 0) {
              showToast('File không có từ vựng nào');
              return;
            }
            state.saved = mergeSavedLists(state.saved, list);
            saveStorage(STORAGE_KEYS.saved, state.saved);
            updateSaveIcon();
            if (state.tab === 'saved') renderSaved();
            if (state.tab === 'glossary') renderGlossary();
            pushSavedToCloud();
            showToast(`Đã nhập & gộp ${list.length} mục`);
          } catch (err) {
            showToast('File sao lưu không hợp lệ');
          }
          e.target.value = '';
        };
        reader.readAsText(file);
      });

      document.getElementById('googleSignInBtn').addEventListener('click', async () => {
        if (!fbAuth) {
          showAuthError('Bạn cần dán FIREBASE_CONFIG ở đầu file app.js trước khi đăng nhập Google.');
          return;
        }
        try {
          const provider = new firebase.auth.GoogleAuthProvider();
          await fbAuth.signInWithPopup(provider);
          closeAuthModal();
          showToast('Đăng nhập Google thành công!');
        } catch (err) {
          if (err.code === 'auth/popup-blocked' || err.code === 'auth/operation-not-supported-in-this-environment') {
            const provider = new firebase.auth.GoogleAuthProvider();
            fbAuth.signInWithRedirect(provider);
          } else {
            showAuthError(err.message || 'Không thể đăng nhập bằng Google.');
          }
        }
      });

      document.getElementById('emailAuthForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!fbAuth) {
          showAuthError('Bạn cần dán FIREBASE_CONFIG ở đầu file app.js trước khi đăng nhập.');
          return;
        }
        const email = document.getElementById('authEmail').value.trim();
        const password = document.getElementById('authPassword').value;
        const displayName = (document.getElementById('authDisplayName')?.value || '').trim();
        const confirmPassword = document.getElementById('authConfirmPassword')?.value || '';
        if (authMode === 'register' && password !== confirmPassword) {
          showAuthError('Mật khẩu nhập lại không khớp.');
          return;
        }
        try {
          if (authMode === 'login') {
            await fbAuth.signInWithEmailAndPassword(email, password);
            showToast('Đăng nhập thành công!');
          } else {
            const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
            if (displayName && cred.user) {
              await cred.user.updateProfile({ displayName });
              updateAccountUI(cred.user);
            }
            showToast('Tạo tài khoản thành công!');
          }
          closeAuthModal();
        } catch (err) {
          showAuthError(err.message || 'Sai thông tin hoặc lỗi kết nối.');
        }
      });

      document.getElementById('syncNowBtn').addEventListener('click', () => {
        if (currentUser) syncWithCloudOnLogin(currentUser);
      });

      document.getElementById('signOutBtn').addEventListener('click', async () => {
        if (fbAuth) await fbAuth.signOut();
        showToast('Đã đăng xuất');
        closeAuthModal();
      });

      updateAccountUI(null);

      if (!isFirebaseConfigured() || typeof firebase === 'undefined') return;
      try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        fbAuth = firebase.auth();
        fbDb = firebase.firestore();
        fbAuth.onAuthStateChanged((user) => {
          updateAccountUI(user);
          if (user) syncWithCloudOnLogin(user);
        });
      } catch (e) {
        console.warn('Firebase init error:', e);
      }
    }

    init();
    initFirebaseAndAuth();
