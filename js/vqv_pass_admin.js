/**
 * VUA QUÀ VIỆT — Admin Password & Menu Access Control Dashboard (/pass)
 * - Strictly requires verified Master session (`role === 'master'`) via VQV_AUTH_LOCK
 * - Manages 3 timed viewer tiers (t1, t2, t3: password, viewMin, cooldownDays)
 * - Manages per-menu-item ACL (free, t1, t2, t3; Master always allowed) across all 26 Menu items
 * - Zero hardcoded passwords or secrets in client source
 */
(function (global) {
  'use strict';

  const TIER_IDS = ['t1', 't2', 't3'];
  const TIER_DEFAULT_LABELS = {
    t1: 'Gói 1',
    t2: 'Gói 2',
    t3: 'Gói 3',
  };
  const BUILTIN_LOCKED_MENU_IDS = {
    'bi-kip-tu-vi': true,
    'kien-thuc-mat-truyen': true,
    'noi-truyen': true,
    'do-so-la-so': true,
    'do-so-tai-chinh': true,
    'do-so-12-cung': true,
  };

  let isUnlockedMaster = false;
  let isLoadingConfig = false;
  let isSavingConfig = false;
  let isResettingConfig = false;
  let isDirty = false;
  let loadAbortCtrl = null;

  let adminState = {
    tiers: [],
    menuItems: [],
    acl: {},
    updatedAt: null,
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTimestampVi(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return 'Đang dùng cấu hình mặc định ban đầu';
    try {
      const d = new Date(n);
      const pad = function (v) { return String(v).padStart(2, '0'); };
      return (
        'Cập nhật lúc ' +
        pad(d.getHours()) +
        ':' +
        pad(d.getMinutes()) +
        ':' +
        pad(d.getSeconds()) +
        ' — ' +
        pad(d.getDate()) +
        '/' +
        pad(d.getMonth() + 1) +
        '/' +
        d.getFullYear()
      );
    } catch (e) {
      return 'Đã cập nhật cấu hình';
    }
  }

  function formatMinutesShort(minVal) {
    const n = Number(minVal);
    if (!Number.isFinite(n) || n <= 0) return '?p';
    if (n >= 60 && n % 60 === 0) {
      return n + 'p (' + (n / 60) + 'h)';
    }
    return n + 'p';
  }

  function copyDirectText(text, onDone) {
    const val = String(text == null ? '' : text);
    if (!val) return;
    const fallback = function () {
      try {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, val.length);
        document.execCommand('copy');
        document.body.removeChild(ta);
        if (onDone) onDone(true);
      } catch (e) {
        if (onDone) onDone(false);
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(val).then(
        function () { if (onDone) onDone(true); },
        function () { fallback(); }
      );
    } else {
      fallback();
    }
  }

  function setDirty(flag, hintText) {
    isDirty = Boolean(flag);
    const pill = byId('pass-dirty-pill');
    if (pill) {
      pill.hidden = !isDirty;
      if (isDirty) {
        pill.textContent = hintText || '⚡ Có thay đổi chưa lưu';
      }
    }
  }

  function showFeedback(kind, message) {
    const box = byId('pass-feedback-banner');
    if (!box) return;
    if (!message) {
      box.hidden = true;
      box.textContent = '';
      box.className = 'pass-feedback';
      return;
    }
    box.className = 'pass-feedback ' + (kind === 'ok' ? 'is-ok' : kind === 'warn' ? 'is-warn' : 'is-err');
    box.textContent = message;
    box.hidden = false;
  }

  function updateL2NoticeBanner(l2SessionData) {
    const noteEl = byId('pass-l2-session-note');
    if (!noteEl) return;
    if (l2SessionData && l2SessionData.authenticated && l2SessionData.role && l2SessionData.role !== 'master') {
      const vm = Number(l2SessionData.viewMin) > 0 ? ' (' + l2SessionData.viewMin + ' phút)' : '';
      noteEl.textContent =
        'ℹ️ Bạn đang ở phiên xem tầng dưới' +
        vm +
        '. Phiên xem của bạn trên các trang khác vẫn được giữ nguyên; vui lòng nhập Mật khẩu Quản trị Cao Nhất bên dưới để mở bảng cài đặt.';
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
      noteEl.textContent = '';
    }
  }

  function clearWorkspaceState() {
    isUnlockedMaster = false;
    isDirty = false;
    if (loadAbortCtrl) {
      try { loadAbortCtrl.abort(); } catch (e) {}
      loadAbortCtrl = null;
    }
    adminState = {
      tiers: [],
      menuItems: [],
      acl: {},
      updatedAt: null,
    };
    const tiersGrid = byId('pass-tiers-grid');
    const mainBody = byId('pass-acl-main-list');
    const fullBody = byId('pass-acl-full-list');
    if (tiersGrid) tiersGrid.innerHTML = '';
    if (mainBody) mainBody.innerHTML = '';
    if (fullBody) fullBody.innerHTML = '';
    showFeedback('', '');
    setDirty(false);
    closeResetModal();
  }

  function normalizeTiersFromServer(rawTiers) {
    const byTierId = {};
    if (Array.isArray(rawTiers)) {
      rawTiers.forEach(function (t) {
        if (t && t.id) byTierId[String(t.id)] = t;
      });
    }
    return TIER_IDS.map(function (id, idx) {
      const src = byTierId[id] || {};
      const defaultMin = idx === 0 ? 5 : idx === 1 ? 15 : 60;
      const defaultCd = idx === 2 ? 1 : 2;
      return {
        id: id,
        label: src.label ? String(src.label) : TIER_DEFAULT_LABELS[id],
        password: typeof src.password === 'string' ? src.password : '',
        viewMin: Number(src.viewMin) > 0 ? Number(src.viewMin) : defaultMin,
        cooldownDays: Number(src.cooldownDays) > 0 ? Number(src.cooldownDays) : defaultCd,
      };
    });
  }

  function normalizeAclFromServer(menuItems, rawAcl) {
    const out = {};
    const src = rawAcl && typeof rawAcl === 'object' ? rawAcl : {};
    menuItems.forEach(function (item) {
      const id = String(item.id);
      const row = src[id] && typeof src[id] === 'object' ? src[id] : null;
      const defaultFree = !(item.hasBuiltInLockCard || BUILTIN_LOCKED_MENU_IDS[id]);
      out[id] = {
        free: row ? Boolean(row.free) : defaultFree,
        t1: row ? Boolean(row.t1) : true,
        t2: row ? Boolean(row.t2) : true,
        t3: row ? Boolean(row.t3) : true,
      };
    });
    return out;
  }

  function getTierViewMinDraft(tierId) {
    const inp = byId('pass-tier-min-' + tierId);
    if (inp) {
      const v = Number(inp.value);
      if (Number.isFinite(v) && v > 0) return v;
    }
    const found = adminState.tiers.find(function (t) { return t.id === tierId; });
    return found ? found.viewMin : 0;
  }

  function getTierCooldownDraft(tierId) {
    const inp = byId('pass-tier-cd-' + tierId);
    if (inp) {
      const v = Number(inp.value);
      if (Number.isFinite(v) && v > 0) return v;
    }
    const found = adminState.tiers.find(function (t) { return t.id === tierId; });
    return found ? found.cooldownDays : 0;
  }

  /**
   * Synchronize dynamic tier duration labels across tier card badges, desktop column headers, and mobile checkbox labels.
   */
  function syncTierHeaderLabels() {
    TIER_IDS.forEach(function (id) {
      const baseLbl = TIER_DEFAULT_LABELS[id];
      const vm = getTierViewMinDraft(id);
      const cd = getTierCooldownDraft(id);
      const colText = baseLbl + ' (' + (vm > 0 ? vm + 'p' : '?p') + ')';

      const summaryEl = byId('pass-tier-summary-' + id);
      if (summaryEl) {
        summaryEl.textContent =
          'Xem ' + formatMinutesShort(vm) + ' · Chờ ' + (cd > 0 ? cd : '?') + ' ngày';
      }

      document.querySelectorAll('[data-tier-col-label="' + id + '"]').forEach(function (el) {
        el.textContent = colText;
      });
    });
  }

  function computeRowAccessChip(entry) {
    if (entry.free) {
      return {
        cls: 'is-free',
        text: '🌐 Mọi người đều xem được',
      };
    }
    const allowedTiers = [];
    if (entry.t1) allowedTiers.push('Gói 1');
    if (entry.t2) allowedTiers.push('Gói 2');
    if (entry.t3) allowedTiers.push('Gói 3');
    if (allowedTiers.length === 3) {
      return {
        cls: 'is-locked',
        text: '🔐 Yêu cầu mật khẩu (Cả 3 Gói + Cao Cấp)',
      };
    }
    if (allowedTiers.length > 0) {
      return {
        cls: 'is-locked',
        text: '🔐 Mở cho: ' + allowedTiers.join(', ') + ' + Cao Cấp',
      };
    }
    return {
      cls: 'is-master-only',
      text: '👑 Chỉ Mật khẩu Cao Cấp xem được',
    };
  }

  function updateSingleRowChipDom(menuId) {
    const entry = adminState.acl[menuId];
    if (!entry) return;
    const chip = byId('pass-row-chip-' + menuId);
    const rowEl = byId('pass-acl-row-' + menuId);
    const info = computeRowAccessChip(entry);
    if (chip) {
      chip.className = 'pass-access-chip ' + info.cls;
      chip.textContent = info.text;
    }
    if (rowEl) {
      rowEl.classList.toggle('is-restricted-row', !entry.free);
    }
  }

  function updateSectionCounters() {
    const mainItems = adminState.menuItems.filter(function (m) { return m.group === 'main'; });
    const fullItems = adminState.menuItems.filter(function (m) { return m.group !== 'main'; });
    const countLocked = function (list) {
      return list.filter(function (m) {
        return adminState.acl[m.id] && !adminState.acl[m.id].free;
      }).length;
    };

    const mainMeta = byId('pass-main-group-meta');
    if (mainMeta) {
      const locked = countLocked(mainItems);
      mainMeta.textContent =
        mainItems.length + ' mục · ' + (mainItems.length - locked) + ' miễn phí, ' + locked + ' khóa mật khẩu';
    }
    const fullMeta = byId('pass-full-group-meta');
    if (fullMeta) {
      const locked = countLocked(fullItems);
      fullMeta.textContent =
        fullItems.length + ' mục · ' + (fullItems.length - locked) + ' miễn phí, ' + locked + ' khóa mật khẩu';
    }
  }

  function renderTierCards() {
    const grid = byId('pass-tiers-grid');
    if (!grid) return;

    grid.innerHTML = adminState.tiers
      .map(function (tier, idx) {
        const id = esc(tier.id);
        const title = esc(TIER_DEFAULT_LABELS[tier.id] || tier.label || ('Gói ' + (idx + 1)));
        return (
          '<article class="pass-tier-card" data-tier-id="' + id + '">' +
            '<div class="pass-tier-head">' +
              '<h3 class="pass-tier-title">🔑 ' + title + '</h3>' +
              '<span id="pass-tier-summary-' + id + '" class="pass-tier-pill"></span>' +
            '</div>' +
            '<div class="pass-field">' +
              '<label for="pass-tier-pw-' + id + '">Mật khẩu mở khóa ' + title + '</label>' +
              '<div class="pass-pw-row">' +
                '<div class="pass-pw-input-wrap">' +
                  '<input type="password" id="pass-tier-pw-' + id + '" class="pass-input pass-pw-input" ' +
                    'data-tier-pw="' + id + '" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" ' +
                    'maxlength="128" placeholder="Nhập mật khẩu gói...">' +
                  '<button type="button" class="pass-icon-btn" data-toggle-pw="' + id + '" ' +
                    'aria-label="Hiện hoặc ẩn mật khẩu ' + title + '" aria-pressed="false" title="Hiện / Ẩn mật khẩu">👁</button>' +
                '</div>' +
                '<button type="button" class="pass-copy-pw-btn" data-copy-pw="' + id + '" ' +
                  'aria-label="Sao chép mật khẩu ' + title + '">📋 Copy</button>' +
              '</div>' +
            '</div>' +
            '<div class="pass-tier-nums">' +
              '<div class="pass-field">' +
                '<label for="pass-tier-min-' + id + '">Số phút xem / lượt</label>' +
                '<input type="number" id="pass-tier-min-' + id + '" class="pass-input" ' +
                  'data-tier-min="' + id + '" min="1" max="14400" step="1" value="' + esc(tier.viewMin) + '">' +
              '</div>' +
              '<div class="pass-field">' +
                '<label for="pass-tier-cd-' + id + '">Số ngày chờ mở lại</label>' +
                '<input type="number" id="pass-tier-cd-' + id + '" class="pass-input" ' +
                  'data-tier-cd="' + id + '" min="0.01" max="365" step="any" value="' + esc(tier.cooldownDays) + '">' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    // Assign password values via DOM property so special characters never suffer HTML attribute edge cases
    adminState.tiers.forEach(function (tier) {
      const pwInp = byId('pass-tier-pw-' + tier.id);
      if (pwInp) pwInp.value = tier.password || '';
    });
  }

  function buildAclRowsHtml(items) {
    if (!items.length) {
      return '<div class="pass-empty-note">Không có mục menu nào trong nhóm này.</div>';
    }
    return items
      .map(function (item) {
        const id = String(item.id);
        const escId = esc(id);
        const entry = adminState.acl[id] || { free: false, t1: true, t2: true, t3: true };
        const chip = computeRowAccessChip(entry);
        const rowCls = 'pass-acl-row' + (!entry.free ? ' is-restricted-row' : '');

        return (
          '<div id="pass-acl-row-' + escId + '" class="' + rowCls + '" data-menu-id="' + escId + '">' +
            '<div class="pass-acl-item-info">' +
              '<div class="pass-acl-item-top">' +
                '<span class="pass-acl-item-label">' + esc(item.label) + '</span>' +
                '<code class="pass-acl-item-path">' + esc(item.path) + '</code>' +
              '</div>' +
              '<div class="pass-acl-item-sub">' +
                '<span id="pass-row-chip-' + escId + '" class="pass-access-chip ' + chip.cls + '">' +
                  esc(chip.text) +
                '</span>' +
              '</div>' +
            '</div>' +
            '<div class="pass-acl-checks">' +
              '<label class="pass-check-cell is-free-col">' +
                '<input type="checkbox" class="pass-checkbox" data-acl-menu="' + escId + '" data-acl-col="free"' +
                  (entry.free ? ' checked' : '') + ' aria-label="Mở miễn phí cho ' + esc(item.label) + '">' +
                '<span class="pass-check-mob-lbl">Mở Miễn Phí</span>' +
              '</label>' +
              '<label class="pass-check-cell">' +
                '<input type="checkbox" class="pass-checkbox" data-acl-menu="' + escId + '" data-acl-col="t1"' +
                  (entry.t1 ? ' checked' : '') + ' aria-label="Cấp quyền Gói 1 cho ' + esc(item.label) + '">' +
                '<span class="pass-check-mob-lbl" data-tier-col-label="t1">Gói 1</span>' +
              '</label>' +
              '<label class="pass-check-cell">' +
                '<input type="checkbox" class="pass-checkbox" data-acl-menu="' + escId + '" data-acl-col="t2"' +
                  (entry.t2 ? ' checked' : '') + ' aria-label="Cấp quyền Gói 2 cho ' + esc(item.label) + '">' +
                '<span class="pass-check-mob-lbl" data-tier-col-label="t2">Gói 2</span>' +
              '</label>' +
              '<label class="pass-check-cell">' +
                '<input type="checkbox" class="pass-checkbox" data-acl-menu="' + escId + '" data-acl-col="t3"' +
                  (entry.t3 ? ' checked' : '') + ' aria-label="Cấp quyền Gói 3 cho ' + esc(item.label) + '">' +
                '<span class="pass-check-mob-lbl" data-tier-col-label="t3">Gói 3</span>' +
              '</label>' +
              '<div class="pass-master-col-cell">' +
                '<span class="pass-master-fixed-pill">👑 Cao Cấp: Luôn xem</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderAclTables() {
    const mainListEl = byId('pass-acl-main-list');
    const fullListEl = byId('pass-acl-full-list');
    const mainItems = adminState.menuItems.filter(function (m) { return m.group === 'main'; });
    const fullItems = adminState.menuItems.filter(function (m) { return m.group !== 'main'; });

    if (mainListEl) mainListEl.innerHTML = buildAclRowsHtml(mainItems);
    if (fullListEl) fullListEl.innerHTML = buildAclRowsHtml(fullItems);
    syncTierHeaderLabels();
    updateSectionCounters();
  }

  function syncCheckboxesFromState() {
    document.querySelectorAll('input.pass-checkbox[data-acl-menu]').forEach(function (cb) {
      const menuId = cb.getAttribute('data-acl-menu');
      const col = cb.getAttribute('data-acl-col');
      const entry = adminState.acl[menuId];
      if (entry && col && col in entry) {
        cb.checked = Boolean(entry[col]);
      }
    });
    adminState.menuItems.forEach(function (item) {
      updateSingleRowChipDom(item.id);
    });
    updateSectionCounters();
  }

  function renderFullDashboard() {
    const updatedEl = byId('pass-updated-at');
    if (updatedEl) {
      updatedEl.textContent = formatTimestampVi(adminState.updatedAt);
    }
    renderTierCards();
    renderAclTables();
  }

  function applyConfigPayload(data) {
    if (Array.isArray(data.menuItems) && data.menuItems.length > 0) {
      adminState.menuItems = data.menuItems.slice();
    }
    adminState.tiers = normalizeTiersFromServer(data.tiers);
    adminState.acl = normalizeAclFromServer(adminState.menuItems, data.acl);
    adminState.updatedAt = typeof data.updatedAt === 'number' ? data.updatedAt : null;
    renderFullDashboard();
    setDirty(false);
  }

  async function loadAdminConfig() {
    if (!isUnlockedMaster || isLoadingConfig) return;
    isLoadingConfig = true;
    if (loadAbortCtrl) {
      try { loadAbortCtrl.abort(); } catch (e) {}
    }
    loadAbortCtrl = typeof AbortController === 'function' ? new AbortController() : null;

    const loadingEl = byId('pass-loading-box');
    const contentEl = byId('pass-dashboard-body');
    if (loadingEl) loadingEl.hidden = false;
    if (contentEl) contentEl.hidden = true;
    showFeedback('', '');

    try {
      const resp = await fetch('/api/admin/config', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
        signal: loadAbortCtrl ? loadAbortCtrl.signal : undefined,
      });
      let data = {};
      try { data = await resp.json(); } catch (e) {}

      if (resp.status === 401 || resp.status === 403) {
        if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.handleUnauthorized === 'function') {
          global.VQV_AUTH_LOCK.handleUnauthorized(data);
        }
        return;
      }

      if (!resp.ok || !data.ok) {
        showFeedback('err', (data && data.message) || 'Không thể tải cấu hình phân quyền từ máy chủ.');
        return;
      }

      applyConfigPayload(data);
      if (contentEl) contentEl.hidden = false;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      showFeedback('err', 'Lỗi kết nối máy chủ khi tải bảng cấu hình quản trị.');
    } finally {
      isLoadingConfig = false;
      if (loadingEl) loadingEl.hidden = true;
    }
  }

  function collectAndValidatePayload() {
    const tiersOut = [];
    const seenPasswords = Object.create(null);

    for (let i = 0; i < TIER_IDS.length; i++) {
      const id = TIER_IDS[i];
      const lbl = TIER_DEFAULT_LABELS[id];
      const pwInp = byId('pass-tier-pw-' + id);
      const minInp = byId('pass-tier-min-' + id);
      const cdInp = byId('pass-tier-cd-' + id);

      const password = pwInp ? String(pwInp.value) : '';
      if (!password || !password.trim()) {
        if (pwInp) pwInp.focus();
        return { error: 'Mật khẩu của ' + lbl + ' không được để trống.' };
      }
      if (seenPasswords[password]) {
        if (pwInp) pwInp.focus();
        return {
          error:
            'Mật khẩu của ' +
            lbl +
            ' đang trùng với ' +
            seenPasswords[password] +
            '. Vui lòng đặt 3 mật khẩu khác nhau.',
        };
      }
      seenPasswords[password] = lbl;

      const viewMin = minInp ? Number(minInp.value) : NaN;
      if (!Number.isFinite(viewMin) || viewMin < 1 || viewMin > 14400) {
        if (minInp) minInp.focus();
        return {
          error: 'Số phút xem của ' + lbl + ' phải nằm trong khoảng từ 1 đến 14400 phút.',
        };
      }

      const cooldownDays = cdInp ? Number(cdInp.value) : NaN;
      if (!Number.isFinite(cooldownDays) || cooldownDays < 0.01 || cooldownDays > 365) {
        if (cdInp) cdInp.focus();
        return {
          error: 'Số ngày chờ mở lại của ' + lbl + ' phải nằm trong khoảng từ 0.01 đến 365 ngày.',
        };
      }

      tiersOut.push({
        id: id,
        password: password,
        viewMin: Math.round(viewMin),
        cooldownDays: Number(cooldownDays),
      });
    }

    const aclOut = {};
    adminState.menuItems.forEach(function (item) {
      const id = String(item.id);
      const cur = adminState.acl[id] || { free: false, t1: true, t2: true, t3: true };
      aclOut[id] = {
        free: Boolean(cur.free),
        t1: Boolean(cur.t1),
        t2: Boolean(cur.t2),
        t3: Boolean(cur.t3),
      };
    });

    return {
      payload: {
        tiers: tiersOut,
        acl: aclOut,
      },
    };
  }

  async function handleSaveConfig() {
    if (!isUnlockedMaster || isSavingConfig || isResettingConfig) return;
    const check = collectAndValidatePayload();
    if (check.error) {
      showFeedback('err', '⚠️ ' + check.error);
      return;
    }

    isSavingConfig = true;
    const saveBtn = byId('pass-save-btn');
    const saveTopBtn = byId('pass-save-top-btn');
    if (saveBtn) saveBtn.disabled = true;
    if (saveTopBtn) saveTopBtn.disabled = true;
    showFeedback('', '');

    try {
      const resp = await fetch('/api/admin/config', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.payload),
      });
      let data = {};
      try { data = await resp.json(); } catch (e) {}

      if (resp.status === 401 || resp.status === 403) {
        if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.handleUnauthorized === 'function') {
          global.VQV_AUTH_LOCK.handleUnauthorized(data);
        }
        return;
      }

      if (!resp.ok || !data.ok) {
        showFeedback(
          'err',
          '⚠️ ' + ((data && data.message) || 'Không thể lưu cấu hình. Vui lòng kiểm tra lại thông tin.')
        );
        return;
      }

      applyConfigPayload(data);
      const stamp = formatTimestampVi(data.updatedAt || Date.now());
      showFeedback('ok', '✅ Đã lưu & áp dụng phân quyền thành công trên toàn website! (' + stamp + ')');
      if (typeof global.showToast === 'function') {
        global.showToast('Đã lưu & áp dụng cấu hình lên web!');
      }
    } catch (e) {
      showFeedback('err', '⚠️ Lỗi kết nối máy chủ khi lưu cấu hình. Vui lòng thử lại.');
    } finally {
      isSavingConfig = false;
      if (saveBtn) saveBtn.disabled = false;
      if (saveTopBtn) saveTopBtn.disabled = false;
    }
  }

  function openResetModal() {
    const modal = byId('pass-reset-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    const confirmBtn = byId('pass-reset-confirm-btn');
    if (confirmBtn) confirmBtn.focus();
  }

  function closeResetModal() {
    const modal = byId('pass-reset-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  async function handleConfirmReset() {
    if (!isUnlockedMaster || isResettingConfig || isSavingConfig) return;
    isResettingConfig = true;
    const confirmBtn = byId('pass-reset-confirm-btn');
    const resetBtn = byId('pass-reset-btn');
    if (confirmBtn) confirmBtn.disabled = true;
    if (resetBtn) resetBtn.disabled = true;

    try {
      const resp = await fetch('/api/admin/reset', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      let data = {};
      try { data = await resp.json(); } catch (e) {}

      closeResetModal();

      if (resp.status === 401 || resp.status === 403) {
        if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.handleUnauthorized === 'function') {
          global.VQV_AUTH_LOCK.handleUnauthorized(data);
        }
        return;
      }

      if (!resp.ok || !data.ok) {
        showFeedback('err', '⚠️ ' + ((data && data.message) || 'Không thể khôi phục cấu hình mặc định.'));
        return;
      }

      applyConfigPayload(data);
      showFeedback(
        'ok',
        '✅ Đã khôi phục cấu hình mặc định gốc thành công! (' +
          formatTimestampVi(data.updatedAt || data.serverNow || Date.now()) +
          ')'
      );
      if (typeof global.showToast === 'function') {
        global.showToast('Đã khôi phục cấu hình mặc định gốc!');
      }
    } catch (e) {
      closeResetModal();
      showFeedback('err', '⚠️ Lỗi kết nối máy chủ khi khôi phục mặc định.');
    } finally {
      isResettingConfig = false;
      if (confirmBtn) confirmBtn.disabled = false;
      if (resetBtn) resetBtn.disabled = false;
    }
  }

  function wireDashboardEvents() {
    const ws = byId('pass-workspace');
    if (!ws || ws._vqvPassAdminWired) return;
    ws._vqvPassAdminWired = true;

    // Delegated clicks inside workspace (eye toggle, copy password, quick presets, save, reset)
    ws.addEventListener('click', function (e) {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const toggleBtn = target.closest('[data-toggle-pw]');
      if (toggleBtn) {
        const tierId = toggleBtn.getAttribute('data-toggle-pw');
        const inp = byId('pass-tier-pw-' + tierId);
        if (inp) {
          const show = inp.type === 'password';
          inp.type = show ? 'text' : 'password';
          toggleBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
          toggleBtn.textContent = show ? '🙈' : '👁';
        }
        return;
      }

      const copyBtn = target.closest('[data-copy-pw]');
      if (copyBtn) {
        const tierId = copyBtn.getAttribute('data-copy-pw');
        const inp = byId('pass-tier-pw-' + tierId);
        const val = inp ? inp.value : '';
        if (!val) {
          showFeedback('warn', 'Ô mật khẩu đang trống, chưa có nội dung để sao chép.');
          return;
        }
        copyDirectText(val, function (ok) {
          if (!ok) return;
          const orig = copyBtn.textContent;
          copyBtn.textContent = '✓ Đã chép';
          setTimeout(function () { copyBtn.textContent = orig; }, 1600);
          if (typeof global.showToast === 'function') {
            global.showToast('Đã sao chép mật khẩu ' + (TIER_DEFAULT_LABELS[tierId] || '') + '!');
          }
        });
        return;
      }

      if (target.closest('#pass-btn-preset-default')) {
        adminState.menuItems.forEach(function (item) {
          const id = String(item.id);
          const isBuiltInLocked = Boolean(item.hasBuiltInLockCard || BUILTIN_LOCKED_MENU_IDS[id]);
          adminState.acl[id] = {
            free: !isBuiltInLocked,
            t1: true,
            t2: true,
            t3: true,
          };
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã chọn mẫu mặc định chuẩn — Bấm "Lưu & Áp Dụng" để kích hoạt');
        showFeedback('warn', 'Đã đặt tích chọn theo mẫu mặc định chuẩn (20 mục miễn phí, 6 mục chuyên sâu khóa mật khẩu). Hãy bấm "💾 Lưu & Áp Dụng Ngay Lên Web" để lưu.');
        return;
      }

      if (target.closest('#pass-btn-all-t3')) {
        adminState.menuItems.forEach(function (item) {
          const id = String(item.id);
          if (!adminState.acl[id]) {
            adminState.acl[id] = { free: false, t1: true, t2: true, t3: true };
          } else {
            adminState.acl[id].t3 = true;
          }
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã tích tất cả Gói 3 — Bấm "Lưu & Áp Dụng" để kích hoạt');
        return;
      }

      if (target.closest('#pass-btn-lock-full')) {
        adminState.menuItems.forEach(function (item) {
          if (item.group !== 'main') {
            const id = String(item.id);
            if (!adminState.acl[id]) {
              adminState.acl[id] = { free: false, t1: true, t2: true, t3: true };
            } else {
              adminState.acl[id].free = false;
            }
          }
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã bỏ miễn phí toàn bộ Menu Đầy Đủ — Bấm "Lưu & Áp Dụng"');
        showFeedback('warn', 'Đã bỏ tích "Mở Miễn Phí" cho tất cả mục trong Menu Đầy Đủ. Hãy bấm "💾 Lưu & Áp Dụng Ngay Lên Web" để áp dụng.');
        return;
      }

      if (target.closest('#pass-save-btn') || target.closest('#pass-save-top-btn')) {
        handleSaveConfig();
        return;
      }

      if (target.closest('#pass-reset-btn')) {
        openResetModal();
      }
    });

    // Live updates when editing tier passwords / minutes / cooldowns
    ws.addEventListener('input', function (e) {
      const t = e.target;
      if (!t) return;
      if (
        t.hasAttribute('data-tier-pw') ||
        t.hasAttribute('data-tier-min') ||
        t.hasAttribute('data-tier-cd')
      ) {
        syncTierHeaderLabels();
        setDirty(true);
      }
    });

    // Checkbox ACL toggles
    ws.addEventListener('change', function (e) {
      const t = e.target;
      if (!t || !t.classList || !t.classList.contains('pass-checkbox')) return;
      const menuId = t.getAttribute('data-acl-menu');
      const col = t.getAttribute('data-acl-col');
      if (!menuId || !col) return;
      if (!adminState.acl[menuId]) {
        adminState.acl[menuId] = { free: false, t1: true, t2: true, t3: true };
      }
      adminState.acl[menuId][col] = Boolean(t.checked);
      updateSingleRowChipDom(menuId);
      updateSectionCounters();
      setDirty(true);
    });

    // Reset confirmation modal buttons & Escape key
    const modal = byId('pass-reset-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal || (e.target && e.target.closest && e.target.closest('[data-close-reset-modal]'))) {
          closeResetModal();
        } else if (e.target && e.target.closest && e.target.closest('#pass-reset-confirm-btn')) {
          handleConfirmReset();
        }
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const m = byId('pass-reset-modal');
        if (m && !m.hidden) closeResetModal();
      }
    });
  }

  let authInitialized = false;
  function initPassAdmin() {
    if (authInitialized) return true;
    if (!global.VQV_AUTH_LOCK || typeof global.VQV_AUTH_LOCK.init !== 'function') {
      return false;
    }
    authInitialized = true;
    wireDashboardEvents();

    global.VQV_AUTH_LOCK.init({
      pageKey: 'pass-admin',
      pagePath: '/pass',
      requireMaster: true,
      lockCardId: 'pass-lock-card',
      lockFormId: 'pass-lock-form',
      passInputId: 'pass-pass-input',
      passToggleId: 'pass-pass-toggle',
      unlockBtnId: 'pass-unlock-btn',
      errorBoxId: 'pass-pass-error',
      workspaceId: 'pass-workspace',
      lockBtnId: 'pass-lock-btn',
      l2MountId: 'pass-l2-mount',
      statusBarId: 'pass-auth-status',
      onNonMasterSession: function (data) {
        updateL2NoticeBanner(data);
      },
      onUnlock: function (sess) {
        if (!sess || sess.role !== 'master') return;
        isUnlockedMaster = true;
        updateL2NoticeBanner(null);
        loadAdminConfig();
      },
      onLock: function () {
        clearWorkspaceState();
      },
    });
    return true;
  }

  function boot() {
    if (initPassAdmin()) return;
    let attempts = 0;
    const timer = setInterval(function () {
      attempts++;
      if (initPassAdmin() || attempts >= 60) {
        clearInterval(timer);
      }
    }, 50);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
