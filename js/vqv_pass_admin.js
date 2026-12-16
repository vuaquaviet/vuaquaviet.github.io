/**
 * TỬ VI ĐỜI SỐNG — Admin Password & Menu Access Control Dashboard (/pass)
 * - Strictly requires verified Master session (`role === 'master'`) via VQV_AUTH_LOCK
 * - Manages 3 timed viewer tiers (t1, t2, t3: password, viewMin, cooldownDays)
 * - Manages per-menu-item ACL (free/t1/t2/t3 boolean + 0..100 percent for all 4 columns; Master always allowed) across all 26 Menu items
 * - Zero hardcoded passwords or secrets in client source
 */
(function (global) {
  'use strict';

  const TIER_IDS = ['t1', 't2', 't3'];
  const DEFAULT_GROUP_LINK_URL = 'https://zalo.me/g/cmjdtd074';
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
  const DICT_MENU_ID = 'tu-dien-tu-vi';
  const DICT_COLS = ['free', 't1', 't2', 't3'];
  const ACL_COLS = ['free', 't1', 't2', 't3'];
  const ACL_PCT_KEYS = {
    free: 'freePercent',
    t1: 't1Percent',
    t2: 't2Percent',
    t3: 't3Percent',
  };
  const ACL_COL_LABELS = {
    free: 'Mở Miễn Phí',
    t1: 'Gói 1',
    t2: 'Gói 2',
    t3: 'Gói 3',
  };
  const DEFAULT_DICT_TAB_ITEMS = [
    { id: 's', label: 'Tra Cứu 2 Chiều' },
    { id: 't', label: 'Chọn Nhanh Theo Sao' },
    { id: 'b', label: 'Duyệt Bửu Đình A–P' },
    { id: 'bp', label: 'Từ Điển Bắc Phái' },
  ];

  let isUnlockedMaster = false;
  let isLoadingConfig = false;
  let isSavingConfig = false;
  let isResettingConfig = false;
  let isDirty = false;
  let loadAbortCtrl = null;

  let adminState = {
    tiers: [],
    menuItems: [],
    dictTabItems: DEFAULT_DICT_TAB_ITEMS.slice(),
    acl: {},
    groupLinkUrl: DEFAULT_GROUP_LINK_URL,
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
      dictTabItems: DEFAULT_DICT_TAB_ITEMS.slice(),
      acl: {},
      groupLinkUrl: DEFAULT_GROUP_LINK_URL,
      updatedAt: null,
    };
    const tiersGrid = byId('pass-tiers-grid');
    const mainBody = byId('pass-acl-main-list');
    const fullBody = byId('pass-acl-full-list');
    const groupLinkInp = byId('pass-group-link-input');
    if (tiersGrid) tiersGrid.innerHTML = '';
    if (mainBody) mainBody.innerHTML = '';
    if (fullBody) fullBody.innerHTML = '';
    if (groupLinkInp) groupLinkInp.value = DEFAULT_GROUP_LINK_URL;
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

  function normalizeDictTabsFromServer(rawDictTabs) {
    const src = rawDictTabs && typeof rawDictTabs === 'object' && !Array.isArray(rawDictTabs) ? rawDictTabs : null;
    const out = {};
    DICT_COLS.forEach(function (col) {
      const colSrc = src && src[col] && typeof src[col] === 'object' ? src[col] : null;
      const flags = {};
      DEFAULT_DICT_TAB_ITEMS.forEach(function (tab) {
        flags[tab.id] = colSrc && colSrc[tab.id] !== undefined ? Boolean(colSrc[tab.id]) : true;
      });
      out[col] = flags;
    });
    return out;
  }

  function normalizePercent(rawVal, fallbackBool) {
    if (rawVal !== undefined && rawVal !== null && rawVal !== '') {
      const n = Number(rawVal);
      if (Number.isFinite(n)) {
        return Math.max(0, Math.min(100, Math.round(n)));
      }
    }
    return fallbackBool ? 100 : 0;
  }

  function createDefaultAclEntry(defaultFree) {
    return {
      free: Boolean(defaultFree),
      freePercent: defaultFree ? 100 : 0,
      t1: true,
      t1Percent: 100,
      t2: true,
      t2Percent: 100,
      t3: true,
      t3Percent: 100,
    };
  }

  function normalizeAclFromServer(menuItems, rawAcl) {
    const out = {};
    const src = rawAcl && typeof rawAcl === 'object' ? rawAcl : {};
    menuItems.forEach(function (item) {
      const id = String(item.id);
      const row = src[id] && typeof src[id] === 'object' ? src[id] : null;
      const defaultFree = !(item.hasBuiltInLockCard || BUILTIN_LOCKED_MENU_IDS[id]);
      const entry = {};

      ACL_COLS.forEach(function (col) {
        const pctKey = ACL_PCT_KEYS[col];
        const defaultBool = col === 'free' ? defaultFree : true;
        const fallbackBool = row && row[col] !== undefined ? Boolean(row[col]) : defaultBool;
        const hasRawPct =
          row &&
          row[pctKey] !== undefined &&
          row[pctKey] !== null &&
          row[pctKey] !== '' &&
          Number.isFinite(Number(row[pctKey]));
        const pctVal = hasRawPct
          ? normalizePercent(row[pctKey], fallbackBool)
          : (fallbackBool ? 100 : 0);
        entry[pctKey] = pctVal;
        entry[col] = hasRawPct ? pctVal > 0 : fallbackBool;
      });

      if (id === DICT_MENU_ID) {
        entry.dictTabs = normalizeDictTabsFromServer(row && row.dictTabs);
      }
      out[id] = entry;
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

  function hasAnyRestrictedDictTab(entry) {
    if (!entry || !entry.dictTabs) return false;
    for (let c = 0; c < DICT_COLS.length; c++) {
      const col = DICT_COLS[c];
      const colFlags = entry.dictTabs[col];
      if (!colFlags) continue;
      for (let t = 0; t < DEFAULT_DICT_TAB_ITEMS.length; t++) {
        if (colFlags[DEFAULT_DICT_TAB_ITEMS[t].id] === false) return true;
      }
    }
    return false;
  }

  function formatTierSummary(t1Pct, t2Pct, t3Pct) {
    const active = [];
    if (t1Pct > 0) active.push({ label: 'Gói 1', pct: t1Pct });
    if (t2Pct > 0) active.push({ label: 'Gói 2', pct: t2Pct });
    if (t3Pct > 0) active.push({ label: 'Gói 3', pct: t3Pct });
    if (!active.length) return '';
    const hasPartial = active.some(function (t) { return t.pct < 100; });
    if (!hasPartial && active.length === 3) return 'Cả 3 Gói';
    if (!hasPartial) {
      return active.map(function (t) { return t.label; }).join(', ');
    }
    return active.map(function (t) { return t.label + ' (' + t.pct + '%)'; }).join(', ');
  }

  function computeRowAccessChip(entry) {
    const suffix = hasAnyRestrictedDictTab(entry) ? ' · Có tab khóa 🔒' : '';
    const freePct = normalizePercent(entry.freePercent, entry.free);
    const t1Pct = normalizePercent(entry.t1Percent, entry.t1);
    const t2Pct = normalizePercent(entry.t2Percent, entry.t2);
    const t3Pct = normalizePercent(entry.t3Percent, entry.t3);

    if (freePct === 100) {
      return {
        cls: 'is-free',
        text: '🌐 Công Khai 100%' + suffix,
      };
    }

    const tierSummary = formatTierSummary(t1Pct, t2Pct, t3Pct);
    const allTiersFull = t1Pct === 100 && t2Pct === 100 && t3Pct === 100;

    if (freePct >= 1 && freePct <= 99) {
      if (allTiersFull) {
        return {
          cls: 'is-partial',
          text: '🌓 Miễn phí ' + freePct + '% • Quá ' + freePct + '% cần Pass' + suffix,
        };
      }
      if (!tierSummary) {
        return {
          cls: 'is-partial',
          text: '🌓 Miễn phí ' + freePct + '% • Chỉ Cao Cấp mở 100%' + suffix,
        };
      }
      return {
        cls: 'is-partial',
        text: '🌓 Miễn phí ' + freePct + '% • ' + tierSummary + suffix,
      };
    }

    if (!tierSummary) {
      return {
        cls: 'is-master-only',
        text: '👑 Chỉ Cao Cấp' + suffix,
      };
    }
    if (allTiersFull) {
      return {
        cls: 'is-locked',
        text: '🔐 Khóa 0% • Cả 3 Gói + Cao Cấp' + suffix,
      };
    }
    return {
      cls: 'is-locked',
      text: '🔐 Khóa 0% • ' + tierSummary + ' + Cao Cấp' + suffix,
    };
  }

  function computeDictTabChip(tabId) {
    const parent = adminState.acl[DICT_MENU_ID];
    const dictTabs = normalizeDictTabsFromServer(parent && parent.dictTabs);
    const enabledIn = [];
    const colNames = { free: 'Miễn phí', t1: 'Gói 1', t2: 'Gói 2', t3: 'Gói 3' };
    DICT_COLS.forEach(function (col) {
      if (dictTabs[col] && dictTabs[col][tabId] !== false) {
        enabledIn.push(colNames[col]);
      }
    });
    if (enabledIn.length === 4) {
      return { cls: 'is-all', text: 'Mở tự do ở cả 4 nhóm + Cao Cấp' };
    }
    if (enabledIn.length === 0) {
      return { cls: 'is-none', text: '🔒 Cần Mật khẩu Cao Cấp để mở tab này' };
    }
    return { cls: 'is-partial', text: 'Mở sẵn: ' + enabledIn.join(', ') + ' (nhóm khác hiện 🔒)' };
  }

  function updateDictSubPanelDom() {
    const parent = adminState.acl[DICT_MENU_ID];
    const dictTabs = normalizeDictTabsFromServer(parent && parent.dictTabs);
    const tabItems = adminState.dictTabItems && adminState.dictTabItems.length
      ? adminState.dictTabItems
      : DEFAULT_DICT_TAB_ITEMS;

    tabItems.forEach(function (tab) {
      const chip = byId('pass-dicttab-chip-' + tab.id);
      if (chip) {
        const info = computeDictTabChip(tab.id);
        chip.className = 'pass-subacl-chip ' + info.cls;
        chip.textContent = info.text;
      }
    });

    DICT_COLS.forEach(function (col) {
      const parentOn = parent ? Boolean(parent[col]) : true;
      document.querySelectorAll('.pass-sub-check-cell[data-dict-parent-col="' + col + '"]').forEach(function (cell) {
        cell.classList.toggle('is-parent-off', !parentOn);
      });
    });

    document.querySelectorAll('input.pass-sub-checkbox[data-dict-tab]').forEach(function (cb) {
      const tabId = cb.getAttribute('data-dict-tab');
      const col = cb.getAttribute('data-dict-col');
      if (tabId && col && dictTabs[col] && tabId in dictTabs[col]) {
        cb.checked = Boolean(dictTabs[col][tabId]);
      }
    });
  }

  function isEntryRestricted(entry) {
    if (!entry) return true;
    for (let i = 0; i < ACL_COLS.length; i++) {
      const col = ACL_COLS[i];
      if (normalizePercent(entry[ACL_PCT_KEYS[col]], entry[col]) < 100) return true;
    }
    return false;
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
      rowEl.classList.toggle('is-restricted-row', isEntryRestricted(entry));
    }
  }

  function updateSectionCounters() {
    const mainItems = adminState.menuItems.filter(function (m) { return m.group === 'main'; });
    const fullItems = adminState.menuItems.filter(function (m) { return m.group !== 'main'; });
    const summarizeList = function (list) {
      let fullFree = 0;
      let partial = 0;
      let locked = 0;
      list.forEach(function (m) {
        const entry = adminState.acl[m.id];
        const pct = entry ? normalizePercent(entry.freePercent, entry.free) : 0;
        if (pct === 100) fullFree++;
        else if (pct > 0) partial++;
        else locked++;
      });
      const base = list.length + ' mục · ' + fullFree + ' mở 100%';
      return partial > 0
        ? base + ', ' + partial + ' mở một phần, ' + locked + ' khóa 0%'
        : base + ', ' + locked + ' khóa 0%';
    };

    const mainMeta = byId('pass-main-group-meta');
    if (mainMeta) {
      mainMeta.textContent = summarizeList(mainItems);
    }
    const fullMeta = byId('pass-full-group-meta');
    if (fullMeta) {
      fullMeta.textContent = summarizeList(fullItems);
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

  function buildDictTabsSubPanelHtml() {
    const parent = adminState.acl[DICT_MENU_ID] || { free: true, t1: true, t2: true, t3: true };
    const dictTabs = normalizeDictTabsFromServer(parent.dictTabs);
    const tabItems = adminState.dictTabItems && adminState.dictTabItems.length
      ? adminState.dictTabItems
      : DEFAULT_DICT_TAB_ITEMS;

    const rowsHtml = tabItems.map(function (tab) {
      const tid = esc(tab.id);
      const tlabel = esc(tab.label);
      const chip = computeDictTabChip(tab.id);
      const cellsHtml = DICT_COLS.map(function (col) {
        const checked = dictTabs[col] && dictTabs[col][tab.id] !== false;
        const parentOff = !parent[col];
        const colMob = col === 'free'
          ? '<span class="pass-check-mob-lbl">Mở Miễn Phí</span>'
          : '<span class="pass-check-mob-lbl" data-tier-col-label="' + col + '">' + esc(TIER_DEFAULT_LABELS[col]) + '</span>';
        const ariaCol = col === 'free' ? 'Mở Miễn Phí' : TIER_DEFAULT_LABELS[col];
        return (
          '<label class="pass-check-cell pass-sub-check-cell' + (parentOff ? ' is-parent-off' : '') + '" data-dict-parent-col="' + col + '">' +
            '<input type="checkbox" class="pass-sub-checkbox" data-dict-tab="' + tid + '" data-dict-col="' + col + '"' +
              (checked ? ' checked' : '') + ' aria-label="Hiển thị tab ' + tlabel + ' cho ' + esc(ariaCol) + '">' +
            colMob +
          '</label>'
        );
      }).join('');

      return (
        '<div class="pass-subacl-row" data-dict-tab-row="' + tid + '">' +
          '<div class="pass-subacl-info">' +
            '<div class="pass-subacl-title-line">' +
              '<span class="pass-subacl-arrow" aria-hidden="true">↳</span>' +
              '<span class="pass-subacl-label">' + tlabel + '</span>' +
            '</div>' +
            '<span id="pass-dicttab-chip-' + tid + '" class="pass-subacl-chip ' + chip.cls + '">' + esc(chip.text) + '</span>' +
          '</div>' +
          '<div class="pass-acl-checks pass-subacl-checks">' +
            cellsHtml +
            '<div class="pass-master-col-cell">' +
              '<span class="pass-subacl-master-pill">👑 Luôn xem</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div id="pass-dict-tabs-subpanel" class="pass-subacl-wrap" aria-label="Phân quyền chi tiết 4 chế độ Từ Điển Tử Vi">' +
        '<div class="pass-subacl-head">' +
          '<span>📖 Phân quyền chi tiết 4 tab trong <b>Từ Điển Tử Vi</b> (mặc định tích đủ 4; bỏ tích tab nào sẽ hiển thị khóa 🔒 (yêu cầu nhập Pass) ở tab đó với nhóm tương ứng)</span>' +
        '</div>' +
        rowsHtml +
      '</div>'
    );
  }

  function buildAclRowsHtml(items) {
    if (!items.length) {
      return '<div class="pass-empty-note">Không có mục menu nào trong nhóm này.</div>';
    }
    return items
      .map(function (item) {
        const id = String(item.id);
        const escId = esc(id);
        const entry = adminState.acl[id] || createDefaultAclEntry(false);
        const chip = computeRowAccessChip(entry);
        const rowCls = 'pass-acl-row' + (isEntryRestricted(entry) ? ' is-restricted-row' : '');

        const tierCellsHtml = ACL_COLS.map(function (col) {
          const pctKey = ACL_PCT_KEYS[col];
          const pctVal = normalizePercent(entry[pctKey], entry[col]);
          const isChecked = pctVal > 0;
          const colLabel = ACL_COL_LABELS[col];
          const mobLabelHtml = col === 'free'
            ? '<span class="pass-check-mob-lbl">Mở Miễn Phí (% Mở)</span>'
            : '<span class="pass-check-mob-lbl"><span data-tier-col-label="' + col + '">' + esc(colLabel) + '</span> (% Mở)</span>';

          return (
            '<div class="pass-check-cell pass-tier-cell' + (col === 'free' ? ' is-free-col' : '') + '">' +
              '<div class="pass-tier-ctl">' +
                '<input type="checkbox" class="pass-checkbox" data-acl-menu="' + escId + '" data-acl-col="' + col + '"' +
                  (isChecked ? ' checked' : '') + ' aria-label="Cấp quyền ' + esc(colLabel) + ' cho ' + esc(item.label) + '">' +
                '<span class="pass-pct-wrap">' +
                  '<input type="number" min="0" max="100" step="1" inputmode="numeric" class="pass-pct-input" ' +
                    'data-acl-pct="' + escId + '" data-acl-tier="' + col + '" value="' + pctVal + '" ' +
                    'aria-label="Phần trăm mở ' + esc(colLabel) + ' cho ' + esc(item.label) + '">' +
                  '<span class="pass-pct-unit" aria-hidden="true">%</span>' +
                '</span>' +
              '</div>' +
              mobLabelHtml +
            '</div>'
          );
        }).join('');

        const rowHtml = (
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
              tierCellsHtml +
              '<div class="pass-master-col-cell">' +
                '<span class="pass-master-fixed-pill">👑 Cao Cấp: Luôn xem</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );

        return id === DICT_MENU_ID ? (rowHtml + buildDictTabsSubPanelHtml()) : rowHtml;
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
    document.querySelectorAll('input.pass-pct-input[data-acl-pct]').forEach(function (inp) {
      const menuId = inp.getAttribute('data-acl-pct');
      const col = inp.getAttribute('data-acl-tier') || 'free';
      const entry = adminState.acl[menuId];
      const pctKey = ACL_PCT_KEYS[col];
      if (entry && pctKey) {
        inp.value = String(normalizePercent(entry[pctKey], entry[col]));
      }
    });
    adminState.menuItems.forEach(function (item) {
      updateSingleRowChipDom(item.id);
    });
    updateDictSubPanelDom();
    updateSectionCounters();
  }

  function normalizeGroupLinkUrlInput(raw) {
    const trimmed = String(raw == null ? '' : raw).trim();
    if (!trimmed || trimmed.length > 500) return '';
    if (/[\s<>"'`]/.test(trimmed)) return '';
    if (!/^https?:\/\/.+/i.test(trimmed)) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
      return trimmed;
    } catch (e) {
      return '';
    }
  }

  function renderGroupLinkField() {
    const inp = byId('pass-group-link-input');
    if (inp) {
      inp.value = adminState.groupLinkUrl || DEFAULT_GROUP_LINK_URL;
    }
  }

  function renderFullDashboard() {
    const updatedEl = byId('pass-updated-at');
    if (updatedEl) {
      updatedEl.textContent = formatTimestampVi(adminState.updatedAt);
    }
    renderTierCards();
    renderGroupLinkField();
    renderAclTables();
  }

  function applyConfigPayload(data) {
    if (Array.isArray(data.menuItems) && data.menuItems.length > 0) {
      adminState.menuItems = data.menuItems.slice();
    }
    if (Array.isArray(data.dictTabItems) && data.dictTabItems.length > 0) {
      adminState.dictTabItems = data.dictTabItems.slice();
    }
    adminState.tiers = normalizeTiersFromServer(data.tiers);
    adminState.acl = normalizeAclFromServer(adminState.menuItems, data.acl);
    adminState.groupLinkUrl = normalizeGroupLinkUrlInput(data && data.groupLinkUrl) || DEFAULT_GROUP_LINK_URL;
    adminState.updatedAt = typeof data.updatedAt === 'number' ? data.updatedAt : null;
    renderFullDashboard();
    setDirty(false);
    if (global.VQV && typeof global.VQV.applyGroupLink === 'function') {
      global.VQV.applyGroupLink(adminState.groupLinkUrl);
    }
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
    for (let j = 0; j < adminState.menuItems.length; j++) {
      const item = adminState.menuItems[j];
      const id = String(item.id);
      const cur = adminState.acl[id] || createDefaultAclEntry(false);
      const outRow = {};

      for (let k = 0; k < ACL_COLS.length; k++) {
        const col = ACL_COLS[k];
        const pctKey = ACL_PCT_KEYS[col];
        const pctInp = document.querySelector(
          'input.pass-pct-input[data-acl-pct="' + id + '"][data-acl-tier="' + col + '"]'
        );
        let pctVal = normalizePercent(cur[pctKey], cur[col]);
        if (pctInp) {
          const rawPctStr = String(pctInp.value || '').trim();
          if (rawPctStr === '') {
            pctVal = 0;
          } else {
            const parsedPct = Number(rawPctStr);
            if (!Number.isFinite(parsedPct) || parsedPct < 0 || parsedPct > 100) {
              pctInp.focus();
              return {
                error:
                  'Tỷ lệ % Mở (' +
                  ACL_COL_LABELS[col] +
                  ') của "' +
                  (item.label || id) +
                  '" phải nằm trong khoảng 0 đến 100.',
              };
            }
            pctVal = Math.round(parsedPct);
          }
        }
        outRow[col] = pctVal > 0;
        outRow[pctKey] = pctVal;
      }

      if (id === DICT_MENU_ID) {
        outRow.dictTabs = normalizeDictTabsFromServer(cur.dictTabs);
      }
      aclOut[id] = outRow;
    }

    const groupLinkInp = byId('pass-group-link-input');
    const rawGroupLink = groupLinkInp ? String(groupLinkInp.value || '').trim() : DEFAULT_GROUP_LINK_URL;
    const validGroupLink = normalizeGroupLinkUrlInput(rawGroupLink);
    if (!validGroupLink) {
      if (groupLinkInp) groupLinkInp.focus();
      return {
        error:
          'Link Nhóm Hữu Duyên phải là URL hợp lệ bắt đầu bằng http:// hoặc https:// (không chứa khoảng trắng, tối đa 500 ký tự).',
      };
    }

    return {
      payload: {
        tiers: tiersOut,
        acl: aclOut,
        groupLinkUrl: validGroupLink,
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
    const extraSaveBtns = document.querySelectorAll('[data-pass-save-trigger]');
    if (saveBtn) saveBtn.disabled = true;
    if (saveTopBtn) saveTopBtn.disabled = true;
    extraSaveBtns.forEach(function (btn) { btn.disabled = true; });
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

      if (!data.groupLinkUrl && check && check.payload && check.payload.groupLinkUrl) {
        data.groupLinkUrl = check.payload.groupLinkUrl;
      }
      applyConfigPayload(data);
      const stamp = formatTimestampVi(data.updatedAt || Date.now());
      showFeedback('ok', '✅ Đã lưu & áp dụng phân quyền và Link Nhóm Hữu Duyên thành công trên toàn website! (' + stamp + ')');
      if (typeof global.showToast === 'function') {
        global.showToast('Đã lưu & áp dụng cấu hình lên web!');
      }
    } catch (e) {
      showFeedback('err', '⚠️ Lỗi kết nối máy chủ khi lưu cấu hình. Vui lòng thử lại.');
    } finally {
      isSavingConfig = false;
      if (saveBtn) saveBtn.disabled = false;
      if (saveTopBtn) saveTopBtn.disabled = false;
      extraSaveBtns.forEach(function (btn) { btn.disabled = false; });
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

      if (!data.groupLinkUrl) {
        data.groupLinkUrl = DEFAULT_GROUP_LINK_URL;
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
          const entry = createDefaultAclEntry(!isBuiltInLocked);
          if (id === DICT_MENU_ID) {
            entry.dictTabs = normalizeDictTabsFromServer(null);
          }
          adminState.acl[id] = entry;
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã chọn mẫu mặc định chuẩn — Bấm "Lưu & Áp Dụng" để kích hoạt');
        showFeedback('warn', 'Đã đặt tích chọn theo mẫu mặc định chuẩn (20 mục mở 100%, 6 mục chuyên sâu khóa miễn phí 0%, cả 3 gói mở 100%). Hãy bấm "💾 Lưu & Áp Dụng Ngay Lên Web" để lưu.');
        return;
      }

      if (target.closest('#pass-btn-all-t3')) {
        adminState.menuItems.forEach(function (item) {
          const id = String(item.id);
          if (!adminState.acl[id]) {
            adminState.acl[id] = createDefaultAclEntry(false);
          }
          const row = adminState.acl[id];
          row.t3 = true;
          row.t3Percent = 100;
          ['free', 't1', 't2'].forEach(function (col) {
            const pk = ACL_PCT_KEYS[col];
            row[pk] = normalizePercent(row[pk], row[col]);
            row[col] = row[pk] > 0;
          });
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã đặt Gói 3 = 100% cho tất cả — Bấm "Lưu & Áp Dụng" để kích hoạt');
        return;
      }

      if (target.closest('#pass-btn-lock-full')) {
        adminState.menuItems.forEach(function (item) {
          if (item.group !== 'main') {
            const id = String(item.id);
            if (!adminState.acl[id]) {
              adminState.acl[id] = createDefaultAclEntry(false);
            } else {
              adminState.acl[id].free = false;
              adminState.acl[id].freePercent = 0;
            }
          }
        });
        syncCheckboxesFromState();
        setDirty(true, '⚡ Đã đặt Miễn Phí 0% toàn bộ Menu Đầy Đủ — Bấm "Lưu & Áp Dụng"');
        showFeedback('warn', 'Đã đặt Miễn Phí 0% cho tất cả mục trong Menu Đầy Đủ (giữ nguyên % của 3 Gói). Hãy bấm "💾 Lưu & Áp Dụng Ngay Lên Web" để áp dụng.');
        return;
      }

      if (target.closest('#pass-group-link-default-btn')) {
        const inp = byId('pass-group-link-input');
        adminState.groupLinkUrl = DEFAULT_GROUP_LINK_URL;
        if (inp) {
          inp.value = DEFAULT_GROUP_LINK_URL;
          inp.focus();
        }
        setDirty(true, '⚡ Đã điền link mặc định — Bấm "Lưu & Áp Dụng" để cập nhật');
        showFeedback('warn', 'Đã điền Link Nhóm Hữu Duyên mặc định (' + DEFAULT_GROUP_LINK_URL + '). Hãy bấm "💾 Lưu & Áp Dụng Ngay Lên Web" để lưu.');
        return;
      }

      if (
        target.closest('#pass-save-btn') ||
        target.closest('#pass-save-top-btn') ||
        target.closest('[data-pass-save-trigger]')
      ) {
        handleSaveConfig();
        return;
      }

      if (target.closest('#pass-reset-btn')) {
        openResetModal();
      }
    });

    function applyTierPercentUpdate(menuId, col, pct) {
      const pctKey = ACL_PCT_KEYS[col];
      if (!menuId || !pctKey) return;
      if (!adminState.acl[menuId]) {
        adminState.acl[menuId] = createDefaultAclEntry(false);
      }
      adminState.acl[menuId][pctKey] = pct;
      adminState.acl[menuId][col] = pct > 0;
      const cb = document.querySelector(
        'input.pass-checkbox[data-acl-menu="' + menuId + '"][data-acl-col="' + col + '"]'
      );
      if (cb) cb.checked = pct > 0;
      updateSingleRowChipDom(menuId);
      if (menuId === DICT_MENU_ID) {
        updateDictSubPanelDom();
      }
      updateSectionCounters();
    }

    // Live updates when editing tier passwords / minutes / cooldowns or any column's % input
    ws.addEventListener('input', function (e) {
      const t = e.target;
      if (!t) return;
      if (t.id === 'pass-group-link-input') {
        adminState.groupLinkUrl = String(t.value || '');
        setDirty(true, '⚡ Đã thay đổi Link Nhóm Hữu Duyên — Bấm "Lưu & Áp Dụng" để lưu');
        return;
      }

      if (
        t.hasAttribute('data-tier-pw') ||
        t.hasAttribute('data-tier-min') ||
        t.hasAttribute('data-tier-cd')
      ) {
        syncTierHeaderLabels();
        setDirty(true);
        return;
      }

      if (t.classList && t.classList.contains('pass-pct-input')) {
        const menuId = t.getAttribute('data-acl-pct');
        const col = t.getAttribute('data-acl-tier') || 'free';
        if (!menuId || !ACL_PCT_KEYS[col]) return;
        const rawStr = String(t.value || '').trim();
        if (rawStr === '') {
          setDirty(true);
          return;
        }
        const parsed = Number(rawStr);
        if (!Number.isFinite(parsed)) return;
        const pct = Math.max(0, Math.min(100, Math.round(parsed)));
        applyTierPercentUpdate(menuId, col, pct);
        setDirty(true);
      }
    });

    // Normalize empty/out-of-range % input on blur
    ws.addEventListener('focusout', function (e) {
      const t = e.target;
      if (!t || !t.classList || !t.classList.contains('pass-pct-input')) return;
      const menuId = t.getAttribute('data-acl-pct');
      const col = t.getAttribute('data-acl-tier') || 'free';
      if (!menuId || !ACL_PCT_KEYS[col]) return;
      const pct = normalizePercent(t.value, false);
      t.value = String(pct);
      applyTierPercentUpdate(menuId, col, pct);
    });

    // Checkbox ACL toggles & % input changes (Menu rows + 4 Từ Điển Tử Vi sub-tab checkboxes)
    ws.addEventListener('change', function (e) {
      const t = e.target;
      if (!t || !t.classList) return;

      if (t.classList.contains('pass-sub-checkbox')) {
        const tabId = t.getAttribute('data-dict-tab');
        const col = t.getAttribute('data-dict-col');
        if (!tabId || !col) return;
        if (!adminState.acl[DICT_MENU_ID]) {
          adminState.acl[DICT_MENU_ID] = createDefaultAclEntry(true);
          adminState.acl[DICT_MENU_ID].dictTabs = normalizeDictTabsFromServer(null);
        }
        if (!adminState.acl[DICT_MENU_ID].dictTabs) {
          adminState.acl[DICT_MENU_ID].dictTabs = normalizeDictTabsFromServer(null);
        }
        if (!adminState.acl[DICT_MENU_ID].dictTabs[col]) {
          adminState.acl[DICT_MENU_ID].dictTabs[col] = { s: true, t: true, b: true, bp: true };
        }
        adminState.acl[DICT_MENU_ID].dictTabs[col][tabId] = Boolean(t.checked);
        updateDictSubPanelDom();
        updateSingleRowChipDom(DICT_MENU_ID);
        setDirty(true);
        return;
      }

      if (t.classList.contains('pass-pct-input')) {
        const menuId = t.getAttribute('data-acl-pct');
        const col = t.getAttribute('data-acl-tier') || 'free';
        if (!menuId || !ACL_PCT_KEYS[col]) return;
        const pct = normalizePercent(t.value, false);
        t.value = String(pct);
        applyTierPercentUpdate(menuId, col, pct);
        setDirty(true);
        return;
      }

      if (!t.classList.contains('pass-checkbox')) return;
      const menuId = t.getAttribute('data-acl-menu');
      const col = t.getAttribute('data-acl-col');
      const pctKey = ACL_PCT_KEYS[col];
      if (!menuId || !col || !pctKey) return;
      if (!adminState.acl[menuId]) {
        adminState.acl[menuId] = createDefaultAclEntry(false);
      }

      const isChecked = Boolean(t.checked);
      adminState.acl[menuId][col] = isChecked;
      if (isChecked) {
        const curPct = normalizePercent(adminState.acl[menuId][pctKey], false);
        adminState.acl[menuId][pctKey] = curPct > 0 ? curPct : 100;
      } else {
        adminState.acl[menuId][pctKey] = 0;
      }
      const pctInp = document.querySelector(
        'input.pass-pct-input[data-acl-pct="' + menuId + '"][data-acl-tier="' + col + '"]'
      );
      if (pctInp) pctInp.value = String(adminState.acl[menuId][pctKey]);

      updateSingleRowChipDom(menuId);
      if (menuId === DICT_MENU_ID) {
        updateDictSubPanelDom();
      }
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
