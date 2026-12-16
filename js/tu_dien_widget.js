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

  // Lazy loader riêng cho dữ liệu Từ Điển Bắc Phái (Khâm Thiên & Phi Tinh Lương Phái)
  let bacPhaiLoadingPromise = null;
  function hasBacPhaiDataReady() {
    const d = global.TV_BAC_PHAI_DATA;
    return Boolean(d && (Array.isArray(d.entries) || Array.isArray(d.palaces12)));
  }

  function ensureBacPhaiDataLoaded(cb) {
    if (hasBacPhaiDataReady()) {
      if (typeof cb === 'function') cb(true);
      return Promise.resolve(true);
    }
    if (typeof document === 'undefined') {
      if (typeof cb === 'function') cb(false);
      return Promise.resolve(false);
    }
    if (!bacPhaiLoadingPromise) {
      bacPhaiLoadingPromise = new Promise(function (resolve) {
        const prefix = detectBasePrefix();
        const primarySrc = prefix + 'js/tu_dien_bac_phai_data.js?v=20261215_bp1';
        const fallbackSrc = (prefix === '/' ? 'js/tu_dien_bac_phai_data.js?v=20261215_bp1' : '../js/tu_dien_bac_phai_data.js?v=20261215_bp1');
        let settled = false;
        const done = function (ok) {
          if (settled) return;
          settled = true;
          if (ok) {
            try { global.dispatchEvent(new Event('tvdict:bacphai-ready')); } catch (e) {}
          }
          resolve(ok);
        };

        const existing = document.querySelector('script[src*="tu_dien_bac_phai_data.js"]');
        if (existing) {
          const checkTimer = setInterval(function () {
            if (hasBacPhaiDataReady()) {
              clearInterval(checkTimer);
              done(true);
            }
          }, 60);
          setTimeout(function () { clearInterval(checkTimer); done(hasBacPhaiDataReady()); }, 10000);
          return;
        }

        const loadScript = function (src, allowFallback) {
          const sc = document.createElement('script');
          sc.src = src;
          sc.async = true;
          sc.onload = function () { done(hasBacPhaiDataReady()); };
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
    return bacPhaiLoadingPromise.then(function (ok) {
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
  // 4B. BẮC PHÁI INDEX & SMART SEARCH (KHÂM THIÊN TỨ HÓA & PHI TINH LƯƠNG PHÁI)
  // -------------------------------------------------------------------------
  const BP_PALACES = [
    { id: 'menh', name: 'Cung Mệnh', shortName: 'Mệnh', aliases: ['cung menh', 'ban menh', 'menh'] },
    { id: 'phu_mau', name: 'Cung Phụ Mẫu', shortName: 'Phụ Mẫu', aliases: ['cung phu mau', 'phu mau', 'cha me', 'bo me'] },
    { id: 'phuc_duc', name: 'Cung Phúc Đức', shortName: 'Phúc Đức', aliases: ['cung phuc duc', 'phuc duc'] },
    { id: 'dien_trach', name: 'Cung Điền Trạch', shortName: 'Điền Trạch', aliases: ['cung dien trach', 'dien trach', 'nha dat'] },
    { id: 'quan_loc', name: 'Cung Quan Lộc', shortName: 'Quan Lộc', aliases: ['cung quan loc', 'quan loc', 'su nghiep', 'cong danh'] },
    { id: 'no_boc', name: 'Cung Nô Bộc', shortName: 'Nô Bộc', aliases: ['cung no boc', 'no boc', 'giao huu', 'ban be'] },
    { id: 'thien_di', name: 'Cung Thiên Di', shortName: 'Thiên Di', aliases: ['cung thien di', 'thien di'] },
    { id: 'tat_ach', name: 'Cung Tật Ách', shortName: 'Tật Ách', aliases: ['cung tat ach', 'tat ach', 'benh tat'] },
    { id: 'tai_bach', name: 'Cung Tài Bạch', shortName: 'Tài Bạch', aliases: ['cung tai bach', 'tai bach', 'tien bac'] },
    { id: 'tu_tuc', name: 'Cung Tử Tức', shortName: 'Tử Tức', aliases: ['cung tu tuc', 'tu tuc', 'con cai'] },
    { id: 'phu_the', name: 'Cung Phu Thê', shortName: 'Phu Thê', aliases: ['cung phu the', 'phu the', 'vo chong', 'hon nhan'] },
    { id: 'huynh_de', name: 'Cung Huynh Đệ', shortName: 'Huynh Đệ', aliases: ['cung huynh de', 'huynh de', 'anh em'] }
  ];

  const BP_PALACE_BY_ID = Object.create(null);
  const BP_PALACE_ALIAS_TO_ID = Object.create(null);
  BP_PALACES.forEach(function (p) {
    BP_PALACE_BY_ID[p.id] = p;
    BP_PALACE_ALIAS_TO_ID[p.id] = p.id;
    BP_PALACE_ALIAS_TO_ID[foldVN(p.name)] = p.id;
    BP_PALACE_ALIAS_TO_ID[foldVN(p.shortName)] = p.id;
    p.aliases.forEach(function (al) {
      BP_PALACE_ALIAS_TO_ID[al] = p.id;
    });
  });

  const BP_SCHOOL_LABELS = {
    kham_thien: 'Khâm Thiên Tứ Hóa',
    luong_phai: 'Phi Tinh Lương Phái',
    sach_672: 'Sách 672 (Tướng Lương Nhược Du)',
    palace_12: 'Phi Hóa 12 Cung'
  };

  const BP_HOA_META = {
    loc: { id: 'loc', label: 'Phi Lộc', badge: '🟢 Hóa Lộc', cls: 'loc' },
    quyen: { id: 'quyen', label: 'Phi Quyền', badge: '🟠 Hóa Quyền', cls: 'quyen' },
    khoa: { id: 'khoa', label: 'Phi Khoa', badge: '🔵 Hóa Khoa', cls: 'khoa' },
    ky: { id: 'ky', label: 'Phi Kỵ', badge: '🔴 Hóa Kỵ', cls: 'ky' },
    tu_hoa: { id: 'tu_hoa', label: 'Tự Hóa', badge: '🟣 Tự Hóa', cls: 'tu_hoa' },
    tong_hop: { id: 'tong_hop', label: 'Tứ Hóa Tổng Hợp', badge: '🧭 Tứ Hóa', cls: 'tong_hop' }
  };

  const BP_STOP_WORDS = new Set([
    'cung', 'vao', 'nhap', 'den', 'sang', 'toi', 'cua', 'la', 'gi', 'the', 'nao',
    'khi', 'trong', 'o', 'tai', 'va', 'voi', 'cho', 've', 'tu', 'hoa', 'phi'
  ]);

  function canonicalizeBpPalace(raw) {
    if (!raw) return '';
    const rawStr = String(raw).trim();
    if (hasOwn(BP_PALACE_BY_ID, rawStr)) return rawStr;
    const f = foldVN(rawStr);
    if (hasOwn(BP_PALACE_ALIAS_TO_ID, f)) return BP_PALACE_ALIAS_TO_ID[f];
    return '';
  }

  function canonicalizeBpHoa(raw) {
    if (!raw) return '';
    const f = foldVN(String(raw).trim());
    if (!f) return '';
    if (f === 'tu hoa' || f === 'tu_hoa' || f.indexOf('tu hoa') !== -1) {
      if (f.indexOf('loc') !== -1) return 'loc';
      if (f.indexOf('quyen') !== -1) return 'quyen';
      if (f.indexOf('khoa') !== -1) return 'khoa';
      if (f.indexOf('ky') !== -1) return 'ky';
      return 'tu_hoa';
    }
    if (f === 'tong hop' || f === 'tong_hop' || f === 'tu hoa tong hop' || f === 'tat ca') return 'tong_hop';
    if (f.indexOf('loc') !== -1) return 'loc';
    if (f.indexOf('quyen') !== -1) return 'quyen';
    if (f.indexOf('khoa') !== -1) return 'khoa';
    if (f.indexOf('ky') !== -1) return 'ky';
    return '';
  }

  function parseBacPhaiIntent(qFold) {
    const intent = {
      from: '',
      to: '',
      anyPalace: '',
      hoa: '',
      isTuHoa: false,
      palaceMentions: []
    };
    if (!qFold) return intent;

    if (/\btu hoa\b/.test(qFold) || /\bly tam\b/.test(qFold) || /\bhuong tam\b/.test(qFold)) {
      intent.isTuHoa = true;
      intent.hoa = 'tu_hoa';
    }
    if (/\b(?:phi |hoa |tu hoa )?loc\b/.test(qFold)) {
      intent.hoa = 'loc';
    } else if (/\b(?:phi |hoa |tu hoa )?quyen\b/.test(qFold)) {
      intent.hoa = 'quyen';
    } else if (/\b(?:phi |hoa |tu hoa )?khoa\b/.test(qFold)) {
      intent.hoa = 'khoa';
    } else if (/\b(?:phi |hoa |tu hoa )?ky\b/.test(qFold)) {
      intent.hoa = 'ky';
    }

    // Tìm tất cả các cung xuất hiện theo thứ tự trái -> phải
    const hits = [];
    const aliasList = Object.keys(BP_PALACE_ALIAS_TO_ID)
      .filter(function (k) { return k.indexOf('_') === -1 && k.length >= 4; })
      .sort(function (a, b) { return b.length - a.length; });

    for (let i = 0; i < aliasList.length; i++) {
      const al = aliasList[i];
      let pos = 0;
      while ((pos = qFold.indexOf(al, pos)) !== -1) {
        const prevCh = pos > 0 ? qFold[pos - 1] : ' ';
        const nextCh = pos + al.length < qFold.length ? qFold[pos + al.length] : ' ';
        if (!/[a-z0-9]/.test(prevCh) && !/[a-z0-9]/.test(nextCh)) {
          const end = pos + al.length;
          const overlaps = hits.some(function (h) { return !(end <= h.pos || pos >= h.end); });
          if (!overlaps) {
            hits.push({ id: BP_PALACE_ALIAS_TO_ID[al], pos: pos, end: end });
          }
        }
        pos += al.length;
      }
    }
    hits.sort(function (a, b) { return a.pos - b.pos; });
    intent.palaceMentions = hits.map(function (h) { return h.id; });

    if (hits.length >= 2) {
      intent.from = hits[0].id;
      intent.to = hits[1].id;
    } else if (hits.length === 1) {
      const h = hits[0];
      const before = qFold.slice(0, h.pos).trim();
      const after = qFold.slice(h.end).trim();
      if (/\b(?:vao|nhap|den|sang|toi|xung|chieu|tai|o)\s*$/.test(before)) {
        intent.to = h.id;
      } else if (/^(?:phi|tu hoa|hoa|chuyen|vao|nhap)\b/.test(after)) {
        intent.from = h.id;
      } else {
        intent.anyPalace = h.id;
      }
    }

    return intent;
  }

  let BP_INDEXED = false;
  let BP_ENTRIES = [];
  let BP_PALACES_DATA = [];
  let BP_PALACE_VIRTUAL_RECORDS = [];
  let BP_SCHOOL_MAP = Object.assign({}, BP_SCHOOL_LABELS);

  function splitContentParas(raw) {
    if (Array.isArray(raw)) return raw.map(function (x) { return String(x).trim(); }).filter(Boolean);
    if (!raw) return [];
    const byDouble = String(raw).split(/\n\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (byDouble.length > 1) return byDouble;
    return String(raw).split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function normalizePhiTargets(rawTargets) {
    const out = [];
    if (Array.isArray(rawTargets)) {
      rawTargets.forEach(function (t) {
        if (!t) return;
        const tid = canonicalizeBpPalace(t.targetId || t.id || t.targetName || t.name);
        if (!tid) return;
        const pMeta = BP_PALACE_BY_ID[tid];
        out.push({
          targetId: tid,
          targetName: t.targetName || (pMeta ? pMeta.name : tid),
          loc: t.loc || '',
          quyen: t.quyen || '',
          khoa: t.khoa || '',
          ky: t.ky || '',
          tuHoa: t.tuHoa || ''
        });
      });
    } else if (rawTargets && typeof rawTargets === 'object') {
      BP_PALACES.forEach(function (pMeta) {
        const t = rawTargets[pMeta.id] || rawTargets[pMeta.shortName] || rawTargets[pMeta.name];
        if (t && typeof t === 'object') {
          out.push({
            targetId: pMeta.id,
            targetName: t.targetName || pMeta.name,
            loc: t.loc || '',
            quyen: t.quyen || '',
            khoa: t.khoa || '',
            ky: t.ky || '',
            tuHoa: t.tuHoa || ''
          });
        }
      });
    }
    return out;
  }

  function ensureBacPhaiIndexed() {
    if (BP_INDEXED && (BP_ENTRIES.length > 0 || BP_PALACES_DATA.length > 0)) return true;
    const raw = global.TV_BAC_PHAI_DATA;
    if (!raw || typeof raw !== 'object') return false;

    if (raw.schools && typeof raw.schools === 'object') {
      BP_SCHOOL_MAP = Object.assign({}, BP_SCHOOL_LABELS, raw.schools);
    }

    const rawEntries = Array.isArray(raw.entries) ? raw.entries : [];
    BP_ENTRIES = rawEntries.map(function (e, idx) {
      const title = String(e.title || '');
      const tags = Array.isArray(e.tags) ? e.tags.map(String) : [];
      const paras = splitContentParas(e.content || e.text || '');
      const content = paras.join('\n\n');
      const source = String(e.source || '');
      const category = String(e.category || '');
      const school = String(e.school || 'kham_thien');
      const cungFromId = canonicalizeBpPalace(e.cungFrom);
      const cungToId = canonicalizeBpPalace(e.cungTo);
      const hoaId = canonicalizeBpHoa(e.hoa);
      const isTuHoa = foldVN(String(e.hoa || '')).indexOf('tu hoa') !== -1 ||
        foldVN(title).indexOf('tu hoa') !== -1 ||
        tags.some(function (t) { return foldVN(t).indexOf('tu hoa') !== -1; });
      const tagsJoined = tags.join(' ');
      const allJoined = [title, category, tagsJoined, source, content].filter(Boolean).join(' ');

      return {
        idx: idx,
        id: e.id || ('bp-' + idx),
        school: school,
        schoolLabel: BP_SCHOOL_MAP[school] || BP_SCHOOL_LABELS[school] || school,
        source: source,
        category: category,
        title: title,
        tags: tags,
        cungFromId: cungFromId,
        cungFromName: cungFromId && BP_PALACE_BY_ID[cungFromId] ? BP_PALACE_BY_ID[cungFromId].shortName : String(e.cungFrom || ''),
        cungToId: cungToId,
        cungToName: cungToId && BP_PALACE_BY_ID[cungToId] ? BP_PALACE_BY_ID[cungToId].shortName : String(e.cungTo || ''),
        hoaId: hoaId,
        hoaRaw: String(e.hoa || ''),
        isTuHoa: isTuHoa,
        paragraphs: paras,
        content: content,
        isPalace12Synth: false,
        _titleTone: normTone(title),
        _titleFold: foldVN(title),
        _tagsTone: normTone(tagsJoined),
        _tagsFold: foldVN(tagsJoined),
        _tagFolds: tags.map(foldVN),
        _tagTones: tags.map(normTone),
        _contentTone: normTone(content),
        _contentFold: foldVN(content),
        _allTone: normTone(allJoined),
        _allFold: foldVN(allJoined),
        _paraTones: paras.map(normTone),
        _paraFolds: paras.map(foldVN)
      };
    });

    const rawPalaces = Array.isArray(raw.palaces12) ? raw.palaces12 : [];
    const pMap = Object.create(null);
    rawPalaces.forEach(function (p) {
      if (!p) return;
      const pid = canonicalizeBpPalace(p.id || p.name);
      if (!pid) return;
      const pMeta = BP_PALACE_BY_ID[pid];
      const tb = p.tuHoaBasics && typeof p.tuHoaBasics === 'object' ? p.tuHoaBasics : {};
      pMap[pid] = {
        id: pid,
        name: p.name || (pMeta ? pMeta.name : pid),
        shortName: pMeta ? pMeta.shortName : (p.name || pid),
        shortDesc: p.shortDesc || '',
        tuHoaBasics: {
          tuHoa: tb.tuHoa || '',
          loc: tb.loc || '',
          quyen: tb.quyen || '',
          khoa: tb.khoa || '',
          ky: tb.ky || ''
        },
        phiHoaTargets: normalizePhiTargets(p.phiHoaTargets)
      };
    });

    BP_PALACES_DATA = BP_PALACES.map(function (pm) {
      return pMap[pm.id] || {
        id: pm.id,
        name: pm.name,
        shortName: pm.shortName,
        shortDesc: '',
        tuHoaBasics: { tuHoa: '', loc: '', quyen: '', khoa: '', ky: '' },
        phiHoaTargets: []
      };
    });

    // Tạo chỉ mục tra cứu nhanh từ palaces12 (12 cung phi hóa) để hỗ trợ truy vấn có cấu trúc
    BP_PALACE_VIRTUAL_RECORDS = [];
    BP_PALACES_DATA.forEach(function (p) {
      p.phiHoaTargets.forEach(function (tgt) {
        const hoaPairs = [
          { key: 'loc', label: 'Phi Lộc', text: tgt.loc },
          { key: 'quyen', label: 'Phi Quyền', text: tgt.quyen },
          { key: 'khoa', label: 'Phi Khoa', text: tgt.khoa },
          { key: 'ky', label: 'Phi Kỵ', text: tgt.ky }
        ];
        hoaPairs.forEach(function (hp) {
          if (!hp.text) return;
          const targetShort = BP_PALACE_BY_ID[tgt.targetId] ? BP_PALACE_BY_ID[tgt.targetId].shortName : tgt.targetName;
          const isSelf = p.id === tgt.targetId;
          const title = p.shortName + ' ' + hp.label.toLowerCase() + ' vào ' + targetShort + (isSelf ? ' (Tự Hóa bản cung)' : '');
          const paras = splitContentParas(hp.text);
          const content = paras.join('\n\n');
          const tags = [];
          const allJoined = [title, content].join(' ');
          BP_PALACE_VIRTUAL_RECORDS.push({
            idx: 10000 + BP_PALACE_VIRTUAL_RECORDS.length,
            id: 'p12-' + p.id + '-' + hp.key + '-' + tgt.targetId,
            school: 'palace_12',
            schoolLabel: 'Phi Hóa 12 Cung',
            source: 'Kiến thức Phi Hóa Cơ Bản 12 Cung (' + p.name + ')',
            category: 'Phi Hóa 12 Cung',
            title: title,
            tags: tags,
            cungFromId: p.id,
            cungFromName: p.shortName,
            cungToId: tgt.targetId,
            cungToName: targetShort,
            hoaId: hp.key,
            hoaRaw: hp.label,
            isTuHoa: isSelf,
            paragraphs: paras,
            content: content,
            isPalace12Synth: true,
            _titleTone: normTone(title),
            _titleFold: foldVN(title),
            _tagsTone: normTone(tags.join(' ')),
            _tagsFold: foldVN(tags.join(' ')),
            _tagFolds: tags.map(foldVN),
            _tagTones: tags.map(normTone),
            _contentTone: normTone(content),
            _contentFold: foldVN(content),
            _allTone: normTone(allJoined),
            _allFold: foldVN(allJoined),
            _paraTones: paras.map(normTone),
            _paraFolds: paras.map(foldVN)
          });
        });
      });
    });

    BP_INDEXED = true;
    return true;
  }

  function scoreBacPhaiRecord(rec, qTone, qFold, hasDiacritics, qTokensFold, qTokensTone, meaningTokensFold, intent) {
    let score = 0;

    // 1. Exact phrase & title/tag/content matching
    if (rec._titleTone === qTone) score += 26000;
    else if (rec._titleFold === qFold) score += hasDiacritics ? 15000 : 23000;
    else if (hasWordMatch(rec._titleTone, qTone)) score += 16000;
    else if (hasWordMatch(rec._titleFold, qFold)) score += hasDiacritics ? 9000 : 14000;

    for (let ti = 0; ti < rec._tagTones.length; ti++) {
      if (rec._tagTones[ti] === qTone) { score += 15000; break; }
      if (rec._tagFolds[ti] === qFold) { score += hasDiacritics ? 8500 : 13000; break; }
    }
    if (hasWordMatch(rec._tagsTone, qTone)) score += 9000;
    else if (hasWordMatch(rec._tagsFold, qFold)) score += hasDiacritics ? 4500 : 7500;

    if (hasWordMatch(rec._contentTone, qTone)) score += 7000;
    else if (hasWordMatch(rec._contentFold, qFold)) score += hasDiacritics ? 3000 : 5200;

    // 2. Structured intent matching (cungFrom + hoa + cungTo)
    let intentScore = 0;
    const fromHit = Boolean(intent.from && rec.cungFromId === intent.from);
    const toHit = Boolean(intent.to && rec.cungToId === intent.to);
    const anyPalaceHit = Boolean(intent.anyPalace && (rec.cungFromId === intent.anyPalace || rec.cungToId === intent.anyPalace));
    const hoaHit = Boolean(intent.hoa && (rec.hoaId === intent.hoa || (intent.isTuHoa && rec.isTuHoa)));
    const hoaMismatch = Boolean(intent.hoa && rec.hoaId && !hoaHit && !(intent.hoa === 'tu_hoa' && rec.isTuHoa));

    // Với card tổng hợp 12 cung: nếu truy vấn chỉ định rõ 1 Hóa (Lộc/Quyền/Khoa/Kỵ), loại bỏ các Hóa khác cùng cặp cung
    if (rec.isPalace12Synth && hoaMismatch) {
      return 0;
    }

    if (fromHit) intentScore += 5500;
    if (toHit) intentScore += 5500;
    if (fromHit && toHit) intentScore += 8000;
    if (anyPalaceHit) intentScore += 3200;
    if (hoaHit) intentScore += 4500;
    if ((fromHit || toHit || anyPalaceHit) && hoaHit) intentScore += 4000;
    if (intent.isTuHoa && rec.isTuHoa) intentScore += 4500;

    score += intentScore;

    // 3. Token-level fallback matching
    if (qTokensFold.length >= 2) {
      if (hasAllWords(rec._titleTone, qTokensTone) || hasAllWords(rec._tagsTone, qTokensTone)) {
        score += 5500;
      } else if (hasAllWords(rec._titleFold, qTokensFold) || hasAllWords(rec._tagsFold, qTokensFold)) {
        score += hasDiacritics ? 3200 : 4800;
      } else if (hasAllWords(rec._allTone, qTokensTone)) {
        score += 3800;
      } else if (hasAllWords(rec._allFold, qTokensFold)) {
        score += hasDiacritics ? 2000 : 3200;
      } else if (meaningTokensFold.length >= 2 && hasAllWords(rec._allFold, meaningTokensFold)) {
        score += 2400;
      } else if (meaningTokensFold.length >= 2) {
        let mHits = 0;
        for (let mi = 0; mi < meaningTokensFold.length; mi++) {
          if (hasWordMatch(rec._allFold, meaningTokensFold[mi])) mHits++;
        }
        if (mHits >= Math.ceil(meaningTokensFold.length * 0.65) && (mHits >= 2 || intentScore > 0)) {
          score += mHits * 700;
        }
      }
    } else if (qTokensFold.length === 1 && score === 0) {
      if (hasWordMatch(rec._allTone, qTone)) score += 3000;
      else if (hasWordMatch(rec._allFold, qFold)) score += 1800;
    }

    // Ưu tiên tài liệu chuyên sâu (entries) hơn card tổng hợp 12 cung khi có match
    if (score > 0 && !rec.isPalace12Synth) {
      score += 6000;
    }

    return score;
  }

  function executeBacPhaiSearch(rawQuery, schoolFilter) {
    const empty = {
      query: '',
      hasDiacritics: false,
      highlightTerms: [],
      intent: null,
      counts: { all: 0, kham_thien: 0, luong_phai: 0, sach_672: 0 },
      results: [],
      totalMatches: 0
    };
    if (!ensureBacPhaiIndexed()) return empty;

    const qClean = (rawQuery && typeof rawQuery === 'string') ? rawQuery.trim().replace(/\s+/g, ' ') : '';
    const school = schoolFilter || 'all';

    // Nếu ô tìm kiếm trống: hiển thị các bài nền tảng Bắc Phái theo bộ lọc trường phái
    if (!qClean) {
      const counts = { all: BP_ENTRIES.length, kham_thien: 0, luong_phai: 0, sach_672: 0 };
      const list = [];
      for (let i = 0; i < BP_ENTRIES.length; i++) {
        const r = BP_ENTRIES[i];
        if (hasOwn(counts, r.school)) counts[r.school]++;
        if (school === 'all' || r.school === school) {
          list.push({ record: r, score: 1000 - i });
        }
      }
      const formatted = list.map(function (it) {
        const r = it.record;
        const shown = r.paragraphs.slice(0, 3);
        return {
          record: r,
          score: it.score,
          shownParagraphsHtml: shown.map(escapeHtml),
          hiddenCount: Math.max(0, r.paragraphs.length - shown.length),
          highlightTerms: [],
          hasDiacritics: false
        };
      });
      return {
        query: '',
        hasDiacritics: false,
        highlightTerms: [],
        intent: null,
        counts: counts,
        results: formatted,
        totalMatches: formatted.length
      };
    }

    const qTone = normTone(qClean);
    const qFold = foldVN(qClean);
    if (!qFold) return empty;
    const hasDiacritics = qTone !== qFold;
    const qTokensFold = qFold.split(' ').filter(Boolean);
    const qTokensTone = qTone.split(' ').filter(Boolean);
    const meaningTokensFold = qTokensFold.filter(function (t) { return t.length >= 2 && !BP_STOP_WORDS.has(t); });
    const intent = parseBacPhaiIntent(qFold);

    const highlightTerms = [qClean];
    qTokensFold.forEach(function (tk) {
      if (tk.length >= 2 && !BP_STOP_WORDS.has(tk) && highlightTerms.indexOf(tk) === -1) {
        highlightTerms.push(tk);
      }
    });

    const pool = BP_ENTRIES.concat(BP_PALACE_VIRTUAL_RECORDS);
    const scoredAll = [];
    for (let i = 0; i < pool.length; i++) {
      const r = pool[i];
      const sc = scoreBacPhaiRecord(r, qTone, qFold, hasDiacritics, qTokensFold, qTokensTone, meaningTokensFold, intent);
      if (sc > 0) {
        scoredAll.push({ record: r, score: sc });
      }
    }

    scoredAll.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (a.record.isPalace12Synth !== b.record.isPalace12Synth) {
        return a.record.isPalace12Synth ? 1 : -1;
      }
      return a.record.idx - b.record.idx;
    });

    const counts = { all: 0, kham_thien: 0, luong_phai: 0, sach_672: 0 };
    const filtered = [];
    for (let i = 0; i < scoredAll.length; i++) {
      const item = scoredAll[i];
      const r = item.record;
      counts.all++;
      if (hasOwn(counts, r.school)) counts[r.school]++;
      if (school === 'all' || r.school === school) {
        filtered.push(item);
      }
    }

    const formatted = filtered.slice(0, 120).map(function (item) {
      const r = item.record;
      const paras = r.paragraphs;
      let shown = paras.slice(0, 3);
      if (paras.length > 3) {
        const matchedParas = [];
        for (let pi = 0; pi < paras.length; pi++) {
          if (hasWordMatch(r._paraTones[pi], qTone) || (!hasDiacritics && hasWordMatch(r._paraFolds[pi], qFold)) ||
            (meaningTokensFold.length && meaningTokensFold.some(function (t) { return hasWordMatch(r._paraFolds[pi], t); }))) {
            matchedParas.push(paras[pi]);
            if (matchedParas.length >= 3) break;
          }
        }
        if (matchedParas.length > 0) shown = matchedParas;
      }
      return {
        record: r,
        score: item.score,
        shownParagraphsHtml: shown.map(function (p) { return highlightTextSafe(p, highlightTerms, hasDiacritics); }),
        hiddenCount: Math.max(0, paras.length - shown.length),
        highlightTerms: highlightTerms,
        hasDiacritics: hasDiacritics
      };
    });

    return {
      query: qClean,
      hasDiacritics: hasDiacritics,
      highlightTerms: highlightTerms,
      intent: intent,
      counts: counts,
      results: formatted,
      totalMatches: filtered.length
    };
  }

  global.executeBacPhaiSearch = executeBacPhaiSearch;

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
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 12px;
  background: #FFF8E7;
  color: #064E3B;
  border: 1.5px solid #D9C382;
  border-radius: 9px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.tvdict-mode:hover { background: #FEF3C7; color: #064E3B; border-color: #C9922E; }
.tvdict-mode.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-mode-bp {
  border-color: #D9C382;
  color: #064E3B;
  background: #FFF8E7;
}
.tvdict-mode-bp:hover {
  background: #FEF3C7;
  color: #064E3B;
  border-color: #C9922E;
}
.tvdict-mode-bp.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
  box-shadow: 0 2px 6px rgba(6, 78, 59, 0.25);
}
#tv-dict-search-box.tvdict-is-bp .tvdict-input-row,
#tv-dict-search-box.tvdict-is-bp .tvdict-quick-wrap,
#tv-dict-search-box.tvdict-no-search .tvdict-quick-wrap,
#tv-dict-search-box.tvdict-s-locked .tvdict-quick-wrap {
  display: none;
}
#tv-dict-search-box.tvdict-acl-pending .tvdict-modes {
  visibility: hidden;
}
.tvdict-mode {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.tvdict-mode-lock {
  font-size: 13px;
  line-height: 1;
}
.tvdict-mode-lock[hidden] {
  display: none !important;
}
.tvdict-mode.is-locked {
  background: #ECD38C !important;
  color: #043927 !important;
  border-color: #C9A449 !important;
}
.tvdict-mode.is-locked:hover {
  background: #E3C574 !important;
  color: #043927 !important;
  border-color: #B48327 !important;
}
.tvdict-mode.is-locked.on {
  background-color: #033427 !important;
  background-image: linear-gradient(135deg, #033427 0%, #064535 100%) !important;
  color: #FEF3C7 !important;
  border-color: #D4AF37 !important;
  box-shadow: 0 2px 6px rgba(3, 52, 39, 0.28) !important;
}
.tvdict-tab-lock-card {
  max-width: 600px;
  margin: 12px auto 6px;
  background: #FFFFFF;
  border: 2px solid #C9922E;
  border-radius: 12px;
  padding: 22px 22px 20px;
  box-shadow: 0 8px 22px rgba(4, 57, 39, 0.08);
  color: #0F172A;
}
.tvdict-tab-lock-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: #FEF3C7;
  border: 1px solid #D97706;
  color: #78350F;
  font-size: 12.5px;
  font-weight: 800;
  margin-bottom: 10px;
}
.tvdict-tab-lock-title {
  margin: 0 0 8px;
  font-size: 19px;
  font-weight: 800;
  color: #064E3B;
  line-height: 1.35;
}
.tvdict-tab-lock-desc {
  margin: 0 0 15px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #FFFBEB;
  border-left: 4px solid #B45309;
  color: #451A03;
  font-size: 14px;
  line-height: 1.58;
  font-weight: 600;
}
.tvdict-tab-lock-group {
  display: flex;
  gap: 8px;
  align-items: stretch;
}
.tvdict-tab-lock-input-wrap {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
}
.tvdict-tab-pass-input {
  width: 100%;
  height: 44px;
  padding: 0 42px 0 12px;
  border: 2px solid #94A3B8;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #0F172A;
  background: #FFFFFF;
}
.tvdict-tab-pass-input:focus {
  outline: none;
  border-color: #064E3B;
  box-shadow: 0 0 0 3px rgba(6, 78, 59, 0.16);
}
.tvdict-tab-eye-btn {
  position: absolute;
  right: 4px;
  top: 4px;
  bottom: 4px;
  width: 36px;
  border: none;
  border-radius: 6px;
  background: #F1F5F9;
  color: #0F172A;
  font-size: 15px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.tvdict-tab-eye-btn:hover {
  background: #E2E8F0;
}
.tvdict-tab-unlock-btn {
  min-height: 42px;
  height: 44px;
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
.tvdict-tab-unlock-btn:hover {
  background: #043927;
}
.tvdict-tab-unlock-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}
.tvdict-tab-lock-error {
  margin: 10px 0 0;
  padding: 9px 12px;
  border-radius: 8px;
  background: #FEF2F2;
  border: 1px solid #EF4444;
  color: #991B1B;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.48;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode.is-locked {
  background: #ECD38C !important;
  color: #043927 !important;
  border-color: #C9A449 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode.is-locked:hover {
  background: #E3C574 !important;
  color: #043927 !important;
  border-color: #B48327 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode.is-locked.on {
  background-color: #033427 !important;
  background-image: linear-gradient(135deg, #033427 0%, #064535 100%) !important;
  color: #FEF3C7 !important;
  border-color: #D4AF37 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-lock-card {
  background: #1E293B !important;
  border-color: #C9922E !important;
  color: #F1F5F9 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-lock-badge {
  background: #451A03 !important;
  border-color: #F59E0B !important;
  color: #FEF3C7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-lock-title {
  color: #FDE68A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-lock-desc {
  background: #272011 !important;
  border-left-color: #F59E0B !important;
  color: #FEF3C7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-pass-input {
  background: #0F172A !important;
  border-color: #64748B !important;
  color: #F8FAFC !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-eye-btn {
  background: #334155 !important;
  color: #F8FAFC !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-unlock-btn {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-tab-lock-error {
  background: #450A0A !important;
  border-color: #EF4444 !important;
  color: #FECACA !important;
}
@media (max-width: 520px) {
  .tvdict-tab-lock-card { padding: 16px 14px; }
  .tvdict-tab-lock-group { flex-direction: column; }
  .tvdict-tab-unlock-btn { width: 100%; }
}

/* BẮC PHÁI PANEL (KHÂM THIÊN TỨ HÓA & PHI TINH LƯƠNG PHÁI) */
.tvdict-bp-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tvdict-bp-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  background: linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 100%);
  border: 1.5px solid #93C5FD;
  border-radius: 9px;
}
.tvdict-bp-title {
  font-size: 16.5px;
  font-weight: 800;
  color: #1E3A8A;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.tvdict-bp-subtitle-badge {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  background: #DBEAFE;
  color: #1E40AF;
  border: 1px solid #93C5FD;
}
.tvdict-bp-subtabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tvdict-bp-subtab {
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: all 0.15s;
}
.tvdict-bp-subtab:hover {
  background: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-bp-subtab.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-bp-search-row {
  display: flex;
  width: 100%;
  gap: 10px;
  align-items: center;
}
#tvdict-bp-input {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  height: 50px !important;
  padding: 0 15px !important;
  font-size: 16.5px !important;
  font-weight: 700 !important;
  border: 2px solid #2563EB !important;
  border-radius: 8px !important;
  background: #FFFFFF !important;
  color: #0F172A !important;
  outline: none;
}
#tvdict-bp-input:focus {
  border-color: #1D4ED8 !important;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2) !important;
}
#tvdict-bp-input::placeholder {
  font-size: 14.5px !important;
  font-weight: 500 !important;
  color: #64748B !important;
  opacity: 1 !important;
}
#tvdict-bp-clear {
  height: 50px !important;
  padding: 0 16px !important;
  font-size: 14.5px !important;
  font-weight: 700 !important;
  background: #F1F5F9;
  color: #1E293B;
  border: 1.5px solid #94A3B8;
  border-radius: 8px !important;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}
#tvdict-bp-clear:hover {
  background: #FEE2E2;
  color: #991B1B;
  border-color: #DC2626;
}
.tvdict-bp-chips,
.tvdict-bp-schools,
.tvdict-bp-palace-bar,
.tvdict-bp-hoa-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.tvdict-bp-chip {
  font-size: 13px;
  font-weight: 700;
  padding: 6px 11px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.tvdict-bp-chip:hover {
  background: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-bp-school-btn,
.tvdict-bp-palace-btn,
.tvdict-bp-hoa-btn {
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: all 0.15s;
}
.tvdict-bp-school-btn:hover,
.tvdict-bp-palace-btn:hover,
.tvdict-bp-hoa-btn:hover {
  background: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-bp-school-btn.on,
.tvdict-bp-palace-btn.on,
.tvdict-bp-hoa-btn.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
}
.tvdict-bp-card {
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  border-left: 4px solid #2563EB;
  border-radius: 8px;
  padding: 15px 17px;
  margin-bottom: 12px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
}
.tvdict-bp-card.school-kham_thien { border-left-color: #2563EB; }
.tvdict-bp-card.school-luong_phai { border-left-color: #059669; }
.tvdict-bp-card.school-sach_672 { border-left-color: #B45309; }
.tvdict-bp-card.school-palace_12 { border-left-color: #7C3AED; }
.tvdict-bp-badge-kham_thien { background: #EFF6FF; color: #1E40AF; border: 1px solid #60A5FA; }
.tvdict-bp-badge-luong_phai { background: #ECFDF5; color: #065F46; border: 1px solid #10B981; }
.tvdict-bp-badge-sach_672 { background: #FEF3C7; color: #78350F; border: 1px solid #D97706; }
.tvdict-bp-badge-palace_12 { background: #F5F3FF; color: #5B21B6; border: 1px solid #A78BFA; }
.tvdict-bp-meta-tag {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
  background: #F1F5F9;
  color: #334155;
  border: 1px solid #CBD5E1;
}
.tvdict-bp-source-line {
  font-size: 12.5px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 8px;
}
.tvdict-bp-core-card {
  background: #F8FAFC;
  border: 1.5px solid #93C5FD;
  border-radius: 9px;
  padding: 15px 17px;
}
.tvdict-bp-core-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.tvdict-bp-core-title {
  font-size: 17px;
  font-weight: 800;
  color: #1E3A8A;
}
.tvdict-bp-jump-btn {
  font-size: 12.5px;
  font-weight: 700;
  padding: 6px 11px;
  border-radius: 9px;
  border: 1px solid #1E3A8A;
  background: #1565C0;
  color: #FFFFFF;
  cursor: pointer;
}
.tvdict-bp-jump-btn:hover { background: #1D4ED8; }
.tvdict-bp-core-desc {
  font-size: 14.5px;
  line-height: 1.65;
  color: #1E293B;
  margin-bottom: 10px;
}
.tvdict-bp-hoa-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.tvdict-bp-hoa-row {
  padding: 8px 11px;
  border-radius: 6px;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  font-size: 14px;
  line-height: 1.6;
  color: #1E293B;
}
.tvdict-bp-hoa-row.hoa-loc { border-left: 3.5px solid #059669; }
.tvdict-bp-hoa-row.hoa-quyen { border-left: 3.5px solid #D97706; }
.tvdict-bp-hoa-row.hoa-khoa { border-left: 3.5px solid #2563EB; }
.tvdict-bp-hoa-row.hoa-ky { border-left: 3.5px solid #DC2626; }
.tvdict-bp-hoa-row.hoa-tu_hoa { border-left: 3.5px solid #7C3AED; }
.tvdict-bp-hoa-pill {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 800;
  padding: 1px 7px;
  border-radius: 4px;
  margin-right: 6px;
  vertical-align: baseline;
}
.tvdict-bp-hoa-pill.hoa-loc { background: #DCFCE7; color: #065F46; }
.tvdict-bp-hoa-pill.hoa-quyen { background: #FEF3C7; color: #92400E; }
.tvdict-bp-hoa-pill.hoa-khoa { background: #DBEAFE; color: #1E40AF; }
.tvdict-bp-hoa-pill.hoa-ky { background: #FEE2E2; color: #991B1B; }
.tvdict-bp-hoa-pill.hoa-tu_hoa { background: #EDE9FE; color: #5B21B6; }
.tvdict-bp-targets-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.tvdict-bp-target-card {
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  border-radius: 8px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tvdict-bp-target-card.is-self {
  border-color: #8B5CF6;
  background: #FAF5FF;
}
.tvdict-bp-target-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 14.5px;
  font-weight: 800;
  color: #0F172A;
  padding-bottom: 6px;
  border-bottom: 1px dashed #CBD5E1;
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
  padding: 6px 12px;
  background: #FFF8E7;
  color: #064E3B;
  border: 1.5px solid #D9C382;
  border-radius: 9px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s, border-color 0.15s;
}
.tvdict-qtag:hover { background: #FEF3C7; border-color: #C9922E; }
.tvdict-qtag-star {
  background: #FFF8E7;
  color: #064E3B;
  border-color: #D9C382;
}
.tvdict-qtag-star:hover { background: #FEF3C7; color: #064E3B; border-color: #C9922E; }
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
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: all 0.15s;
}
.tvdict-ftab:hover { background: #FEF3C7; border-color: #C9922E; }
.tvdict-ftab.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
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
  background: #064E3B;
  color: #FEF3C7;
  font-size: 12.5px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 9px;
  border: 1px solid #C9922E;
  cursor: pointer;
  line-height: 1.35;
  transition: background 0.15s;
}
.tvdict-star-pill:hover { background: #0A5C46; }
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
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 16px;
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border: 1.5px solid #C9922E;
  border-radius: 9px;
  cursor: pointer;
}
.tvdict-load-more-btn:hover, .tvdict-hlbtn:hover { background: #043927; }
.tvdict-empty-box {
  padding: 18px;
  background: #FFFBEB;
  border: 1.5px solid #D97706;
  border-radius: 8px;
  color: #4A2B00;
  font-size: 15px;
  line-height: 1.65;
}
.tvdict-letters { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 14px; }
.tvdict-lt {
  min-height: 42px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  padding: 8px 12px;
  background: #FFF8E7;
  border: 1.5px solid #D9C382;
  border-radius: 9px;
  cursor: pointer;
  color: #064E3B;
}
.tvdict-lt:hover { background: #FEF3C7; border-color: #C9922E; }
.tvdict-lt.on { background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%); color: #FEF3C7; border-color: #C9922E; }
.tvdict-hw {
  display: inline-block;
  font-size: 13.5px;
  font-weight: 700;
  margin: 3px 6px 3px 0;
  padding: 6px 12px;
  background: #FFF8E7;
  border: 1.5px solid #D9C382;
  border-radius: 9px;
  cursor: pointer;
  color: #064E3B;
}
.tvdict-hw:hover { background: #FEF3C7; border-color: #C9922E; }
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
  min-height: 42px;
  padding: 8px 14px;
  border-radius: 9px;
  border: 1.5px solid #991B1B;
  background: #DC2626;
  color: #FFFFFF;
  font-weight: 700;
  font-size: 13.5px;
  cursor: pointer;
}
.pa5-dict-modal-close:hover { background: #B91C1C; color: #FFFFFF; border-color: #7F1D1D; }

/* DARK MODE — WCAG AA >= 4.5:1 */
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) .pa5-dict-modal-inner {
  background: #0F172A !important;
  border-color: #D4AF37 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) .pa5-dict-modal-close {
  background: #DC2626 !important;
  color: #FFFFFF !important;
  border-color: #991B1B !important;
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
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-clear, .tvdict-clear-btn),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(#tvdict-clear, .tvdict-clear-btn) {
  background: #0F172A !important;
  color: #E2E8F0 !important;
  border-color: #475569 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode, .tvdict-ftab, .tvdict-qtag, .tvdict-qtag-star, .tvdict-lt, .tvdict-hw),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode, .tvdict-ftab, .tvdict-qtag, .tvdict-qtag-star, .tvdict-lt, .tvdict-hw) {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode:hover, .tvdict-ftab:hover, .tvdict-qtag:hover, .tvdict-qtag-star:hover, .tvdict-lt:hover, .tvdict-hw:hover),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode:hover, .tvdict-ftab:hover, .tvdict-qtag:hover, .tvdict-qtag-star:hover, .tvdict-lt:hover, .tvdict-hw:hover) {
  background: #FEF3C7 !important;
  color: #064E3B !important;
  border-color: #C9922E !important;
}
:is(html.dark, body.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode.on, .tvdict-ftab.on, .tvdict-lt.on, .tvdict-load-more-btn, .tvdict-hlbtn),
body:is(.dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-mode.on, .tvdict-ftab.on, .tvdict-lt.on, .tvdict-load-more-btn, .tvdict-hlbtn) {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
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
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode-bp {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode-bp:hover {
  background: #FEF3C7 !important;
  color: #064E3B !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-mode-bp.on {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-head {
  background: #0F172A !important;
  border-color: #3B82F6 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-title,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-core-title {
  color: #93C5FD !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-subtitle-badge {
  background: #1E3A8A !important;
  color: #DBEAFE !important;
  border-color: #3B82F6 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box #tvdict-bp-input {
  background: #0F172A !important;
  color: #F8FAFC !important;
  border-color: #3B82F6 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box #tvdict-bp-clear {
  background: #0F172A !important;
  color: #E2E8F0 !important;
  border-color: #475569 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-bp-subtab, .tvdict-bp-school-btn, .tvdict-bp-palace-btn, .tvdict-bp-hoa-btn, .tvdict-bp-chip) {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-bp-subtab:hover, .tvdict-bp-school-btn:hover, .tvdict-bp-palace-btn:hover, .tvdict-bp-hoa-btn:hover, .tvdict-bp-chip:hover) {
  background: #FEF3C7 !important;
  color: #064E3B !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-bp-subtab.on, .tvdict-bp-school-btn.on, .tvdict-bp-palace-btn.on, .tvdict-bp-hoa-btn.on) {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-jump-btn {
  background: #1565C0 !important;
  color: #FFFFFF !important;
  border-color: #1E3A8A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-bp-card, .tvdict-bp-core-card, .tvdict-bp-target-card, .tvdict-bp-hoa-row) {
  background: #0F172A !important;
  border-color: #334155 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-target-card.is-self {
  border-color: #A78BFA !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box :is(.tvdict-bp-core-desc, .tvdict-bp-target-head, .tvdict-bp-source-line) {
  color: #CBD5E1 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #tv-dict-search-box .tvdict-bp-meta-tag {
  background: #1E293B !important;
  color: #CBD5E1 !important;
  border-color: #475569 !important;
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
  .tvdict-bp-targets-grid { grid-template-columns: 1fr; }
}
@media (max-width: 480px) {
  #tv-dict-search-box { padding: 12px 10px; }
  .tvdict-input-row, .tvdict-bp-search-row { gap: 6px; }
  #tvdict-bp-input { height: 46px !important; font-size: 15.5px !important; padding: 0 11px !important; }
  #tvdict-bp-clear { height: 46px !important; padding: 0 11px !important; font-size: 13.5px !important; }
  .tvdict-mode { flex: 1 1 auto; text-align: center; font-size: 13.5px; padding: 8px 12px; min-height: 42px; }
  .tvdict-ftab { font-size: 13.5px; padding: 8px 12px; min-height: 42px; }
  .tvdict-qtag { font-size: 13px; padding: 6px 10px; }
  .tvdict-card-title { font-size: 15.5px; }
  .tvdict-bp-subtab { flex: 1 1 100%; text-align: center; font-size: 13.5px; padding: 8px 12px; min-height: 42px; }
  .tvdict-bp-palace-btn { flex: 1 1 calc(33.33% - 6px); text-align: center; font-size: 13.5px; padding: 8px 10px; min-height: 42px; }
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
        <button type="button" class="tvdict-mode on" data-m="s"><i class="fas fa-search" aria-hidden="true"></i> Tra Cứu 2 Chiều <span class="tvdict-mode-lock" aria-hidden="true" hidden>🔒</span></button>
        <button type="button" class="tvdict-mode" data-m="t"><i class="fas fa-star" aria-hidden="true"></i> Chọn Nhanh Theo Sao <span class="tvdict-mode-lock" aria-hidden="true" hidden>🔒</span></button>
        <button type="button" class="tvdict-mode" data-m="b"><i class="fas fa-book" aria-hidden="true"></i> Duyệt Bửu Đình A–P <span class="tvdict-mode-lock" aria-hidden="true" hidden>🔒</span></button>
        <button type="button" class="tvdict-mode tvdict-mode-bp" data-m="bp"><i class="fas fa-compass" aria-hidden="true"></i> Từ Điển Bắc Phái <span class="tvdict-mode-lock" aria-hidden="true" hidden>🔒</span></button>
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

    const ALL_DICT_MODES = ['s', 't', 'b', 'bp'];
    const DICT_MODE_LABELS = {
      s: 'Tra Cứu 2 Chiều',
      t: 'Chọn Nhanh Theo Sao',
      b: 'Duyệt Bửu Đình A–P',
      bp: 'Từ Điển Bắc Phái',
    };
    const TIER_LABELS = {
      t1: 'Gói 1',
      t2: 'Gói 2',
      t3: 'Gói 3',
    };
    let allowedDictModes = ALL_DICT_MODES.slice();
    let dictTabTiers = { s: ['t1', 't2', 't3'], t: ['t1', 't2', 't3'], b: ['t1', 't2', 't3'], bp: ['t1', 't2', 't3'] };
    let hasInitializedAcl = false;
    let aclRefreshSeq = 0;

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

    // Trạng thái riêng cho tab Từ Điển Bắc Phái
    let bpView = 'search'; // 'search' | 'palaces12'
    let bpQuery = '';
    let bpSchool = 'all'; // 'all' | 'kham_thien' | 'luong_phai' | 'sach_672'
    let bpPalaceId = 'menh';
    let bpHoaFilter = 'all'; // 'all' | 'loc' | 'quyen' | 'khoa' | 'ky' | 'tu_hoa'
    let bpVisibleLimit = 20;
    let bpDebounceTimer = null;
    let bpIsComposing = false;
    let currentBpResults = [];

    function getVaultApi() {
      return enableVaultSearch && global.TU_DIEN_VAULT ? global.TU_DIEN_VAULT : null;
    }

    function bindVaultAuthListener() {
      const vApi = getVaultApi();
      if (!vApi || vaultAuthBound) return;
      vaultAuthBound = true;
      if (typeof vApi.onAuthChange === 'function') {
        vApi.onAuthChange(function () {
          refreshAllowedDictTabs();
          if (mode === 's' && lastSearchData && inp.value.trim()) {
            renderSearchOutputOnly();
          }
        });
      }
    }

    function isModeAllowed(m) {
      return allowedDictModes.indexOf(m) !== -1;
    }

    function readDictCdToken() {
      try {
        return (global.localStorage && global.localStorage.getItem('vqv_cd_token')) || '';
      } catch (e) {
        return '';
      }
    }

    function saveDictCdToken(token) {
      if (!token || typeof token !== 'string') return;
      try {
        if (global.localStorage) {
          global.localStorage.setItem('vqv_cd_token', token);
        }
      } catch (e) {}
    }

    function broadcastDictAuthSync(kind, role, tierId) {
      try {
        if (!global.localStorage) return;
        global.localStorage.setItem(
          'vqv_auth_sync',
          JSON.stringify({
            kind: kind || 'login',
            role: role || null,
            tierId: tierId || null,
            ts: Date.now(),
          })
        );
      } catch (e) {}
    }

    function formatUnlockTierHintHtml(tabId) {
      const tiers = Array.isArray(dictTabTiers && dictTabTiers[tabId]) ? dictTabTiers[tabId] : null;
      if (!tiers) {
        return 'Nhập <b>Mật khẩu gói được cấp quyền</b> hoặc <b>Mật khẩu Cao Cấp</b> để mở khóa';
      }
      const names = tiers
        .map(function (tid) { return TIER_LABELS[tid] || tid; })
        .filter(Boolean);
      if (names.length > 0) {
        return 'Các gói mở được tab này: <b>' + escapeHtml(names.join(' / ')) + '</b> hoặc <b>Mật khẩu Cao Cấp</b>';
      }
      return 'Tab này hiện yêu cầu <b>Mật khẩu Cao Cấp Nhất</b> để mở khóa';
    }

    function renderLockedTabGate(tabId, customErrMsg) {
      const targetTab = DICT_MODE_LABELS[tabId] ? tabId : 's';
      const label = DICT_MODE_LABELS[targetTab];
      clearVaultSearch();
      box.classList.toggle('tvdict-s-locked', targetTab === 's' && !isModeAllowed('s'));
      res.style.display = 'block';
      res.innerHTML =
        '<div class="tvdict-tab-lock-card" data-locked-tab="' + escapeHtml(targetTab) + '" role="region" aria-label="Yêu cầu mật khẩu mở khóa ' + escapeHtml(label) + '">' +
          '<div class="tvdict-tab-lock-badge">🔒 Chế độ yêu cầu mật khẩu</div>' +
          '<h3 class="tvdict-tab-lock-title">Nhập Pass để mở "' + escapeHtml(label) + '"</h3>' +
          '<p class="tvdict-tab-lock-desc">Chế độ <b>' + escapeHtml(label) + '</b> đang bị khóa ở mức quyền hiện tại. ' + formatUnlockTierHintHtml(targetTab) + '.</p>' +
          '<form class="tvdict-tab-lock-form" id="tvdict-tab-lock-form" novalidate>' +
            '<div class="tvdict-tab-lock-group">' +
              '<div class="tvdict-tab-lock-input-wrap">' +
                '<input type="password" id="tvdict-tab-pass-input" class="tvdict-tab-pass-input" ' +
                  'autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" ' +
                  'placeholder="Nhập mật khẩu mở khóa..." aria-label="Mật khẩu mở khóa ' + escapeHtml(label) + '">' +
                '<button type="button" id="tvdict-tab-pass-toggle" class="tvdict-tab-eye-btn" aria-label="Hiện hoặc ẩn mật khẩu" aria-pressed="false">👁</button>' +
              '</div>' +
              '<button type="submit" id="tvdict-tab-unlock-btn" class="tvdict-tab-unlock-btn">Mở Khóa Ngay</button>' +
            '</div>' +
            '<p id="tvdict-tab-lock-error" class="tvdict-tab-lock-error" role="alert"' + (customErrMsg ? '' : ' hidden') + '>' +
              escapeHtml(customErrMsg || '') +
            '</p>' +
          '</form>' +
        '</div>';

      const form = res.querySelector('#tvdict-tab-lock-form');
      const passInp = res.querySelector('#tvdict-tab-pass-input');
      const eyeBtn = res.querySelector('#tvdict-tab-pass-toggle');
      const unlockBtn = res.querySelector('#tvdict-tab-unlock-btn');
      const errEl = res.querySelector('#tvdict-tab-lock-error');

      if (eyeBtn && passInp) {
        eyeBtn.addEventListener('click', function () {
          const show = passInp.type === 'password';
          passInp.type = show ? 'text' : 'password';
          eyeBtn.setAttribute('aria-pressed', show ? 'true' : 'false');
          eyeBtn.textContent = show ? '🙈' : '👁';
        });
      }

      if (form && passInp) {
        let submitting = false;
        form.addEventListener('submit', async function (ev) {
          ev.preventDefault();
          if (submitting) return;
          const pw = passInp.value; // Exact string, no .trim()
          if (!pw) {
            if (errEl) {
              errEl.textContent = 'Vui lòng nhập mật khẩu để mở khóa.';
              errEl.hidden = false;
            }
            try { passInp.focus(); } catch (e) {}
            return;
          }
          if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
            if (errEl) {
              errEl.textContent = 'Không thể xác thực mật khẩu khi mở trực tiếp qua file://.';
              errEl.hidden = false;
            }
            return;
          }

          submitting = true;
          if (unlockBtn) unlockBtn.disabled = true;
          if (errEl) { errEl.hidden = true; errEl.textContent = ''; }

          try {
            const resp = await fetch('/api/auth/verify', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                password: pw,
                cdToken: readDictCdToken(),
                page: '/tu-dien-tu-vi',
              }),
            });
            let data = {};
            try { data = await resp.json(); } catch (e) {}

            if (data && typeof data.cdToken === 'string' && data.cdToken) {
              saveDictCdToken(data.cdToken);
            }

            if (!resp.ok || !data.ok) {
              if (errEl) {
                errEl.textContent = (data && data.message) || 'Mật khẩu chưa chính xác hoặc không có quyền mở khóa.';
                errEl.hidden = false;
              }
              try { passInp.focus(); } catch (e) {}
              return;
            }

            broadcastDictAuthSync('login', data.role, data.tierId);
            if (global.TU_DIEN_VAULT && typeof global.TU_DIEN_VAULT.refreshSession === 'function') {
              try { global.TU_DIEN_VAULT.refreshSession(); } catch (e) {}
            }
            if (global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.refreshSession === 'function') {
              try { global.VQV_AUTH_LOCK.refreshSession(); } catch (e) {}
            }

            if (Array.isArray(data.dictTabs)) {
              applyAllowedDictTabs(data.dictTabs, data.dictTabTiers);
            } else {
              await refreshAllowedDictTabs();
            }

            if (isModeAllowed(targetTab)) {
              setMode(targetTab);
            } else {
              renderLockedTabGate(
                targetTab,
                'Mật khẩu gói hiện tại không mở được "' + label + '". Vui lòng nhập mật khẩu gói có quyền cao hơn.'
              );
            }
          } catch (err) {
            if (errEl) {
              errEl.textContent = 'Không thể kết nối máy chủ xác thực. Vui lòng thử lại.';
              errEl.hidden = false;
            }
          } finally {
            submitting = false;
            if (unlockBtn) unlockBtn.disabled = false;
          }
        });
      }
    }

    function applyAllowedDictTabs(rawAllowed, rawTiers) {
      let nextAllowed;
      if (Array.isArray(rawAllowed)) {
        const allowMap = Object.create(null);
        rawAllowed.forEach(function (t) { allowMap[String(t)] = true; });
        nextAllowed = ALL_DICT_MODES.filter(function (m) { return Boolean(allowMap[m]); });
      } else {
        nextAllowed = ALL_DICT_MODES.slice();
      }
      if (rawTiers && typeof rawTiers === 'object') {
        dictTabTiers = rawTiers;
      }

      allowedDictModes = nextAllowed;
      box.classList.remove('tvdict-acl-pending');

      // Luôn giữ cả 4 nút tab hiển thị; tab khóa thì gắn biểu tượng 🔒
      box.querySelectorAll('.tvdict-mode[data-m]').forEach(function (btn) {
        const m = btn.dataset.m;
        const ok = isModeAllowed(m);
        btn.hidden = false;
        btn.style.display = '';
        btn.disabled = false;
        btn.classList.toggle('is-locked', !ok);
        const lockEl = btn.querySelector('.tvdict-mode-lock');
        if (lockEl) lockEl.hidden = ok;
        const baseLbl = DICT_MODE_LABELS[m] || m;
        btn.setAttribute('aria-label', ok ? baseLbl : (baseLbl + ' (Đang khóa — bấm để nhập Pass)'));
      });

      box.classList.toggle('tvdict-no-search', !isModeAllowed('s'));
      box.classList.toggle('tvdict-s-locked', mode === 's' && !isModeAllowed('s'));

      if (!hasInitializedAcl) {
        hasInitializedAcl = true;
        const initialMode = allowedDictModes.length > 0 ? allowedDictModes[0] : 's';
        if (initialMode !== mode || !isModeAllowed(initialMode)) {
          setMode(initialMode);
        }
        return;
      }

      const existingLockCard = res.querySelector('.tvdict-tab-lock-card');
      if (isModeAllowed(mode)) {
        if (existingLockCard) {
          setMode(mode);
        }
      } else {
        if (!existingLockCard || existingLockCard.getAttribute('data-locked-tab') !== mode) {
          renderLockedTabGate(mode);
        }
      }
    }

    async function refreshAllowedDictTabs() {
      if (typeof window === 'undefined' || !window.location || window.location.protocol === 'file:') {
        applyAllowedDictTabs(ALL_DICT_MODES, null);
        return ALL_DICT_MODES.slice();
      }
      const seq = ++aclRefreshSeq;
      try {
        const resp = await fetch('/api/auth/session?page=%2Ftu-dien-tu-vi', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        });
        if (seq !== aclRefreshSeq) return allowedDictModes.slice();
        if (!resp.ok) {
          applyAllowedDictTabs(ALL_DICT_MODES, null);
          return allowedDictModes.slice();
        }
        const data = await resp.json();
        if (seq !== aclRefreshSeq) return allowedDictModes.slice();
        if (data && Array.isArray(data.dictTabs)) {
          applyAllowedDictTabs(data.dictTabs, data.dictTabTiers);
        } else {
          applyAllowedDictTabs(ALL_DICT_MODES, null);
        }
      } catch (e) {
        if (seq === aclRefreshSeq) {
          applyAllowedDictTabs(ALL_DICT_MODES, null);
        }
      }
      return allowedDictModes.slice();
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
      box.classList.toggle('tvdict-is-bp', m === 'bp');
      box.classList.toggle('tvdict-s-locked', m === 's' && !isModeAllowed('s'));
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
      if (bpDebounceTimer) { clearTimeout(bpDebounceTimer); bpDebounceTimer = null; }
      isComposing = false;
      bpIsComposing = false;
      syncModeTab(m);
      if (!isModeAllowed(m)) {
        clearVaultSearch();
        renderLockedTabGate(m);
        return;
      }
      if (m === 'bp') {
        clearVaultSearch();
        ensureBacPhaiDataLoaded().then(function () {
          if (mode === 'bp' && isModeAllowed('bp')) renderBacPhaiView();
        });
        renderBacPhaiView();
        return;
      }
      ensureDataLoaded();
      if (m === 's') { activeFilter = 'all'; visibleLimit = 20; renderSearch(); }
      else if (m === 'b') { clearVaultSearch(); renderBrowse(); }
      else { clearVaultSearch(); renderAllStars(); }
    }

    function triggerImmediateQuery(queryText) {
      if (!isModeAllowed('s')) {
        setMode('s');
        return;
      }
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
      if (!isModeAllowed('s')) {
        if (mode !== 's') syncModeTab('s');
        renderLockedTabGate('s');
        return;
      }
      if (mode !== 's') syncModeTab('s');
      ensureDataLoaded();
      scheduleDebouncedSearch();
    });
    inp.addEventListener('blur', function () { isComposing = false; });
    inp.addEventListener('input', function (e) {
      if (e && (e.isComposing === false || e.inputType === 'insertFromPaste')) isComposing = false;
      if (isComposing || (e && e.isComposing)) return;
      if (!isModeAllowed('s')) {
        if (mode !== 's') syncModeTab('s');
        renderLockedTabGate('s');
        return;
      }
      if (mode !== 's') syncModeTab('s');
      ensureDataLoaded();
      scheduleDebouncedSearch();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        if (isComposing || e.isComposing) return;
        e.preventDefault();
        if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
        if (!isModeAllowed('s')) {
          setMode('s');
          return;
        }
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
      activeFilter = 'all';
      lastSearchData = null;
      clearVaultSearch();
      if (!isModeAllowed('s')) {
        setMode('s');
        return;
      }
      syncModeTab('s');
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
      if (!isModeAllowed('s')) {
        clearVaultSearch();
        renderLockedTabGate('s');
        return;
      }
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

    // -----------------------------------------------------------------------
    // 6B. RENDERERS CHO TỪ ĐIỂN BẮC PHÁI (TRA CỨU + 12 CUNG PHI HÓA)
    // -----------------------------------------------------------------------
    function renderBacPhaiCardHtml(item, idx) {
      const r = item.record;
      const schoolCls = 'school-' + escapeHtml(r.school);
      const badgeCls = 'tvdict-bp-badge-' + escapeHtml(r.school);
      const metaTags = [];
      if (r.cungFromName && r.cungToName) {
        metaTags.push('<span class="tvdict-bp-meta-tag">' + escapeHtml(r.cungFromName) + ' → ' + escapeHtml(r.cungToName) + '</span>');
      } else if (r.cungFromName) {
        metaTags.push('<span class="tvdict-bp-meta-tag">Từ: ' + escapeHtml(r.cungFromName) + '</span>');
      } else if (r.cungToName) {
        metaTags.push('<span class="tvdict-bp-meta-tag">Nhập: ' + escapeHtml(r.cungToName) + '</span>');
      }
      if (r.hoaId && hasOwn(BP_HOA_META, r.hoaId)) {
        const hm = BP_HOA_META[r.hoaId];
        metaTags.push('<span class="tvdict-bp-hoa-pill hoa-' + escapeHtml(hm.cls) + '">' + escapeHtml(hm.badge) + '</span>');
      }
      if (r.category && r.category !== 'Phi Hóa 12 Cung') {
        metaTags.push('<span class="tvdict-bp-meta-tag">' + escapeHtml(r.category) + '</span>');
      }

      const shownHtml = item.shownParagraphsHtml.map(function (htmlStr) {
        return '<p class="tvdict-para">' + htmlStr + '</p>';
      }).join('');

      const hasToggle = item.hiddenCount > 0;
      const toggleHtml = hasToggle
        ? '<div class="tvdict-card-foot">' +
            '<button type="button" class="tvdict-toggle-btn tvdict-bp-toggle-btn" data-bp-card-idx="' + idx + '" data-expanded="0">' +
              'Xem đầy đủ toàn văn (' + r.paragraphs.length + ' đoạn) ▾' +
            '</button>' +
          '</div>'
        : '';

      return (
        '<article class="tvdict-bp-card ' + schoolCls + '">' +
          '<div class="tvdict-card-head">' +
            '<div class="tvdict-card-title-wrap">' +
              '<div class="tvdict-card-title">' + highlightTextSafe(r.title, item.highlightTerms, item.hasDiacritics) + '</div>' +
              '<span class="tvdict-badge ' + badgeCls + '">' + escapeHtml(r.schoolLabel) + '</span>' +
              metaTags.join('') +
            '</div>' +
          '</div>' +
          (r.source ? '<div class="tvdict-bp-source-line">📖 Nguồn: ' + escapeHtml(r.source) + '</div>' : '') +
          '<div class="tvdict-card-body" id="tvdict-bp-body-' + idx + '">' + shownHtml + '</div>' +
          toggleHtml +
        '</article>'
      );
    }

    function renderBacPhaiSearchResults() {
      const container = res.querySelector('#tvdict-bp-search-output');
      if (!container) return;

      if (!ensureBacPhaiIndexed()) {
        container.innerHTML = '<div class="tvdict-empty-box">⏳ Đang nạp dữ liệu Từ Điển Bắc Phái (Khâm Thiên Tứ Hóa &amp; Phi Tinh Lương Phái)...</div>';
        return;
      }

      const data = executeBacPhaiSearch(bpQuery, bpSchool);
      currentBpResults = data.results;

      const schoolTabs = [
        { id: 'all', label: 'Tất cả', count: data.counts.all },
        { id: 'kham_thien', label: 'Khâm Thiên', count: data.counts.kham_thien },
        { id: 'luong_phai', label: 'Phi Tinh Lương Phái', count: data.counts.luong_phai },
        { id: 'sach_672', label: 'Sách 672', count: data.counts.sach_672 }
      ];

      let html = '<div class="tvdict-bp-schools" role="tablist" aria-label="Lọc theo trường phái Bắc Phái">' +
        schoolTabs.map(function (st) {
          return '<button type="button" class="tvdict-bp-school-btn' + (bpSchool === st.id ? ' on' : '') + '" data-bp-school="' + st.id + '">' +
            escapeHtml(st.label) + ' (' + st.count + ')</button>';
        }).join('') +
      '</div>';

      if (data.results.length === 0) {
        html += '<div class="tvdict-empty-box" style="margin-top:10px;">' +
          '<i class="fas fa-exclamation-circle" aria-hidden="true"></i> Không tìm thấy mục Bắc Phái nào khớp với <b>"' + escapeHtml(bpQuery) + '"</b>' +
          (bpSchool !== 'all' ? ' trong nhóm trường phái đang chọn. Hãy thử chọn <b>Tất cả</b>.' : '.') +
          '<div style="margin-top:6px;font-size:13.5px;">Gợi ý: thử <i>Tự hóa lộc</i>, <i>Mệnh phi lộc vào Phu Thê</i>, <i>Ly tâm tự hóa</i>, <i>Lộc chuyển Kỵ</i> hoặc chuyển sang tab <b>1 chiều nữa — Phi Hóa Cơ Bản 12 Cung</b>.</div>' +
        '</div>';
        container.innerHTML = html;
        return;
      }

      const shownCount = Math.min(bpVisibleLimit, data.results.length);
      const summaryText = bpQuery
        ? '🧭 Tìm thấy ' + data.results.length + ' mục Bắc Phái khớp với "' + escapeHtml(bpQuery) + '" (đang hiện ' + shownCount + '):'
        : '📚 Danh mục kiến thức nền tảng Bắc Phái (' + data.results.length + ' chuyên mục — bấm chip gợi ý hoặc nhập từ khóa để tra nhanh):';

      html += '<div class="tvdict-summary-line" style="margin-top:10px;">' + summaryText + '</div>';

      const slice = data.results.slice(0, bpVisibleLimit);
      for (let i = 0; i < slice.length; i++) {
        html += renderBacPhaiCardHtml(slice[i], i);
      }

      if (data.results.length > bpVisibleLimit) {
        const remain = data.results.length - bpVisibleLimit;
        html += '<div class="tvdict-load-more-wrap">' +
          '<button type="button" class="tvdict-load-more-btn" id="tvdict-bp-load-more">Xem thêm kết quả Bắc Phái (còn ' + remain + ' mục) ▾</button>' +
        '</div>';
      }

      container.innerHTML = html;
    }

    function renderBacPhaiPalaces12() {
      const container = res.querySelector('#tvdict-bp-body');
      if (!container) return;

      if (!ensureBacPhaiIndexed()) {
        container.innerHTML = '<div class="tvdict-empty-box">⏳ Đang nạp kiến thức Phi Hóa 12 Cung...</div>';
        return;
      }

      const selected = BP_PALACES_DATA.find(function (p) { return p.id === bpPalaceId; }) || BP_PALACES_DATA[0];
      const hoaFilters = [
        { id: 'all', label: 'Tất cả' },
        { id: 'loc', label: 'Phi Lộc' },
        { id: 'quyen', label: 'Phi Quyền' },
        { id: 'khoa', label: 'Phi Khoa' },
        { id: 'ky', label: 'Phi Kỵ' },
        { id: 'tu_hoa', label: 'Tự Hóa' }
      ];

      let html = '';
      // Thanh chọn 12 cung
      html += '<div class="tvdict-summary-line" style="margin-bottom:6px;">🏛️ 1 chiều nữa — Chọn cung gốc để xem ý nghĩa bản cung &amp; toàn bộ Phi Hóa 12 cung đích:</div>';
      html += '<div class="tvdict-bp-palace-bar" role="tablist" aria-label="Chọn 12 cung Bắc Phái">' +
        BP_PALACES.map(function (pm) {
          return '<button type="button" class="tvdict-bp-palace-btn' + (selected && selected.id === pm.id ? ' on' : '') + '" data-bp-palace="' + pm.id + '">' + escapeHtml(pm.name) + '</button>';
        }).join('') +
      '</div>';

      // Bộ lọc Tứ Hóa
      html += '<div class="tvdict-bp-hoa-bar" style="margin:10px 0 12px;" role="tablist" aria-label="Lọc theo Tứ Hóa">' +
        '<span class="tvdict-qlabel">Lọc Tứ Hóa:</span>' +
        hoaFilters.map(function (hf) {
          return '<button type="button" class="tvdict-bp-hoa-btn' + (bpHoaFilter === hf.id ? ' on' : '') + '" data-bp-hoa="' + hf.id + '">' + escapeHtml(hf.label) + '</button>';
        }).join('') +
      '</div>';

      if (!selected) {
        container.innerHTML = html + '<div class="tvdict-empty-box">Chưa có dữ liệu 12 cung.</div>';
        return;
      }

      // Khối Ý nghĩa bản cung & nguyên tắc Tứ Hóa của cung đang chọn
      const tb = selected.tuHoaBasics || {};
      const coreRows = [];
      if ((bpHoaFilter === 'all' || bpHoaFilter === 'tu_hoa') && tb.tuHoa) {
        coreRows.push({ cls: 'tu_hoa', label: 'Tự Hóa', text: tb.tuHoa });
      }
      if ((bpHoaFilter === 'all' || bpHoaFilter === 'loc') && tb.loc) {
        coreRows.push({ cls: 'loc', label: 'Phi Lộc / Hóa Lộc', text: tb.loc });
      }
      if ((bpHoaFilter === 'all' || bpHoaFilter === 'quyen') && tb.quyen) {
        coreRows.push({ cls: 'quyen', label: 'Phi Quyền / Hóa Quyền', text: tb.quyen });
      }
      if ((bpHoaFilter === 'all' || bpHoaFilter === 'khoa') && tb.khoa) {
        coreRows.push({ cls: 'khoa', label: 'Phi Khoa / Hóa Khoa', text: tb.khoa });
      }
      if ((bpHoaFilter === 'all' || bpHoaFilter === 'ky') && tb.ky) {
        coreRows.push({ cls: 'ky', label: 'Phi Kỵ / Hóa Kỵ', text: tb.ky });
      }

      html += '<div class="tvdict-bp-core-card">' +
        '<div class="tvdict-bp-core-head">' +
          '<div class="tvdict-bp-core-title">🧭 ' + escapeHtml(selected.name) + ' — Ý nghĩa bản cung theo Bắc Phái</div>' +
          '<button type="button" class="tvdict-bp-jump-btn" data-bp-jump-search="' + escapeHtml(selected.shortName) + '">🔍 Tra chuyên sâu ' + escapeHtml(selected.shortName) + '</button>' +
        '</div>' +
        (selected.shortDesc ? '<div class="tvdict-bp-core-desc">' + escapeHtml(selected.shortDesc) + '</div>' : '') +
        (coreRows.length > 0
          ? '<div class="tvdict-bp-hoa-list">' + coreRows.map(function (row) {
              return '<div class="tvdict-bp-hoa-row hoa-' + row.cls + '"><span class="tvdict-bp-hoa-pill hoa-' + row.cls + '">' + escapeHtml(row.label) + '</span>' + escapeHtml(row.text) + '</div>';
            }).join('') + '</div>'
          : '') +
      '</div>';

      // Danh sách Phi Hóa tới 12 cung đích
      const targets = selected.phiHoaTargets || [];
      const visibleTargets = targets.filter(function (t) {
        if (bpHoaFilter === 'tu_hoa') {
          return t.targetId === selected.id || Boolean(t.tuHoa);
        }
        return true;
      });

      if (visibleTargets.length > 0) {
        html += '<div class="tvdict-summary-line" style="margin:14px 0 10px;">⚡ Phi Hóa từ <b>' + escapeHtml(selected.name) + '</b> nhập 12 cung đích:</div>';
        html += '<div class="tvdict-bp-targets-grid">';
        visibleTargets.forEach(function (tgt) {
          const isSelf = tgt.targetId === selected.id;
          const rows = [];
          if ((bpHoaFilter === 'all' || bpHoaFilter === 'loc') && tgt.loc) rows.push({ cls: 'loc', label: 'Phi Lộc', text: tgt.loc });
          if ((bpHoaFilter === 'all' || bpHoaFilter === 'quyen') && tgt.quyen) rows.push({ cls: 'quyen', label: 'Phi Quyền', text: tgt.quyen });
          if ((bpHoaFilter === 'all' || bpHoaFilter === 'khoa') && tgt.khoa) rows.push({ cls: 'khoa', label: 'Phi Khoa', text: tgt.khoa });
          if ((bpHoaFilter === 'all' || bpHoaFilter === 'ky') && tgt.ky) rows.push({ cls: 'ky', label: 'Phi Kỵ', text: tgt.ky });
          if ((bpHoaFilter === 'all' || bpHoaFilter === 'tu_hoa') && tgt.tuHoa) rows.push({ cls: 'tu_hoa', label: 'Tự Hóa', text: tgt.tuHoa });
          if (rows.length === 0) return;

          const targetShort = BP_PALACE_BY_ID[tgt.targetId] ? BP_PALACE_BY_ID[tgt.targetId].shortName : tgt.targetName;
          const jumpQ = isSelf
            ? (selected.shortName + ' tự hóa')
            : (selected.shortName + ' phi ' + (bpHoaFilter === 'loc' ? 'lộc' : (bpHoaFilter === 'quyen' ? 'quyền' : (bpHoaFilter === 'khoa' ? 'khoa' : (bpHoaFilter === 'ky' ? 'kỵ' : '')))) + ' vào ' + targetShort).replace(/\s+/g, ' ').trim();

          html += '<div class="tvdict-bp-target-card' + (isSelf ? ' is-self' : '') + '">' +
            '<div class="tvdict-bp-target-head">' +
              '<span>' + escapeHtml(selected.shortName) + ' → ' + escapeHtml(tgt.targetName) + (isSelf ? ' <span class="tvdict-bp-hoa-pill hoa-tu_hoa">Tự Hóa Bản Cung</span>' : '') + '</span>' +
              '<button type="button" class="tvdict-bp-jump-btn" data-bp-jump-search="' + escapeHtml(jumpQ) + '">Tra sâu</button>' +
            '</div>' +
            '<div class="tvdict-bp-hoa-list">' +
              rows.map(function (rw) {
                return '<div class="tvdict-bp-hoa-row hoa-' + rw.cls + '"><span class="tvdict-bp-hoa-pill hoa-' + rw.cls + '">' + escapeHtml(rw.label) + '</span>' + escapeHtml(rw.text) + '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        });
        html += '</div>';
      }

      container.innerHTML = html;
    }

    function bindBacPhaiInputEvents() {
      const bpInp = res.querySelector('#tvdict-bp-input');
      const bpClear = res.querySelector('#tvdict-bp-clear');
      if (!bpInp || bpInp.dataset.bound === '1') return;
      bpInp.dataset.bound = '1';

      bpInp.addEventListener('compositionstart', function () {
        bpIsComposing = true;
        if (bpDebounceTimer) { clearTimeout(bpDebounceTimer); bpDebounceTimer = null; }
      });
      bpInp.addEventListener('compositionupdate', function () {
        bpIsComposing = true;
        if (bpDebounceTimer) { clearTimeout(bpDebounceTimer); bpDebounceTimer = null; }
      });
      bpInp.addEventListener('compositionend', function () {
        bpIsComposing = false;
        bpQuery = bpInp.value.trim();
        bpVisibleLimit = 20;
        if (bpDebounceTimer) clearTimeout(bpDebounceTimer);
        bpDebounceTimer = setTimeout(renderBacPhaiSearchResults, 140);
      });
      bpInp.addEventListener('blur', function () { bpIsComposing = false; });
      bpInp.addEventListener('input', function (e) {
        if (e && (e.isComposing === false || e.inputType === 'insertFromPaste')) bpIsComposing = false;
        if (bpIsComposing || (e && e.isComposing)) return;
        bpQuery = bpInp.value.trim();
        bpVisibleLimit = 20;
        if (bpDebounceTimer) clearTimeout(bpDebounceTimer);
        bpDebounceTimer = setTimeout(renderBacPhaiSearchResults, 150);
      });
      bpInp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          if (bpIsComposing || e.isComposing) return;
          e.preventDefault();
          if (bpDebounceTimer) { clearTimeout(bpDebounceTimer); bpDebounceTimer = null; }
          bpQuery = bpInp.value.trim();
          bpVisibleLimit = 20;
          renderBacPhaiSearchResults();
        }
      });

      if (bpClear) {
        bpClear.addEventListener('click', function () {
          if (bpDebounceTimer) { clearTimeout(bpDebounceTimer); bpDebounceTimer = null; }
          bpIsComposing = false;
          bpQuery = '';
          bpSchool = 'all';
          bpVisibleLimit = 20;
          bpInp.value = '';
          renderBacPhaiSearchResults();
          try { bpInp.focus(); } catch (e) {}
        });
      }
    }

    function renderBacPhaiView() {
      res.style.display = 'block';
      const quickChips = [
        'Tự hóa lộc',
        'Mệnh phi lộc vào Phu Thê',
        'Ly tâm tự hóa',
        'Hướng tâm tự hóa',
        'Lộc chuyển Kỵ',
        'Tật Ách phi Kỵ'
      ];

      // Dựng khung giao diện Bắc Phái (chỉ dựng lại khi chuyển tab con hoặc chưa có shell)
      const existingView = res.querySelector('.tvdict-bp-panel');
      if (!existingView || existingView.dataset.bpView !== bpView) {
        let bodyHtml = '';
        if (bpView === 'search') {
          bodyHtml =
            '<div class="tvdict-bp-search-row">' +
              '<input type="text" id="tvdict-bp-input" autocomplete="off" spellcheck="false" ' +
                     'aria-label="Tra cứu kiến thức Khâm Thiên Tứ Hóa và Phi Tinh Lương Phái" ' +
                     'value="' + escapeHtml(bpQuery) + '" ' +
                     'placeholder="Tra Khâm Thiên &amp; Phi Tinh... VD: Tự hóa lộc, Mệnh phi lộc vào phu thê, Lộc chuyển Kỵ...">' +
              '<button type="button" id="tvdict-bp-clear" aria-label="Xóa từ khóa Bắc Phái"><i class="fas fa-times" aria-hidden="true"></i> Xóa</button>' +
            '</div>' +
            '<div class="tvdict-bp-chips">' +
              '<span class="tvdict-qlabel">⚡ Tra nhanh:</span>' +
              quickChips.map(function (ch) {
                return '<button type="button" class="tvdict-bp-chip" data-bp-q="' + escapeHtml(ch) + '">' + escapeHtml(ch) + '</button>';
              }).join('') +
            '</div>' +
            '<div id="tvdict-bp-search-output"></div>';
        } else {
          bodyHtml = '<div id="tvdict-bp-body"></div>';
        }

        res.innerHTML =
          '<div class="tvdict-bp-panel" data-bp-view="' + bpView + '">' +
            '<div class="tvdict-bp-head">' +
              '<div class="tvdict-bp-title"><i class="fas fa-compass" aria-hidden="true"></i> TỪ ĐIỂN BẮC PHÁI</div>' +
              '<span class="tvdict-bp-subtitle-badge">Gồm kiến thức Khâm Thiên Tứ Hóa &amp; Phi Tinh Lương Phái</span>' +
            '</div>' +
            '<div class="tvdict-bp-subtabs" role="tablist" aria-label="Chế độ xem Từ Điển Bắc Phái">' +
              '<button type="button" class="tvdict-bp-subtab' + (bpView === 'search' ? ' on' : '') + '" data-bp-view="search">🔍 Tra cứu Khâm Thiên &amp; Phi Tinh Lương Phái</button>' +
              '<button type="button" class="tvdict-bp-subtab' + (bpView === 'palaces12' ? ' on' : '') + '" data-bp-view="palaces12">🏛️ 1 chiều nữa — Phi Hóa Cơ Bản 12 Cung</button>' +
            '</div>' +
            bodyHtml +
          '</div>';
      }

      if (bpView === 'search') {
        bindBacPhaiInputEvents();
        renderBacPhaiSearchResults();
      } else {
        renderBacPhaiPalaces12();
      }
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
          if (isModeAllowed('s')) {
            triggerImmediateQuery(qStar);
            box.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (mode === 'b') {
            const v = document.getElementById('tvdict-view');
            const normTarget = foldVN(qStar);
            const items = DATA_RECORDS.filter(function (r) {
              return r.source === 'Từ điển Bửu Đình' && foldVN(r.headword) === normTarget;
            });
            if (v && items.length > 0) {
              v.innerHTML = items.map(function (r) {
                return (
                  '<article class="tvdict-item-card">' +
                    '<div class="tvdict-card-head"><div class="tvdict-card-title">📘 ' + escapeHtml(r.headword) + '</div></div>' +
                    '<div class="tvdict-card-body">' + renderParagraphListHtml(r.paragraphs, null, false) + '</div>' +
                  '</article>'
                );
              }).join('');
              v.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          } else if (mode === 't' && ensureIndexed()) {
            const sd = executeTwoWaySearch(qStar);
            lastSearchData = sd;
            const backBtn = '<div style="margin-bottom:12px;"><button type="button" class="tvdict-hlbtn" id="tvdict-back-to-stars">← Quay lại Chọn Nhanh Theo Sao</button></div>';
            renderFilteredView();
            res.insertAdjacentHTML('afterbegin', backBtn);
            box.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        return;
      }

      if (btn.id === 'tvdict-back-to-stars') {
        if (isModeAllowed('t')) renderAllStars();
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

      // Tương tác bên trong tab Từ Điển Bắc Phái
      if (btn.dataset.bpView) {
        bpView = btn.dataset.bpView === 'palaces12' ? 'palaces12' : 'search';
        renderBacPhaiView();
        return;
      }

      if (btn.dataset.bpQ !== undefined) {
        bpView = 'search';
        bpQuery = btn.dataset.bpQ;
        bpVisibleLimit = 20;
        const bpInp = res.querySelector('#tvdict-bp-input');
        if (bpInp) bpInp.value = bpQuery;
        renderBacPhaiSearchResults();
        return;
      }

      if (btn.dataset.bpSchool) {
        bpSchool = btn.dataset.bpSchool;
        bpVisibleLimit = 20;
        renderBacPhaiSearchResults();
        return;
      }

      if (btn.id === 'tvdict-bp-load-more') {
        bpVisibleLimit += PAGE_SIZE;
        renderBacPhaiSearchResults();
        return;
      }

      if (btn.classList.contains('tvdict-bp-toggle-btn') && btn.dataset.bpCardIdx !== undefined) {
        const idx = parseInt(btn.dataset.bpCardIdx, 10);
        const item = currentBpResults[idx];
        const bodyEl = document.getElementById('tvdict-bp-body-' + idx);
        if (item && bodyEl) {
          const r = item.record;
          const expanded = btn.dataset.expanded === '1';
          if (expanded) {
            bodyEl.innerHTML = item.shownParagraphsHtml.map(function (htmlStr) {
              return '<p class="tvdict-para">' + htmlStr + '</p>';
            }).join('');
            btn.dataset.expanded = '0';
            btn.textContent = 'Xem đầy đủ toàn văn (' + r.paragraphs.length + ' đoạn) ▾';
          } else {
            bodyEl.innerHTML = renderParagraphListHtml(r.paragraphs, item.highlightTerms, item.hasDiacritics);
            btn.dataset.expanded = '1';
            btn.textContent = 'Thu gọn ▴';
          }
        }
        return;
      }

      if (btn.dataset.bpPalace) {
        bpPalaceId = btn.dataset.bpPalace;
        renderBacPhaiPalaces12();
        return;
      }

      if (btn.dataset.bpHoa) {
        bpHoaFilter = btn.dataset.bpHoa;
        renderBacPhaiPalaces12();
        return;
      }

      if (btn.dataset.bpJumpSearch) {
        bpView = 'search';
        bpQuery = btn.dataset.bpJumpSearch;
        bpSchool = 'all';
        bpVisibleLimit = 20;
        renderBacPhaiView();
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    });

    global.addEventListener('tvdict:data-ready', function () {
      ensureIndexed();
      if (mode === 's' && isModeAllowed('s') && inp.value.trim()) renderSearch();
      else if (mode === 'b' && isModeAllowed('b')) renderBrowse();
      else if (mode === 't' && isModeAllowed('t')) renderAllStars();
    });

    global.addEventListener('tvdict:bacphai-ready', function () {
      ensureBacPhaiIndexed();
      if (mode === 'bp' && isModeAllowed('bp')) renderBacPhaiView();
    });

    if (enableVaultSearch) {
      bindVaultAuthListener();
      global.addEventListener('tvdict:vault-ready', function () {
        bindVaultAuthListener();
        if (mode === 's' && isModeAllowed('s') && inp.value.trim().length >= 2) {
          renderSearch();
        }
      });
    }

    global.addEventListener('vqv:auth-session', function (e) {
      if (e && e.detail && Array.isArray(e.detail.dictTabs)) {
        applyAllowedDictTabs(e.detail.dictTabs, e.detail.dictTabTiers);
      }
    });
    global.addEventListener('storage', function (e) {
      if (e && (e.key === 'vqv_auth_sync' || e.key === 'vqv_restricted_auth_sync')) {
        refreshAllowedDictTabs();
      }
    });
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && box.isConnected) {
          refreshAllowedDictTabs();
        }
      });
    }

    activeBoxControls = { box, inp, triggerImmediateQuery, refreshAllowedTabs: refreshAllowedDictTabs };
    if (typeof window !== 'undefined' && window.location && window.location.protocol !== 'file:') {
      const cachedTabs =
        global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getDictTabs === 'function'
          ? global.VQV_AUTH_LOCK.getDictTabs()
          : null;
      const cachedTiers =
        global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.getDictTabTiers === 'function'
          ? global.VQV_AUTH_LOCK.getDictTabTiers()
          : null;
      if (Array.isArray(cachedTabs)) {
        applyAllowedDictTabs(cachedTabs, cachedTiers);
      } else {
        box.classList.add('tvdict-acl-pending');
      }
      refreshAllowedDictTabs();
    }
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
    searchBacPhai: executeBacPhaiSearch,
    ensureDataLoaded: ensureDataLoaded,
    ensureBacPhaiDataLoaded: ensureBacPhaiDataLoaded,
    refreshAllowedTabs: function () {
      if (activeBoxControls && typeof activeBoxControls.refreshAllowedTabs === 'function') {
        return activeBoxControls.refreshAllowedTabs();
      }
      return Promise.resolve(null);
    }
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
