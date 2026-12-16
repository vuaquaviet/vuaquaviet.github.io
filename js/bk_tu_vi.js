/**
 * BÍ KÍP TỬ VI — 2-Way Video Knowledge Lookup & Reader Client
 * - Integrates with shared VQV_AUTH_LOCK (master + cross-device tiered L2 TTL)
 * - Integrates with VQV_SHIELD (media protection + anti-copy/anti-print)
 * - Fetches TOC, 2-way search, articles, and authenticated slide/image assets via /api/bk/*
 * - Zero pre-auth data, zero PDF links, full IME-safe search + AbortController race guards
 * - Interleaves curated JPEG slides inline at their exact paragraph boundaries (afterPara)
 */
(function (global) {
  'use strict';

  // =========================================================================
  // 1. State & Constants (Cleared completely on onLock / 401)
  // =========================================================================
  const TOTAL_SECTIONS = 12;
  const DEFAULT_TOTAL_ARTICLES = 396;
  const DEBOUNCE_MS = 180;
  const PAGE_SIZE = 25;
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

  let isUnlockedState = false;
  let isPreviewMode = false;
  let previewFreePercent = 0;
  let tocData = null;
  // 0 = chỉ hiện lưới 12 phần lớn gọn gàng; nhấp vào 1 phần lớn sẽ sổ ra menu bài nhỏ bên dưới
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

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCountVi(num) {
    const n = Number(num) || 0;
    try {
      return n.toLocaleString('vi-VN');
    } catch (e) {
      return String(n);
    }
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
  // 4. State Reset on Lock / Expiration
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

    const searchInp = getEl('bktv-search-input');
    if (global.VQV_API && typeof global.VQV_API.revokeAllMediaUrls === 'function') {
      try { global.VQV_API.revokeAllMediaUrls(); } catch (e) {}
    }
    const secSel = getEl('bktv-sec-select');
    const tocEl = getEl('bktv-toc-panel');
    const resultsEl = getEl('bktv-results');
    const readerEl = getEl('bktv-reader');
    const statsEl = getEl('bktv-stats-bar');

    if (searchInp) searchInp.value = '';
    if (secSel) {
      secSel.innerHTML = '<option value="0">Tất cả ' + TOTAL_SECTIONS + ' phần (' + DEFAULT_TOTAL_ARTICLES + ' bài)</option>';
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
  }

  // =========================================================================
  // 5. TOC & 12-Section Browser Rendering
  // =========================================================================
  function populateSectionSelect(sections) {
    const secSel = getEl('bktv-sec-select');
    if (!secSel) return;
    const prevVal = secSel.value || '0';
    const totalSecs = (tocData && tocData.total_sections) || TOTAL_SECTIONS;
    const totalArts = (tocData && tocData.total_articles) || DEFAULT_TOTAL_ARTICLES;
    let html = '<option value="0">Tất cả ' + totalSecs + ' phần (' + totalArts + ' bài)</option>';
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
    const statsEl = getEl('bktv-stats-bar');
    if (!statsEl || !tocData) return;
    // Omit 0 SVG chart pill; render 3 pills matching SPEC §6.1.4
    statsEl.innerHTML =
      '<span class="bktv-stat-pill">📚 <b>' + escapeHtml(tocData.total_sections) + '</b> phần</span>' +
      '<span class="bktv-stat-pill">🎬 <b>' + escapeHtml(formatCountVi(tocData.total_articles)) + '</b> bài giảng &amp; tài liệu</span>' +
      '<span class="bktv-stat-pill">🖼️ <b>' + escapeHtml(formatCountVi(tocData.total_images)) + '</b> hình ảnh minh họa</span>';
  }

  function renderTocPanel() {
    const tocEl = getEl('bktv-toc-panel');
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
    const totalSecs = tocData.total_sections || sections.length || TOTAL_SECTIONS;
    const totalArts = tocData.total_articles || DEFAULT_TOTAL_ARTICLES;

    let tabsHtml = '';
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      const isCur = Boolean(activeSec && s.index === activeSec.index);
      const num = String(s.index).padStart(2, '0');
      const mediaHint = s.image_count ? ' · ' + formatCountVi(s.image_count) + ' ảnh' : '';
      const chevron = isCur ? '▴ Thu gọn' : '▾ Mở danh sách';
      tabsHtml +=
        '<button type="button" class="bktv-sec-btn' + (isCur ? ' is-active' : '') + '" data-sec-idx="' + s.index + '" aria-expanded="' + (isCur ? 'true' : 'false') + '">' +
          '<span class="bktv-sec-num">' + num + '</span>' +
          '<span class="bktv-sec-name">' + escapeHtml(s.title) + '</span>' +
          '<span class="bktv-sec-cnt">' + s.article_count + ' bài' + escapeHtml(mediaHint) + ' · <span class="bktv-sec-chev">' + chevron + '</span></span>' +
        '</button>';
    }

    let listHtml = '';
    if (activeSec) {
      const numStr = String(activeSec.index).padStart(2, '0');
      const articles = Array.isArray(activeSec.articles) ? activeSec.articles : [];
      if (articles.length === 0) {
        listHtml =
          '<div class="bktv-empty-box">' +
            '<b>Phần ' + numStr + ' — ' + escapeHtml(activeSec.title) + '</b> hiện chưa có bài giảng.' +
          '</div>';
      } else {
        let itemsHtml = '';
        for (let j = 0; j < articles.length; j++) {
          const art = articles[j];
          const isReading = currentArticle && currentArticle.secIdx === activeSec.index && currentArticle.artIdx === art.i;
          const badges = [];
          if (art.im > 0) badges.push('<span class="bktv-mini-badge is-img">🖼️ ' + art.im + ' ảnh</span>');
          itemsHtml +=
            '<button type="button" class="bktv-art-item' + (isReading ? ' is-active' : '') + '" data-open-sec="' + activeSec.index + '" data-open-art="' + art.i + '">' +
              '<span class="bktv-art-idx">' + art.i + '.</span>' +
              '<span class="bktv-art-title">' + escapeHtml(art.t) + '</span>' +
              (badges.length ? '<span class="bktv-art-badges">' + badges.join('') + '</span>' : '') +
            '</button>';
        }
        listHtml =
          '<div class="bktv-sec-detail-head">' +
            '<h3>Phần ' + numStr + ': ' + escapeHtml(activeSec.title) + ' (' + articles.length + ' bài)</h3>' +
            '<div class="bktv-sec-detail-actions">' +
              '<span class="bktv-sec-detail-sub">Nhấp vào từng bài nhỏ để mở nội dung ở bên dưới</span>' +
              '<button type="button" class="bktv-toc-collapse-btn" id="bktv-toc-collapse-btn">▲ Thu gọn</button>' +
            '</div>' +
          '</div>' +
          '<div class="bktv-art-grid">' + itemsHtml + '</div>';
      }
    }

    const previewHintHtml = (isPreviewMode && previewFreePercent > 0 && previewFreePercent < 100)
      ? '<div class="bktv-empty-box" style="margin:0 0 12px;">🔓 <b>Chế độ xem thử ' + escapeHtml(previewFreePercent) + '% miễn phí:</b> Hiển thị ' + sections.length + ' / ' + totalSecs + ' phần đầu. Nhập Pass bên dưới để mở khóa toàn bộ ' + totalArts + ' bài giảng &amp; tra cứu 2 chiều.</div>'
      : '';

    tocEl.innerHTML =
      '<div class="bktv-toc-head">' +
        '<h2><i class="fas fa-layer-group" aria-hidden="true"></i> Mục Lục ' + totalSecs + ' Phần Kho Kiến Thức Từ Video</h2>' +
        '<span class="bktv-toc-hint">Nhấp vào từng phần lớn để sổ ra danh sách bài nhỏ, chọn bài để đọc nội dung ở bên dưới (tổng ' + totalArts + ' bài)</span>' +
      '</div>' +
      previewHintHtml +
      '<div class="bktv-sec-grid" role="tablist" aria-label="' + totalSecs + ' phần Bí Kíp Tử Vi">' + tabsHtml + '</div>' +
      (listHtml ? '<div class="bktv-sec-articles-box">' + listHtml + '</div>' : '');
  }

  async function loadTocOnUnlock() {
    const tocEl = getEl('bktv-toc-panel');
    if (tocEl) {
      tocEl.innerHTML = '<div class="bktv-loading-box">⏳ Đang giải mã mục lục ' + TOTAL_SECTIONS + ' phần (' + DEFAULT_TOTAL_ARTICLES + ' bài giảng &amp; tài liệu)...</div>';
    }
    tocAbortCtrl = abortRequest(tocAbortCtrl);
    tocAbortCtrl = new AbortController();
    try {
      const data = await fetchAuthJson('/api/bk/toc', tocAbortCtrl.signal);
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
      if (isPreviewMode && tocEl && (!currentArticle || !getEl('bktv-reader') || getEl('bktv-reader').hidden)) {
        mountPreviewLockBanner(tocEl, 'afterend', previewFreePercent);
      } else if (!isPreviewMode) {
        removePreviewLockBanner();
      }
    } catch (err) {
      if (!err || err.name === 'AbortError' || err.code === 'UNAUTHORIZED') return;
      if (tocEl) {
        tocEl.innerHTML = '<div class="bktv-empty-box is-err">⚠️ Không tải được mục lục: ' + escapeHtml(err.message) + '</div>';
      }
    }
  }

  // =========================================================================
  // 6. 2-Way Search Engine UI (Debounced 180ms + IME-safe + AbortController)
  // =========================================================================
  function getSearchInputQuery() {
    const inp = getEl('bktv-search-input');
    return inp ? inp.value.trim() : '';
  }

  function getSelectedSecScope() {
    const secSel = getEl('bktv-sec-select');
    const v = secSel ? parseInt(secSel.value, 10) : 0;
    return Number.isInteger(v) && v >= 1 && v <= TOTAL_SECTIONS ? v : 0;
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
    const readerEl = getEl('bktv-reader');
    if (!readerEl) return;
    const titleEl = readerEl.querySelector('.bktv-reader-title');
    const paras = Array.from(readerEl.querySelectorAll('.bktv-reader-body .bktv-para'))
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
    const inp = getEl('bktv-search-input');
    if (inp && typeof queryText === 'string') {
      inp.value = queryText;
    }
    activeFilter = 'all';
    visibleLimit = PAGE_SIZE;
    executeRemoteSearch('immediate');
  }

  async function executeRemoteSearch(scrollMode) {
    if (!isUnlockedState) return;
    const resultsEl = getEl('bktv-results');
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
          '<div class="bktv-empty-box">' +
            '🔒 <b>Chức năng tra cứu 2 chiều toàn kho</b> hiện đang khóa trong chế độ xem thử. Bạn vẫn có thể mở đọc thử các bài trong Mục Lục bên dưới hoặc nhập Pass để tra cứu toàn bộ.' +
          '</div>';
        mountPreviewLockBanner(resultsEl, 'beforeend', previewFreePercent);
        if (scrollMode === 'immediate') scrollElementSmoothly(resultsEl);
      }
      return;
    }
    if (resultsEl) {
      resultsEl.hidden = false;
      resultsEl.innerHTML = '<div class="bktv-loading-box">🔍 Đang tra cứu 2 chiều trong ' + DEFAULT_TOTAL_ARTICLES + ' bài giảng &amp; tài liệu...</div>';
    }

    searchAbortCtrl = abortRequest(searchAbortCtrl);
    searchAbortCtrl = new AbortController();
    const apiUrl = '/api/bk/search?q=' + encodeURIComponent(q) + (sec ? '&sec=' + sec : '');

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
        resultsEl.innerHTML = '<div class="bktv-empty-box is-err">' + msg + '</div>';
        if (err.code === 'PREVIEW_LOCKED') {
          mountPreviewLockBanner(resultsEl, 'beforeend', previewFreePercent);
        }
      }
    }
  }

  function renderResultCardHtml(item) {
    const badgeMap = {
      title: '<span class="bktv-badge bktv-badge-title">⭐ Khớp tiêu đề / Sao</span>',
      chart: '<span class="bktv-badge bktv-badge-img">🖼️ Có ảnh lá số / Slide</span>',
      fulltext: '<span class="bktv-badge bktv-badge-fulltext">📖 Khớp nội dung</span>'
    };
    const toneClass = item.badge === 'title'
      ? ' bktv-card-title-hit'
      : (item.badge === 'chart' ? ' bktv-card-chart-hit' : '');
    const numStr = String(item.secIdx).padStart(2, '0');

    const mediaPills = [];
    if (item.imageCount > 0) {
      mediaPills.push('<span class="bktv-badge bktv-badge-img">🖼️ ' + item.imageCount + ' ảnh minh họa</span>');
    }

    const qList = Array.isArray(item.highlightTerms) ? item.highlightTerms : (lastSearchData ? [lastSearchData.query] : []);
    const cleanTitle = stripTimestampsText(item.title);
    const titleHtml = highlightTextSafe(cleanTitle, qList, true);
    const cleanSnippetHtml = item.snippetHtml ? String(item.snippetHtml).replace(TIMESTAMP_ANY_RE, '') : '';

    return (
      '<article class="bktv-res-card' + toneClass + '">' +
        '<div class="bktv-res-head">' +
          '<div class="bktv-res-title-wrap">' +
            '<h3 class="bktv-res-title">' + titleHtml + '</h3>' +
            '<span class="bktv-badge bktv-badge-sec">Phần ' + numStr + ': ' + escapeHtml(item.secTitle) + ' · Bài ' + item.artIdx + '</span>' +
            (badgeMap[item.badge] || badgeMap.fulltext) +
            mediaPills.join('') +
          '</div>' +
          '<button type="button" class="bktv-open-btn" data-open-sec="' + item.secIdx + '" data-open-art="' + item.artIdx + '">' +
            'Đọc toàn bài <i class="fas fa-arrow-right" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        '<div class="bktv-res-snippet">' + cleanSnippetHtml + '</div>' +
      '</article>'
    );
  }

  function renderSearchResults() {
    const resultsEl = getEl('bktv-results');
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
        '<div class="bktv-empty-box">' +
          '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> Không tìm thấy bài giảng hoặc tài liệu nào khớp với <b>"' + escapeHtml(sd.query) + '"</b>.' +
          '<div class="bktv-empty-suggest">Gợi ý: Thử tra tên sao / thuật ngữ (<i>Tử Vi, Tứ Hóa, Phi Tinh, Lộc Chuyển Kỵ, Dụng Thần</i>) hoặc từ khóa thực chiến (<i>cầu tài, hôn nhân, ứng kỳ</i>).</div>' +
        '</div>';
      return;
    }

    const filtered = activeFilter === 'all'
      ? allResults
      : allResults.filter(function (it) {
          return Array.isArray(it.groups) ? it.groups.indexOf(activeFilter) !== -1 : it.badge === activeFilter;
        });

    let html =
      '<div class="bktv-results-head">' +
        '<h2><i class="fas fa-search" aria-hidden="true"></i> Kết Quả Tra Cứu: "' + escapeHtml(sd.query) + '"</h2>' +
        '<button type="button" class="bktv-jump-top-btn" data-jump-target="search">↑ Lên ô tra cứu</button>' +
      '</div>' +
      '<div class="bktv-filter-bar" role="tablist" aria-label="Lọc nhóm kết quả tra cứu">' +
        '<button type="button" class="bktv-ftab' + (activeFilter === 'all' ? ' on' : '') + '" data-f="all">Tất cả <span class="bktv-fcnt">(' + counts.all + ')</span></button>' +
        '<button type="button" class="bktv-ftab' + (activeFilter === 'title' ? ' on' : '') + '" data-f="title">⭐ Tên bài &amp; Sao <span class="bktv-fcnt">(' + counts.title + ')</span></button>' +
        '<button type="button" class="bktv-ftab' + (activeFilter === 'chart' ? ' on' : '') + '" data-f="chart">🖼️ Có ảnh lá số / Slide <span class="bktv-fcnt">(' + counts.chart + ')</span></button>' +
        '<button type="button" class="bktv-ftab' + (activeFilter === 'fulltext' ? ' on' : '') + '" data-f="fulltext">📖 Nội dung toàn văn <span class="bktv-fcnt">(' + counts.fulltext + ')</span></button>' +
      '</div>';

    // Show matched canonical star/concept pills for Chiều 1 quick pivot
    const matchedStars = Array.isArray(sd.matchedStars) ? sd.matchedStars : [];
    if (matchedStars.length > 0) {
      const starPills = matchedStars.map(function (ms) {
        const sName = typeof ms === 'string' ? ms : (ms && ms.starName ? ms.starName : '');
        if (!sName) return '';
        return '<button type="button" class="bktv-star-pill" data-q="' + escapeHtml(sName) + '">★ ' + escapeHtml(sName) + '</button>';
      }).join('');
      if (starPills) {
        html += '<div class="bktv-stars-row"><span class="bktv-stars-lbl">⭐ Khái niệm / Sao nhận diện (Chiều 1):</span> ' + starPills + '</div>';
      }
    }

    if (filtered.length === 0) {
      html += '<div class="bktv-empty-box">Không có bài viết nào trong nhóm lọc này cho <b>"' + escapeHtml(sd.query) + '"</b>. Hãy chọn tab <b>Tất cả</b>.</div>';
      resultsEl.innerHTML = html;
      return;
    }

    const dirLabel = sd.isStar
      ? 'Chiều 1 (Tra sao / tổ hợp / thuật ngữ)'
      : 'Chiều 2 (Tra ngược từ khóa & nội dung)';
    const capNote = sd.totalMatches > allResults.length
      ? ' (hiển thị top ' + allResults.length + ' / ' + sd.totalMatches + ' bài)'
      : '';
    html += '<div class="bktv-summary-line">📚 ' + dirLabel + ' · Đang xem ' + Math.min(visibleLimit, filtered.length) + ' / ' + filtered.length + ' bài khớp chuẩn' + capNote + ':</div>';

    const slice = filtered.slice(0, visibleLimit);
    for (let i = 0; i < slice.length; i++) {
      html += renderResultCardHtml(slice[i]);
    }

    if (filtered.length > visibleLimit) {
      const remain = filtered.length - visibleLimit;
      html +=
        '<div class="bktv-load-more-wrap">' +
          '<button type="button" class="bktv-load-more-btn" id="bktv-load-more">Xem thêm kết quả (còn ' + remain + ' bài) ▾</button>' +
        '</div>';
    }

    resultsEl.innerHTML = html;
  }

  // =========================================================================
  // 7. Lecture Reader & Inline Slides (Protected via VQV_SHIELD)
  // =========================================================================
  async function openArticle(secIdx, artIdx) {
    if (!isUnlockedState) return;
    const readerEl = getEl('bktv-reader');
    if (!readerEl) return;

    readerEl.hidden = false;
    readerEl.innerHTML = '<div class="bktv-loading-box">⏳ Đang tải toàn văn bài giảng và slide minh họa...</div>';

    articleAbortCtrl = abortRequest(articleAbortCtrl);
    articleAbortCtrl = new AbortController();

    try {
      const art = await fetchAuthJson(
        '/api/bk/article?s=' + encodeURIComponent(secIdx) + '&a=' + encodeURIComponent(artIdx),
        articleAbortCtrl.signal
      );
      if (!isUnlockedState) return;
      currentArticle = art;
      renderArticleReader(art);
      if (tocData && activeSecIdx !== art.secIdx) {
        activeSecIdx = art.secIdx;
      }
      renderTocPanel();
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      if (!err || err.name === 'AbortError' || err.code === 'UNAUTHORIZED') return;
      const msg = err.code === 'RATE_LIMITED'
        ? '⚠️ Bạn mở bài quá nhanh. Vui lòng đợi giây lát.'
        : (err.code === 'PREVIEW_LOCKED'
          ? '🔒 ' + escapeHtml(err.message)
          : '⚠️ Không tải được bài giảng: ' + escapeHtml(err.message));
      readerEl.innerHTML = '<div class="bktv-empty-box is-err">' + msg + '</div>';
      if (err.code === 'PREVIEW_LOCKED') {
        mountPreviewLockBanner(readerEl, 'beforeend', previewFreePercent);
      }
    }
  }

  function renderInlineFigureHtml(im, mediaIdx, isEager) {
    const cap = stripTimestampsText(im.caption) || ('Slide minh họa ' + (mediaIdx + 1));
    const loadingAttr = isEager ? 'eager' : 'lazy';
    return (
      '<figure class="bktv-media-figure bktv-inline-media">' +
        '<div class="bktv-media-frame is-image" role="button" tabindex="0" data-media-idx="' + mediaIdx + '" aria-label="Phóng to ' + escapeHtml(cap) + '">' +
          '<img ' + buildProtectedImgAttrs(im.url, cap, 'loading="' + loadingAttr + '" draggable="false"') + '>' +
          '<span class="bktv-zoom-badge">🔍 Phóng to</span>' +
        '</div>' +
        '<figcaption class="bktv-media-cap">' + escapeHtml(cap) + '</figcaption>' +
      '</figure>'
    );
  }

  function buildDurationBadgeHtml(art) {
    const raw = art && art.durationHuman ? String(art.durationHuman).trim() : '';
    if (!raw) return '';
    // Section 12 books display page count (`📄 N trang`), video sections 1..11 display total duration
    if (Number(art.secIdx) === 12 || /trang|pdf/i.test(raw)) {
      const cleanPages = raw.replace(/\s*PDF$/i, '').trim();
      return '<span class="bktv-badge bktv-badge-dur">📄 ' + escapeHtml(cleanPages) + '</span>';
    }
    return '<span class="bktv-badge bktv-badge-dur">⏱ Thời lượng: ' + escapeHtml(raw) + '</span>';
  }

  function renderArticleReader(art) {
    const readerEl = getEl('bktv-reader');
    if (!readerEl || !art) return;

    const numStr = String(art.secIdx).padStart(2, '0');
    const rawImages = Array.isArray(art.images) ? art.images : [];
    const rawParas = Array.isArray(art.paragraphs) && art.paragraphs.length
      ? art.paragraphs
      : (art.body ? String(art.body).split(/\n{2,}|\n/).map(function (x) { return x.trim(); }).filter(Boolean) : []);

    // Defensively strip any residual timestamp prefixes/markers while computing fallback afterPara if missing
    const paras = [];
    const rawParaSeconds = [];
    for (let i = 0; i < rawParas.length; i++) {
      const rp = String(rawParas[i] || '');
      const tsMatch = rp.match(TIMESTAMP_PREFIX_RE);
      const cp = stripTimestampsText(rp);
      if (!cp) continue;
      paras.push(cp);
      if (tsMatch) {
        const hours = tsMatch[1];
        const mins = tsMatch[2];
        const secs = tsMatch[3];
        rawParaSeconds.push((hours ? Number(hours) * 3600 : 0) + Number(mins) * 60 + Number(secs));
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

    // Order slides by inline paragraph slot (`afterPara`) then `ts` so Lightbox index matches DOM order 1:1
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

    const sortedImages = sortedEntries.map(function (entry) { return entry.im; });
    const cleanArtTitle = stripTimestampsText(art.title);

    // Build flat media list for Lightbox navigation matching inline display order
    currentMediaList = sortedImages.map(function (im, idx) {
      return {
        kind: 'image',
        url: im.url,
        caption: stripTimestampsText(im.caption) || ('Slide minh họa ' + (idx + 1) + ' — ' + cleanArtTitle)
      };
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

    // Render clean paragraphs without timestamp badges and interleave slides inline at im.afterPara === pi
    let bodyChunks = [];
    let imgCursor = 0;

    for (let pi = 0; pi < paras.length; pi++) {
      const p = paras[pi];
      const isSub = p.length <= 80 && p === p.toUpperCase() && /[A-ZÀ-Ỹ]/.test(p);
      const cls = isSub ? 'bktv-para bktv-para-subhead' : 'bktv-para';
      const inner = qTerms && qTerms.length ? highlightTextSafe(p, qTerms, preferAccented) : escapeHtml(p);
      bodyChunks.push('<p class="' + cls + '">' + inner + '</p>');

      while (imgCursor < sortedEntries.length && sortedEntries[imgCursor].inlineAfter === pi) {
        bodyChunks.push(renderInlineFigureHtml(sortedEntries[imgCursor].im, imgCursor, imgCursor < 2));
        imgCursor++;
      }
    }

    // Render any trailing slides (afterPara == null or >= paras.length) so zero images are ever lost
    if (imgCursor < sortedEntries.length) {
      let trailingCards = '';
      while (imgCursor < sortedEntries.length) {
        const im = sortedEntries[imgCursor].im;
        const cap = stripTimestampsText(im.caption) || ('Slide minh họa ' + (imgCursor + 1));
        const loadingAttr = imgCursor < 2 ? 'eager' : 'lazy';
        trailingCards +=
          '<figure class="bktv-media-figure">' +
            '<div class="bktv-media-frame is-image" role="button" tabindex="0" data-media-idx="' + imgCursor + '" aria-label="Phóng to ' + escapeHtml(cap) + '">' +
              '<img ' + buildProtectedImgAttrs(im.url, cap, 'loading="' + loadingAttr + '" draggable="false"') + '>' +
              '<span class="bktv-zoom-badge">🔍 Phóng to</span>' +
            '</div>' +
            '<figcaption class="bktv-media-cap">' + escapeHtml(cap) + '</figcaption>' +
          '</figure>';
        imgCursor++;
      }
      bodyChunks.push(
        '<section class="bktv-media-section">' +
          '<h3 class="bktv-media-heading"><i class="fas fa-images" aria-hidden="true"></i> Hình ảnh / Slide minh họa tiếp theo</h3>' +
          '<div class="bktv-media-grid">' + trailingCards + '</div>' +
        '</section>'
      );
    }

    const navFootHtml =
      '<div class="bktv-reader-nav">' +
        (prevArt
          ? '<button type="button" class="bktv-nav-btn" data-open-sec="' + art.secIdx + '" data-open-art="' + prevArt.i + '">← Bài trước: ' + escapeHtml(stripTimestampsText(prevArt.t)) + '</button>'
          : '<span></span>') +
        (nextArt
          ? '<button type="button" class="bktv-nav-btn" data-open-sec="' + art.secIdx + '" data-open-art="' + nextArt.i + '">Bài tiếp: ' + escapeHtml(stripTimestampsText(nextArt.t)) + ' →</button>'
          : '<span></span>') +
      '</div>';

    const durBadgeHtml = buildDurationBadgeHtml(art);

    const copyBtnHtml = isMasterCopyAllowed()
      ? '<button type="button" class="bktv-reader-copy" id="bktv-reader-copy-btn">📋 Sao chép bài</button>'
      : '';

    readerEl.innerHTML =
      '<article class="bktv-article-box">' +
        '<div class="bktv-reader-topbar">' +
          '<div class="bktv-reader-meta">' +
            '<span class="bktv-badge bktv-badge-sec">Phần ' + numStr + ': ' + escapeHtml(art.secTitle) + '</span>' +
            '<span class="bktv-badge bktv-badge-fulltext">Bài ' + art.artIdx + '</span>' +
            durBadgeHtml +
            (sortedImages.length ? '<span class="bktv-badge bktv-badge-img">🖼️ ' + sortedImages.length + ' ảnh minh họa</span>' : '') +
          '</div>' +
          '<div class="bktv-reader-actions">' +
            copyBtnHtml +
            '<button type="button" class="bktv-jump-top-btn" data-jump-target="toc">↑ Lên Mục Lục</button>' +
            '<button type="button" class="bktv-reader-close" id="bktv-reader-close-btn">✕ Đóng bài giảng</button>' +
          '</div>' +
        '</div>' +
        '<h2 class="bktv-reader-title">' + escapeHtml(cleanArtTitle) + '</h2>' +
        '<div class="bktv-reader-body">' + (bodyChunks.join('') || '<p class="bktv-para"><i>Bài giảng này không có nội dung văn bản.</i></p>') + '</div>' +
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
      const lastPara = readerEl.querySelector('.bktv-reader-body .bktv-para:last-child');
      if (lastPara) {
        lastPara.classList.add('vqv-preview-fade');
      } else {
        const bodyEl = readerEl.querySelector('.bktv-reader-body');
        if (bodyEl) bodyEl.classList.add('vqv-preview-fade');
      }
      mountPreviewLockBanner(readerEl, 'beforeend', pvPct);
    }

    // Protect all rendered slide images against right-click & drag via VQV_SHIELD
    applyMediaShield(readerEl);
  }

  // =========================================================================
  // 8. Lightbox Zoom Modal for Lecture Slides & Images
  // =========================================================================
  function openLightbox(idx) {
    if (!isUnlockedState || !currentMediaList.length) return;
    const modal = getEl('bktv-lightbox');
    if (!modal) return;
    lightboxIdx = Math.max(0, Math.min(idx, currentMediaList.length - 1));
    lightboxZoom = 1;
    renderLightboxContent();
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
  }

  function renderLightboxContent() {
    const modal = getEl('bktv-lightbox');
    const stage = getEl('bktv-lb-stage');
    const capEl = getEl('bktv-lb-caption');
    const counterEl = getEl('bktv-lb-counter');
    const prevBtn = getEl('bktv-lb-prev');
    const nextBtn = getEl('bktv-lb-next');
    const zoomBtn = getEl('bktv-lb-zoom');
    if (!modal || !stage || lightboxIdx < 0 || lightboxIdx >= currentMediaList.length) return;

    const item = currentMediaList[lightboxIdx];
    stage.className = 'bktv-lb-stage is-image' + (lightboxZoom > 1 ? ' is-zoomed' : '');
    stage.innerHTML =
      '<div class="bktv-lb-img-wrap" style="transform:scale(' + lightboxZoom + ');">' +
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
    const modal = getEl('bktv-lightbox');
    const stage = getEl('bktv-lb-stage');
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

    const searchInp = getEl('bktv-search-input');
    if (global.VQV_API && typeof global.VQV_API.revokeAllMediaUrls === 'function') {
      try { global.VQV_API.revokeAllMediaUrls(); } catch (e) {}
    }
    const searchBtn = getEl('bktv-search-btn');
    const clearBtn = getEl('bktv-clear-btn');
    const secSel = getEl('bktv-sec-select');
    const wsEl = getEl('bktv-workspace');
    const lightboxEl = getEl('bktv-lightbox');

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
        const resultsEl = getEl('bktv-results');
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
          if (val >= 1 && val <= TOTAL_SECTIONS) {
            activeSecIdx = val;
            renderTocPanel();
          }
        }
      });
    }

    if (wsEl) {
      wsEl.addEventListener('click', function (e) {
        // 1. Lightbox trigger on media frame (works through VQV_SHIELD overlay)
        const mediaFrame = e.target.closest('.bktv-media-frame[data-media-idx]');
        if (mediaFrame) {
          const idx = parseInt(mediaFrame.dataset.mediaIdx, 10);
          if (!Number.isNaN(idx)) openLightbox(idx);
          return;
        }

        const btn = e.target.closest('button');
        if (!btn) return;

        // 2. Quick suggestion pill or matched star pill
        if ((btn.classList.contains('bktv-qtag') || btn.classList.contains('bktv-star-pill')) && btn.dataset.q) {
          triggerImmediateSearch(btn.dataset.q);
          return;
        }

        // 3. Filter tab inside results
        if (btn.classList.contains('bktv-ftab') && btn.dataset.f) {
          activeFilter = btn.dataset.f;
          visibleLimit = PAGE_SIZE;
          renderSearchResults();
          return;
        }

        // 4. Load more results
        if (btn.id === 'bktv-load-more') {
          visibleLimit += PAGE_SIZE;
          renderSearchResults();
          return;
        }

        // 5. Section tab inside TOC (nhấp để sổ ra danh sách bài nhỏ; nhấp lại để thu gọn)
        if (btn.classList.contains('bktv-sec-btn') && btn.dataset.secIdx) {
          const sIdx = parseInt(btn.dataset.secIdx, 10);
          if (sIdx >= 1 && sIdx <= TOTAL_SECTIONS) {
            activeSecIdx = (activeSecIdx === sIdx) ? 0 : sIdx;
            renderTocPanel();
          }
          return;
        }

        // 5b. Collapse TOC articles list button
        if (btn.id === 'bktv-toc-collapse-btn') {
          activeSecIdx = 0;
          renderTocPanel();
          return;
        }

        // 5c. Jump-to-top buttons (search / toc)
        if (btn.dataset.jumpTarget === 'search') {
          const sb = wsEl.querySelector('.bktv-search-box');
          scrollElementSmoothly(sb);
          const inp = getEl('bktv-search-input');
          if (inp) { try { inp.focus(); } catch (err) {} }
          return;
        }
        if (btn.dataset.jumpTarget === 'toc') {
          scrollElementSmoothly(getEl('bktv-toc-panel'));
          return;
        }

        // 5d. Master-only copy article button
        if (btn.id === 'bktv-reader-copy-btn') {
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
        if (btn.id === 'bktv-reader-close-btn') {
          const readerEl = getEl('bktv-reader');
          if (readerEl) {
            readerEl.innerHTML = '';
            readerEl.hidden = true;
          }
          currentArticle = null;
          currentMediaList = [];
          renderTocPanel();
          if (isPreviewMode) {
            mountPreviewLockBanner(getEl('bktv-toc-panel'), 'afterend', previewFreePercent);
          }
        }
      });

      // Keyboard accessibility for media Lightbox zoom
      wsEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          const mediaFrame = e.target.closest('.bktv-media-frame[data-media-idx]');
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
        if (e.target === lightboxEl || e.target.id === 'bktv-lb-close') {
          closeLightbox();
          return;
        }
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.id === 'bktv-lb-prev' && lightboxIdx > 0) {
          lightboxIdx--;
          lightboxZoom = 1;
          renderLightboxContent();
        } else if (btn.id === 'bktv-lb-next' && lightboxIdx < currentMediaList.length - 1) {
          lightboxIdx++;
          lightboxZoom = 1;
          renderLightboxContent();
        } else if (btn.id === 'bktv-lb-zoom') {
          lightboxZoom = lightboxZoom > 1 ? 1 : 1.6;
          renderLightboxContent();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      const lb = getEl('bktv-lightbox');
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
      pageKey: 'bktv',
      lockCardId: 'bktv-lock-card',
      lockFormId: 'bktv-lock-form',
      passInputId: 'bktv-pass-input',
      passToggleId: 'bktv-pass-toggle',
      unlockBtnId: 'bktv-unlock-btn',
      errorBoxId: 'bktv-pass-error',
      workspaceId: 'bktv-workspace',
      lockBtnId: 'bktv-lock-btn',
      l2MountId: 'bktv-l2-mount',
      statusBarId: 'bktv-auth-status',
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
