/* ==========================================================================
 * TU_DIEN_VAULT — Cross-Vault Search Preview, On-Demand Password Gate &
 * In-Page Protected Reader Modal for /tu-dien-tu-vi
 *
 * - Public-first: never blocks public dictionary search; never applies
 *   page-wide anti-copy/anti-print on /tu-dien-tu-vi.
 * - Searches /api/public/vault-search?vault=bk|kt in parallel with
 *   AbortController race guards (strict anti-leak metadata preview only).
 * - Reuses shared VQV auth endpoints (/api/auth/session, /api/auth/verify,
 *   /api/auth/logout), localStorage['vqv_cd_token'], and cross-tab
 *   localStorage['vqv_auth_sync'] broadcast.
 * - Scoped anti-copy & media protection strictly inside the Protected Reader
 *   Modal & Lightbox when role !== 'master'.
 * ========================================================================== */
(function (global) {
  'use strict';

  // =========================================================================
  // 1. Constants & Shared State
  // =========================================================================
  const POLL_INTERVAL_MS = 30000;
  const TICK_INTERVAL_MS = 1000;
  const URGENT_THRESHOLD_MS = 60000;
  const SEARCH_LIMIT = 25;
  const CD_STORAGE_KEY = 'vqv_cd_token';
  const AUTH_SYNC_STORAGE_KEY = 'vqv_auth_sync';

  const TIMESTAMP_PREFIX_RE = /^\s*\[(?:(\d{1,2}):)?(\d{1,3}):(\d{2})\]\s*/;
  const TIMESTAMP_ANY_RE = /\[\d{1,3}:\d{2}(?::\d{2})?\]/g;
  const VIET_LETTER_RE = /[a-zA-Z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/;
  const OLD_TONE_PAIRS = [
    ['hoá', 'hóa'], ['hoà', 'hòa'], ['hoả', 'hỏa'], ['hoã', 'hõa'], ['hoạ', 'họa'],
    ['thuý', 'thúy'], ['thuỳ', 'thùy'], ['thuỷ', 'thủy'], ['thuỹ', 'thũy'], ['thuỵ', 'thụy'],
    ['toá', 'tóa'], ['toà', 'tòa'], ['toả', 'tỏa'], ['toã', 'tõa'], ['toạ', 'tọa'],
    ['luý', 'lúy'], ['luỳ', 'lùy'], ['luỷ', 'lủy'], ['luỹ', 'lũy'], ['luỵ', 'lụy'],
    ['tuý', 'túy'], ['tuỳ', 'tùy'], ['tuỷ', 'tủy'], ['tuỹ', 'tũy'], ['tuỵ', 'tụy'],
    ['quí', 'quý'], ['quì', 'quỳ'], ['quỉ', 'quỷ'], ['quĩ', 'quỹ'], ['quị', 'quỵ'],
    ['hỉ', 'hỷ'], ['sỹ', 'sĩ'], ['kị', 'kỵ'], ['lí', 'lý'], ['mĩ', 'mỹ'], ['nhị', 'nhị']
  ];

  const VAULT_META = {
    bk: {
      key: 'bk',
      label: 'Bí Kíp Tử Vi',
      shortLabel: 'Bí Kíp Tử Vi',
      icon: '🎬',
      desc: 'Kho Kiến Thức Từ Video (12 phần · 395 bài giảng & tài liệu)',
      pageUrl: '/bi-kip-tu-vi'
    },
    kt: {
      key: 'kt',
      label: 'Kiến Thức Mật Truyền',
      shortLabel: 'Mật Truyền',
      icon: '🔐',
      desc: 'Bộ Tử Vi Ứng Dụng (15 phần · 588 bài viết & đồ hình lá số)',
      pageUrl: '/kien-thuc-mat-truyen'
    }
  };

  // Auth & timer state
  let sessionState = {
    checked: false,
    authenticated: false,
    role: null,
    unlimited: false,
    tierId: null,
    viewMin: null,
    cooldownDays: null,
    expiresAt: null,
    nextAvailableAt: null,
    serverNow: null,
    serverOffsetMs: 0
  };
  let tickTimer = null;
  let pollTimer = null;
  let authOpSeq = 0;
  let isCheckingSession = false;
  let isCheckingExpiry = false;
  let isSubmittingVerify = false;
  let pendingSyncRefresh = false;
  let globalListenersWired = false;
  const authListeners = [];

  // Search state
  let searchSeq = 0;
  let bkAbortCtrl = null;
  let ktAbortCtrl = null;
  let lastOnUpdate = null;
  const searchState = {
    query: '',
    bk: { status: 'idle', data: null, error: '', retryAfterSec: 0 },
    kt: { status: 'idle', data: null, error: '', retryAfterSec: 0 }
  };

  // Modal & reader state
  let pendingOpenItem = null;
  let activeReaderItem = null;
  let activeReaderArticle = null;
  let articleAbortCtrl = null;
  let currentMediaList = [];
  let lightboxIdx = -1;
  let lightboxZoom = 1;
  let lastTriggerEl = null;

  // =========================================================================
  // 2. Normalization, Escaping & Formatting Helpers
  // =========================================================================
  function isFileProtocol() {
    return typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripTimestampsText(str) {
    if (str === null || str === undefined) return '';
    const s = String(str);
    if (s.indexOf('[') === -1) return s;
    return s
      .replace(TIMESTAMP_PREFIX_RE, '')
      .replace(/\(\s*(?:tại\s+|ở\s+)?mốc(?:\s+thời\s+gian)?\s*\[\d{1,3}:\d{2}(?::\d{2})?\]\s*\)/gi, '')
      .replace(/\b(?:tại\s+|ở\s+)?mốc(?:\s+thời\s+gian)?\s*\[\d{1,3}:\d{2}(?::\d{2})?\]\s*[:\-–—]?/gi, '')
      .replace(/\[\d{1,3}:\d{2}(?::\d{2})?\]\s*[–—\-]\s*\[\d{1,3}:\d{2}(?::\d{2})?\]/g, '')
      .replace(TIMESTAMP_ANY_RE, '')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .trim();
  }

  function normTone(s) {
    if (!s) return '';
    let out = String(s).normalize('NFC').toLowerCase().replace(/[\u2013\u2014\-]+/g, ' ');
    for (let i = 0; i < OLD_TONE_PAIRS.length; i++) {
      if (out.indexOf(OLD_TONE_PAIRS[i][0]) !== -1) {
        out = out.split(OLD_TONE_PAIRS[i][0]).join(OLD_TONE_PAIRS[i][1]);
      }
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  function foldVN(s) {
    if (!s) return '';
    return String(s)
      .normalize('NFC')
      .toLowerCase()
      .replace(/[đĐ]/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u2013\u2014\-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function foldChar(ch) {
    if (!ch) return '';
    if (ch === 'đ' || ch === 'Đ') return 'd';
    const base = ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return base || ch.toLowerCase();
  }

  function highlightTextSafe(rawText, queryList, preferAccented) {
    if (!rawText) return '';
    const text = String(rawText).normalize('NFC');
    if (!Array.isArray(queryList) || queryList.length === 0) return escapeHtml(text);

    const n = text.length;
    const foldedChars = new Array(n);
    const lowerChars = new Array(n);
    for (let i = 0; i < n; i++) {
      foldedChars[i] = foldChar(text[i]);
      lowerChars[i] = text[i].toLowerCase();
    }
    const foldedStr = foldedChars.join('');
    let toneStr = lowerChars.join('');
    for (let i = 0; i < OLD_TONE_PAIRS.length; i++) {
      const a = OLD_TONE_PAIRS[i][0];
      const b = OLD_TONE_PAIRS[i][1];
      if (a.length === b.length && toneStr.indexOf(a) !== -1) {
        toneStr = toneStr.split(a).join(b);
      }
    }

    const ranges = [];
    for (let qi = 0; qi < queryList.length; qi++) {
      const qRaw = queryList[qi];
      if (!qRaw || qRaw.length < 2) continue;
      const qTone = normTone(qRaw);
      const qFold = foldVN(qRaw);
      const qHasAcc = qTone !== qFold;
      const searchHay = (preferAccented && qHasAcc) ? toneStr : foldedStr;
      const searchNeedle = (preferAccented && qHasAcc) ? qTone : qFold;
      if (!searchNeedle || searchNeedle.length < 2) continue;

      let pos = 0;
      const mLen = searchNeedle.length;
      while ((pos = searchHay.indexOf(searchNeedle, pos)) !== -1) {
        const prevCh = pos > 0 ? text[pos - 1] : ' ';
        const nextCh = pos + mLen < n ? text[pos + mLen] : ' ';
        if (!VIET_LETTER_RE.test(prevCh) && !VIET_LETTER_RE.test(nextCh)) {
          ranges.push([pos, pos + mLen]);
          pos += mLen;
        } else {
          pos += 1;
        }
      }
    }

    if (ranges.length === 0) {
      if (preferAccented) return highlightTextSafe(rawText, queryList, false);
      return escapeHtml(text);
    }

    ranges.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const prev = merged[merged.length - 1];
      const cur = ranges[i];
      if (cur[0] <= prev[1]) {
        if (cur[1] > prev[1]) prev[1] = cur[1];
      } else {
        merged.push(cur);
      }
    }

    let html = '';
    let cursor = 0;
    for (let i = 0; i < merged.length; i++) {
      const s = merged[i][0];
      const e = merged[i][1];
      if (s > cursor) html += escapeHtml(text.slice(cursor, s));
      html += '<mark class="tvdict-hl-word">' + escapeHtml(text.slice(s, e)) + '</mark>';
      cursor = e;
    }
    if (cursor < n) html += escapeHtml(text.slice(cursor));
    return html;
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    if (totalSec >= 3600) {
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    }
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function formatDurationVi(ms) {
    const totalMin = Math.max(1, Math.ceil((Number(ms) || 0) / 60000));
    const days = Math.floor(totalMin / 1440);
    const hours = Math.floor((totalMin % 1440) / 60);
    const mins = totalMin % 60;
    const parts = [];
    if (days > 0) parts.push(days + ' ngày');
    if (hours > 0) parts.push(hours + ' giờ');
    if (mins > 0 || parts.length === 0) parts.push(mins + ' phút');
    return parts.join(' ');
  }

  function buildL2ExpiredMessage(viewMin, cooldownDays) {
    const vm = Number(viewMin) || 0;
    const cd = Number(cooldownDays) || 0;
    if (vm > 0 && cd > 0) {
      return 'Đã hết ' + vm + ' phút xem trong phiên này. Mật khẩu này sẽ mở lại trên trình duyệt của bạn sau ' + cd + ' ngày.';
    }
    if (vm > 0) {
      return 'Đã hết ' + vm + ' phút xem trong phiên này. Vui lòng chờ hết thời gian nghỉ quy định hoặc nhập mật khẩu khác.';
    }
    return 'Phiên xem có thời hạn đã kết thúc. Vui lòng chờ hết thời gian nghỉ quy định hoặc nhập mật khẩu khác.';
  }

  function mapAuthErrorMessage(errData) {
    const code = errData && (errData.code || errData.error) ? String(errData.code || errData.error) : '';
    if (code === 'L2_COOLDOWN') {
      if (errData && errData.message) return String(errData.message);
      const vm = Number(errData && errData.viewMin) || 0;
      const retryMs = Number(errData && errData.retryAfterMs) || 0;
      const cd = Number(errData && errData.cooldownDays) || 0;
      if (retryMs > 0) {
        return 'Mật khẩu này đã hết lượt xem' + (vm > 0 ? ' ' + vm + ' phút' : '') + ' trên trình duyệt này. Bạn có thể xem lại sau ' + formatDurationVi(retryMs) + '.';
      }
      return 'Mật khẩu này đang trong chu kỳ chờ' + (cd > 0 ? ' (' + cd + ' ngày)' : '') + ' trên trình duyệt này. Vui lòng thử lại sau.';
    }
    if (code === 'SESSION_EXPIRED' || code === 'L2_EXPIRED') {
      if (Number(errData && errData.viewMin) > 0) {
        return buildL2ExpiredMessage(errData.viewMin, errData.cooldownDays);
      }
      if (errData && errData.message) return String(errData.message);
      return buildL2ExpiredMessage(errData && errData.viewMin, errData && errData.cooldownDays);
    }
    if (code === 'INVALID_PASSWORD') {
      return (errData && errData.message) || 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.';
    }
    if (code === 'RATE_LIMITED') {
      const waitSec = Number(errData && errData.retryAfterSec) || 0;
      return (errData && errData.message) || ('Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ' + waitSec + ' giây.');
    }
    if (code === 'SERVER_MISCONFIGURED') {
      return (errData && errData.message) || 'Hệ thống xác thực máy chủ chưa sẵn sàng (503). Vui lòng liên hệ quản trị viên.';
    }
    return (errData && errData.message) || 'Phiên truy cập chưa được mở khóa hoặc đã hết hạn. Vui lòng nhập mật khẩu.';
  }

  function readCdToken() {
    try {
      return (global.localStorage && global.localStorage.getItem(CD_STORAGE_KEY)) || '';
    } catch (e) {
      return '';
    }
  }

  function saveCdToken(token) {
    if (!token || typeof token !== 'string') return;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(CD_STORAGE_KEY, token);
      }
    } catch (e) {}
  }

  function broadcastAuthSync(kind) {
    try {
      if (!global.localStorage) return;
      global.localStorage.setItem(
        AUTH_SYNC_STORAGE_KEY,
        JSON.stringify({
          kind: kind || 'update',
          role: sessionState.role || null,
          tierId: sessionState.tierId || null,
          expiresAt: sessionState.expiresAt || null,
          ts: Date.now()
        })
      );
    } catch (e) {}
  }

  function getServerAlignedNow() {
    return Date.now() + (Number(sessionState.serverOffsetMs) || 0);
  }

  function isMasterCopyAllowed() {
    return Boolean(sessionState.authenticated && (sessionState.role === 'master' || sessionState.unlimited));
  }

  function abortCtrl(ctrl) {
    if (ctrl) {
      try { ctrl.abort(); } catch (e) {}
    }
    return null;
  }

  function notifyAuthListeners() {
    const snap = getSession();
    for (let i = 0; i < authListeners.length; i++) {
      try { authListeners[i](snap); } catch (e) {}
    }
    updateLiveAuthBadges();
  }

  // =========================================================================
  // 3. Session Lifecycle, L2 Countdown & Cross-Tab Sync
  // =========================================================================
  function stopTimers() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function triggerNonBlockingLogout(expected) {
    if (isFileProtocol()) return;
    try {
      const payload =
        expected && typeof expected === 'object' &&
        (expected.expectedRole || expected.expectedTierId || expected.expectedExp !== undefined)
          ? {
              expectedRole: expected.expectedRole,
              expectedTierId: expected.expectedTierId,
              expectedExp: expected.expectedExp
            }
          : {};
      fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) {}
  }

  function applyServerSession(data) {
    const nowLocal = Date.now();
    const sNow = (data && typeof data.serverNow === 'number' && isFinite(data.serverNow))
      ? data.serverNow
      : nowLocal;
    const isAuth = Boolean(data && data.authenticated);
    const role = isAuth ? ((data && data.role) || null) : null;
    const unlimited = isAuth ? Boolean(data.unlimited || role === 'master') : false;

    sessionState = {
      checked: true,
      authenticated: isAuth,
      role: role,
      unlimited: unlimited,
      tierId: isAuth && data && data.tierId ? String(data.tierId) : null,
      viewMin: isAuth && data && Number(data.viewMin) > 0 ? Number(data.viewMin) : null,
      cooldownDays: isAuth && data && Number(data.cooldownDays) > 0 ? Number(data.cooldownDays) : null,
      expiresAt: isAuth && !unlimited && data && typeof data.expiresAt === 'number' ? data.expiresAt : null,
      nextAvailableAt: isAuth && data && typeof data.nextAvailableAt === 'number' ? data.nextAvailableAt : null,
      serverNow: sNow,
      serverOffsetMs: sNow - nowLocal
    };
  }

  function forceLockedState(reasonMsg, reopenPasswordPrompt) {
    stopTimers();
    const wasReaderOpen = isReaderModalOpen();
    const lockedItem = activeReaderItem;

    sessionState.checked = true;
    sessionState.authenticated = false;
    sessionState.role = null;
    sessionState.unlimited = false;
    sessionState.tierId = null;
    sessionState.viewMin = null;
    sessionState.cooldownDays = null;
    sessionState.expiresAt = null;
    sessionState.nextAvailableAt = null;

    // Immediately wipe any open protected reader & lightbox DOM + cross-origin media blobs
    closeLightbox();
    closeReaderModal(true);
    if (global.VQV_API && typeof global.VQV_API.revokeAllMediaUrls === 'function') {
      try { global.VQV_API.revokeAllMediaUrls(); } catch (e) {}
    }
    if (global.VQV_API && typeof global.VQV_API.isCrossOrigin === 'function' && global.VQV_API.isCrossOrigin()) {
      if (typeof global.VQV_API.clearBearerToken === 'function') {
        try { global.VQV_API.clearBearerToken(); } catch (e) {}
      }
    }

    // Sync locked flag inside cached teaser results
    ['bk', 'kt'].forEach(function (k) {
      const d = searchState[k].data;
      if (d && Array.isArray(d.results)) {
        d.authenticated = false;
        d.role = null;
        for (let i = 0; i < d.results.length; i++) {
          d.results[i].locked = true;
        }
      }
    });

    notifyAuthListeners();

    if (reopenPasswordPrompt && wasReaderOpen && lockedItem) {
      pendingOpenItem = lockedItem;
      openPasswordModal(lockedItem, reasonMsg || '');
    } else if (reasonMsg && isPasswordModalOpen()) {
      setPasswordError(reasonMsg);
    }
  }

  function applyUnlockedState() {
    ['bk', 'kt'].forEach(function (k) {
      const d = searchState[k].data;
      if (d && Array.isArray(d.results)) {
        d.authenticated = true;
        d.role = sessionState.role;
        for (let i = 0; i < d.results.length; i++) {
          d.results[i].locked = false;
        }
      }
    });
    startTimers();
    syncReaderShieldMode();
    notifyAuthListeners();
  }

  async function handleL2TimerExpired() {
    if (isCheckingExpiry || isSubmittingVerify) return;
    if (!sessionState.authenticated || sessionState.role !== 'l2' || !sessionState.expiresAt) return;

    isCheckingExpiry = true;
    stopTimers();

    const expectedTierId = sessionState.tierId;
    const expectedExp = sessionState.expiresAt;
    const prevViewMin = sessionState.viewMin;
    const prevCooldownDays = sessionState.cooldownDays;
    const opSeq = ++authOpSeq;

    try {
      const resp = await fetch('/api/auth/session', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (opSeq !== authOpSeq) return;

      let data = {};
      try { data = await resp.json(); } catch (e) {}

      if (data && typeof data.cdToken === 'string' && data.cdToken) {
        saveCdToken(data.cdToken);
      }

      if (resp.ok && data && data.authenticated === true) {
        const isUpgraded =
          data.role === 'master' ||
          Boolean(data.unlimited) ||
          data.tierId !== expectedTierId ||
          (typeof data.expiresAt === 'number' && data.expiresAt > expectedExp);
        if (isUpgraded) {
          applyServerSession(data);
          applyUnlockedState();
          return;
        }
        if (typeof data.expiresAt === 'number' && typeof data.serverNow === 'number' && data.serverNow < data.expiresAt) {
          applyServerSession(data);
          applyUnlockedState();
          return;
        }
      }

      const vm = (data && data.viewMin) || prevViewMin;
      const cd = (data && data.cooldownDays) || prevCooldownDays;
      triggerNonBlockingLogout({
        expectedRole: 'l2',
        expectedTierId: expectedTierId,
        expectedExp: expectedExp
      });
      forceLockedState(buildL2ExpiredMessage(vm, cd), true);
    } catch (e) {
      if (opSeq !== authOpSeq) return;
      triggerNonBlockingLogout({
        expectedRole: 'l2',
        expectedTierId: expectedTierId,
        expectedExp: expectedExp
      });
      forceLockedState(buildL2ExpiredMessage(prevViewMin, prevCooldownDays), true);
    } finally {
      isCheckingExpiry = false;
      if (pendingSyncRefresh) {
        pendingSyncRefresh = false;
        refreshSession();
      }
    }
  }

  function startTimers() {
    stopTimers();
    if (!sessionState.authenticated) return;

    if (sessionState.role === 'l2' && !sessionState.unlimited && sessionState.expiresAt) {
      tickTimer = setInterval(function () {
        if (!sessionState.authenticated || sessionState.role !== 'l2') {
          stopTimers();
          return;
        }
        if (sessionState.expiresAt && getServerAlignedNow() >= sessionState.expiresAt) {
          handleL2TimerExpired();
          return;
        }
        updateLiveAuthBadges();
      }, TICK_INTERVAL_MS);
    }

    pollTimer = setInterval(function () {
      if (sessionState.authenticated) {
        refreshSession();
      }
    }, POLL_INTERVAL_MS);
  }

  async function refreshSession() {
    if (isFileProtocol()) {
      sessionState.checked = true;
      sessionState.authenticated = false;
      return getSession();
    }
    if (isCheckingSession || isSubmittingVerify || isCheckingExpiry) {
      pendingSyncRefresh = true;
      return getSession();
    }
    isCheckingSession = true;
    const opSeq = ++authOpSeq;
    const wasAuth = sessionState.authenticated;
    const prevRole = sessionState.role;
    const prevViewMin = sessionState.viewMin;
    const prevCooldownDays = sessionState.cooldownDays;

    try {
      const resp = await fetch('/api/auth/session', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (opSeq !== authOpSeq) return getSession();

      let data = {};
      try { data = await resp.json(); } catch (e) {}

      if (data && typeof data.cdToken === 'string' && data.cdToken) {
        saveCdToken(data.cdToken);
      }

      if (resp.status === 401) {
        if (wasAuth) {
          forceLockedState(mapAuthErrorMessage(data), true);
        } else {
          sessionState.checked = true;
          sessionState.authenticated = false;
          notifyAuthListeners();
        }
        return getSession();
      }

      if (!resp.ok) {
        // Keep current session on transient 5xx/429
        if (!wasAuth) sessionState.checked = true;
        return getSession();
      }

      applyServerSession(data);
      if (!sessionState.authenticated) {
        if (wasAuth && prevRole === 'l2') {
          forceLockedState(
            buildL2ExpiredMessage(
              (data && data.viewMin) || prevViewMin,
              (data && data.cooldownDays) || prevCooldownDays
            ),
            true
          );
        } else if (wasAuth) {
          forceLockedState(mapAuthErrorMessage({ code: 'UNAUTHORIZED', message: data && data.message }), true);
        } else {
          notifyAuthListeners();
        }
        return getSession();
      }

      if (
        sessionState.role === 'l2' &&
        !sessionState.unlimited &&
        sessionState.expiresAt &&
        getServerAlignedNow() >= sessionState.expiresAt
      ) {
        const vm = sessionState.viewMin;
        const cd = sessionState.cooldownDays;
        triggerNonBlockingLogout({
          expectedRole: 'l2',
          expectedTierId: sessionState.tierId,
          expectedExp: sessionState.expiresAt
        });
        forceLockedState(buildL2ExpiredMessage(vm, cd), true);
        return getSession();
      }

      applyUnlockedState();
      return getSession();
    } catch (e) {
      return getSession();
    } finally {
      isCheckingSession = false;
      if (pendingSyncRefresh) {
        pendingSyncRefresh = false;
        refreshSession();
      }
    }
  }

  async function logout() {
    const opSeq = ++authOpSeq;
    if (!isFileProtocol()) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({})
        });
      } catch (e) {}
    }
    if (opSeq !== authOpSeq) return;
    forceLockedState('', false);
    broadcastAuthSync('logout');
  }

  function wireGlobalAuthListeners() {
    if (globalListenersWired || typeof window === 'undefined' || typeof document === 'undefined') return;
    globalListenersWired = true;

    window.addEventListener('storage', function (e) {
      if (e && e.key === AUTH_SYNC_STORAGE_KEY) {
        refreshSession();
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && sessionState.authenticated) {
        refreshSession();
      }
    });
    window.addEventListener('focus', function () {
      if (sessionState.authenticated) {
        refreshSession();
      }
    });
    window.addEventListener('pageshow', function (e) {
      if (e && e.persisted && (sessionState.authenticated || sessionState.checked)) {
        refreshSession();
      }
    });
  }

  // =========================================================================
  // 4. Parallel Public Vault Search (/api/public/vault-search?vault=bk|kt)
  // =========================================================================
  function getVaultCount(vaultKey) {
    const slot = searchState[vaultKey];
    if (!slot || !slot.data) return 0;
    const tm = Number(slot.data.totalMatches);
    if (isFinite(tm) && tm >= 0) return tm;
    return Array.isArray(slot.data.results) ? slot.data.results.length : 0;
  }

  function getState() {
    const bkTotal = getVaultCount('bk');
    const ktTotal = getVaultCount('kt');
    const isLoading = searchState.bk.status === 'loading' || searchState.kt.status === 'loading';
    return {
      query: searchState.query,
      authenticated: sessionState.authenticated,
      role: sessionState.role,
      bk: Object.assign({}, searchState.bk),
      kt: Object.assign({}, searchState.kt),
      bkTotal: bkTotal,
      ktTotal: ktTotal,
      totalMatches: bkTotal + ktTotal,
      isLoading: isLoading,
      hasAnyResults: bkTotal > 0 || ktTotal > 0
    };
  }

  function syncAuthHintFromSearch(data) {
    if (!data || typeof data.authenticated !== 'boolean') return;
    if (data.authenticated && !sessionState.authenticated) {
      // Server confirms valid vqv_auth cookie; fetch full session metadata (expiresAt, viewMin)
      sessionState.authenticated = true;
      sessionState.role = data.role || null;
      sessionState.unlimited = data.role === 'master';
      refreshSession();
    } else if (!data.authenticated && sessionState.authenticated) {
      forceLockedState('', false);
    } else if (!sessionState.checked) {
      sessionState.checked = true;
    }
  }

  async function fetchSingleVault(vaultKey, query, mySeq, onUpdate) {
    const prevCtrl = vaultKey === 'bk' ? bkAbortCtrl : ktAbortCtrl;
    abortCtrl(prevCtrl);
    const ctrl = new AbortController();
    if (vaultKey === 'bk') bkAbortCtrl = ctrl;
    else ktAbortCtrl = ctrl;

    searchState[vaultKey] = { status: 'loading', data: null, error: '', retryAfterSec: 0 };

    const url = '/api/public/vault-search?vault=' + encodeURIComponent(vaultKey) +
      '&q=' + encodeURIComponent(query) +
      '&limit=' + SEARCH_LIMIT;

    try {
      const resp = await fetch(url, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        signal: ctrl.signal
      });
      if (mySeq !== searchSeq) return;

      let data = null;
      try { data = await resp.json(); } catch (e) { data = null; }

      if (resp.status === 429) {
        const waitSec = Number(data && data.retryAfterSec) || 30;
        searchState[vaultKey] = {
          status: 'error',
          data: null,
          error: 'Bạn tra cứu quá nhanh. Vui lòng thử lại sau ' + waitSec + ' giây.',
          retryAfterSec: waitSec
        };
        if (typeof onUpdate === 'function') onUpdate(getState());
        return;
      }

      if (!resp.ok || !data || data.ok === false) {
        searchState[vaultKey] = {
          status: 'error',
          data: null,
          error: (data && data.message) || 'Tạm thời không kết nối được kho tài liệu nâng cao.',
          retryAfterSec: 0
        };
        if (typeof onUpdate === 'function') onUpdate(getState());
        return;
      }

      // Normalize results defensively (strip any stray timestamps on BK titles)
      const normResults = Array.isArray(data.results) ? data.results.map(function (it) {
        const cleanTitle = vaultKey === 'bk' ? stripTimestampsText(it.title) : String(it.title || '');
        return {
          vault: vaultKey,
          secIdx: Number(it.secIdx) || 0,
          secTitle: String(it.secTitle || ''),
          artIdx: Number(it.artIdx) || 0,
          title: cleanTitle,
          badge: String(it.badge || 'fulltext'),
          groups: Array.isArray(it.groups) ? it.groups : [],
          matchIn: String(it.matchIn || 'body'),
          chartCount: Number(it.chartCount) || 0,
          imageCount: Number(it.imageCount) || 0,
          locked: Boolean(it.locked !== undefined ? it.locked : !data.authenticated)
        };
      }) : [];

      data.results = normResults;
      searchState[vaultKey] = { status: 'done', data: data, error: '', retryAfterSec: 0 };
      syncAuthHintFromSearch(data);
      if (typeof onUpdate === 'function') onUpdate(getState());
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (mySeq !== searchSeq) return;
      searchState[vaultKey] = {
        status: 'error',
        data: null,
        error: 'Không thể tải kết quả từ máy chủ. Kiểm tra kết nối mạng rồi thử lại.',
        retryAfterSec: 0
      };
      if (typeof onUpdate === 'function') onUpdate(getState());
    }
  }

  function search(rawQuery, onUpdate) {
    wireGlobalAuthListeners();
    injectStyles();
    lastOnUpdate = typeof onUpdate === 'function' ? onUpdate : lastOnUpdate;

    const q = String(rawQuery || '').trim().replace(/\s+/g, ' ');
    searchState.query = q;

    if (q.length < 2) {
      searchSeq++;
      bkAbortCtrl = abortCtrl(bkAbortCtrl);
      ktAbortCtrl = abortCtrl(ktAbortCtrl);
      searchState.bk = { status: 'idle', data: null, error: '', retryAfterSec: 0 };
      searchState.kt = { status: 'idle', data: null, error: '', retryAfterSec: 0 };
      if (typeof onUpdate === 'function') onUpdate(getState());
      return;
    }

    if (isFileProtocol()) {
      searchSeq++;
      bkAbortCtrl = abortCtrl(bkAbortCtrl);
      ktAbortCtrl = abortCtrl(ktAbortCtrl);
      searchState.bk = { status: 'offline', data: null, error: '', retryAfterSec: 0 };
      searchState.kt = { status: 'offline', data: null, error: '', retryAfterSec: 0 };
      if (typeof onUpdate === 'function') onUpdate(getState());
      return;
    }

    const mySeq = ++searchSeq;
    // Mark loading immediately so UI can show loading indicator on tabs & callout
    searchState.bk = { status: 'loading', data: null, error: '', retryAfterSec: 0 };
    searchState.kt = { status: 'loading', data: null, error: '', retryAfterSec: 0 };
    if (typeof onUpdate === 'function') onUpdate(getState());

    fetchSingleVault('bk', q, mySeq, onUpdate);
    fetchSingleVault('kt', q, mySeq, onUpdate);
  }

  function retry(vaultKey, onUpdate) {
    const q = searchState.query;
    if (!q || q.length < 2 || isFileProtocol()) return;
    const cb = typeof onUpdate === 'function' ? onUpdate : lastOnUpdate;
    const mySeq = searchSeq;
    if (vaultKey === 'bk' || vaultKey === 'kt') {
      fetchSingleVault(vaultKey, q, mySeq, cb);
      if (typeof cb === 'function') cb(getState());
    } else {
      search(q, cb);
    }
  }

  function clear() {
    searchSeq++;
    bkAbortCtrl = abortCtrl(bkAbortCtrl);
    ktAbortCtrl = abortCtrl(ktAbortCtrl);
    searchState.query = '';
    searchState.bk = { status: 'idle', data: null, error: '', retryAfterSec: 0 };
    searchState.kt = { status: 'idle', data: null, error: '', retryAfterSec: 0 };
  }

  // =========================================================================
  // 5. Result Card, Preview Callout & Dedicated Tab HTML Renderers
  // =========================================================================
  function buildMatchInLabel(matchIn) {
    if (matchIn === 'both') return '⭐ Khớp tiêu đề & nội dung';
    if (matchIn === 'title') return '⭐ Khớp tiêu đề';
    return '📖 Khớp trong nội dung';
  }

  function buildAuthPillHtml() {
    if (!sessionState.authenticated) {
      return '<span class="tvvault-auth-pill is-locked" data-tvvault-auth-badge>🔒 Cần mật khẩu khi mở xem</span>';
    }
    if (sessionState.role === 'master' || sessionState.unlimited) {
      return '<span class="tvvault-auth-pill is-master" data-tvvault-auth-badge>👑 Quyền Cao Cấp — Đã mở khóa</span>';
    }
    const remMs = sessionState.expiresAt ? Math.max(0, sessionState.expiresAt - getServerAlignedNow()) : 0;
    const urgentCls = sessionState.expiresAt && remMs <= URGENT_THRESHOLD_MS ? ' is-urgent' : '';
    const viewLbl = sessionState.viewMin ? ('Phiên ' + sessionState.viewMin + 'p') : 'Phiên xem';
    const timeTxt = sessionState.expiresAt ? (' — còn ' + formatCountdown(remMs)) : '';
    return '<span class="tvvault-auth-pill is-l2' + urgentCls + '" data-tvvault-auth-badge>⏳ ' + escapeHtml(viewLbl) + escapeHtml(timeTxt) + '</span>';
  }

  function updateLiveAuthBadges() {
    if (typeof document === 'undefined') return;
    const html = buildAuthPillHtml();
    document.querySelectorAll('[data-tvvault-auth-slot]').forEach(function (slot) {
      slot.innerHTML = html;
    });
  }

  function renderVaultCardHtml(item, query, compact) {
    const meta = VAULT_META[item.vault] || VAULT_META.bk;
    const numStr = String(item.secIdx).padStart(2, '0');
    const isUnlocked = Boolean(sessionState.authenticated || !item.locked);
    const qTerms = query ? [query] : [];
    const preferAcc = !!(query && normTone(query) !== foldVN(query));
    const titleHtml = highlightTextSafe(item.title, qTerms, preferAcc);

    const mediaPills = [];
    if (item.chartCount > 0) {
      mediaPills.push('<span class="tvvault-badge tvvault-badge-chart">📊 ' + item.chartCount + ' đồ hình</span>');
    }
    if (item.imageCount > 0) {
      mediaPills.push('<span class="tvvault-badge tvvault-badge-img">🖼️ ' + item.imageCount + ' ảnh</span>');
    }

    const matchBadgeCls = item.matchIn === 'body' ? 'tvvault-badge-body' : 'tvvault-badge-title';
    const btnCls = isUnlocked ? 'tvvault-open-btn is-unlocked' : 'tvvault-open-btn is-locked';
    const btnLabel = isUnlocked
      ? '🔓 Xem tài liệu'
      : '🔒 Nhập Pass để xem';

    return (
      '<article class="tvvault-card' + (compact ? ' is-compact' : '') + ' is-' + item.vault + '">' +
        '<div class="tvvault-card-main">' +
          '<div class="tvvault-card-head">' +
            '<span class="tvvault-badge tvvault-badge-vault is-' + item.vault + '">' + meta.icon + ' ' + escapeHtml(meta.label) + '</span>' +
            '<span class="tvvault-badge tvvault-badge-sec">Phần ' + numStr + ': ' + escapeHtml(item.secTitle) + ' · Bài ' + item.artIdx + '</span>' +
            '<span class="tvvault-badge ' + matchBadgeCls + '">' + escapeHtml(buildMatchInLabel(item.matchIn)) + '</span>' +
            mediaPills.join('') +
          '</div>' +
          '<h4 class="tvvault-card-title">' + titleHtml + '</h4>' +
        '</div>' +
        '<div class="tvvault-card-action">' +
          '<button type="button" class="' + btnCls + '"' +
            ' data-tvvault-open="1"' +
            ' data-vault="' + item.vault + '"' +
            ' data-sec="' + item.secIdx + '"' +
            ' data-art="' + item.artIdx + '"' +
            ' data-title="' + escapeHtml(item.title) + '">' +
            btnLabel +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderPreviewCalloutHtml(query) {
    const q = String(query || '').trim();
    if (q.length < 2) return '';

    const bkSlot = searchState.bk;
    const ktSlot = searchState.kt;
    if (bkSlot.status === 'offline' && ktSlot.status === 'offline') return '';

    const bkItems = (bkSlot.data && Array.isArray(bkSlot.data.results)) ? bkSlot.data.results : [];
    const ktItems = (ktSlot.data && Array.isArray(ktSlot.data.results)) ? ktSlot.data.results : [];
    const bkTotal = getVaultCount('bk');
    const ktTotal = getVaultCount('kt');
    const isLoading = bkSlot.status === 'loading' || ktSlot.status === 'loading';
    const hasErr = bkSlot.status === 'error' || ktSlot.status === 'error';

    if (!isLoading && bkTotal === 0 && ktTotal === 0 && !hasErr) {
      return '';
    }

    // Pick up to 6 preview items balanced across BK and KT (up to 3 each, backfill from the other)
    const previewItems = [];
    const maxTotal = 6;
    const bkTake = ktItems.length >= 3 ? Math.min(3, bkItems.length) : Math.min(maxTotal - Math.min(3, ktItems.length), bkItems.length);
    const ktTake = Math.min(maxTotal - bkTake, ktItems.length);
    const maxPairs = Math.max(bkTake, ktTake);
    for (let i = 0; i < maxPairs; i++) {
      if (i < bkTake) previewItems.push(bkItems[i]);
      if (i < ktTake) previewItems.push(ktItems[i]);
    }

    let bodyHtml = '';
    if (previewItems.length > 0) {
      bodyHtml += '<div class="tvvault-callout-list">' +
        previewItems.map(function (it) { return renderVaultCardHtml(it, q, true); }).join('') +
      '</div>';
    } else if (isLoading) {
      bodyHtml += '<div class="tvvault-loading-inline">⏳ Đang tra cứu thêm trong Bí Kíp Tử Vi &amp; Kiến Thức Mật Truyền...</div>';
    }

    if (hasErr) {
      const errParts = [];
      if (bkSlot.status === 'error') {
        errParts.push('Bí Kíp Tử Vi: ' + escapeHtml(bkSlot.error) + ' <button type="button" class="tvvault-retry-link" data-tvvault-retry="bk">Thử lại</button>');
      }
      if (ktSlot.status === 'error') {
        errParts.push('Kiến Thức Mật Truyền: ' + escapeHtml(ktSlot.error) + ' <button type="button" class="tvvault-retry-link" data-tvvault-retry="kt">Thử lại</button>');
      }
      bodyHtml += '<div class="tvvault-inline-note is-err">⚠️ ' + errParts.join(' · ') + '</div>';
    }

    const switchBtns = [];
    if (bkTotal > 0) {
      switchBtns.push('<button type="button" class="tvvault-switch-btn is-bk" data-tvvault-tab="bk">🎬 Xem tất cả Bí Kíp Tử Vi (' + bkTotal + ') →</button>');
    }
    if (ktTotal > 0) {
      switchBtns.push('<button type="button" class="tvvault-switch-btn is-kt" data-tvvault-tab="kt">🔐 Xem tất cả Mật Truyền (' + ktTotal + ') →</button>');
    }
    if (sessionState.authenticated) {
      switchBtns.push('<button type="button" class="tvvault-logout-mini" data-tvvault-logout="1">🔒 Đăng xuất</button>');
    }

    const totalSum = bkTotal + ktTotal;
    const countSummary = isLoading
      ? 'Đang quét kho chuyên sâu…'
      : (totalSum > 0 ? ('Tìm thấy ' + totalSum + ' tài liệu khớp') : 'Kho tài liệu nâng cao');

    return (
      '<section class="tvvault-callout" aria-label="Tài liệu nâng cao tìm thấy trong Bí Kíp Tử Vi và Kiến Thức Mật Truyền">' +
        '<div class="tvvault-callout-head">' +
          '<div class="tvvault-callout-title-wrap">' +
            '<span class="tvvault-callout-title">📚 Tài liệu nâng cao tìm thấy (Bí Kíp Tử Vi &amp; Kiến Thức Mật Truyền)</span>' +
            '<span class="tvvault-callout-count">' + escapeHtml(countSummary) + '</span>' +
          '</div>' +
          '<div class="tvvault-callout-auth" data-tvvault-auth-slot>' + buildAuthPillHtml() + '</div>' +
        '</div>' +
        bodyHtml +
        (switchBtns.length ? '<div class="tvvault-callout-foot">' + switchBtns.join('') + '</div>' : '') +
      '</section>'
    );
  }

  function renderVaultTabHtml(vaultKey, query) {
    const meta = VAULT_META[vaultKey] || VAULT_META.bk;
    const slot = searchState[vaultKey] || { status: 'idle', data: null, error: '' };
    const q = String(query || '').trim();

    const authBarHtml =
      '<div class="tvvault-tab-bar">' +
        '<div class="tvvault-tab-bar-left">' +
          '<span class="tvvault-tab-bar-title">' + meta.icon + ' ' + escapeHtml(meta.label) + '</span>' +
          '<span class="tvvault-tab-bar-sub">' + escapeHtml(meta.desc) + '</span>' +
        '</div>' +
        '<div class="tvvault-tab-bar-right">' +
          '<span data-tvvault-auth-slot>' + buildAuthPillHtml() + '</span>' +
          (sessionState.authenticated
            ? '<button type="button" class="tvvault-logout-mini" data-tvvault-logout="1">🔒 Đăng xuất</button>'
            : '') +
        '</div>' +
      '</div>';

    if (q.length < 2) {
      return authBarHtml +
        '<div class="tvdict-empty-box">Vui lòng nhập ít nhất <b>2 ký tự</b> để tra cứu trong ' + escapeHtml(meta.label) + '.</div>';
    }

    if (slot.status === 'offline') {
      return authBarHtml +
        '<div class="tvdict-empty-box">Tra cứu ' + escapeHtml(meta.label) + ' yêu cầu truy cập qua máy chủ web (http/https).</div>';
    }

    if (slot.status === 'loading') {
      return authBarHtml +
        '<div class="tvvault-loading-box">⏳ Đang tra cứu từ khóa <b>"' + escapeHtml(q) + '"</b> trong ' + escapeHtml(meta.label) + '...</div>';
    }

    if (slot.status === 'error') {
      return authBarHtml +
        '<div class="tvvault-err-box">' +
          '⚠️ ' + escapeHtml(slot.error || 'Không tải được kết quả.') +
          ' <button type="button" class="tvvault-retry-btn" data-tvvault-retry="' + vaultKey + '">Thử lại</button>' +
        '</div>';
    }

    const items = (slot.data && Array.isArray(slot.data.results)) ? slot.data.results : [];
    const totalMatches = getVaultCount(vaultKey);

    if (items.length === 0) {
      return authBarHtml +
        '<div class="tvdict-empty-box">Không tìm thấy tài liệu nào trong <b>' + escapeHtml(meta.label) + '</b> khớp với <b>"' + escapeHtml(q) + '"</b>.</div>';
    }

    const capNote = totalMatches > items.length
      ? ' (hiển thị top ' + items.length + ' / ' + totalMatches + ' bài khớp nhất)'
      : '';
    const lockHint = sessionState.authenticated
      ? 'Bấm vào từng bài để đọc toàn văn ngay tại đây.'
      : 'Bấm vào từng bài và nhập mật khẩu để mở đọc toàn văn.';

    return (
      authBarHtml +
      '<div class="tvdict-summary-line">' +
        meta.icon + ' Tìm thấy <b>' + totalMatches + '</b> tài liệu trong ' + escapeHtml(meta.label) + escapeHtml(capNote) + ' · ' + escapeHtml(lockHint) +
      '</div>' +
      '<div class="tvvault-list">' +
        items.map(function (it) { return renderVaultCardHtml(it, q, false); }).join('') +
      '</div>'
    );
  }

  // =========================================================================
  // 6. Password Gate Modal (On-Demand Unlock)
  // =========================================================================
  function isPasswordModalOpen() {
    const m = document.getElementById('tvvault-pass-modal');
    return Boolean(m && !m.hidden);
  }

  function setPasswordError(msg) {
    const el = document.getElementById('tvvault-pass-error');
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.textContent = msg;
    el.hidden = false;
  }

  function ensurePasswordModal() {
    let modal = document.getElementById('tvvault-pass-modal');
    if (modal) return modal;
    injectStyles();
    modal = document.createElement('div');
    modal.id = 'tvvault-pass-modal';
    modal.className = 'tvvault-modal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-labelledby', 'tvvault-pass-title');
    modal.innerHTML =
      '<div class="tvvault-pass-dialog">' +
        '<div class="tvvault-pass-head">' +
          '<span class="tvvault-pass-badge">🔐 Tài liệu chuyên sâu có khóa bảo vệ</span>' +
          '<button type="button" class="tvvault-modal-close" id="tvvault-pass-close" aria-label="Đóng hộp thoại mật khẩu">✕ Đóng</button>' +
        '</div>' +
        '<h3 class="tvvault-pass-title" id="tvvault-pass-title">Nhập mật khẩu để mở xem tài liệu</h3>' +
        '<div class="tvvault-pass-target" id="tvvault-pass-target" hidden></div>' +
        '<p class="tvvault-pass-notice">Dùng chung mật khẩu với <b>Bí Kíp Tử Vi</b>, <b>Kiến Thức Mật Truyền</b> và <b>Độ Số Của Lá Số</b>. Mở khóa một lần sẽ xem được toàn bộ tài liệu trong phiên.</p>' +
        '<form id="tvvault-pass-form" novalidate>' +
          '<div class="tvvault-pass-group">' +
            '<div class="tvvault-pass-wrap">' +
              '<input type="password" id="tvvault-pass-input" class="tvvault-pass-input" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Nhập mật khẩu mở khóa..." aria-label="Mật khẩu mở khóa">' +
              '<button type="button" id="tvvault-pass-eye" class="tvvault-eye-btn" aria-label="Hiện hoặc ẩn mật khẩu" aria-pressed="false">👁</button>' +
            '</div>' +
            '<button type="submit" id="tvvault-pass-submit" class="tvvault-pass-submit">Mở khóa &amp; Xem</button>' +
          '</div>' +
          '<p id="tvvault-pass-error" class="tvvault-pass-error" hidden></p>' +
        '</form>' +
      '</div>';

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('#tvvault-pass-close');
    const form = modal.querySelector('#tvvault-pass-form');
    const inp = modal.querySelector('#tvvault-pass-input');
    const eyeBtn = modal.querySelector('#tvvault-pass-eye');
    const submitBtn = modal.querySelector('#tvvault-pass-submit');

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target === closeBtn) {
        closePasswordModal();
      }
    });

    eyeBtn.addEventListener('click', function () {
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      eyeBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
      eyeBtn.textContent = show ? '🙈' : '👁';
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (isSubmittingVerify) return;
      const password = inp.value; // Exact string, NO .trim()
      if (!password) {
        setPasswordError('Vui lòng nhập mật khẩu để mở khóa.');
        inp.focus();
        return;
      }
      if (isFileProtocol()) {
        setPasswordError('Không thể xác thực mật khẩu khi mở trực tiếp qua file://.');
        return;
      }

      isSubmittingVerify = true;
      const opSeq = ++authOpSeq;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang xác thực...';
      setPasswordError('');

      try {
        const resp = await fetch('/api/auth/verify', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            password: password,
            cdToken: readCdToken()
          })
        });
        if (opSeq !== authOpSeq) return;

        let data = {};
        try { data = await resp.json(); } catch (err) {}

        // Persist cdToken immediately on both 200 OK and 403 L2_COOLDOWN responses
        if (data && typeof data.cdToken === 'string' && data.cdToken) {
          saveCdToken(data.cdToken);
        }

        if (!resp.ok || !data.ok) {
          if (resp.status === 503 && !data.code) {
            data.code = 'SERVER_MISCONFIGURED';
          }
          setPasswordError(mapAuthErrorMessage(data));
          inp.focus();
          return;
        }

        applyServerSession({
          authenticated: true,
          role: data.role,
          unlimited: Boolean(data.unlimited || data.role === 'master'),
          tierId: data.tierId || null,
          viewMin: data.viewMin || null,
          cooldownDays: data.cooldownDays || null,
          expiresAt: typeof data.expiresAt === 'number' ? data.expiresAt : null,
          nextAvailableAt: typeof data.nextAvailableAt === 'number' ? data.nextAvailableAt : null,
          serverNow: data.serverNow
        });

        inp.value = '';
        applyUnlockedState();
        broadcastAuthSync('login');

        const targetToOpen = pendingOpenItem;
        closePasswordModal();
        if (targetToOpen) {
          openReaderModal(targetToOpen);
        }
      } catch (err) {
        if (opSeq === authOpSeq) {
          setPasswordError('Không thể kết nối máy chủ xác thực. Vui lòng thử lại.');
        }
      } finally {
        isSubmittingVerify = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Mở khóa & Xem';
      }
    });

    return modal;
  }

  function openPasswordModal(item, initialErr) {
    const modal = ensurePasswordModal();
    const targetEl = modal.querySelector('#tvvault-pass-target');
    const inp = modal.querySelector('#tvvault-pass-input');
    const eyeBtn = modal.querySelector('#tvvault-pass-eye');

    if (item && targetEl) {
      const meta = VAULT_META[item.vault] || VAULT_META.bk;
      targetEl.hidden = false;
      targetEl.innerHTML = '<span>' + meta.icon + ' <b>' + escapeHtml(meta.label) + ':</b> ' + escapeHtml(item.title || ('Phần ' + item.secIdx + ' · Bài ' + item.artIdx)) + '</span>';
    } else if (targetEl) {
      targetEl.hidden = true;
      targetEl.innerHTML = '';
    }

    if (inp) {
      inp.type = 'password';
      inp.value = '';
    }
    if (eyeBtn) {
      eyeBtn.setAttribute('aria-pressed', 'false');
      eyeBtn.textContent = '👁';
    }
    setPasswordError(initialErr || '');

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(function () {
      if (inp) { try { inp.focus(); } catch (e) {} }
    }, 30);
  }

  function closePasswordModal() {
    const modal = document.getElementById('tvvault-pass-modal');
    pendingOpenItem = null;
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    const inp = modal.querySelector('#tvvault-pass-input');
    if (inp) inp.value = '';
    setPasswordError('');
  }

  // =========================================================================
  // 7. Scoped Anti-Copy & Media Shield (Strictly Modal + Lightbox Only!)
  // =========================================================================
  function isEditableTarget(el) {
    if (!el || typeof el !== 'object') return false;
    const node = el.nodeType === 3 ? el.parentElement : el;
    if (!node || !node.tagName) return false;
    const tag = String(node.tagName).toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') return true;
    if (node.isContentEditable) return true;
    return typeof node.closest === 'function' && Boolean(node.closest('input, textarea, select, [contenteditable="true"]'));
  }

  function wireScopedShieldEvents(containerEl) {
    if (!containerEl || containerEl._tvvaultShieldWired) return;
    containerEl._tvvaultShieldWired = true;
    ['selectstart', 'copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (evtName) {
      containerEl.addEventListener(
        evtName,
        function (e) {
          if (isMasterCopyAllowed() && evtName !== 'dragstart') return;
          if (evtName !== 'dragstart' && isEditableTarget(e.target)) return;
          e.preventDefault();
          return false;
        },
        true
      );
    });
  }

  function protectModalMedia(containerEl) {
    if (!containerEl || typeof containerEl.querySelectorAll !== 'function') return;
    const targets = containerEl.querySelectorAll('img, svg');
    targets.forEach(function (mediaEl) {
      if (!mediaEl || !mediaEl.parentNode) return;
      if (mediaEl.closest('.tvvault-media-protected')) return;

      mediaEl.setAttribute('draggable', 'false');
      const wrapper = document.createElement('span');
      wrapper.className = 'tvvault-media-protected';
      wrapper.setAttribute('draggable', 'false');

      const shield = document.createElement('span');
      shield.className = 'tvvault-media-shield';
      shield.setAttribute('aria-hidden', 'true');
      shield.setAttribute('draggable', 'false');

      ['contextmenu', 'dragstart', 'selectstart'].forEach(function (evName) {
        shield.addEventListener(evName, function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
        });
      });

      // Forward click through transparent overlay so Lightbox trigger still works
      shield.addEventListener('click', function (ev) {
        if (ev._tvvaultForwarded) return;
        ev.stopPropagation();
        const forwarded = new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          view: global,
          clientX: ev.clientX,
          clientY: ev.clientY
        });
        forwarded._tvvaultForwarded = true;
        mediaEl.dispatchEvent(forwarded);
      });

      mediaEl.parentNode.insertBefore(wrapper, mediaEl);
      wrapper.appendChild(mediaEl);
      wrapper.appendChild(shield);
    });
  }

  function syncReaderShieldMode() {
    const protectedOn = !isMasterCopyAllowed();
    ['tvvault-reader-modal', 'tvvault-lightbox'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.toggle('tvvault-protected-scope', protectedOn);
      }
    });
    const copyBtn = document.getElementById('tvvault-reader-copy-btn');
    if (copyBtn) {
      copyBtn.hidden = protectedOn;
    }
  }

  // =========================================================================
  // 8. In-Page Protected Reader Modal + Lightbox
  // =========================================================================
  function isReaderModalOpen() {
    const m = document.getElementById('tvvault-reader-modal');
    return Boolean(m && !m.hidden);
  }

  function isLightboxOpen() {
    const m = document.getElementById('tvvault-lightbox');
    return Boolean(m && !m.hidden);
  }

  function ensureReaderModal() {
    let modal = document.getElementById('tvvault-reader-modal');
    if (modal) return modal;
    injectStyles();

    modal = document.createElement('div');
    modal.id = 'tvvault-reader-modal';
    modal.className = 'tvvault-modal tvvault-protected-scope';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-label', 'Đọc tài liệu chuyên sâu');
    modal.innerHTML =
      '<div class="tvvault-reader-dialog">' +
        '<div class="tvvault-reader-head">' +
          '<div class="tvvault-reader-head-left" id="tvvault-reader-meta"></div>' +
          '<div class="tvvault-reader-head-right">' +
            '<span data-tvvault-auth-slot>' + buildAuthPillHtml() + '</span>' +
            '<button type="button" class="tvvault-reader-copy" id="tvvault-reader-copy-btn" hidden>📋 Sao chép bài</button>' +
            '<button type="button" class="tvvault-logout-mini" id="tvvault-reader-logout-btn">🔒 Đăng xuất</button>' +
            '<button type="button" class="tvvault-modal-close" id="tvvault-reader-close-btn">✕ Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div class="tvvault-reader-scroll" id="tvvault-reader-content"></div>' +
      '</div>';

    document.body.appendChild(modal);
    wireScopedShieldEvents(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeReaderModal(false);
        return;
      }
      const mediaFrame = e.target.closest('.tvvault-media-frame[data-media-idx]');
      if (mediaFrame) {
        const idx = parseInt(mediaFrame.dataset.mediaIdx, 10);
        if (!Number.isNaN(idx)) openLightbox(idx);
        return;
      }
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.id === 'tvvault-reader-close-btn') {
        closeReaderModal(false);
      } else if (btn.id === 'tvvault-reader-logout-btn') {
        logout();
      } else if (btn.id === 'tvvault-reader-copy-btn') {
        copyReaderArticleForMaster(btn);
      }
    });

    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const mediaFrame = e.target.closest('.tvvault-media-frame[data-media-idx]');
        if (mediaFrame) {
          e.preventDefault();
          const idx = parseInt(mediaFrame.dataset.mediaIdx, 10);
          if (!Number.isNaN(idx)) openLightbox(idx);
        }
      }
    });

    ensureGlobalModalKeyGuard();
    return modal;
  }

  function ensureLightboxModal() {
    let lb = document.getElementById('tvvault-lightbox');
    if (lb) return lb;
    injectStyles();

    lb = document.createElement('div');
    lb.id = 'tvvault-lightbox';
    lb.className = 'tvvault-lightbox tvvault-protected-scope';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('aria-label', 'Phóng to đồ hình và hình ảnh minh họa');
    lb.innerHTML =
      '<div class="tvvault-lb-dialog">' +
        '<div class="tvvault-lb-bar">' +
          '<span id="tvvault-lb-counter" class="tvvault-lb-counter">1 / 1</span>' +
          '<div class="tvvault-lb-actions">' +
            '<button type="button" id="tvvault-lb-prev" class="tvvault-lb-btn">← Trước</button>' +
            '<button type="button" id="tvvault-lb-next" class="tvvault-lb-btn">Tiếp →</button>' +
            '<button type="button" id="tvvault-lb-zoom" class="tvvault-lb-btn">🔎 Phóng đại (1.6x)</button>' +
            '<button type="button" id="tvvault-lb-close" class="tvvault-lb-btn">✕ Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div id="tvvault-lb-stage" class="tvvault-lb-stage"></div>' +
        '<div id="tvvault-lb-caption" class="tvvault-lb-caption"></div>' +
      '</div>';

    document.body.appendChild(lb);
    wireScopedShieldEvents(lb);

    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.id === 'tvvault-lb-close') {
        closeLightbox();
        return;
      }
      const btn = e.target.closest('button');
      if (!btn) return;
      if (btn.id === 'tvvault-lb-prev' && lightboxIdx > 0) {
        lightboxIdx--;
        lightboxZoom = 1;
        renderLightboxContent();
      } else if (btn.id === 'tvvault-lb-next' && lightboxIdx < currentMediaList.length - 1) {
        lightboxIdx++;
        lightboxZoom = 1;
        renderLightboxContent();
      } else if (btn.id === 'tvvault-lb-zoom') {
        lightboxZoom = lightboxZoom > 1 ? 1 : 1.6;
        renderLightboxContent();
      }
    });

    ensureGlobalModalKeyGuard();
    return lb;
  }

  let modalKeyGuardWired = false;
  function ensureGlobalModalKeyGuard() {
    if (modalKeyGuardWired || typeof document === 'undefined') return;
    modalKeyGuardWired = true;
    document.addEventListener('keydown', function (e) {
      const lbOpen = isLightboxOpen();
      const readerOpen = isReaderModalOpen();
      const passOpen = isPasswordModalOpen();

      if (e.key === 'Escape') {
        if (lbOpen) { closeLightbox(); return; }
        if (passOpen) { closePasswordModal(); return; }
        if (readerOpen) { closeReaderModal(false); return; }
      }

      if (lbOpen) {
        if (e.key === 'ArrowLeft' && lightboxIdx > 0) {
          lightboxIdx--;
          lightboxZoom = 1;
          renderLightboxContent();
          return;
        }
        if (e.key === 'ArrowRight' && lightboxIdx < currentMediaList.length - 1) {
          lightboxIdx++;
          lightboxZoom = 1;
          renderLightboxContent();
          return;
        }
      }

      // Scoped keyboard anti-copy/anti-print guard ONLY while Protected Reader or Lightbox is open & role !== master
      if ((readerOpen || lbOpen) && !isMasterCopyAllowed()) {
        const key = String(e.key || '').toUpperCase();
        const mod = Boolean(e.ctrlKey || e.metaKey);
        if (mod && (key === 'P' || key === 'S')) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
        if (mod && !e.shiftKey && !e.altKey && (key === 'C' || key === 'X' || key === 'A')) {
          if (!isEditableTarget(e.target)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
          }
        }
      }
    }, true);
  }

  function openLightbox(idx) {
    if (!sessionState.authenticated || !currentMediaList.length) return;
    const lb = ensureLightboxModal();
    syncReaderShieldMode();
    lightboxIdx = Math.max(0, Math.min(idx, currentMediaList.length - 1));
    lightboxZoom = 1;
    renderLightboxContent();
    lb.hidden = false;
    lb.setAttribute('aria-hidden', 'false');
  }

  const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  function isCrossOriginMediaMode() {
    return Boolean(
      global.VQV_API &&
        typeof global.VQV_API.isCrossOrigin === 'function' &&
        global.VQV_API.isCrossOrigin()
    );
  }

  function buildProtectedImgAttrs(rawUrl, altText, extraAttrs) {
    const safeAlt = escapeHtml(altText || '');
    const tail = extraAttrs ? ' ' + extraAttrs : '';
    if (isCrossOriginMediaMode() && rawUrl && String(rawUrl).indexOf('/api/') === 0) {
      return (
        'src="' +
        TRANSPARENT_PIXEL +
        '" data-vqv-asset-src="' +
        escapeHtml(rawUrl) +
        '" alt="' +
        safeAlt +
        '"' +
        tail
      );
    }
    return 'src="' + escapeHtml(rawUrl) + '" alt="' + safeAlt + '"' + tail;
  }

  function hydrateCrossOriginImages(containerEl) {
    if (!containerEl || !isCrossOriginMediaMode()) return;
    if (!global.VQV_API || typeof global.VQV_API.resolveMediaUrl !== 'function') return;
    const imgs = containerEl.querySelectorAll('img[data-vqv-asset-src]');
    imgs.forEach(function (imgEl) {
      const rawUrl = imgEl.getAttribute('data-vqv-asset-src');
      if (!rawUrl) return;
      global.VQV_API.resolveMediaUrl(rawUrl)
        .then(function (resolvedUrl) {
          if (!resolvedUrl || !imgEl.isConnected) return;
          if (imgEl.getAttribute('data-vqv-asset-src') === rawUrl) {
            imgEl.src = resolvedUrl;
          }
        })
        .catch(function () {
          if (!imgEl.isConnected) return;
          imgEl.removeAttribute('data-vqv-asset-src');
          imgEl.removeAttribute('src');
        });
    });
  }

  function renderLightboxContent() {
    const lb = document.getElementById('tvvault-lightbox');
    const stage = document.getElementById('tvvault-lb-stage');
    const capEl = document.getElementById('tvvault-lb-caption');
    const counterEl = document.getElementById('tvvault-lb-counter');
    const prevBtn = document.getElementById('tvvault-lb-prev');
    const nextBtn = document.getElementById('tvvault-lb-next');
    const zoomBtn = document.getElementById('tvvault-lb-zoom');
    if (!lb || !stage || lightboxIdx < 0 || lightboxIdx >= currentMediaList.length) return;

    const item = currentMediaList[lightboxIdx];
    stage.className = 'tvvault-lb-stage' + (item.kind === 'chart' ? ' is-chart' : ' is-image') + (lightboxZoom > 1 ? ' is-zoomed' : '');
    stage.innerHTML =
      '<div class="tvvault-lb-img-wrap" style="transform:scale(' + lightboxZoom + ');">' +
        '<img ' + buildProtectedImgAttrs(item.url, item.caption, 'draggable="false"') + '>' +
      '</div>';

    if (capEl) capEl.textContent = item.caption || '';
    if (counterEl) counterEl.textContent = (lightboxIdx + 1) + ' / ' + currentMediaList.length;
    if (prevBtn) prevBtn.disabled = lightboxIdx <= 0;
    if (nextBtn) nextBtn.disabled = lightboxIdx >= currentMediaList.length - 1;
    if (zoomBtn) zoomBtn.textContent = lightboxZoom > 1 ? '🔍 Thu vừa (1x)' : '🔎 Phóng đại (1.6x)';

    protectModalMedia(stage);
    hydrateCrossOriginImages(stage);
  }

  function closeLightbox() {
    const lb = document.getElementById('tvvault-lightbox');
    const stage = document.getElementById('tvvault-lb-stage');
    if (lb) {
      lb.hidden = true;
      lb.setAttribute('aria-hidden', 'true');
    }
    if (stage) stage.innerHTML = '';
    lightboxIdx = -1;
    lightboxZoom = 1;
  }

  function closeReaderModal(isForceWipe) {
    articleAbortCtrl = abortCtrl(articleAbortCtrl);
    const modal = document.getElementById('tvvault-reader-modal');
    const metaEl = document.getElementById('tvvault-reader-meta');
    const contentEl = document.getElementById('tvvault-reader-content');
    if (modal) {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    }
    if (metaEl) metaEl.innerHTML = '';
    if (contentEl) contentEl.innerHTML = '';
    activeReaderItem = null;
    activeReaderArticle = null;
    currentMediaList = [];
    if (!isForceWipe && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      try { lastTriggerEl.focus(); } catch (e) {}
    }
  }

  function copyReaderArticleForMaster(btnEl) {
    if (!isMasterCopyAllowed() || !activeReaderArticle) return;
    const contentEl = document.getElementById('tvvault-reader-content');
    if (!contentEl) return;
    const titleEl = contentEl.querySelector('.tvvault-article-title');
    const paras = Array.from(contentEl.querySelectorAll('.tvvault-article-body .tvvault-para'))
      .map(function (p) { return (p.innerText || p.textContent || '').trim(); })
      .filter(Boolean);
    const fullText = [titleEl ? (titleEl.innerText || titleEl.textContent || '').trim() : '']
      .concat(paras)
      .filter(Boolean)
      .join('\n\n');
    if (!fullText) return;

    const markDone = function () {
      if (!btnEl) return;
      const orig = btnEl.dataset.origLabel || '📋 Sao chép bài';
      btnEl.dataset.origLabel = orig;
      btnEl.textContent = '✓ Đã sao chép!';
      setTimeout(function () { if (btnEl) btnEl.textContent = orig; }, 2000);
    };

    const fallbackCopy = function () {
      try {
        const ta = document.createElement('textarea');
        ta.value = fullText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        markDone();
      } catch (e) {}
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(fullText).then(markDone).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function resolveBkAssetUrl(im) {
    if (im && im.url) return im.url;
    if (im && im.name) return '/api/bk/asset?kind=image&name=' + encodeURIComponent(im.name);
    return '';
  }

  function resolveKtAssetUrl(item, kind) {
    if (item && item.url) return item.url;
    if (item && item.name) return '/api/kt/asset?kind=' + encodeURIComponent(kind) + '&name=' + encodeURIComponent(item.name);
    return '';
  }

  function renderBkArticleBody(art, qTerms, preferAccented) {
    const rawImages = Array.isArray(art.images) ? art.images : [];
    const rawParas = Array.isArray(art.paragraphs) && art.paragraphs.length
      ? art.paragraphs
      : (art.body ? String(art.body).split(/\n{2,}|\n/).map(function (x) { return x.trim(); }).filter(Boolean) : []);

    const paras = [];
    const rawParaSeconds = [];
    for (let i = 0; i < rawParas.length; i++) {
      const rp = String(rawParas[i] || '');
      const tsMatch = rp.match(TIMESTAMP_PREFIX_RE);
      const cp = stripTimestampsText(rp);
      if (!cp) continue;
      paras.push(cp);
      if (tsMatch) {
        const hrs = tsMatch[1];
        const mins = tsMatch[2];
        const secs = tsMatch[3];
        rawParaSeconds.push((hrs ? Number(hrs) * 3600 : 0) + Number(mins) * 60 + Number(secs));
      } else {
        rawParaSeconds.push(null);
      }
    }

    const fallbackAfterByOrig = Object.create(null);
    const hasMissingAfter = rawImages.some(function (im) {
      return !(im && typeof im.afterPara === 'number' && Number.isFinite(im.afterPara));
    });
    if (hasMissingAfter && rawParaSeconds.some(function (v) { return v !== null; })) {
      const chronological = rawImages
        .map(function (im, idx) { return { origIdx: idx, ts: Number(im && im.ts) || 0 }; })
        .sort(function (a, b) { return a.ts - b.ts || a.origIdx - b.origIdx; });
      let fCur = 0;
      for (let pi = 0; pi < rawParaSeconds.length; pi++) {
        const pSec = rawParaSeconds[pi];
        if (pSec === null) continue;
        while (fCur < chronological.length && chronological[fCur].ts <= pSec + 4) {
          fallbackAfterByOrig[chronological[fCur].origIdx] = pi;
          fCur++;
        }
      }
    }

    const sortedEntries = rawImages
      .map(function (im, idx) {
        let rawAfter = null;
        if (im && typeof im.afterPara === 'number' && Number.isFinite(im.afterPara) && im.afterPara >= 0) {
          rawAfter = Math.floor(im.afterPara);
        } else if (fallbackAfterByOrig[idx] !== undefined) {
          rawAfter = fallbackAfterByOrig[idx];
        }
        const inlineAfter = (rawAfter !== null && paras.length > 0 && rawAfter < paras.length) ? rawAfter : null;
        return {
          im: im,
          origIdx: idx,
          ts: Number(im && im.ts) || 0,
          inlineAfter: inlineAfter,
          sortBucket: inlineAfter !== null ? inlineAfter : Number.MAX_SAFE_INTEGER
        };
      })
      .sort(function (a, b) {
        return a.sortBucket - b.sortBucket || a.ts - b.ts || a.origIdx - b.origIdx;
      });

    const cleanTitle = stripTimestampsText(art.title);
    currentMediaList = sortedEntries.map(function (entry, idx) {
      return {
        kind: 'image',
        url: resolveBkAssetUrl(entry.im),
        caption: stripTimestampsText(entry.im && entry.im.caption) || ('Slide minh họa ' + (idx + 1) + ' — ' + cleanTitle)
      };
    });

    const chunks = [];
    let imgCursor = 0;
    for (let pi = 0; pi < paras.length; pi++) {
      const p = paras[pi];
      const isSub = p.length <= 80 && p === p.toUpperCase() && /[A-ZÀ-Ỹ]/.test(p);
      const cls = isSub ? 'tvvault-para tvvault-para-subhead' : 'tvvault-para';
      const inner = qTerms && qTerms.length ? highlightTextSafe(p, qTerms, preferAccented) : escapeHtml(p);
      chunks.push('<p class="' + cls + '">' + inner + '</p>');

      while (imgCursor < sortedEntries.length && sortedEntries[imgCursor].inlineAfter === pi) {
        const mItem = currentMediaList[imgCursor];
        chunks.push(
          '<figure class="tvvault-media-figure tvvault-inline-media">' +
            '<div class="tvvault-media-frame is-image" role="button" tabindex="0" data-media-idx="' + imgCursor + '" aria-label="Phóng to ' + escapeHtml(mItem.caption) + '">' +
              '<img ' + buildProtectedImgAttrs(mItem.url, mItem.caption, 'loading="' + (imgCursor < 2 ? 'eager' : 'lazy') + '" draggable="false"') + '>' +
              '<span class="tvvault-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="tvvault-media-cap">' + escapeHtml(mItem.caption) + '</figcaption>' +
          '</figure>'
        );
        imgCursor++;
      }
    }

    if (imgCursor < sortedEntries.length) {
      let trailing = '';
      while (imgCursor < sortedEntries.length) {
        const mItem = currentMediaList[imgCursor];
        trailing +=
          '<figure class="tvvault-media-figure">' +
            '<div class="tvvault-media-frame is-image" role="button" tabindex="0" data-media-idx="' + imgCursor + '" aria-label="Phóng to ' + escapeHtml(mItem.caption) + '">' +
              '<img ' + buildProtectedImgAttrs(mItem.url, mItem.caption, 'loading="' + (imgCursor < 2 ? 'eager' : 'lazy') + '" draggable="false"') + '>' +
              '<span class="tvvault-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="tvvault-media-cap">' + escapeHtml(mItem.caption) + '</figcaption>' +
          '</figure>';
        imgCursor++;
      }
      chunks.push(
        '<section class="tvvault-media-section">' +
          '<h4 class="tvvault-media-heading">🖼️ Hình ảnh / Slide minh họa tiếp theo</h4>' +
          '<div class="tvvault-media-grid">' + trailing + '</div>' +
        '</section>'
      );
    }

    return (
      '<h2 class="tvvault-article-title">' + escapeHtml(cleanTitle) + '</h2>' +
      '<div class="tvvault-article-body">' +
        (chunks.join('') || '<p class="tvvault-para"><i>Bài giảng này không có nội dung văn bản.</i></p>') +
      '</div>'
    );
  }

  function renderKtArticleBody(art, qTerms, preferAccented) {
    const charts = Array.isArray(art.charts) ? art.charts : [];
    const images = Array.isArray(art.images) ? art.images : [];
    const paras = Array.isArray(art.paragraphs) && art.paragraphs.length
      ? art.paragraphs
      : (art.body ? String(art.body).split(/\n{2,}|\n/).map(function (x) { return x.trim(); }).filter(Boolean) : []);

    currentMediaList = [];
    charts.forEach(function (c, idx) {
      currentMediaList.push({
        kind: 'chart',
        url: resolveKtAssetUrl(c, 'chart'),
        caption: (c && c.caption) || ('Đồ hình / Lá số ' + (idx + 1) + ' — ' + art.title)
      });
    });
    images.forEach(function (im, idx) {
      currentMediaList.push({
        kind: 'image',
        url: resolveKtAssetUrl(im, 'image'),
        caption: (im && im.caption) || ('Hình minh họa ' + (idx + 1) + ' — ' + art.title)
      });
    });

    let mediaHtml = '';
    if (charts.length > 0) {
      const chartCards = charts.map(function (c, idx) {
        const mItem = currentMediaList[idx];
        return (
          '<figure class="tvvault-media-figure">' +
            '<div class="tvvault-media-frame is-chart" role="button" tabindex="0" data-media-idx="' + idx + '" aria-label="Phóng to ' + escapeHtml(mItem.caption) + '">' +
              '<img ' + buildProtectedImgAttrs(mItem.url, mItem.caption, 'loading="eager" draggable="false"') + '>' +
              '<span class="tvvault-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="tvvault-media-cap">' + escapeHtml(mItem.caption) + '</figcaption>' +
          '</figure>'
        );
      }).join('');
      mediaHtml +=
        '<section class="tvvault-media-section">' +
          '<h4 class="tvvault-media-heading">📊 Đồ hình &amp; Lá số minh họa (' + charts.length + ')</h4>' +
          '<div class="tvvault-media-grid">' + chartCards + '</div>' +
        '</section>';
    }

    if (images.length > 0) {
      const imgCards = images.map(function (im, idx) {
        const mediaIdx = charts.length + idx;
        const mItem = currentMediaList[mediaIdx];
        return (
          '<figure class="tvvault-media-figure">' +
            '<div class="tvvault-media-frame is-image" role="button" tabindex="0" data-media-idx="' + mediaIdx + '" aria-label="Phóng to ' + escapeHtml(mItem.caption) + '">' +
              '<img ' + buildProtectedImgAttrs(mItem.url, mItem.caption, 'loading="eager" draggable="false"') + '>' +
              '<span class="tvvault-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="tvvault-media-cap">' + escapeHtml(mItem.caption) + '</figcaption>' +
          '</figure>'
        );
      }).join('');
      mediaHtml +=
        '<section class="tvvault-media-section">' +
          '<h4 class="tvvault-media-heading">🖼️ Hình ảnh tư liệu (' + images.length + ')</h4>' +
          '<div class="tvvault-media-grid">' + imgCards + '</div>' +
        '</section>';
    }

    const parasHtml = paras.map(function (p) {
      const isSub = p.length <= 80 && p === p.toUpperCase() && /[A-ZÀ-Ỹ]/.test(p);
      const cls = isSub ? 'tvvault-para tvvault-para-subhead' : 'tvvault-para';
      const inner = qTerms && qTerms.length ? highlightTextSafe(p, qTerms, preferAccented) : escapeHtml(p);
      return '<p class="' + cls + '">' + inner + '</p>';
    }).join('');

    return (
      '<h2 class="tvvault-article-title">' + escapeHtml(art.title) + '</h2>' +
      mediaHtml +
      '<div class="tvvault-article-body">' +
        (parasHtml || '<p class="tvvault-para"><i>Bài viết này chủ yếu trình bày bằng đồ hình minh họa ở trên.</i></p>') +
      '</div>'
    );
  }

  async function openReaderModal(item) {
    const modal = ensureReaderModal();
    const metaEl = document.getElementById('tvvault-reader-meta');
    const contentEl = document.getElementById('tvvault-reader-content');
    const meta = VAULT_META[item.vault] || VAULT_META.bk;

    activeReaderItem = item;
    activeReaderArticle = null;
    currentMediaList = [];

    syncReaderShieldMode();
    updateLiveAuthBadges();

    if (metaEl) {
      const numStr = String(item.secIdx).padStart(2, '0');
      metaEl.innerHTML =
        '<span class="tvvault-badge tvvault-badge-vault is-' + item.vault + '">' + meta.icon + ' ' + escapeHtml(meta.label) + '</span>' +
        '<span class="tvvault-badge tvvault-badge-sec">Phần ' + numStr + ' · Bài ' + item.artIdx + '</span>';
    }
    if (contentEl) {
      contentEl.innerHTML = '<div class="tvvault-loading-box">⏳ Đang tải toàn văn tài liệu và hình ảnh minh họa...</div>';
      contentEl.scrollTop = 0;
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');

    articleAbortCtrl = abortCtrl(articleAbortCtrl);
    articleAbortCtrl = new AbortController();

    const apiPath = item.vault === 'kt'
      ? ('/api/kt/article?s=' + encodeURIComponent(item.secIdx) + '&a=' + encodeURIComponent(item.artIdx))
      : ('/api/bk/article?s=' + encodeURIComponent(item.secIdx) + '&a=' + encodeURIComponent(item.artIdx));

    try {
      const resp = await fetch(apiPath, {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        signal: articleAbortCtrl.signal
      });

      if (resp.status === 401) {
        let errJson = {};
        try { errJson = await resp.json(); } catch (e) {}
        forceLockedState(mapAuthErrorMessage(errJson), true);
        return;
      }

      let art = null;
      try { art = await resp.json(); } catch (e) { art = null; }

      if (!resp.ok || !art) {
        const msg = (resp.status === 429)
          ? '⚠️ Bạn mở tài liệu quá nhanh. Vui lòng đợi giây lát rồi thử lại.'
          : ('⚠️ Không tải được tài liệu: ' + escapeHtml((art && art.message) || ('HTTP ' + resp.status)));
        if (contentEl) contentEl.innerHTML = '<div class="tvvault-err-box">' + msg + '</div>';
        return;
      }

      // Guard in case session locked while request was in flight
      if (!sessionState.authenticated) {
        closeReaderModal(true);
        return;
      }

      activeReaderArticle = art;
      const numStr = String(art.secIdx || item.secIdx).padStart(2, '0');
      const secTitle = art.secTitle || item.secTitle || '';
      const durHtml = (item.vault === 'bk' && art.durationHuman)
        ? '<span class="tvvault-badge tvvault-badge-chart">' + (Number(art.secIdx) === 12 || /trang|pdf/i.test(art.durationHuman) ? '📄 ' + escapeHtml(String(art.durationHuman).replace(/\s*PDF$/i, '').trim()) : '⏱ ' + escapeHtml(art.durationHuman)) + '</span>'
        : '';

      if (metaEl) {
        metaEl.innerHTML =
          '<span class="tvvault-badge tvvault-badge-vault is-' + item.vault + '">' + meta.icon + ' ' + escapeHtml(meta.label) + '</span>' +
          '<span class="tvvault-badge tvvault-badge-sec">Phần ' + numStr + (secTitle ? ': ' + escapeHtml(secTitle) : '') + ' · Bài ' + (art.artIdx || item.artIdx) + '</span>' +
          durHtml;
      }

      const qStr = (item.query || searchState.query || '').trim();
      const qTerms = qStr.length >= 2 ? [qStr] : null;
      const preferAccented = !!(qStr && normTone(qStr) !== foldVN(qStr));

      const rendered = item.vault === 'kt'
        ? renderKtArticleBody(art, qTerms, preferAccented)
        : renderBkArticleBody(art, qTerms, preferAccented);

      if (contentEl) {
        contentEl.innerHTML = rendered;
        contentEl.scrollTop = 0;
        protectModalMedia(contentEl);
        hydrateCrossOriginImages(contentEl);
      }
      syncReaderShieldMode();
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (contentEl) {
        contentEl.innerHTML = '<div class="tvvault-err-box">⚠️ Không thể kết nối máy chủ để tải tài liệu. Vui lòng thử lại.</div>';
      }
    }
  }

  async function openItem(item, triggerEl) {
    wireGlobalAuthListeners();
    injectStyles();
    if (!item || (item.vault !== 'bk' && item.vault !== 'kt')) return;

    lastTriggerEl = triggerEl || document.activeElement || null;
    pendingOpenItem = {
      vault: item.vault,
      secIdx: Number(item.secIdx) || 0,
      artIdx: Number(item.artIdx) || 0,
      secTitle: String(item.secTitle || ''),
      title: String(item.title || ''),
      query: String(item.query || searchState.query || '')
    };

    if (isFileProtocol()) {
      openPasswordModal(pendingOpenItem, 'Mở tài liệu nâng cao yêu cầu chạy trên máy chủ web (http/https).');
      return;
    }

    if (!sessionState.checked) {
      await refreshSession();
    }

    if (sessionState.authenticated) {
      openReaderModal(pendingOpenItem);
    } else {
      openPasswordModal(pendingOpenItem, '');
    }
  }

  // =========================================================================
  // 9. Scoped CSS (Light & Dark WCAG AA >= 4.5:1 + Mobile/Tablet/Desktop)
  // =========================================================================
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('tv-dict-vault-styles')) return;
    const st = document.createElement('style');
    st.id = 'tv-dict-vault-styles';
    st.textContent = `
/* Filter tabs for BK & KT inside #tvdict-results */
.tvdict-ftab.tvdict-ftab-vault {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 700;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
}
.tvdict-ftab.tvdict-ftab-vault:hover {
  background: #FEF3C7;
  border-color: #C9922E;
  color: #064E3B;
}
.tvdict-ftab.tvdict-ftab-vault.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}

/* Preview Callout inside "Tất cả" tab */
.tvvault-callout {
  background: #F4FBF8;
  border: 2px solid #064E3B;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
  box-shadow: 0 3px 12px rgba(6, 78, 59, 0.08);
}
.tvvault-callout-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px dashed #94A3B8;
}
.tvvault-callout-title-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.tvvault-callout-title {
  font-size: 15.5px;
  font-weight: 800;
  color: #064E3B;
  line-height: 1.35;
}
.tvvault-callout-count {
  font-size: 12.5px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 999px;
  background: #DCFCE7;
  color: #065F46;
  border: 1px solid #10B981;
}
.tvvault-callout-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tvvault-callout-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #CBD5E1;
}
.tvvault-switch-btn {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  cursor: pointer;
}
.tvvault-switch-btn:hover {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}

/* Vault Auth Pills & Dedicated Tab Bar */
.tvvault-auth-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.35;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.tvvault-auth-pill.is-locked {
  background: #FEF3C7;
  color: #78350F;
  border: 1px solid #D97706;
}
.tvvault-auth-pill.is-master {
  background: #FEF3C7;
  color: #78350F;
  border: 1px solid #B45309;
}
.tvvault-auth-pill.is-l2 {
  background: #ECFDF5;
  color: #065F46;
  border: 1px solid #10B981;
}
.tvvault-auth-pill.is-l2.is-urgent {
  background: #FEE2E2;
  color: #991B1B;
  border-color: #DC2626;
}
.tvvault-logout-mini {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.tvvault-logout-mini:hover { background: #FEE2E2; color: #991B1B; border-color: #DC2626; }

.tvvault-tab-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 11px 14px;
  margin-bottom: 12px;
  border-radius: 9px;
  background: #F4FBF8;
  border: 1.5px solid #064E3B;
}
.tvvault-tab-bar-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tvvault-tab-bar-title {
  font-size: 15.5px;
  font-weight: 800;
  color: #064E3B;
}
.tvvault-tab-bar-sub {
  font-size: 13px;
  font-weight: 600;
  color: #475569;
}
.tvvault-tab-bar-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

/* Result Cards (Preview & Full Vault Tab) */
.tvvault-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tvvault-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 100%;
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #064E3B;
  border-radius: 8px;
  padding: 12px 14px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05);
}
.tvvault-card.is-kt { border-left-color: #7C3AED; }
.tvvault-card.is-compact { padding: 10px 12px; }
.tvvault-card-main {
  flex: 1 1 260px;
  min-width: 0;
  max-width: 100%;
}
.tvvault-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
  max-width: 100%;
}
.tvvault-card-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 800;
  color: #0F172A;
  line-height: 1.4;
  word-break: break-word;
}
.tvvault-card.is-compact .tvvault-card-title { font-size: 14.5px; }
.tvvault-badge {
  display: inline-block;
  max-width: 100%;
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 4px;
  line-height: 1.4;
  white-space: nowrap;
}
.tvvault-badge-vault.is-bk { background: #ECFDF5; color: #065F46; border: 1px solid #10B981; }
.tvvault-badge-vault.is-kt { background: #F3E8FF; color: #5B21B6; border: 1px solid #A855F7; }
.tvvault-badge-sec {
  background: #FEF3C7;
  color: #78350F;
  border: 1px solid #D97706;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}
.tvvault-badge-title { background: #E0F2FE; color: #075985; border: 1px solid #38BDF8; }
.tvvault-badge-body { background: #F1F5F9; color: #334155; border: 1px solid #94A3B8; }
.tvvault-badge-chart { background: #EFF6FF; color: #1E40AF; border: 1px solid #60A5FA; }
.tvvault-badge-img { background: #FAF5FF; color: #6B21A8; border: 1px solid #C084FC; }

.tvvault-card-action { flex-shrink: 0; }
.tvvault-open-btn {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  cursor: pointer;
  white-space: nowrap;
  border: 1.5px solid #D9C382;
  transition: background 0.15s;
}
.tvvault-open-btn.is-locked {
  background: #ECD38C !important;
  color: #043927 !important;
  border-color: #C9A449 !important;
}
.tvvault-open-btn.is-locked:hover { background: #E3C574 !important; border-color: #B48327 !important; }
.tvvault-open-btn.is-unlocked {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}
.tvvault-open-btn.is-unlocked:hover { background: #043927; }

.tvvault-loading-inline,
.tvvault-loading-box {
  padding: 12px 14px;
  border-radius: 8px;
  background: #FFFBEB;
  border: 1px solid #D97706;
  color: #78350F;
  font-size: 14px;
  font-weight: 700;
}
.tvvault-inline-note.is-err,
.tvvault-err-box {
  margin-top: 8px;
  padding: 11px 14px;
  border-radius: 8px;
  background: #FEF2F2;
  border: 1px solid #EF4444;
  color: #991B1B;
  font-size: 14px;
  font-weight: 700;
}
.tvvault-retry-link,
.tvvault-retry-btn {
  margin-left: 6px;
  padding: 3px 10px;
  border-radius: 5px;
  border: 1px solid #991B1B;
  background: #FFFFFF;
  color: #991B1B;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
}
.tvvault-retry-link:hover,
.tvvault-retry-btn:hover { background: #FEE2E2; }

/* Shared Modals (Password Modal & Reader Modal) */
.tvvault-modal {
  position: fixed;
  inset: 0;
  z-index: 100020;
  background: rgba(15, 23, 42, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
.tvvault-modal[hidden] { display: none !important; }
.tvvault-modal *, .tvvault-modal *::before, .tvvault-modal *::after { box-sizing: border-box; }

.tvvault-pass-dialog {
  width: 100%;
  max-width: 540px;
  background: #FFFFFF;
  border: 2px solid #C9922E;
  border-radius: 14px;
  padding: 22px 22px 24px;
  color: #0F172A;
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.4);
}
.tvvault-pass-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.tvvault-pass-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 11px;
  border-radius: 999px;
  background: #FEF3C7;
  color: #78350F;
  border: 1px solid #D97706;
  font-size: 12.5px;
  font-weight: 800;
}
.tvvault-modal-close {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #991B1B;
  background: #DC2626;
  color: #FFFFFF;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.tvvault-modal-close:hover { background: #B91C1C; color: #FFFFFF; border-color: #7F1D1D; }
.tvvault-pass-title {
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 800;
  color: #064E3B;
  line-height: 1.35;
}
.tvvault-pass-target {
  padding: 9px 12px;
  border-radius: 8px;
  background: #F4FBF8;
  border: 1px solid #10B981;
  color: #064E3B;
  font-size: 14px;
  line-height: 1.45;
  margin-bottom: 10px;
  word-break: break-word;
}
.tvvault-pass-notice {
  background: #FFFBEB;
  border-left: 4px solid #B45309;
  padding: 10px 12px;
  border-radius: 7px;
  color: #451A03;
  font-size: 14px;
  line-height: 1.6;
  font-weight: 600;
  margin: 0 0 16px;
}
.tvvault-pass-group {
  display: flex;
  gap: 8px;
  align-items: stretch;
}
.tvvault-pass-wrap {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
}
.tvvault-pass-input {
  width: 100%;
  height: 46px;
  padding: 0 44px 0 13px;
  border: 2px solid #94A3B8;
  border-radius: 9px;
  font-size: 16px;
  font-weight: 700;
  color: #0F172A;
  background: #FFFFFF;
}
.tvvault-pass-input:focus {
  outline: none;
  border-color: #064E3B;
  box-shadow: 0 0 0 3px rgba(6, 78, 59, 0.18);
}
.tvvault-eye-btn {
  position: absolute;
  right: 4px;
  top: 4px;
  bottom: 4px;
  width: 36px;
  border: none;
  background: #F1F5F9;
  color: #1E293B;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.tvvault-eye-btn:hover { background: #E2E8F0; }
.tvvault-pass-submit {
  min-height: 42px;
  height: 46px;
  padding: 8px 16px;
  border: 1.5px solid #C9922E;
  border-radius: 9px;
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}
.tvvault-pass-submit:hover:not(:disabled) { background: #043927; }
.tvvault-pass-submit:disabled { opacity: 0.65; cursor: wait; }
.tvvault-pass-error {
  margin: 10px 0 0;
  padding: 9px 12px;
  border-radius: 8px;
  background: #FEF2F2;
  border: 1px solid #EF4444;
  color: #991B1B;
  font-size: 14px;
  font-weight: 700;
}

/* Protected Reader Modal */
.tvvault-reader-dialog {
  width: 100%;
  max-width: 960px;
  max-height: 92vh;
  background: #FFFFFF;
  border: 2px solid #064E3B;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 26px 60px rgba(0, 0, 0, 0.45);
}
.tvvault-reader-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
  background: #F8FAFC;
  border-bottom: 1.5px solid #CBD5E1;
}
.tvvault-reader-head-left,
.tvvault-reader-head-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.tvvault-reader-copy {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #1E3A8A;
  background: #1565C0;
  color: #FFFFFF;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}
.tvvault-reader-copy:hover { background: #1D4ED8; }
.tvvault-reader-scroll {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 20px 24px 28px;
  color: #111827;
}
.tvvault-article-title {
  margin: 0 0 16px;
  font-size: 22px;
  font-weight: 800;
  color: #064E3B;
  line-height: 1.35;
}
.tvvault-article-body {
  font-size: 16px;
  line-height: 1.78;
  color: #111827;
  word-break: break-word;
}
.tvvault-para { margin: 0 0 12px; }
.tvvault-para:last-child { margin-bottom: 0; }
.tvvault-para-subhead {
  font-weight: 800;
  color: #78350F;
  margin: 16px 0 8px;
  font-size: 15.5px;
}

/* Media & Scoped Protection */
.tvvault-media-section {
  margin: 14px 0 18px;
  padding: 14px 16px;
  background: #F8FAFC;
  border: 1px solid #CBD5E1;
  border-radius: 10px;
}
.tvvault-media-heading {
  margin: 0 0 12px;
  font-size: 15.5px;
  font-weight: 800;
  color: #064E3B;
}
.tvvault-media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
}
.tvvault-media-figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}
.tvvault-inline-media {
  margin: 14px 0 18px;
  padding: 12px;
  background: #F8FAFC;
  border: 1px solid #CBD5E1;
  border-radius: 10px;
  max-width: 740px;
}
.tvvault-media-frame {
  position: relative;
  border-radius: 8px;
  border: 1.5px solid #CBD5E1;
  overflow: hidden;
  cursor: zoom-in;
  background: #FFFFFF;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 130px;
}
.tvvault-media-frame.is-chart { background: #FFFFFF !important; }
.tvvault-media-frame img {
  width: auto;
  max-width: 100%;
  max-height: 500px;
  height: auto;
  margin: 0 auto;
  border-radius: 6px;
  display: block;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}
.tvvault-zoom-badge {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 4;
  background: rgba(15, 23, 42, 0.84);
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  pointer-events: none;
}
.tvvault-media-cap {
  font-size: 13.5px;
  font-weight: 700;
  color: #334155;
  line-height: 1.45;
  text-align: center;
}
.tvvault-media-protected {
  position: relative;
  display: block;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  -webkit-user-select: none;
  user-select: none;
  -webkit-user-drag: none;
}
.tvvault-media-protected > img,
.tvvault-media-protected > svg {
  display: block;
  max-width: 100%;
  -webkit-user-drag: none;
  pointer-events: none;
}
.tvvault-media-shield {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: transparent;
  cursor: inherit;
  pointer-events: auto;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}

/* Scoped anti-copy ONLY inside reader modal & lightbox when role !== master */
.tvvault-protected-scope {
  -webkit-user-select: none !important;
  -moz-user-select: none !important;
  user-select: none !important;
  -webkit-touch-callout: none !important;
}
.tvvault-protected-scope img,
.tvvault-protected-scope svg {
  -webkit-user-drag: none !important;
}

/* Lightbox Modal */
.tvvault-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100040;
  background: rgba(15, 23, 42, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
.tvvault-lightbox[hidden] { display: none !important; }
.tvvault-lb-dialog {
  width: 100%;
  max-width: 980px;
  max-height: 92vh;
  background: #FFFFFF;
  border-radius: 12px;
  border: 2px solid #C9922E;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 24px 54px rgba(0, 0, 0, 0.5);
}
.tvvault-lb-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  background: #064E3B;
  color: #FFFFFF;
}
.tvvault-lb-counter { font-size: 14px; font-weight: 800; }
.tvvault-lb-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tvvault-lb-btn {
  padding: 6px 11px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.tvvault-lb-btn:hover:not(:disabled) { background: rgba(255, 255, 255, 0.28); }
.tvvault-lb-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.tvvault-lb-stage {
  flex: 1 1 auto;
  overflow: auto;
  padding: 16px;
  background: #F1F5F9;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 240px;
}
.tvvault-lb-stage.is-chart { background: #FFFFFF !important; }
.tvvault-lb-stage.is-zoomed { align-items: flex-start; justify-content: flex-start; }
.tvvault-lb-img-wrap {
  transform-origin: top left;
  transition: transform 0.18s ease;
  max-width: 100%;
}
.tvvault-lb-img-wrap img {
  max-width: 100%;
  max-height: 70vh;
  width: auto;
  height: auto;
  display: block;
  margin: 0 auto;
}
.tvvault-lb-caption {
  padding: 10px 14px;
  background: #FFFBEB;
  border-top: 1px solid #E2E8F0;
  color: #1E293B;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}

/* Scoped print protection: hide ONLY protected modals, keep public dictionary printable */
@media print {
  #tvvault-reader-modal,
  #tvvault-lightbox,
  #tvvault-pass-modal {
    display: none !important;
    visibility: hidden !important;
  }
}

/* DARK MODE OVERRIDES — WCAG AA >= 4.5:1 */
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvdict-ftab.tvdict-ftab-vault {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvdict-ftab.tvdict-ftab-vault:hover {
  background: #FEF3C7 !important;
  color: #064E3B !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvdict-ftab.tvdict-ftab-vault.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-callout,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-tab-bar {
  background: #0F231E !important;
  border-color: #10B981 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-callout-title, .tvvault-tab-bar-title, .tvvault-pass-title, .tvvault-article-title, .tvvault-media-heading, .tvvault-para-subhead) {
  color: #FDE68A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-callout-count {
  background: #064E3B !important;
  color: #A7F3D0 !important;
  border-color: #10B981 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-card {
  background: #0F172A !important;
  border-color: #334155 !important;
  border-left-color: #10B981 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-card.is-kt {
  border-left-color: #A855F7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-card-title {
  color: #F8FAFC !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-tab-bar-sub,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-media-cap {
  color: #CBD5E1 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-switch-btn,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-logout-mini {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-switch-btn:hover {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-auth-pill.is-locked,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-auth-pill.is-master,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-pass-badge {
  background: #451A03 !important;
  color: #FEF3C7 !important;
  border-color: #F59E0B !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-auth-pill.is-l2 {
  background: #064E3B !important;
  color: #A7F3D0 !important;
  border-color: #10B981 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-auth-pill.is-l2.is-urgent {
  background: #450A0A !important;
  color: #FECACA !important;
  border-color: #EF4444 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-vault.is-bk {
  background: #064E3B !important; color: #A7F3D0 !important; border-color: #10B981 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-vault.is-kt,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-img {
  background: #4C1D95 !important; color: #EDE9FE !important; border-color: #A855F7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-sec {
  background: #451A03 !important; color: #FDE68A !important; border-color: #B45309 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-title,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-chart {
  background: #1E3A8A !important; color: #BFDBFE !important; border-color: #3B82F6 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-badge-body {
  background: #334155 !important; color: #E2E8F0 !important; border-color: #64748B !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-open-btn.is-locked {
  background: #ECD38C !important; color: #043927 !important; border-color: #C9A449 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-open-btn.is-locked:hover {
  background: #E3C574 !important; border-color: #B48327 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-open-btn.is-unlocked {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important; color: #FEF3C7 !important; border: 1.5px solid #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-reader-copy {
  background: #1565C0 !important; color: #FFFFFF !important; border-color: #1E3A8A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-pass-dialog, .tvvault-reader-dialog, .tvvault-lb-dialog) {
  background: #1E293B !important;
  border-color: #D4AF37 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-reader-head {
  background: #0F172A !important;
  border-bottom-color: #334155 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-reader-scroll, .tvvault-article-body, .tvvault-para) {
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-pass-target {
  background: #064E3B !important;
  border-color: #10B981 !important;
  color: #ECFDF5 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-pass-notice,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-loading-inline,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-loading-box {
  background: #272011 !important;
  border-color: #F59E0B !important;
  color: #FEF3C7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-pass-input {
  background: #0F172A !important;
  color: #F8FAFC !important;
  border-color: #64748B !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-eye-btn {
  background: #0F172A !important;
  color: #F8FAFC !important;
  border-color: #475569 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-modal-close {
  background: #DC2626 !important;
  color: #FFFFFF !important;
  border-color: #991B1B !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-pass-error, .tvvault-err-box, .tvvault-inline-note.is-err) {
  background: #450A0A !important;
  border-color: #EF4444 !important;
  color: #FECACA !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-media-section, .tvvault-inline-media, .tvvault-media-frame.is-image, .tvvault-lb-stage.is-image, .tvvault-lb-caption) {
  background: #0F172A !important;
  border-color: #334155 !important;
  color: #E2E8F0 !important;
}
/* Keep crisp white paper behind SVG charts in Dark Mode */
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-media-frame.is-chart,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .tvvault-lb-stage.is-chart {
  background: #FFFFFF !important;
}
/* Override global style.css dark bold color (b, strong -> #0f172a) for WCAG AA >= 4.5:1 */
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) :is(.tvvault-callout, .tvvault-tab-bar, .tvvault-card, .tvvault-loading-inline, .tvvault-loading-box, .tvvault-err-box, .tvvault-inline-note) :is(b, strong),
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tvvault-reader-modal :is(b, strong),
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tvvault-lightbox :is(b, strong) {
  color: #FDE68A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tvvault-pass-modal :is(b, strong),
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tvvault-pass-modal .tvvault-pass-target :is(b, strong),
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tvvault-pass-modal .tvvault-pass-notice :is(b, strong) {
  color: #FEF3C7 !important;
}

/* Responsive Mobile (375px) & Tablet (768px) */
@media (max-width: 768px) {
  .tvvault-callout { padding: 12px 12px; max-width: 100%; overflow: hidden; }
  .tvvault-badge { white-space: normal; overflow-wrap: break-word; }
  .tvvault-reader-scroll { padding: 14px 14px 22px; }
  .tvvault-article-title { font-size: 18.5px; }
  .tvvault-article-body { font-size: 15px; line-height: 1.7; }
  .tvvault-media-grid { grid-template-columns: 1fr; }
  .tvvault-pass-dialog { padding: 18px 15px 20px; }
  .tvvault-modal { padding: 10px; }
}
@media (max-width: 480px) {
  .tvvault-card { flex-direction: column; align-items: stretch; }
  .tvvault-card-main { flex: 0 0 auto; width: 100%; }
  .tvvault-card-action, .tvvault-open-btn { width: 100%; text-align: center; }
  .tvvault-pass-group { flex-direction: column; }
  .tvvault-pass-submit { width: 100%; }
  .tvvault-switch-btn { width: 100%; text-align: center; }
}
`;
    document.head.appendChild(st);
  }

  // =========================================================================
  // 10. Public Module API
  // =========================================================================
  function getSession() {
    return Object.assign({}, sessionState);
  }

  function onAuthChange(fn) {
    if (typeof fn === 'function' && authListeners.indexOf(fn) === -1) {
      authListeners.push(fn);
    }
  }

  global.TU_DIEN_VAULT = {
    search: search,
    retry: retry,
    clear: clear,
    getState: getState,
    getSession: getSession,
    refreshSession: refreshSession,
    logout: logout,
    openItem: openItem,
    closeReader: function () { closeReaderModal(false); },
    closePasswordModal: closePasswordModal,
    onAuthChange: onAuthChange,
    renderPreviewCalloutHtml: renderPreviewCalloutHtml,
    renderVaultTabHtml: renderVaultTabHtml
  };

  try {
    global.dispatchEvent(new Event('tvdict:vault-ready'));
  } catch (e) {}
})(typeof window !== 'undefined' ? window : globalThis);
