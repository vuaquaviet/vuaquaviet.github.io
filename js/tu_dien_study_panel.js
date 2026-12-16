/* ==========================================================================
 * VQV_STUDY_PANEL — Cột bên phải học kiến thức Tử Vi (Cung & Sao lẻ) cho /tu-dien-tu-vi
 * - Thay thế hoàn toàn các block luận đoán cá nhân hóa ở cột phải trên /tu-dien-tu-vi
 * - Luôn giữ hộp Ghi chú ở hàng đầu tiên + Nút gạt Nam Phái / Bắc Phái
 * - Tự động rút gọn thẻ Từ Điển & dàn 2 cột xuống #pa5-right-overflow-wide khi vượt đáy lá số
 * Pure Vanilla JS (defer-safe, 0 dependency ngoài)
 * ========================================================================== */
(function (global) {
  'use strict';

  var activeSchool = 'nam'; // 'nam' | 'bac'
  var lastState = { R: null, palaceIdx: 0, selectedStar: null };
  var comboExpanded = false;
  var hamSoExpanded = false;
  var expandedDictIds = Object.create(null);

  var isBalancingOverflow = false;
  var overflowBalanceRaf = 0;
  var resizeObserverWired = false;
  var lastMeasuredLeftH = 0;
  var lastMeasuredRightH = 0;

  // -------------------------------------------------------------------------
  // 1. HELPERS & STAR NORMALIZATION
  // -------------------------------------------------------------------------
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function m12(n) {
    return ((n % 12) + 12) % 12;
  }

  function truncateAtWord(str, maxLen) {
    var s = String(str || '').trim();
    if (s.length <= maxLen) return s;
    var cut = s.slice(0, maxLen);
    var sp = cut.lastIndexOf(' ');
    if (sp > Math.floor(maxLen * 0.6)) cut = cut.slice(0, sp);
    return cut.replace(/[.,;:\s]+$/, '') + '…';
  }

  var PALACE_ID_MAP = {
    'Mệnh': 'menh',
    'Phụ Mẫu': 'phu_mau',
    'Phúc Đức': 'phuc_duc',
    'Điền Trạch': 'dien_trach',
    'Quan Lộc': 'quan_loc',
    'Nô Bộc': 'no_boc',
    'Thiên Di': 'thien_di',
    'Tật Ách': 'tat_ach',
    'Tài Bạch': 'tai_bach',
    'Tử Tức': 'tu_tuc',
    'Phu Thê': 'phu_the',
    'Huynh Đệ': 'huynh_de'
  };

  var STAR_ALIAS_TO_CANONICAL = {
    'Tả Phù': 'Tả Phụ',
    'Thiên Riêu': 'Thiên Diêu',
    'Tràng Sinh': 'Trường Sinh',
    'Thiên Hỉ': 'Thiên Hỷ',
    'Bác Sỹ': 'Bác Sĩ',
    'Lực Sỹ': 'Lực Sĩ',
    'Phượng Cát': 'Phượng Các',
    'Thiên Không(BĐ)': 'Địa Không',
    'Thiên Không (BĐ)': 'Địa Không',
    'Văn Tinh': 'Lưu Niên Văn Tinh',
    'Quý Nhân': 'Thiên Khôi'
  };

  var DICT_SEARCH_ALIASES = {
    'Tả Phụ': ['Tả Phụ', 'Tả Phù'],
    'Tả Phù': ['Tả Phù', 'Tả Phụ'],
    'Thiên Diêu': ['Thiên Diêu', 'Thiên Riêu'],
    'Thiên Riêu': ['Thiên Riêu', 'Thiên Diêu'],
    'Trường Sinh': ['Trường Sinh', 'Tràng Sinh'],
    'Tràng Sinh': ['Tràng Sinh', 'Trường Sinh'],
    'Thiên Hỷ': ['Thiên Hỷ', 'Thiên Hỉ'],
    'Bác Sĩ': ['Bác Sĩ', 'Bác Sỹ'],
    'Phượng Các': ['Phượng Các', 'Phượng Cát'],
    'Lưu Niên Văn Tinh': ['Lưu Niên Văn Tinh', 'Văn Tinh'],
    'Quan Phù': ['Quan Phù', 'Quan Phủ'],
    'Quan Phủ': ['Quan Phủ', 'Quan Phù']
  };

  var BRIGHT_MAP = {
    'Tử Vi': [1, 2, 3, 1, 3, 1, 4, 2, 3, 1, 2, 1],
    'Thiên Cơ': [2, 2, 3, 4, 0, 3, 4, 2, 3, 4, 0, 3],
    'Thái Dương': [0, 0, 3, 3, 3, 4, 4, 2, 2, 1, 0, 0],
    'Vũ Khúc': [3, 4, 2, 1, 4, 1, 3, 4, 2, 1, 4, 1],
    'Thiên Đồng': [3, 0, 2, 4, 1, 1, 2, 0, 1, 4, 0, 3],
    'Liêm Trinh': [1, 4, 2, 0, 2, 3, 1, 4, 2, 0, 2, 3],
    'Thiên Phủ': [4, 4, 3, 1, 4, 1, 3, 4, 3, 1, 4, 2],
    'Thái Âm': [3, 2, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4],
    'Tham Lang': [0, 3, 1, 0, 4, 0, 0, 3, 1, 0, 4, 0],
    'Cự Môn': [3, 0, 3, 4, 0, 0, 3, 0, 3, 4, 1, 3],
    'Thiên Tướng': [3, 4, 3, 0, 3, 1, 3, 4, 3, 0, 3, 1],
    'Thiên Lương': [3, 3, 4, 4, 3, 0, 4, 3, 0, 4, 0, 0],
    'Thất Sát': [3, 4, 4, 0, 1, 0, 3, 4, 4, 0, 1, 0],
    'Phá Quân': [3, 3, 0, 1, 4, 0, 3, 3, 0, 1, 4, 0]
  };
  var BRIGHT_NAMES = ['Hãm địa', 'Bình hòa', 'Đắc địa', 'Vượng địa', 'Miếu địa'];

  function normalizeStarInfo(rawName) {
    var cleanRaw = String(rawName || '').trim();
    cleanRaw = cleanRaw.replace(/\s*\((?:M|V|Đ|B|H|Lộc|Quyền|Khoa|Kỵ|A|B|C|D)\)\s*$/i, '').trim();
    var isLuu = /^L\./i.test(cleanRaw);
    var withoutLuu = isLuu ? cleanRaw.replace(/^L\./i, '').trim() : cleanRaw;
    var canonical = STAR_ALIAS_TO_CANONICAL[withoutLuu] || withoutLuu;
    var dictNames = DICT_SEARCH_ALIASES[canonical] || DICT_SEARCH_ALIASES[withoutLuu] || [canonical];
    if (dictNames.indexOf(withoutLuu) === -1) dictNames = dictNames.concat([withoutLuu]);
    return {
      rawName: String(rawName || '').trim(),
      cleanRaw: cleanRaw,
      withoutLuu: withoutLuu,
      canonical: canonical,
      isLuu: isLuu,
      dictNames: dictNames
    };
  }

  function findStudyPalace(cungKey) {
    var data = global.TV_STUDY_DATA;
    if (!data || !Array.isArray(data.palaces12)) return null;
    var targetId = PALACE_ID_MAP[cungKey] || '';
    var targetFold = foldVN(cungKey);
    for (var i = 0; i < data.palaces12.length; i++) {
      var p = data.palaces12[i];
      if (!p) continue;
      if ((targetId && p.id === targetId) || foldVN(p.name) === targetFold || foldVN(p.label) === ('cung ' + targetFold)) {
        return p;
      }
    }
    return null;
  }

  function findStudyStar(starMeta) {
    var data = global.TV_STUDY_DATA;
    if (!data || !data.stars || typeof data.stars !== 'object') return null;
    var stars = data.stars;
    var candidates = [starMeta.cleanRaw, starMeta.rawName, starMeta.canonical, starMeta.withoutLuu];
    for (var i = 0; i < candidates.length; i++) {
      var k = candidates[i];
      if (k && stars[k]) return stars[k];
    }
    var wantFold = foldVN(starMeta.canonical);
    var keys = Object.keys(stars);
    for (var j = 0; j < keys.length; j++) {
      var st = stars[keys[j]];
      if (!st) continue;
      if (foldVN(keys[j]) === wantFold || foldVN(st.name) === wantFold) return st;
      if (Array.isArray(st.aliases)) {
        for (var a = 0; a < st.aliases.length; a++) {
          if (foldVN(st.aliases[a]) === wantFold) return st;
        }
      }
    }
    return null;
  }

  function collectFullDictKnowledge(starMeta, studyStar) {
    var searchNames = starMeta.dictNames.slice();
    if (studyStar) {
      if (Array.isArray(studyStar.dictHeadwords)) {
        studyStar.dictHeadwords.forEach(function (hw) {
          if (hw && searchNames.indexOf(hw) === -1) searchNames.push(hw);
        });
      }
      if (Array.isArray(studyStar.aliases)) {
        studyStar.aliases.forEach(function (al) {
          var cleanAl = String(al || '').replace(/^L\./i, '').trim();
          if (cleanAl && searchNames.indexOf(cleanAl) === -1) searchNames.push(cleanAl);
        });
      }
    }
    var searchFolds = {};
    searchNames.forEach(function (n) {
      var f = foldVN(n);
      if (f) searchFolds[f] = true;
    });

    var hamSoProfile = null;
    var hsMap = global.HAM_SO_STARS || {};
    for (var i = 0; i < searchNames.length; i++) {
      if (hsMap[searchNames[i]]) {
        hamSoProfile = hsMap[searchNames[i]];
        break;
      }
    }
    if (!hamSoProfile) {
      var hsKeys = Object.keys(hsMap);
      for (var j = 0; j < hsKeys.length; j++) {
        if (searchFolds[foldVN(hsKeys[j])]) {
          hamSoProfile = hsMap[hsKeys[j]];
          break;
        }
      }
    }

    var rawDict = Array.isArray(global.TU_DIEN_DATA) ? global.TU_DIEN_DATA : [];
    var primaryEntries = [];
    var relatedEntries = [];
    var seenIds = {};

    for (var idx = 0; idx < rawDict.length; idx++) {
      var r = rawDict[idx];
      if (!r) continue;
      var rid = r.id || ('rec-' + idx);
      if (seenIds[rid]) continue;

      var hwFold = foldVN(r.headword || '');
      var pStars = Array.isArray(r.primaryStars) ? r.primaryStars : (r.primaryStar ? [r.primaryStar] : []);
      var allStars = Array.isArray(r.stars) ? r.stars : [];

      var isPrimaryHit = Boolean(searchFolds[hwFold]) || pStars.some(function (s) { return !!searchFolds[foldVN(s)]; });
      var isTagHit = allStars.some(function (s) { return !!searchFolds[foldVN(s)]; });

      if (!isPrimaryHit && !isTagHit) continue;
      seenIds[rid] = true;

      var paras = Array.isArray(r.paragraphs) && r.paragraphs.length
        ? r.paragraphs
        : (r.text ? String(r.text).split(/\n\n+/).filter(Boolean) : []);
      if (!paras.length) continue;

      var item = {
        id: rid,
        headword: r.headword || starMeta.canonical,
        source: r.source || 'Từ điển Tử Vi',
        van: r.van || '',
        kind: r.kind || 'glossary',
        paragraphs: paras,
        isPrimary: isPrimaryHit
      };

      if (isPrimaryHit || r.kind === 'core') {
        primaryEntries.push(item);
      } else {
        relatedEntries.push(item);
      }
    }

    var kindRank = { core: 0, cung: 1, combo: 2, glossary: 3 };
    relatedEntries.sort(function (a, b) {
      var ra = kindRank[a.kind] !== undefined ? kindRank[a.kind] : 9;
      var rb = kindRank[b.kind] !== undefined ? kindRank[b.kind] : 9;
      if (ra !== rb) return ra - rb;
      return a.headword.length - b.headword.length;
    });

    return {
      hamSoProfile: hamSoProfile,
      primaryEntries: primaryEntries,
      relatedEntries: relatedEntries
    };
  }

  function findStarsInChartTptc(R, palaceIdx) {
    var set = {};
    if (!R || !Array.isArray(R.cells) || R.cells.length !== 12) return set;
    var indices = [m12(palaceIdx), m12(palaceIdx + 4), m12(palaceIdx + 8), m12(palaceIdx + 6)];
    indices.forEach(function (idx) {
      var cell = R.cells[idx];
      if (!cell) return;
      (cell.chinh || []).concat(cell.phu || [], cell.luu || []).forEach(function (st) {
        var meta = normalizeStarInfo(st);
        set[foldVN(meta.canonical)] = idx === m12(palaceIdx) ? 'Bản cung' : (idx === m12(palaceIdx + 6) ? 'Xung chiếu' : 'Tam hợp');
        set[foldVN(meta.withoutLuu)] = set[foldVN(meta.canonical)];
      });
      if (cell.tuan) set[foldVN('Tuần')] = idx === m12(palaceIdx) ? 'Bản cung' : 'Tam phương tứ chính';
      if (cell.triet) set[foldVN('Triệt')] = idx === m12(palaceIdx) ? 'Bản cung' : 'Tam phương tứ chính';
    });
    return set;
  }

  // -------------------------------------------------------------------------
  // 2. CSS STYLES (LIGHT & DARK MODE + 2-COLUMN OVERFLOW GRID + RESPONSIVE)
  // -------------------------------------------------------------------------
  function injectStudyStyles() {
    if (typeof document === 'undefined' || document.getElementById('pa5-study-styles')) return;
    var st = document.createElement('style');
    st.id = 'pa5-study-styles';
    st.textContent = `
/* Ẩn các block luận đoán cá nhân hóa trên /tu-dien-tu-vi, giữ #pa5-right-overflow-wide để tự dàn 2 cột */
body[data-study-mode="1"] #pa5-detail-wide,
body[data-study-mode="1"] #pa5-detail-panel .pa5-scope-switch--head,
body[data-study-mode="1"] #pa5-detail-panel #pa5-star-detail-card,
body[data-study-mode="1"] #pa5-detail-panel #pa5-detail-hook,
body[data-study-mode="1"] #pa5-detail-panel #pa5-detail-schools,
body[data-study-mode="1"] #pa5-detail-panel #pa5-personality-box,
body[data-study-mode="1"] #pa5-detail-panel #pa5-detail-bullets,
body[data-study-mode="1"] #pa5-detail-panel #pa5-detail-more-bar {
  display: none !important;
}
body[data-study-mode="1"] #pa5-detail-panel {
  border-color: #D4AF37 !important;
}
body[data-study-mode="1"] #pa5-detail-panel .pa5-detail-body {
  padding: 13px 15px !important;
  max-height: none !important;
  overflow: visible !important;
}
#pa5-study-root {
  display: flex;
  flex-direction: column;
  gap: 11px;
  color: #1E293B;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  word-break: break-word;
}
#pa5-study-root *,
#pa5-right-overflow-wide.is-study-overflow * { box-sizing: border-box; }

/* Hộp Ghi chú cố định hàng đầu tiên bên cột phải */
.pa5-study-note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 13px;
  background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
  border: 1.5px solid #D97706;
  border-left: 4.5px solid #B45309;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 1.58;
  color: #451A03;
}
.pa5-study-note-icon {
  font-size: 16px;
  line-height: 1.3;
  flex-shrink: 0;
}
.pa5-study-note-text strong { color: #78350F; font-weight: 800; }
.pa5-study-note-text a {
  color: #065F46;
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.pa5-study-note-text a:hover { color: #047857; }

/* Nút gạt Nam Phái / Bắc Phái */
.pa5-study-school-box {
  background: #F8FAFC;
  border: 1px solid #CBD5E1;
  border-radius: 9px;
  padding: 9px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.pa5-study-school-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.pa5-study-school-label {
  font-size: 12.5px;
  font-weight: 800;
  color: #334155;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
.pa5-study-toggle {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pa5-study-toggle-btn {
  min-height: 42px;
  padding: 8px 12px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.3;
  border: 1.5px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s;
}
.pa5-study-toggle-btn:hover { background: #FEF3C7; border-color: #C9922E; color: #064E3B; }
.pa5-study-toggle-btn.is-active[data-study-school="nam"],
.pa5-study-toggle-btn.is-active[data-study-school="bac"],
.pa5-study-toggle-btn.is-active {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%);
  color: #FEF3C7;
  border-color: #C9922E;
  box-shadow: 0 2px 6px rgba(6, 78, 59, 0.25);
}
.pa5-study-school-legend {
  font-size: 12.2px;
  line-height: 1.45;
  color: #475569;
}
.pa5-study-school-legend b { color: #0F172A; }

/* Thẻ nội dung học chính (Cung / Sao) */
.pa5-study-card {
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  border-radius: 10px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05);
}
.pa5-study-card.is-bac { border-top: 3.5px solid #2563EB; }
.pa5-study-card.is-nam { border-top: 3.5px solid #059669; }
.pa5-study-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid #E2E8F0;
}
.pa5-study-card-title {
  font-size: 16.5px;
  font-weight: 800;
  color: #0F172A;
  line-height: 1.32;
}
.pa5-study-back-btn {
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
.pa5-study-back-btn:hover { background: #FEF3C7; border-color: #C9922E; }
.pa5-study-badges { display: flex; flex-wrap: wrap; gap: 5px; }
.pa5-study-badge {
  display: inline-block;
  font-size: 11.8px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: #F1F5F9;
  color: #334155;
  border: 1px solid #CBD5E1;
}
.pa5-study-badge.is-school-nam { background: #ECFDF5; color: #065F46; border-color: #6EE7B7; }
.pa5-study-badge.is-school-bac { background: #EFF6FF; color: #1E40AF; border-color: #93C5FD; }
.pa5-study-summary {
  font-size: 14px;
  line-height: 1.62;
  color: #1E293B;
  background: #F8FAFC;
  padding: 9px 12px;
  border-radius: 8px;
  border-left: 3.5px solid #059669;
  margin: 0;
}
.pa5-study-card.is-bac .pa5-study-summary { border-left-color: #2563EB; }
.pa5-study-section { display: flex; flex-direction: column; gap: 6px; padding-top: 2px; }
.pa5-study-sec-title {
  font-size: 14px;
  font-weight: 800;
  color: #4A2B00;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.pa5-study-list {
  margin: 0;
  padding-left: 17px;
  font-size: 13.7px;
  line-height: 1.58;
  color: #1E293B;
}
.pa5-study-list li { margin-bottom: 4px; }
.pa5-study-list li:last-child { margin-bottom: 0; }
.pa5-study-para {
  margin: 0 0 6px 0;
  font-size: 13.8px;
  line-height: 1.6;
  color: #1E293B;
}
.pa5-study-para:last-child { margin-bottom: 0; }

/* Block có thể tràn sang 2 cột dưới đáy lá số */
.pa5-study-stars-box,
.pa5-study-overflow-block {
  background: #FFFDF7;
  border: 1px solid #E5B84D;
  border-radius: 9px;
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.pa5-study-overflow-block[data-study-block="combos"],
.pa5-study-overflow-block[data-study-block="canKy"] {
  background: #FFFFFF;
  border-color: #CBD5E1;
}
.pa5-study-overflow-block.is-in-overflow {
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);
  border-top: 3px solid #0F766E;
}
.pa5-study-overflow-block.is-overflow-span2 {
  grid-column: 1 / -1;
}
.pa5-study-star-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.pa5-study-star-chip {
  font-size: 12.8px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 9px;
  border: 1px solid #D9C382;
  background: #FFF8E7;
  color: #064E3B;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.pa5-study-star-chip:hover { background: #FEF3C7; border-color: #C9922E; color: #064E3B; }
.pa5-study-star-chip.is-chinh { background: #FEF3C7; border-color: #C9922E; color: #064E3B; }

/* Cần gặp / Kỵ gặp */
.pa5-study-ck-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}
.pa5-study-ck-box {
  border-radius: 8px;
  padding: 10px 11px;
  border: 1px solid #CBD5E1;
  background: #F8FAFC;
}
.pa5-study-ck-box.is-can { background: #ECFDF5; border-color: #6EE7B7; }
.pa5-study-ck-box.is-ky { background: #FEF2F2; border-color: #FCA5A5; }
.pa5-study-ck-head { font-size: 13.5px; font-weight: 800; margin-bottom: 6px; }
.pa5-study-ck-box.is-can .pa5-study-ck-head { color: #065F46; }
.pa5-study-ck-box.is-ky .pa5-study-ck-head { color: #991B1B; }
.pa5-study-ck-ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.pa5-study-ck-ul li {
  font-size: 13px;
  line-height: 1.5;
  color: #1E293B;
  padding-bottom: 4px;
  border-bottom: 1px dashed rgba(148, 163, 184, 0.45);
}
.pa5-study-ck-ul li:last-child { border-bottom: none; padding-bottom: 0; }
.pa5-study-hit-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 4px;
  background: #D1FAE5;
  color: #065F46;
  margin-left: 5px;
}

/* Bộ sao tốt / xấu (tự dàn 2 cột khi tràn xuống #pa5-right-overflow-wide) */
.pa5-study-combo-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 7px;
}
.is-overflow-span2 .pa5-study-combo-wrap {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.is-overflow-span2 .pa5-study-combo-wrap > :only-child,
.is-overflow-span2 .pa5-study-dict-grid > :only-child {
  grid-column: 1 / -1;
}
.pa5-study-combo-item {
  padding: 8px 10px;
  border-radius: 7px;
  font-size: 13.3px;
  line-height: 1.52;
  border: 1px solid #CBD5E1;
  background: #F8FAFC;
}
.pa5-study-combo-item.is-tot { background: #F0FDF4; border-color: #86EFAC; border-left: 3.5px solid #16A34A; }
.pa5-study-combo-item.is-xau { background: #FEF2F2; border-color: #FCA5A5; border-left: 3.5px solid #DC2626; }
.pa5-study-combo-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 4px;
  margin-right: 5px;
}
.pa5-study-combo-item.is-tot .pa5-study-combo-tag { background: #DCFCE7; color: #166534; }
.pa5-study-combo-item.is-xau .pa5-study-combo-tag { background: #FEE2E2; color: #991B1B; }

/* Kho Từ Điển rút gọn + tự dàn 2 cột khi tràn xuống #pa5-right-overflow-wide */
.pa5-study-dict-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 9px;
}
.is-overflow-span2 .pa5-study-dict-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
  align-items: start;
}
.pa5-study-dict-entry {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-left: 3.5px solid #B45309;
  border-radius: 7px;
  padding: 9px 11px;
}
.pa5-study-dict-entry-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  margin-bottom: 5px;
}
.pa5-study-dict-hw { font-size: 14px; font-weight: 800; color: #4A2B00; }
.pa5-study-dict-src {
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  background: #FEF3C7;
  color: #78350F;
  border: 1px solid #D97706;
}
.pa5-study-entry-toggle {
  margin-top: 5px;
  background: none;
  border: none;
  padding: 2px 0;
  color: #92400E;
  font-size: 12.6px;
  font-weight: 800;
  cursor: pointer;
}
.pa5-study-entry-toggle:hover { text-decoration: underline; color: #451A03; }
.pa5-study-more-btn {
  align-self: flex-start;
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
.pa5-study-more-btn:hover { background: #FEF3C7; border-color: #C9922E; }

/* DARK MODE — WCAG AA >= 4.5:1 */
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #pa5-study-root,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) #pa5-right-overflow-wide.is-study-overflow {
  color: #E2E8F0;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-note {
  background: #451A03 !important;
  border-color: #D97706 !important;
  color: #FEF3C7 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-note-text strong { color: #FDE68A !important; }
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-note-text a { color: #6EE7B7 !important; }
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-school-box,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-card,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-stars-box,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-overflow-block {
  background: #0F172A !important;
  border-color: #334155 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-card-title,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-sec-title,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-dict-hw,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-school-legend b,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-entry-toggle {
  color: #FDE68A !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-summary,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-dict-entry,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-combo-item,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-ck-box {
  background: #1E293B !important;
  border-color: #475569 !important;
  color: #E2E8F0 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-para,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-list,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-ck-ul li,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-school-legend,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-school-label {
  color: #CBD5E1 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle {
  background: transparent !important;
  border-color: transparent !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle-btn,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-back-btn,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-more-btn,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-star-chip {
  background: #FFF8E7 !important;
  color: #064E3B !important;
  border-color: #D9C382 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle-btn:hover,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-back-btn:hover,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-more-btn:hover,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-star-chip:hover,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-star-chip.is-chinh {
  background: #FEF3C7 !important;
  color: #064E3B !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle-btn.is-active,
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle-btn.is-active[data-study-school="nam"],
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-toggle-btn.is-active[data-study-school="bac"] {
  background: linear-gradient(135deg, #064E3B 0%, #0A5C46 100%) !important;
  color: #FEF3C7 !important;
  border-color: #C9922E !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-badge {
  background: #1E293B !important;
  color: #E2E8F0 !important;
  border-color: #475569 !important;
}
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-ck-box.is-can .pa5-study-ck-head { color: #6EE7B7 !important; }
:is(html.dark, html.vqv-dark, body.dark, body.vqv-dark, [data-theme="dark"], .dark-mode) .pa5-study-ck-box.is-ky .pa5-study-ck-head { color: #FCA5A5 !important; }

@media (max-width: 980px) {
  .is-overflow-span2 .pa5-study-combo-wrap,
  .is-overflow-span2 .pa5-study-dict-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 768px) {
  .pa5-study-ck-grid { grid-template-columns: 1fr; }
  .pa5-study-card { padding: 12px 12px; }
  .pa5-study-card-title { font-size: 16px; }
}
@media (max-width: 480px) {
  .pa5-study-note { padding: 10px 11px; font-size: 13px; }
  .pa5-study-toggle { width: 100%; }
  .pa5-study-toggle-btn { flex: 1 1 calc(50% - 4px); text-align: center; padding: 8px 12px; font-size: 13.5px; min-height: 42px; }
}
`;
    document.head.appendChild(st);
  }

  // -------------------------------------------------------------------------
  // 3. RENDERERS
  // -------------------------------------------------------------------------
  function renderNoteBoxHtml() {
    return (
      '<div class="pa5-study-note" data-study-block="note" role="note">' +
        '<span class="pa5-study-note-icon" aria-hidden="true">📌</span>' +
        '<div class="pa5-study-note-text">' +
          '<strong>Ghi chú:</strong> Cột bên phải trong mục này, dành cho kiến thức việc học từng sao lẻ và ý nghĩa từng cung, không phải bài luận. Nếu muốn đọc bài luận về lá số, hãy quay về ' +
          '<a href="/">Trang Chủ</a>, hoặc trang <a href="/noi-truyen">Nội Truyền</a> và <a href="/do-so-la-so">Độ Số Của Lá Số</a> (nếu bạn có Pass).' +
        '</div>' +
      '</div>'
    );
  }

  function renderSchoolToggleHtml() {
    var legendText = activeSchool === 'bac'
      ? '<b>Bắc Phái:</b> Khâm Thiên Tứ Hóa &amp; Phi Tinh Lương Phái (Lương Nhược Du)'
      : '<b>Nam Phái:</b> Nam Phái cũ, Nam Phái TK, Tử Vi Ứng Dụng Bửu Đình, Tử Vi Hiện Đại';
    return (
      '<div class="pa5-study-school-box" data-study-block="school">' +
        '<div class="pa5-study-school-top">' +
          '<span class="pa5-study-school-label">🧭 Góc nhìn học thuật:</span>' +
          '<div class="pa5-study-toggle" role="group" aria-label="Chuyển đổi góc nhìn Nam Phái và Bắc Phái">' +
            '<button type="button" class="pa5-study-toggle-btn' + (activeSchool === 'nam' ? ' is-active' : '') + '" data-study-school="nam">🏛️ Nam Phái</button>' +
            '<button type="button" class="pa5-study-toggle-btn' + (activeSchool === 'bac' ? ' is-active' : '') + '" data-study-school="bac">🧭 Bắc Phái</button>' +
          '</div>' +
        '</div>' +
        '<div class="pa5-study-school-legend">' + legendText + '</div>' +
      '</div>'
    );
  }

  function renderTextOrSections(block) {
    if (!block) return '';
    if (typeof block === 'string') {
      return block.split(/\n\n+/).filter(Boolean).map(function (p) {
        return '<p class="pa5-study-para">' + esc(p) + '</p>';
      }).join('');
    }
    if (Array.isArray(block)) {
      return block.map(function (p) {
        return '<p class="pa5-study-para">' + esc(p) + '</p>';
      }).join('');
    }
    var html = '';
    if (block.summary) {
      html += '<p class="pa5-study-summary">' + esc(block.summary) + '</p>';
    }
    if (Array.isArray(block.sections)) {
      block.sections.forEach(function (sec) {
        if (!sec) return;
        html += '<div class="pa5-study-section">';
        if (sec.title) html += '<div class="pa5-study-sec-title">🔹 ' + esc(sec.title) + '</div>';
        if (Array.isArray(sec.items) && sec.items.length) {
          html += '<ul class="pa5-study-list">' + sec.items.map(function (it) {
            return '<li>' + esc(it) + '</li>';
          }).join('') + '</ul>';
        } else if (sec.text) {
          html += '<p class="pa5-study-para">' + esc(sec.text) + '</p>';
        }
        html += '</div>';
      });
    }
    return html;
  }

  function renderPalaceStudyHtml(R, cell) {
    var cungKey = (cell && cell.cungKey) ? cell.cungKey : 'Mệnh';
    var pData = findStudyPalace(cungKey);
    var schoolLabel = activeSchool === 'bac' ? 'Bắc Phái (Khâm Thiên & Phi Tinh Lương Phái)' : 'Nam Phái (Cũ · TK · Bửu Đình · Hiện Đại)';
    var schoolBadgeCls = activeSchool === 'bac' ? 'is-school-bac' : 'is-school-nam';

    var bodyHtml = '';
    if (pData) {
      var block = activeSchool === 'bac' ? pData.bacPhai : pData.namPhai;
      bodyHtml = renderTextOrSections(block);
    } else {
      bodyHtml = '<p class="pa5-study-para">⏳ Đang nạp kiến thức học cung ' + esc(cungKey) + '...</p>';
    }

    var starsBoxHtml = '';
    if (cell) {
      var chips = [];
      (cell.chinh || []).forEach(function (st) {
        chips.push('<button type="button" class="pa5-study-star-chip is-chinh" data-study-star="' + esc(st) + '">★ ' + esc(st) + '</button>');
      });
      (cell.phu || []).forEach(function (st) {
        chips.push('<button type="button" class="pa5-study-star-chip" data-study-star="' + esc(st) + '">' + esc(st) + '</button>');
      });
      (cell.luu || []).forEach(function (st) {
        chips.push('<button type="button" class="pa5-study-star-chip" data-study-star="' + esc(st) + '">' + esc(st) + '</button>');
      });
      if (cell.ts) {
        chips.push('<button type="button" class="pa5-study-star-chip" data-study-star="' + esc(cell.ts) + '">' + esc(cell.ts) + '</button>');
      }
      if (cell.tuan) chips.push('<button type="button" class="pa5-study-star-chip" data-study-star="Tuần">Tuần</button>');
      if (cell.triet) chips.push('<button type="button" class="pa5-study-star-chip" data-study-star="Triệt">Triệt</button>');

      if (chips.length) {
        starsBoxHtml =
          '<div class="pa5-study-stars-box" data-study-block="stars">' +
            '<div class="pa5-study-sec-title">🌟 Nhấp vào sao trong Cung ' + esc(cungKey) + ' để học chi tiết từng sao:</div>' +
            '<div class="pa5-study-star-chips">' + chips.join('') + '</div>' +
          '</div>';
      }
    }

    var titleSub = pData && pData.plain ? (' — ' + pData.plain) : '';
    var diaChi = cell && cell.chi ? ('tại ' + cell.chi) : '';

    var mainHtml =
      '<article class="pa5-study-card ' + (activeSchool === 'bac' ? 'is-bac' : 'is-nam') + '" data-study-block="main">' +
        '<div class="pa5-study-card-head">' +
          '<div class="pa5-study-card-title">🏛️ Ý Nghĩa Cung ' + esc(cungKey) + esc(titleSub) + '</div>' +
          '<div class="pa5-study-badges">' +
            '<span class="pa5-study-badge ' + schoolBadgeCls + '">' + esc(schoolLabel) + '</span>' +
            (diaChi ? '<span class="pa5-study-badge">Vị trí: ' + esc(diaChi) + '</span>' : '') +
          '</div>' +
        '</div>' +
        bodyHtml +
      '</article>';

    return mainHtml + starsBoxHtml;
  }

  function renderDictEntryCardHtml(entry, badgeText) {
    var srcLbl = entry.source + (entry.van ? (' · Vần ' + entry.van) : '');
    var fullJoined = entry.paragraphs.join('\n\n');
    var isLong = entry.paragraphs.length > 1 || fullJoined.length > 200;
    var isOpen = Boolean(expandedDictIds[entry.id]);

    var bodyHtml = '';
    if (!isLong || isOpen) {
      bodyHtml = entry.paragraphs.map(function (p) {
        return '<p class="pa5-study-para">' + esc(p) + '</p>';
      }).join('');
    } else {
      bodyHtml = '<p class="pa5-study-para">' + esc(truncateAtWord(entry.paragraphs[0], 195)) + '</p>';
    }

    var toggleBtnHtml = isLong
      ? '<button type="button" class="pa5-study-entry-toggle" data-dict-toggle="' + esc(entry.id) + '">' +
          (isOpen ? 'Thu gọn ▴' : ('Xem đầy đủ (' + entry.paragraphs.length + ' đoạn) ▾')) +
        '</button>'
      : '';

    return (
      '<div class="pa5-study-dict-entry">' +
        '<div class="pa5-study-dict-entry-head">' +
          '<span class="pa5-study-dict-hw">' + badgeText + ' ' + esc(entry.headword) + '</span>' +
          '<span class="pa5-study-dict-src">' + esc(srcLbl) + '</span>' +
        '</div>' +
        bodyHtml +
        toggleBtnHtml +
      '</div>'
    );
  }

  function renderStarStudyHtml(R, cell, starState) {
    var starMeta = normalizeStarInfo(starState.rawName);
    var studyStar = findStudyStar(starMeta);
    var dictInfo = collectFullDictKnowledge(starMeta, studyStar);
    var fallbackInt = (global.VQV_STAR_INT && typeof global.VQV_STAR_INT.getStarDetail === 'function' && R)
      ? global.VQV_STAR_INT.getStarDetail(starMeta.withoutLuu, starState.palaceIdx, R, { viewMode: starState.viewMode || 'all_visual' })
      : null;

    var cungKey = (cell && cell.cungKey) ? cell.cungKey : 'Mệnh';
    var schoolLabel = activeSchool === 'bac' ? 'Bắc Phái (Khâm Thiên & Phi Tinh Lương Phái)' : 'Nam Phái (Cũ · TK · Bửu Đình · Hiện Đại)';
    var schoolBadgeCls = activeSchool === 'bac' ? 'is-school-bac' : 'is-school-nam';

    var badges = ['<span class="pa5-study-badge ' + schoolBadgeCls + '">' + esc(schoolLabel) + '</span>'];
    var nguHanh = (studyStar && studyStar.nguHanh) || (dictInfo.hamSoProfile && dictInfo.hamSoProfile.element) || (fallbackInt && fallbackInt.nguHanh) || '';
    var amDuong = (studyStar && studyStar.amDuong) || (fallbackInt && fallbackInt.amDuong) || '';
    var nhom = (studyStar && studyStar.nhom) || (dictInfo.hamSoProfile && dictInfo.hamSoProfile.category) || '';
    if (nguHanh) badges.push('<span class="pa5-study-badge">Ngũ hành: ' + esc(nguHanh) + '</span>');
    if (amDuong) badges.push('<span class="pa5-study-badge">' + esc(amDuong) + '</span>');
    if (nhom) badges.push('<span class="pa5-study-badge">' + esc(nhom) + '</span>');
    if (starMeta.isLuu) badges.push('<span class="pa5-study-badge">Sao Lưu niên (gốc: ' + esc(starMeta.canonical) + ')</span>');

    if (cell && BRIGHT_MAP[starMeta.canonical]) {
      var bVal = BRIGHT_MAP[starMeta.canonical][m12(cell.idx)];
      if (BRIGHT_NAMES[bVal]) badges.push('<span class="pa5-study-badge">Tại ' + esc(cell.chi) + ': ' + esc(BRIGHT_NAMES[bVal]) + '</span>');
    }

    // 1. Góc nhìn học thuật Nam Phái / Bắc Phái của sao
    var schoolViewHtml = '';
    if (studyStar) {
      var schoolContent = activeSchool === 'bac' ? studyStar.bacPhai : studyStar.namPhai;
      if (schoolContent) {
        schoolViewHtml =
          '<div class="pa5-study-section">' +
            '<div class="pa5-study-sec-title">🎓 Kiến thức học sao theo ' + (activeSchool === 'bac' ? 'Bắc Phái' : 'Nam Phái') + ':</div>' +
            '<div class="pa5-study-summary">' + renderTextOrSections(schoolContent) + '</div>' +
          '</div>';
      }
    } else if (fallbackInt && fallbackInt.coreMeaning) {
      schoolViewHtml =
        '<div class="pa5-study-section">' +
          '<div class="pa5-study-sec-title">🎓 Ý nghĩa cốt lõi sao:</div>' +
          '<p class="pa5-study-summary">' + esc(fallbackInt.coreMeaning) + '</p>' +
        '</div>';
    }

    // 2. Cần gặp sao nào / Kỵ gặp sao nào (block độc lập — tự tràn sang 2 cột nếu vượt đáy lá số)
    var tptcMap = findStarsInChartTptc(R, starState.palaceIdx);
    var canList = (studyStar && Array.isArray(studyStar.canGap) && studyStar.canGap.length)
      ? studyStar.canGap
      : (fallbackInt && Array.isArray(fallbackInt.canGap) ? fallbackInt.canGap : []);
    var kyList = (studyStar && Array.isArray(studyStar.kyGap) && studyStar.kyGap.length)
      ? studyStar.kyGap
      : (fallbackInt && Array.isArray(fallbackInt.kyGap) ? fallbackInt.kyGap : []);

    function renderCanKyItems(arr, emptyMsg) {
      if (!arr || !arr.length) return '<p class="pa5-study-para">' + esc(emptyMsg) + '</p>';
      return '<ul class="pa5-study-ck-ul">' + arr.map(function (it) {
        if (typeof it === 'string') return '<li>' + esc(it) + '</li>';
        var sName = it.star || it.name || '';
        var reason = it.reason || it.desc || '';
        var hitWhere = tptcMap[foldVN(sName)] || '';
        var hitTag = hitWhere ? ('<span class="pa5-study-hit-tag">✓ Có ở ' + esc(hitWhere) + '</span>') : '';
        return '<li><b>' + esc(sName) + '</b>' + hitTag + (reason ? (': ' + esc(reason)) : '') + '</li>';
      }).join('') + '</ul>';
    }

    var canKyBlockHtml =
      '<div class="pa5-study-overflow-block" data-study-block="canKy">' +
        '<div class="pa5-study-sec-title">⚖️ Tương tác sao khi học (Cần gặp &amp; Kỵ gặp):</div>' +
        '<div class="pa5-study-ck-grid">' +
          '<div class="pa5-study-ck-box is-can">' +
            '<div class="pa5-study-ck-head">✅ Cần gặp sao nào</div>' +
            renderCanKyItems(canList, 'Chủ yếu xét theo tính chất đồng cung và Tam phương tứ chính.') +
          '</div>' +
          '<div class="pa5-study-ck-box is-ky">' +
            '<div class="pa5-study-ck-head">⚠️ Kỵ gặp sao nào</div>' +
            renderCanKyItems(kyList, 'Tránh tụ hội nhiều sát bại tinh xung phá đồng thời.') +
          '</div>' +
        '</div>' +
      '</div>';

    var displayTitle = starMeta.isLuu ? (starMeta.rawName + ' (Sao gốc: ' + starMeta.canonical + ')') : starMeta.canonical;

    var mainHtml =
      '<article class="pa5-study-card ' + (activeSchool === 'bac' ? 'is-bac' : 'is-nam') + '" data-study-block="main">' +
        '<div class="pa5-study-card-head">' +
          '<div class="pa5-study-card-title">🌟 Sao ' + esc(displayTitle) + '</div>' +
          '<button type="button" class="pa5-study-back-btn" id="pa5-study-back-palace">← Về Cung ' + esc(cungKey) + '</button>' +
        '</div>' +
        '<div class="pa5-study-badges">' + badges.join('') + '</div>' +
        schoolViewHtml +
      '</article>';

    // 3. Các bộ sao tốt / xấu quan trọng (block độc lập — tự tràn sang 2 cột khi vượt đáy lá số)
    var comboItemsHtml = '';
    var boData = studyStar && studyStar.boSaoTotXau ? studyStar.boSaoTotXau : null;
    if (boData) {
      var totList = Array.isArray(boData.tot) ? boData.tot : [];
      var xauList = Array.isArray(boData.xau) ? boData.xau : [];
      totList.forEach(function (c) {
        comboItemsHtml += '<div class="pa5-study-combo-item is-tot"><span class="pa5-study-combo-tag">Bộ sao tốt</span><b>' + esc(c.name) + ':</b> ' + esc(c.desc || c.reason || '') + '</div>';
      });
      xauList.forEach(function (c) {
        comboItemsHtml += '<div class="pa5-study-combo-item is-xau"><span class="pa5-study-combo-tag">Bộ sao xấu</span><b>' + esc(c.name) + ':</b> ' + esc(c.desc || c.reason || '') + '</div>';
      });
    }
    if (!comboItemsHtml && dictInfo.hamSoProfile && Array.isArray(dictInfo.hamSoProfile.combinations) && dictInfo.hamSoProfile.combinations.length) {
      comboItemsHtml = '<div class="pa5-study-combo-item"><b>Các bộ sao thường đi cùng:</b> ' + esc(dictInfo.hamSoProfile.combinations.join(', ')) + '</div>';
    }

    var combosBlockHtml =
      '<div class="pa5-study-overflow-block" data-study-block="combos">' +
        '<div class="pa5-study-sec-title">🧩 Các bộ sao tốt / xấu quan trọng liên quan:</div>' +
        '<div class="pa5-study-combo-wrap">' +
          (comboItemsHtml || '<p class="pa5-study-para">Chưa ghi nhận bộ cách cục đặc thù riêng; xét phối hợp chung với Lục Cát và Lục Sát.</p>') +
        '</div>' +
      '</div>';

    // 4. Toàn bộ kiến thức từ kho Từ Điển (block độc lập — thẻ thu gọn mặc định + tự dàn 2 cột dưới lá số)
    var dictCardsHtml = '';
    var hs = dictInfo.hamSoProfile;
    if (hs) {
      var hsCoreFields = [
        ['Bản thể cốt lõi', hs.essence],
        ['Đặc tính & ý nghĩa', hs.nature],
        ['Tính cách & phong thái', hs.personality],
        ['Sự nghiệp & ngành nghề', hs.career]
      ].filter(function (pair) { return Boolean(pair[1]); });
      var hsExtraFields = [
        ['Cơ thể & tật ách', hs.anatomy],
        ['Vật dụng & phương tiện', hs.items],
        ['Thức ăn & đồ uống', hs.food],
        ['Tang lễ & nghi thức', hs.funeral]
      ].filter(function (pair) { return Boolean(pair[1]); });

      var shownFields = hamSoExpanded ? hsCoreFields.concat(hsExtraFields) : hsCoreFields.slice(0, 3);
      var hiddenHsCount = (hsCoreFields.length + hsExtraFields.length) - shownFields.length;
      if (shownFields.length) {
        dictCardsHtml +=
          '<div class="pa5-study-dict-entry">' +
            '<div class="pa5-study-dict-entry-head">' +
              '<span class="pa5-study-dict-hw">📘 Hồ sơ Từ Vi Hàm Số: ' + esc(hs.name || starMeta.canonical) + '</span>' +
              '<span class="pa5-study-dict-src">Tử Vi Hàm Số</span>' +
            '</div>' +
            '<ul class="pa5-study-list">' +
              shownFields.map(function (pair) {
                return '<li><b>' + esc(pair[0]) + ':</b> ' + esc(pair[1]) + '</li>';
              }).join('') +
            '</ul>' +
            ((hiddenHsCount > 0 || hamSoExpanded) && hsExtraFields.length > 0
              ? '<button type="button" class="pa5-study-entry-toggle" id="pa5-study-toggle-hamso">' +
                  (hamSoExpanded ? 'Thu gọn hồ sơ Hàm Số ▴' : ('Xem đầy đủ hồ sơ Hàm Số (+' + hiddenHsCount + ' mục) ▾')) +
                '</button>'
              : '') +
          '</div>';
      }
    }

    dictInfo.primaryEntries.forEach(function (entry) {
      dictCardsHtml += renderDictEntryCardHtml(entry, '📖');
    });

    var DEFAULT_RELATED_COUNT = 4;
    if (dictInfo.relatedEntries.length) {
      var visibleRelated = comboExpanded ? dictInfo.relatedEntries : dictInfo.relatedEntries.slice(0, DEFAULT_RELATED_COUNT);
      visibleRelated.forEach(function (entry) {
        dictCardsHtml += renderDictEntryCardHtml(entry, '🔗');
      });
    }

    var totalDictCount = (hs ? 1 : 0) + dictInfo.primaryEntries.length + dictInfo.relatedEntries.length;
    var moreRelatedBtnHtml = dictInfo.relatedEntries.length > DEFAULT_RELATED_COUNT
      ? '<button type="button" class="pa5-study-more-btn" id="pa5-study-toggle-related">' +
          (comboExpanded
            ? 'Thu gọn mục kết hợp ▴'
            : ('Xem thêm tất cả ' + (dictInfo.relatedEntries.length - DEFAULT_RELATED_COUNT) + ' mục kết hợp trong Từ Điển ▾')) +
        '</button>'
      : '';

    var dictBlockHtml =
      '<div class="pa5-study-overflow-block" data-study-block="dict">' +
        '<div class="pa5-study-sec-title">📚 Toàn bộ kiến thức từ kho Từ Điển (' + totalDictCount + ' mục · Bửu Đình &amp; Hàm Số):</div>' +
        '<div class="pa5-study-dict-grid">' +
          (dictCardsHtml || '<p class="pa5-study-para">⏳ Đang nạp mục từ tương ứng từ Từ Điển Tử Vi...</p>') +
        '</div>' +
        moreRelatedBtnHtml +
      '</div>';

    return mainHtml + canKyBlockHtml + combosBlockHtml + dictBlockHtml;
  }

  // -------------------------------------------------------------------------
  // 4. TỰ ĐỘNG DÀN 2 CỘT KHI VƯỢT ĐÁY LÁ SỐ (#pa5-right-overflow-wide)
  // -------------------------------------------------------------------------
  function balanceStudyOverflow() {
    if (typeof document === 'undefined' || isBalancingOverflow) return;
    var leftCol = document.getElementById('pa5-left-col');
    var rightPanel = document.getElementById('pa5-detail-panel');
    var root = document.getElementById('pa5-study-root');
    var overflowWide = document.getElementById('pa5-right-overflow-wide');
    if (!leftCol || !rightPanel || !root || !overflowWide) return;

    isBalancingOverflow = true;
    try {
      // 1. Đưa mọi block tràn về lại #pa5-study-root để đo chiều cao tự nhiên
      ['stars', 'canKy', 'combos', 'dict'].forEach(function (key) {
        var blk = overflowWide.querySelector('[data-study-block="' + key + '"]') ||
                  root.querySelector('[data-study-block="' + key + '"]');
        if (blk) {
          blk.classList.remove('is-in-overflow', 'is-overflow-span2');
          if (blk.parentNode !== root) root.appendChild(blk);
        }
      });
      overflowWide.innerHTML = '';
      overflowWide.hidden = true;
      overflowWide.classList.remove('is-single-col', 'is-study-overflow');

      if (global.innerWidth < 981) return;
      var leftH = leftCol.getBoundingClientRect().height;
      if (leftH < 200) return;

      var rightH = rightPanel.getBoundingClientRect().height;
      lastMeasuredLeftH = Math.round(leftH);
      lastMeasuredRightH = Math.round(rightH);
      if (rightH <= leftH + 24) return;

      // 2. Chuyển lần lượt từ dưới lên (dict -> combos -> canKy -> stars) sang #pa5-right-overflow-wide
      var moved = [];
      var candidates = ['dict', 'combos', 'canKy', 'stars'];
      for (var i = 0; i < candidates.length; i++) {
        var blk = root.querySelector('[data-study-block="' + candidates[i] + '"]');
        if (!blk) continue;
        overflowWide.insertBefore(blk, overflowWide.firstChild);
        blk.classList.add('is-in-overflow');
        moved.push({ key: candidates[i], el: blk });
        overflowWide.hidden = false;
        if (rightPanel.getBoundingClientRect().height <= leftH + 24) {
          break;
        }
      }

      if (moved.length === 0) {
        overflowWide.hidden = true;
        return;
      }

      // 3. Dàn 2 cột cân đối trên toàn chiều ngang dưới lá số
      overflowWide.classList.add('is-study-overflow');
      moved.forEach(function (m) {
        m.el.classList.add('is-overflow-span2');
      });
      lastMeasuredRightH = Math.round(rightPanel.getBoundingClientRect().height);
    } finally {
      isBalancingOverflow = false;
    }
  }

  function scheduleBalanceStudyOverflow() {
    if (overflowBalanceRaf) global.cancelAnimationFrame(overflowBalanceRaf);
    overflowBalanceRaf = global.requestAnimationFrame(function () {
      overflowBalanceRaf = 0;
      balanceStudyOverflow();
    });
  }

  function wireResizeObserver() {
    if (resizeObserverWired || typeof document === 'undefined') return;
    resizeObserverWired = true;
    global.addEventListener('resize', scheduleBalanceStudyOverflow);
    if (typeof global.ResizeObserver === 'function') {
      try {
        var leftCol = document.getElementById('pa5-left-col');
        var root = document.getElementById('pa5-study-root');
        var ro = new global.ResizeObserver(function () {
          if (isBalancingOverflow) return;
          var lNow = leftCol ? Math.round(leftCol.getBoundingClientRect().height) : 0;
          var rPanel = document.getElementById('pa5-detail-panel');
          var rNow = rPanel ? Math.round(rPanel.getBoundingClientRect().height) : 0;
          if (Math.abs(lNow - lastMeasuredLeftH) >= 8 || Math.abs(rNow - lastMeasuredRightH) >= 8) {
            scheduleBalanceStudyOverflow();
          }
        });
        if (leftCol) ro.observe(leftCol);
        if (root) ro.observe(root);
      } catch (e) {}
    }
  }

  // -------------------------------------------------------------------------
  // 5. MOUNT & EVENT ORCHESTRATION
  // -------------------------------------------------------------------------
  function ensureStudyRoot() {
    var detailPanel = document.getElementById('pa5-detail-panel');
    var detailBody = document.getElementById('pa5-detail-body') || detailPanel;
    if (!detailPanel || !detailBody) return null;

    var root = document.getElementById('pa5-study-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'pa5-study-root';
      detailBody.insertBefore(root, detailBody.firstChild);
    }
    return root;
  }

  function render(opts) {
    if (typeof document === 'undefined') return;
    injectStudyStyles();
    if (document.body) document.body.setAttribute('data-study-mode', '1');

    if (opts) {
      if (opts.R) lastState.R = opts.R;
      if (typeof opts.palaceIdx === 'number' && isFinite(opts.palaceIdx)) {
        lastState.palaceIdx = m12(opts.palaceIdx);
      }
      if ('selectedStar' in opts) {
        var prevName = lastState.selectedStar ? lastState.selectedStar.rawName : '';
        var nextName = opts.selectedStar ? opts.selectedStar.rawName : '';
        if (prevName !== nextName) {
          comboExpanded = false;
          hamSoExpanded = false;
          expandedDictIds = Object.create(null);
        }
        lastState.selectedStar = opts.selectedStar || null;
      }
    }

    var R = lastState.R || global.TV_R || null;
    var pIdx = lastState.palaceIdx;
    var cell = (R && Array.isArray(R.cells) && R.cells[pIdx]) ? R.cells[pIdx] : null;
    if (!cell && R && Array.isArray(R.cells)) {
      cell = R.cells.find(function (c) { return c && c.menh; }) || R.cells[0] || null;
      if (cell) pIdx = cell.idx;
    }

    var titleEl = document.getElementById('pa5-detail-title');
    if (titleEl) {
      if (lastState.selectedStar) {
        var stMeta = normalizeStarInfo(lastState.selectedStar.rawName);
        titleEl.textContent = '🌟 Học Kiến Thức Sao: ' + stMeta.canonical + (cell ? (' (Cung ' + cell.cungKey + ')') : '');
      } else {
        titleEl.textContent = '📚 Học Kiến Thức Cung ' + (cell ? cell.cungKey : 'Mệnh');
      }
    }

    var root = ensureStudyRoot();
    if (!root) return;

    // Xóa bản overflow cũ trước khi render mới để tránh sót DOM trùng id
    var overflowWide = document.getElementById('pa5-right-overflow-wide');
    if (overflowWide) {
      overflowWide.innerHTML = '';
      overflowWide.hidden = true;
    }

    var bodyHtml = lastState.selectedStar
      ? renderStarStudyHtml(R, cell, lastState.selectedStar)
      : renderPalaceStudyHtml(R, cell);

    root.innerHTML = renderNoteBoxHtml() + renderSchoolToggleHtml() + bodyHtml;
    wireResizeObserver();
    balanceStudyOverflow();
  }

  function handleStudyInteractionClick(e) {
    var schoolBtn = e.target.closest('[data-study-school]');
    if (schoolBtn) {
      activeSchool = schoolBtn.getAttribute('data-study-school') === 'bac' ? 'bac' : 'nam';
      render();
      return;
    }

    var backBtn = e.target.closest('#pa5-study-back-palace');
    if (backBtn) {
      if (typeof global.__pa5ClearSelectedStar === 'function') global.__pa5ClearSelectedStar();
      lastState.selectedStar = null;
      comboExpanded = false;
      hamSoExpanded = false;
      expandedDictIds = Object.create(null);
      document.querySelectorAll('#tv-board .tv-sname.pa5-star-selected').forEach(function (el) {
        el.classList.remove('pa5-star-selected');
      });
      render();
      return;
    }

    var starChip = e.target.closest('[data-study-star]');
    if (starChip) {
      var sName = starChip.getAttribute('data-study-star');
      var activeChip = document.querySelector('#tv-app .tv-chip.active');
      var vMode = activeChip ? activeChip.getAttribute('data-v') : 'all_visual';
      if (typeof global.__pa5SelectStar === 'function') {
        global.__pa5SelectStar(sName, lastState.palaceIdx, vMode);
      }
      lastState.selectedStar = { rawName: sName, palaceIdx: lastState.palaceIdx, viewMode: vMode };
      comboExpanded = false;
      hamSoExpanded = false;
      expandedDictIds = Object.create(null);
      document.querySelectorAll('#tv-board .tv-cell[data-idx="' + lastState.palaceIdx + '"] .tv-sname').forEach(function (el) {
        el.classList.toggle('pa5-star-selected', el.textContent.trim() === sName);
      });
      render();
      return;
    }

    var dictToggleBtn = e.target.closest('[data-dict-toggle]');
    if (dictToggleBtn) {
      var did = dictToggleBtn.getAttribute('data-dict-toggle');
      if (did) {
        expandedDictIds[did] = !expandedDictIds[did];
        render();
      }
      return;
    }

    if (e.target.closest('#pa5-study-toggle-hamso')) {
      hamSoExpanded = !hamSoExpanded;
      render();
      return;
    }

    if (e.target.closest('#pa5-study-toggle-related')) {
      comboExpanded = !comboExpanded;
      render();
      return;
    }
  }

  function bindGlobalEvents() {
    if (typeof document === 'undefined') return;
    var detailPanel = document.getElementById('pa5-detail-panel');
    if (detailPanel && detailPanel.dataset.studyBound !== '1') {
      detailPanel.dataset.studyBound = '1';
      detailPanel.addEventListener('click', handleStudyInteractionClick);
    }
    var overflowWide = document.getElementById('pa5-right-overflow-wide');
    if (overflowWide && overflowWide.dataset.studyBound !== '1') {
      overflowWide.dataset.studyBound = '1';
      overflowWide.addEventListener('click', handleStudyInteractionClick);
    }

    global.addEventListener('tvdict:study-ready', function () { render(); });
    global.addEventListener('tvdict:data-ready', function () { render(); });
    global.addEventListener('vqv:starint-ready', function () { render(); });
    document.addEventListener('vqv:starint-ready', function () { render(); });
  }

  function boot() {
    injectStudyStyles();
    if (typeof document !== 'undefined' && document.body) {
      document.body.setAttribute('data-study-mode', '1');
    }
    bindGlobalEvents();
    if (global.TV_R) {
      var menh = (global.TV_R.cells || []).find(function (c) { return c && c.menh; });
      render({ R: global.TV_R, palaceIdx: menh ? menh.idx : 0, selectedStar: null });
    } else {
      render({ palaceIdx: 0, selectedStar: null });
    }
  }

  global.VQV_STUDY_PANEL = {
    render: render,
    balanceOverflow: balanceStudyOverflow,
    getSchool: function () { return activeSchool; },
    setSchool: function (s) { activeSchool = (s === 'bac' ? 'bac' : 'nam'); render(); },
    boot: boot
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
