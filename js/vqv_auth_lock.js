/**
 * TỬ VI ĐỜI SỐNG — Shared Multi-Tier Auth Lock, Menu ACL & Browser Cooldown Controller
 * Used by /pass, 6 built-in protected pages (/kien-thuc-mat-truyen, /do-so-la-so, /bi-kip-tu-vi,
 * /noi-truyen, /do-so-tai-chinh, /do-so-12-cung) and Worker-gated tool pages (#vqv-gate-lock-card).
 * Exposes window.VQV_AUTH_LOCK: { init, handleUnauthorized, getSession, refreshSession }.
 */
(function (global) {
  'use strict';

  const POLL_INTERVAL_MS = 30000;
  const TICK_INTERVAL_MS = 1000;
  const URGENT_THRESHOLD_MS = 60000;
  const CD_STORAGE_KEY = 'vqv_cd_token';
  const AUTH_SYNC_STORAGE_KEY = 'vqv_auth_sync';

  let activeCfg = null;
  let sessionState = {
    authenticated: false,
    role: null,
    unlimited: false,
    freeAccess: false,
    tierId: null,
    viewMin: null,
    cooldownDays: null,
    expiresAt: null,
    nextAvailableAt: null,
    pageMenuId: null,
    pageLabel: null,
    pageAllowed: null,
    pageFree: false,
    pageRestricted: false,
    dictTabs: null,
    dictTabTiers: null,
    serverNow: null,
    serverOffsetMs: 0,
  };

  let tickTimer = null;
  let pollTimer = null;
  let globalListenersWired = false;
  let isCheckingSession = false;
  let isCheckingExpiry = false;
  let isSubmittingVerify = false;
  let pendingSyncRefresh = false;
  let lockedWhileCookieActive = false;
  let authOpSeq = 0;

  function byId(id) {
    return id ? document.getElementById(id) : null;
  }

  function isRequireMasterMode() {
    return Boolean(activeCfg && (activeCfg.requireMaster || activeCfg.adminOnly));
  }

  function getCurrentPagePath() {
    if (activeCfg && typeof activeCfg.pagePath === 'string' && activeCfg.pagePath) {
      return activeCfg.pagePath;
    }
    if (typeof window !== 'undefined' && window.location && window.location.pathname) {
      return window.location.pathname;
    }
    return '/';
  }

  function buildSessionUrl() {
    return '/api/auth/session?page=' + encodeURIComponent(getCurrentPagePath());
  }

  /**
   * Read signed cooldown token safely from localStorage (handles blocked storage / private mode).
   */
  function readCdToken() {
    try {
      return (global.localStorage && global.localStorage.getItem(CD_STORAGE_KEY)) || '';
    } catch (e) {
      return '';
    }
  }

  /**
   * Persist signed cooldown token safely into localStorage whenever server returns one.
   */
  function saveCdToken(token) {
    if (!token || typeof token !== 'string') return;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(CD_STORAGE_KEY, token);
      }
    } catch (e) {}
  }

  /**
   * Broadcast auth state changes to other open tabs via localStorage storage event.
   */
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
          ts: Date.now(),
        })
      );
    } catch (e) {}
  }

  /**
   * Format remaining milliseconds as HH:MM:SS (when >= 60 minutes) or MM:SS.
   */
  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil((Number(ms) || 0) / 1000));
    if (totalSec >= 3600) {
      const hrs = Math.floor(totalSec / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      return (
        String(hrs).padStart(2, '0') +
        ':' +
        String(mins).padStart(2, '0') +
        ':' +
        String(secs).padStart(2, '0')
      );
    }
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  /**
   * Format cooldown wait duration (ms) into human-friendly Vietnamese ("X ngày Y giờ Z phút").
   */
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
      return (
        'Đã hết ' +
        vm +
        ' phút xem trong phiên này. Mật khẩu này sẽ mở lại trên trình duyệt của bạn sau ' +
        cd +
        ' ngày.'
      );
    }
    if (vm > 0) {
      return (
        'Đã hết ' +
        vm +
        ' phút xem trong phiên này. Vui lòng chờ hết thời gian nghỉ quy định hoặc nhập mật khẩu khác.'
      );
    }
    return 'Phiên xem có thời hạn đã kết thúc. Vui lòng chờ hết thời gian nghỉ quy định hoặc nhập mật khẩu khác.';
  }

  function getServerAlignedNow() {
    return Date.now() + (Number(sessionState.serverOffsetMs) || 0);
  }

  /**
   * Inject responsive Light/Dark WCAG AA (>= 4.5:1) styles for status badges & clean empty mount points.
   */
  function ensureStyles() {
    if (document.getElementById('vqv-auth-lock-css')) return;
    const style = document.createElement('style');
    style.id = 'vqv-auth-lock-css';
    style.textContent = `
      #ktmt-l2-mount:empty,
      #doso-l2-mount:empty,
      #bktv-l2-mount:empty,
      #nt-l2-mount:empty,
      #pass-l2-mount:empty {
        display: none !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      .vqv-master-badge,
      .vqv-free-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 11px;
        border-radius: 999px;
        background: #FEF3C7;
        border: 1px solid #B45309;
        color: #78350F;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.35;
      }
      .vqv-free-badge {
        background: #ECFDF5;
        border-color: #059669;
        color: #064E3B;
      }
      .vqv-l2-countdown {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 11px;
        border-radius: 999px;
        background: #FEF3C7;
        border: 1px solid #D97706;
        color: #78350F;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.35;
        font-variant-numeric: tabular-nums;
      }
      .vqv-l2-countdown.is-urgent {
        background: #FEE2E2;
        border-color: #DC2626;
        color: #991B1B;
      }

      /* Dark Mode WCAG AA Support */
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-master-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #ktmt-app .vqv-master-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .vqv-master-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #bktv-app .vqv-master-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .vqv-master-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #pass-app .vqv-master-badge {
        background: #451A03 !important;
        border: 1px solid #F59E0B !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-free-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #ktmt-app .vqv-free-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .vqv-free-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #bktv-app .vqv-free-badge,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .vqv-free-badge {
        background: #064E3B !important;
        border: 1px solid #10B981 !important;
        color: #ECFDF5 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-l2-countdown,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #ktmt-app .vqv-l2-countdown,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .vqv-l2-countdown,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #bktv-app .vqv-l2-countdown,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .vqv-l2-countdown,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #pass-app .vqv-l2-countdown {
        background: #451A03 !important;
        border: 1px solid #F59E0B !important;
        color: #FEF3C7 !important;
      }
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .vqv-l2-countdown.is-urgent,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #ktmt-app .vqv-l2-countdown.is-urgent,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #doso-app .vqv-l2-countdown.is-urgent,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #bktv-app .vqv-l2-countdown.is-urgent,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #nt-app .vqv-l2-countdown.is-urgent,
      :is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #pass-app .vqv-l2-countdown.is-urgent {
        background: #450A0A !important;
        border: 1px solid #EF4444 !important;
        color: #FECACA !important;
      }
    `;
    document.head.appendChild(style);
  }

  function showLockError(msg) {
    if (!activeCfg) return;
    const errEl = byId(activeCfg.errorBoxId);
    if (!errEl) return;
    if (!msg) {
      errEl.hidden = true;
      errEl.textContent = '';
      return;
    }
    errEl.textContent = msg;
    errEl.hidden = false;
  }

  function clearLockError() {
    showLockError('');
  }

  function mapUnauthorizedMessage(errData) {
    const code = errData && errData.code ? String(errData.code) : '';
    if (code === 'L2_COOLDOWN') {
      if (errData && errData.message) return String(errData.message);
      const vm = Number(errData && errData.viewMin) || 0;
      const retryMs = Number(errData && errData.retryAfterMs) || 0;
      const cd = Number(errData && errData.cooldownDays) || 0;
      if (retryMs > 0) {
        return (
          'Mật khẩu này đã hết lượt xem' +
          (vm > 0 ? ' ' + vm + ' phút' : '') +
          ' trên trình duyệt này. Bạn có thể xem lại sau ' +
          formatDurationVi(retryMs) +
          '.'
        );
      }
      return (
        'Mật khẩu này đang trong chu kỳ chờ' +
        (cd > 0 ? ' (' + cd + ' ngày)' : '') +
        ' trên trình duyệt này. Vui lòng thử lại sau.'
      );
    }
    if (code === 'SESSION_EXPIRED' || code === 'L2_EXPIRED') {
      if (Number(errData && errData.viewMin) > 0) {
        return buildL2ExpiredMessage(errData.viewMin, errData.cooldownDays);
      }
      if (errData && errData.message) return String(errData.message);
      return buildL2ExpiredMessage(errData && errData.viewMin, errData && errData.cooldownDays);
    }
    if (code === 'MASTER_REQUIRED') {
      return (
        (errData && errData.message) ||
        'Trang quản trị phân quyền chỉ dành cho mật khẩu Cao Cấp Nhất.'
      );
    }
    if (code === 'TIER_FORBIDDEN') {
      return (
        (errData && errData.message) ||
        'Mật khẩu gói hiện tại của bạn không có quyền xem mục này. Vui lòng nhập mật khẩu được cấp quyền cao hơn để mở khóa.'
      );
    }
    if (code === 'INVALID_PASSWORD') {
      return (errData && errData.message) || 'Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.';
    }
    if (code === 'RATE_LIMITED') {
      const waitSec = Number(errData && errData.retryAfterSec) || 0;
      return (
        (errData && errData.message) ||
        ('Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ' + waitSec + ' giây.')
      );
    }
    if (code === 'SERVER_MISCONFIGURED') {
      return (
        (errData && errData.message) ||
        'Hệ thống xác thực máy chủ chưa sẵn sàng (503). Vui lòng liên hệ quản trị viên.'
      );
    }
    return (
      (errData && errData.message) ||
      'Phiên truy cập chưa được mở khóa hoặc đã hết hạn. Vui lòng nhập mật khẩu.'
    );
  }

  /**
   * Synchronize VQV_SHIELD copy permissions with verified server session.
   * Master password (`role === 'master'`) or explicitly opened Free pages (`freeAccess === true`)
   * allow text selection & copy; L2 timed passwords and locked states remain copy-protected.
   */
  function syncShieldForSession() {
    const allowCopy = Boolean(
      sessionState.authenticated &&
        (sessionState.role === 'master' || sessionState.freeAccess === true)
    );
    if (global.VQV_SHIELD && typeof global.VQV_SHIELD.setCopyAllowed === 'function') {
      try { global.VQV_SHIELD.setCopyAllowed(allowCopy); } catch (e) {}
    }
    if (document.body) {
      document.body.dataset.vqvRole =
        sessionState.authenticated && sessionState.role ? String(sessionState.role) : '';
    }
  }

  function applyServerSession(data) {
    const nowLocal = Date.now();
    const sNow =
      data && typeof data.serverNow === 'number' && isFinite(data.serverNow)
        ? data.serverNow
        : nowLocal;
    const rawAuth = Boolean(data && data.authenticated);
    const pageFreeAllowed = Boolean(
      !rawAuth &&
        !isRequireMasterMode() &&
        data &&
        data.pageAllowed === true &&
        data.pageFree === true
    );
    const isAuth = rawAuth || pageFreeAllowed;
    const role = rawAuth ? (data && data.role) || null : pageFreeAllowed ? 'free' : null;
    const unlimited = isAuth
      ? Boolean((data && data.unlimited) || role === 'master' || pageFreeAllowed)
      : false;

    sessionState = {
      authenticated: isAuth,
      role: role,
      unlimited: unlimited,
      freeAccess: pageFreeAllowed || Boolean(data && data.pageFree === true),
      tierId: rawAuth && data && data.tierId ? String(data.tierId) : null,
      viewMin: rawAuth && data && Number(data.viewMin) > 0 ? Number(data.viewMin) : null,
      cooldownDays:
        rawAuth && data && Number(data.cooldownDays) > 0 ? Number(data.cooldownDays) : null,
      expiresAt:
        rawAuth && !unlimited && data && typeof data.expiresAt === 'number' ? data.expiresAt : null,
      nextAvailableAt:
        rawAuth && data && typeof data.nextAvailableAt === 'number' ? data.nextAvailableAt : null,
      pageMenuId: data && data.pageMenuId ? String(data.pageMenuId) : null,
      pageLabel: data && data.pageLabel ? String(data.pageLabel) : null,
      pageAllowed: data && typeof data.pageAllowed === 'boolean' ? data.pageAllowed : null,
      pageFree: Boolean(data && data.pageFree === true),
      pageRestricted: Boolean(data && data.pageRestricted === true),
      dictTabs: Array.isArray(data && data.dictTabs)
        ? data.dictTabs.map(function (t) { return String(t); })
        : sessionState.dictTabs,
      dictTabTiers: data && data.dictTabTiers && typeof data.dictTabTiers === 'object'
        ? data.dictTabTiers
        : sessionState.dictTabTiers,
      serverNow: sNow,
      serverOffsetMs: sNow - nowLocal,
    };
    try {
      if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
        window.dispatchEvent(new CustomEvent('vqv:auth-session', { detail: getSession() }));
      }
    } catch (e) {}
  }

  /**
   * Ensure mount container is empty and takes zero whitespace.
   */
  function clearL2Mount() {
    if (!activeCfg || !activeCfg.l2MountId) return;
    const mountEl = byId(activeCfg.l2MountId);
    if (mountEl) {
      mountEl.innerHTML = '';
      mountEl.hidden = true;
    }
  }

  function clearStatusBadges() {
    const cdEl = document.getElementById('vqv-l2-countdown');
    if (cdEl) cdEl.remove();
    const masterEl = document.getElementById('vqv-master-badge');
    if (masterEl) masterEl.remove();
    const freeEl = document.getElementById('vqv-free-badge');
    if (freeEl) freeEl.remove();
  }

  function syncLockButtonVisibility() {
    if (!activeCfg || !activeCfg.lockBtnId) return;
    const lockBtn = byId(activeCfg.lockBtnId);
    if (!lockBtn) return;
    lockBtn.hidden = Boolean(sessionState.authenticated && sessionState.role === 'free');
  }

  /**
   * Render role-appropriate status badge inside statusBarId:
   * - master: "👑 Quyền Cao Cấp — Xem không giới hạn · Mở sao chép" (no timer)
   * - free:   "🔓 Đang mở miễn phí — Mọi người đều xem được" (when owner sets free=true)
   * - l2:     "⏳ Phiên xem X phút — còn MM:SS" (live 1s countdown, urgent at <= 60s)
   */
  function renderStatusBarBadge() {
    if (!activeCfg) return;
    syncLockButtonVisibility();
    const statusBar = byId(activeCfg.statusBarId);
    if (!statusBar) return;

    if (!sessionState.authenticated) {
      clearStatusBadges();
      return;
    }

    ensureStyles();

    if (sessionState.role === 'free') {
      const existingCd = document.getElementById('vqv-l2-countdown');
      if (existingCd) existingCd.remove();
      const existingMaster = document.getElementById('vqv-master-badge');
      if (existingMaster) existingMaster.remove();

      let freeEl = document.getElementById('vqv-free-badge');
      if (!freeEl) {
        freeEl = document.createElement('span');
        freeEl.id = 'vqv-free-badge';
        freeEl.className = 'vqv-free-badge';
        statusBar.appendChild(freeEl);
      } else if (freeEl.parentNode !== statusBar) {
        statusBar.appendChild(freeEl);
      }
      freeEl.textContent = '🔓 Đang mở miễn phí — Mọi người đều xem được';
      return;
    }

    const existingFree = document.getElementById('vqv-free-badge');
    if (existingFree) existingFree.remove();

    if (sessionState.role === 'master' || (sessionState.unlimited && sessionState.role !== 'l2')) {
      const existingCd = document.getElementById('vqv-l2-countdown');
      if (existingCd) existingCd.remove();

      let masterEl = document.getElementById('vqv-master-badge');
      if (!masterEl) {
        masterEl = document.createElement('span');
        masterEl.id = 'vqv-master-badge';
        masterEl.className = 'vqv-master-badge';
        statusBar.appendChild(masterEl);
      } else if (masterEl.parentNode !== statusBar) {
        statusBar.appendChild(masterEl);
      }
      masterEl.textContent = '👑 Quyền Cao Cấp — Xem không giới hạn · Mở sao chép';
      return;
    }

    const existingMaster = document.getElementById('vqv-master-badge');
    if (existingMaster) existingMaster.remove();

    if (sessionState.role !== 'l2' || !sessionState.expiresAt) {
      const existingCd = document.getElementById('vqv-l2-countdown');
      if (existingCd) existingCd.remove();
      return;
    }

    const remainingMs = Math.max(0, sessionState.expiresAt - getServerAlignedNow());
    let cdEl = document.getElementById('vqv-l2-countdown');
    if (!cdEl) {
      cdEl = document.createElement('span');
      cdEl.id = 'vqv-l2-countdown';
      statusBar.appendChild(cdEl);
    } else if (cdEl.parentNode !== statusBar) {
      statusBar.appendChild(cdEl);
    }
    cdEl.className =
      'vqv-l2-countdown' + (remainingMs <= URGENT_THRESHOLD_MS ? ' is-urgent' : '');
    const viewLabel = sessionState.viewMin
      ? 'Phiên xem ' + sessionState.viewMin + ' phút'
      : 'Phiên xem';
    cdEl.textContent = '⏳ ' + viewLabel + ' — còn ' + formatCountdown(remainingMs);
  }

  function triggerNonBlockingLogout(expected) {
    try {
      const payload =
        expected && typeof expected === 'object' && (expected.expectedRole || expected.expectedTierId || expected.expectedExp !== undefined)
          ? {
              expectedRole: expected.expectedRole,
              expectedTierId: expected.expectedTierId,
              expectedExp: expected.expectedExp,
            }
          : {};
      fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(function () {});
    } catch (e) {}
  }

  function expireCurrentL2Session(overrideViewMin, overrideCooldownDays) {
    const vm = overrideViewMin || sessionState.viewMin;
    const cd = overrideCooldownDays || sessionState.cooldownDays;
    const msg = buildL2ExpiredMessage(vm, cd);
    const expected =
      sessionState.role === 'l2' && sessionState.tierId && sessionState.expiresAt
        ? {
            expectedRole: 'l2',
            expectedTierId: sessionState.tierId,
            expectedExp: sessionState.expiresAt,
          }
        : null;
    triggerNonBlockingLogout(expected);
    enterLockedView(msg);
  }

  /**
   * Dedicated expiry check when the 1-second L2 countdown hits 00:00.
   * Bypasses periodic poll throttling (`isCheckingSession`), guards against races via `authOpSeq`,
   * adopts newer upgraded sessions if another tab unlocked, and uses conditional logout on fallback.
   */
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
      const resp = await fetch(buildSessionUrl(), {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (opSeq !== authOpSeq) return;

      let data = {};
      try { data = await resp.json(); } catch {}

      if (data && typeof data.cdToken === 'string' && data.cdToken) {
        saveCdToken(data.cdToken);
      }
      if (Array.isArray(data && data.dictTabs)) {
        sessionState.dictTabs = data.dictTabs.map(function (t) { return String(t); });
      }
      if (data && data.dictTabTiers && typeof data.dictTabTiers === 'object') {
        sessionState.dictTabTiers = data.dictTabTiers;
      }

      if (resp.ok && data && data.authenticated === true) {
        if (isRequireMasterMode() && data.role !== 'master') {
          lockedWhileCookieActive = true;
          enterLockedView('Trang quản trị phân quyền chỉ dành cho mật khẩu Cao Cấp Nhất.', {
            keepAuthToken: true,
          });
          return;
        }
        if (data.pageAllowed === false) {
          lockedWhileCookieActive = true;
          enterLockedView(
            'Mật khẩu gói hiện tại của bạn không có quyền xem mục này. Vui lòng nhập mật khẩu được cấp quyền cao hơn để mở khóa.',
            { keepAuthToken: true }
          );
          return;
        }
        const isUpgraded =
          data.role === 'master' ||
          Boolean(data.unlimited) ||
          data.tierId !== expectedTierId ||
          (typeof data.expiresAt === 'number' && data.expiresAt > expectedExp);
        if (isUpgraded) {
          lockedWhileCookieActive = false;
          applyServerSession(data);
          enterUnlockedView();
          return;
        }
        if (typeof data.expiresAt === 'number' && typeof data.serverNow === 'number' && data.serverNow < data.expiresAt) {
          lockedWhileCookieActive = false;
          applyServerSession(data);
          clearL2Mount();
          syncShieldForSession();
          renderStatusBarBadge();
          startTimers();
          return;
        }
      }

      if (
        resp.ok &&
        data &&
        data.authenticated === false &&
        !isRequireMasterMode() &&
        data.pageAllowed === true &&
        data.pageFree === true
      ) {
        lockedWhileCookieActive = false;
        applyServerSession(data);
        enterUnlockedView();
        return;
      }

      if (resp.status === 401 || (resp.ok && data && data.authenticated === false)) {
        const vm = (data && data.viewMin) || prevViewMin;
        const cd = (data && data.cooldownDays) || prevCooldownDays;
        triggerNonBlockingLogout({
          expectedRole: 'l2',
          expectedTierId: expectedTierId,
          expectedExp: expectedExp,
        });
        enterLockedView(buildL2ExpiredMessage(vm, cd));
        return;
      }

      // Transient 5xx/429 fallback when L2 local timer reached 00:00: conditional logout protects newer cookies
      triggerNonBlockingLogout({
        expectedRole: 'l2',
        expectedTierId: expectedTierId,
        expectedExp: expectedExp,
      });
      enterLockedView(buildL2ExpiredMessage(prevViewMin, prevCooldownDays));
    } catch {
      if (opSeq !== authOpSeq) return;
      // Offline fallback: conditional logout cannot wipe a newer cookie if network returns
      triggerNonBlockingLogout({
        expectedRole: 'l2',
        expectedTierId: expectedTierId,
        expectedExp: expectedExp,
      });
      enterLockedView(buildL2ExpiredMessage(prevViewMin, prevCooldownDays));
    } finally {
      isCheckingExpiry = false;
      if (pendingSyncRefresh) {
        pendingSyncRefresh = false;
        refreshSessionFromServer();
      }
    }
  }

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

  function startTimers() {
    stopTimers();
    if (!sessionState.authenticated) return;

    // Only L2 time-limited sessions run a 1-second countdown & auto-lock; master is unlimited.
    if (sessionState.role === 'l2' && !sessionState.unlimited && sessionState.expiresAt) {
      tickTimer = setInterval(function () {
        if (!sessionState.authenticated || sessionState.role !== 'l2') {
          stopTimers();
          return;
        }
        const exp = sessionState.expiresAt;
        if (exp && getServerAlignedNow() >= exp) {
          handleL2TimerExpired();
          return;
        }
        renderStatusBarBadge();
      }, TICK_INTERVAL_MS);
    }

    pollTimer = setInterval(function () {
      if (sessionState.authenticated) {
        refreshSessionFromServer();
      }
    }, POLL_INTERVAL_MS);
  }

  function cleanupCrossOriginLockState(keepAuthToken) {
    if (global.VQV_API && typeof global.VQV_API.revokeAllMediaUrls === 'function') {
      try { global.VQV_API.revokeAllMediaUrls(); } catch (e) {}
    }
    if (!keepAuthToken && global.VQV_API && typeof global.VQV_API.isCrossOrigin === 'function' && global.VQV_API.isCrossOrigin()) {
      if (typeof global.VQV_API.clearBearerToken === 'function') {
        try { global.VQV_API.clearBearerToken(); } catch (e) {}
      } else {
        try {
          if (global.localStorage) global.localStorage.removeItem('vqv_auth_bearer');
        } catch (e) {}
      }
    }
  }

  function enterLockedView(errMsg, opts) {
    stopTimers();
    const wasAuth = sessionState.authenticated;
    const preserveInput = Boolean(opts && opts.preserveInput);
    const keepAuthToken = Boolean(opts && opts.keepAuthToken);
    sessionState.authenticated = false;
    sessionState.role = null;
    sessionState.unlimited = false;
    sessionState.freeAccess = false;
    sessionState.tierId = null;
    sessionState.viewMin = null;
    sessionState.cooldownDays = null;
    sessionState.expiresAt = null;
    sessionState.nextAvailableAt = null;

    cleanupCrossOriginLockState(keepAuthToken);
    clearL2Mount();
    clearStatusBadges();
    syncLockButtonVisibility();
    syncShieldForSession();

    if (activeCfg) {
      const wsEl = byId(activeCfg.workspaceId);
      const lockEl = byId(activeCfg.lockCardId);
      const passInp = byId(activeCfg.passInputId);
      const unlockBtn = byId(activeCfg.unlockBtnId);
      if (typeof activeCfg.onLock === 'function') {
        try { activeCfg.onLock(getSession()); } catch (e) {}
      }
      if (wsEl) wsEl.hidden = true;
      if (lockEl) lockEl.hidden = false;
      if (passInp) {
        passInp.disabled = false;
        if (!preserveInput && (wasAuth || errMsg !== undefined)) {
          passInp.value = '';
        }
      }
      if (unlockBtn) unlockBtn.disabled = false;
      if (errMsg) {
        showLockError(errMsg);
      } else if (errMsg === '') {
        clearLockError();
      }
    }
  }

  function enterUnlockedView() {
    if (!activeCfg) return;
    clearLockError();
    const lockEl = byId(activeCfg.lockCardId);
    const wsEl = byId(activeCfg.workspaceId);
    const passInp = byId(activeCfg.passInputId);
    if (passInp) passInp.value = '';
    if (lockEl) lockEl.hidden = true;
    if (wsEl) wsEl.hidden = false;

    clearL2Mount();
    syncShieldForSession();
    renderStatusBarBadge();
    startTimers();

    if (typeof activeCfg.onUnlock === 'function') {
      try { activeCfg.onUnlock(getSession()); } catch (e) {}
    }
  }

  async function refreshSessionFromServer() {
    if (isCheckingSession || isSubmittingVerify || isCheckingExpiry) return;
    if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
      enterLockedView('Trang bảo vệ yêu cầu chạy trên máy chủ web (http/https) để xác thực.');
      return;
    }
    isCheckingSession = true;
    const opSeq = ++authOpSeq;
    try {
      const wasAuth = sessionState.authenticated;
      const prevRole = sessionState.role;
      const prevTierId = sessionState.tierId;
      const prevExpiresAt = sessionState.expiresAt;
      const prevViewMin = sessionState.viewMin;
      const prevCooldownDays = sessionState.cooldownDays;

      const resp = await fetch(buildSessionUrl(), {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (opSeq !== authOpSeq) return;

      let data = {};
      try { data = await resp.json(); } catch {}

      if (data && typeof data.cdToken === 'string' && data.cdToken) {
        saveCdToken(data.cdToken);
      }
      if (Array.isArray(data && data.dictTabs)) {
        sessionState.dictTabs = data.dictTabs.map(function (t) { return String(t); });
      }
      if (data && data.dictTabTiers && typeof data.dictTabTiers === 'object') {
        sessionState.dictTabTiers = data.dictTabTiers;
      }

      if (resp.status === 401) {
        lockedWhileCookieActive = false;
        if (wasAuth) {
          handleUnauthorized(data);
        } else {
          enterLockedView(mapUnauthorizedMessage(data));
        }
        return;
      }

      if (!resp.ok) {
        // Never auto-lock an active session on transient 5xx/429 responses; retry softly on next poll
        if (wasAuth) {
          return;
        }
        if (resp.status === 503 || data.code === 'SERVER_MISCONFIGURED') {
          enterLockedView(
            mapUnauthorizedMessage({ code: 'SERVER_MISCONFIGURED', message: data.message })
          );
          return;
        }
        enterLockedView();
        return;
      }

      // 1) Admin-only page (/pass): keep non-master session cookie/bearer intact, show Master prompt
      if (isRequireMasterMode() && data && data.authenticated === true && data.role !== 'master') {
        lockedWhileCookieActive = true;
        if (activeCfg && typeof activeCfg.onNonMasterSession === 'function') {
          try { activeCfg.onNonMasterSession(data); } catch (e) {}
        }
        const tierHint = Number(data.viewMin) > 0 ? ' (phiên xem ' + data.viewMin + ' phút)' : '';
        enterLockedView(
          'Bạn đang ở phiên xem tầng dưới' +
            tierHint +
            '. Vui lòng nhập Mật khẩu Quản trị Cao Nhất để mở bảng cài đặt.',
          { preserveInput: !wasAuth, keepAuthToken: true }
        );
        return;
      }

      // 2) Active L2 session without permission for this specific Menu item: DO NOT logout, show upgrade prompt
      if (data && data.authenticated === true && data.pageAllowed === false) {
        lockedWhileCookieActive = true;
        enterLockedView(
          'Mật khẩu gói hiện tại của bạn không có quyền xem mục này. Vui lòng nhập mật khẩu được cấp quyền cao hơn để mở khóa.',
          { preserveInput: !wasAuth, keepAuthToken: true }
        );
        return;
      }

      lockedWhileCookieActive = false;
      applyServerSession(data);
      if (!sessionState.authenticated) {
        if (wasAuth && prevRole === 'free') {
          enterLockedView(
            'Mục này hiện yêu cầu xác thực mật khẩu để xem. Vui lòng nhập mật khẩu hợp lệ.'
          );
        } else if (wasAuth && prevRole === 'l2') {
          enterLockedView(
            buildL2ExpiredMessage(
              (data && data.viewMin) || prevViewMin,
              (data && data.cooldownDays) || prevCooldownDays
            )
          );
        } else if (wasAuth) {
          handleUnauthorized({ code: 'UNAUTHORIZED', message: data && data.message });
        } else if (!isRequireMasterMode() && data && data.expired) {
          enterLockedView(buildL2ExpiredMessage(data.viewMin, data.cooldownDays));
        } else {
          enterLockedView();
        }
        return;
      }

      // Guard against edge case where server returned an L2 session just crossing expiry
      if (
        sessionState.role === 'l2' &&
        !sessionState.unlimited &&
        sessionState.expiresAt &&
        getServerAlignedNow() >= sessionState.expiresAt
      ) {
        expireCurrentL2Session();
        return;
      }

      if (
        !wasAuth ||
        prevRole !== sessionState.role ||
        prevTierId !== sessionState.tierId ||
        prevExpiresAt !== sessionState.expiresAt
      ) {
        enterUnlockedView();
      } else {
        clearL2Mount();
        syncShieldForSession();
        renderStatusBarBadge();
        startTimers();
      }
    } catch {
      // Keep current state on transient network glitch; active API calls enforce 401
    } finally {
      isCheckingSession = false;
      if (pendingSyncRefresh) {
        pendingSyncRefresh = false;
        refreshSessionFromServer();
      }
    }
  }

  /**
   * Handle 401/403 Unauthorized or Tier-Forbidden response from any page action.
   * Never destroys an active L2 cookie when code is TIER_FORBIDDEN or MASTER_REQUIRED.
   */
  function handleUnauthorized(errData) {
    const incoming = errData && typeof errData === 'object' ? errData : {};
    if (incoming.cdToken && typeof incoming.cdToken === 'string') {
      saveCdToken(incoming.cdToken);
    }
    if (incoming.code === 'TIER_FORBIDDEN' || incoming.code === 'MASTER_REQUIRED') {
      lockedWhileCookieActive = true;
      enterLockedView(mapUnauthorizedMessage(incoming), { keepAuthToken: true });
      return;
    }
    if (
      sessionState.role === 'l2' &&
      (!incoming.code ||
        incoming.code === 'UNAUTHORIZED' ||
        incoming.code === 'SESSION_EXPIRED' ||
        incoming.code === 'L2_EXPIRED') &&
      !incoming.message
    ) {
      expireCurrentL2Session(incoming.viewMin, incoming.cooldownDays);
      return;
    }
    const msg = mapUnauthorizedMessage(
      Object.keys(incoming).length ? incoming : { code: 'UNAUTHORIZED' }
    );
    enterLockedView(msg);
  }

  function getDictTabs() {
    return Array.isArray(sessionState.dictTabs) ? sessionState.dictTabs.slice() : null;
  }

  function getDictTabTiers() {
    return sessionState.dictTabTiers ? Object.assign({}, sessionState.dictTabTiers) : null;
  }

  function getSession() {
    return Object.assign({}, sessionState, {
      dictTabs: getDictTabs(),
      dictTabTiers: getDictTabTiers(),
    });
  }

  async function fetchMenuAcl() {
    if (typeof window === 'undefined' || !window.location || window.location.protocol === 'file:') {
      return null;
    }
    try {
      const resp = await fetch('/api/public/menu-acl', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!resp.ok) return null;
      const data = await resp.json();
      if (data && Array.isArray(data.dictTabs)) {
        sessionState.dictTabs = data.dictTabs.map(function (t) { return String(t); });
        if (data.dictTabTiers && typeof data.dictTabTiers === 'object') {
          sessionState.dictTabTiers = data.dictTabTiers;
        }
        return getDictTabs();
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function wirePageElements(cfg) {
    const lockForm = byId(cfg.lockFormId);
    const passInp = byId(cfg.passInputId);
    const eyeBtn = byId(cfg.passToggleId);
    const unlockBtn = byId(cfg.unlockBtnId);
    const lockBtn = byId(cfg.lockBtnId);

    if (eyeBtn && passInp && !eyeBtn._vqvAuthWired) {
      eyeBtn._vqvAuthWired = true;
      eyeBtn.addEventListener('click', function () {
        const show = passInp.type === 'password';
        passInp.type = show ? 'text' : 'password';
        eyeBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
        eyeBtn.textContent = show ? '🙈' : '👁';
      });
    }

    if (lockForm && passInp && !lockForm._vqvAuthWired) {
      lockForm._vqvAuthWired = true;
      lockForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (isSubmittingVerify) return;
        const password = passInp.value; // Exact string, NO .trim()
        if (!password) {
          showLockError('Vui lòng nhập mật khẩu để mở khóa.');
          passInp.focus();
          return;
        }
        if (window.location && window.location.protocol === 'file:') {
          showLockError('Không thể xác thực mật khẩu khi mở trực tiếp qua file://.');
          return;
        }

        isSubmittingVerify = true;
        const opSeq = ++authOpSeq;
        if (unlockBtn) unlockBtn.disabled = true;
        clearLockError();

        try {
          const resp = await fetch('/api/auth/verify', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              password: password,
              cdToken: readCdToken(),
              page: getCurrentPagePath(),
            }),
          });
          if (opSeq !== authOpSeq) return;

          let data = {};
          try { data = await resp.json(); } catch {}

          // Persist cdToken immediately on both 200 OK and 403 L2_COOLDOWN responses
          if (data && typeof data.cdToken === 'string' && data.cdToken) {
            saveCdToken(data.cdToken);
          }

          if (!resp.ok || !data.ok) {
            if (resp.status === 503 && !data.code) {
              data.code = 'SERVER_MISCONFIGURED';
            }
            if (passInp) passInp.disabled = false;
            if (unlockBtn) unlockBtn.disabled = false;
            showLockError(mapUnauthorizedMessage(data));
            passInp.focus();
            return;
          }

          if (isRequireMasterMode() && data.role !== 'master') {
            lockedWhileCookieActive = true;
            if (passInp) passInp.disabled = false;
            if (unlockBtn) unlockBtn.disabled = false;
            showLockError(mapUnauthorizedMessage({ code: 'MASTER_REQUIRED', message: data.message }));
            passInp.focus();
            return;
          }

          lockedWhileCookieActive = false;
          applyServerSession({
            authenticated: true,
            role: data.role,
            unlimited: Boolean(data.unlimited || data.role === 'master'),
            tierId: data.tierId || null,
            viewMin: data.viewMin || null,
            cooldownDays: data.cooldownDays || null,
            expiresAt: typeof data.expiresAt === 'number' ? data.expiresAt : null,
            nextAvailableAt: typeof data.nextAvailableAt === 'number' ? data.nextAvailableAt : null,
            pageAllowed: true,
            dictTabs: Array.isArray(data.dictTabs) ? data.dictTabs : sessionState.dictTabs,
            dictTabTiers: data.dictTabTiers && typeof data.dictTabTiers === 'object' ? data.dictTabTiers : sessionState.dictTabTiers,
            serverNow: data.serverNow,
          });
          broadcastAuthSync('login');
          enterUnlockedView();
        } catch {
          if (opSeq === authOpSeq) {
            showLockError('Không thể kết nối máy chủ xác thực. Vui lòng thử lại.');
          }
        } finally {
          isSubmittingVerify = false;
          if (passInp) passInp.disabled = false;
          if (unlockBtn) unlockBtn.disabled = false;
        }
      });
    }

    if (lockBtn && !lockBtn._vqvAuthWired) {
      lockBtn._vqvAuthWired = true;
      lockBtn.addEventListener('click', async function () {
        const opSeq = ++authOpSeq;
        try {
          await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({}),
          });
        } catch {}
        if (opSeq !== authOpSeq) return;
        enterLockedView('');
        broadcastAuthSync('logout');
      });
    }

    if (!globalListenersWired) {
      globalListenersWired = true;
      document.addEventListener('visibilitychange', function () {
        if (
          !document.hidden &&
          activeCfg &&
          (sessionState.authenticated || lockedWhileCookieActive)
        ) {
          refreshSessionFromServer();
        }
      });
      window.addEventListener('focus', function () {
        if (activeCfg && (sessionState.authenticated || lockedWhileCookieActive)) {
          refreshSessionFromServer();
        }
      });
      window.addEventListener('pageshow', function (e) {
        if (e && e.persisted && activeCfg) {
          if (isCheckingSession || isCheckingExpiry) {
            pendingSyncRefresh = true;
          } else {
            refreshSessionFromServer();
          }
        }
      });
      window.addEventListener('storage', function (e) {
        if (e && e.key === AUTH_SYNC_STORAGE_KEY && activeCfg) {
          if (isCheckingSession || isCheckingExpiry) {
            pendingSyncRefresh = true;
          } else {
            refreshSessionFromServer();
          }
        }
      });
    }
  }

  /**
   * Initialize shared auth lock controller for a protected page.
   */
  function init(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    activeCfg = Object.assign({}, cfg);
    ensureStyles();
    clearL2Mount();
    syncShieldForSession();
    wirePageElements(activeCfg);

    // Ensure workspace starts hidden & locked before server session resolves
    const wsEl = byId(activeCfg.workspaceId);
    const lockEl = byId(activeCfg.lockCardId);
    if (wsEl) wsEl.hidden = true;
    if (lockEl) lockEl.hidden = false;

    refreshSessionFromServer();
  }

  global.VQV_AUTH_LOCK = {
    init,
    handleUnauthorized,
    getSession,
    getDictTabs,
    getDictTabTiers,
    fetchMenuAcl,
    refreshSession: refreshSessionFromServer,
  };
})(typeof window !== 'undefined' ? window : globalThis);
