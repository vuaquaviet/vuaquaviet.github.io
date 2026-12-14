/* ==========================================================================
 * VQV_DICT_WIDGET — Từ Điển Tử Vi 2 Chiều (Bửu Đình & Tử Vi Hàm Số)
 * Tách module dùng chung cho /tu-dien-tu-vi, /tong-luan & Trang Chủ (Modal)
 * Pure Vanilla JS (defer-safe, lazy-load js/tu_dien_data.js, 0 dependency ngoài)
 * ========================================================================== */
(function (global) {
  'use strict';

  // -------------------------------------------------------------------------
  // 0. BASE_PREFIX & LAZY DATA LOADER (tuương thích /, /tong-luan, /tu-dien-tu-vi/, file://)
  // -------------------------------------------------------------------------
  function detectBasePrefix() {
    if (typeof window === 'undefined' || !window.location) return '';
    const loc = window.location;
    const p = (loc.pathname || '').replace(/\\/g, '/');
    if (loc.protocol === 'file:') {
      const idx = p.lastIndexOf('/vuaquaviet/');
      if (idx !== -1) {
        const sub = p.slice(idx + '/vuaquaviet/'.length);
        const depth = Math.max(0, sub.split('/').length - 1);
        return depth > 0 ? '../'.repeat(depth) : '';
      }
      return '';
    }
    const cleanP = p.replace(/^\/+/, '');
    if (cleanP.indexOf('tu-dien-tu-vi/') === 0 || cleanP.indexOf('do-so-la-so/') === 0) {
      return '../';
    }
    return '/';
  }

  let dataLoadingPromise = null;
  function ensureDataLoaded(cb) {
    if (Array.isArray(global.TU_DIEN_DATA) && global.TU_DIEN_DATA.length > 0) {
      if (typeof cb === 'function') cb(true);
      return Promise.resolve(true);
    }
    if (typeof document === 'undefined') {
      if (typeof cb === 'function') cb(false);
      return Promise.resolve(false);
    }
    if (!dataLoadingPromise) {
      dataLoadingPromise = new Promise(function (resolve) {
        const prefix = detectBasePrefix();
        const primarySrc = prefix + 'js/tu_dien_data.js?v=20261205_r8';
        const fallbackSrc = (prefix === '/' ? 'js/tu_dien_data.js?v=20261205_r8' : '../js/tu_dien_data.js?v=20261205_r8');
        let settled = false;
        const done = function (ok) {
          if (settled) return;
          settled = true;
          if (ok) {
            try { global.dispatchEvent(new Event('tvdict:data-ready')); } catch (e) {}
          }
          resolve(ok);
        };

        const existing = document.querySelector('script[src*="tu_dien_data.js"]');
        if (existing) {
          const checkTimer = setInterval(function () {
            if (Array.isArray(global.TU_DIEN_DATA) && global.TU_DIEN_DATA.length > 0) {
              clearInterval(checkTimer);
              done(true);
            }
          }, 60);
          setTimeout(function () { clearInterval(checkTimer); done(Array.isArray(global.TU_DIEN_DATA)); }, 10000);
          return;
        }

        const loadScript = function (src, allowFallback) {
          const sc = document.createElement('script');
          sc.src = src;
          sc.async = true;
          sc.onload = function () { done(Array.isArray(global.TU_DIEN_DATA)); };
          sc.onerror = function () {
            if (allowFallback && fallbackSrc !== src) {
              loadScript(fallbackSrc, false);
            } else {
              done(false);
            }
          };
          (document.body || document.head).appendChild(sc);
        };
        loadScript(primarySrc, true);
      });
    }
    return dataLoadingPromise.then(function (ok) {
      if (typeof cb === 'function') cb(ok);
      return ok;
    });
  }

  // -------------------------------------------------------------------------
  // 1. VIETNAMESE NORMALIZATION (TONE-AWARE + FOLDED + OLD/NEW TONE EQUIVALENCE)
  // -------------------------------------------------------------------------
  const OLD_TONE_PAIRS = [
    ['hoá', 'hóa'], ['hoà', 'hòa'], ['hoả', 'hỏa'], ['hoã', 'hõa'], ['hoạ', 'họa'],
    ['thuý', 'thúy'], ['thuỳ', 'thùy'], ['thuỷ', 'thủy'], ['thuỹ', 'thũy'], ['thuỵ', 'thụy'],
    ['toá', 'tóa'], ['toà', 'tòa'], ['toả', 'tỏa'], ['toã', 'tõa'], ['toạ', 'tọa'],
    ['luý', 'lúy'], ['luỳ', 'lùy'], ['luỷ', 'lủy'], ['luỹ', 'lũy'], ['luỵ', 'lụy'],
    ['tuý', 'túy'], ['tuỳ', 'tùy'], ['tuỷ', 'tủy'], ['tuỹ', 'tũy'], ['tuỵ', 'tụy'],
    ['quí', 'quý'], ['quì', 'quỳ'], ['quỉ', 'quỷ'], ['quĩ', 'quỹ'], ['quị', 'quỵ'],
    ['hỉ', 'hỷ'], ['sỹ', 'sĩ'], ['kị', 'kỵ'], ['lí', 'lý'], ['mĩ', 'mỹ'], ['nhị', 'nhị']
  ];

  const VIET_LETTER_RE = /[a-zA-Z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/;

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

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasOwn(obj, key) {
    return obj != null && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function hasWordMatch(haystack, needle) {
    if (!haystack || !needle) return false;
    let pos = 0;
    const nLen = needle.length;
    const hLen = haystack.length;
    while ((pos = haystack.indexOf(needle, pos)) !== -1) {
      const prevCh = pos > 0 ? haystack[pos - 1] : ' ';
      const nextCh = pos + nLen < hLen ? haystack[pos + nLen] : ' ';
      if (!VIET_LETTER_RE.test(prevCh) && !VIET_LETTER_RE.test(nextCh)) {
        return true;
      }
      pos += 1;
    }
    return false;
  }

  function hasAllWords(haystack, tokens) {
    if (!haystack || !tokens || tokens.length === 0) return false;
    for (let i = 0; i < tokens.length; i++) {
      if (!hasWordMatch(haystack, tokens[i])) return false;
    }
    return true;
  }

  function highlightTextSafe(rawText, queryList, preferAccented) {
    if (!rawText) return '';
    const text = String(rawText).normalize('NFC');
    if (!queryList || queryList.length === 0) return escapeHtml(text);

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

  // -------------------------------------------------------------------------
  // 2. CANONICAL STAR ALIASES & COMBOS
  // -------------------------------------------------------------------------
  const STAR_ALIASES = Object.assign(Object.create(null), {
    'tu vi': ['Tử Vi'], 'tu': ['Tử Vi'],
    'thien co': ['Thiên Cơ'], 'co': ['Thiên Cơ'],
    'thai duong': ['Thái Dương'], 'nhat': ['Thái Dương'],
    'vu khuc': ['Vũ Khúc'], 'vu': ['Vũ Khúc'],
    'thien dong': ['Thiên Đồng'], 'dong': ['Thiên Đồng'],
    'liem trinh': ['Liêm Trinh'], 'liem': ['Liêm Trinh'],
    'thien phu': ['Thiên Phủ'], 'phu': ['Thiên Phủ'],
    'thai am': ['Thái Âm'], 'nguyet': ['Thái Âm'],
    'tham lang': ['Tham Lang'], 'tham': ['Tham Lang'],
    'cu mon': ['Cự Môn'], 'cu': ['Cự Môn'], 'mon': ['Cự Môn'],
    'thien tuong': ['Thiên Tướng'], 'tuong': ['Thiên Tướng'],
    'thien luong': ['Thiên Lương'], 'luong': ['Thiên Lương'],
    'that sat': ['Thất Sát'], 'sat': ['Thất Sát'],
    'pha quan': ['Phá Quân'], 'pha': ['Phá Quân'],
    'hoa loc': ['Hóa Lộc'],
    'hoa quyen': ['Hóa Quyền'], 'quyen': ['Hóa Quyền'],
    'hoa khoa': ['Hóa Khoa'], 'khoa': ['Hóa Khoa'],
    'hoa ky': ['Hóa Kỵ'], 'ky': ['Hóa Kỵ'],
    'loc ton': ['Lộc Tồn'], 'loc': ['Lộc Tồn', 'Hóa Lộc'],
    'thien ma': ['Thiên Mã'], 'ma': ['Thiên Mã'],
    'ta phu': ['Tả Phù'], 'huu bat': ['Hữu Bật'],
    'van xuong': ['Văn Xương'], 'van khuc': ['Văn Khúc'],
    'thien khoi': ['Thiên Khôi'], 'thien viet': ['Thiên Việt'],
    'dia khong': ['Địa Không'], 'dia kiep': ['Địa Kiếp'],
    'kinh duong': ['Kình Dương'], 'da la': ['Đà La'],
    'hoa tinh': ['Hỏa Tinh'], 'linh tinh': ['Linh Tinh'],
    'thien hinh': ['Thiên Hình'], 'hinh': ['Thiên Hình'],
    'thien khong': ['Thiên Không'],
    'kiep sat': ['Kiếp Sát'],
    'thien khoc': ['Thiên Khốc'], 'thien hu': ['Thiên Hư'],
    'dai hao': ['Đại Hao'], 'tieu hao': ['Tiểu Hao'], 'hao': ['Đại Hao', 'Tiểu Hao'],
    'co than': ['Cô Thần'], 'qua tu': ['Quả Tú'],
    'pha toai': ['Phá Toái'],
    'dao hoa': ['Đào Hoa'], 'hong loan': ['Hồng Loan'],
    'thien hy': ['Thiên Hỷ'], 'thien hi': ['Thiên Hỷ'],
    'hy than': ['Hỷ Thần'], 'hi than': ['Hỷ Thần'],
    'thien rieu': ['Thiên Riêu'], 'thien dieu': ['Thiên Riêu'], 'rieu': ['Thiên Riêu'], 'dieu': ['Thiên Riêu'],
    'hoa cai': ['Hoa Cái'],
    'thai tue': ['Thái Tuế'], 'tang mon': ['Tang Môn'], 'bach ho': ['Bạch Hổ'],
    'dieu khach': ['Điếu Khách'], 'tue pha': ['Tuế Phá'],
    'quan phu': ['Quan Phù', 'Quan Phủ'], 'truc phu': ['Trực Phù'], 'tu phu': ['Tử Phù'],
    'bac si': ['Bác Sĩ'], 'bac sy': ['Bác Sĩ'],
    'luc si': ['Lực Sĩ'], 'luc sy': ['Lực Sĩ'],
    'thanh long': ['Thanh Long'], 'tuong quan': ['Tướng Quân'],
    'tau thu': ['Tấu Thư'], 'phi liem': ['Phi Liêm'],
    'benh phu': ['Bệnh Phù'], 'phuc binh': ['Phục Binh'],
    'luu ha': ['Lưu Hà'], 'thien y': ['Thiên Y'], 'thien tru': ['Thiên Trù'],
    'thien tai': ['Thiên Tài'], 'thien tho': ['Thiên Thọ'],
    'thien giai': ['Thiên Giải'], 'dia giai': ['Địa Giải'], 'giai than': ['Giải Thần'],
    'duong phu': ['Đường Phù'], 'thien la': ['Thiên La'], 'dia vong': ['Địa Võng'],
    'thien thuong': ['Thiên Thương'], 'thien su': ['Thiên Sứ'],
    'an quang': ['Ân Quang'], 'thien quy': ['Thiên Quý'], 'thien qui': ['Thiên Quý'],
    'long tri': ['Long Trì'], 'phuong cac': ['Phượng Các'],
    'tam thai': ['Tam Thai'], 'bat toa': ['Bát Tọa'],
    'thai phu': ['Thai Phụ'], 'phong cao': ['Phong Cáo'],
    'quoc an': ['Quốc Ấn'], 'thien quan': ['Thiên Quan'], 'thien phuc': ['Thiên Phúc'],
    'thieu duong': ['Thiếu Dương'], 'thieu am': ['Thiếu Âm'],
    'long duc': ['Long Đức'], 'nguyet duc': ['Nguyệt Đức'],
    'phuc duc': ['Phúc Đức'], 'thien duc': ['Thiên Đức'],
    'trang sinh': ['Tràng Sinh'], 'truong sinh': ['Tràng Sinh'],
    'moc duc': ['Mộc Dục'], 'quan doi': ['Quan Đới'], 'lam quan': ['Lâm Quan'],
    'de vuong': ['Đế Vượng'], 'suy': ['Suy'], 'benh': ['Bệnh'], 'mo': ['Mộ'],
    'tuyet': ['Tuyệt'], 'thai': ['Thai'], 'duong': ['Dưỡng'],
    'tuan': ['Tuần'], 'tuan khong': ['Tuần'],
    'triet': ['Triệt'], 'triet lo': ['Triệt'], 'triet khong': ['Triệt'],
    'dau quan': ['Đẩu Quân'], 'am sat': ['Âm Sát'], 'luu nien van tinh': ['Lưu Niên Văn Tinh']
  });

  const STAR_COMBOS = Object.assign(Object.create(null), {
    'khong kiep': ['Địa Không', 'Địa Kiếp'], 'kiep khong': ['Địa Không', 'Địa Kiếp'],
    'kinh da': ['Kình Dương', 'Đà La'], 'da kinh': ['Kình Dương', 'Đà La'],
    'hoa linh': ['Hỏa Tinh', 'Linh Tinh'], 'linh hoa': ['Hỏa Tinh', 'Linh Tinh'],
    'dao hong': ['Đào Hoa', 'Hồng Loan'], 'hong dao': ['Đào Hoa', 'Hồng Loan'],
    'xuong khuc': ['Văn Xương', 'Văn Khúc'], 'ta huu': ['Tả Phù', 'Hữu Bật'],
    'khoi viet': ['Thiên Khôi', 'Thiên Việt'], 'tang ho': ['Tang Môn', 'Bạch Hổ'],
    'khoc hu': ['Thiên Khốc', 'Thiên Hư'], 'long phuong': ['Long Trì', 'Phượng Các'],
    'thai toa': ['Tam Thai', 'Bát Tọa'], 'bat toa tam thai': ['Bát Tọa', 'Tam Thai'],
    'tam thai bat toa': ['Tam Thai', 'Bát Tọa'],
    'quang quy': ['Ân Quang', 'Thiên Quý'], 'co qua': ['Cô Thần', 'Quả Tú'],
    'tuan triet': ['Tuần', 'Triệt'], 'triet tuan': ['Tuần', 'Triệt'],
    'sat pha tham': ['Thất Sát', 'Phá Quân', 'Tham Lang'],
    'tu phu vu tuong': ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'],
    'co nguyet dong luong': ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'],
    'co luong': ['Thiên Cơ', 'Thiên Lương'], 'dong luong': ['Thiên Đồng', 'Thiên Lương'],
    'cu nhat': ['Cự Môn', 'Thái Dương'], 'cu co': ['Cự Môn', 'Thiên Cơ'],
    'tu phu': ['Tử Vi', 'Thiên Phủ'], 'phu tuong': ['Thiên Phủ', 'Thiên Tướng'],
    'nhat nguyet': ['Thái Dương', 'Thái Âm'], 'am duong': ['Thái Dương', 'Thái Âm'],
    'tu hoa': ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'],
    'song hao': ['Đại Hao', 'Tiểu Hao'], 'song loc': ['Lộc Tồn', 'Hóa Lộc'],
    'hinh rieu': ['Thiên Hình', 'Thiên Riêu'], 'hinh dieu': ['Thiên Hình', 'Thiên Riêu'],
    'ky hinh': ['Hóa Kỵ', 'Thiên Hình'], 'tue ho phu': ['Thái Tuế', 'Bạch Hổ', 'Quan Phù'],
    'tang tue dieu': ['Tang Môn', 'Tuế Phá', 'Điếu Khách'],
    'tam giai': ['Thiên Giải', 'Địa Giải', 'Giải Thần'],
    'tu duc': ['Long Đức', 'Nguyệt Đức', 'Phúc Đức', 'Thiên Đức'],
    'la vong': ['Thiên La', 'Địa Võng'], 'thuong su': ['Thiên Thương', 'Thiên Sứ'],
    'quan phuc': ['Thiên Quan', 'Thiên Phúc'], 'tai tho': ['Thiên Tài', 'Thiên Thọ'],
    'thai cao': ['Thai Phụ', 'Phong Cáo']
  });

  const CLASSIFIERS = ['con', 'cai', 'chiec', 'doi', 'qua', 'ngoi', 'bo', 'tam', 'sao'];

  function getQueryVariations(qFold) {
    const vars = [qFold];
    for (let i = 0; i < CLASSIFIERS.length; i++) {
      const prefix = CLASSIFIERS[i] + ' ';
      if (qFold.startsWith(prefix)) {
        const rest = qFold.slice(prefix.length).trim();
        if (rest.length >= 2) vars.push(rest);
      }
    }
    return vars;
  }

  // -------------------------------------------------------------------------
  // 3. LAZY PRE-INDEXING ENGINE
  // -------------------------------------------------------------------------
  let INDEXED = false;
  let DATA_RECORDS = [];
  let STAR_MAP_BY_FOLD = Object.create(null);
  let STAR_PROFILES = Object.create(null);
  let STAR_PROFILE_LIST = [];

  function ensureIndexed() {
    if (INDEXED && DATA_RECORDS.length > 0) return true;
    const raw = global.TU_DIEN_DATA;
    if (!Array.isArray(raw) || raw.length === 0) return false;

    STAR_PROFILES = global.HAM_SO_STARS || {};
    STAR_MAP_BY_FOLD = Object.create(null);
    STAR_PROFILE_LIST = Object.keys(STAR_PROFILES).map(function (k) {
      const p = STAR_PROFILES[k];
      const nm = p.name || k;
      const nf = foldVN(nm);
      STAR_MAP_BY_FOLD[nf] = nm;
      return {
        name: nm,
        nameFold: nf,
        profile: p,
        allFold: foldVN([
          nm, p.element, p.category, p.essence, p.nature, p.anatomy,
          p.personality, p.career, p.items, p.food, p.funeral
        ].concat(p.combinations || []).filter(Boolean).join(' '))
      };
    });

    const catalog = global.TU_DIEN_STARS_CATALOG || [];
    catalog.forEach(function (grp) {
      (grp.stars || []).forEach(function (st) {
        const sf = foldVN(st);
        if (sf.indexOf(' ') !== -1 || !hasOwn(STAR_MAP_BY_FOLD, sf)) {
          STAR_MAP_BY_FOLD[sf] = st;
        }
      });
    });

    DATA_RECORDS = raw.map(function (r, idx) {
      const paras = Array.isArray(r.paragraphs) && r.paragraphs.length
        ? r.paragraphs
        : (r.text ? String(r.text).split(/\n\n+/).filter(Boolean) : []);
      const text = r.text || paras.join('\n\n');
      const hw = r.headword || '';
      const pStars = Array.isArray(r.primaryStars) ? r.primaryStars : (r.primaryStar ? [r.primaryStar] : []);
      const stars = Array.isArray(r.stars) ? r.stars : [];
      return {
        idx: idx,
        id: r.id || ('rec-' + idx),
        headword: hw,
        van: r.van || 'A',
        source: r.source || 'Từ điển Tử Vi',
        kind: r.kind || 'glossary',
        hasCombo: !!r.hasCombo || r.kind === 'combo' || stars.length >= 2,
        primaryStar: r.primaryStar || (pStars[0] || ''),
        primaryStars: pStars,
        stars: stars,
        paragraphs: paras,
        text: text,
        _hwTone: normTone(hw),
        _hwFold: foldVN(hw),
        _textTone: normTone(text),
        _textFold: foldVN(text),
        _paraTones: paras.map(normTone),
        _paraFolds: paras.map(foldVN),
        _primarySet: new Set(pStars),
        _starSet: new Set(stars)
      };
    });

    INDEXED = true;
    return true;
  }

  function resolveStarQuery(qFold, qTone) {
    const vars = getQueryVariations(qFold);
    for (let i = 0; i < vars.length; i++) {
      const v = vars[i];
      if (hasOwn(STAR_COMBOS, v)) {
        return { isStar: true, exactStar: true, stars: STAR_COMBOS[v].slice() };
      }
      if (v.indexOf(' ') === -1) {
        const singleToneMap = {
          'tử': ['Tử Vi', 'Tử'], 'lộc': ['Lộc Tồn', 'Hóa Lộc'], 'kỵ': ['Hóa Kỵ'],
          'hao': ['Đại Hao', 'Tiểu Hao'], 'khoa': ['Hóa Khoa'], 'quyền': ['Hóa Quyền'],
          'mã': ['Thiên Mã'], 'tuần': ['Tuần'], 'triệt': ['Triệt'],
          'kình': ['Kình Dương'], 'đà': ['Đà La'], 'riêu': ['Thiên Riêu'], 'diêu': ['Thiên Riêu'],
          'hình': ['Thiên Hình'], 'sát': ['Thất Sát'], 'phá': ['Phá Quân'], 'tham': ['Tham Lang'],
          'liêm': ['Liêm Trinh'], 'vũ': ['Vũ Khúc'], 'phủ': ['Thiên Phủ'], 'cự': ['Cự Môn'],
          'lương': ['Thiên Lương'], 'tướng': ['Thiên Tướng'], 'nhật': ['Thái Dương'], 'nguyệt': ['Thái Âm'],
          'bệnh': ['Bệnh', 'Bệnh Phù'], 'suy': ['Suy'], 'mộ': ['Mộ'], 'tuyệt': ['Tuyệt'], 'thai': ['Thai'], 'dưỡng': ['Dưỡng']
        };
        if (qTone !== qFold) {
          if (hasOwn(singleToneMap, qTone)) {
            return { isStar: true, exactStar: false, stars: singleToneMap[qTone].slice() };
          }
          continue;
        }
        if (hasOwn(STAR_ALIASES, v)) {
          return { isStar: true, exactStar: false, stars: STAR_ALIASES[v].slice() };
        }
      }
      if (hasOwn(STAR_MAP_BY_FOLD, v)) {
        return { isStar: true, exactStar: true, stars: [STAR_MAP_BY_FOLD[v]] };
      }
      if (hasOwn(STAR_ALIASES, v)) {
        return { isStar: true, exactStar: true, stars: STAR_ALIASES[v].slice() };
      }
    }
    return { isStar: false, exactStar: false, stars: [] };
  }

  // -------------------------------------------------------------------------
  // 4. TWO-WAY SEARCH ENGINE
  // -------------------------------------------------------------------------
  function executeTwoWaySearch(rawQuery) {
    const empty = {
      query: '',
      isStar: false,
      mode: 'concept',
      starName: null,
      starNames: [],
      starData: null,
      matchedStars: [],
      results: [],
      entries: [],
      matches: [],
      items: [],
      counts: { all: 0, core: 0, combo: 0, keyword: 0 },
      totalMatches: 0
    };
    if (!rawQuery || typeof rawQuery !== 'string') return empty;
    const qClean = rawQuery.trim().replace(/\s+/g, ' ');
    if (!qClean) return empty;
    if (!ensureIndexed()) return empty;

    const qTone = normTone(qClean);
    const qFold = foldVN(qClean);
    if (!qFold) return empty;

    const hasDiacritics = qTone !== qFold;
    const qTokensFold = qFold.split(' ').filter(Boolean);
    const qTokensTone = qTone.split(' ').filter(Boolean);
    const qVars = getQueryVariations(qFold);

    const starInfo = resolveStarQuery(qFold, qTone);
    const isStar = starInfo.isStar;
    const targetStars = starInfo.stars;

    const matchedStars = [];
    const seenStar = new Set();
    targetStars.forEach(function (st) {
      if (!seenStar.has(st)) {
        seenStar.add(st);
        matchedStars.push({ starName: st, profile: hasOwn(STAR_PROFILES, st) ? STAR_PROFILES[st] : null });
      }
    });

    if (!isStar && qFold.length >= 2) {
      for (let i = 0; i < STAR_PROFILE_LIST.length; i++) {
        const sp = STAR_PROFILE_LIST[i];
        if (!seenStar.has(sp.name)) {
          const hit = qVars.some(function (v) { return hasWordMatch(sp.allFold, v); }) ||
            (qTokensFold.length >= 2 && hasAllWords(sp.allFold, qTokensFold));
          if (hit) {
            seenStar.add(sp.name);
            matchedStars.push({ starName: sp.name, profile: sp.profile });
          }
        }
      }
    }

    const highlightTerms = [qClean];
    if (isStar) {
      targetStars.forEach(function (st) {
        if (highlightTerms.indexOf(st) === -1) highlightTerms.push(st);
      });
    }
    qVars.forEach(function (v) {
      if (v !== qFold && highlightTerms.indexOf(v) === -1) highlightTerms.push(v);
    });

    const scored = [];
    const isSingleChar = qFold.length === 1;

    for (let i = 0; i < DATA_RECORDS.length; i++) {
      const r = DATA_RECORDS[i];
      let score = 0;
      let isCoreMatch = false;
      let isComboMatch = false;
      let isKeywordMatch = false;

      if (isStar) {
        let primaryHits = 0;
        let starTagHits = 0;
        for (let s = 0; s < targetStars.length; s++) {
          if (r._primarySet.has(targetStars[s])) primaryHits++;
          if (r._starSet.has(targetStars[s])) starTagHits++;
        }

        if (primaryHits > 0) {
          if (r.kind === 'core') {
            isCoreMatch = true;
            score += 20000 + primaryHits * 3000;
          } else if (r.kind === 'combo') {
            isComboMatch = true;
            score += 18000 + primaryHits * 3000;
          } else if (r.kind === 'cung') {
            isCoreMatch = true;
            score += 15000 + primaryHits * 2500;
          } else {
            isCoreMatch = true;
            score += 14000;
          }
        } else if (starTagHits > 0) {
          if (targetStars.length >= 2 && starTagHits === targetStars.length) {
            isComboMatch = true;
            score += 12000 + (r.kind === 'combo' ? 2000 : 0);
          } else if (r.hasCombo || r.stars.length >= 2) {
            isComboMatch = true;
            score += 4500 + (r.kind === 'combo' ? 1500 : 0) + (r.source === 'Từ điển Bửu Đình' ? 500 : 0);
          } else {
            isCoreMatch = true;
            score += 4000;
          }
        }
      }

      if (isSingleChar) {
        if (r.van && foldVN(r.van) === qFold) {
          isKeywordMatch = true;
          score += 500;
        }
      } else {
        let hwScore = 0;
        if (r._hwTone === qTone) {
          hwScore = 15000;
        } else if (r._hwFold === qFold) {
          hwScore = hasDiacritics ? 6000 : 12000;
        } else if (hasWordMatch(r._hwTone, qTone)) {
          hwScore = 9500;
        } else if (hasWordMatch(r._hwFold, qFold)) {
          hwScore = hasDiacritics ? 3500 : 7500;
        } else if (qTokensFold.length >= 2 && hasAllWords(r._hwTone, qTokensTone)) {
          hwScore = 8000;
        } else if (qTokensFold.length >= 2 && hasAllWords(r._hwFold, qTokensFold)) {
          hwScore = hasDiacritics ? 2500 : 5500;
        } else {
          for (let vi = 1; vi < qVars.length; vi++) {
            if (hasWordMatch(r._hwFold, qVars[vi])) {
              hwScore = Math.max(hwScore, 4500);
            }
          }
        }

        let bodyScore = 0;
        let exactAccentedBody = false;
        if (hasWordMatch(r._textTone, qTone)) {
          bodyScore = 7500;
          exactAccentedBody = true;
        } else if (qTokensTone.length >= 2 && hasAllWords(r._textTone, qTokensTone)) {
          bodyScore = 4600;
          exactAccentedBody = true;
        } else if (!hasDiacritics && hasWordMatch(r._textFold, qFold)) {
          bodyScore = 2600;
        } else if (!hasDiacritics && qTokensFold.length >= 2 && hasAllWords(r._textFold, qTokensFold)) {
          bodyScore = 2000;
        } else if (hasDiacritics && qTokensFold.length >= 2 && hasWordMatch(r._textFold, qFold)) {
          bodyScore = 900;
        } else {
          for (let vi = 1; vi < qVars.length; vi++) {
            if (hasWordMatch(r._textFold, qVars[vi])) {
              bodyScore = Math.max(bodyScore, 2200);
            }
          }
        }

        if (hwScore > 0 || bodyScore > 0) {
          isKeywordMatch = true;
          score += hwScore + bodyScore;
          if (exactAccentedBody) {
            let pHits = 0;
            for (let pi = 0; pi < r._paraTones.length; pi++) {
              if (hasWordMatch(r._paraTones[pi], qTone)) pHits++;
            }
            score += Math.min(pHits, 6) * 250;
          }
        }
      }

      if (score <= 0) continue;

      const groups = [];
      if (isCoreMatch) groups.push('core');
      if (isComboMatch) groups.push('combo');
      if (isKeywordMatch && (!isStar || r.source === 'Từ điển Bửu Đình' || (!isCoreMatch && !isComboMatch))) {
        groups.push('keyword');
      }
      if (groups.length === 0) groups.push('keyword');

      scored.push({
        record: r,
        score: score,
        groups: groups,
        primaryBadge: isCoreMatch ? 'core' : (isComboMatch ? 'combo' : 'keyword')
      });
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (a.record.headword.length !== b.record.headword.length) {
        return a.record.headword.length - b.record.headword.length;
      }
      return a.record.idx - b.record.idx;
    });

    const counts = { all: scored.length, core: 0, combo: 0, keyword: 0 };
    for (let i = 0; i < scored.length; i++) {
      const gs = scored[i].groups;
      if (gs.indexOf('core') !== -1) counts.core++;
      if (gs.indexOf('combo') !== -1) counts.combo++;
      if (gs.indexOf('keyword') !== -1) counts.keyword++;
    }

    function selectPreviewParagraphs(r) {
      const paras = r.paragraphs;
      if (paras.length <= 3) {
        return { shown: paras, hiddenCount: 0 };
      }
      if (isStar && targetStars.some(function (st) { return r._primarySet.has(st); })) {
        return { shown: paras.slice(0, 4), hiddenCount: Math.max(0, paras.length - 4) };
      }
      const picked = [];
      const pickedIdx = new Set();
      for (let pi = 0; pi < paras.length; pi++) {
        const pt = r._paraTones[pi];
        const pf = r._paraFolds[pi];
        let hit = false;
        if (hasWordMatch(pt, qTone)) hit = true;
        else if (!hasDiacritics && hasWordMatch(pf, qFold)) hit = true;
        else if (qTokensTone.length >= 2 && hasAllWords(pt, qTokensTone)) hit = true;
        else if (isStar && targetStars.some(function (st) { return hasWordMatch(pf, foldVN(st)); })) hit = true;
        else if (qVars.some(function (v) { return hasWordMatch(pf, v); })) hit = true;
        if (hit) {
          if (pi > 0 && !pickedIdx.has(pi - 1) && paras[pi - 1].length <= 65 && paras[pi - 1] === paras[pi - 1].toUpperCase()) {
            pickedIdx.add(pi - 1);
            picked.push(paras[pi - 1]);
          }
          pickedIdx.add(pi);
          picked.push(paras[pi]);
          if (picked.length >= 4) break;
        }
      }
      if (picked.length === 0) {
        return { shown: paras.slice(0, 3), hiddenCount: Math.max(0, paras.length - 3) };
      }
      return { shown: picked, hiddenCount: Math.max(0, paras.length - picked.length) };
    }

    const MAX_RESULTS = 220;
    const formatted = scored.slice(0, MAX_RESULTS).map(function (item) {
      const r = item.record;
      const preview = selectPreviewParagraphs(r);
      const highlightedParas = preview.shown.map(function (p) {
        return highlightTextSafe(p, highlightTerms, hasDiacritics);
      });
      return {
        id: r.id,
        entry: r,
        score: item.score,
        title: r.headword,
        headword: r.headword,
        h: r.headword,
        b: r.text,
        v: r.van,
        van: r.van,
        source: r.source,
        kind: r.kind,
        groups: item.groups,
        primaryBadge: item.primaryBadge,
        stars: r.stars,
        s: r.stars,
        paragraphs: r.paragraphs,
        fullBody: r.text,
        shownParagraphsHtml: highlightedParas,
        hiddenCount: preview.hiddenCount,
        highlightedSnippet: highlightedParas.join('<br>'),
        highlightTerms: highlightTerms,
        hasDiacritics: hasDiacritics
      };
    });

    const primaryStarName = targetStars.length > 0 ? targetStars[0] : null;
    const primaryStarData = primaryStarName && hasOwn(STAR_PROFILES, primaryStarName)
      ? STAR_PROFILES[primaryStarName]
      : null;

    return {
      query: qClean,
      isStar: isStar,
      mode: isStar ? 'star' : 'concept',
      starName: primaryStarName,
      starNames: targetStars,
      starData: primaryStarData,
      matchedStars: matchedStars,
      results: formatted,
      entries: formatted,
      matches: formatted,
      items: formatted,
      counts: counts,
      totalMatches: scored.length
    };
  }

  global.executeTwoWaySearch = executeTwoWaySearch;
  global.executeSearch2Chieu = executeTwoWaySearch;

  // -------------------------------------------------------------------------
  // 5. CSS ĐỒNG BỘ LIGHT & DARK MODE (WCAG AA >= 4.5:1) + MODAL DRAWER
  // -------------------------------------------------------------------------
  function injectDictStyles() {
    if (typeof document === 'undefined' || document.getElementById('tv-dict-pro-styles')) return;
    const st = document.createElement('style');
    st.id = 'tv-dict-pro-styles';
    st.textContent = `
#tv-dict-search-box {
  width: 100%;
  max-width: 100%;
  margin: 14px 0 20px;
  background: #FFFDF7;
  border: 2px solid #C9922E;
  border-radius: 10px;
  padding: 18px 20px;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #1E293B;
  box-shadow: 0 4px 16px rgba(146, 64, 14, 0.1);
  overflow-x: hidden;
}
#tv-dict-search-box * { box-sizing: border-box; }
.tvdict-header { margin-bottom: 12px; }
.tvdict-title {
  font-size: 19px;
  line-height: 1.35;
  font-weight: 800;
  color: #4A2B00;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}
.tvdict-subtitle {
  font-size: 14px;
  line-height: 1.5;
  color: #475569;
  font-weight: 600;
}
.tvdict-input-row {
  display: flex;
  width: 100%;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}
#tvdict-input, .tvdict-input {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  height: 54px !important;
  padding: 0 16px !important;
  font-size: 19px !important;
  font-weight: 700 !important;
  border: 2.5px solid #B45309 !important;
  border-radius: 8px !important;
  background: #FFFFFF !important;
  color: #0F172A !important;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
#tvdict-input:focus, .tvdict-input:focus {
  border-color: #92400E !important;
  box-shadow: 0 0 0 3px rgba(180, 83, 9, 0.22) !important;
}
#tvdict-input::placeholder, .tvdict-input::placeholder {
  font-size: 16px !important;
  font-weight: 500 !important;
  color: #64748B !important;
  opacity: 1 !important;
}
#tvdict-clear, .tvdict-clear-btn {
  height: 54px !important;
  padding: 0 18px !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  background: #F1F5F9;
  color: #1E293B;
  border: 1.5px solid #94A3B8;
  border-radius: 8px !important;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
#tvdict-clear:hover, .tvdict-clear-btn:hover {
  background: #FEE2E2;
  color: #991B1B;
  border-color: #DC2626;
}
.tvdict-modes {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.tvdict-mode {
  font-size: 14px;
  font-weight: 700;
  padding: 8px 14px;
  background: #E2E8F0;
  color: #0F172A;
  border: 1px solid #94A3B8;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.tvdict-mode:hover { background: #CBD5E1; color: #0F172A; }
.tvdict-mode.on {
  background: #92400E;
  color: #FFFFFF;
  border-color: #78350F;
}
.tvdict-quick-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}
.tvdict-quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.tvdict-qlabel {
  font-size: 13.5px;
  font-weight: 800;
  color: #4A2B00;
  margin-right: 4px;
  white-space: nowrap;
}
.tvdict-qtag {
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.35;
  padding: 5px 11px;
  background: #F1F5F9;
  color: #0F172A;
  border: 1px solid #94A3B8;
  border-radius: 16px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s, border-color 0.15s;
}
.tvdict-qtag:hover { background: #E2E8F0; border-color: #475569; }
.tvdict-qtag-star {
  background: #FEF3C7;
  color: #78350F;
  border-color: #D97706;
}
.tvdict-qtag-star:hover { background: #FDE68A; color: #451A03; }
.tvdict-results {
  margin-top: 12px;
  display: none;
  border-top: 1.5px solid #E5B84D;
  padding-top: 14px;
}
.tvdict-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
  align-items: center;
}
.tvdict-ftab {
  font-size: 13.5px;
  font-weight: 700;
  padding: 7px 13px;
  border-radius: 20px;
  border: 1.5px solid #CBD5E1;
  background: #F8FAFC;
  color: #1E293B;
  cursor: pointer;
  transition: all 0.15s;
}
.tvdict-ftab:hover { background: #E2E8F0; border-color: #64748B; }
.tvdict-ftab.on {
  background: #92400E;
  color: #FFFFFF;
  border-color: #78350F;
}
.tvdict-ftab .tvdict-fcnt { font-weight: 800; opacity: 0.92; margin-left: 3px; }
.tvdict-summary-line {
  font-size: 14px;
  font-weight: 700;
  color: #4A2B00;
  margin-bottom: 12px;
  line-height: 1.5;
}
.tvdict-encyclopedia-card {
  background: #FFFBEB;
  border: 2px solid #B45309;
  border-radius: 9px;
  padding: 16px 18px;
  margin-bottom: 14px;
}
.tvdict-enc-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  border-bottom: 1px solid #F59E0B;
  padding-bottom: 10px;
  margin-bottom: 12px;
}
.tvdict-enc-title { font-size: 17.5px; font-weight: 800; color: #4A2B00; line-height: 1.35; }
.tvdict-enc-body { font-size: 15px; line-height: 1.72; color: #1E293B; }
.tvdict-enc-body p { margin: 0 0 7px 0; }
.tvdict-enc-body p:last-child { margin-bottom: 0; }
.tvdict-item-card {
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #B45309;
  border-radius: 8px;
  padding: 16px 18px;
  margin-bottom: 13px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
}
.tvdict-item-card.tvdict-card-core { border-left-color: #047857; }
.tvdict-item-card.tvdict-card-combo { border-left-color: #1D4ED8; }
.tvdict-card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.tvdict-card-title-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.tvdict-card-title { font-size: 16.5px; font-weight: 800; color: #4A2B00; line-height: 1.35; word-break: break-word; }
.tvdict-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  line-height: 1.45;
  white-space: nowrap;
}
.tvdict-badge-src { background: #FEF3C7; color: #78350F; border: 1px solid #D97706; }
.tvdict-badge-core { background: #ECFDF5; color: #065F46; border: 1px solid #10B981; }
.tvdict-badge-combo { background: #EFF6FF; color: #1E40AF; border: 1px solid #60A5FA; }
.tvdict-badge-keyword { background: #F1F5F9; color: #334155; border: 1px solid #94A3B8; }
.tvdict-stars-row { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 10px; }
.tvdict-star-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: #5D3800;
  color: #FFFFFF;
  font-size: 12.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 14px;
  border: none;
  cursor: pointer;
  line-height: 1.35;
  transition: background 0.15s;
}
.tvdict-star-pill:hover { background: #78350F; }
.tvdict-card-body { font-size: 15.5px; line-height: 1.72; color: #1E293B; word-break: break-word; }
.tvdict-para { margin: 0 0 9px 0; }
.tvdict-para:last-child { margin-bottom: 0; }
.tvdict-para-subhead { font-weight: 800; color: #78350F; margin: 12px 0 6px 0; font-size: 14.5px; letter-spacing: 0.2px; }
.tvdict-hl-word { background: #FEF08A; color: #713F12; font-weight: 800; padding: 1px 4px; border-radius: 3px; }
.tvdict-card-foot {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed #CBD5E1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.tvdict-toggle-btn {
  background: none;
  border: none;
  color: #78350F;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  padding: 2px 0;
}
.tvdict-toggle-btn:hover { text-decoration: underline; color: #451A03; }
.tvdict-load-more-wrap { text-align: center; margin: 14px 0 6px; }
.tvdict-load-more-btn, .tvdict-hlbtn {
  font-size: 14.5px;
  font-weight: 700;
  padding: 9px 20px;
  background: #92400E;
  color: #FFFFFF;
  border: 1px solid #78350F;
  border-radius: 6px;
  cursor: pointer;
}
.tvdict-load-more-btn:hover, .tvdict-hlbtn:hover { background: #78350F; }
.tvdict-empty-box {
  padding: 18px;
  background: #FFFBEB;
  border: 1.5px solid #D97706;
  border-radius: 8px;
  color: #4A2B00;
  font-size: 15px;
  line-height: 1.65;
}
.tvdict-letters { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 14px; }
.tvdict-lt {
  font-size: 13.5px;
  font-weight: 700;
  padding: 6px 11px;
  background: #E2E8F0;
  border: 1px solid #94A3B8;
  border-radius: 5px;
  cursor: pointer;
  color: #0F172A;
}
.tvdict-lt:hover { background: #CBD5E1; }
.tvdict-lt.on { background: #92400E; color: #FFFFFF; border-color: #78350F; }
.tvdict-hw {
  display: inline-block;
  font-size: 13.5px;
  font-weight: 700;
  margin: 3px 6px 3px 0;
  padding: 5px 11px;
  background: #F1F5F9;
  border: 1px solid #94A3B8;
  border-radius: 14px;
  cursor: pointer;
  color: #0F172A;
}
.tvdict-hw:hover { background: #E2E8F0; }
.tvdict-cat-block { margin-bottom: 16px; }
.tvdict-cat-title { font-size: 15.5px; font-weight: 800; color: #4A2B00; margin-bottom: 8px; padding-bottom: 4px; border-bottom: 1px dashed #D97706; }
.tvdict-cat-grid { display: flex; flex-wrap: wrap; gap: 6px; }

/* Modal overlay cho nút "Tra Từ Điển 2 Chiều" trên Trang Chủ */
.pa5-dict-modal {
  position: fixed;
  inset: 0;
  z-index: 9990;
  background: rgba(15, 23, 42, 0.72);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 24px 14px;
  overflow-y: auto;
}
.pa5-dict-modal[hidden] { display: none !important; }
.pa5-dict-modal-inner {
  width: 100%;
  max-width: 960px;
  background: #FFFDF7;
  border-radius: 14px;
  border: 2px solid #C9922E;
  padding: 14px 16px 18px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.35);
}
.pa5-dict-modal-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.pa5-dict-modal-close {
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid #94A3B8;
  background: #F1F5F9;
  color: #0F172A;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
}
.pa5-dict-modal-close:hover { background: #FEE2E2; color: #991B1B; border-color: #DC2626; }

/* DARK MODE — WCAG AA >= 4.5:1 */
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) .pa5-dict-modal-inner {
  background: #0F172A !important;
  border-color: #D4AF37 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) .pa5-dict-modal-close {
  background: #1E293B !important;
  color: #F8FAFC !important;
  border-color: #475569 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box {
  background: #1E293B !important;
  border-color: #D4AF37 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-title, .tvdict-qlabel, .tvdict-summary-line, .tvdict-enc-title, .tvdict-card-title, .tvdict-cat-title, .tvdict-para-subhead),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-title, .tvdict-qlabel, .tvdict-summary-line, .tvdict-enc-title, .tvdict-card-title, .tvdict-cat-title, .tvdict-para-subhead) {
  color: #FDE68A !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-subtitle,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-subtitle {
  color: #CBD5E1 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-input, .tvdict-input),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-input, .tvdict-input) {
  background: #0F172A !important;
  color: #F8FAFC !important;
  border-color: #D4AF37 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-input, .tvdict-input)::placeholder,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-input, .tvdict-input)::placeholder {
  color: #94A3B8 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-clear, .tvdict-clear-btn, .tvdict-mode, .tvdict-ftab, .tvdict-qtag, .tvdict-lt, .tvdict-hw),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-clear, .tvdict-clear-btn, .tvdict-mode, .tvdict-ftab, .tvdict-qtag, .tvdict-lt, .tvdict-hw) {
  background: #0F172A !important;
  color: #E2E8F0 !important;
  border-color: #475569 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-qtag-star,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-qtag-star {
  background: #451A03 !important;
  color: #FDE68A !important;
  border-color: #D97706 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode.on, .tvdict-ftab.on, .tvdict-lt.on, .tvdict-load-more-btn, .tvdict-hlbtn),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode.on, .tvdict-ftab.on, .tvdict-lt.on, .tvdict-load-more-btn, .tvdict-hlbtn) {
  background: #D97706 !important;
  color: #0F172A !important;
  border-color: #F59E0B !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-item-card, .tvdict-encyclopedia-card, .tvdict-empty-box),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-item-card, .tvdict-encyclopedia-card, .tvdict-empty-box) {
  background: #0F172A !important;
  border-color: #334155 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-item-card.tvdict-card-core,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-item-card.tvdict-card-core {
  border-left-color: #34D399 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-item-card.tvdict-card-combo,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-item-card.tvdict-card-combo {
  border-left-color: #60A5FA !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-card-body, .tvdict-enc-body, .tvdict-para),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-card-body, .tvdict-enc-body, .tvdict-para) {
  color: #E2E8F0 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-src,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-src {
  background: #451A03 !important;
  color: #FDE68A !important;
  border-color: #B45309 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-core,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-core {
  background: #064E3B !important;
  color: #A7F3D0 !important;
  border-color: #10B981 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-combo,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-combo {
  background: #1E3A8A !important;
  color: #BFDBFE !important;
  border-color: #3B82F6 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-keyword,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-badge-keyword {
  background: #1E293B !important;
  color: #CBD5E1 !important;
  border-color: #475569 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-star-pill,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-star-pill {
  background: #064E3B !important;
  color: #FEF3C7 !important;
  border: 1px solid #10B981 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-hl-word,
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-hl-word {
  background: #854D0E !important;
  color: #FEF9C3 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-toggle-btn,
body:is(.dark, .vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-toggle-btn {
  color: #FDE68A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(b, strong),
body:is(.dark, .vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(b, strong) {
  color: #FDE68A !important;
}

@media (max-width: 768px) {
  #tv-dict-search-box { padding: 14px 12px; }
  .tvdict-title { font-size: 16.5px; }
  .tvdict-subtitle { font-size: 13.5px; }
  #tvdict-input, .tvdict-input { height: 48px !important; font-size: 17px !important; padding: 0 12px !important; }
  #tvdict-input::placeholder, .tvdict-input::placeholder { font-size: 14.5px !important; }
  #tvdict-clear, .tvdict-clear-btn { height: 48px !important; padding: 0 12px !important; font-size: 14px !important; }
  .tvdict-item-card { padding: 13px 13px; }
  .tvdict-card-body { font-size: 15px; line-height: 1.68; }
}
@media (max-width: 480px) {
  #tv-dict-search-box { padding: 12px 10px; }
  .tvdict-input-row { gap: 6px; }
  .tvdict-mode { flex: 1 1 auto; text-align: center; font-size: 13px; padding: 7px 8px; }
  .tvdict-ftab { font-size: 12.5px; padding: 6px 10px; }
  .tvdict-qtag { font-size: 13px; padding: 4px 9px; }
  .tvdict-card-title { font-size: 15.5px; }
}
`;
    document.head.appendChild(st);
  }

  // -------------------------------------------------------------------------
  // 6. UI INITIALIZATION & WIDGET API (mount, openModal, closeModal, search)
  // -------------------------------------------------------------------------
  function buildDictBoxHtml(enableVaultSearch) {
    const subtitleHtml = enableVaultSearch
      ? 'Nguồn Từ Điển Bửu Đình &amp; Tử Vi Hàm Số · Mở rộng tra cứu <b>Bí Kíp Tử Vi</b> &amp; <b>Kiến Thức Mật Truyền</b> (cần mật khẩu khi mở xem)'
      : 'Nguồn 100% Từ Điển Bửu Đình &amp; Tử Vi Hàm Số · Nhạy từ 1 từ đơn (có dấu &amp; không dấu) · Tra Tên Sao ↔ Từ Khóa Ý Nghĩa';
    return `
      <div class="tvdict-header">
        <div class="tvdict-title">
          <i class="fas fa-book-open" aria-hidden="true"></i> TRA CỨU TỪ ĐIỂN TỬ VI 2 CHIỀU
        </div>
        <div class="tvdict-subtitle">
          ${subtitleHtml}
        </div>
      </div>
      <div class="tvdict-input-row">
        <input type="text" id="tvdict-input" class="tvdict-input" autocomplete="off" spellcheck="false"
               aria-label="Nhập tên sao hoặc từ khóa ý nghĩa cần tra cứu"
               placeholder="Gõ 1 từ bất kỳ... VD: Tử Vi, Hồng Loan, Không Kiếp, vua, ao, chùa, tiền, mắt, ghen...">
        <button type="button" id="tvdict-clear" class="tvdict-clear-btn" aria-label="Xóa từ khóa">
          <i class="fas fa-times" aria-hidden="true"></i> Xóa
        </button>
      </div>
      <div class="tvdict-modes">
        <button type="button" class="tvdict-mode on" data-m="s"><i class="fas fa-search" aria-hidden="true"></i> Tra Cứu 2 Chiều</button>
        <button type="button" class="tvdict-mode" data-m="t"><i class="fas fa-star" aria-hidden="true"></i> Chọn Nhanh Theo Sao</button>
        <button type="button" class="tvdict-mode" data-m="b"><i class="fas fa-book" aria-hidden="true"></i> Duyệt Bửu Đình A–P</button>
      </div>
      <div class="tvdict-quick-wrap">
        <div class="tvdict-quick-tags">
          <span class="tvdict-qlabel">⭐ Chiều 1 — Chọn sao:</span>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Tử Vi">Tử Vi</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Thiên Cơ">Thiên Cơ</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Thái Dương">Thái Dương</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Vũ Khúc">Vũ Khúc</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Thiên Phủ">Thiên Phủ</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Thái Âm">Thái Âm</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Tham Lang">Tham Lang</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Hồng Loan">Hồng Loan</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Không Kiếp">Không Kiếp</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Hóa Kỵ">Hóa Kỵ</button>
          <button type="button" class="tvdict-qtag tvdict-qtag-star" data-q="Lộc Tồn">Lộc Tồn</button>
        </div>
        <div class="tvdict-quick-tags">
          <span class="tvdict-qlabel">📖 Chiều 2 — Tra ý nghĩa:</span>
          <button type="button" class="tvdict-qtag" data-q="vua">vua</button>
          <button type="button" class="tvdict-qtag" data-q="ao">ao</button>
          <button type="button" class="tvdict-qtag" data-q="chùa">chùa</button>
          <button type="button" class="tvdict-qtag" data-q="tiền">tiền</button>
          <button type="button" class="tvdict-qtag" data-q="mắt">mắt</button>
          <button type="button" class="tvdict-qtag" data-q="ghen">ghen</button>
          <button type="button" class="tvdict-qtag" data-q="ngoại tình">ngoại tình</button>
          <button type="button" class="tvdict-qtag" data-q="giàu">giàu</button>
          <button type="button" class="tvdict-qtag" data-q="cờ bạc">cờ bạc</button>
          <button type="button" class="tvdict-qtag" data-q="đất">đất</button>
          <button type="button" class="tvdict-qtag" data-q="bệnh">bệnh</button>
        </div>
      </div>
      <div class="tvdict-results" id="tvdict-results" aria-live="polite"></div>
    `;
  }

  let activeBoxControls = null;

  function initDictUI(containerOrOpts) {
    if (typeof document === 'undefined') return null;
    const opts = (containerOrOpts && containerOrOpts.nodeType)
      ? { container: containerOrOpts }
      : (containerOrOpts || {});
    const targetContainer = opts.container || null;
    const enableVaultSearch = Boolean(opts.enableVaultSearch);
    const viewport = document.getElementById('tv-viewport');
    const topSlot = document.getElementById('pa5-dict-top-slot');
    if (!targetContainer && !topSlot && (!viewport || !viewport.parentNode)) return null;

    injectDictStyles();

    let box = document.getElementById('tv-dict-search-box');
    if (!box) {
      box = document.createElement('div');
      box.id = 'tv-dict-search-box';
      box.innerHTML = buildDictBoxHtml(enableVaultSearch);
      if (targetContainer) {
        targetContainer.appendChild(box);
      } else if (topSlot) {
        topSlot.insertBefore(box, topSlot.firstChild);
      } else if (viewport && viewport.parentNode) {
        viewport.parentNode.insertBefore(box, viewport.nextSibling);
      }
    } else if (targetContainer && box.parentNode !== targetContainer) {
      targetContainer.appendChild(box);
    }

    if (box.dataset.initialized === '1') {
      if (opts.lazyLoadData !== false) ensureDataLoaded();
      return box;
    }
    if (!box.querySelector('#tvdict-input')) {
      box.innerHTML = buildDictBoxHtml(enableVaultSearch);
    }

    const inp = box.querySelector('#tvdict-input');
    const res = box.querySelector('#tvdict-results');
    const clearBtn = box.querySelector('#tvdict-clear');
    if (!inp || !res || !clearBtn) return null;
    box.dataset.initialized = '1';

    let mode = 's';
    let activeFilter = 'all';
    let curLetter = null;
    let isComposing = false;
    let debounceTimer = null;
    let lastSearchData = null;
    let lastVaultDispatchedQuery = '';
    let vaultAuthBound = false;
    let visibleLimit = 20;
    const DEBOUNCE_DELAY = 180;
    const PAGE_SIZE = 25;

    function getVaultApi() {
      return enableVaultSearch && global.TU_DIEN_VAULT ? global.TU_DIEN_VAULT : null;
    }

    function bindVaultAuthListener() {
      const vApi = getVaultApi();
      if (!vApi || vaultAuthBound) return;
      vaultAuthBound = true;
      if (typeof vApi.onAuthChange === 'function') {
        vApi.onAuthChange(function () {
          if (mode === 's' && lastSearchData && inp.value.trim()) {
            renderSearchOutputOnly();
          }
        });
      }
    }

    function handleVaultUpdate() {
      if (mode === 's' && lastSearchData && inp.value.trim()) {
        renderSearchOutputOnly();
      }
    }

    function clearVaultSearch() {
      lastVaultDispatchedQuery = '';
      const vApi = getVaultApi();
      if (vApi && typeof vApi.clear === 'function') {
        vApi.clear();
      }
    }

    function syncModeTab(m) {
      mode = m;
      box.querySelectorAll('.tvdict-mode[data-m]').forEach(function (b) {
        b.classList.toggle('on', b.dataset.m === m);
      });
    }

    function scheduleDebouncedSearch() {
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      if (mode !== 's') return;
      debounceTimer = setTimeout(function () {
        debounceTimer = null;
        if (isComposing || mode !== 's') return;
        activeFilter = 'all';
        visibleLimit = 20;
        renderSearch();
      }, DEBOUNCE_DELAY);
    }

    function setMode(m) {
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      isComposing = false;
      syncModeTab(m);
      ensureDataLoaded();
      if (m === 's') { activeFilter = 'all'; visibleLimit = 20; renderSearch(); }
      else if (m === 'b') { clearVaultSearch(); renderBrowse(); }
      else { clearVaultSearch(); renderAllStars(); }
    }

    function triggerImmediateQuery(queryText) {
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      isComposing = false;
      inp.value = queryText;
      syncModeTab('s');
      activeFilter = 'all';
      visibleLimit = 20;
      ensureDataLoaded().then(function () {
        renderSearch();
      });
      renderSearch();
      try { inp.focus(); } catch (e) {}
    }

    inp.addEventListener('focus', function () { ensureDataLoaded(); }, { once: true });
    inp.addEventListener('compositionstart', function () {
      isComposing = true;
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
    });
    inp.addEventListener('compositionupdate', function () {
      isComposing = true;
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
    });
    inp.addEventListener('compositionend', function () {
      isComposing = false;
      if (mode !== 's') syncModeTab('s');
      ensureDataLoaded();
      scheduleDebouncedSearch();
    });
    inp.addEventListener('blur', function () { isComposing = false; });
    inp.addEventListener('input', function (e) {
      if (e && (e.isComposing === false || e.inputType === 'insertFromPaste')) isComposing = false;
      if (isComposing || (e && e.isComposing)) return;
      if (mode !== 's') syncModeTab('s');
      ensureDataLoaded();
      scheduleDebouncedSearch();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        if (isComposing || e.isComposing) return;
        e.preventDefault();
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
        syncModeTab('s');
        activeFilter = 'all';
        visibleLimit = 20;
        ensureDataLoaded().then(renderSearch);
        renderSearch();
      }
    });

    clearBtn.addEventListener('click', function () {
      if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
      isComposing = false;
      inp.value = '';
      syncModeTab('s');
      activeFilter = 'all';
      lastSearchData = null;
      clearVaultSearch();
      res.style.display = 'none';
      res.innerHTML = '';
      inp.focus();
    });

    box.querySelectorAll('.tvdict-qtag[data-q]').forEach(function (tag) {
      tag.addEventListener('click', function () {
        triggerImmediateQuery(tag.dataset.q);
      });
    });

    box.querySelectorAll('.tvdict-mode[data-m]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.dataset.m); });
    });

    function renderParagraphListHtml(paras, highlightTerms, hasDiacritics) {
      return paras.map(function (p) {
        const isSub = p.length <= 75 && p === p.toUpperCase() && /[A-ZÀ-Ỹ]/.test(p);
        const cls = isSub ? 'tvdict-para tvdict-para-subhead' : 'tvdict-para';
        const inner = highlightTerms && highlightTerms.length
          ? highlightTextSafe(p, highlightTerms, hasDiacritics)
          : escapeHtml(p);
        return '<p class="' + cls + '">' + inner + '</p>';
      }).join('');
    }

    function renderCardHtml(item, cardIdx) {
      const badgeMap = {
        core: '<span class="tvdict-badge tvdict-badge-core">⭐ Ý nghĩa cốt lõi sao</span>',
        combo: '<span class="tvdict-badge tvdict-badge-combo">🔗 Kết hợp với sao khác</span>',
        keyword: '<span class="tvdict-badge tvdict-badge-keyword">📖 Từ khóa giải nghĩa</span>'
      };
      const dirBadge = badgeMap[item.primaryBadge] || badgeMap.keyword;
      const srcLabel = item.source === 'Từ điển Bửu Đình' && item.van
        ? item.source + ' · Vần ' + item.van
        : item.source;
      const cardToneCls = item.primaryBadge === 'core'
        ? ' tvdict-card-core'
        : (item.primaryBadge === 'combo' ? ' tvdict-card-combo' : '');

      const starPills = (item.stars || []).slice(0, 14).map(function (st) {
        return '<button type="button" class="tvdict-star-pill" data-star="' + escapeHtml(st) + '">★ ' + escapeHtml(st) + '</button>';
      }).join('');

      const shownHtml = item.shownParagraphsHtml.map(function (htmlStr, pi) {
        const rawP = item.paragraphs[pi] || '';
        const isSub = rawP.length <= 75 && rawP === rawP.toUpperCase() && /[A-ZÀ-Ỹ]/.test(rawP);
        return '<p class="' + (isSub ? 'tvdict-para tvdict-para-subhead' : 'tvdict-para') + '">' + htmlStr + '</p>';
      }).join('');

      const hasFullToggle = item.hiddenCount > 0;
      const toggleHtml = hasFullToggle
        ? '<div class="tvdict-card-foot">' +
            '<button type="button" class="tvdict-toggle-btn" data-card-idx="' + cardIdx + '" data-expanded="0">' +
              'Xem đầy đủ toàn văn (' + item.paragraphs.length + ' đoạn) ▾' +
            '</button>' +
          '</div>'
        : '';

      return (
        '<article class="tvdict-item-card' + cardToneCls + '">' +
          '<div class="tvdict-card-head">' +
            '<div class="tvdict-card-title-wrap">' +
              '<div class="tvdict-card-title">' + highlightTextSafe(item.title, item.highlightTerms, item.hasDiacritics) + '</div>' +
              '<span class="tvdict-badge tvdict-badge-src">' + escapeHtml(srcLabel) + '</span>' +
              dirBadge +
            '</div>' +
          '</div>' +
          (starPills ? '<div class="tvdict-stars-row">' + starPills + '</div>' : '') +
          '<div class="tvdict-card-body" id="tvdict-body-' + cardIdx + '">' + shownHtml + '</div>' +
          toggleHtml +
        '</article>'
      );
    }

    function renderStarBanner(searchData) {
      if (!searchData.isStar || !searchData.starData) return '';
      const s = searchData.starData;
      const elemStr = s.element ? ' (' + escapeHtml(s.element) + ')' : '';
      const catStr = s.category ? ' · ' + escapeHtml(s.category) : '';
      const comboPills = Array.isArray(s.combinations) && s.combinations.length > 0
        ? '<p><b>Bộ sao thường kết hợp:</b> ' + s.combinations.map(function (c) {
            return '<button type="button" class="tvdict-star-pill" data-star="' + escapeHtml(c) + '">★ ' + escapeHtml(c) + '</button>';
          }).join(' ') + '</p>'
        : '';

      return (
        '<div class="tvdict-encyclopedia-card">' +
          '<div class="tvdict-enc-head">' +
            '<div class="tvdict-enc-title">⭐ TÓM TẮT SAO: ' + escapeHtml(s.name || searchData.starName) + elemStr + catStr + '</div>' +
            '<span class="tvdict-badge tvdict-badge-src">Tử Vi Hàm Số</span>' +
          '</div>' +
          '<div class="tvdict-enc-body">' +
            (s.essence ? '<p>• <b>Bản thể cốt lõi:</b> ' + escapeHtml(s.essence) + '</p>' : '') +
            (s.nature ? '<p>• <b>Đặc tính &amp; ý nghĩa:</b> ' + escapeHtml(s.nature) + '</p>' : '') +
            (s.anatomy ? '<p>• <b>Cơ thể &amp; tật ách:</b> ' + escapeHtml(s.anatomy) + '</p>' : '') +
            (s.personality ? '<p>• <b>Tính cách &amp; phong thái:</b> ' + escapeHtml(s.personality) + '</p>' : '') +
            (s.career ? '<p>• <b>Sự nghiệp &amp; ngành nghề:</b> ' + escapeHtml(s.career) + '</p>' : '') +
            (s.items ? '<p>• <b>Vật dụng &amp; phương tiện:</b> ' + escapeHtml(s.items) + '</p>' : '') +
            (s.food ? '<p>• <b>Thức ăn &amp; đồ uống:</b> ' + escapeHtml(s.food) + '</p>' : '') +
            (s.funeral ? '<p>• <b>Tang lễ &amp; nghi thức:</b> ' + escapeHtml(s.funeral) + '</p>' : '') +
            comboPills +
          '</div>' +
        '</div>'
      );
    }

    let currentFilteredList = [];

    function renderFilteredView() {
      if (!lastSearchData) return;
      const sd = lastSearchData;
      const vApi = getVaultApi();
      const vState = vApi ? vApi.getState() : null;
      const showVaultTabs = Boolean(vApi && sd.query && sd.query.length >= 2);
      const isVaultTab = showVaultTabs && (activeFilter === 'vault_bk' || activeFilter === 'vault_kt');

      const filtered = (activeFilter === 'all' || isVaultTab)
        ? sd.results
        : sd.results.filter(function (it) { return it.groups.indexOf(activeFilter) !== -1; });
      currentFilteredList = filtered;

      const allCount = sd.counts.all + (showVaultTabs && vState ? vState.totalMatches : 0);
      const bkCntText = !vState ? '0' : (vState.bk.status === 'loading' ? '…' : (vState.bk.status === 'error' ? '!' : String(vState.bkTotal)));
      const ktCntText = !vState ? '0' : (vState.kt.status === 'loading' ? '…' : (vState.kt.status === 'error' ? '!' : String(vState.ktTotal)));

      let html = '';
      html += '<div class="tvdict-filter-bar" role="tablist" aria-label="Lọc nhóm kết quả">' +
        '<button type="button" class="tvdict-ftab' + (activeFilter === 'all' ? ' on' : '') + '" data-f="all">Tất cả <span class="tvdict-fcnt">(' + allCount + ')</span></button>' +
        '<button type="button" class="tvdict-ftab' + (activeFilter === 'core' ? ' on' : '') + '" data-f="core">⭐ Ý nghĩa cốt lõi sao <span class="tvdict-fcnt">(' + sd.counts.core + ')</span></button>' +
        '<button type="button" class="tvdict-ftab' + (activeFilter === 'combo' ? ' on' : '') + '" data-f="combo">🔗 Kết hợp với sao khác <span class="tvdict-fcnt">(' + sd.counts.combo + ')</span></button>' +
        '<button type="button" class="tvdict-ftab' + (activeFilter === 'keyword' ? ' on' : '') + '" data-f="keyword">📖 Từ khóa giải nghĩa <span class="tvdict-fcnt">(' + sd.counts.keyword + ')</span></button>' +
        (showVaultTabs
          ? '<button type="button" class="tvdict-ftab tvdict-ftab-vault' + (activeFilter === 'vault_bk' ? ' on' : '') + '" data-f="vault_bk" data-vault="bk">🎬 Bí Kíp Tử Vi <span class="tvdict-fcnt">(' + bkCntText + ')</span></button>' +
            '<button type="button" class="tvdict-ftab tvdict-ftab-vault' + (activeFilter === 'vault_kt' ? ' on' : '') + '" data-f="vault_kt" data-vault="kt">🔐 Mật Truyền <span class="tvdict-fcnt">(' + ktCntText + ')</span></button>'
          : '') +
      '</div>';

      // Dedicated tab views for Bí Kíp Tử Vi & Kiến Thức Mật Truyền
      if (isVaultTab) {
        const targetVault = activeFilter === 'vault_bk' ? 'bk' : 'kt';
        html += vApi.renderVaultTabHtml(targetVault, sd.query);
        res.innerHTML = html;
        return;
      }

      // Prominent preview callout for BK & KT matches inside "Tất cả" tab
      if (showVaultTabs && activeFilter === 'all') {
        html += vApi.renderPreviewCalloutHtml(sd.query);
      }

      if (sd.isStar && (activeFilter === 'all' || activeFilter === 'core')) {
        html += renderStarBanner(sd);
      }

      if (!sd.isStar && sd.matchedStars.length > 0 && activeFilter === 'all') {
        const relPills = sd.matchedStars.slice(0, 12).map(function (ms) {
          return '<button type="button" class="tvdict-star-pill" data-star="' + escapeHtml(ms.starName) + '">★ ' + escapeHtml(ms.starName) + '</button>';
        }).join('');
        html += '<div class="tvdict-summary-line">🔗 Các sao liên quan trực tiếp đến "' + escapeHtml(sd.query) + '" (bấm để tra Chiều 1):</div>' +
          '<div class="tvdict-stars-row" style="margin-bottom:14px;">' + relPills + '</div>';
      }

      if (filtered.length === 0) {
        if (activeFilter === 'all' && showVaultTabs && vState && (vState.hasAnyResults || vState.isLoading)) {
          html += '<div class="tvdict-empty-box">Từ điển công khai chưa có mục khớp trực tiếp với <b>"' + escapeHtml(sd.query) + '"</b>. Bạn có thể xem các tài liệu nâng cao tìm thấy ở khung phía trên hoặc chọn tab <b>Bí Kíp Tử Vi</b> / <b>Mật Truyền</b>.</div>';
        } else {
          html += '<div class="tvdict-empty-box">Không có đoạn nào trong nhóm lọc này cho từ khóa <b>"' + escapeHtml(sd.query) + '"</b>. Hãy chọn tab <b>Tất cả</b> để xem toàn bộ kết quả.</div>';
        }
        res.innerHTML = html;
        return;
      }

      const dirLabel = sd.isStar
        ? 'Chiều 1 (Tra sao ' + escapeHtml(sd.starNames.join(' + ')) + ')'
        : 'Chiều 2 (Tra từ khóa ý nghĩa)';
      html += '<div class="tvdict-summary-line">📚 ' + dirLabel + ' · Hiển thị ' + Math.min(visibleLimit, filtered.length) + ' / ' + filtered.length + ' đoạn tài liệu khớp chuẩn:</div>';

      const slice = filtered.slice(0, visibleLimit);
      for (let i = 0; i < slice.length; i++) {
        html += renderCardHtml(slice[i], i);
      }

      if (filtered.length > visibleLimit) {
        const remain = filtered.length - visibleLimit;
        html += '<div class="tvdict-load-more-wrap">' +
          '<button type="button" class="tvdict-load-more-btn" id="tvdict-load-more">Xem thêm kết quả (còn ' + remain + ' mục) ▾</button>' +
        '</div>';
      }

      res.innerHTML = html;
    }

    function renderSearchOutputOnly() {
      if (!lastSearchData) return;
      const sd = lastSearchData;
      const q = sd.query;
      const vApi = getVaultApi();
      const vState = (vApi && q.length >= 2) ? vApi.getState() : null;
      const hasVaultActivity = Boolean(
        vState && (vState.isLoading || vState.hasAnyResults || vState.bk.status === 'error' || vState.kt.status === 'error')
      );

      if (!sd.isStar && sd.results.length === 0 && !hasVaultActivity) {
        res.innerHTML =
          '<div class="tvdict-empty-box">' +
            '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> Không tìm thấy mục từ nào khớp với <b>"' + escapeHtml(q) + '"</b>.' +
            '<div style="margin-top:6px; font-size:14px;">Gợi ý: Thử gõ 1 từ đơn như <i>vua, ao, chùa, tiền, mắt, ghen, đất, giàu</i> hoặc tên sao <i>Tử Vi, Hồng Loan, Không Kiếp, Hóa Kỵ, Lộc Tồn</i>.</div>' +
          '</div>';
        return;
      }

      renderFilteredView();
    }

    function renderSearch() {
      const q = inp.value.trim();
      if (!q) {
        res.style.display = 'none';
        res.innerHTML = '';
        lastSearchData = null;
        clearVaultSearch();
        return;
      }
      res.style.display = 'block';

      const vApi = getVaultApi();
      if (vApi) {
        bindVaultAuthListener();
        if (q.length >= 2) {
          if (q !== lastVaultDispatchedQuery) {
            lastVaultDispatchedQuery = q;
            vApi.search(q, handleVaultUpdate);
          }
        } else if (lastVaultDispatchedQuery) {
          clearVaultSearch();
        }
      }

      if (!ensureIndexed()) {
        res.innerHTML = '<div class="tvdict-empty-box">⏳ Đang nạp dữ liệu Từ điển Tử Vi (Bửu Đình &amp; Hàm Số)...</div>';
        return;
      }

      const sd = executeTwoWaySearch(q);
      lastSearchData = sd;
      renderSearchOutputOnly();
    }

    function renderBrowse() {
      res.style.display = 'block';
      if (!ensureIndexed()) {
        res.innerHTML = '<div class="tvdict-empty-box">⏳ Đang nạp dữ liệu Từ điển Tử Vi...</div>';
        return;
      }
      const bd = DATA_RECORDS.filter(function (r) { return r.source === 'Từ điển Bửu Đình'; });
      const groups = [];
      const gMap = Object.create(null);
      bd.forEach(function (r) {
        const g = r.van || 'A';
        if (!gMap[g]) { gMap[g] = { g: g, items: [] }; groups.push(gMap[g]); }
        gMap[g].items.push(r);
      });
      if (!curLetter || !gMap[curLetter]) curLetter = groups[0] ? groups[0].g : 'A';
      const G = gMap[curLetter] || { g: 'A', items: [] };
      res.innerHTML =
        '<div class="tvdict-letters">' + groups.map(function (x) {
          return '<button type="button" class="tvdict-lt' + (x.g === G.g ? ' on' : '') + '" data-g="' + escapeHtml(x.g) + '">' + escapeHtml(x.g) + ' (' + x.items.length + ')</button>';
        }).join('') + '</div>' +
        '<div style="margin-bottom:12px;"><button type="button" class="tvdict-hlbtn" id="tvdict-fullvan" data-g="' + escapeHtml(G.g) + '">📄 Hiện toàn văn Vần ' + escapeHtml(G.g) + ' (' + G.items.length + ' mục)</button></div>' +
        '<div>' + G.items.map(function (r) {
          return '<button type="button" class="tvdict-hw" data-star="' + escapeHtml(r.headword) + '">' + escapeHtml(r.headword) + '</button>';
        }).join('') + '</div>' +
        '<div id="tvdict-view" style="margin-top:14px;"></div>';
    }

    function renderAllStars() {
      res.style.display = 'block';
      if (!ensureIndexed()) {
        res.innerHTML = '<div class="tvdict-empty-box">⏳ Đang nạp danh mục sao...</div>';
        return;
      }
      const catalog = global.TU_DIEN_STARS_CATALOG || [];
      res.innerHTML = catalog.map(function (grp) {
        return (
          '<div class="tvdict-cat-block">' +
            '<div class="tvdict-cat-title">⭐ ' + escapeHtml(grp.label) + ' (' + grp.stars.length + ' sao — bấm để tra cốt lõi &amp; kết hợp sao)</div>' +
            '<div class="tvdict-cat-grid">' +
              grp.stars.map(function (st) {
                return '<button type="button" class="tvdict-star-pill" data-star="' + escapeHtml(st) + '">★ ' + escapeHtml(st) + '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    res.addEventListener('click', function (e) {
      const btn = e.target.closest('button');
      if (!btn) return;

      // Cross-vault interactions (Bí Kíp Tử Vi & Kiến Thức Mật Truyền)
      if (btn.dataset.tvvaultOpen === '1') {
        const vApi = getVaultApi();
        if (vApi && typeof vApi.openItem === 'function') {
          vApi.openItem({
            vault: btn.dataset.vault,
            secIdx: parseInt(btn.dataset.sec, 10),
            artIdx: parseInt(btn.dataset.art, 10),
            title: btn.dataset.title || '',
            query: inp.value.trim()
          }, btn);
        }
        return;
      }

      if (btn.dataset.tvvaultTab) {
        activeFilter = btn.dataset.tvvaultTab === 'bk' ? 'vault_bk' : 'vault_kt';
        visibleLimit = 20;
        renderFilteredView();
        return;
      }

      if (btn.dataset.tvvaultRetry) {
        const vApi = getVaultApi();
        if (vApi && typeof vApi.retry === 'function') {
          vApi.retry(btn.dataset.tvvaultRetry, handleVaultUpdate);
        }
        return;
      }

      if (btn.dataset.tvvaultLogout === '1') {
        const vApi = getVaultApi();
        if (vApi && typeof vApi.logout === 'function') {
          vApi.logout();
        }
        return;
      }

      if (btn.classList.contains('tvdict-ftab') && btn.dataset.f) {
        activeFilter = btn.dataset.f;
        visibleLimit = 20;
        renderFilteredView();
        return;
      }

      if (btn.id === 'tvdict-load-more') {
        visibleLimit += PAGE_SIZE;
        renderFilteredView();
        return;
      }

      if (btn.classList.contains('tvdict-toggle-btn') && btn.dataset.cardIdx !== undefined) {
        const idx = parseInt(btn.dataset.cardIdx, 10);
        const item = currentFilteredList[idx];
        const bodyEl = document.getElementById('tvdict-body-' + idx);
        if (item && bodyEl) {
          const expanded = btn.dataset.expanded === '1';
          if (expanded) {
            bodyEl.innerHTML = item.shownParagraphsHtml.map(function (htmlStr, pi) {
              const rawP = item.paragraphs[pi] || '';
              const isSub = rawP.length <= 75 && rawP === rawP.toUpperCase() && /[A-ZÀ-Ỹ]/.test(rawP);
              return '<p class="' + (isSub ? 'tvdict-para tvdict-para-subhead' : 'tvdict-para') + '">' + htmlStr + '</p>';
            }).join('');
            btn.dataset.expanded = '0';
            btn.textContent = 'Xem đầy đủ toàn văn (' + item.paragraphs.length + ' đoạn) ▾';
          } else {
            bodyEl.innerHTML = renderParagraphListHtml(item.paragraphs, item.highlightTerms, item.hasDiacritics);
            btn.dataset.expanded = '1';
            btn.textContent = 'Thu gọn ▴';
          }
        }
        return;
      }

      if (btn.classList.contains('tvdict-star-pill') || btn.classList.contains('tvdict-hw')) {
        const qStar = btn.dataset.star || btn.textContent.replace(/^[★⭐]\s*/, '').trim();
        if (qStar) {
          triggerImmediateQuery(qStar);
          box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      if (btn.classList.contains('tvdict-lt') && btn.dataset.g) {
        curLetter = btn.dataset.g;
        renderBrowse();
        return;
      }

      if (btn.id === 'tvdict-fullvan' && btn.dataset.g) {
        const g = btn.dataset.g;
        const v = document.getElementById('tvdict-view');
        const items = DATA_RECORDS.filter(function (r) { return r.source === 'Từ điển Bửu Đình' && (r.van || 'A') === g; });
        if (v) {
          v.innerHTML = items.map(function (r) {
            const pills = (r.stars || []).slice(0, 10).map(function (st) {
              return '<button type="button" class="tvdict-star-pill" data-star="' + escapeHtml(st) + '">★ ' + escapeHtml(st) + '</button>';
            }).join('');
            return (
              '<article class="tvdict-item-card">' +
                '<div class="tvdict-card-head"><div class="tvdict-card-title">📘 ' + escapeHtml(r.headword) + '</div></div>' +
                (pills ? '<div class="tvdict-stars-row">' + pills + '</div>' : '') +
                '<div class="tvdict-card-body">' + renderParagraphListHtml(r.paragraphs, null, false) + '</div>' +
              '</article>'
            );
          }).join('');
          v.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }
    });

    global.addEventListener('tvdict:data-ready', function () {
      ensureIndexed();
      if (mode === 's' && inp.value.trim()) renderSearch();
      else if (mode === 'b') renderBrowse();
      else if (mode === 't') renderAllStars();
    });

    if (enableVaultSearch) {
      bindVaultAuthListener();
      global.addEventListener('tvdict:vault-ready', function () {
        bindVaultAuthListener();
        if (mode === 's' && inp.value.trim().length >= 2) {
          renderSearch();
        }
      });
    }

    activeBoxControls = { box, inp, triggerImmediateQuery };
    if (opts.lazyLoadData !== false) {
      ensureDataLoaded();
    } else {
      ensureIndexed();
    }
    return box;
  }

  function mount(containerEl, opts) {
    const o = Object.assign({ lazyLoadData: true }, opts || {}, { container: containerEl });
    const box = initDictUI(o);
    if (o.lazyLoadData !== false) ensureDataLoaded();
    return box;
  }

  function ensureModalElement() {
    let modal = document.getElementById('pa5-dict-modal');
    if (modal) return modal;
    injectDictStyles();
    modal = document.createElement('div');
    modal.id = 'pa5-dict-modal';
    modal.className = 'pa5-dict-modal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Từ Điển Tử Vi 2 Chiều');
    modal.innerHTML = `
      <div class="pa5-dict-modal-inner">
        <div class="pa5-dict-modal-bar">
          <strong>📖 Từ Điển Tử Vi 2 Chiều (Bửu Đình &amp; Hàm Số)</strong>
          <button type="button" class="pa5-dict-modal-close" id="pa5-dict-modal-close">✕ Đóng</button>
        </div>
        <div id="pa5-dict-modal-slot"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.id === 'pa5-dict-modal-close') {
        closeModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
    return modal;
  }

  function openModal(initialQuery) {
    if (typeof document === 'undefined') return;
    const modal = ensureModalElement();
    const slot = modal.querySelector('#pa5-dict-modal-slot') || modal.querySelector('.pa5-dict-modal-inner');
    modal.hidden = false;
    mount(slot, { lazyLoadData: true });
    if (initialQuery) search(initialQuery);
    setTimeout(function () {
      const inp = document.getElementById('tvdict-input');
      if (inp) try { inp.focus(); } catch (e) {}
    }, 40);
  }

  function closeModal() {
    if (typeof document === 'undefined') return;
    const modal = document.getElementById('pa5-dict-modal');
    if (modal) modal.hidden = true;
  }

  function search(q) {
    ensureDataLoaded();
    if (activeBoxControls && typeof activeBoxControls.triggerImmediateQuery === 'function') {
      activeBoxControls.triggerImmediateQuery(String(q || ''));
    }
    return executeTwoWaySearch(String(q || ''));
  }

  global.initDictUI = initDictUI;
  global.VQV_DICT_WIDGET = {
    mount: mount,
    openModal: openModal,
    closeModal: closeModal,
    search: search,
    ensureDataLoaded: ensureDataLoaded
  };

  // Chỉ auto-init trên trang Từ Điển (/tu-dien-tu-vi*) hoặc khi có sẵn #pa5-dict-top-slot
  // (Tránh tự chèn #tv-dict-search-box bên dưới #tv-viewport trên Trang Chủ)
  function autoBootIfDictPage() {
    if (typeof document === 'undefined') return;
    const hasTopSlot = !!document.getElementById('pa5-dict-top-slot');
    const p = (global.location && global.location.pathname ? global.location.pathname.toLowerCase() : '');
    const isDictPage = p.indexOf('tu-dien-tu-vi') !== -1 || (document.body && document.body.getAttribute('data-dict-top-layout') === '1');
    if (hasTopSlot || isDictPage) {
      initDictUI({ lazyLoadData: false, enableVaultSearch: isDictPage });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', autoBootIfDictPage);
    } else {
      autoBootIfDictPage();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
