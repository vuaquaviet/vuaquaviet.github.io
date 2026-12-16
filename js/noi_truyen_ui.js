/**
 * TỬ VI ĐỜI SỐNG — Nội Truyền UI Controller (`/noi-truyen`)
 * Public presentation layer ONLY:
 * - Zero pre-auth API calls (waits for VQV_AUTH_LOCK unlock)
 * - Zero empirical datasets, zero passwords, zero secret school rules
 * - Dynamically mounts #tv-app inside #nt-board-root ONLY after unlock + API success
 */
(function (global) {
  'use strict';

  const CHI_LIST = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  let calMode = 'solar';
  let currentR = null;
  let lastData = null;
  let lastRenderedOpts = null;
  let currentView = 'all_visual';
  let selectedCell = 0;
  let showLuuState = false;
  let kvlModeState = false;
  let bentoScope = 'natal'; // 'natal' | 'yearly'

  let lastFitW = 0;
  let fitTimer = null;
  let resizeTimer = null;
  let analyzeSeq = 0;
  let analyzeAbortCtrl = null;
  let isRebalancingOverflow = false;
  let overflowRafId = 0;
  let lastObservedLeftH = 0;
  let storageSyncTimer = null;
  let lastRenderedSig = '';
  let hasActiveUnlockedChart = false;
  let lastSavedUpdatedAt = 0;
  let isHydratingNtProfile = false;
  let hasUserEditedOnNt = false;

  function byId(id) {
    return id ? document.getElementById(id) : null;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeText(v, fallback) {
    if (v === undefined || v === null) return fallback || '';
    const s = String(v).trim();
    if (!s || s === 'undefined' || s === 'null' || s === 'NaN' || s === '--') return fallback || '';
    return s;
  }

  function safeNum(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.round(n) : (fallback !== undefined ? fallback : 0);
  }

  function pad2(n) {
    return String(Math.max(0, parseInt(n, 10) || 0)).padStart(2, '0');
  }

  function getAuthLockSession() {
    if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getSession === 'function') {
      return global.VQV_AUTH_LOCK.getSession() || {};
    }
    return {};
  }

  function isSessionPreview() {
    const sess = getAuthLockSession();
    const isFull = (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.isFullAccess === 'function')
      ? Boolean(global.VQV_AUTH_LOCK.isFullAccess())
      : Boolean(sess && sess.authenticated);
    return Boolean(!isFull && sess && sess.previewAllowed);
  }

  function isSessionUnlocked() {
    const sess = getAuthLockSession();
    return Boolean(sess && (sess.authenticated || sess.previewAllowed));
  }

  function removePreviewLockBanner() {
    const el = byId('vqv-preview-lock-banner');
    if (el && el.parentNode) el.parentNode.removeChild(el);
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.vqv-preview-fade').forEach(node => node.classList.remove('vqv-preview-fade'));
    }
  }

  function focusPreviewLockBanner() {
    const banner = byId('vqv-preview-lock-banner');
    if (!banner) return;
    try { banner.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    const inp = banner.querySelector('.vqv-preview-lock-input');
    if (inp) {
      setTimeout(function () { try { inp.focus(); } catch (e) {} }, 180);
    }
  }

  function asList(val) {
    if (Array.isArray(val)) return val.filter(x => x !== undefined && x !== null && String(x).trim() !== '');
    if (typeof val === 'string' && val.trim()) return [val.trim()];
    return [];
  }

  // Escape plain text and preserve line breaks cleanly inside inline/list blocks
  function fmtEscWithBreaks(str) {
    return String(str || '')
      .split(/\r?\n+/)
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => esc(s))
      .join('<br>');
  }

  // Escape multi-paragraph plain text into semantic <p> blocks for long-form sections
  function fmtParagraphsHtml(str) {
    const parts = String(str || '')
      .split(/\r?\n+/)
      .map(s => s.trim())
      .filter(Boolean);
    if (!parts.length) return '';
    return parts.map(p => `<p>${esc(p)}</p>`).join('');
  }

  // Format "Label: Description" cleanly with bold prefix
  function fmtLabeledLine(item) {
    if (!item) return '';
    if (typeof item === 'object') {
      const lbl = safeText(item.label || item.title || item.name, '');
      const txt = safeText(item.text || item.desc || item.content || item.detail || item.value, '');
      if (lbl && txt) return '<b>' + esc(lbl) + ':</b> ' + fmtEscWithBreaks(txt);
      return txt ? fmtEscWithBreaks(txt) : (lbl ? '<b>' + esc(lbl) + '</b>' : '');
    }
    const str = safeText(item, '');
    if (!str) return '';
    const idx = str.indexOf(':');
    if (idx > 0 && idx < 48 && !/\r?\n/.test(str.slice(0, idx))) {
      return '<b>' + esc(str.slice(0, idx + 1)) + '</b> ' + fmtEscWithBreaks(str.slice(idx + 1).trim());
    }
    return fmtEscWithBreaks(str);
  }

  // -------------------------------------------------------------------------
  // 1. Form Controls & Unified Cross-Site Birth Chart Sync
  //    (vqv_active_chart + vqv_tuvi_profile + vqv_chart_cache)
  // -------------------------------------------------------------------------
  function parseFiniteInt(v, min, max) {
    if (v === undefined || v === null || v === '' || typeof v === 'boolean') return null;
    const n = typeof v === 'number' ? Math.trunc(v) : parseInt(String(v).trim(), 10);
    if (!Number.isFinite(n)) return null;
    if (min !== undefined && n < min) return null;
    if (max !== undefined && n > max) return null;
    return n;
  }

  function firstNonNull(list) {
    for (let i = 0; i < list.length; i++) {
      if (list[i] !== null && list[i] !== undefined) return list[i];
    }
    return null;
  }

  function toBoolFlag(v) {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0 && Number.isFinite(v);
    if (typeof v === 'string') {
      const s = v.trim().toLowerCase();
      return s === '1' || s === 'true' || s === 'yes';
    }
    return false;
  }

  function isPlaceholderName(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return true;
    return /^(đương\s*số|người\s*xem|bạn|nguyễn\s*văn\s*a|nhật\s*vượng)$/i.test(s);
  }

  // Map 24h hour (0..23) to #nt-ltime / #tv-ltime option value ('0','1','3',...,'21','23')
  function hourToLunarVal(h) {
    const hr = Number.isFinite(h) ? Math.max(0, Math.min(23, Math.trunc(h))) : 23;
    if (hr === 0) return '0';
    if (hr === 23) return '23';
    return String(Math.floor((hr + 1) / 2) * 2 - 1);
  }

  // Parse legacy Vietnamese Chi hour label if birthHour was stored as branch text
  function parseChiHourLabel(raw) {
    const s = String(raw || '').trim().toLowerCase();
    if (!s) return null;
    if (/dạ\s*tý|23/.test(s)) return 23;
    if (/tảo\s*tý|tý\s*sớm|\btý\b/.test(s)) return 0;
    const branchHours = [
      [/\bsửu\b/, 1], [/\bdần\b/, 3], [/\bmão\b/, 5], [/\bthìn\b/, 7],
      [/\btỵ\b|\btị\b/, 9], [/\bngọ\b/, 11], [/\bmùi\b/, 13],
      [/\bthân\b/, 15], [/\bdậu\b/, 17], [/\btuất\b/, 19], [/\bhợi\b/, 21],
    ];
    for (let i = 0; i < branchHours.length; i++) {
      if (branchHours[i][0].test(s)) return branchHours[i][1];
    }
    return null;
  }

  function convertSolarAndLunarCoords(isLunar, day, month, year, leap, hour) {
    const UI = global.DoSoBoardUI;
    let solarCoords = { d: day, m: month, y: year };
    let lunarCoords = { d: day, m: month, y: year, leap: Boolean(leap) };
    const gio = Number.isFinite(hour) ? hour : 0;

    if (UI) {
      if (isLunar && typeof UI.lunar2solar === 'function') {
        try {
          let S = UI.lunar2solar(day, month, year, leap ? 1 : 0);
          if (S && S.d && S.m && S.y) {
            if (gio === 23) {
              const prevDt = new Date(S.y, S.m - 1, S.d - 1);
              S = { d: prevDt.getDate(), m: prevDt.getMonth() + 1, y: prevDt.getFullYear() };
            }
            solarCoords = { d: S.d, m: S.m, y: S.y };
          }
        } catch (e) {}
      } else if (!isLunar && typeof UI.solar2lunar === 'function') {
        try {
          let L;
          if (gio === 23) {
            const nextDt = new Date(year, month - 1, day + 1);
            L = UI.solar2lunar(nextDt.getDate(), nextDt.getMonth() + 1, nextDt.getFullYear());
          } else {
            L = UI.solar2lunar(day, month, year);
          }
          if (L && L.d && L.m && L.y) {
            lunarCoords = { d: L.d, m: L.m, y: L.y, leap: Boolean(L.leap) };
          }
        } catch (e) {}
      }
    }
    return { solarCoords, lunarCoords };
  }

  // Normalize any stored chart/profile object into a unified birth record (or null if invalid)
  function normalizeUnifiedRecord(raw, sourceKey, priority) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;

    const rawCal = typeof raw.calMode === 'string'
      ? raw.calMode.trim().toLowerCase()
      : (typeof raw.cal === 'string' ? raw.cal.trim().toLowerCase() : '');
    const isLunar = rawCal === 'lunar' || rawCal === 'am' || toBoolFlag(raw.isLunar);
    const normalizedCalMode = isLunar ? 'lunar' : 'solar';

    // Fallback parse for YYYY-MM-DD solarDate if present
    let sDateD = null;
    let sDateM = null;
    let sDateY = null;
    if (typeof raw.solarDate === 'string') {
      const m = raw.solarDate.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      if (m) {
        sDateY = parseFiniteInt(m[1], 1800, 2200);
        sDateM = parseFiniteInt(m[2], 1, 12);
        sDateD = parseFiniteInt(m[3], 1, 31);
      }
    }

    let ld = firstNonNull([
      parseFiniteInt(raw.lunar && raw.lunar.d, 1, 30),
      parseFiniteInt(raw.ld, 1, 30),
      parseFiniteInt(raw.lunarDay, 1, 30),
    ]);
    let lm = firstNonNull([
      parseFiniteInt(raw.lunar && raw.lunar.m, 1, 12),
      parseFiniteInt(raw.lm, 1, 12),
      parseFiniteInt(raw.lunarMonth, 1, 12),
    ]);
    let ly = firstNonNull([
      parseFiniteInt(raw.lunar && raw.lunar.y, 1800, 2200),
      parseFiniteInt(raw.ly, 1800, 2200),
      parseFiniteInt(raw.lunarYear, 1800, 2200),
    ]);

    const hasExplicitLunar = ld !== null && lm !== null && ly !== null;
    const hasExplicitSolarObj = Boolean(raw.solar && typeof raw.solar === 'object');

    let sd = null;
    let sm = null;
    let sy = null;
    if (isLunar && !hasExplicitLunar && !hasExplicitSolarObj) {
      ld = firstNonNull([ld, parseFiniteInt(raw.d, 1, 30), parseFiniteInt(raw.day, 1, 30)]);
      lm = firstNonNull([lm, parseFiniteInt(raw.m, 1, 12), parseFiniteInt(raw.month, 1, 12)]);
      ly = firstNonNull([ly, parseFiniteInt(raw.y, 1800, 2200), parseFiniteInt(raw.year, 1800, 2200)]);
    } else {
      sd = firstNonNull([
        parseFiniteInt(raw.solar && raw.solar.d, 1, 31),
        parseFiniteInt(raw.d, 1, 31),
        parseFiniteInt(raw.day, 1, 31),
        parseFiniteInt(raw.birthDay, 1, 31),
        sDateD,
      ]);
      sm = firstNonNull([
        parseFiniteInt(raw.solar && raw.solar.m, 1, 12),
        parseFiniteInt(raw.m, 1, 12),
        parseFiniteInt(raw.month, 1, 12),
        parseFiniteInt(raw.birthMonth, 1, 12),
        sDateM,
      ]);
      sy = firstNonNull([
        parseFiniteInt(raw.solar && raw.solar.y, 1800, 2200),
        parseFiniteInt(raw.y, 1800, 2200),
        parseFiniteInt(raw.year, 1800, 2200),
        parseFiniteInt(raw.birthYear, 1800, 2200),
        sDateY,
      ]);
    }

    const hasValidSolar = sd !== null && sm !== null && sy !== null;
    const hasValidLunar = ld !== null && lm !== null && ly !== null;
    if (!hasValidSolar && !hasValidLunar) return null;

    let leap = false;
    if (raw.lunar && raw.lunar.leap !== undefined) leap = toBoolFlag(raw.lunar.leap);
    else if (raw.leap !== undefined) leap = toBoolFlag(raw.leap);
    else if (raw.lunarLeap !== undefined) leap = toBoolFlag(raw.lunarLeap);

    // Parse hour & minute accurately (preserving 00:00 midnight)
    let tStr = '';
    const tCandidates = [
      raw.solar && raw.solar.time,
      raw.time,
      raw.timeStr,
      raw.birthHour,
      raw.timeString,
    ];
    for (let i = 0; i < tCandidates.length; i++) {
      if (typeof tCandidates[i] === 'string' && tCandidates[i].trim()) {
        tStr = tCandidates[i].trim();
        break;
      }
    }

    let parsedStrH = null;
    let parsedStrM = null;
    if (tStr) {
      if (tStr.indexOf(':') !== -1) {
        const pts = tStr.split(':');
        parsedStrH = parseFiniteInt(pts[0], 0, 23);
        parsedStrM = parseFiniteInt(pts[1], 0, 59);
      } else if (/^\d{1,2}$/.test(tStr)) {
        parsedStrH = parseFiniteInt(tStr, 0, 23);
        parsedStrM = 0;
      } else {
        parsedStrH = parseChiHourLabel(tStr);
        if (parsedStrH !== null) parsedStrM = 0;
      }
    }

    const ltNum = firstNonNull([
      parseFiniteInt(raw.lunar && raw.lunar.ltime, 0, 23),
      parseFiniteInt(raw.ltime, 0, 23),
    ]);

    let hh = firstNonNull([
      parseFiniteInt(raw.solar && raw.solar.timeH, 0, 23),
      parseFiniteInt(raw.timeH, 0, 23),
      parseFiniteInt(raw.hour, 0, 23),
      parseFiniteInt(raw.gio, 0, 23),
      parsedStrH,
      isLunar ? ltNum : null,
      ltNum,
    ]);
    let mm = firstNonNull([
      parseFiniteInt(raw.solar && raw.solar.timeM, 0, 59),
      parseFiniteInt(raw.timeM, 0, 59),
      parseFiniteInt(raw.min, 0, 59),
      parsedStrM,
    ]);
    if (!Number.isFinite(hh)) hh = 23;
    if (!Number.isFinite(mm)) mm = isLunar ? 0 : 35;

    const ltimeValStr = hourToLunarVal(isLunar && ltNum !== null ? ltNum : hh);

    // Fill missing counterpart coordinates when DoSoBoardUI converter is loaded
    if (hasValidSolar && !hasValidLunar) {
      const conv = convertSolarAndLunarCoords(false, sd, sm, sy, false, hh);
      ld = conv.lunarCoords.d;
      lm = conv.lunarCoords.m;
      ly = conv.lunarCoords.y;
      leap = conv.lunarCoords.leap;
    } else if (hasValidLunar && !hasValidSolar) {
      const conv = convertSolarAndLunarCoords(true, ld, lm, ly, leap, hh);
      sd = conv.solarCoords.d;
      sm = conv.solarCoords.m;
      sy = conv.solarCoords.y;
    }

    let gender = 1;
    if (raw.gender !== undefined && raw.gender !== null && String(raw.gender).trim() !== '') {
      const gStr = String(raw.gender).trim().toLowerCase();
      const isF = (raw.gender === 0 || gStr === '0' || gStr === 'nu' || gStr === 'nữ' || gStr === 'female' || gStr === 'f');
      gender = isF ? 0 : 1;
    }

    const viewYear = firstNonNull([
      parseFiniteInt(raw.viewYear, 1800, 2200),
      parseFiniteInt(raw.nx, 1800, 2200),
    ]) || 2026;

    const hasNameProp = Object.prototype.hasOwnProperty.call(raw, 'name') && raw.name !== undefined && raw.name !== null;
    const rawNameStr = hasNameProp ? String(raw.name).trim() : '';
    const customName = (!isPlaceholderName(rawNameStr)) ? rawNameStr : '';

    const rawTs = Number(raw.updatedAt);
    const updatedAt = (Number.isFinite(rawTs) && rawTs > 0) ? rawTs : 0;
    const matchesDefaultSample = Boolean(
      customName === '' &&
      !isLunar &&
      raw.isDeceased !== true &&
      gender === 1 &&
      viewYear === 2026 &&
      sd === 5 && sm === 8 && sy === 1968 &&
      hh === 23 && mm === 35
    );
    const isUserSubmitted = (raw.isUserSubmitted !== undefined)
      ? Boolean(raw.isUserSubmitted)
      : !matchesDefaultSample;
    const isUnsubmittedDefault = Boolean(!isUserSubmitted);

    return {
      sourceKey,
      priority,
      updatedAt,
      isUserSubmitted,
      isUnsubmittedDefault,
      hasNameProp,
      name: customName || 'Bạn',
      inputName: customName,
      gender,
      viewYear,
      calMode: normalizedCalMode,
      isLunar,
      sd,
      sm,
      sy,
      hour: hh,
      min: mm,
      timeStr: pad2(hh) + ':' + pad2(mm),
      ld,
      lm,
      ly,
      leap: Boolean(leap),
      ltime: Number(ltimeValStr),
      ltimeStr: ltimeValStr,
      ntBang: (raw.ntBang === 'pho' || raw.ntBang === 'luong')
        ? raw.ntBang
        : ((raw.bangTH === 'pho' || raw.bangTH === 'luong')
          ? raw.bangTH
          : ((raw.bang === 'pho' || raw.bang === 'luong') ? raw.bang : null)),
      kvlMode: raw.kvlMode !== undefined ? Boolean(raw.kvlMode) : (raw.kvl !== undefined ? Boolean(raw.kvl) : undefined),
      isDeceased: raw.isDeceased === true,
    };
  }

  // Pick the latest valid birth chart record across vqv_active_chart, vqv_chart_cache, and vqv_tuvi_profile
  function pickLatestUnifiedProfile() {
    const candidates = [];
    const ls = global.localStorage;
    if (ls) {
      const sources = [
        { key: 'vqv_active_chart', priority: 3 },
        { key: 'vqv_chart_cache', priority: 2 },
        { key: 'vqv_tuvi_profile', priority: 1 },
      ];
      for (let i = 0; i < sources.length; i++) {
        try {
          const rawStr = ls.getItem(sources[i].key);
          if (!rawStr) continue;
          const parsed = JSON.parse(rawStr);
          const norm = normalizeUnifiedRecord(parsed, sources[i].key, sources[i].priority);
          if (norm) candidates.push(norm);
        } catch (e) {}
      }
    }

    // Also inspect sessionStorage quick-handoff if fresher than localStorage
    const ss = global.sessionStorage;
    if (ss) {
      const handoffKeys = ['vqv_noitruyen_quick_handoff', 'vqv_doso_quick_handoff'];
      for (let i = 0; i < handoffKeys.length; i++) {
        try {
          const rawStr = ss.getItem(handoffKeys[i]);
          if (!rawStr) continue;
          const parsed = JSON.parse(rawStr);
          const norm = normalizeUnifiedRecord(parsed, handoffKeys[i], 0);
          if (norm && norm.updatedAt > 0) candidates.push(norm);
        } catch (e) {}
      }
    }

    if (!candidates.length) return null;
    candidates.sort(function (a, b) {
      if (a.isUnsubmittedDefault !== b.isUnsubmittedDefault) {
        return a.isUnsubmittedDefault ? 1 : -1;
      }
      if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
      return b.priority - a.priority;
    });
    return candidates[0];
  }

  // Read input value or fallback to sample hint (data-vqv-sample / placeholder)
  function readFieldOrSample(el, fallback) {
    if (!el) return fallback !== undefined ? String(fallback) : '';
    const v = String(el.value != null ? el.value : '').trim();
    if (v) return v;
    const smp = el.dataset && el.dataset.vqvSample ? String(el.dataset.vqvSample).trim() : '';
    if (smp) return smp;
    const ph = el.getAttribute ? String(el.getAttribute('placeholder') || el.placeholder || '').trim() : String(el.placeholder || '').trim();
    if (ph) return ph;
    return fallback !== undefined ? String(fallback) : '';
  }

  function setSampleHintInput(el, defaultSample, realValue, useSampleHint) {
    if (!el) return;
    const smp = String(defaultSample != null ? defaultSample : '');
    if (el.dataset) el.dataset.vqvSample = smp;
    el.placeholder = smp;
    el.value = useSampleHint ? '' : (realValue != null ? String(realValue) : '');
  }

  function setNtTimeSelectDflt(isSampleDflt) {
    ['nt-hour', 'nt-min', 'nt-ltime'].forEach(function (id) {
      const el = byId(id);
      if (el) el.classList.toggle('vqv-sample-dflt', Boolean(isSampleDflt));
    });
  }

  function isNtSampleFormState() {
    const inputIds = ['nt-name', 'nt-view-year', 'nt-d', 'nt-m', 'nt-y', 'nt-ld', 'nt-lm', 'nt-ly'];
    for (let i = 0; i < inputIds.length; i++) {
      const el = byId(inputIds[i]);
      if (el && String(el.value || '').trim() !== '') return false;
    }
    const gEl = byId('nt-gender');
    const hEl = byId('nt-hour');
    const mEl = byId('nt-min');
    const ltEl = byId('nt-ltime');
    const leapEl = byId('nt-leap');
    if (gEl && gEl.value !== '1') return false;
    if (hEl && hEl.value !== '23') return false;
    if (mEl && mEl.value !== '35') return false;
    if (ltEl && ltEl.value !== '23') return false;
    if (leapEl && leapEl.checked) return false;
    return true;
  }

  function wireSampleHintForm(formEl) {
    if (!formEl || (formEl.dataset && formEl.dataset.vqvSampleWired === '1')) return;
    if (formEl.dataset) formEl.dataset.vqvSampleWired = '1';
    const sampleInputIds = new Set(['nt-name', 'nt-view-year', 'nt-d', 'nt-m', 'nt-y', 'nt-ld', 'nt-lm', 'nt-ly']);
    const timeSelectIds = new Set(['nt-hour', 'nt-min', 'nt-ltime']);

    formEl.addEventListener('focusin', function (e) {
      const t = e && e.target;
      if (!t || t.tagName !== 'INPUT' || !sampleInputIds.has(t.id)) return;
      // Only vanish sample placeholder when box is empty; never clear user-entered text
      if (String(t.value || '') === '') {
        if (t.dataset && !t.dataset.vqvSample && t.placeholder) {
          t.dataset.vqvSample = t.placeholder;
        }
        t.placeholder = '';
      }
    });

    formEl.addEventListener('focusout', function (e) {
      const t = e && e.target;
      if (!t || t.tagName !== 'INPUT' || !sampleInputIds.has(t.id)) return;
      if (String(t.value || '').trim() === '') {
        t.value = '';
        t.placeholder = (t.dataset && t.dataset.vqvSample) ? t.dataset.vqvSample : '';
      }
    });

    formEl.addEventListener('input', function (e) {
      const t = e && e.target;
      if (!t || isHydratingNtProfile) return;
      if (e.isTrusted) {
        hasUserEditedOnNt = !isNtSampleFormState();
        global.__VQV_USER_EDITED_FORM = hasUserEditedOnNt;
      }
    });

    formEl.addEventListener('change', function (e) {
      const t = e && e.target;
      if (!t || isHydratingNtProfile) return;
      if (timeSelectIds.has(t.id)) {
        t.classList.remove('vqv-sample-dflt');
      }
      if (e.isTrusted) {
        hasUserEditedOnNt = !isNtSampleFormState();
        global.__VQV_USER_EDITED_FORM = hasUserEditedOnNt;
      }
    });

      if (global.VQV && typeof global.VQV.attachSampleHintForm === 'function') {
        try {
          global.VQV.attachSampleHintForm({
            form: formEl,
            fields: {
              'nt-name': 'Bạn',
              'nt-view-year': '2026',
              'nt-d': '5',
              'nt-m': '8',
              'nt-y': '1968',
              'nt-ld': '13',
              'nt-lm': '7',
              'nt-ly': '1968',
            },
            selects: ['nt-hour', 'nt-min', 'nt-ltime'],
            selectDefaults: { 'nt-hour': '23', 'nt-min': '35', 'nt-ltime': '23' },
          });
        } catch (err) {}
      }
  }

  function populateTimeSelects() {
    const hEl = byId('nt-hour');
    const mEl = byId('nt-min');
    if (hEl && !hEl.options.length) {
      for (let i = 0; i < 24; i++) {
        const lbl = i === 23 ? '23 (Dạ Tý)' : (i === 0 ? '00 (Tảo Tý)' : pad2(i));
        hEl.add(new Option(lbl, String(i)));
      }
      hEl.value = '23';
      hEl.classList.add('vqv-sample-dflt');
    }
    if (mEl && !mEl.options.length) {
      for (let i = 0; i < 60; i++) {
        mEl.add(new Option(pad2(i), String(i)));
      }
      mEl.value = '35';
      mEl.classList.add('vqv-sample-dflt');
    }
  }

  function setCalendarMode(mode) {
    calMode = mode === 'lunar' ? 'lunar' : 'solar';
    const sBtn = byId('nt-cal-solar');
    const lBtn = byId('nt-cal-lunar');
    const sPanel = byId('nt-solar-panel');
    const lPanel = byId('nt-lunar-panel');
    if (sBtn) sBtn.classList.toggle('is-active', calMode === 'solar');
    if (lBtn) lBtn.classList.toggle('is-active', calMode === 'lunar');
    if (sPanel) sPanel.classList.toggle('is-hidden', calMode !== 'solar');
    if (lPanel) lPanel.classList.toggle('is-hidden', calMode !== 'lunar');
  }

  function syncFormFromProfile() {
    isHydratingNtProfile = true;
    try {
      populateTimeSelects();
      const src = pickLatestUnifiedProfile();

      const nameEl = byId('nt-name');
      const genderEl = byId('nt-gender');
      const vYearEl = byId('nt-view-year');
      const bangEl = byId('nt-bang-th');
      const dEl = byId('nt-d');
      const mEl = byId('nt-m');
      const yEl = byId('nt-y');
      const hEl = byId('nt-hour');
      const minEl = byId('nt-min');
      const ldEl = byId('nt-ld');
      const lmEl = byId('nt-lm');
      const lyEl = byId('nt-ly');
      const leapEl = byId('nt-leap');
      const ltimeEl = byId('nt-ltime');

      if (!src || src.isUnsubmittedDefault) {
        setSampleHintInput(nameEl, 'Bạn', '', true);
        setSampleHintInput(vYearEl, '2026', '', true);
        setSampleHintInput(dEl, '5', '', true);
        setSampleHintInput(mEl, '8', '', true);
        setSampleHintInput(yEl, '1968', '', true);
        setSampleHintInput(ldEl, '13', '', true);
        setSampleHintInput(lmEl, '7', '', true);
        setSampleHintInput(lyEl, '1968', '', true);
        if (genderEl) genderEl.value = (src && src.gender === 0) ? '0' : '1';
        if (bangEl) bangEl.value = (src && src.ntBang === 'pho') ? 'pho' : 'luong';
        if (src && src.kvlMode !== undefined) {
          kvlModeState = Boolean(src.kvlMode);
          const kvlCb = byId('tv-kvl-tvvn');
          if (kvlCb) kvlCb.checked = kvlModeState;
        }
        if (hEl) hEl.value = (src && Number.isFinite(src.hour)) ? String(Math.max(0, Math.min(23, src.hour))) : '23';
        if (minEl) minEl.value = (src && Number.isFinite(src.min)) ? String(Math.max(0, Math.min(59, src.min))) : '35';
        if (leapEl) leapEl.checked = Boolean(src && src.leap);
        if (ltimeEl) {
          const ltVal = (src && src.ltimeStr && Array.from(ltimeEl.options).some(o => o.value === src.ltimeStr))
            ? src.ltimeStr
            : '23';
          ltimeEl.value = ltVal;
        }
        setNtTimeSelectDflt(true);
        setCalendarMode((src && src.calMode === 'lunar') ? 'lunar' : 'solar');
        hasUserEditedOnNt = false;
        return src || null;
      }

      // Real user-submitted profile: populate solid values and clear muted sample classes
      setSampleHintInput(nameEl, 'Bạn', src.inputName || '', false);
      if (genderEl) {
        genderEl.value = src.gender === 0 ? '0' : '1';
      }
      setSampleHintInput(vYearEl, '2026', Number.isFinite(src.viewYear) ? src.viewYear : 2026, false);
      // Default Lương Phái on /noi-truyen unless user explicitly stored pho
      if (bangEl) {
        bangEl.value = src.ntBang === 'pho' ? 'pho' : 'luong';
      }
      if (src.kvlMode !== undefined) {
        kvlModeState = Boolean(src.kvlMode);
        const kvlCb = byId('tv-kvl-tvvn');
        if (kvlCb) kvlCb.checked = kvlModeState;
      }

      setSampleHintInput(dEl, '5', Number.isFinite(src.sd) ? src.sd : '', !Number.isFinite(src.sd));
      setSampleHintInput(mEl, '8', Number.isFinite(src.sm) ? src.sm : '', !Number.isFinite(src.sm));
      setSampleHintInput(yEl, '1968', Number.isFinite(src.sy) ? src.sy : '', !Number.isFinite(src.sy));

      if (hEl && Number.isFinite(src.hour)) hEl.value = String(Math.max(0, Math.min(23, src.hour)));
      if (minEl && Number.isFinite(src.min)) minEl.value = String(Math.max(0, Math.min(59, src.min)));

      setSampleHintInput(ldEl, '13', Number.isFinite(src.ld) ? src.ld : '', !Number.isFinite(src.ld));
      setSampleHintInput(lmEl, '7', Number.isFinite(src.lm) ? src.lm : '', !Number.isFinite(src.lm));
      setSampleHintInput(lyEl, '1968', Number.isFinite(src.ly) ? src.ly : '', !Number.isFinite(src.ly));

      if (leapEl) leapEl.checked = Boolean(src.leap);

      if (ltimeEl && src.ltimeStr) {
        if (Array.from(ltimeEl.options).some(o => o.value === src.ltimeStr)) {
          ltimeEl.value = src.ltimeStr;
        }
      }
      setNtTimeSelectDflt(false);

      setCalendarMode(src.calMode === 'lunar' ? 'lunar' : 'solar');

      // Reconcile any stale localStorage keys whose updatedAt is strictly older than the winning record
      if (src.isUserSubmitted && src.updatedAt > 0 && global.localStorage) {
        try {
          let needsHeal = false;
          const checkKeys = ['vqv_active_chart', 'vqv_tuvi_profile', 'vqv_chart_cache'];
          for (let i = 0; i < checkKeys.length; i++) {
            const rawStr = global.localStorage.getItem(checkKeys[i]);
            if (!rawStr) {
              needsHeal = true;
              break;
            }
            const parsed = JSON.parse(rawStr);
            const ts = parsed && Number.isFinite(Number(parsed.updatedAt)) ? Number(parsed.updatedAt) : 0;
            if (ts < src.updatedAt) {
              needsHeal = true;
              break;
            }
          }
          if (needsHeal) {
            saveProfileSafely(readFormOpts(), { updatedAt: src.updatedAt, isUserSubmitted: true });
          }
        } catch (e) {}
      }

      return src;
    } finally {
      isHydratingNtProfile = false;
    }
  }

  function areBirthCoordsMatching(normRec, opts, solarCoords, lunarCoords) {
    if (!normRec || !opts) return false;
    if (normRec.gender !== opts.gender) return false;
    if (Boolean(normRec.isLunar) !== Boolean(opts.isLunar)) return false;
    if (opts.isLunar) {
      return (
        normRec.ld === lunarCoords.d &&
        normRec.lm === lunarCoords.m &&
        normRec.ly === lunarCoords.y &&
        Boolean(normRec.leap) === Boolean(lunarCoords.leap) &&
        hourToLunarVal(normRec.hour) === hourToLunarVal(opts.hour)
      );
    }
    return (
      normRec.sd === solarCoords.d &&
      normRec.sm === solarCoords.m &&
      normRec.sy === solarCoords.y &&
      normRec.hour === opts.hour &&
      normRec.min === opts.min
    );
  }

  function saveProfileSafely(opts, saveMeta) {
    try {
      if (!global.localStorage || !opts) return;
      const conv = convertSolarAndLunarCoords(opts.isLunar, opts.day, opts.month, opts.year, opts.leap, opts.hour);
      const solarCoords = conv.solarCoords;
      const lunarCoords = conv.lunarCoords;
      const ltimeNum = Number(hourToLunarVal(opts.hour));
      const cleanName = (!isPlaceholderName(opts.name)) ? String(opts.name).trim() : 'Bạn';
      const nowTs = (saveMeta && Number.isFinite(saveMeta.updatedAt) && saveMeta.updatedAt > 0)
        ? saveMeta.updatedAt
        : Date.now();
      lastSavedUpdatedAt = nowTs;

      let prevProf = {};
      try {
        const rawP = global.localStorage.getItem('vqv_tuvi_profile');
        if (rawP) prevProf = JSON.parse(rawP) || {};
      } catch (e) {}

      let prevActive = {};
      try {
        const rawA = global.localStorage.getItem('vqv_active_chart');
        if (rawA) prevActive = JSON.parse(rawA) || {};
      } catch (e) {}

      let prevCache = {};
      try {
        const rawC = global.localStorage.getItem('vqv_chart_cache');
        if (rawC) prevCache = JSON.parse(rawC) || {};
      } catch (e) {}

      // Preserve isDeceased ONLY if previous record had isDeceased=true AND d/m/y/hour/min/gender/isLunar match
      const prevActiveNorm = normalizeUnifiedRecord(prevActive, 'vqv_active_chart', 3);
      const keepIsDeceased = Boolean(
        prevActive &&
        prevActive.isDeceased === true &&
        areBirthCoordsMatching(prevActiveNorm, opts, solarCoords, lunarCoords)
      );

      const markSubmitted = (saveMeta && saveMeta.isUserSubmitted !== undefined)
        ? Boolean(saveMeta.isUserSubmitted)
        : (!isNtSampleFormState() || Boolean(hasUserEditedOnNt));

      const nextProf = Object.assign({}, prevProf, {
        name: cleanName,
        gender: opts.gender === 0 ? 'nu' : 'nam',
        calMode: opts.isLunar ? 'lunar' : 'solar',
        isLunar: Boolean(opts.isLunar),
        birthDay: solarCoords.d,
        birthMonth: solarCoords.m,
        birthYear: solarCoords.y,
        birthHour: opts.timeStr,
        timeString: opts.timeStr,
        timeH: opts.hour,
        timeM: opts.min,
        solarDate: `${solarCoords.y}-${pad2(solarCoords.m)}-${pad2(solarCoords.d)}`,
        lunarDay: lunarCoords.d,
        lunarMonth: lunarCoords.m,
        lunarYear: lunarCoords.y,
        lunarLeap: Boolean(lunarCoords.leap),
        leap: Boolean(lunarCoords.leap),
        ltime: ltimeNum,
        viewYear: opts.viewYear,
        isUserSubmitted: markSubmitted,
        updatedAt: nowTs,
      });
      global.localStorage.setItem('vqv_tuvi_profile', JSON.stringify(nextProf));

      const nextActive = Object.assign({}, prevActive, {
        name: cleanName,
        gender: opts.gender,
        viewYear: opts.viewYear,
        ntBang: opts.bang,
        bangTH: opts.bang,
        bang: opts.bang,
        calMode: opts.isLunar ? 'lunar' : 'solar',
        cal: opts.isLunar ? 'lunar' : 'solar',
        isLunar: Boolean(opts.isLunar),
        solar: {
          d: solarCoords.d,
          m: solarCoords.m,
          y: solarCoords.y,
          time: opts.timeStr,
          timeH: opts.hour,
          timeM: opts.min,
        },
        lunar: {
          d: lunarCoords.d,
          m: lunarCoords.m,
          y: lunarCoords.y,
          leap: Boolean(lunarCoords.leap),
          ltime: ltimeNum,
        },
        d: solarCoords.d,
        m: solarCoords.m,
        y: solarCoords.y,
        hour: opts.hour,
        min: opts.min,
        time: opts.timeStr,
        timeH: opts.hour,
        timeM: opts.min,
        ld: lunarCoords.d,
        lm: lunarCoords.m,
        ly: lunarCoords.y,
        leap: Boolean(lunarCoords.leap),
        ltime: ltimeNum,
        kvlMode: Boolean(opts.kvlMode),
        kvl: Boolean(opts.kvlMode),
        isDeceased: keepIsDeceased,
        isUserSubmitted: markSubmitted,
        updatedAt: nowTs,
      });
      global.localStorage.setItem('vqv_active_chart', JSON.stringify(nextActive));

      const nextCache = Object.assign({}, prevCache, {
        name: cleanName,
        gender: opts.gender === 0 ? '0' : '1',
        cal: opts.isLunar ? 'lunar' : 'solar',
        calMode: opts.isLunar ? 'lunar' : 'solar',
        d: solarCoords.d,
        m: solarCoords.m,
        y: solarCoords.y,
        hour: opts.hour,
        min: opts.min,
        time: opts.timeStr,
        timeH: opts.hour,
        timeM: opts.min,
        ld: lunarCoords.d,
        lm: lunarCoords.m,
        ly: lunarCoords.y,
        leap: lunarCoords.leap ? 1 : 0,
        ltime: ltimeNum,
        viewYear: opts.viewYear,
        isUserSubmitted: markSubmitted,
        updatedAt: nowTs,
      });
      global.localStorage.setItem('vqv_chart_cache', JSON.stringify(nextCache));
    } catch (e) {}
  }

  function readFormOpts() {
    populateTimeSelects();
    const nameEl = byId('nt-name');
    const genderEl = byId('nt-gender');
    const vYearEl = byId('nt-view-year');
    const bangEl = byId('nt-bang-th');

    const nameRaw = nameEl ? String(nameEl.value || '').trim() : '';
    const gVal = genderEl ? parseFiniteInt(genderEl.value, 0, 1) : 1;
    const gender = gVal === 0 ? 0 : 1;
    const viewYear = parseFiniteInt(readFieldOrSample(vYearEl, 2026), 1800, 2200) || 2026;
    const bang = (bangEl && bangEl.value === 'pho') ? 'pho' : 'luong';

    if (calMode === 'lunar') {
      const ltimeEl = byId('nt-ltime');
      const ltParsed = parseFiniteInt(readFieldOrSample(ltimeEl, 23), 0, 23);
      const ltime = ltParsed !== null ? ltParsed : 23;
      const day = parseFiniteInt(readFieldOrSample(byId('nt-ld'), 13), 1, 30) || 13;
      const month = parseFiniteInt(readFieldOrSample(byId('nt-lm'), 7), 1, 12) || 7;
      const year = parseFiniteInt(readFieldOrSample(byId('nt-ly'), 1968), 1800, 2200) || 1968;
      return {
        name: (!isPlaceholderName(nameRaw)) ? nameRaw : 'Bạn',
        gender,
        isLunar: true,
        day,
        month,
        year,
        d: day,
        m: month,
        y: year,
        leap: Boolean(byId('nt-leap') && byId('nt-leap').checked),
        hour: ltime,
        min: 0,
        timeStr: pad2(ltime) + ':00',
        viewYear,
        bang,
        kvlMode: kvlModeState,
      };
    }

    const hEl = byId('nt-hour');
    const mEl = byId('nt-min');
    const hParsed = parseFiniteInt(readFieldOrSample(hEl, 23), 0, 23);
    const mParsed = parseFiniteInt(readFieldOrSample(mEl, 35), 0, 59);
    const hh = hParsed !== null ? hParsed : 23;
    const mm = mParsed !== null ? mParsed : 35;
    const day = parseFiniteInt(readFieldOrSample(byId('nt-d'), 5), 1, 31) || 5;
    const month = parseFiniteInt(readFieldOrSample(byId('nt-m'), 8), 1, 12) || 8;
    const year = parseFiniteInt(readFieldOrSample(byId('nt-y'), 1968), 1800, 2200) || 1968;
    return {
      name: (!isPlaceholderName(nameRaw)) ? nameRaw : 'Bạn',
      gender,
      isLunar: false,
      day,
      month,
      year,
      d: day,
      m: month,
      y: year,
      leap: false,
      hour: hh,
      min: mm,
      timeStr: pad2(hh) + ':' + pad2(mm),
      viewYear,
      bang,
      kvlMode: kvlModeState,
    };
  }

  function buildOptsSignature(o) {
    if (!o) return '';
    return [
      o.name, o.gender, o.isLunar ? 'L' : 'S',
      o.day, o.month, o.year, o.leap ? 1 : 0,
      o.hour, o.min, o.viewYear, o.bang, o.kvlMode ? 1 : 0,
    ].join('|');
  }

  // -------------------------------------------------------------------------
  // 2. Dynamic Board Injection & SVG Overlay Scaling (NEVER static #tv-app)
  // -------------------------------------------------------------------------
  function rebalanceNtOverflow() {
    if (isRebalancingOverflow) return;
    const leftCol = byId('nt-left-col');
    const rightCol = byId('nt-empirical-right');
    const overflowEl = byId('nt-overflow');
    if (!leftCol || !rightCol || !overflowEl) return;

    const units = Array.from(rightCol.querySelectorAll(':scope > .nt-flow-unit'))
      .concat(Array.from(overflowEl.querySelectorAll(':scope > .nt-flow-unit')));
    if (!units.length) {
      overflowEl.innerHTML = '';
      overflowEl.hidden = true;
      return;
    }
    units.sort((a, b) => (parseInt(a.getAttribute('data-flow-order'), 10) || 0) - (parseInt(b.getAttribute('data-flow-order'), 10) || 0));

    isRebalancingOverflow = true;
    try {
      units.forEach(u => rightCol.appendChild(u));
      overflowEl.hidden = true;

      if (global.innerWidth < 1024) {
        lastObservedLeftH = 0;
        return;
      }

      const leftH = leftCol.getBoundingClientRect().height;
      if (leftH < 200) return;
      lastObservedLeftH = Math.round(leftH);

      const rightTop = rightCol.getBoundingClientRect().top;
      let splitIndex = units.length;

      for (let i = 1; i < units.length; i++) {
        const prevBottom = units[i - 1].getBoundingClientRect().bottom - rightTop;
        const curBottom = units[i].getBoundingClientRect().bottom - rightTop;
        if (curBottom <= leftH + 115) continue;
        const underBefore = leftH - prevBottom;
        const overAfter = curBottom - leftH;
        if (underBefore > 0 && overAfter <= 150 && overAfter < underBefore) continue;
        splitIndex = i;
        break;
      }

      if (splitIndex < units.length) {
        for (let j = splitIndex; j < units.length; j++) {
          overflowEl.appendChild(units[j]);
        }
        overflowEl.hidden = false;
      }
    } finally {
      isRebalancingOverflow = false;
    }
  }

  function scheduleRebalanceNtOverflow() {
    if (typeof requestAnimationFrame !== 'function') {
      rebalanceNtOverflow();
      return;
    }
    if (overflowRafId) cancelAnimationFrame(overflowRafId);
    overflowRafId = requestAnimationFrame(function () {
      overflowRafId = 0;
      rebalanceNtOverflow();
    });
  }

  function fitBoardViewport() {
    const UI = global.DoSoBoardUI;
    const viewport = byId('tv-viewport');
    const captureArea = byId('tv-capture-area');
    const board = byId('tv-board');
    if (!viewport || !captureArea || !board || !UI || !currentR) return;

    const BASE_WIDTH = 920;
    const availW = viewport.clientWidth;
    lastFitW = availW;
    if (availW > 0 && availW < BASE_WIDTH) {
      const scale = availW / BASE_WIDTH;
      captureArea.style.width = BASE_WIDTH + 'px';
      captureArea.style.transform = `scale(${scale})`;
      viewport.style.height = Math.ceil(captureArea.offsetHeight * scale) + 'px';
    } else {
      captureArea.style.width = '100%';
      captureArea.style.transform = 'none';
      viewport.style.height = 'auto';
    }
    UI.drawSvgOverlay(board, currentR, currentView, selectedCell);
    scheduleRebalanceNtOverflow();
  }

  function highlightSelectedBoardElements(board) {
    if (!board) return;
    board.querySelectorAll('.tv-cell').forEach(el => {
      const idx = parseInt(el.getAttribute('data-idx'), 10);
      el.classList.toggle('nt-cell-selected', idx === selectedCell);
    });
  }

  function paintBoardOnly() {
    const UI = global.DoSoBoardUI;
    const board = byId('tv-board');
    if (!UI || !board || !currentR) return;
    board.innerHTML = UI.renderBoard(currentR, currentView, selectedCell, showLuuState);
    highlightSelectedBoardElements(board);
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(fitBoardViewport);
    else setTimeout(fitBoardViewport, 20);
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitBoardViewport, 260);
  }

  function ensureBoardShell() {
    const boardRoot = byId('nt-board-root');
    if (!boardRoot) return;
    if (byId('tv-board')) return;

    boardRoot.innerHTML = `
      <section id="nt-board-card" class="nt-board-card" aria-label="Lá Số Tử Vi Nội Truyền">
        <div class="nt-board-head">
          <h3>📜 Lá Số Tử Vi 12 Cung</h3>
          <span class="nt-board-subnote">Chạm vào ô cung để tô sáng Tam Phương Tứ Chính trên lá số</span>
        </div>
        <div id="tv-app" class="tv-app">
          <div class="tv-board-controls">
            <div class="tv-row">
              <div class="tv-toggles-group">
                <label class="tv-luu-toggle tv-kvl-toggle" title="An Thiên Khôi, Thiên Việt, Lưu Hà theo TVVN và thêm Âm Sát, Lưu Niên Văn Tinh">
                  <input type="checkbox" id="tv-kvl-tvvn"${kvlModeState ? ' checked' : ''}> Khôi-Việt-Lưu Hà Theo TVVN
                </label>
                <label class="tv-luu-toggle" title="Hiện hoặc ẩn các Sao Lưu của năm xem">
                  <input type="checkbox" id="tv-show-luu"${showLuuState ? ' checked' : ''}> Hiện Sao Lưu
                </label>
              </div>
            </div>
            <div class="tv-modes-bar">
              <span class="tv-modes-label">Kiểu:</span>
              <button type="button" class="tv-chip${currentView === 'none' ? ' active' : ''}" data-v="none">NAM PHÁI CHUNG</button>
              <button type="button" class="tv-chip btn-all${currentView === 'all_visual' ? ' active' : ''}" data-v="all_visual">Phi tinh Lương Phái &amp; Nam Phái</button>
              <button type="button" class="tv-chip btn-kt${currentView === 'khamthien' ? ' active' : ''}" data-v="khamthien">Khâm Thiên</button>
              <button type="button" class="tv-chip btn-easy${currentView === 'all_easy' ? ' active' : ''}" data-v="all_easy">Kiểu Dễ Nhìn</button>
              <button type="button" class="tv-chip${currentView === 'pv_loc' ? ' active' : ''}" data-v="pv_loc">Lộc Đồ</button>
              <button type="button" class="tv-chip${currentView === 'pv_ky' ? ' active' : ''}" data-v="pv_ky">Kỵ Đồ</button>
            </div>
          </div>

          <div class="tv-viewport" id="tv-viewport">
            <div class="tv-capture-wrap" id="tv-capture-area">
              <div class="tv-board" id="tv-board"></div>
            </div>
          </div>
          <div class="nt-board-guide">💡 Mẹo: Chạm vào <b>ô cung</b> bất kỳ trên lá số để tô sáng trực tiếp trục Tam Phương Tứ Chính và cung đối xung.</div>
        </div>
      </section>
    `;

    const board = byId('tv-board');
    const showLuuCb = byId('tv-show-luu');
    const kvlCb = byId('tv-kvl-tvvn');

    boardRoot.querySelectorAll('.tv-chip').forEach(btn => {
      btn.addEventListener('click', function () {
        currentView = this.getAttribute('data-v') || 'all_visual';
        boardRoot.querySelectorAll('.tv-chip').forEach(b => b.classList.toggle('active', b === this));
        paintBoardOnly();
      });
    });

    if (showLuuCb) {
      showLuuCb.addEventListener('change', function () {
        showLuuState = !!this.checked;
        paintBoardOnly();
      });
    }

    if (kvlCb) {
      kvlCb.addEventListener('change', function () {
        kvlModeState = !!this.checked;
        if (isSessionUnlocked()) fetchAndRenderReport();
      });
    }

    if (board) {
      board.addEventListener('click', function (e) {
        const cellEl = e.target.closest('.tv-cell');
        if (!cellEl) return;

        const nextIdx = parseInt(cellEl.getAttribute('data-idx'), 10);
        if (Number.isFinite(nextIdx)) {
          selectedCell = nextIdx;
        }
        paintBoardOnly();
      });
    }
  }

  // -------------------------------------------------------------------------
  // 3. Khối 1 — Kết Luận Trọng Điểm (#nt-highlights-gold)
  // -------------------------------------------------------------------------
  function fmtLegalStatusTag(st) {
    const s = safeText(st, '').toLowerCase();
    if (s === 'past' || s === 'đã qua') return '[đã qua]';
    if (s === 'current' || s === 'hiện tại') return '[hiện tại]';
    if (s === 'upcoming' || s === 'sắp tới') return '[sắp tới]';
    return s ? `[${s}]` : '';
  }

  function fmtLegalTriggers(triggers) {
    if (Array.isArray(triggers)) {
      return triggers.map(t => safeText(t, '')).filter(Boolean).join(', ');
    }
    return safeText(triggers, '');
  }

  function renderGoldHighlights(data) {
    const el = byId('nt-highlights-gold');
    if (!el) return;

    const meta = (data && data.meta) || {};
    const items = Array.isArray(data && data.goldHighlights) ? data.goldHighlights : [];
    const subjectName = safeText(meta.subjectName, 'Bạn');
    const consensus = safeNum(meta.internalConsensusPct, 95);
    const gScore = safeNum(meta.globalScore, 75);
    const cleanCnt = safeNum(meta.cleanPalacesCount, 6);
    const verdict = safeText(meta.verdictSummary, '');

    const cardsHtml = items.map(item => {
      if (!item || typeof item !== 'object') return '';
      const key = safeText(item.key || item.type || item.id, '');
      const iconMap = {
        rich_from: '💎',
        owner_vs_employee: '👔',
        hidden_secret: '🗝️',
        real_estate_edge: '🏘️',
        legal_risk: '⚖️',
        marriage_family: '💍',
      };
      const icon = safeText(item.icon, iconMap[key] || '✨');
      const title = safeText(item.title || item.label, 'Điểm nhấn cốt lõi');
      const headline = safeText(item.headline || item.verdict || item.summary, '');
      const itemConsensus = (typeof item.internalConsensusPct === 'number' && isFinite(item.internalConsensusPct))
        ? Math.round(item.internalConsensusPct)
        : consensus;
      const details = asList(item.details || item.points || item.reasons);
      const stars = asList(item.evidenceStars || item.stars);

      let headExtraPillHtml = '';
      let legalMetricsHtml = '';
      let legalTimelineHtml = '';

      if (key === 'legal_risk') {
        const rawLevel = safeText(item.riskLevel, 'low').toLowerCase();
        const riskLevel = (rawLevel === 'high' || rawLevel === 'moderate' || rawLevel === 'low') ? rawLevel : 'low';
        const riskLabelMap = {
          low: 'Rủi ro thấp',
          moderate: 'Cần lưu tâm',
          high: 'Cảnh báo cao',
        };
        headExtraPillHtml = `<span class="nt-legal-risk-pill is-${riskLevel}">${esc(riskLabelMap[riskLevel])}</span>`;

        const metrics = (item.metrics && typeof item.metrics === 'object') ? item.metrics : {};
        const disputePct = Math.max(0, Math.min(99, safeNum(metrics.disputePct, 0)));
        const prisonPct = Math.max(0, Math.min(99, safeNum(metrics.prisonPct, 0)));
        const extremePct = Math.max(0, Math.min(99, safeNum(metrics.extremePct, 0)));
        legalMetricsHtml = `
          <div class="nt-legal-mini-pills">
            <span class="nt-legal-mini-pill">Tranh chấp: ${disputePct}%</span>
            <span class="nt-legal-mini-pill">Hình án: ${prisonPct}%</span>
            <span class="nt-legal-mini-pill">Bộ sao nặng: ${extremePct}%</span>
          </div>
        `;

        const riskyDaiVans = Array.isArray(item.riskyDaiVans) ? item.riskyDaiVans.filter(x => x && typeof x === 'object') : [];
        const riskyYears = Array.isArray(item.riskyYears) ? item.riskyYears.filter(x => x && typeof x === 'object') : [];

        const dvChips = riskyDaiVans.map(dv => {
          const dvOrder = dv.order !== undefined ? dv.order : dv.index;
          const cleanRawName = safeText(dv.label || dv.name, 'Đại vận')
            .replace(/\s*\[(đã qua|hiện tại|sắp tới)\]\s*$/i, '')
            .trim();
          const dvTitle = dvOrder !== undefined
            ? ('Đại vận ' + safeNum(dvOrder, 1))
            : (cleanRawName || 'Đại vận');
          const ages = (dv.aStart !== undefined && dv.aEnd !== undefined)
            ? (safeNum(dv.aStart, 0) + '–' + safeNum(dv.aEnd, 0) + 't')
            : safeText(dv.ages, '');
          const years = (dv.yStart !== undefined && dv.yEnd !== undefined)
            ? (safeNum(dv.yStart, 0) + '–' + safeNum(dv.yEnd, 0))
            : safeText(dv.years, '');
          const rangeText = [ages, years].filter(Boolean).join(', ');
          const palace = safeText(dv.cungKey || dv.palace || dv.cung, '');
          const stRaw = safeText(dv.status, '').toLowerCase();
          const stTag = fmtLegalStatusTag(dv.status);
          const trig = fmtLegalTriggers(dv.triggers);
          const cls = stRaw === 'past' ? ' is-past' : (stRaw === 'current' ? ' is-current' : '');
          const text = `${dvTitle}${rangeText ? ' (' + rangeText + ')' : ''}${palace ? ' — ' + palace : ''}${stTag ? ' ' + stTag : ''}${trig ? ': ' + trig : ''}`;
          return `<span class="nt-legal-year-chip${cls}">${esc(text)}</span>`;
        }).join('');

        const yearChips = riskyYears.map(yr => {
          const cleanRawLabel = safeText(yr.label, 'Lưu niên')
            .replace(/\s*\[(đã qua|hiện tại|sắp tới)\]\s*$/i, '')
            .trim();
          const yrTitle = yr.year !== undefined
            ? ('Năm ' + safeNum(yr.year, 0))
            : (cleanRawLabel || 'Lưu niên');
          const metaParts = [
            safeText(yr.canChi, ''),
            yr.age !== undefined ? (safeNum(yr.age, 0) + 't') : ''
          ].filter(Boolean).join(', ');
          const palace = safeText(yr.palace || yr.cungKey || yr.cung, '');
          const stRaw = safeText(yr.status, '').toLowerCase();
          const stTag = fmtLegalStatusTag(yr.status);
          const trig = fmtLegalTriggers(yr.triggers);
          const cls = stRaw === 'past' ? ' is-past' : (stRaw === 'current' ? ' is-current' : '');
          const text = `${yrTitle}${metaParts ? ' (' + metaParts + ')' : ''}${palace ? ' — ' + palace : ''}${stTag ? ' ' + stTag : ''}${trig ? ': ' + trig : ''}`;
          return `<span class="nt-legal-year-chip${cls}">${esc(text)}</span>`;
        }).join('');

        if (dvChips || yearChips) {
          legalTimelineHtml = `
            <div class="nt-legal-timeline">
              ${dvChips ? `<div class="nt-legal-timeline-row"><span class="nt-legal-timeline-lbl">⏳ Đại vận cần lưu tâm:</span><div class="nt-legal-chip-list">${dvChips}</div></div>` : ''}
              ${yearChips ? `<div class="nt-legal-timeline-row"><span class="nt-legal-timeline-lbl">📅 Năm lưu niên trọng điểm:</span><div class="nt-legal-chip-list">${yearChips}</div></div>` : ''}
            </div>
          `;
        }
      } else if (key === 'marriage_family' && typeof item.stabilityScore === 'number' && isFinite(item.stabilityScore)) {
        const stabScore = Math.max(0, Math.min(100, Math.round(item.stabilityScore)));
        const stabCls = stabScore >= 65 ? 'is-high' : (stabScore >= 45 ? 'is-mid' : 'is-low');
        headExtraPillHtml = `<span class="nt-marriage-stability-pill ${stabCls}">Độ bền gia đạo: ${stabScore}/100</span>`;
      }

      let ratioHtml = '';
      if (typeof item.ownerPct === 'number' && typeof item.employeePct === 'number') {
        const ownP = Math.max(0, Math.min(100, Math.round(item.ownerPct)));
        const empP = Math.max(0, Math.min(100, Math.round(item.employeePct)));
        ratioHtml = `
          <div class="nt-split-ratio">
            <div class="nt-split-labels">
              <span><b>Kinh doanh / Làm chủ:</b> ${ownP}%</span>
              <span><b>Chuyên môn / Làm công:</b> ${empP}%</span>
            </div>
            <div class="nt-split-track">
              <div class="nt-split-fill-owner" style="width:${ownP}%"></div>
              <div class="nt-split-fill-emp" style="width:${empP}%"></div>
            </div>
          </div>
        `;
      }

      return `
        <article class="nt-gold-card">
          <div class="nt-gold-card-head">
            <h3>${esc(icon)} ${esc(title)}</h3>
            <div class="nt-gold-card-pills">
              ${headExtraPillHtml}
              <span class="nt-consensus-pill">Đồng thuận đa phái: ${itemConsensus}%</span>
            </div>
          </div>
          ${headline ? `<p class="nt-gold-callout"><mark class="nt-gold-mark">${esc(headline)}</mark></p>` : ''}
          ${legalMetricsHtml}
          ${ratioHtml}
          ${details.length ? `<ul class="nt-gold-details">${details.map(d => `<li>${fmtLabeledLine(d)}</li>`).join('')}</ul>` : ''}
          ${legalTimelineHtml}
          ${stars.length ? `<div class="nt-star-chips">${stars.map(s => `<span class="nt-star-chip">${esc(s)}</span>`).join('')}</div>` : ''}
        </article>
      `;
    }).join('');

    el.innerHTML = `
      <div class="nt-section-banner">
        <div class="nt-section-banner-left">
          <h2>⭐ Kết Luận Trọng Điểm — ${esc(subjectName)}</h2>
          ${verdict ? `<p class="nt-banner-sub">${esc(verdict)}</p>` : ''}
        </div>
        <div class="nt-banner-badges">
          <span class="nt-gold-stat-badge">Điểm tổng hợp: ${gScore}/100</span>
          <span class="nt-gold-stat-badge">${cleanCnt}/12 cung sáng sạch</span>
          <span class="nt-gold-stat-badge">Hội tụ ${consensus}%</span>
        </div>
      </div>
      <div class="nt-gold-grid">${cardsHtml}</div>
    `;
  }

  // -------------------------------------------------------------------------
  // 4. Khối 2 — Bento Tổng Quan (#nt-bento)
  // -------------------------------------------------------------------------
  function renderBentoSection(data) {
    const el = byId('nt-bento');
    if (!el) return;

    const bento = (data && data.bento) || {};
    const meta = (data && data.meta) || {};
    const luuNien = (data && data.luuNien) || {};
    const R = data && data.chart;
    const isYearly = (bentoScope === 'yearly');
    const viewYear = safeNum(luuNien.viewYear || (R && R.nx), 2026);

    const meters = Array.isArray(bento.meters) ? bento.meters : [];
    const doList = asList(bento.doList);
    const dontList = asList(bento.dontList);
    const meterColors = ['pa5-fill-career', 'pa5-fill-money', 'pa5-fill-love', 'pa5-fill-health'];

    const mainSummary = isYearly
      ? safeText(bento.yearlyContext || luuNien.cashflowSignal, safeText(bento.natalSummary, ''))
      : safeText(bento.natalSummary, '');

    const scoreVal = isYearly
      ? safeNum(luuNien.yearlyScore, safeNum(meta.globalScore, 75))
      : safeNum(meta.globalScore, 75);

    const lapNghiep = safeText(bento.lapNghiepPhuongXa, '');
    const yearlyDetailsHtml = isYearly
      ? `
        <div class="nt-bento-yearly-box">
          <div><b>📅 Lưu niên ${viewYear} (${esc(safeText(luuNien.namXemCC, ''))}):</b> Tiểu hạn tại <b>${esc(safeText(luuNien.tieuHanCung, '—'))}</b> · Nguyệt hạn T1 tại <b>${esc(safeText(luuNien.nguyetHanT1Cung, '—'))}</b></div>
          ${luuNien.cashflowSignal ? `<div><b>💰 Dòng tiền năm ${viewYear}:</b> ${esc(luuNien.cashflowSignal)}</div>` : ''}
          ${luuNien.bdsMoveSignal ? `<div><b>🏠 Nhà đất / Di chuyển:</b> ${esc(luuNien.bdsMoveSignal)}</div>` : ''}
        </div>
      `
      : '';

    el.innerHTML = `
      <div class="pa5-bento-scope-bar nt-bento-scope-bar">
        <div class="pa5-scope-meta">
          <span class="pa5-scope-label">Chế độ Bento:</span>
          <span class="pa5-scope-badge${isYearly ? ' is-yearly' : ''}">${isYearly ? ('Năm ' + viewYear) : 'Bản mệnh gốc'}</span>
        </div>
        <div class="pa5-scope-switch" role="group" aria-label="Chuyển chế độ xem Lá số gốc hoặc Xem từng năm">
          <button type="button" class="pa5-scope-btn${!isYearly ? ' is-active' : ''}" data-nt-bento-scope="natal">📜 Lá số gốc</button>
          <button type="button" class="pa5-scope-btn${isYearly ? ' is-active' : ''}" data-nt-bento-scope="yearly">📅 Xem từng năm</button>
        </div>
      </div>

      <div class="nt-bento-cards">
        <article class="pa5-card nt-bento-card">
          <div class="pa5-card-head">
            <h3 class="pa5-card-title">${isYearly ? ('📅 Tiêu Điểm Năm ' + viewYear) : '🌟 Tóm Tắt Bản Mệnh'}</h3>
            <span class="pa5-cuc-badge">${esc(safeText(R && R.cucTen, 'Đa trường phái'))}</span>
          </div>
          ${mainSummary ? `<p class="pa5-summary-text">${esc(mainSummary)}</p>` : ''}
          ${(!isYearly && lapNghiep) ? `<p class="pa5-lapnghiep-line"><b>🧭 Lập nghiệp phương xa hay quê nhà:</b> ${esc(lapNghiep)}</p>` : ''}
          ${yearlyDetailsHtml}
        </article>

        <article class="pa5-card nt-bento-card">
          <div class="pa5-card-head">
            <h3 class="pa5-card-title">${isYearly ? ('📊 Chỉ Số Năm ' + viewYear) : '📊 Chỉ Số Lá Số Gốc'}</h3>
            <span class="pa5-score-pill">${scoreVal}/100</span>
          </div>
          <div class="pa5-meter-list">
            ${meters.map((m, idx) => {
              const pct = Math.max(0, Math.min(100, safeNum(m && (m.score !== undefined ? m.score : m.pct), 65)));
              const lbl = safeText(m && m.label, 'Chỉ số');
              const cls = meterColors[idx % meterColors.length];
              return `
                <div class="pa5-meter-row">
                  <span class="pa5-meter-lbl">${esc(lbl)}</span>
                  <div class="pa5-meter-track"><div class="pa5-meter-fill ${cls}" style="width:${pct}%"></div></div>
                  <span class="pa5-meter-val">${pct}%</span>
                </div>
              `;
            }).join('')}
          </div>
        </article>

        <article class="pa5-card pa5-card-full nt-bento-card">
          <div class="pa5-card-head">
            <h3 class="pa5-card-title">🧭 Điểm Mạnh &amp; Cần Lưu Ý</h3>
          </div>
          <div class="pa5-dodon-grid">
            <ul class="pa5-dodon-list">
              ${doList.map(t => `<li><span class="pa5-icon-do">✓</span><span>${fmtLabeledLine(t)}</span></li>`).join('')}
            </ul>
            <ul class="pa5-dodon-list">
              ${dontList.map(t => `<li><span class="pa5-icon-dont">⚠</span><span>${fmtLabeledLine(t)}</span></li>`).join('')}
            </ul>
          </div>
        </article>
      </div>
    `;

    el.querySelectorAll('[data-nt-bento-scope]').forEach(btn => {
      btn.addEventListener('click', function () {
        bentoScope = this.getAttribute('data-nt-bento-scope') === 'yearly' ? 'yearly' : 'natal';
        renderBentoSection(lastData);
      });
    });
  }

  // -------------------------------------------------------------------------
  // 5. Khối 3 — Xác Suất Khớp Thực Nghiệm (#nt-empirical-right + #nt-overflow)
  // -------------------------------------------------------------------------
  // Phân giải liên kết hợp lệ sang /kien-thuc-mat-truyen từ metadata API hoặc sourceRef
  function resolveEmpiricalKtLink(m) {
    if (!m || typeof m !== 'object') return null;

    const isValidPair = (s, a) => Number.isInteger(s) && s >= 1 && s <= 15 && Number.isInteger(a) && a >= 1;
    const rawUrl = typeof m.ktUrl === 'string' ? m.ktUrl.trim() : '';
    const hasPrefix = rawUrl.startsWith('/kien-thuc-mat-truyen?');

    // 1a. Ưu tiên ktSec / ktArt hợp lệ (kèm kiểm chứng ktUrl nếu có)
    if (isValidPair(m.ktSec, m.ktArt)) {
      if (!rawUrl || hasPrefix) {
        return {
          sec: m.ktSec,
          art: m.ktArt,
          url: hasPrefix ? rawUrl : (`/kien-thuc-mat-truyen?s=${m.ktSec}&a=${m.ktArt}`),
        };
      }
    }

    // 1b. Parse ?s=(\d+)&a=(\d+) từ ktUrl khi ktUrl hợp lệ
    if (hasPrefix) {
      const sMatch = rawUrl.match(/[?&]s=(\d+)(?:&|$)/);
      const aMatch = rawUrl.match(/[?&]a=(\d+)(?:&|$)/);
      if (sMatch && aMatch) {
        const sec = Number(sMatch[1]);
        const art = Number(aMatch[1]);
        if (isValidPair(sec, art)) {
          return { sec, art, url: `/kien-thuc-mat-truyen?s=${sec}&a=${art}` };
        }
      }
    }

    // 2. Fallback phân tích sourceRef trên client (10_La_So_Nam #N / 11_La_So_Nu #N)
    if (typeof m.sourceRef === 'string') {
      const namMatch = m.sourceRef.match(/\b10_La_So_Nam\s*#(\d+)\b/i);
      if (namMatch) {
        const art = Number(namMatch[1]);
        if (isValidPair(10, art)) {
          return { sec: 10, art, url: `/kien-thuc-mat-truyen?s=10&a=${art}` };
        }
      }
      const nuMatch = m.sourceRef.match(/\b11_La_So_Nu\s*#(\d+)\b/i);
      if (nuMatch) {
        const art = Number(nuMatch[1]);
        if (isValidPair(11, art)) {
          return { sec: 11, art, url: `/kien-thuc-mat-truyen?s=11&a=${art}` };
        }
      }
    }

    return null;
  }

  function renderEmpiricalSection(data) {
    const rightCol = byId('nt-empirical-right');
    const overflowEl = byId('nt-overflow');
    if (!rightCol || !overflowEl) return;

    overflowEl.innerHTML = '';
    overflowEl.hidden = true;

    const emp = (data && data.empiricalMatch) || {};
    const corpusSize = safeNum(emp.corpusSize, 0);
    const careerProbs = Array.isArray(emp.careerProbability) ? emp.careerProbability : [];
    const domCachCuc = Array.isArray(emp.dominantCachCuc) ? emp.dominantCachCuc : [];
    const topMatches = Array.isArray(emp.topMatches) ? emp.topMatches : [];

    const careerBarsHtml = careerProbs.length
      ? `
        <div class="nt-emp-subblock">
          <h4>📊 Xác suất phân bổ Ngành nghề / Vai trò</h4>
          <div class="nt-prob-list">
            ${careerProbs.map(cp => {
              const p = Math.max(0, Math.min(100, safeNum(cp && cp.pct, 0)));
              return `
                <div class="nt-prob-row">
                  <div class="nt-prob-head">
                    <span>${esc(safeText(cp && cp.label, 'Nhóm ngành'))}</span>
                    <b>${p}%</b>
                  </div>
                  <div class="nt-prob-track"><div class="nt-prob-fill" style="width:${p}%"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    const cachCucHtml = domCachCuc.length
      ? `
        <div class="nt-emp-subblock">
          <h4>🏛️ Cách cục nổi trội khớp mẫu thực nghiệm</h4>
          <div class="nt-cachcuc-list">
            ${domCachCuc.map(cc => {
              const mp = Math.max(0, Math.min(100, safeNum(cc && cc.matchPct, 0)));
              return `
                <div class="nt-cachcuc-item">
                  <div class="nt-cachcuc-top">
                    <b>${esc(safeText(cc && cc.name, 'Cách cục'))}</b>
                    <span class="nt-emp-pill is-mid">${esc(safeText(cc && cc.school, 'Đa phái'))} · ${mp}%</span>
                  </div>
                  ${cc && cc.meaning ? `<div class="nt-cachcuc-desc">${esc(cc.meaning)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    const summaryCardHtml = `
      <section class="nt-section-card nt-flow-unit" data-flow-order="0" id="nt-emp-overview-card">
        <div class="nt-card-header-row">
          <h3>🎯 Xác Suất Khớp Thực Nghiệm</h3>
          <span class="nt-emp-pill is-good">Kho mẫu chuẩn: ${corpusSize} lá số</span>
        </div>
        <p class="nt-emp-lead">Cổng lọc nghiêm ngặt theo 2 phương án độc lập (không đạt đủ điều kiện sẽ không ghép mẫu):</p>
        <ul class="nt-emp-gate-list">
          <li><b>Cách 1 (Khớp Cách Cục):</b> trùng đồng thời 14 chính tinh 12 cung, vòng Lộc Tồn (thuận/nghịch), vòng Thái Tuế và chính tinh tại Mệnh; sau đó mới tính % tương đồng các sao và tổ hợp còn lại.</li>
          <li><b>Cách 2 (Khớp Bộ Sao):</b> trùng bộ sao đặc thù (cát cách hoặc sát cách) trên Tam Phương Tứ Chính trong 12 cung (kể cả khi một lá nằm ở cung Tật Ách, một lá nằm ở cung An Thân).</li>
        </ul>
        ${careerBarsHtml}
        ${cachCucHtml}
      </section>
    `;

    const matchesCardsHtml = topMatches.map((m, idx) => {
      if (!m || typeof m !== 'object') return '';
      const overall = Math.max(0, Math.min(100, safeNum(m.overallMatchPct, 0)));
      const careerP = Math.max(0, Math.min(100, safeNum(m.careerMatchPct, overall)));
      const finP = Math.max(0, Math.min(100, safeNum(m.financeMatchPct, overall)));
      const matchedCach = asList(m.matchedCachCuc);
      const matchedCombos = asList(m.matchedStarCombos);
      const pillCls = overall >= 80 ? 'is-good' : (overall >= 60 ? 'is-mid' : '');
      const matchName = safeText(m.name, 'Mẫu thực nghiệm');
      const matchMethod = safeText(m.matchMethod, '');
      const isC1 = matchMethod === 'cach_cuc';
      const methodLabel = safeText(
        m.matchMethodLabel,
        isC1
          ? 'Cách 1: Khớp Cách Cục (Chính tinh + Lộc Tồn + Thái Tuế + Mệnh)'
          : (matchMethod === 'bo_sao' ? 'Cách 2: Khớp Bộ Sao' : '')
      );
      const matchReason = safeText(m.matchReason, '');
      const ktLink = resolveEmpiricalKtLink(m);
      const ktLinkHtml = ktLink
        ? `
          <div class="nt-emp-link-row">
            <a class="nt-emp-kt-link" href="${esc(ktLink.url)}" target="_blank" rel="noopener noreferrer" aria-label="Mở lá số ${esc(matchName)} trong Kiến Thức Mật Truyền (Phần ${ktLink.sec}, Bài ${ktLink.art})">📖 Mở lá số tại Kiến Thức Mật Truyền (Phần ${ktLink.sec} · Bài ${ktLink.art}) ↗</a>
          </div>
        `
        : `
          <div class="nt-emp-link-row">
            <span class="nt-emp-kt-unavailable">📁 Hồ sơ thực nghiệm riêng (chưa có bài trong kho 588 bài Kiến Thức Mật Truyền)</span>
          </div>
        `;

      return `
        <article class="nt-section-card nt-emp-match-card nt-flow-unit" data-flow-order="${idx + 1}">
          <div class="nt-emp-match-top">
            <div>
              <h4 class="nt-emp-match-title">${idx + 1}. ${esc(matchName)}</h4>
              ${m.sourceRef ? `<div class="nt-emp-source">Nguồn: ${esc(m.sourceRef)}</div>` : ''}
            </div>
            <span class="nt-emp-pill ${pillCls}">Khớp tổng ${overall}%</span>
          </div>

          ${methodLabel ? `
            <div class="nt-emp-method-row">
              <span class="nt-emp-method-badge ${isC1 ? 'is-c1' : 'is-c2'}">${esc(methodLabel)}</span>
            </div>
          ` : ''}

          ${matchReason ? `<p class="nt-emp-reason">${esc(matchReason)}</p>` : ''}

          ${ktLinkHtml}

          <div class="nt-emp-dual-bars">
            <div class="nt-prob-row">
              <div class="nt-prob-head"><span>Khớp Nghề nghiệp</span><b>${careerP}%</b></div>
              <div class="nt-prob-track"><div class="nt-prob-fill" style="width:${careerP}%"></div></div>
            </div>
            <div class="nt-prob-row">
              <div class="nt-prob-head"><span>Khớp Tài chính</span><b>${finP}%</b></div>
              <div class="nt-prob-track"><div class="nt-prob-fill is-gold" style="width:${finP}%"></div></div>
            </div>
          </div>

          <div class="nt-emp-facts">
            ${m.groundTruthCareer ? `<div><b>Thực tế nghề nghiệp:</b> ${esc(m.groundTruthCareer)}</div>` : ''}
            ${m.groundTruthWealth ? `<div><b>Thực tế tài chính:</b> ${esc(m.groundTruthWealth)}</div>` : ''}
          </div>

          ${(matchedCach.length || matchedCombos.length) ? `
            <div class="nt-star-chips">
              ${matchedCach.map(c => `<span class="nt-star-chip is-cachcuc">${esc(c)}</span>`).join('')}
              ${matchedCombos.map(s => `<span class="nt-star-chip">${esc(s)}</span>`).join('')}
            </div>
          ` : ''}

          ${m.cautionNote ? `<div class="nt-caution-note"><b>⚠️ Điểm dị biệt cần lưu ý:</b> ${esc(m.cautionNote)}</div>` : ''}
        </article>
      `;
    }).join('');

    const emptyStateHtml = `
      <article class="nt-section-card nt-emp-empty-card nt-flow-unit" data-flow-order="1">
        <div class="nt-emp-empty-title">🔍 Chưa có lá số mẫu nào vượt cổng lọc Cách 1 hoặc Cách 2</div>
        <p class="nt-emp-empty-desc">Hệ thống đã kiểm tra toàn bộ ${corpusSize} lá số thực nghiệm nhưng chưa có mẫu nào trùng đồng thời 4 điều kiện Cách 1 (Chính tinh + Lộc Tồn + Thái Tuế + Mệnh) hoặc trùng bộ sao đặc thù Cách 2 trên Tam Phương Tứ Chính 12 cung.</p>
      </article>
    `;

    rightCol.innerHTML = summaryCardHtml + (matchesCardsHtml || emptyStateHtml);
    scheduleRebalanceNtOverflow();
  }

  // -------------------------------------------------------------------------
  // 6. Khối 4 — Tổng Luận 6 Phần Quan Trọng Nâng Cấp (#nt-tong-luan-6)
  // -------------------------------------------------------------------------
  function renderStructuredObjectList(obj, excludeKeys) {
    if (!obj || typeof obj !== 'object') return '';
    const skip = new Set(excludeKeys || []);
    const blocks = [];
    for (const [k, v] of Object.entries(obj)) {
      if (skip.has(k) || /^predicted[A-Z]/.test(k) || v === undefined || v === null) continue;
      if (Array.isArray(v) && v.length) {
        blocks.push(`<ul class="pa5-tl-bullet-list">${v.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>`);
      } else if (typeof v === 'string' && v.trim()) {
        blocks.push(`<p class="pa5-tl-text">${fmtLabeledLine(v)}</p>`);
      } else if (typeof v === 'object' && !Array.isArray(v)) {
        const inner = renderStructuredObjectList(v, []);
        if (inner) blocks.push(inner);
      }
    }
    return blocks.join('');
  }

  // Normalize Đại hạn / Tiểu hạn score into Cách C unified 1-direction favorability scale (0% -> 100%, higher is ALWAYS better)
  function hanToneInfo(item) {
    const scorePct = Math.max(0, Math.min(100, safeNum(item && item.scorePct, 60)));
    let cls = 'is-mid';
    let verdict = 'Bình hòa';
    if (scorePct >= 80) {
      cls = 'is-good';
      verdict = 'Rất tốt';
    } else if (scorePct >= 66) {
      cls = 'is-good';
      verdict = 'Tốt';
    } else if (scorePct >= 45) {
      cls = 'is-mid';
      verdict = 'Bình hòa';
    } else if (scorePct >= 25) {
      cls = 'is-warn';
      verdict = 'Xấu nhẹ';
    } else {
      cls = 'is-warn';
      verdict = 'Rất xấu';
    }
    const pillText = `Độ thuận lợi: ${scorePct}% (${verdict})`;
    return { scorePct, cls, verdict, pillText };
  }

  // Map 0..100 score to CSS tone class (.is-good/.is-mid/.is-warn); invert only when isRiskAxis=true
  function dualChipToneClass(pct, isRiskAxis) {
    if (isRiskAxis) {
      if (pct >= 66) return 'is-warn';
      if (pct <= 44) return 'is-good';
      return 'is-mid';
    }
    if (pct >= 66) return 'is-good';
    if (pct <= 44) return 'is-warn';
    return 'is-mid';
  }

  // Render compact dual-axis indicator chips ONLY for Tình cảm and Bệnh tật (Cách C: 100% unified 1-direction favorability scale 0->100%)
  function buildDualAxisChipsHtml(item, safeKey) {
    if (!item || typeof item !== 'object') return '';
    const chips = [];
    if (safeKey === 'tinhcam') {
      if (typeof item.hySuPct === 'number' && isFinite(item.hySuPct)) {
        const hyPct = Math.max(2, Math.min(98, Math.round(item.hySuPct)));
        const level = hyPct >= 66 ? 'Vượng' : (hyPct >= 45 ? 'Hòa hợp' : (hyPct >= 25 ? 'Trầm' : 'Ít biến chuyển'));
        chips.push(`<span class="nt-han-dual-chip ${dualChipToneClass(hyPct, false)}">🌸 Nhân duyên &amp; Hỷ sự: ${hyPct}% (${level})</span>`);
      }
      if (typeof item.songGioPct === 'number' && isFinite(item.songGioPct)) {
        const emAmPct = Math.max(2, Math.min(98, 100 - Math.round(item.songGioPct)));
        const level = emAmPct >= 66 ? 'Êm ấm' : (emAmPct >= 45 ? 'Dao động nhẹ' : (emAmPct >= 25 ? 'Dễ va chạm' : 'Sóng gió lớn'));
        chips.push(`<span class="nt-han-dual-chip ${dualChipToneClass(emAmPct, false)}">🕊️ Độ êm ấm tình cảm: ${emAmPct}% (${level})</span>`);
      }
    } else if (safeKey === 'benhtat') {
      if (typeof item.noiTangPct === 'number' && isFinite(item.noiTangPct)) {
        const ntPct = Math.max(2, Math.min(98, Math.round(item.noiTangPct)));
        const level = ntPct >= 66 ? 'Khỏe' : (ntPct >= 45 ? 'Trung bình' : (ntPct >= 25 ? 'Yếu' : 'Rất yếu'));
        chips.push(`<span class="nt-han-dual-chip ${dualChipToneClass(ntPct, false)}">🫀 Sinh lực nội tạng: ${ntPct}% (${level})</span>`);
      }
      if (typeof item.ngoaiCanhRiskPct === 'number' && isFinite(item.ngoaiCanhRiskPct)) {
        const anToanPct = Math.max(2, Math.min(98, 100 - Math.round(item.ngoaiCanhRiskPct)));
        const level = anToanPct >= 66 ? 'Ổn định' : (anToanPct >= 45 ? 'Cần lưu ý' : (anToanPct >= 25 ? 'Kém an toàn' : 'Rủi ro cao'));
        chips.push(`<span class="nt-han-dual-chip ${dualChipToneClass(anToanPct, false)}">🛡️ An toàn ngoại cảnh: ${anToanPct}% (${level})</span>`);
      }
    }
    return chips.length ? `<div class="nt-han-dual-chips">${chips.join('')}</div>` : '';
  }

  // Render 3-school Good/Bad breakdown (Khâm Thiên, Phi tinh Lương Phái, NAM PHÁI CHUNG)
  function renderThreeSchoolGridHtml(schoolFindings, compactMode) {
    const list = Array.isArray(schoolFindings) ? schoolFindings.filter(Boolean) : [];
    if (!list.length) return '';
    const cardsHtml = list.map(sf => {
      const verdict = (sf.verdict === 'good' || sf.verdict === 'warn') ? sf.verdict : 'mid';
      const toneCls = verdict === 'good' ? 'is-good' : (verdict === 'warn' ? 'is-warn' : 'is-mid');
      const schoolLabel = safeText(sf.schoolLabel, 'Trường phái');
      const verdictText = safeText(
        sf.verdictText,
        verdict === 'good' ? 'Tốt' : (verdict === 'warn' ? 'Xấu / Lưu ý' : 'Hai chiều')
      );
      const goodText = safeText(sf.goodText, 'Chưa có cát hóa nổi bật từ phái này.');
      const badText = safeText(sf.badText, 'Không ghi nhận xung phá đáng ngại.');
      return `
        <div class="nt-4p-item">
          <div class="nt-4p-head">
            <span class="nt-4p-school">${esc(schoolLabel)}</span>
            <span class="nt-4p-verdict ${toneCls}">${esc(verdictText)}</span>
          </div>
          <div class="nt-4p-line is-good"><b>Tốt:</b> ${esc(goodText)}</div>
          <div class="nt-4p-line is-bad"><b>Xấu:</b> ${esc(badText)}</div>
        </div>
      `;
    }).join('');
    return `<div class="${compactMode ? 'nt-4p-list' : 'nt-4p-grid'}">${cardsHtml}</div>`;
  }

  // Render dedicated "Chi tiết sự việc & Bộ sao" Good/Bad event-star breakdown
  function renderEventStarDetailHtml(eventStarDetail, isTableCell) {
    if (!eventStarDetail || typeof eventStarDetail !== 'object') return '';
    const rawGood = Array.isArray(eventStarDetail.goodEvents) ? eventStarDetail.goodEvents.filter(Boolean) : [];
    const rawBad = Array.isArray(eventStarDetail.badEvents) ? eventStarDetail.badEvents.filter(Boolean) : [];
    const goodEvents = isTableCell ? rawGood.slice(0, 2) : rawGood;
    const badEvents = isTableCell ? rawBad.slice(0, 2) : rawBad;
    const headline = safeText(eventStarDetail.headline, '');
    if (!goodEvents.length && !badEvents.length && !headline) return '';

    const renderGroup = (items, isBad) => items.map(ev => {
      const evText = safeText(ev.event, '');
      const starsText = safeText(ev.stars, '');
      const schoolsText = safeText(ev.schools, '');
      if (!evText && !starsText) return '';
      return `
        <div class="nt-ev-item ${isBad ? 'is-bad' : 'is-good'}">
          <div class="nt-ev-row">
            <span class="nt-ev-tag ${isBad ? 'is-bad' : 'is-good'}">${isBad ? 'Xấu' : 'Tốt'}</span>
            <span class="nt-ev-text">${esc(evText)}</span>
          </div>
          ${starsText ? `<div class="nt-ev-stars"><b>Bộ sao:</b> ${esc(starsText)}${schoolsText ? ` <span class="nt-ev-schools">(${esc(schoolsText)})</span>` : ''}</div>` : ''}
        </div>
      `;
    }).join('');

    const itemsHtml = [
      renderGroup(goodEvents, false),
      renderGroup(badEvents, true),
    ].filter(Boolean).join('');

    return `
      <div class="nt-ev-box${isTableCell ? ' is-cell' : ''}">
        ${isTableCell ? '' : '<div class="nt-ev-title">📌 Chi tiết sự việc &amp; Bộ sao</div>'}
        ${itemsHtml || `<div class="nt-ev-headline">${esc(headline)}</div>`}
      </div>
    `;
  }

  // Render collapsible Đại hạn -> 10 Tiểu hạn accordion for the first 5 Tổng Luận tabs
  function renderDaiVanHanAccordion(daiVanHan, sectionKey) {
    if (daiVanHan === undefined) return '';
    const cycles = Array.isArray(daiVanHan) ? daiVanHan : [];
    const safeKey = String(sectionKey || 'pillar').replace(/[^a-z0-9_-]/gi, '');
    const topicMap = {
      taichinh: 'taiChinh',
      nghenghiep: 'ngheNghiep',
      nhadat: 'nhaDatBds',
      benhtat: 'benhTat',
      tinhcam: 'tinhCam',
    };
    const topicKey = topicMap[safeKey.toLowerCase()] || 'taiChinh';

    if (!cycles.length) {
      return `
        <section class="nt-han-section" aria-label="Hạn Tốt Xấu Qua Từng Đại Hạn">
          <div class="nt-han-head">
            <h5>⏳ Hạn Tốt Xấu Qua Từng Đại Hạn</h5>
            <span class="nt-han-hint">Chưa có dữ liệu từng Đại hạn cho mục này.</span>
          </div>
        </section>
      `;
    }

    const itemsHtml = cycles.map((dv, idx) => {
      if (!dv || typeof dv !== 'object') return '';
      const order = safeNum(dv.order, idx + 1);
      const aStart = safeNum(dv.aStart, 0);
      const aEnd = safeNum(dv.aEnd, 0);
      const yStart = safeNum(dv.yStart, 0);
      const yEnd = safeNum(dv.yEnd, 0);
      const cungKey = safeText(dv.cungKey, 'Mệnh');
      const chi = safeText(dv.chi, '');
      const isCurrent = Boolean(dv.isCurrent);
      const summary = safeText(dv.summary, '');
      const dvTone = hanToneInfo(dv);
      const panelId = `nt-han-th-${safeKey}-${order}-${idx}`;
      const yearsLabel = (yStart > 0 && yEnd > 0) ? ` (${yStart}–${yEnd})` : '';
      const chiLabel = chi ? ` (${esc(chi)})` : '';
      const tieuHanList = Array.isArray(dv.tieuHan) ? dv.tieuHan : [];

      const tieuHanHtml = tieuHanList.length
        ? `
          <div class="nt-table-wrap nt-han-th-list">
            <table class="nt-han-th-table">
              <thead>
                <tr>
                  <th scope="col">Năm / Tuổi ÂL &amp; Tiểu hạn</th>
                  <th scope="col">Đánh giá / Chỉ số</th>
                  <th scope="col">Tốt / Xấu theo 3 phái</th>
                  <th scope="col">Chi tiết sự việc &amp; Bộ sao</th>
                </tr>
              </thead>
              <tbody>
                ${tieuHanList.map(th => {
                  if (!th || typeof th !== 'object') return '';
                  const year = safeNum(th.year, 0);
                  const canChi = safeText(th.canChi, '');
                  const tuoiAl = safeNum(th.tuoiAl, 0);
                  const thCung = safeText(th.tieuHanCung, 'Mệnh');
                  const thChi = safeText(th.tieuHanChi, '');
                  const isCurYear = Boolean(th.isCurrentYear);
                  const thSummary = safeText(
                    th.summary || (th.eventStarDetail && th.eventStarDetail.headline),
                    'Chi tiết diễn biến Tiểu hạn trong năm.'
                  );
                  const thTone = hanToneInfo(th);
                  const thDualChipsHtml = buildDualAxisChipsHtml(th, safeKey);
                  const th3pHtml = renderThreeSchoolGridHtml(th.schoolFindings, true);
                  const thEvHtml = renderEventStarDetailHtml(th.eventStarDetail, true);
                  const hddAttrs = year > 0
                    ? ` data-hdd-year="${year}" data-hdd-dv="${order}" data-hdd-topic="${esc(topicKey)}"`
                    : '';
                  const hddBtnHtml = year > 0
                    ? '<button type="button" class="vqv-hdd-yr-btn" aria-expanded="false">Xem 12 tháng chi tiết</button>'
                    : '';

                  return `
                    <tr class="nt-han-th-row${isCurYear ? ' is-current-year' : ''}${thDualChipsHtml ? ' has-dual-chips' : ''}"${hddAttrs}>
                      <td class="nt-han-th-col-time" data-label="Năm / Tuổi ÂL &amp; Tiểu hạn">
                        <div class="nt-han-th-meta">
                          <span class="nt-han-th-time">Năm ${year > 0 ? year : 'đang xét'}${canChi ? ` (${esc(canChi)})` : ''} · ${tuoiAl} tuổi ÂL · Tiểu hạn ${esc(thCung)}${thChi ? ` (${esc(thChi)})` : ''}</span>
                          ${isCurYear ? '<span class="nt-han-now-tag is-year">Năm đang xem</span>' : ''}
                          ${hddBtnHtml}
                        </div>
                      </td>
                      <td class="nt-han-th-col-score" data-label="Đánh giá / Chỉ số">
                        <div class="nt-han-th-score-wrap">
                          <span class="pa5-dv-overall-badge nt-han-score-badge nt-han-score-pill ${thTone.cls}">${esc(thTone.pillText)}</span>
                          ${thDualChipsHtml}
                        </div>
                      </td>
                      <td class="nt-han-th-col-4p" data-label="Tốt / Xấu theo 3 phái">
                        ${th3pHtml || '<span class="nt-han-empty-inline">Đang tổng hợp tín hiệu 3 phái.</span>'}
                      </td>
                      <td class="nt-han-th-col-ev" data-label="Chi tiết sự việc &amp; Bộ sao">
                        ${thSummary ? `<div class="nt-han-th-summary">${esc(thSummary)}</div>` : ''}
                        ${thEvHtml}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `
        : '<p class="nt-han-empty">Chưa có danh sách Tiểu hạn trong Đại hạn này.</p>';
      const dvDualChipsHtml = buildDualAxisChipsHtml(dv, safeKey);
      const dv3pHtml = renderThreeSchoolGridHtml(dv.schoolFindings, false);
      const dvEvHtml = renderEventStarDetailHtml(dv.eventStarDetail, false);
      const dvConclusionBlock = (dv3pHtml || dvEvHtml)
        ? `
          <div class="nt-han-dv-4p">
            <div class="nt-han-dv-4p-head">🧭 Kết luận 3 phái (Tốt / Xấu) &amp; Chi tiết sự việc – Bộ sao</div>
            ${dv3pHtml}
            ${dvEvHtml}
          </div>
        `
        : '';

      return `
        <article class="nt-han-dv-item${isCurrent ? ' is-current' : ''}">
          <button type="button" class="nt-han-dv-toggle" aria-expanded="false" aria-controls="${esc(panelId)}">
            <span class="nt-han-dv-title">
              <span class="nt-han-dv-main">Đại hạn ${order}: ${aStart}–${aEnd} tuổi${yearsLabel} · Cung ${esc(cungKey)}${chiLabel}</span>
              ${isCurrent ? '<span class="nt-han-now-tag">Hiện tại</span>' : ''}
            </span>
            <span class="nt-han-dv-right">
              <span class="pa5-dv-overall-badge nt-han-score-badge nt-han-score-pill ${dvTone.cls}">${esc(dvTone.pillText)}</span>
              <span class="nt-han-chevron" aria-hidden="true">▾</span>
            </span>
          </button>
          ${summary ? `<p class="nt-han-dv-summary">${esc(summary)}</p>` : ''}
          ${dvDualChipsHtml}
          ${dvConclusionBlock}
          <div id="${esc(panelId)}" class="nt-han-th-panel" hidden>
            ${tieuHanHtml}
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="nt-han-section" aria-label="Hạn Tốt Xấu Qua Từng Đại Hạn">
        <div class="nt-han-head">
          <h5>⏳ Hạn Tốt Xấu Qua Từng Đại Hạn</h5>
          <span class="nt-han-hint">Thang thuận lợi 0–100% (số càng cao càng tốt) · Bấm vào từng Đại hạn để mở 10 năm Tiểu hạn.</span>
        </div>
        <div class="nt-han-list">${itemsHtml}</div>
      </section>
    `;
  }

  function renderTongLuan6Section(data) {
    const el = byId('nt-tong-luan-6');
    if (!el) return;

    const isPreview = Boolean((data && data._preview && data._preview.isPreview) || isSessionPreview());
    const meta = (data && data.meta) || {};
    const pl = (data && data.pillars) || {};
    const hasPillar = (key) => Boolean(pl[key] && typeof pl[key] === 'object' && Object.keys(pl[key]).length);
    const showTc = !isPreview || hasPillar('taiChinh');
    const showNn = !isPreview || hasPillar('ngheNghiep');
    const showNd = !isPreview || hasPillar('nhaDatBds');
    const showBt = !isPreview || hasPillar('benhTat');
    const showTm = !isPreview || hasPillar('tinhCam');
    const showTh = !isPreview || hasPillar('tamHon');
    const tc = pl.taiChinh || {};
    const nn = pl.ngheNghiep || {};
    const nd = pl.nhaDatBds || {};
    const bt = pl.benhTat || {};
    const tm = pl.tinhCam || {};
    const th = pl.tamHon || {};

    const subjectName = safeText(meta.subjectName, 'Bạn');
    const gScore = safeNum(meta.globalScore, 75);
    const cleanCnt = safeNum(meta.cleanPalacesCount, 6);
    const consensus = safeNum(meta.internalConsensusPct, 95);

    // Phần 1: Tài chính
    const tcWarnings = asList(tc.warnings);
    const tcSubBoxes = [
      tc.tuVsTan ? `<div class="nt-sub-box"><b>⚖️ Thế Tụ vs Tán dòng tiền:</b> ${esc(tc.tuVsTan)}</div>` : '',
      tc.threeBuckets ? `<div class="nt-sub-box"><b>🏦 Tiền mặt (Tài) · Quỹ/Đầu tư (Huynh) · Tài sản lớn (Điền):</b> ${esc(tc.threeBuckets)}</div>` : '',
      tc.leverageKhongKiep ? `<div class="nt-sub-box"><b>⚡ Đòn bẩy vốn &amp; Tính Không:</b> ${esc(tc.leverageKhongKiep)}</div>` : '',
      tc.tuanHoanLoc ? `<div class="nt-sub-box"><b>🔄 Tuần hoàn Lộc &amp; Điểm tụ Kỵ:</b> ${esc(tc.tuanHoanLoc)}</div>` : '',
      tc.xayVsSua ? `<div class="nt-sub-box"><b>🛠️ Chu kỳ Xây (mở rộng) vs Sửa (bảo toàn):</b> ${esc(tc.xayVsSua)}</div>` : '',
      tc.laiNhanNote ? `<div class="nt-sub-box"><b>🧭 Lai Nhân Cung &amp; Can cung Tài:</b> ${esc(tc.laiNhanNote)}</div>` : '',
    ].filter(Boolean);
    const tcBullets = asList(tc.cashflowSources || tc.details || tc.bullets);
    const tcExtra = renderStructuredObjectList(tc, [
      'rankLabel', 'tierLabel', 'summary', 'tuVsTan', 'threeBuckets',
      'leverageKhongKiep', 'tuanHoanLoc', 'xayVsSua', 'laiNhanNote',
      'cashflowSources', 'details', 'bullets', 'warnings', 'wealthTier',
      'predictedWealthTier', 'daiVanHan'
    ]);

    const taiChinhHtml = `
      <article id="nt-tl-taichinh" class="pa5-tl-pillar nt-tl-pillar" data-nt-pillar="taichinh">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-taichinh">
          <span class="nt-tl-sec-title">💰 Phần 1: Tài chính &amp; Chiến lược Dòng tiền</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(tc.rankLabel || tc.tierLabel || tc.wealthTier, 'Phân tích đa phái'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-taichinh" class="nt-tl-sec-body">
          ${tc.summary ? `<p class="pa5-tl-text">${esc(tc.summary)}</p>` : ''}
          ${tcSubBoxes.length ? `<div class="nt-sub-grid">${tcSubBoxes.join('')}</div>` : ''}
          ${tcBullets.length ? `<ul class="pa5-tl-bullet-list">${tcBullets.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>` : ''}
          ${tcExtra}
          ${tcWarnings.length ? `<div class="pa5-tl-warn-box"><b>⚠️ Lưu ý dòng tiền &amp; tán lộc:</b> ${esc(tcWarnings.join(' '))}</div>` : ''}
          ${renderDaiVanHanAccordion(tc.daiVanHan, 'taichinh')}
        </div>
      </article>
    `;

    // Phần 2: Nghề nghiệp
    const nnProfs = asList(nn.professions);
    const nnPhuHop = (nn.nganhNghePhuHop && typeof nn.nganhNghePhuHop === 'object') ? nn.nganhNghePhuHop : null;
    const nnPhuHopTags = nnPhuHop ? asList(nnPhuHop.tags) : [];
    const nnPhuHopSummary = nnPhuHop ? safeText(nnPhuHop.summary, '') : '';
    const nnPhuHopHtml = (nnPhuHopTags.length || nnPhuHopSummary)
      ? `
        <div class="nt-sub-box nt-nghenghiep-phuhop" id="nt-nghenghiep-phuhop">
          <b>🎯 Ngành nghề phù hợp (đối chiếu nhóm sao lá số):</b>
          ${nnPhuHopTags.length ? `<div class="pa5-tl-tag-row">${nnPhuHopTags.map(t => `<span class="pa5-tl-prof-tag">${esc(t)}</span>`).join('')}</div>` : ''}
          ${nnPhuHopSummary ? `<p class="pa5-tl-text nt-phuhop-summary">${esc(nnPhuHopSummary)}</p>` : ''}
        </div>
      `
      : '';
    const nnReasons = asList(nn.reasons || nn.details || nn.bullets);
    const nnWarnings = asList(nn.warnings);
    const nnSubBoxes = [
      nn.ownerVsEmployee ? `<div class="nt-sub-box"><b>👔 Làm chủ / Kinh doanh vs Chuyên môn / Làm công:</b> ${esc(nn.ownerVsEmployee)}</div>` : '',
      nn.dungSinhKhac ? `<div class="nt-sub-box"><b>⚙️ Dụng Sinh vs Dụng Khắc &amp; Quan–Tài:</b> ${esc(nn.dungSinhKhac)}</div>` : '',
      nn.mainStarGroup ? `<div class="nt-sub-box"><b>⭐ Nhóm Chính tinh &amp; Trung tinh nghề nghiệp:</b> ${esc(nn.mainStarGroup)}</div>` : '',
      nn.empiricalNote ? `<div class="nt-sub-box"><b>🎯 Đối chiếu thực nghiệm:</b> ${esc(nn.empiricalNote)}</div>` : '',
    ].filter(Boolean);
    const nnExtra = renderStructuredObjectList(nn, [
      'amplitude', 'roleLabel', 'summary', 'ownerVsEmployee', 'dungSinhKhac',
      'mainStarGroup', 'empiricalNote', 'professions', 'nganhNghePhuHop',
      'reasons', 'details', 'bullets', 'warnings',
      'predictedOwnerVsEmployee', 'predictedCareerDomain', 'daiVanHan'
    ]);

    const ngheHtml = `
      <article id="nt-tl-nghenghiep" class="pa5-tl-pillar nt-tl-pillar" data-nt-pillar="nghenghiep">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-nghenghiep">
          <span class="nt-tl-sec-title">💼 Phần 2: Nghề nghiệp &amp; Biên độ thu nhập</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(nn.amplitude || nn.roleLabel, 'Định hướng sự nghiệp'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-nghenghiep" class="nt-tl-sec-body">
          ${nnProfs.length ? `
            <div class="pa5-tl-subblock">
              <b>Ngành nghề nổi trội:</b>
              <div class="pa5-tl-tag-row">${nnProfs.map(p => `<span class="pa5-tl-prof-tag">${esc(p)}</span>`).join('')}</div>
            </div>
          ` : ''}
          ${nnPhuHopHtml}
          ${nn.summary ? `<p class="pa5-tl-text">${esc(nn.summary)}</p>` : ''}
          ${nnSubBoxes.length ? `<div class="nt-sub-grid">${nnSubBoxes.join('')}</div>` : ''}
          ${nnReasons.length ? `<ul class="pa5-tl-bullet-list">${nnReasons.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>` : ''}
          ${nnExtra}
          ${nnWarnings.length ? `<div class="pa5-tl-warn-box"><b>⚠️ Lưu ý sự nghiệp:</b> ${esc(nnWarnings.join(' '))}</div>` : ''}
          ${renderDaiVanHanAccordion(nn.daiVanHan, 'nghenghiep')}
        </div>
      </article>
    `;

    // Phần 3: Nhà đất, Hình dáng nhà, Dáng dấp mộ phần & Đầu tư BĐS (Tách 3 thẻ rõ ràng + cảnh báo)
    const hdn = (nd.hinhDangNha && typeof nd.hinhDangNha === 'object') ? nd.hinhDangNha : {};
    const ddmp = (nd.dangDapMoPhan && typeof nd.dangDapMoPhan === 'object') ? nd.dangDapMoPhan : {};
    const dtnm = (nd.datNhaNenMuaDauTu && typeof nd.datNhaNenMuaDauTu === 'object') ? nd.datNhaNenMuaDauTu : {};
    const ndWarnings = asList(nd.warnings);

    const hdnMinor = asList(hdn.minorStarsDetails);
    const hdnSides = asList(hdn.fourSidesContext);

    const ddmpPositions = Array.isArray(ddmp.sixPositionsMap)
      ? ddmp.sixPositionsMap
      : (ddmp.sixPositionsMap && typeof ddmp.sixPositionsMap === 'object'
        ? Object.entries(ddmp.sixPositionsMap).map(([k, v]) => ({ position: k, detail: v }))
        : []);
    const ddmpMinor = asList(ddmp.minorStarsGrave);
    const ddmpVcdPhu = asList(ddmp.vcdAndPhuThoRefs);

    const dtnmRec = asList(dtnm.recommendedTypes);
    const dtnmAvoid = asList(dtnm.avoidTypes);
    const ndExtra = renderStructuredObjectList(nd, [
      'strategyLabel', 'predictedBdsStrategy', 'hinhDangNha', 'dangDapMoPhan', 'datNhaNenMuaDauTu', 'warnings', 'daiVanHan'
    ]);

    const nhaDatHtml = `
      <article id="nt-tl-nhadat" class="pa5-tl-pillar pa5-tl-pillar-full nt-tl-pillar" data-nt-pillar="nhadat">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-nhadat">
          <span class="nt-tl-sec-title">🏠 Phần 3: Nhà đất, Hình dáng nhà, Dáng Dấp Mộ Phần &amp; Đầu tư BĐS</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(nd.strategyLabel, 'Tích lũy & Đầu tư BĐS'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-nhadat" class="nt-tl-sec-body">
          <div class="nt-bds-three-grid">
            <section class="nt-bds-card">
              <h5>🏡 3.1. Hình dáng nhà bạn &amp; Môi trường 4 phía</h5>
              ${hdn.summary ? `<p class="pa5-tl-text">${esc(hdn.summary)}</p>` : ''}
              ${hdn.mainStarDesc ? `<div class="nt-sub-box"><b>Chính tinh tại Điền Trạch:</b> ${esc(hdn.mainStarDesc)}</div>` : ''}
              ${hdn.tuanTrietEffect ? `<div class="nt-sub-box"><b>Tuần / Triệt án ngữ hoặc chiếu:</b> ${esc(hdn.tuanTrietEffect)}</div>` : ''}
              ${hdnMinor.length ? `
                <div class="nt-subhead-sm">Các sao trung tinh / bàng tinh tại Điền:</div>
                <ul class="pa5-tl-bullet-list">${hdnMinor.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
              ${hdnSides.length ? `
                <div class="nt-subhead-sm">Môi trường 4 phía xung quanh nhà:</div>
                <ul class="pa5-tl-bullet-list">${hdnSides.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
            </section>

            <section class="nt-bds-card">
              <h5>⛩️ 3.2. Dáng Dấp Mộ Phần &amp; Âm phần dòng họ</h5>
              ${ddmp.summary ? `<p class="pa5-tl-text">${esc(ddmp.summary)}</p>` : ''}
              ${ddmpPositions.length ? `
                <div class="nt-subhead-sm">Bản đồ 6 vị trí Âm phần:</div>
                <ul class="pa5-tl-bullet-list">${ddmpPositions.map(p => `<li>${fmtLabeledLine(p)}</li>`).join('')}</ul>
              ` : ''}
              ${ddmp.mainStarGrave ? `<div class="nt-sub-box"><b>Chính tinh tại Phúc Đức (Chính Mộ):</b> ${esc(ddmp.mainStarGrave)}</div>` : ''}
              ${ddmp.tuanTrietGrave ? `<div class="nt-sub-box"><b>Tuần / Triệt tại cung Phúc:</b> ${esc(ddmp.tuanTrietGrave)}</div>` : ''}
              ${ddmpMinor.length ? `
                <div class="nt-subhead-sm">Trung tinh &amp; Vòng Tràng Sinh tại Âm phần:</div>
                <ul class="pa5-tl-bullet-list">${ddmpMinor.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
              ${ddmp.lineageRelation ? `<div class="nt-sub-box"><b>Quan hệ dòng họ &amp; phúc ấm:</b> ${esc(ddmp.lineageRelation)}</div>` : ''}
              ${ddmpVcdPhu.length ? `
                <div class="nt-subhead-sm">Thế Phúc cung Vô Chính Diệu &amp; Phú thơ đối chiếu:</div>
                <ul class="pa5-tl-bullet-list">${ddmpVcdPhu.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
            </section>

            <section class="nt-bds-card">
              <h5>📈 3.3. Các dạng đất/nhà nên mua &amp; Chiến lược đầu tư sinh lời</h5>
              ${dtnmRec.length ? `
                <div class="nt-subhead-sm">Dạng nhà đất nên ưu tiên mua / đầu tư:</div>
                <ul class="pa5-tl-bullet-list">${dtnmRec.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
              ${dtnmAvoid.length ? `
                <div class="nt-subhead-sm">Dạng nhà đất nên tránh hoặc cần xét kỹ:</div>
                <ul class="pa5-tl-bullet-list">${dtnmAvoid.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>
              ` : ''}
              ${dtnm.timingAndPhiHoa ? `<div class="nt-sub-box"><b>Thời điểm &amp; Phi Hóa Điền–Tài–Phúc:</b> ${esc(dtnm.timingAndPhiHoa)}</div>` : ''}
              ${dtnm.fengShuiAction ? `<div class="nt-sub-box"><b>Bố trí Dương trạch (Động/Tĩnh):</b> ${esc(dtnm.fengShuiAction)}</div>` : ''}
            </section>
          </div>

          ${ndExtra}
          ${ndWarnings.length ? `
            <div class="pa5-tl-warn-box">
              <b>⚠️ Cảnh báo pháp lý &amp; thực tế Bất động sản:</b>
              <ul class="nt-inline-warn-list">${ndWarnings.map(w => `<li>${fmtLabeledLine(w)}</li>`).join('')}</ul>
            </div>
          ` : ''}
          ${renderDaiVanHanAccordion(nd.daiVanHan, 'nhadat')}
        </div>
      </article>
    `;

    // Phần 4: Bệnh tật
    const btWarnings = asList(bt.warnings || bt.duongSinh);
    const btList = asList(bt.organRisks || bt.details || bt.bullets);
    const btSubBoxes = [
      bt.occupationalRisk ? `<div class="nt-sub-box"><b>⚙️ Áp lực nghề nghiệp (Tật – Nô – Phúc):</b> ${esc(bt.occupationalRisk)}</div>` : '',
      bt.daiVanAlert ? `<div class="nt-sub-box"><b>⏳ Chu kỳ Đại vận cần phòng:</b> ${esc(bt.daiVanAlert)}</div>` : '',
      bt.rescueStars ? `<div class="nt-sub-box"><b>🛡️ Sao cứu giải &amp; Phục hồi:</b> ${esc(bt.rescueStars)}</div>` : '',
    ].filter(Boolean);
    const btExtra = renderStructuredObjectList(bt, [
      'badge', 'summary', 'occupationalRisk', 'daiVanAlert', 'rescueStars',
      'organRisks', 'details', 'bullets', 'warnings', 'duongSinh',
      'predictedLongevityRisk', 'daiVanHan'
    ]);
    const benhTatHtml = `
      <article id="nt-tl-benhtat" class="pa5-tl-pillar pa5-tl-pillar-full nt-tl-pillar" data-nt-pillar="benhtat">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-benhtat">
          <span class="nt-tl-sec-title">🩺 Phần 4: Bệnh tật, Sinh nghề tử nghiệp &amp; Sức khỏe 3 phái</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(bt.badge, 'Đối chiếu 3 phái'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-benhtat" class="nt-tl-sec-body">
          ${bt.summary ? `<p class="pa5-tl-text">${esc(bt.summary)}</p>` : ''}
          ${btSubBoxes.length ? `<div class="nt-sub-grid">${btSubBoxes.join('')}</div>` : ''}
          ${btList.length ? `<ul class="pa5-tl-bullet-list">${btList.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>` : ''}
          ${btExtra}
          ${btWarnings.length ? `<div class="pa5-tl-warn-box"><b>🌱 Gợi ý dưỡng sinh &amp; phòng ngừa:</b> ${esc(btWarnings.join(' '))}</div>` : ''}
          ${renderDaiVanHanAccordion(bt.daiVanHan, 'benhtat')}
        </div>
      </article>
    `;

    // Phần 5: Tình cảm
    const tmChain = asList(tm.marryChain || tm.details || tm.bullets);
    const tmAdvice = asList(tm.advice || tm.warnings);
    const tmSubBoxes = [
      tm.activeVsPassive ? `<div class="nt-sub-box"><b>💞 Chủ động (Mệnh/Phối) vs Bị động (Tật/Nô):</b> ${esc(tm.activeVsPassive)}</div>` : '',
      tm.genderStarAnalysis ? `<div class="nt-sub-box"><b>☯️ Nam tinh / Nữ tinh (Khâm Thiên):</b> ${esc(tm.genderStarAnalysis)}</div>` : '',
      tm.phiHoaFamily ? `<div class="nt-sub-box"><b>🔗 Phi Hóa gia đạo Phu – Điền – Phúc:</b> ${esc(tm.phiHoaFamily)}</div>` : '',
      tm.timingTriggers ? `<div class="nt-sub-box"><b>📅 Năm hạn ứng kỳ tình cảm:</b> ${esc(tm.timingTriggers)}</div>` : '',
    ].filter(Boolean);
    const tmExtra = renderStructuredObjectList(tm, [
      'badge', 'harmony', 'summary', 'activeVsPassive', 'genderStarAnalysis',
      'phiHoaFamily', 'timingTriggers', 'marryChain', 'details', 'bullets',
      'advice', 'warnings', 'predictedMarriageStable', 'stabilityScore', 'daiVanHan'
    ]);
    const tinhCamHtml = `
      <article id="nt-tl-tinhcam" class="pa5-tl-pillar pa5-tl-pillar-full nt-tl-pillar" data-nt-pillar="tinhcam">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-tinhcam">
          <span class="nt-tl-sec-title">❤️ Phần 5: Tình cảm, Hôn nhân &amp; Ứng kỳ duyên phận</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(tm.badge, 'Chuỗi Phu – Điền – Phúc'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-tinhcam" class="nt-tl-sec-body">
          ${(tm.harmony || tm.summary) ? `<p class="pa5-tl-text">${esc(tm.harmony || tm.summary)}</p>` : ''}
          ${tmSubBoxes.length ? `<div class="nt-sub-grid">${tmSubBoxes.join('')}</div>` : ''}
          ${tmChain.length ? `<ul class="pa5-tl-bullet-list">${tmChain.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>` : ''}
          ${tmExtra}
          ${tmAdvice.length ? `<div class="pa5-tl-warn-box"><b>💐 Giữ gìn hòa khí &amp; hóa giải:</b> ${esc(tmAdvice.join(' '))}</div>` : ''}
          ${renderDaiVanHanAccordion(tm.daiVanHan, 'tinhcam')}
        </div>
      </article>
    `;

    // Phần 6: Ẩn Sâu Trong Tâm Hồn
    const thHighlights = asList(th.highlights || th.details || th.bullets);
    const thAdvice = asList(th.advice || th.guidance || th.warnings);
    const thSubBoxes = [
      th.laiNhanOrigin ? `<div class="nt-sub-box"><b>🧭 Lai Nhân Cung &amp; Gốc rễ nhân duyên:</b> ${esc(th.laiNhanOrigin)}</div>` : '',
      th.selfTransformFlow ? `<div class="nt-sub-box"><b>🔄 Tự Hóa xuất / nhập &amp; Cơ chế tâm lý:</b> ${esc(th.selfTransformFlow)}</div>` : '',
      th.hiddenKyCluster ? `<div class="nt-sub-box"><b>🔍 Điểm tụ áp lực ẩn sâu trong nội tâm:</b> ${esc(th.hiddenKyCluster)}</div>` : '',
      th.ancestralSoulLink ? `<div class="nt-sub-box"><b>⛩️ Mạch nối Phúc – Di – Phối – Âm phần:</b> ${esc(th.ancestralSoulLink)}</div>` : '',
    ].filter(Boolean);
    const thExtra = renderStructuredObjectList(th, ['badge', 'summary', 'laiNhanOrigin', 'selfTransformFlow', 'hiddenKyCluster', 'ancestralSoulLink', 'highlights', 'details', 'bullets', 'advice', 'guidance', 'warnings']);
    const tamHonHtml = `
      <article id="nt-tl-tamhon" class="pa5-tl-pillar pa5-tl-pillar-full pa5-tl-pillar-soul nt-tl-pillar" data-nt-pillar="tam_hon">
        <button type="button" class="nt-tl-sec-toggle" aria-expanded="true" aria-controls="nt-tl-body-tamhon">
          <span class="nt-tl-sec-title">🌌 Phần 6: Ẩn Sâu Trong Tâm Hồn Qua Phi Tinh</span>
          <span class="nt-tl-sec-meta">
            <span class="pa5-tl-rank-badge">${esc(safeText(th.badge, '80% Phúc Đức · 20% Tật Ách'))}</span>
            <span class="nt-tl-sec-chevron" aria-hidden="true">▾</span>
          </span>
        </button>
        <div id="nt-tl-body-tamhon" class="nt-tl-sec-body">
          ${th.summary ? `<p class="pa5-tl-text">${esc(th.summary)}</p>` : ''}
          ${thSubBoxes.length ? `<div class="nt-sub-grid">${thSubBoxes.join('')}</div>` : ''}
          ${thHighlights.length ? `<ul class="pa5-tl-bullet-list">${thHighlights.map(x => `<li>${fmtLabeledLine(x)}</li>`).join('')}</ul>` : ''}
          ${thExtra}
          ${thAdvice.length ? `<div class="pa5-tl-warn-box"><b>🌱 Nuôi dưỡng nội tâm:</b> ${esc(thAdvice.join(' '))}</div>` : ''}
        </div>
      </article>
    `;

    const jumpItems = [
      showTc ? '<button type="button" class="pa5-tl-jump is-active" data-nt-jump="nt-tl-taichinh">💰 Phần 1: Tài chính &amp; Dòng tiền</button>' : '',
      showNn ? `<button type="button" class="pa5-tl-jump${!showTc ? ' is-active' : ''}" data-nt-jump="nt-tl-nghenghiep">💼 Phần 2: Nghề nghiệp &amp; Thu nhập</button>` : '',
      showNd ? '<button type="button" class="pa5-tl-jump" data-nt-jump="nt-tl-nhadat">🏠 Phần 3: Nhà đất, Mộ phần &amp; BĐS</button>' : '',
      showBt ? '<button type="button" class="pa5-tl-jump" data-nt-jump="nt-tl-benhtat">🩺 Phần 4: Bệnh tật &amp; Sức khỏe</button>' : '',
      showTm ? '<button type="button" class="pa5-tl-jump" data-nt-jump="nt-tl-tinhcam">❤️ Phần 5: Tình cảm &amp; Hôn nhân</button>' : '',
      showTh ? '<button type="button" class="pa5-tl-jump" data-nt-jump="nt-tl-tamhon">🌌 Phần 6: Ẩn Sâu Trong Tâm Hồn</button>' : '',
    ].filter(Boolean).join('');

    const pillarBlocks = [
      showTc ? taiChinhHtml : '',
      showNn ? ngheHtml : '',
      showNd ? nhaDatHtml : '',
      showBt ? benhTatHtml : '',
      showTm ? tinhCamHtml : '',
      showTh ? tamHonHtml : '',
    ].filter(Boolean).join('');

    el.innerHTML = `
      <div class="pa5-tl-head nt-tl-head">
        <div class="pa5-tl-head-left">
          <h2 class="pa5-tl-title">📜 Tổng Luận 6 Phần Quan Trọng Nâng Cấp — <span>${esc(subjectName)}</span></h2>
          <span class="pa5-tl-global-badge">${gScore}/100 · ${cleanCnt}/12 cung sáng sạch · Đồng thuận ${consensus}%</span>
        </div>
        <nav class="pa5-tl-jumpbar nt-tl-jumpbar" aria-label="Nhảy nhanh các phần Tổng Luận">
          ${jumpItems}
        </nav>
      </div>
      <div class="pa5-tong-luan-body nt-tong-luan-body">
        <div class="pa5-tl-pillars-grid">
          ${pillarBlocks}
        </div>
      </div>
    `;

    // Helper: toggle a section header independently in-place (never collapses siblings)
    function setSectionExpanded(toggleBtn, expanded) {
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      const bodyId = toggleBtn.getAttribute('aria-controls');
      const bodyEl = bodyId ? byId(bodyId) : null;
      if (bodyEl) bodyEl.hidden = !expanded;
      const card = toggleBtn.closest('.nt-tl-pillar');
      if (card) card.classList.toggle('is-collapsed', !expanded);
    }

    el.querySelectorAll('.nt-tl-sec-toggle').forEach(btn => {
      btn.addEventListener('click', function () {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        setSectionExpanded(this, !isExpanded);
      });
    });

    el.querySelectorAll('[data-nt-jump]').forEach(btn => {
      btn.addEventListener('click', function () {
        const targetId = this.getAttribute('data-nt-jump');
        el.querySelectorAll('[data-nt-jump]').forEach(b => b.classList.toggle('is-active', b === this));
        const targetEl = byId(targetId);
        if (targetEl) {
          const secToggle = targetEl.querySelector(':scope > .nt-tl-sec-toggle');
          if (secToggle && secToggle.getAttribute('aria-expanded') !== 'true') {
            setSectionExpanded(secToggle, true);
          }
          if (typeof targetEl.scrollIntoView === 'function') {
            try {
              targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } catch (err) {
              targetEl.scrollIntoView(true);
            }
          }
        }
      });
    });

    // Toggle collapsible Đại hạn -> 10 Tiểu hạn panels (collapsed by default)
    el.querySelectorAll('.nt-han-dv-toggle').forEach(btn => {
      btn.addEventListener('click', function () {
        const expanded = this.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !expanded;
        this.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
        const panelId = this.getAttribute('aria-controls');
        const panel = panelId ? byId(panelId) : null;
        if (panel) panel.hidden = !nextExpanded;
        const item = this.closest('.nt-han-dv-item');
        if (item) item.classList.toggle('is-open', nextExpanded);
      });
    });
  }

  // -------------------------------------------------------------------------
  // 7. API Call & Report Orchestration (Strictly Post-Auth)
  // -------------------------------------------------------------------------
  function showReportError(msg) {
    const errBox = byId('nt-api-error');
    if (errBox) {
      errBox.textContent = msg;
      errBox.hidden = false;
    }
  }

  function clearReportError() {
    const errBox = byId('nt-api-error');
    if (errBox) {
      errBox.hidden = true;
      errBox.textContent = '';
    }
  }

  function clearWorkspaceData() {
    analyzeSeq += 1;
    if (analyzeAbortCtrl) {
      try { analyzeAbortCtrl.abort(); } catch (e) {}
      analyzeAbortCtrl = null;
    }
    currentR = null;
    lastData = null;
    lastRenderedOpts = null;
    hasActiveUnlockedChart = false;
    if (global.VQV_HAN_DRILLDOWN) global.VQV_HAN_DRILLDOWN.reset();
    removePreviewLockBanner();
    clearReportError();

    const s1 = byId('nt-submit');
    const s2 = byId('nt-submit-lunar');
    if (s1) s1.disabled = false;
    if (s2) s2.disabled = false;

    const ids = [
      'nt-highlights-gold', 'nt-bento', 'nt-board-root',
      'nt-empirical-right', 'nt-overflow', 'nt-tong-luan-6'
    ];
    ids.forEach(id => {
      const node = byId(id);
      if (node) node.innerHTML = '';
    });
    const ov = byId('nt-overflow');
    if (ov) ov.hidden = true;
    const disc = byId('nt-disclaimer-box');
    if (disc) disc.hidden = true;
  }

  async function fetchAndRenderReport(runMeta) {
    if (!isSessionUnlocked()) {
      clearWorkspaceData();
      return;
    }

    const meta = (runMeta && typeof runMeta === 'object') ? runMeta : {};
    const opts = readFormOpts();
    lastRenderedSig = buildOptsSignature(opts);
    if (global.VQV_HAN_DRILLDOWN) global.VQV_HAN_DRILLDOWN.reset();
    if (!meta.skipSave) {
      const markSubmitted = (meta.isUserSubmitted !== undefined)
        ? Boolean(meta.isUserSubmitted)
        : (!isNtSampleFormState() || Boolean(hasUserEditedOnNt));
      if (markSubmitted) {
        hasActiveUnlockedChart = true;
        saveProfileSafely(opts, {
          updatedAt: meta.preserveUpdatedAt,
          isUserSubmitted: true,
        });
      }
    }

    analyzeSeq += 1;
    const reqSeq = analyzeSeq;
    if (analyzeAbortCtrl) {
      try { analyzeAbortCtrl.abort(); } catch (e) {}
    }
    const ctrl = (typeof AbortController === 'function') ? new AbortController() : null;
    analyzeAbortCtrl = ctrl;

    const s1 = byId('nt-submit');
    const s2 = byId('nt-submit-lunar');
    if (s1) s1.disabled = true;
    if (s2) s2.disabled = true;
    clearReportError();

    const loadingBox = byId('nt-loading-banner');
    if (loadingBox) loadingBox.hidden = false;

    let data = {};
    try {
      const resp = await fetch('/api/noitruyen/analyze', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(opts),
        signal: ctrl ? ctrl.signal : undefined,
      });

      try { data = await resp.json(); } catch (e) { data = {}; }

      if (resp.status === 401) {
        if (global.VQV_AUTH_LOCK) global.VQV_AUTH_LOCK.handleUnauthorized(data);
        return;
      }

      if (reqSeq !== analyzeSeq || !isSessionUnlocked()) return;

      if (resp.status === 429) {
        const retryHdr = resp.headers && resp.headers.get ? resp.headers.get('Retry-After') : '';
        const waitSec = safeNum(data.retryAfterSec || retryHdr, 60);
        showReportError(
          safeText(data.message, '') ||
          `Bạn thao tác quá nhanh (vượt giới hạn lượt gọi API). Vui lòng chờ ${waitSec} giây rồi thử lại.`
        );
        return;
      }

      if (!resp.ok || !data || !data.ok || !data.chart) {
        showReportError(
          safeText(data && data.message, 'Không thể tải luận giải Nội Truyền từ máy chủ bảo mật. Vui lòng kiểm tra dữ liệu ngày giờ sinh và thử lại.')
        );
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      if (reqSeq !== analyzeSeq || !isSessionUnlocked()) return;
      showReportError('Lỗi kết nối máy chủ phân tích Nội Truyền. Vui lòng thử lại.');
      return;
    } finally {
      if (reqSeq === analyzeSeq) {
        if (s1) s1.disabled = false;
        if (s2) s2.disabled = false;
        if (loadingBox) loadingBox.hidden = true;
      }
    }

    if (reqSeq !== analyzeSeq || !isSessionUnlocked()) return;

    lastData = data;
    currentR = data.chart;
    lastRenderedOpts = Object.assign({}, opts);
    const menhCell = Array.isArray(currentR.cells) ? currentR.cells.find(c => c && c.menh) : null;
    selectedCell = menhCell ? menhCell.idx : 0;

    // 1. Khối 1: Kết Luận Trọng Điểm
    renderGoldHighlights(data);
    // 2. Khối 2: Bento Tổng Quan
    renderBentoSection(data);
    // 3. Khối 3: Bảng Lá Số (bơm động #tv-app vào #nt-board-root) + Xác Suất Thực Nghiệm
    ensureBoardShell();
    paintBoardOnly();
    renderEmpiricalSection(data);
    // 4. Khối 4: Tổng Luận 6 Phần Nâng Cấp
    renderTongLuan6Section(data);

    const previewInfo = (data && data._preview && data._preview.isPreview) ? data._preview : null;
    const isPreview = Boolean(previewInfo || isSessionPreview());
    const authSess = getAuthLockSession();
    const freePct = (previewInfo && Number.isFinite(Number(previewInfo.freePercent)))
      ? Math.round(Number(previewInfo.freePercent))
      : (Number(authSess && (authSess.effectivePercent ?? authSess.freePercent)) || 0);
    const tongLuanEl = byId('nt-tong-luan-6');

    if (isPreview) {
      if (tongLuanEl) {
        tongLuanEl.querySelectorAll('.vqv-hdd-yr-btn').forEach(btn => {
          btn.textContent = '🔒 Cần Pass (12 tháng)';
          btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            focusPreviewLockBanner();
          });
        });
        const pillars = tongLuanEl.querySelectorAll('.nt-tl-pillar');
        const lastPillar = pillars.length ? pillars[pillars.length - 1] : null;
        if (lastPillar) {
          lastPillar.classList.add('vqv-preview-fade');
        } else {
          tongLuanEl.classList.add('vqv-preview-fade');
        }
        if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner === 'function') {
          global.VQV_AUTH_LOCK.renderPreviewLockBanner(tongLuanEl, {
            position: 'afterend',
            freePercent: freePct,
            onUnlocked: function () {
              fetchAndRenderReport({ skipSave: true });
            },
          });
        }
      }
    } else {
      removePreviewLockBanner();
      // 5. Gắn Drilldown Tháng/Ngày cho các dòng Tiểu hạn theo snapshot đã render
      if (global.VQV_HAN_DRILLDOWN) {
        global.VQV_HAN_DRILLDOWN.bind({
          pageKey: 'noi-truyen',
          container: tongLuanEl,
          getChartSnapshot: function () { return lastRenderedOpts; },
          isUnlocked: function () { return isSessionUnlocked() && !isSessionPreview(); },
          onUnauthorized: function (errData) {
            if (isSessionPreview()) {
              focusPreviewLockBanner();
              return;
            }
            if (global.VQV_AUTH_LOCK) global.VQV_AUTH_LOCK.handleUnauthorized(errData);
          },
        });
      }
    }

    const disc = byId('nt-disclaimer-box');
    if (disc) disc.hidden = false;
  }

  // -------------------------------------------------------------------------
  // 10. Initialization
  // -------------------------------------------------------------------------
  function initPage() {
    // Hydrate #nt-form on initial page load without overwriting localStorage
    syncFormFromProfile();

    const form = byId('nt-form');
    const sBtn = byId('nt-cal-solar');
    const lBtn = byId('nt-cal-lunar');
    const bangSel = byId('nt-bang-th');

    wireSampleHintForm(form);

    if (sBtn) {
      sBtn.addEventListener('click', function () {
        if (calMode !== 'solar') {
          const ldEl = byId('nt-ld');
          const lmEl = byId('nt-lm');
          const lyEl = byId('nt-ly');
          const ltEl = byId('nt-ltime');
          const leapEl = byId('nt-leap');
          const hasLunarInputValue = Boolean(
            (ldEl && ldEl.value.trim()) ||
            (lmEl && lmEl.value.trim()) ||
            (lyEl && lyEl.value.trim())
          );
          const ld = parseFiniteInt(readFieldOrSample(ldEl, 13), 1, 30);
          const lm = parseFiniteInt(readFieldOrSample(lmEl, 7), 1, 12);
          const ly = parseFiniteInt(readFieldOrSample(lyEl, 1968), 1800, 2200);
          const leap = Boolean(leapEl && leapEl.checked);
          const lt = parseFiniteInt(readFieldOrSample(ltEl, 23), 0, 23);
          const hhFromLt = lt !== null ? Math.max(0, Math.min(23, lt)) : 23;
          if (ld && lm && ly) {
            const conv = convertSolarAndLunarCoords(true, ld, lm, ly, leap, hhFromLt);
            const calcS = conv && conv.solarCoords;
            if (calcS && calcS.d && calcS.m && calcS.y) {
              isHydratingNtProfile = true;
              try {
                const dEl = byId('nt-d');
                const mEl = byId('nt-m');
                const yEl = byId('nt-y');
                const hEl = byId('nt-hour');
                const minEl = byId('nt-min');
                if (hasLunarInputValue || !isNtSampleFormState()) {
                  if (dEl) dEl.value = String(calcS.d);
                  if (mEl) mEl.value = String(calcS.m);
                  if (yEl) yEl.value = String(calcS.y);
                  const curH = parseFiniteInt(hEl && hEl.value, 0, 23);
                  if (curH === null || hourToLunarVal(curH) !== hourToLunarVal(hhFromLt)) {
                    if (hEl) hEl.value = String(hhFromLt);
                    if (minEl) minEl.value = '0';
                  }
                  if (hEl) hEl.classList.remove('vqv-sample-dflt');
                  if (minEl) minEl.classList.remove('vqv-sample-dflt');
                } else {
                  setSampleHintInput(dEl, String(calcS.d), '', true);
                  setSampleHintInput(mEl, String(calcS.m), '', true);
                  setSampleHintInput(yEl, String(calcS.y), '', true);
                }
              } finally {
                isHydratingNtProfile = false;
              }
            }
          }
          setCalendarMode('solar');
          if (isSessionUnlocked() && !isNtSampleFormState()) {
            hasUserEditedOnNt = true;
            hasActiveUnlockedChart = true;
            saveProfileSafely(readFormOpts(), { isUserSubmitted: true });
          }
        } else {
          setCalendarMode('solar');
        }
      });
    }
    if (lBtn) {
      lBtn.addEventListener('click', function () {
        if (calMode !== 'lunar') {
          const dEl = byId('nt-d');
          const mEl = byId('nt-m');
          const yEl = byId('nt-y');
          const hEl = byId('nt-hour');
          const hasSolarInputValue = Boolean(
            (dEl && dEl.value.trim()) ||
            (mEl && mEl.value.trim()) ||
            (yEl && yEl.value.trim())
          );
          const sd = parseFiniteInt(readFieldOrSample(dEl, 5), 1, 31);
          const sm = parseFiniteInt(readFieldOrSample(mEl, 8), 1, 12);
          const sy = parseFiniteInt(readFieldOrSample(yEl, 1968), 1800, 2200);
          const hh = parseFiniteInt(readFieldOrSample(hEl, 23), 0, 23);
          const safeH = hh !== null ? Math.max(0, Math.min(23, hh)) : 23;
          if (sd && sm && sy) {
            const conv = convertSolarAndLunarCoords(false, sd, sm, sy, false, safeH);
            const calcL = conv && conv.lunarCoords;
            if (calcL && calcL.d && calcL.m && calcL.y) {
              isHydratingNtProfile = true;
              try {
                const ldEl = byId('nt-ld');
                const lmEl = byId('nt-lm');
                const lyEl = byId('nt-ly');
                const leapEl = byId('nt-leap');
                const ltEl = byId('nt-ltime');
                if (hasSolarInputValue || !isNtSampleFormState()) {
                  if (ldEl) ldEl.value = String(calcL.d);
                  if (lmEl) lmEl.value = String(calcL.m);
                  if (lyEl) lyEl.value = String(calcL.y);
                  if (leapEl) leapEl.checked = Boolean(calcL.leap);
                  if (ltEl) {
                    ltEl.value = hourToLunarVal(safeH);
                    ltEl.classList.remove('vqv-sample-dflt');
                  }
                } else {
                  setSampleHintInput(ldEl, String(calcL.d), '', true);
                  setSampleHintInput(lmEl, String(calcL.m), '', true);
                  setSampleHintInput(lyEl, String(calcL.y), '', true);
                  if (leapEl) leapEl.checked = Boolean(calcL.leap);
                  if (ltEl) ltEl.value = hourToLunarVal(safeH);
                }
              } finally {
                isHydratingNtProfile = false;
              }
            }
          }
          setCalendarMode('lunar');
          if (isSessionUnlocked() && !isNtSampleFormState()) {
            hasUserEditedOnNt = true;
            hasActiveUnlockedChart = true;
            saveProfileSafely(readFormOpts(), { isUserSubmitted: true });
          }
        } else {
          setCalendarMode('lunar');
        }
      });
    }
    if (bangSel) {
      bangSel.addEventListener('change', function () {
        if (isHydratingNtProfile) return;
        const isSample = isNtSampleFormState() && !hasUserEditedOnNt;
        if (isSessionUnlocked()) {
          fetchAndRenderReport({ skipSave: isSample, isUserSubmitted: !isSample });
        }
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const isSample = isNtSampleFormState();
        hasUserEditedOnNt = !isSample;
        if (isSessionUnlocked()) {
          fetchAndRenderReport({ skipSave: isSample, isUserSubmitted: !isSample });
        }
      });
      form.addEventListener('change', function (e) {
        if (e && e.isTrusted && !isHydratingNtProfile && isSessionUnlocked() && e.target && e.target.id !== 'nt-bang-th') {
          const isSample = isNtSampleFormState();
          hasUserEditedOnNt = !isSample;
          if (!isSample) {
            hasActiveUnlockedChart = true;
            saveProfileSafely(readFormOpts(), { isUserSubmitted: true });
          }
        }
      });
    }

    // Protect active /noi-truyen chart (especially Lunar / 00:00 midnight) if vqv_shared.js runs saveActiveChart without #tv-form on navigation/unload
    const guardActiveProfileOnExit = function () {
      if (isSessionUnlocked() && hasActiveUnlockedChart && (!isNtSampleFormState() || hasUserEditedOnNt)) {
        saveProfileSafely(readFormOpts(), {
          updatedAt: lastSavedUpdatedAt > 0 ? lastSavedUpdatedAt : Date.now(),
          isUserSubmitted: true,
        });
      }
    };
    document.addEventListener('click', function (e) {
      const link = e && e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (link) guardActiveProfileOnExit();
    }, { capture: true, passive: true });
    global.addEventListener('beforeunload', guardActiveProfileOnExit);
    global.addEventListener('pagehide', guardActiveProfileOnExit);

    // Cross-tab localStorage synchronization without infinite write loops
    global.addEventListener('storage', function (e) {
      if (
        e &&
        e.key &&
        e.key !== 'vqv_active_chart' &&
        e.key !== 'vqv_tuvi_profile' &&
        e.key !== 'vqv_chart_cache'
      ) {
        return;
      }
      const hydrated = syncFormFromProfile();
      if (isSessionUnlocked() && hydrated) {
        const nextSig = buildOptsSignature(readFormOpts());
        if (nextSig && nextSig !== lastRenderedSig) {
          clearTimeout(storageSyncTimer);
          storageSyncTimer = setTimeout(function () {
            if (isSessionUnlocked()) {
              syncFormFromProfile();
              fetchAndRenderReport({ skipSave: true });
            }
          }, 160);
        }
      }
    });

    // Re-hydrate on bfcache Back/Forward restoration if localStorage changed on another page
    global.addEventListener('pageshow', function (e) {
      if (!e || !e.persisted) return;
      const hydrated = syncFormFromProfile();
      if (isSessionUnlocked() && hydrated) {
        const nextSig = buildOptsSignature(readFormOpts());
        if (nextSig && nextSig !== lastRenderedSig) {
          fetchAndRenderReport({ skipSave: true });
        }
      }
    });

    const leftColEl = byId('nt-left-col');
    if (leftColEl && typeof ResizeObserver === 'function') {
      try {
        const obs = new ResizeObserver(function () {
          const hNow = Math.round(leftColEl.getBoundingClientRect().height);
          if (Math.abs(hNow - lastObservedLeftH) >= 4) {
            scheduleRebalanceNtOverflow();
          }
        });
        obs.observe(leftColEl);
      } catch (e) {}
    }

    global.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        const vp = byId('tv-viewport');
        if (vp && vp.clientWidth !== lastFitW) {
          fitBoardViewport();
        } else {
          scheduleRebalanceNtOverflow();
        }
      }, 120);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (currentR && byId('tv-viewport')) fitBoardViewport();
      });
    }

    if (global.VQV_AUTH_LOCK) {
      global.VQV_AUTH_LOCK.init({
        pageId: 'nt',
        pageKey: 'noi-truyen',
        lockCardId: 'nt-lock-card',
        lockFormId: 'nt-lock-form',
        passInputId: 'nt-pass-input',
        passToggleId: 'nt-pass-toggle',
        unlockBtnId: 'nt-unlock-btn',
        errorBoxId: 'nt-pass-error',
        workspaceId: 'nt-workspace',
        lockBtnId: 'nt-lock-btn',
        l2MountId: 'nt-l2-mount',
        statusBarId: 'nt-auth-status',
        onPreview: function () {
          const hydrated = syncFormFromProfile();
          const shouldSkipSave = !hydrated || !hydrated.isUserSubmitted;
          fetchAndRenderReport({
            skipSave: shouldSkipSave,
            isUserSubmitted: Boolean(hydrated && hydrated.isUserSubmitted),
            preserveUpdatedAt: (hydrated && hydrated.updatedAt > 0) ? hydrated.updatedAt : undefined,
          });
        },
        onUnlock: function () {
          removePreviewLockBanner();
          const hydrated = syncFormFromProfile();
          const shouldSkipSave = !hydrated || !hydrated.isUserSubmitted;
          fetchAndRenderReport({
            skipSave: shouldSkipSave,
            isUserSubmitted: Boolean(hydrated && hydrated.isUserSubmitted),
            preserveUpdatedAt: (hydrated && hydrated.updatedAt > 0) ? hydrated.updatedAt : undefined,
          });
        },
        onLock: function () {
          clearWorkspaceData();
        },
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }

  document.addEventListener('vqv:doso-board-ready', function () {
    if (!isSessionUnlocked()) {
      syncFormFromProfile();
    }
    if (currentR && isSessionUnlocked()) {
      ensureBoardShell();
      paintBoardOnly();
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
