/**
 * KIẾN THỨC MẬT TRUYỀN — 2-Way Knowledge Lookup & Reader Client
 * - Integrates with shared VQV_AUTH_LOCK (master + cross-device L2 30-min TTL)
 * - Integrates with VQV_SHIELD (media protection + anti-copy/anti-print)
 * - Fetches TOC, 2-way search, articles, and authenticated SVG/image assets via /api/kt/*
 * - Zero pre-auth data, zero PDF links, full IME-safe search + AbortController race guards
 */
(function (global) {
  'use strict';

  // =========================================================================
  // 1. State & Constants (Cleared completely on onLock / 401)
  // =========================================================================
  const DEBOUNCE_MS = 180;
  const PAGE_SIZE = 25;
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

  let isUnlockedState = false;
  let isPreviewMode = false;
  let previewFreePercent = 0;
  let tocData = null;
  // 0 = chỉ hiện lưới 15 phần lớn gọn gàng; nhấp vào 1 phần lớn sẽ sổ ra menu bài nhỏ bên dưới
  let activeSecIdx = 0;
  let lastSearchData = null;
  let activeFilter = 'all';
  let visibleLimit = PAGE_SIZE;
  let currentArticle = null;
  let currentMediaList = [];
  let lightboxIdx = -1;
  let lightboxZoom = 1;

  let isComposing = false;
  let debounceTimer = null;
  let autoScrollTimer = null;
  let tocAbortCtrl = null;
  let searchAbortCtrl = null;
  let articleAbortCtrl = null;

  // =========================================================================
  // 2. Vietnamese Normalization & Safe HTML Helpers
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  // =========================================================================
  // 3. DOM Lookup & Auth / Shield Helpers
  // =========================================================================
  function getEl(id) {
    return document.getElementById(id);
  }

  function getAuthSession() {
    if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getSession === 'function') {
      return global.VQV_AUTH_LOCK.getSession() || {};
    }
    return {};
  }

  function isFullAccessSession() {
    if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.isFullAccess === 'function') {
      return Boolean(global.VQV_AUTH_LOCK.isFullAccess());
    }
    return Boolean(getAuthSession().authenticated);
  }

  function isPreviewSession() {
    const sess = getAuthSession();
    return Boolean(!isFullAccessSession() && sess && sess.previewAllowed);
  }

  function removePreviewLockBanner() {
    const el = getEl('vqv-preview-lock-banner');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function mountPreviewLockBanner(anchorEl, position, pctInput) {
    if (!anchorEl || !global.VQV_AUTH_LOCK || typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner !== 'function') {
      return null;
    }
    const sess = getAuthSession();
    const pct = Number.isFinite(Number(pctInput)) && Number(pctInput) > 0
      ? Math.round(Number(pctInput))
      : (previewFreePercent || Number(sess && (sess.effectivePercent ?? sess.freePercent)) || 0);
    return global.VQV_AUTH_LOCK.renderPreviewLockBanner(anchorEl, {
      position: position || 'afterend',
      freePercent: pct,
      onUnlocked: async function () {
        isUnlockedState = true;
        isPreviewMode = false;
        previewFreePercent = 100;
        const prevArt = currentArticle ? { secIdx: currentArticle.secIdx, artIdx: currentArticle.artIdx } : null;
        await loadTocOnUnlock();
        if (prevArt && prevArt.secIdx && prevArt.artIdx) {
          await openArticle(prevArt.secIdx, prevArt.artIdx);
        }
      }
    });
  }

  function handleUnauthorizedResponse() {
    clearAllStateAndDom();
    if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.handleUnauthorized === 'function') {
      global.VQV_AUTH_LOCK.handleUnauthorized();
    }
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

  function applyMediaShield(containerEl) {
    if (!containerEl) return;
    if (global.VQV_SHIELD && typeof global.VQV_SHIELD.protectMedia === 'function') {
      try {
        global.VQV_SHIELD.protectMedia(containerEl);
      } catch (e) {}
    }
    hydrateCrossOriginImages(containerEl);
  }

  function abortRequest(ctrl) {
    if (ctrl) {
      try { ctrl.abort(); } catch (e) {}
    }
    return null;
  }

  async function fetchAuthJson(url, signal) {
    const resp = await fetch(url, {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
      signal: signal
    });

    if (resp.status === 401 || resp.status === 403) {
      if (isPreviewMode || isPreviewSession()) {
        let errData = null;
        try { errData = await resp.json(); } catch (e) { errData = null; }
        const err = new Error((errData && errData.message) || 'Tính năng này cần Pass để mở khóa toàn bộ.');
        err.status = resp.status;
        err.code = (errData && errData.code) || 'PREVIEW_LOCKED';
        throw err;
      }
      if (resp.status === 401) {
        handleUnauthorizedResponse();
        const err = new Error('UNAUTHORIZED');
        err.code = 'UNAUTHORIZED';
        throw err;
      }
    }

    let data = null;
    try {
      data = await resp.json();
    } catch (e) {
      data = null;
    }

    if (!resp.ok) {
      const err = new Error((data && data.message) || ('HTTP ' + resp.status));
      err.status = resp.status;
      err.code = (data && data.code) || ('HTTP_' + resp.status);
      throw err;
    }
    return data;
  }

  // =========================================================================
  // 4. Deep-Link URL Parsing & Safe History Sync
  // =========================================================================
  function parseDeepLinkParams() {
    let search = '';
    try {
      search = (typeof window !== 'undefined' && window.location && window.location.search) ? window.location.search : '';
    } catch (e) {
      search = '';
    }
    const params = new URLSearchParams(search);
    const sRaw = params.get('s');
    const aRaw = params.get('a');
    const qRaw = params.get('q');
    const secRaw = params.get('sec');

    const sTrim = sRaw !== null ? sRaw.trim() : '';
    const aTrim = aRaw !== null ? aRaw.trim() : '';
    const qTrim = qRaw !== null ? qRaw.trim() : '';
    const secTrim = secRaw !== null ? secRaw.trim() : '';

    const hasS = sRaw !== null && sTrim !== '';
    const hasA = aRaw !== null && aTrim !== '';

    const sNum = hasS && /^\d+$/.test(sTrim) ? Number(sTrim) : NaN;
    const sValid = Number.isInteger(sNum) && sNum >= 1 && sNum <= 15 ? sNum : null;

    const aNum = hasA && /^\d+$/.test(aTrim) ? Number(aTrim) : NaN;
    const aValid = Number.isInteger(aNum) && aNum >= 1 ? aNum : null;

    if (hasA) {
      if (sValid !== null && aValid !== null) {
        return { mode: 'article', sValid: sValid, aValid: aValid, secHint: sValid };
      }
      return { mode: 'invalid_article', sValid: null, aValid: null, secHint: sValid };
    }

    if (hasS) {
      if (sValid !== null) {
        return { mode: 'section', sValid: sValid, aValid: null, secHint: sValid };
      }
      return { mode: 'invalid_section', sValid: null, aValid: null, secHint: null };
    }

    if (qTrim !== '') {
      const secNum = /^\d+$/.test(secTrim) ? Number(secTrim) : 0;
      const secValid = Number.isInteger(secNum) && secNum >= 1 && secNum <= 15 ? secNum : 0;
      return { mode: 'search', query: qTrim, sec: secValid };
    }

    return { mode: 'none' };
  }

  function syncUrlState(secIdx, artIdx) {
    try {
      if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
        const basePath = (window.location && window.location.pathname) ? window.location.pathname : '/kien-thuc-mat-truyen';
        window.history.replaceState(null, '', basePath + '?s=' + encodeURIComponent(secIdx) + '&a=' + encodeURIComponent(artIdx));
      }
    } catch (e) {}
  }

  function clearUrlQueryState() {
    try {
      if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
        const basePath = (window.location && window.location.pathname) ? window.location.pathname : '/kien-thuc-mat-truyen';
        window.history.replaceState(null, '', basePath);
      }
    } catch (e) {}
  }

  // =========================================================================
  // 5. State Reset on Lock / Expiration
  // =========================================================================
  function clearAllStateAndDom() {
    isUnlockedState = false;
    isPreviewMode = false;
    previewFreePercent = 0;
    isComposing = false;
    removePreviewLockBanner();
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (autoScrollTimer) {
      clearTimeout(autoScrollTimer);
      autoScrollTimer = null;
    }
    tocAbortCtrl = abortRequest(tocAbortCtrl);
    searchAbortCtrl = abortRequest(searchAbortCtrl);
    articleAbortCtrl = abortRequest(articleAbortCtrl);

    tocData = null;
    activeSecIdx = 0;
    lastSearchData = null;
    activeFilter = 'all';
    visibleLimit = PAGE_SIZE;
    currentArticle = null;
    currentMediaList = [];
    lightboxIdx = -1;
    lightboxZoom = 1;

    const searchInp = getEl('ktmt-search-input');
    const secSel = getEl('ktmt-sec-select');
    const tocEl = getEl('ktmt-toc-panel');
    const resultsEl = getEl('ktmt-results');
    const readerEl = getEl('ktmt-reader');
    const statsEl = getEl('ktmt-stats-bar');

    if (searchInp) searchInp.value = '';
    if (secSel) {
      secSel.innerHTML = '<option value="0">Tất cả 15 phần (588 bài)</option>';
      secSel.value = '0';
    }
    if (tocEl) tocEl.innerHTML = '';
    if (resultsEl) {
      resultsEl.innerHTML = '';
      resultsEl.hidden = true;
    }
    if (readerEl) {
      readerEl.innerHTML = '';
      readerEl.hidden = true;
    }
    if (statsEl) statsEl.innerHTML = '';

    closeLightbox();
    if (global.VQV_API && typeof global.VQV_API.revokeAllMediaUrls === 'function') {
      try { global.VQV_API.revokeAllMediaUrls(); } catch (e) {}
    }
  }

  // =========================================================================
  // 5. TOC & 15-Section Browser Rendering
  // =========================================================================
  function populateSectionSelect(sections) {
    const secSel = getEl('ktmt-sec-select');
    if (!secSel) return;
    const prevVal = secSel.value || '0';
    let html = '<option value="0">Tất cả 15 phần (' + (tocData ? tocData.total_articles : 588) + ' bài)</option>';
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      const num = String(s.index).padStart(2, '0');
      html += '<option value="' + s.index + '">' + num + '. ' + escapeHtml(s.title) + ' (' + s.article_count + ' bài)</option>';
    }
    secSel.innerHTML = html;
    if (secSel.querySelector('option[value="' + prevVal + '"]')) {
      secSel.value = prevVal;
    }
  }

  function renderStatsBar() {
    const statsEl = getEl('ktmt-stats-bar');
    if (!statsEl || !tocData) return;
    statsEl.innerHTML =
      '<span class="ktmt-stat-pill">📚 <b>' + escapeHtml(tocData.total_sections) + '</b> phần (' + escapeHtml(tocData.active_sections) + ' phần có bài)</span>' +
      '<span class="ktmt-stat-pill">📄 <b>' + escapeHtml(tocData.total_articles) + '</b> bài viết chuyên sâu</span>' +
      '<span class="ktmt-stat-pill">📊 <b>' + escapeHtml(tocData.total_charts) + '</b> đồ hình / lá số SVG</span>' +
      '<span class="ktmt-stat-pill">🖼️ <b>' + escapeHtml(tocData.total_images) + '</b> hình ảnh minh họa</span>';
  }

  function renderTocPanel() {
    const tocEl = getEl('ktmt-toc-panel');
    if (!tocEl) return;
    if (!tocData || !Array.isArray(tocData.sections)) {
      tocEl.innerHTML = '';
      return;
    }

    const sections = tocData.sections;
    // Chỉ sổ danh sách bài nhỏ khi người dùng nhấp chọn 1 phần lớn (activeSecIdx > 0)
    const activeSec = activeSecIdx > 0
      ? (sections.find(function (s) { return s.index === activeSecIdx; }) || null)
      : null;

    let tabsHtml = '';
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      const isCur = Boolean(activeSec && s.index === activeSec.index);
      const isEmpty = !s.article_count;
      const num = String(s.index).padStart(2, '0');
      const mediaHint = (s.chart_count || s.image_count)
        ? ' · ' + (s.chart_count ? s.chart_count + ' sơ đồ' : '') + (s.chart_count && s.image_count ? '/' : '') + (s.image_count ? s.image_count + ' ảnh' : '')
        : '';
      const chevron = isCur ? '▴ Thu gọn' : '▾ Mở danh sách';
      tabsHtml +=
        '<button type="button" class="ktmt-sec-btn' + (isCur ? ' is-active' : '') + (isEmpty ? ' is-empty' : '') + '" data-sec-idx="' + s.index + '" aria-expanded="' + (isCur ? 'true' : 'false') + '">' +
          '<span class="ktmt-sec-num">' + num + '</span>' +
          '<span class="ktmt-sec-name">' + escapeHtml(s.title) + '</span>' +
          '<span class="ktmt-sec-cnt">' + s.article_count + ' bài' + escapeHtml(mediaHint) + ' · <span class="ktmt-sec-chev">' + chevron + '</span></span>' +
        '</button>';
    }

    let listHtml = '';
    if (activeSec) {
      const numStr = String(activeSec.index).padStart(2, '0');
      const articles = Array.isArray(activeSec.articles) ? activeSec.articles : [];
      if (articles.length === 0) {
        listHtml =
          '<div class="ktmt-empty-box">' +
            '<b>Phần ' + numStr + ' — ' + escapeHtml(activeSec.title) + '</b> hiện có <b>0 bài viết</b> văn bản trong bộ tài liệu gốc (phần âm thanh gốc không chuyển ngữ văn bản). Vui lòng chọn các phần khác hoặc dùng ô tra cứu 2 chiều phía trên.' +
          '</div>';
      } else {
        let itemsHtml = '';
        for (let j = 0; j < articles.length; j++) {
          const art = articles[j];
          const isReading = currentArticle && currentArticle.secIdx === activeSec.index && currentArticle.artIdx === art.i;
          const badges = [];
          if (art.ch > 0) badges.push('<span class="ktmt-mini-badge is-chart">📊 ' + art.ch + ' đồ hình</span>');
          if (art.im > 0) badges.push('<span class="ktmt-mini-badge is-img">🖼️ ' + art.im + ' ảnh</span>');
          itemsHtml +=
            '<button type="button" class="ktmt-art-item' + (isReading ? ' is-active' : '') + '" data-open-sec="' + activeSec.index + '" data-open-art="' + art.i + '">' +
              '<span class="ktmt-art-idx">' + art.i + '.</span>' +
              '<span class="ktmt-art-title">' + escapeHtml(art.t) + '</span>' +
              (badges.length ? '<span class="ktmt-art-badges">' + badges.join('') + '</span>' : '') +
            '</button>';
        }
        listHtml =
          '<div class="ktmt-sec-detail-head">' +
            '<h3>Phần ' + numStr + ': ' + escapeHtml(activeSec.title) + ' (' + articles.length + ' bài viết)</h3>' +
            '<div class="ktmt-sec-detail-actions">' +
              '<span class="ktmt-sec-detail-sub">Nhấp vào từng bài nhỏ để mở nội dung ở bên dưới</span>' +
              '<button type="button" class="ktmt-toc-collapse-btn" id="ktmt-toc-collapse-btn">▲ Thu gọn</button>' +
            '</div>' +
          '</div>' +
          '<div class="ktmt-art-grid">' + itemsHtml + '</div>';
      }
    }

    const totalSecs = (tocData && tocData.total_sections) || 15;
    const totalArts = (tocData && tocData.total_articles) || 588;
    const previewHintHtml = (isPreviewMode && previewFreePercent > 0 && previewFreePercent < 100)
      ? '<div class="ktmt-empty-box" style="margin:0 0 12px;">🔓 <b>Chế độ xem thử ' + escapeHtml(previewFreePercent) + '% miễn phí:</b> Hiển thị ' + sections.length + ' / ' + totalSecs + ' phần đầu. Nhập Pass bên dưới để mở khóa toàn bộ ' + totalArts + ' bài viết &amp; tra cứu 2 chiều.</div>'
      : '';

    tocEl.innerHTML =
      '<div class="ktmt-toc-head">' +
        '<h2><i class="fas fa-layer-group" aria-hidden="true"></i> Mục Lục 15 Phần Bộ Tử Vi Ứng Dụng</h2>' +
        '<span class="ktmt-toc-hint">Nhấp vào từng phần lớn để sổ ra danh sách bài nhỏ, chọn bài để đọc nội dung ở bên dưới (tổng 588 bài)</span>' +
      '</div>' +
      previewHintHtml +
      '<div class="ktmt-sec-grid" role="tablist" aria-label="15 phần Kiến Thức Mật Truyền">' + tabsHtml + '</div>' +
      (listHtml ? '<div class="ktmt-sec-articles-box">' + listHtml + '</div>' : '');
  }

  async function loadTocOnUnlock() {
    const tocEl = getEl('ktmt-toc-panel');
    if (tocEl) {
      tocEl.innerHTML = '<div class="ktmt-loading-box">⏳ Đang giải mã mục lục 15 phần (588 bài viết)...</div>';
    }
    tocAbortCtrl = abortRequest(tocAbortCtrl);
    tocAbortCtrl = new AbortController();
    try {
      const data = await fetchAuthJson('/api/kt/toc', tocAbortCtrl.signal);
      if (!isUnlockedState) return;
      const pvMeta = data && data._preview && data._preview.isPreview ? data._preview : null;
      isPreviewMode = Boolean(pvMeta || isPreviewSession());
      const sess = getAuthSession();
      previewFreePercent = pvMeta && Number.isFinite(Number(pvMeta.freePercent))
        ? Math.round(Number(pvMeta.freePercent))
        : (isPreviewMode ? (Number(sess && (sess.effectivePercent ?? sess.freePercent)) || 0) : 100);
      tocData = data;
      renderStatsBar();
      populateSectionSelect(data.sections || []);
      renderTocPanel();

      // Apply URL deep-link only after authentication & TOC load succeed
      const dl = parseDeepLinkParams();
      if (dl.mode === 'article') {
        const sections = Array.isArray(data.sections) ? data.sections : [];
        const secObj = sections.find(function (x) { return Number(x.index) === dl.sValid; }) || null;
        const artExists = Boolean(
          secObj &&
          Array.isArray(secObj.articles) &&
          secObj.articles.some(function (x) { return Number(x.i) === dl.aValid; })
        );
        if (artExists) {
          await openArticle(dl.sValid, dl.aValid);
        } else if (isPreviewMode) {
          const readerEl = getEl('ktmt-reader');
          if (readerEl) {
            readerEl.hidden = false;
            readerEl.innerHTML =
              '<div class="ktmt-empty-box">' +
                '🔒 Bài viết Phần ' + escapeHtml(String(dl.sValid).padStart(2, '0')) + ' · Bài ' + escapeHtml(dl.aValid) + ' nằm ngoài phạm vi xem thử ' + escapeHtml(previewFreePercent) + '% miễn phí. Nhập Pass bên dưới để đọc trọn vẹn.' +
              '</div>';
            mountPreviewLockBanner(readerEl, 'beforeend', previewFreePercent);
            scrollElementSmoothly(readerEl);
          }
        } else if (secObj) {
          activeSecIdx = dl.sValid;
          renderTocPanel();
          const numStr = String(dl.sValid).padStart(2, '0');
          const readerEl = getEl('ktmt-reader');
          if (readerEl) {
            readerEl.hidden = false;
            readerEl.innerHTML =
              '<div class="ktmt-empty-box is-err">' +
                '⚠️ Không tìm thấy Bài ' + escapeHtml(dl.aValid) + ' trong Phần ' + escapeHtml(numStr) + ': ' + escapeHtml(secObj.title) + '. Vui lòng chọn bài viết từ Mục lục phía trên hoặc dùng ô Tra cứu 2 chiều.' +
              '</div>';
            scrollElementSmoothly(readerEl);
          }
        } else {
          const readerEl = getEl('ktmt-reader');
          if (readerEl) {
            readerEl.hidden = false;
            readerEl.innerHTML =
              '<div class="ktmt-empty-box is-err">' +
                '⚠️ Liên kết bài viết không hợp lệ hoặc không tồn tại trong kho Kiến Thức Mật Truyền. Vui lòng chọn phần trong Mục lục hoặc dùng ô Tra cứu 2 chiều phía trên.' +
              '</div>';
            scrollElementSmoothly(readerEl);
          }
        }
      } else if (dl.mode === 'invalid_article' || dl.mode === 'invalid_section') {
        if (dl.secHint !== null && dl.secHint >= 1 && dl.secHint <= 15) {
          activeSecIdx = dl.secHint;
          renderTocPanel();
        }
        const readerEl = getEl('ktmt-reader');
        if (readerEl) {
          readerEl.hidden = false;
          readerEl.innerHTML =
            '<div class="ktmt-empty-box is-err">' +
              '⚠️ Liên kết bài viết không hợp lệ hoặc không tồn tại trong kho Kiến Thức Mật Truyền. Vui lòng chọn phần trong Mục lục hoặc dùng ô Tra cứu 2 chiều phía trên.' +
            '</div>';
          scrollElementSmoothly(readerEl);
        }
      } else if (dl.mode === 'section') {
        const secExists = Array.isArray(data.sections) && data.sections.some(function (x) { return Number(x.index) === dl.sValid; });
        if (secExists) {
          activeSecIdx = dl.sValid;
          renderTocPanel();
          scrollElementSmoothly(tocEl);
        }
        if (isPreviewMode && tocEl) {
          mountPreviewLockBanner(tocEl, 'afterend', previewFreePercent);
        }
      } else if (dl.mode === 'search') {
        const secSel = getEl('ktmt-sec-select');
        if (secSel && dl.sec >= 1 && dl.sec <= 15 && secSel.querySelector('option[value="' + dl.sec + '"]')) {
          secSel.value = String(dl.sec);
        }
        triggerImmediateSearch(dl.query);
      } else if (isPreviewMode && tocEl) {
        mountPreviewLockBanner(tocEl, 'afterend', previewFreePercent);
      } else if (!isPreviewMode) {
        removePreviewLockBanner();
      }
    } catch (err) {
      if (!err || err.name === 'AbortError' || err.code === 'UNAUTHORIZED') return;
      if (tocEl) {
        tocEl.innerHTML = '<div class="ktmt-empty-box is-err">⚠️ Không tải được mục lục: ' + escapeHtml(err.message) + '</div>';
      }
    }
  }

  // =========================================================================
  // 6. 2-Way Search Engine UI (Debounced 180ms + IME-safe + AbortController)
  // =========================================================================
  function getSearchInputQuery() {
    const inp = getEl('ktmt-search-input');
    return inp ? inp.value.trim() : '';
  }

  function getSelectedSecScope() {
    const secSel = getEl('ktmt-sec-select');
    const v = secSel ? parseInt(secSel.value, 10) : 0;
    return Number.isInteger(v) && v >= 1 && v <= 15 ? v : 0;
  }

  function scrollElementSmoothly(el) {
    if (!el || el.hidden) return;
    try {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      try { el.scrollIntoView(true); } catch (err) {}
    }
  }

  function isMasterCopyAllowed() {
    return Boolean(
      global.VQV_SHIELD &&
      typeof global.VQV_SHIELD.isCopyAllowed === 'function' &&
      global.VQV_SHIELD.isCopyAllowed()
    );
  }

  function copyReaderArticleForMaster(btnEl) {
    if (!isMasterCopyAllowed() || !currentArticle) return;
    const readerEl = getEl('ktmt-reader');
    if (!readerEl) return;
    const titleEl = readerEl.querySelector('.ktmt-reader-title');
    const paras = Array.from(readerEl.querySelectorAll('.ktmt-reader-body .ktmt-para'))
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
      setTimeout(function () {
        if (btnEl) btnEl.textContent = orig;
      }, 2000);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(fullText).then(markDone).catch(function () {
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
      });
    } else {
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
    }
  }

  function scheduleSearch() {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (autoScrollTimer) {
      clearTimeout(autoScrollTimer);
      autoScrollTimer = null;
    }
    debounceTimer = setTimeout(function () {
      debounceTimer = null;
      if (isComposing || !isUnlockedState) return;
      executeRemoteSearch('debounced');
    }, DEBOUNCE_MS);
  }

  function triggerImmediateSearch(queryText) {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }
    if (autoScrollTimer) {
      clearTimeout(autoScrollTimer);
      autoScrollTimer = null;
    }
    isComposing = false;
    const inp = getEl('ktmt-search-input');
    if (inp && typeof queryText === 'string') {
      inp.value = queryText;
    }
    activeFilter = 'all';
    visibleLimit = PAGE_SIZE;
    executeRemoteSearch('immediate');
  }

  async function executeRemoteSearch(scrollMode) {
    if (!isUnlockedState) return;
    const resultsEl = getEl('ktmt-results');
    const q = getSearchInputQuery();
    if (!q) {
      searchAbortCtrl = abortRequest(searchAbortCtrl);
      lastSearchData = null;
      if (resultsEl) {
        resultsEl.innerHTML = '';
        resultsEl.hidden = true;
      }
      return;
    }

    const sec = getSelectedSecScope();
    if (isPreviewMode || isPreviewSession()) {
      searchAbortCtrl = abortRequest(searchAbortCtrl);
      if (resultsEl) {
        resultsEl.hidden = false;
        resultsEl.innerHTML =
          '<div class="ktmt-empty-box">' +
            '🔒 <b>Chức năng tra cứu 2 chiều toàn kho</b> hiện đang khóa trong chế độ xem thử. Bạn vẫn có thể mở đọc thử các bài trong Mục Lục bên dưới hoặc nhập Pass để tra cứu toàn bộ.' +
          '</div>';
        mountPreviewLockBanner(resultsEl, 'beforeend', previewFreePercent);
        if (scrollMode === 'immediate') scrollElementSmoothly(resultsEl);
      }
      return;
    }
    if (resultsEl) {
      resultsEl.hidden = false;
      resultsEl.innerHTML = '<div class="ktmt-loading-box">🔍 Đang tra cứu 2 chiều trong 588 bài viết...</div>';
    }

    searchAbortCtrl = abortRequest(searchAbortCtrl);
    searchAbortCtrl = new AbortController();
    const apiUrl = '/api/kt/search?q=' + encodeURIComponent(q) + (sec ? '&sec=' + sec : '');

    try {
      const data = await fetchAuthJson(apiUrl, searchAbortCtrl.signal);
      if (!isUnlockedState) return;
      lastSearchData = data;
      activeFilter = 'all';
      visibleLimit = PAGE_SIZE;
      renderSearchResults();

      // Tự cuộn mượt xuống vùng kết quả bên dưới Mục lục để đọc ngay
      if (resultsEl && !resultsEl.hidden) {
        if (scrollMode === 'immediate') {
          scrollElementSmoothly(resultsEl);
        } else if (scrollMode === 'debounced') {
          if (autoScrollTimer) clearTimeout(autoScrollTimer);
          autoScrollTimer = setTimeout(function () {
            autoScrollTimer = null;
            if (!isComposing && resultsEl && !resultsEl.hidden) {
              const rect = resultsEl.getBoundingClientRect();
              if (rect.top > window.innerHeight * 0.65 || rect.top < 0) {
                scrollElementSmoothly(resultsEl);
              }
            }
          }, 420);
        }
      }
    } catch (err) {
      if (!err || err.name === 'AbortError' || err.code === 'UNAUTHORIZED') return;
      if (resultsEl) {
        resultsEl.hidden = false;
        const msg = err.code === 'RATE_LIMITED'
          ? '⚠️ Bạn thao tác tra cứu quá nhanh. Vui lòng đợi giây lát rồi thử lại.'
          : (err.code === 'PREVIEW_LOCKED'
            ? '🔒 ' + escapeHtml(err.message)
            : '⚠️ Lỗi tra cứu: ' + escapeHtml(err.message));
        resultsEl.innerHTML = '<div class="ktmt-empty-box is-err">' + msg + '</div>';
        if (err.code === 'PREVIEW_LOCKED') {
          mountPreviewLockBanner(resultsEl, 'beforeend', previewFreePercent);
        }
      }
    }
  }

  function renderResultCardHtml(item) {
    const badgeMap = {
      title: '<span class="ktmt-badge ktmt-badge-title">⭐ Khớp tiêu đề / Sao</span>',
      chart: '<span class="ktmt-badge ktmt-badge-chart">📊 Có đồ hình / Lá số</span>',
      fulltext: '<span class="ktmt-badge ktmt-badge-fulltext">📖 Khớp nội dung</span>'
    };
    const toneClass = item.badge === 'title'
      ? ' ktmt-card-title-hit'
      : (item.badge === 'chart' ? ' ktmt-card-chart-hit' : '');
    const numStr = String(item.secIdx).padStart(2, '0');

    const mediaPills = [];
    if (item.chartCount > 0) {
      mediaPills.push('<span class="ktmt-badge ktmt-badge-chart">📊 ' + item.chartCount + ' đồ hình SVG</span>');
    }
    if (item.imageCount > 0) {
      mediaPills.push('<span class="ktmt-badge ktmt-badge-img">🖼️ ' + item.imageCount + ' ảnh minh họa</span>');
    }

    const qList = Array.isArray(item.highlightTerms) ? item.highlightTerms : (lastSearchData ? [lastSearchData.query] : []);
    const titleHtml = highlightTextSafe(item.title, qList, true);

    return (
      '<article class="ktmt-res-card' + toneClass + '">' +
        '<div class="ktmt-res-head">' +
          '<div class="ktmt-res-title-wrap">' +
            '<h3 class="ktmt-res-title">' + titleHtml + '</h3>' +
            '<span class="ktmt-badge ktmt-badge-sec">Phần ' + numStr + ': ' + escapeHtml(item.secTitle) + ' · Bài ' + item.artIdx + '</span>' +
            (badgeMap[item.badge] || badgeMap.fulltext) +
            mediaPills.join('') +
          '</div>' +
          '<button type="button" class="ktmt-open-btn" data-open-sec="' + item.secIdx + '" data-open-art="' + item.artIdx + '">' +
            'Đọc toàn bài <i class="fas fa-arrow-right" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        '<div class="ktmt-res-snippet">' + (item.snippetHtml || '') + '</div>' +
      '</article>'
    );
  }

  function renderSearchResults() {
    const resultsEl = getEl('ktmt-results');
    if (!resultsEl) return;
    if (!lastSearchData) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = '';
      return;
    }

    resultsEl.hidden = false;
    const sd = lastSearchData;
    const allResults = Array.isArray(sd.results) ? sd.results : [];
    const counts = sd.counts || { all: allResults.length, title: 0, chart: 0, fulltext: 0 };

    if (allResults.length === 0) {
      resultsEl.innerHTML =
        '<div class="ktmt-empty-box">' +
          '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> Không tìm thấy bài viết nào khớp với <b>"' + escapeHtml(sd.query) + '"</b>.' +
          '<div class="ktmt-empty-suggest">Gợi ý: Thử tra tên sao (<i>Tử Vi, Không Kiếp, Tứ Hóa</i>), nhân vật (<i>Vua Bảo Đại, Rockefeller</i>) hoặc từ khóa đời sống (<i>giàu, hôn nhân, bệnh</i>).</div>' +
        '</div>';
      return;
    }

    const filtered = activeFilter === 'all'
      ? allResults
      : allResults.filter(function (it) {
          return Array.isArray(it.groups) ? it.groups.indexOf(activeFilter) !== -1 : it.badge === activeFilter;
        });

    let html =
      '<div class="ktmt-results-head">' +
        '<h2><i class="fas fa-search" aria-hidden="true"></i> Kết Quả Tra Cứu: "' + escapeHtml(sd.query) + '"</h2>' +
        '<button type="button" class="ktmt-jump-top-btn" data-jump-target="search">↑ Lên ô tra cứu</button>' +
      '</div>' +
      '<div class="ktmt-filter-bar" role="tablist" aria-label="Lọc nhóm kết quả tra cứu">' +
        '<button type="button" class="ktmt-ftab' + (activeFilter === 'all' ? ' on' : '') + '" data-f="all">Tất cả <span class="ktmt-fcnt">(' + counts.all + ')</span></button>' +
        '<button type="button" class="ktmt-ftab' + (activeFilter === 'title' ? ' on' : '') + '" data-f="title">⭐ Tên bài &amp; Sao <span class="ktmt-fcnt">(' + counts.title + ')</span></button>' +
        '<button type="button" class="ktmt-ftab' + (activeFilter === 'chart' ? ' on' : '') + '" data-f="chart">📊 Có đồ hình / Lá số <span class="ktmt-fcnt">(' + counts.chart + ')</span></button>' +
        '<button type="button" class="ktmt-ftab' + (activeFilter === 'fulltext' ? ' on' : '') + '" data-f="fulltext">📖 Nội dung toàn văn <span class="ktmt-fcnt">(' + counts.fulltext + ')</span></button>' +
      '</div>';

    // Show matched canonical star pills for Chiều 1 quick pivot
    const matchedStars = Array.isArray(sd.matchedStars) ? sd.matchedStars : [];
    if (matchedStars.length > 0) {
      const starPills = matchedStars.map(function (ms) {
        const sName = typeof ms === 'string' ? ms : (ms && ms.starName ? ms.starName : '');
        if (!sName) return '';
        return '<button type="button" class="ktmt-star-pill" data-q="' + escapeHtml(sName) + '">★ ' + escapeHtml(sName) + '</button>';
      }).join('');
      if (starPills) {
        html += '<div class="ktmt-stars-row"><span class="ktmt-stars-lbl">⭐ Sao nhận diện (Chiều 1):</span> ' + starPills + '</div>';
      }
    }

    if (filtered.length === 0) {
      html += '<div class="ktmt-empty-box">Không có bài viết nào trong nhóm lọc này cho <b>"' + escapeHtml(sd.query) + '"</b>. Hãy chọn tab <b>Tất cả</b>.</div>';
      resultsEl.innerHTML = html;
      return;
    }

    const dirLabel = sd.isStar
      ? 'Chiều 1 (Tra sao / tổ hợp sao)'
      : 'Chiều 2 (Tra ngược từ khóa & nội dung)';
    const capNote = sd.totalMatches > allResults.length
      ? ' (hiển thị top ' + allResults.length + ' / ' + sd.totalMatches + ' bài)'
      : '';
    html += '<div class="ktmt-summary-line">📚 ' + dirLabel + ' · Đang xem ' + Math.min(visibleLimit, filtered.length) + ' / ' + filtered.length + ' bài viết khớp chuẩn' + capNote + ':</div>';

    const slice = filtered.slice(0, visibleLimit);
    for (let i = 0; i < slice.length; i++) {
      html += renderResultCardHtml(slice[i]);
    }

    if (filtered.length > visibleLimit) {
      const remain = filtered.length - visibleLimit;
      html +=
        '<div class="ktmt-load-more-wrap">' +
          '<button type="button" class="ktmt-load-more-btn" id="ktmt-load-more">Xem thêm kết quả (còn ' + remain + ' bài) ▾</button>' +
        '</div>';
    }

    resultsEl.innerHTML = html;
  }

  // =========================================================================
  // 7. Article Reader & Media Rendering (Protected via VQV_SHIELD + Lightbox)
  // =========================================================================
  async function openArticle(secIdx, artIdx) {
    if (!isUnlockedState) return;
    const readerEl = getEl('ktmt-reader');
    if (!readerEl) return;

    readerEl.hidden = false;
    readerEl.innerHTML = '<div class="ktmt-loading-box">⏳ Đang tải toàn văn bài viết, đồ hình SVG và hình ảnh minh họa...</div>';

    articleAbortCtrl = abortRequest(articleAbortCtrl);
    articleAbortCtrl = new AbortController();

    try {
      const art = await fetchAuthJson(
        '/api/kt/article?s=' + encodeURIComponent(secIdx) + '&a=' + encodeURIComponent(artIdx),
        articleAbortCtrl.signal
      );
      if (!isUnlockedState) return;
      currentArticle = art;
      syncUrlState(art.secIdx, art.artIdx);
      renderArticleReader(art);
      // Sync active section highlight in TOC panel
      if (tocData && activeSecIdx !== art.secIdx) {
        activeSecIdx = art.secIdx;
      }
      renderTocPanel();
      scrollElementSmoothly(readerEl);
    } catch (err) {
      if (!err || err.name === 'AbortError' || err.code === 'UNAUTHORIZED') return;
      const msg = err.code === 'RATE_LIMITED'
        ? '⚠️ Bạn mở bài quá nhanh. Vui lòng đợi giây lát.'
        : (err.code === 'PREVIEW_LOCKED'
          ? '🔒 ' + escapeHtml(err.message)
          : '⚠️ Không tải được bài viết: ' + escapeHtml(err.message));
      readerEl.innerHTML = '<div class="ktmt-empty-box is-err">' + msg + '</div>';
      if (err.code === 'PREVIEW_LOCKED') {
        mountPreviewLockBanner(readerEl, 'beforeend', previewFreePercent);
      }
    }
  }

  function renderArticleReader(art) {
    const readerEl = getEl('ktmt-reader');
    if (!readerEl || !art) return;

    const numStr = String(art.secIdx).padStart(2, '0');
    const charts = Array.isArray(art.charts) ? art.charts : [];
    const images = Array.isArray(art.images) ? art.images : [];
    const paras = Array.isArray(art.paragraphs) && art.paragraphs.length
      ? art.paragraphs
      : (art.body ? String(art.body).split(/\n{2,}|\n/).map(function (x) { return x.trim(); }).filter(Boolean) : []);

    // Build flat media list for Lightbox navigation
    currentMediaList = [];
    charts.forEach(function (c, idx) {
      currentMediaList.push({
        kind: 'chart',
        url: c.url,
        caption: c.caption || ('Đồ hình / Lá số ' + (idx + 1) + ' — ' + art.title)
      });
    });
    images.forEach(function (im, idx) {
      currentMediaList.push({
        kind: 'image',
        url: im.url,
        caption: im.caption || ('Hình minh họa ' + (idx + 1) + ' — ' + art.title)
      });
    });

    // Prev/Next article resolution from TOC
    let prevArt = null;
    let nextArt = null;
    if (tocData && Array.isArray(tocData.sections)) {
      const sec = tocData.sections.find(function (s) { return s.index === art.secIdx; });
      if (sec && Array.isArray(sec.articles)) {
        const pos = sec.articles.findIndex(function (x) { return Number(x.i) === Number(art.artIdx); });
        if (pos > 0) prevArt = sec.articles[pos - 1];
        if (pos !== -1 && pos < sec.articles.length - 1) nextArt = sec.articles[pos + 1];
      }
    }

    const qTerms = lastSearchData && Array.isArray(lastSearchData.highlightTerms) ? lastSearchData.highlightTerms : null;
    const preferAccented = !!(qTerms && qTerms[0] && normTone(qTerms[0]) !== foldVN(qTerms[0]));

    const parasHtml = paras.map(function (p) {
      const isSub = p.length <= 80 && p === p.toUpperCase() && /[A-ZÀ-Ỹ]/.test(p);
      const cls = isSub ? 'ktmt-para ktmt-para-subhead' : 'ktmt-para';
      const inner = qTerms && qTerms.length ? highlightTextSafe(p, qTerms, preferAccented) : escapeHtml(p);
      return '<p class="' + cls + '">' + inner + '</p>';
    }).join('');

    let mediaHtml = '';
    if (charts.length > 0) {
      const chartCards = charts.map(function (c, idx) {
        const mediaIndex = idx;
        const cap = c.caption || ('Đồ hình / Lá số SVG ' + (idx + 1));
        return (
          '<figure class="ktmt-media-figure">' +
            '<div class="ktmt-media-frame is-chart" role="button" tabindex="0" data-media-idx="' + mediaIndex + '" aria-label="Phóng to ' + escapeHtml(cap) + '">' +
              '<img ' + buildProtectedImgAttrs(c.url, cap, 'loading="eager" draggable="false"') + '>' +
              '<span class="ktmt-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="ktmt-media-cap">' + escapeHtml(cap) + '</figcaption>' +
          '</figure>'
        );
      }).join('');
      mediaHtml +=
        '<section class="ktmt-media-section">' +
          '<h3 class="ktmt-media-heading"><i class="fas fa-project-diagram" aria-hidden="true"></i> Đồ hình &amp; Lá số minh họa (' + charts.length + ')</h3>' +
          '<div class="ktmt-media-grid ktmt-charts-grid">' + chartCards + '</div>' +
        '</section>';
    }

    if (images.length > 0) {
      const imgCards = images.map(function (im, idx) {
        const mediaIndex = charts.length + idx;
        const cap = im.caption || ('Hình ảnh minh họa ' + (idx + 1));
        return (
          '<figure class="ktmt-media-figure">' +
            '<div class="ktmt-media-frame is-image" role="button" tabindex="0" data-media-idx="' + mediaIndex + '" aria-label="Phóng to ' + escapeHtml(cap) + '">' +
              '<img ' + buildProtectedImgAttrs(im.url, cap, 'loading="eager" draggable="false"') + '>' +
              '<span class="ktmt-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="ktmt-media-cap">' + escapeHtml(cap) + '</figcaption>' +
          '</figure>'
        );
      }).join('');
      mediaHtml +=
        '<section class="ktmt-media-section">' +
          '<h3 class="ktmt-media-heading"><i class="fas fa-images" aria-hidden="true"></i> Hình ảnh tư liệu (' + images.length + ')</h3>' +
          '<div class="ktmt-media-grid ktmt-images-grid">' + imgCards + '</div>' +
        '</section>';
    }

    const navFootHtml =
      '<div class="ktmt-reader-nav">' +
        (prevArt
          ? '<button type="button" class="ktmt-nav-btn" data-open-sec="' + art.secIdx + '" data-open-art="' + prevArt.i + '">← Bài trước: ' + escapeHtml(prevArt.t) + '</button>'
          : '<span></span>') +
        (nextArt
          ? '<button type="button" class="ktmt-nav-btn" data-open-sec="' + art.secIdx + '" data-open-art="' + nextArt.i + '">Bài tiếp: ' + escapeHtml(nextArt.t) + ' →</button>'
          : '<span></span>') +
      '</div>';

    const copyBtnHtml = isMasterCopyAllowed()
      ? '<button type="button" class="ktmt-reader-copy" id="ktmt-reader-copy-btn">📋 Sao chép bài</button>'
      : '';

    readerEl.innerHTML =
      '<article class="ktmt-article-box">' +
        '<div class="ktmt-reader-topbar">' +
          '<div class="ktmt-reader-meta">' +
            '<span class="ktmt-badge ktmt-badge-sec">Phần ' + numStr + ': ' + escapeHtml(art.secTitle) + '</span>' +
            '<span class="ktmt-badge ktmt-badge-fulltext">Bài ' + art.artIdx + '</span>' +
            (charts.length ? '<span class="ktmt-badge ktmt-badge-chart">📊 ' + charts.length + ' đồ hình</span>' : '') +
            (images.length ? '<span class="ktmt-badge ktmt-badge-img">🖼️ ' + images.length + ' ảnh</span>' : '') +
          '</div>' +
          '<div class="ktmt-reader-actions">' +
            copyBtnHtml +
            '<button type="button" class="ktmt-jump-top-btn" data-jump-target="toc">↑ Lên Mục Lục</button>' +
            '<button type="button" class="ktmt-reader-close" id="ktmt-reader-close-btn">✕ Đóng bài viết</button>' +
          '</div>' +
        '</div>' +
        '<h2 class="ktmt-reader-title">' + escapeHtml(art.title) + '</h2>' +
        mediaHtml +
        '<div class="ktmt-reader-body">' + (parasHtml || '<p class="ktmt-para"><i>Bài viết này chủ yếu trình bày bằng đồ hình minh họa ở trên.</i></p>') + '</div>' +
        navFootHtml +
      '</article>';

    readerEl.hidden = false;

    const artPreview = art && art._preview && art._preview.isPreview ? art._preview : null;
    if (artPreview || isPreviewMode || isPreviewSession()) {
      const sess = getAuthSession();
      const pvPct = (artPreview && Number.isFinite(Number(artPreview.freePercent)))
        ? Math.round(Number(artPreview.freePercent))
        : (previewFreePercent || Number(sess && (sess.effectivePercent ?? sess.freePercent)) || 0);
      isPreviewMode = true;
      if (pvPct > 0) previewFreePercent = pvPct;
      const lastPara = readerEl.querySelector('.ktmt-reader-body .ktmt-para:last-child');
      if (lastPara) {
        lastPara.classList.add('vqv-preview-fade');
      } else {
        const bodyEl = readerEl.querySelector('.ktmt-reader-body');
        if (bodyEl) bodyEl.classList.add('vqv-preview-fade');
      }
      mountPreviewLockBanner(readerEl, 'beforeend', pvPct);
    }

    // Protect all rendered SVG/images against right-click & drag via VQV_SHIELD
    applyMediaShield(readerEl);
  }

  // =========================================================================
  // 8. Lightbox Zoom Modal for Charts & Images
  // =========================================================================
  function openLightbox(idx) {
    if (!isUnlockedState || !currentMediaList.length) return;
    const modal = getEl('ktmt-lightbox');
    if (!modal) return;
    lightboxIdx = Math.max(0, Math.min(idx, currentMediaList.length - 1));
    lightboxZoom = 1;
    renderLightboxContent();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderLightboxContent() {
    const modal = getEl('ktmt-lightbox');
    const stage = getEl('ktmt-lb-stage');
    const capEl = getEl('ktmt-lb-caption');
    const counterEl = getEl('ktmt-lb-counter');
    const prevBtn = getEl('ktmt-lb-prev');
    const nextBtn = getEl('ktmt-lb-next');
    const zoomBtn = getEl('ktmt-lb-zoom');
    if (!modal || !stage || lightboxIdx < 0 || lightboxIdx >= currentMediaList.length) return;

    const item = currentMediaList[lightboxIdx];
    stage.className = 'ktmt-lb-stage' + (item.kind === 'chart' ? ' is-chart' : ' is-image') + (lightboxZoom > 1 ? ' is-zoomed' : '');
    stage.innerHTML =
      '<div class="ktmt-lb-img-wrap" style="transform:scale(' + lightboxZoom + ');">' +
        '<img ' + buildProtectedImgAttrs(item.url, item.caption, 'draggable="false"') + '>' +
      '</div>';

    if (capEl) capEl.textContent = item.caption || '';
    if (counterEl) counterEl.textContent = (lightboxIdx + 1) + ' / ' + currentMediaList.length;
    if (prevBtn) prevBtn.disabled = lightboxIdx <= 0;
    if (nextBtn) nextBtn.disabled = lightboxIdx >= currentMediaList.length - 1;
    if (zoomBtn) zoomBtn.textContent = lightboxZoom > 1 ? '🔍 Thu vừa (1x)' : '🔎 Phóng đại (1.6x)';

    applyMediaShield(stage);
  }

  function closeLightbox() {
    const modal = getEl('ktmt-lightbox');
    const stage = getEl('ktmt-lb-stage');
    if (modal) {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    }
    if (stage) stage.innerHTML = '';
    lightboxIdx = -1;
    lightboxZoom = 1;
  }

  // =========================================================================
  // 9. Event Wiring & VQV_AUTH_LOCK Lifecycle Initialization
  // =========================================================================
  let uiWired = false;
  function wireWorkspaceEvents() {
    if (uiWired) return;
    uiWired = true;

    const searchInp = getEl('ktmt-search-input');
    const searchBtn = getEl('ktmt-search-btn');
    const clearBtn = getEl('ktmt-clear-btn');
    const secSel = getEl('ktmt-sec-select');
    const wsEl = getEl('ktmt-workspace');
    const lightboxEl = getEl('ktmt-lightbox');

    if (searchInp) {
      searchInp.addEventListener('compositionstart', function () {
        isComposing = true;
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      });
      searchInp.addEventListener('compositionupdate', function () {
        isComposing = true;
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      });
      searchInp.addEventListener('compositionend', function () {
        isComposing = false;
        scheduleSearch();
      });
      searchInp.addEventListener('blur', function () { isComposing = false; });
      searchInp.addEventListener('input', function (e) {
        if (e && (e.isComposing === false || e.inputType === 'insertFromPaste')) isComposing = false;
        if (isComposing || (e && e.isComposing)) return;
        scheduleSearch();
      });
      searchInp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          if (isComposing || e.isComposing) return;
          e.preventDefault();
          triggerImmediateSearch();
        }
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', function () {
        if (getSearchInputQuery()) {
          triggerImmediateSearch();
        } else if (searchInp) {
          searchInp.focus();
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
        isComposing = false;
        searchAbortCtrl = abortRequest(searchAbortCtrl);
        if (searchInp) searchInp.value = '';
        lastSearchData = null;
        activeFilter = 'all';
        const resultsEl = getEl('ktmt-results');
        if (resultsEl) {
          resultsEl.innerHTML = '';
          resultsEl.hidden = true;
        }
        if (searchInp) searchInp.focus();
      });
    }

    if (secSel) {
      secSel.addEventListener('change', function () {
        if (getSearchInputQuery()) {
          triggerImmediateSearch();
        } else {
          const val = parseInt(secSel.value, 10);
          if (val >= 1 && val <= 15) {
            activeSecIdx = val;
            renderTocPanel();
          }
        }
      });
    }

    if (wsEl) {
      wsEl.addEventListener('click', function (e) {
        // 1. Lightbox trigger on media frame (works through VQV_SHIELD overlay)
        const mediaFrame = e.target.closest('.ktmt-media-frame[data-media-idx]');
        if (mediaFrame) {
          const idx = parseInt(mediaFrame.dataset.mediaIdx, 10);
          if (!Number.isNaN(idx)) openLightbox(idx);
          return;
        }

        const btn = e.target.closest('button');
        if (!btn) return;

        // 2. Quick suggestion pill or matched star pill
        if ((btn.classList.contains('ktmt-qtag') || btn.classList.contains('ktmt-star-pill')) && btn.dataset.q) {
          triggerImmediateSearch(btn.dataset.q);
          return;
        }

        // 3. Filter tab inside results
        if (btn.classList.contains('ktmt-ftab') && btn.dataset.f) {
          activeFilter = btn.dataset.f;
          visibleLimit = PAGE_SIZE;
          renderSearchResults();
          return;
        }

        // 4. Load more results
        if (btn.id === 'ktmt-load-more') {
          visibleLimit += PAGE_SIZE;
          renderSearchResults();
          return;
        }

        // 5. Section tab inside TOC (nhấp để sổ ra danh sách bài nhỏ; nhấp lại để thu gọn)
        if (btn.classList.contains('ktmt-sec-btn') && btn.dataset.secIdx) {
          const sIdx = parseInt(btn.dataset.secIdx, 10);
          if (sIdx >= 1 && sIdx <= 15) {
            activeSecIdx = (activeSecIdx === sIdx) ? 0 : sIdx;
            renderTocPanel();
          }
          return;
        }

        // 5b. Collapse TOC articles list button
        if (btn.id === 'ktmt-toc-collapse-btn') {
          activeSecIdx = 0;
          renderTocPanel();
          return;
        }

        // 5c. Jump-to-top buttons (search / toc)
        if (btn.dataset.jumpTarget === 'search') {
          const sb = wsEl.querySelector('.ktmt-search-box');
          scrollElementSmoothly(sb);
          const inp = getEl('ktmt-search-input');
          if (inp) { try { inp.focus(); } catch (err) {} }
          return;
        }
        if (btn.dataset.jumpTarget === 'toc') {
          scrollElementSmoothly(getEl('ktmt-toc-panel'));
          return;
        }

        // 5d. Master-only copy article button
        if (btn.id === 'ktmt-reader-copy-btn') {
          copyReaderArticleForMaster(btn);
          return;
        }

        // 6. Open article (from search result, TOC list, or prev/next nav)
        if (btn.dataset.openSec && btn.dataset.openArt) {
          const sIdx = parseInt(btn.dataset.openSec, 10);
          const aIdx = parseInt(btn.dataset.openArt, 10);
          if (sIdx >= 1 && aIdx >= 1) {
            openArticle(sIdx, aIdx);
          }
          return;
        }

        // 7. Close reader
        if (btn.id === 'ktmt-reader-close-btn') {
          const readerEl = getEl('ktmt-reader');
          if (readerEl) {
            readerEl.innerHTML = '';
            readerEl.hidden = true;
          }
          currentArticle = null;
          currentMediaList = [];
          clearUrlQueryState();
          renderTocPanel();
          if (isPreviewMode) {
            mountPreviewLockBanner(getEl('ktmt-toc-panel'), 'afterend', previewFreePercent);
          }
        }
      });

      // Keyboard accessibility for media Lightbox zoom
      wsEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          const mediaFrame = e.target.closest('.ktmt-media-frame[data-media-idx]');
          if (mediaFrame) {
            e.preventDefault();
            const idx = parseInt(mediaFrame.dataset.mediaIdx, 10);
            if (!Number.isNaN(idx)) openLightbox(idx);
          }
        }
      });
    }

    if (lightboxEl) {
      lightboxEl.addEventListener('click', function (e) {
        if (e.target === lightboxEl || e.target.id === 'ktmt-lb-close') {
          closeLightbox();
          return;
        }
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.id === 'ktmt-lb-prev' && lightboxIdx > 0) {
          lightboxIdx--;
          lightboxZoom = 1;
          renderLightboxContent();
        } else if (btn.id === 'ktmt-lb-next' && lightboxIdx < currentMediaList.length - 1) {
          lightboxIdx++;
          lightboxZoom = 1;
          renderLightboxContent();
        } else if (btn.id === 'ktmt-lb-zoom') {
          lightboxZoom = lightboxZoom > 1 ? 1 : 1.6;
          renderLightboxContent();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      const lb = getEl('ktmt-lightbox');
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft' && lightboxIdx > 0) {
        lightboxIdx--;
        lightboxZoom = 1;
        renderLightboxContent();
      } else if (e.key === 'ArrowRight' && lightboxIdx < currentMediaList.length - 1) {
        lightboxIdx++;
        lightboxZoom = 1;
        renderLightboxContent();
      }
    });
  }

  let lockInitialized = false;
  function initAuthLock() {
    if (lockInitialized) return true;
    if (!global.VQV_AUTH_LOCK || typeof global.VQV_AUTH_LOCK.init !== 'function') {
      return false;
    }
    lockInitialized = true;
    wireWorkspaceEvents();

    global.VQV_AUTH_LOCK.init({
      pageKey: 'ktmt',
      lockCardId: 'ktmt-lock-card',
      lockFormId: 'ktmt-lock-form',
      passInputId: 'ktmt-pass-input',
      passToggleId: 'ktmt-pass-toggle',
      unlockBtnId: 'ktmt-unlock-btn',
      errorBoxId: 'ktmt-pass-error',
      workspaceId: 'ktmt-workspace',
      lockBtnId: 'ktmt-lock-btn',
      l2MountId: 'ktmt-l2-mount',
      statusBarId: 'ktmt-auth-status',
      onPreview: function (sess) {
        isUnlockedState = true;
        isPreviewMode = true;
        previewFreePercent = Number(sess && (sess.effectivePercent ?? sess.freePercent)) || 0;
        loadTocOnUnlock();
      },
      onUnlock: function () {
        const wasPreview = isPreviewMode;
        const prevArt = currentArticle ? { secIdx: currentArticle.secIdx, artIdx: currentArticle.artIdx } : null;
        isUnlockedState = true;
        isPreviewMode = false;
        previewFreePercent = 100;
        removePreviewLockBanner();
        loadTocOnUnlock().then(function () {
          if (wasPreview && prevArt && prevArt.secIdx && prevArt.artIdx) {
            openArticle(prevArt.secIdx, prevArt.artIdx);
          }
        });
      },
      onLock: function () {
        clearAllStateAndDom();
      }
    });
    return true;
  }

  function boot() {
    if (initAuthLock()) return;
    // Fallback if fallback script loading (onerror) resolves asynchronously
    let attempts = 0;
    const timer = setInterval(function () {
      attempts++;
      if (initAuthLock() || attempts >= 60) {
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
