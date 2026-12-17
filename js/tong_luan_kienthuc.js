/* ==========================================================================
 * VQV_TONG_LUAN / VQV_TONG_LUAN_KT — Kho tri thức Tổng Luận 6 Phần Quan Trọng,
 * Luận Tính Cách (~100 từ), Bộ Sao Trọng Yếu & Tinh Hoa Phi Tinh / Khâm Thiên
 * Nguồn: KIEN THUC/ (Phi Hoa Menh Phuc Tat.txt, Nam Phai TK, Tu-vi-hien-dai,
 *        TVUD 1-11, STK, Tu-dien-Buu-Dinh, Kham-Thien-Tu-Hoa, Phu Ma Thi & Dang Son)
 * Pure Vanilla JS (defer-safe & Node vm-safe, 0 dependency ngoài)
 * ========================================================================== */
(function (global) {
  'use strict';

  var CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  var NGA_CUNG = ['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Phúc Đức', 'Tật Ách'];

  var SECTION_TITLE = 'Tổng Luận 6 Phần Quan Trọng';
  var SECTION_TABS = [
    { key: 'taichinh', icon: '💰', label: 'Tài chính', title: 'Tài chính & Dòng tiền' },
    { key: 'nghenghiep', icon: '💼', label: 'Nghề nghiệp', title: 'Nghề nghiệp & Biên độ thu nhập' },
    { key: 'nhadat', icon: '🏠', label: 'Nhà đất', title: 'Nhà đất & Bất động sản' },
    { key: 'benhtat', icon: '🩺', label: 'Bệnh tật', title: 'Bệnh tật & Hệ cơ quan' },
    { key: 'tinhcam', icon: '❤️', label: 'Tình cảm', title: 'Tình cảm & Hôn nhân' },
    { key: 'tam_hon', icon: '🔮', label: 'Ẩn Sâu Trong Tâm Hồn Qua Phi Tinh', title: 'Ẩn Sâu Trong Tâm Hồn Qua Phi Tinh' }
  ];

  // Bảng Tứ Hóa Lương Phái dự phòng khi dữ liệu lá số không đính sẵn cell.phi
  var TUHOA_LUONG = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
    ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
    ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
    ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
    ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
    ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm'],
    ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
    ['Thiên Lương', 'Tử Vi', 'Tả Phụ', 'Vũ Khúc'],
    ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']
  ];
  var TUHOA_PHO = TUHOA_LUONG.slice();
  TUHOA_PHO[6] = ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'];
  var HOA_LABELS = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];
  var HOA_CODES = ['A', 'B', 'C', 'D'];

  // Khâm Thiên Tứ Hóa: phân định Nam tinh / Nữ tinh
  var KHAM_THIEN_GENDER = {
    'Tử Vi': 'Nam tinh', 'Thiên Cơ': 'Nam tinh', 'Thái Dương': 'Nam tinh',
    'Thiên Đồng': 'Nam tinh', 'Thiên Lương': 'Nam tinh', 'Liêm Trinh': 'Nam tinh',
    'Văn Xương': 'Nam tinh', 'Tả Phụ': 'Nam tinh',
    'Thái Âm': 'Nữ tinh', 'Vũ Khúc': 'Nữ tinh', 'Tham Lang': 'Nữ tinh',
    'Cự Môn': 'Nữ tinh', 'Phá Quân': 'Nữ tinh', 'Thiên Phủ': 'Nữ tinh',
    'Thiên Tướng': 'Nữ tinh', 'Thất Sát': 'Nữ tinh',
    'Văn Khúc': 'Nữ tinh', 'Hữu Bật': 'Nữ tinh'
  };

  var STAR_HANH = {
    'Tử Vi': 'tho', 'Thiên Phủ': 'tho', 'Thiên Cơ': 'moc', 'Thiên Lương': 'moc',
    'Thái Dương': 'hoa', 'Liêm Trinh': 'hoa', 'Vũ Khúc': 'kim', 'Thất Sát': 'kim',
    'Thiên Đồng': 'thuy', 'Thái Âm': 'thuy', 'Tham Lang': 'thuy', 'Cự Môn': 'thuy', 'Thiên Tướng': 'thuy', 'Phá Quân': 'thuy',
    'Tả Phụ': 'tho', 'Hữu Bật': 'thuy', 'Văn Xương': 'kim', 'Văn Khúc': 'thuy', 'Thiên Khôi': 'hoa', 'Thiên Việt': 'hoa',
    'Kình Dương': 'kim', 'Đà La': 'kim', 'Hỏa Tinh': 'hoa', 'Linh Tinh': 'hoa', 'Địa Không': 'hoa', 'Địa Kiếp': 'hoa',
    'Hóa Lộc': 'moc', 'Hóa Quyền': 'moc', 'Hóa Khoa': 'moc', 'Hóa Kỵ': 'thuy', 'Lộc Tồn': 'tho', 'Thiên Mã': 'hoa'
  };

  var HANH_LABEL = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ' };
  var SINH_MAP = { kim: 'thuy', thuy: 'moc', moc: 'hoa', hoa: 'tho', tho: 'kim' };

  var BRIGHT = {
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
  var BRIGHT_NAME = ['hãm địa', 'bình hòa', 'đắc địa', 'vượng địa', 'miếu địa'];

  var LUC_SAT = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
  var LUC_BAI = ['Tang Môn', 'Bạch Hổ', 'Thiên Khốc', 'Thiên Hư', 'Đại Hao', 'Tiểu Hao'];
  var LUC_CAT = ['Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt'];
  var TU_LINH = ['Long Trì', 'Phượng Các', 'Bạch Hổ', 'Hoa Cái'];
  var TU_DUC = ['Thiên Đức', 'Nguyệt Đức', 'Long Đức', 'Phúc Đức'];
  var CUONG_CUNG = ['Mệnh', 'Quan Lộc', 'Tài Bạch', 'Phúc Đức', 'Thiên Di', 'Phu Thê', 'Điền Trạch'];
  var NHUOC_CUNG = ['Phụ Mẫu', 'Huynh Đệ', 'Nô Bộc', 'Tử Tức', 'Tật Ách'];

  // Nhị Hợp / Lục Hội chỉ xét khi cung Vô Chính Diệu, đóng Thìn–Tuất hoặc có Tuần/Triệt (KIEN THUC TU VIDEO 03/002)

  // Chuẩn hóa danh sách tên mặc định cần chuyển sang "Bạn" (dùng Unicode escape để giữ mã nguồn sạch R5)
  var INVALID_NAMES = [
    '\u0110\u01b0\u01a1ng S\u1ed1',
    '\u0111\u01b0\u01a1ng s\u1ed1',
    'Nguy\u1ec5n V\u0103n A',
    'Nh\u1eadt V\u01b0\u1ee3ng',
    'B\u1ea1n'
  ];

  function m12(n) {
    return ((n % 12) + 12) % 12;
  }

  function m10(n) {
    return ((n % 10) + 10) % 10;
  }

  function getNhiHopIdx(idx) {
    return m12(1 - m12(idx));
  }

  function getLucHoiIdx(idx) {
    return m12(7 - m12(idx));
  }

  function getTiepGiapIdx(idx) {
    var i = m12(idx);
    return [m12(i + 11), m12(i + 1)];
  }

  function getCungHanhKey(idx) {
    var i = m12(idx);
    if (i === 2 || i === 3) return 'moc';
    if (i === 5 || i === 6) return 'hoa';
    if (i === 8 || i === 9) return 'kim';
    if (i === 11 || i === 0) return 'thuy';
    return 'tho';
  }

  function getSubjectName(R) {
    if (!R || typeof R.name !== 'string') return 'Bạn';
    var n = R.name.trim();
    if (!n) return 'Bạn';
    var lower = n.toLowerCase();
    for (var i = 0; i < INVALID_NAMES.length; i++) {
      if (lower === INVALID_NAMES[i].toLowerCase()) return 'Bạn';
    }
    return n;
  }

  function countWords(str) {
    var s = String(str || '').trim();
    return s ? s.split(/\s+/).length : 0;
  }

  function cleanText(str) {
    return String(str || '').replace(/\.\.+/g, '.').replace(/\s+/g, ' ').trim();
  }

  // Adapter đọc R an toàn từ lapLaSo() (R.cells) hoặc mock (R.S)
  function adaptR(R) {
    if (!R || typeof R !== 'object') return null;
    var cells = null;
    if (Array.isArray(R.cells) && R.cells.length === 12) {
      cells = R.cells;
    } else if (Array.isArray(R.S) && R.S.length === 12) {
      var mIdx = typeof R.menh === 'number' ? m12(R.menh) : 0;
      var tIdx = typeof R.than === 'number' ? m12(R.than) : mIdx;
      cells = [];
      for (var i = 0; i < 12; i++) {
        var s = R.S[i] || {};
        var cOf = m12(i - mIdx);
        cells.push({
          idx: i,
          chi: CHI[i],
          can: s.can || '',
          cung: CUNG[cOf] + (i === tIdx ? ' (Thân)' : ''),
          cungKey: CUNG[cOf],
          menh: cOf === 0,
          chinh: Array.isArray(s.c) ? s.c.slice() : [],
          phu: Array.isArray(s.p) ? s.p.slice() : [],
          luu: Array.isArray(s.l) ? s.l.slice() : [],
          ts: s.ts || '',
          aStart: typeof s.aStart === 'number' ? s.aStart : 0,
          hang: s.hang || '',
          isDH: !!s.isDH,
          isLaiNhan: !!s.isLaiNhan,
          tuan: !!s.tuan,
          triet: !!s.triet,
          phi: Array.isArray(s.phi) ? s.phi : [],
          tuHoa: Array.isArray(s.tuHoa) ? s.tuHoa : [],
          huongTam: Array.isArray(s.huongTam) ? s.huongTam : []
        });
      }
    }
    if (!cells) return null;

    var menhIdx = -1;
    var thanIdx = -1;
    var dvIdx = -1;
    var keyMap = {};
    for (var j = 0; j < 12; j++) {
      var c = cells[j];
      if (!c) continue;
      if (c.menh || c.cungKey === 'Mệnh') menhIdx = j;
      if (c.cung && c.cung.indexOf('(Thân)') !== -1) thanIdx = j;
      if (c.isDH) dvIdx = j;
      if (c.cungKey) keyMap[c.cungKey] = c;
    }
    if (menhIdx === -1) menhIdx = typeof R.menh === 'number' ? m12(R.menh) : 0;
    if (thanIdx === -1) thanIdx = typeof R.than === 'number' ? m12(R.than) : menhIdx;

    var gender = (R.opts && typeof R.opts.gender === 'number')
      ? R.opts.gender
      : (typeof R.gender === 'number' ? R.gender : (/Nữ/i.test(R.amduong || '') ? 0 : 1));

    var hanhMenhKey = 'tho';
    var hMenhTxt = String(R.hanhMenhTen || '');
    for (var hk in HANH_LABEL) {
      if (HANH_LABEL[hk] === hMenhTxt) hanhMenhKey = hk;
    }

    return {
      raw: R,
      cells: cells,
      keyMap: keyMap,
      menhIdx: menhIdx,
      thanIdx: thanIdx,
      dvIdx: dvIdx,
      gender: gender,
      nx: R.nx || (R.opts && R.opts.viewYear) || 2026,
      tuoi: R.tuoi || 0,
      cucTen: R.cucTen || '',
      amduong: R.amduong || '',
      napAmMenh: R.napAmMenh || '',
      hanhMenhKey: hanhMenhKey,
      hanhMenhTen: HANH_LABEL[hanhMenhKey] || 'Thổ',
      nienTH: Array.isArray(R.nienTH) ? R.nienTH : []
    };
  }

  function getCellStars(cell) {
    if (!cell) return [];
    var out = [].concat(cell.chinh || [], cell.phu || []);
    if (cell.ts) out.push(cell.ts);
    if (cell.tuan) out.push('Tuần');
    if (cell.triet) out.push('Triệt');
    return out;
  }

  // Lấy danh sách 4 đường Phi Tứ Hóa chuẩn của 1 cung (luôn trả đủ tên cung đầy đủ targetCung)
  function getPhiList(chart, idx) {
    var mIdx = m12(idx);
    var cell = chart.cells[mIdx];
    if (!cell) return [];
    var out = [];
    if (Array.isArray(cell.phi) && cell.phi.length === 4) {
      for (var i = 0; i < 4; i++) {
        var p = cell.phi[i];
        var toIdx = (typeof p.to === 'number' && isFinite(p.to)) ? m12(p.to) : mIdx;
        var toCell = chart.cells[toIdx];
        out.push({
          type: p.type || HOA_LABELS[i],
          code: p.code || HOA_CODES[i],
          star: p.star || '',
          to: toIdx,
          targetCung: toCell ? toCell.cungKey : (p.cungName || ''),
          targetChi: toCell ? toCell.chi : CHI[toIdx],
          isSelf: toIdx === mIdx
        });
      }
      return out;
    }
    // Dự phòng tính trực tiếp từ Can cung nếu mock không có cell.phi
    var canIdx = CAN.indexOf(cell.can);
    if (canIdx === -1) return [];
    var stars4 = TUHOA_LUONG[canIdx];
    for (var k = 0; k < 4; k++) {
      var st = stars4[k];
      var foundIdx = mIdx;
      for (var ci = 0; ci < 12; ci++) {
        var cStars = getCellStars(chart.cells[ci]);
        if (cStars.indexOf(st) !== -1) {
          foundIdx = ci;
          break;
        }
      }
      var fc = chart.cells[foundIdx];
      out.push({
        type: HOA_LABELS[k],
        code: HOA_CODES[k],
        star: st,
        to: foundIdx,
        targetCung: fc ? fc.cungKey : '',
        targetChi: fc ? fc.chi : CHI[foundIdx],
        isSelf: foundIdx === mIdx
      });
    }
    return out;
  }

  function makeScope(chart, idx) {
    var mIdx = m12(idx);
    var oppIdx = m12(mIdx + 6);
    var th1 = m12(mIdx + 4);
    var th2 = m12(mIdx + 8);
    var nhIdx = getNhiHopIdx(mIdx);
    var lhIdx = getLucHoiIdx(mIdx);
    var tgPair = getTiepGiapIdx(mIdx);

    var toSet = function (i) {
      var set = {};
      var arr = getCellStars(chart.cells[i]);
      for (var k = 0; k < arr.length; k++) set[arr[k]] = true;
      return set;
    };

    var selfSet = toSet(mIdx);
    var oppSet = toSet(oppIdx);
    var th1Set = toSet(th1);
    var th2Set = toSet(th2);
    var nhSet = toSet(nhIdx);
    var lhSet = toSet(lhIdx);
    var tgLeftSet = toSet(tgPair[0]);
    var tgRightSet = toSet(tgPair[1]);

    var axisSet = {};
    var tamHopSet = {};
    var tptcSet = {};
    var fullSet = {};
    var k;
    for (k in selfSet) { axisSet[k] = true; tamHopSet[k] = true; tptcSet[k] = true; fullSet[k] = true; }
    for (k in oppSet) { axisSet[k] = true; tptcSet[k] = true; fullSet[k] = true; }
    for (k in th1Set) { tamHopSet[k] = true; tptcSet[k] = true; fullSet[k] = true; }
    for (k in th2Set) { tamHopSet[k] = true; tptcSet[k] = true; fullSet[k] = true; }
    for (k in nhSet) { fullSet[k] = true; }
    for (k in lhSet) { fullSet[k] = true; }

    var selfCell = chart.cells[mIdx];
    var oppCell = chart.cells[oppIdx];
    var isVCD = !selfCell.chinh || selfCell.chinh.length === 0;
    var effChinh = isVCD ? (oppCell.chinh || []).slice() : (selfCell.chinh || []).slice();
    var effBrightIdx = isVCD ? oppIdx : mIdx;

    return {
      idx: mIdx,
      cell: selfCell,
      oppCell: oppCell,
      th1Cell: chart.cells[th1],
      th2Cell: chart.cells[th2],
      nhCell: chart.cells[nhIdx],
      lhCell: chart.cells[lhIdx],
      tgLeftCell: chart.cells[tgPair[0]],
      tgRightCell: chart.cells[tgPair[1]],
      selfSet: selfSet,
      oppSet: oppSet,
      th1Set: th1Set,
      th2Set: th2Set,
      axisSet: axisSet,
      tamHopSet: tamHopSet,
      tptcSet: tptcSet,
      nhSet: nhSet,
      lhSet: lhSet,
      fullSet: fullSet,
      tgLeftSet: tgLeftSet,
      tgRightSet: tgRightSet,
      isVCD: isVCD,
      effChinh: effChinh,
      effBrightIdx: effBrightIdx
    };
  }

  function hasAny(setObj, list) {
    for (var i = 0; i < list.length; i++) {
      if (setObj[list[i]]) return true;
    }
    return false;
  }

  function hasAll(setObj, list) {
    for (var i = 0; i < list.length; i++) {
      if (!setObj[list[i]]) return false;
    }
    return true;
  }

  function countInSet(setObj, list) {
    var cnt = 0;
    for (var i = 0; i < list.length; i++) {
      if (setObj[list[i]]) cnt++;
    }
    return cnt;
  }

  function minBright(chinhList, cellIdx) {
    if (!chinhList || !chinhList.length) return 1;
    var min = 4;
    for (var i = 0; i < chinhList.length; i++) {
      var arr = BRIGHT[chinhList[i]];
      var b = arr ? arr[m12(cellIdx)] : 1;
      if (b < min) min = b;
    }
    return min;
  }

  var PHAN_VI_KY_PALACES = { 'Điền Trạch': true, 'Tài Bạch': true, 'Mệnh': true, 'Quan Lộc': true };
  var PVK_KK_STARS = ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];
  var PVK_OTHER_SAT_STARS = ['Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Đà La'];
  var PVK_BAI_HINH_STARS = ['Thiên Hư', 'Tuế Phá', 'Thiên Hình', 'Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Bệnh Phù'];
  var PVK_LIVING_FLAW_STARS = ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'];

  // Đánh giá ma sát tồn dư Phản Vi Kỳ Cách tổng quát theo sao/cách cục (không hardcode cá nhân)
  function evalPhanViKyFriction(R, cell, phanViKy) {
    var chart = (R && Array.isArray(R.cells)) ? R : adaptR(R);
    if (!chart || !cell || !Array.isArray(chart.cells) || chart.cells.length < 12) {
      return {
        active: false, hasDebtPressure: false, hasTrietMobility: false, hasTrietTptc: false, hasLivingFlaw: false,
        localKKCount: 0, localOtherSatCount: 0, localBaiHinhCount: 0,
        tptcKKCount: 0, tptcOtherSatCount: 0, tptcBaiHinhCount: 0, tptcSatCount: 0,
        residualPenalty: 0, scoreFloor: 5, scoreCap: 98
      };
    }
    var idx = m12(cell.idx);
    var tptcCells = [chart.cells[idx], chart.cells[m12(idx + 6)], chart.cells[m12(idx + 4)], chart.cells[m12(idx + 8)]];
    var toStarSet = function (arr) {
      var s = {};
      for (var i = 0; i < arr.length; i++) {
        var list = getCellStars(arr[i]);
        for (var j = 0; j < list.length; j++) s[list[j]] = true;
      }
      return s;
    };
    var countGroup = function (setObj, list) {
      var n = 0;
      var seenTk = false;
      for (var i = 0; i < list.length; i++) {
        var st = list[i];
        if (!setObj[st]) continue;
        if (st === 'Thiên Không (BĐ)' || st === 'Thiên Không(BĐ)') {
          if (seenTk) continue;
          seenTk = true;
        }
        n++;
      }
      return n;
    };
    var localSet = toStarSet([cell]);
    var tptcSet = toStarSet(tptcCells);
    var localKKCount = countGroup(localSet, PVK_KK_STARS);
    var localOtherSatCount = countGroup(localSet, PVK_OTHER_SAT_STARS);
    var localBaiHinhCount = countGroup(localSet, PVK_BAI_HINH_STARS);
    var tptcKKCount = countGroup(tptcSet, PVK_KK_STARS);
    var tptcOtherSatCount = countGroup(tptcSet, PVK_OTHER_SAT_STARS);
    var tptcBaiHinhCount = countGroup(tptcSet, PVK_BAI_HINH_STARS);
    var tptcSatCount = tptcKKCount + tptcOtherSatCount + tptcBaiHinhCount;

    var pvk = phanViKy !== undefined ? phanViKy : detectPhanViKyCach(chart, cell);
    var active = !!(pvk && pvk.isPhanViKy && PHAN_VI_KY_PALACES[cell.cungKey]);
    var hasTrietTptcRaw = tptcCells.some(function (x) { return !!(x && x.triet); });
    var hasTrietMobility = !!(active && cell.triet === true);
    var hasTrietTptc = !!(active && hasTrietTptcRaw);
    var hasDebtPressure = !!(active && tptcKKCount > 0 && (localOtherSatCount > 0 || tptcOtherSatCount > 0 || localBaiHinhCount > 0 || tptcBaiHinhCount > 0));
    var hasLivingFlaw = !!(
      active &&
      cell.cungKey === 'Điền Trạch' &&
      hasCellStar(cell, 'Phá Quân') &&
      (localKKCount > 0 || tptcKKCount > 0) &&
      (!!cell.triet || hasTrietTptcRaw) &&
      tptcCells.some(function (x) { return hasAnyCellStar(x, PVK_LIVING_FLAW_STARS); })
    );

    if (!active) {
      return {
        active: false, hasDebtPressure: false, hasTrietMobility: false, hasTrietTptc: false, hasLivingFlaw: false,
        localKKCount: localKKCount, localOtherSatCount: localOtherSatCount, localBaiHinhCount: localBaiHinhCount,
        tptcKKCount: tptcKKCount, tptcOtherSatCount: tptcOtherSatCount, tptcBaiHinhCount: tptcBaiHinhCount, tptcSatCount: tptcSatCount,
        residualPenalty: 0, scoreFloor: 5, scoreCap: 98
      };
    }

    var localComp = localOtherSatCount * 2 + Math.min(3, localBaiHinhCount) * 1.5 + (cell.triet ? 2 : 0);
    var tptcComp = Math.min(3.5, Math.max(1, tptcOtherSatCount * 0.8 + Math.min(3, tptcBaiHinhCount) * 0.5 + (tptcKKCount >= 2 ? 0.8 : 0.4)));
    var residualPenalty = Math.max(4, Math.min(12, Math.round(3 + localComp + tptcComp)));
    var cap = 85
      - (hasTrietMobility ? 1 : 0)
      - (localOtherSatCount >= 1 ? Math.min(2, localOtherSatCount) : (tptcOtherSatCount >= 2 ? 1 : 0))
      - (localBaiHinhCount >= 2 ? 1 : 0);
    return {
      active: true,
      hasDebtPressure: hasDebtPressure,
      hasTrietMobility: hasTrietMobility,
      hasTrietTptc: hasTrietTptc,
      hasLivingFlaw: hasLivingFlaw,
      localKKCount: localKKCount,
      localOtherSatCount: localOtherSatCount,
      localBaiHinhCount: localBaiHinhCount,
      tptcKKCount: tptcKKCount,
      tptcOtherSatCount: tptcOtherSatCount,
      tptcBaiHinhCount: tptcBaiHinhCount,
      tptcSatCount: tptcSatCount,
      residualPenalty: residualPenalty,
      scoreFloor: 75,
      scoreCap: Math.max(80, Math.min(85, cap))
    };
  }

  function calcBrightAvgLocal(chart, cell) {
    if (!cell) return 0.30;
    var isVcd = !cell.chinh || !cell.chinh.length;
    var opp = chart && chart.cells ? chart.cells[m12(cell.idx + 6)] : null;
    var stars = isVcd ? ((opp && opp.chinh) || []) : cell.chinh;
    var bi = isVcd ? m12(cell.idx + 6) : cell.idx;
    if (!stars.length) return 0.30;
    var total = 0;
    for (var i = 0; i < stars.length; i++) {
      var arr = BRIGHT[stars[i]];
      total += arr ? arr[bi] : 1;
    }
    return total / (4 * stars.length);
  }

  function hasCellStar(cell, st) {
    return !!(cell && getCellStars(cell).indexOf(st) !== -1);
  }

  function hasAnyCellStar(cell, list) {
    if (!cell) return false;
    var all = getCellStars(cell);
    for (var i = 0; i < list.length; i++) {
      if (all.indexOf(list[i]) !== -1) return true;
    }
    return false;
  }

  function hasCellTuHoa(cell, typeOrCode) {
    if (!cell || !Array.isArray(cell.tuHoa)) return false;
    var codeMap = { A: 'Lộc', B: 'Quyền', C: 'Khoa', D: 'Kỵ' };
    var tp = codeMap[typeOrCode] || typeOrCode;
    for (var i = 0; i < cell.tuHoa.length; i++) {
      var t = cell.tuHoa[i];
      if (t && (t.code === typeOrCode || t.type === tp || t.type === typeOrCode)) return true;
    }
    return false;
  }

  // Nhận diện Song Lộc (Minh Lộc Ám Lộc) trên TPTC hoặc Tam Hợp + Nhị Hợp kèm cleanliness guard
  function detectSongLocWithNhiHop(chart, idx) {
    if (!chart || !Array.isArray(chart.cells) || chart.cells.length < 12) {
      return { hasSongLoc: false, mode: 'none', clean: false, ltCung: '', hlCung: '', nhCung: '' };
    }
    var i = m12(idx);
    var cell = chart.cells[i];
    var tptc = [chart.cells[i], chart.cells[m12(i + 4)], chart.cells[m12(i + 8)], chart.cells[m12(i + 6)]];
    var nh = chart.cells[getNhiHopIdx(i)];

    var ltInTptc = null, hlInTptc = null;
    for (var k = 0; k < tptc.length; k++) {
      if (!ltInTptc && hasCellStar(tptc[k], 'Lộc Tồn')) ltInTptc = tptc[k];
      if (!hlInTptc && hasCellStar(tptc[k], 'Hóa Lộc')) hlInTptc = tptc[k];
    }
    var ltInNh = hasCellStar(nh, 'Lộc Tồn') ? nh : null;
    var hlInNh = hasCellStar(nh, 'Hóa Lộc') ? nh : null;

    var bothTptc = !!(ltInTptc && hlInTptc);
    var viaNhiHop = !bothTptc && !!((ltInTptc && hlInNh) || (hlInTptc && ltInNh));
    var ltCell = bothTptc ? ltInTptc : (ltInTptc || ltInNh || null);
    var hlCell = bothTptc ? hlInTptc : (hlInTptc || hlInNh || null);

    var hasRaw = bothTptc || viaNhiHop;
    var clean = !!(
      hasRaw &&
      cell && !(cell.tuan && cell.triet) &&
      (!viaNhiHop || (nh && !(nh.tuan && nh.triet))) &&
      ltCell && !hasCellStar(ltCell, 'Hóa Kỵ') && !(ltCell.tuan && ltCell.triet) &&
      hlCell && !hasCellStar(hlCell, 'Hóa Kỵ') && !(hlCell.tuan && hlCell.triet)
    );

    return {
      hasSongLoc: !!(hasRaw && clean),
      mode: bothTptc ? 'tptc' : (viaNhiHop ? 'nhi_hop' : 'none'),
      clean: clean,
      ltCung: ltCell ? ltCell.cungKey : '',
      hlCung: hlCell ? hlCell.cungKey : '',
      nhCung: nh ? nh.cungKey : ''
    };
  }

  // Nhận diện Phản Vi Kỳ Cách (Tam Không đắc Song Lộc + Hóa Khoa chế sát + Chính tinh sáng)
  function detectPhanViKyCach(chart, cell, opts) {
    if (!chart || !cell || !Array.isArray(chart.cells) || chart.cells.length < 12) {
      return {
        isPhanViKy: false, isStrongest: false, isDienPhaQuanTrietKK: false,
        songLocInfo: detectSongLocWithNhiHop(chart, 0), hasKhoaSelf: false, hasKhoaTptc: false, brightAvg: 0
      };
    }
    var o = opts || {};
    var idx = m12(cell.idx);
    var tptc = [chart.cells[idx], chart.cells[m12(idx + 4)], chart.cells[m12(idx + 8)], chart.cells[m12(idx + 6)]];
    var nh = chart.cells[getNhiHopIdx(idx)];
    var kkStars = o.school === 'buu_dinh'
      ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']
      : ['Địa Không', 'Địa Kiếp'];

    var hasTuanTptc = tptc.some(function (c) { return !!(c && c.tuan); });
    var hasTrietTptc = tptc.some(function (c) { return !!(c && c.triet); });
    var hasKKTptc = tptc.some(function (c) { return hasAnyCellStar(c, kkStars); });
    var hasSelfKhong = !!(cell.tuan || cell.triet || hasAnyCellStar(cell, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']));
    var hasTamKhong = hasTuanTptc && hasTrietTptc && hasKKTptc && hasSelfKhong;

    var songLocInfo = detectSongLocWithNhiHop(chart, idx);
    var hasKhoaSelf = hasCellStar(cell, 'Hóa Khoa');
    var hasKhoaTptc = tptc.some(function (c) { return hasCellStar(c, 'Hóa Khoa'); }) || hasCellStar(nh, 'Hóa Khoa');
    var brightAvg = calcBrightAvgLocal(chart, cell);
    var hasMainBright = !!(Array.isArray(cell.chinh) && cell.chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
    var hasSupport = tptc.some(function (c) {
      return hasAnyCellStar(c, ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc']);
    });
    var notBroken = !(cell.tuan && cell.triet) && !hasCellTuHoa(cell, 'D');
    var isAllowedPalace = !!(o.allowPhanViKy || PHAN_VI_KY_PALACES[cell.cungKey]);

    var isPhanViKy = !!(isAllowedPalace && hasTamKhong && songLocInfo.hasSongLoc && hasKhoaTptc && hasMainBright && hasSupport && notBroken);
    return {
      isPhanViKy: isPhanViKy,
      isStrongest: !!(isPhanViKy && hasKhoaSelf),
      isDienPhaQuanTrietKK: !!(isPhanViKy && hasCellStar(cell, 'Phá Quân') && cell.triet && hasAnyCellStar(cell, ['Địa Không', 'Địa Kiếp'])),
      songLocInfo: songLocInfo,
      hasKhoaSelf: hasKhoaSelf,
      hasKhoaTptc: hasKhoaTptc,
      brightAvg: brightAvg
    };
  }

  // Truy vết mạch Phi Tinh Lương Phái 2 bước về Ngã cung + 0 Kỵ xung chiếu (chống Tự Kỵ & Phản Cung Kỵ)
  function tracePhiTinhNgaCungChain(chart, startIdx) {
    if (!chart || !Array.isArray(chart.cells) || chart.cells.length < 12) {
      return {
        hasTuLoc: false, startHasTuKy: false, phiXungCount: 0, noXungKy: false, noNienKyXung: false,
        ky1Cung: '', ky1Star: '', ky1IsNga: false, ky1HasTuKy: false, ky2Cung: '', ky2Star: '', ky2IsNga: false, isMultiHopNgaFlow: false
      };
    }
    var idx = m12(startIdx);
    var startCell = chart.cells[idx];
    var oppIdx = m12(idx + 6);
    var hasTuLoc = hasCellTuHoa(startCell, 'A');
    var startHasTuKy = hasCellTuHoa(startCell, 'D');

    var phiXungCount = 0;
    var nienKyIdx = -1;
    for (var ci = 0; ci < 12; ci++) {
      var pl = getPhiList(chart, ci);
      if (pl[3] && pl[3].to === oppIdx) phiXungCount++;
      if (nienKyIdx === -1 && hasCellStar(chart.cells[ci], 'Hóa Kỵ')) nienKyIdx = ci;
    }
    var noNienKyXung = nienKyIdx !== oppIdx;

    var startPhi = getPhiList(chart, idx);
    var ky1Idx = (startPhi[3] && typeof startPhi[3].to === 'number') ? startPhi[3].to : null;
    var ky1Cell = (ky1Idx !== null) ? chart.cells[ky1Idx] : null;
    var ky1HasTuKy = !!(ky1Cell && hasCellTuHoa(ky1Cell, 'D'));
    var ky1IsNga = !!(ky1Cell && ky1Idx !== idx && ky1Idx !== oppIdx && NGA_CUNG.indexOf(ky1Cell.cungKey) !== -1);

    var ky1Phi = ky1Cell ? getPhiList(chart, ky1Idx) : [];
    var ky2Idx = (ky1Phi[3] && typeof ky1Phi[3].to === 'number') ? ky1Phi[3].to : null;
    var ky2Cell = (ky2Idx !== null) ? chart.cells[ky2Idx] : null;
    var ky1OppIdx = (ky1Idx !== null) ? m12(ky1Idx + 6) : -1;
    var ky2IsNga = !!(ky2Cell && ky2Idx !== ky1Idx && ky2Idx !== ky1OppIdx && ky2Idx !== oppIdx && NGA_CUNG.indexOf(ky2Cell.cungKey) !== -1);

    var isMultiHopNgaFlow = !!(hasTuLoc && !startHasTuKy && ky1IsNga && !ky1HasTuKy && ky2IsNga && phiXungCount === 0 && noNienKyXung);
    return {
      hasTuLoc: hasTuLoc,
      startHasTuKy: startHasTuKy,
      phiXungCount: phiXungCount,
      noXungKy: phiXungCount === 0,
      noNienKyXung: noNienKyXung,
      ky1Cung: ky1Cell ? ky1Cell.cungKey : '',
      ky1Star: (startPhi[3] && startPhi[3].star) || '',
      ky1IsNga: ky1IsNga,
      ky1HasTuKy: ky1HasTuKy,
      ky2Cung: ky2Cell ? ky2Cell.cungKey : '',
      ky2Star: (ky1Phi[3] && ky1Phi[3].star) || '',
      ky2IsNga: ky2IsNga,
      isMultiHopNgaFlow: isMultiHopNgaFlow
    };
  }

  // Phân tầng 3 cấp độ Không Kiếp theo Quy Tắc Học Thuật (Nam Phái: Địa Không + Địa Kiếp; Bửu Đình: Thiên Không (BĐ) + Địa Kiếp)
  // Tầng 1 (đơn thuần): chưa hẳn xấu, ban đầu vất vả mới bền; biết Dụng thì dễ vay ngân hàng (Điền = vay mua nhà đất, Tài = vay đầu tư)
  // Tầng 2 (+ Lục sát khác Kình/Đà/Hỏa/Linh + Hao Bại): mới xấu (biến động, hao tán)
  // Tầng 3 (+ Lục sát + Hao Bại + Hóa Kỵ/Thiên Hình): xấu nhất (dễ vi phạm pháp luật, bất chấp làm liều)
  function classifyKhongKiepTier(scope, chart, opts) {
    var sc = scope;
    var ch = chart;
    if (sc && !sc.tptcSet && (Array.isArray(sc.cells) || Array.isArray(sc.S))) {
      ch = adaptR(sc);
      var targetIdx = typeof chart === 'number' ? chart : (ch ? ch.menhIdx : 0);
      sc = ch ? makeScope(ch, targetIdx) : null;
    }
    if (!sc || !sc.tptcSet) {
      return {
        tier: 0, effectiveTier: 0, hasKK: false, hasKKLocal: false, hasKKTptc: false, isBuuDinh: false,
        kkStars: [], kkLocalStars: [], otherSatStars: [], haoBaiStars: [], kyHinhStars: [],
        phanViKy: null, isMitigatedByPhanViKy: false,
        canDungTai: false, canDungDien: false, label: '', advice: ''
      };
    }

    var raw = (ch && ch.raw) || {};
    var isBuuDinh = !!(raw.isBuuDinh || raw.school === 'buudinh' || raw.mode === 'buudinh' ||
      sc.tptcSet['Thiên Không (BĐ)'] || sc.tptcSet['Thiên Không(BĐ)']);
    var kkCandidates = isBuuDinh
      ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)', 'Thiên Không']
      : ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];

    var collectStars = function (setObj, list) {
      var res = [];
      for (var i = 0; i < list.length; i++) {
        if (setObj[list[i]] && res.indexOf(list[i]) === -1) res.push(list[i]);
      }
      return res;
    };

    var kkLocalStars = collectStars(sc.selfSet, kkCandidates);
    var kkStars = collectStars(sc.tptcSet, kkCandidates);
    var hasKKLocal = kkLocalStars.length > 0;
    var hasKKTptc = kkStars.length > 0;
    if (!hasKKLocal && !hasKKTptc) {
      return {
        tier: 0, effectiveTier: 0, hasKK: false, hasKKLocal: false, hasKKTptc: false, isBuuDinh: isBuuDinh,
        kkStars: [], kkLocalStars: [], otherSatStars: [], haoBaiStars: [], kyHinhStars: [],
        phanViKy: detectPhanViKyCach(ch, sc.cell, opts), isMitigatedByPhanViKy: false,
        canDungTai: false, canDungDien: false, label: '', advice: ''
      };
    }

    var otherSatList = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    var songHaoList = ['Đại Hao', 'Tiểu Hao'];
    var haoBaiList = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'];
    var kyHinhList = ['Hóa Kỵ', 'Thiên Hình'];

    var otherSatStars = collectStars(sc.tptcSet, otherSatList);
    var localOtherSatStars = collectStars(sc.selfSet, otherSatList);
    var songHaoStars = collectStars(sc.tptcSet, songHaoList);
    var haoBaiStars = collectStars(sc.tptcSet, haoBaiList);
    var localHaoBaiStars = collectStars(sc.selfSet, haoBaiList);
    var kyHinhStars = collectStars(sc.tptcSet, kyHinhList);
    var localKyHinhStars = collectStars(sc.selfSet, kyHinhList);

    // Tụ Lục sát khác + Hao Bại trong Tam Phương Tứ Chính / Bản cung
    var hasSatHaoCombo = (otherSatStars.length >= 1 && songHaoStars.length >= 1) ||
      (otherSatStars.length >= 2 && haoBaiStars.length >= 1) ||
      (localOtherSatStars.length >= 1 && haoBaiStars.length >= 1);
    var hasBothKyHinh = !!(sc.tptcSet['Hóa Kỵ'] && sc.tptcSet['Thiên Hình']);
    var hasKyOrHinh = kyHinhStars.length >= 1;
    var hasLocalKyHinhWithPressure = hasKKLocal && localKyHinhStars.length >= 1 &&
      (otherSatStars.length >= 1 || haoBaiStars.length >= 1 || localHaoBaiStars.length >= 1);

    var tier = 1;
    if ((hasSatHaoCombo && hasKyOrHinh) || hasBothKyHinh || hasLocalKyHinhWithPressure) {
      tier = 3;
    } else if (hasSatHaoCombo) {
      tier = 2;
    }

    var cungKey = sc.cell ? sc.cell.cungKey : '';
    var pvkOpts = Object.assign({}, opts || {}, { school: isBuuDinh ? 'buu_dinh' : undefined });
    var phanViKy = detectPhanViKyCach(ch, sc.cell, pvkOpts);
    var isMitigatedByPhanViKy = !!(phanViKy.isPhanViKy && (pvkOpts.allowPhanViKy || PHAN_VI_KY_PALACES[cungKey]));
    var effectiveTier = isMitigatedByPhanViKy ? 1 : tier;
    var canDungTai = (effectiveTier === 1 && cungKey === 'Tài Bạch' && hasKKLocal);
    var canDungDien = (effectiveTier === 1 && cungKey === 'Điền Trạch' && hasKKLocal);

    var label = '';
    var advice = '';
    if (isMitigatedByPhanViKy) {
      label = 'Phản Vi Kỳ Cách (Tam Không đắc Song Lộc + Hóa Khoa chế sát)';
      advice = 'Phản Vi Kỳ Cách (Tam Không đắc Song Lộc + Hóa Khoa chế sát): khởi đầu vất vả, dễ vay ngân hàng hoặc mượn dòng tiền ngoài mua nhà đất và mua bán – sửa chữa nhiều lần mà tích lũy tài sản lớn; nhờ Hóa Khoa nên tính toán giỏi, biết tiết chế khoản vay và hạn chế rủi ro, kết quả có lợi.';
    } else if (tier === 1) {
      label = 'Không Kiếp Tầng 1 (Đơn thuần — Chưa hẳn xấu)';
      advice = 'Thuở ban đầu làm việc gì cũng vất vả, tiền kiếm ra phải đổ mồ hôi mới bền; nếu biết Dụng Không Kiếp và quản lý dòng vốn tốt thì dễ vay ngân hàng' +
        (canDungDien ? ' để vay tiền mua nhà, mua đất.' : (canDungTai ? ' để vay đầu tư.' : ' (Điền có Không Kiếp: vay mua nhà đất; Tài có Không Kiếp: vay đầu tư).'));
    } else if (tier === 2) {
      label = 'Không Kiếp Tầng 2 (+ Lục sát + Hao Bại — Mới xấu)';
      advice = 'Không Kiếp đi cùng Lục sát tinh (' + otherSatStars.join(', ') + ') và Hao Bại (' + haoBaiStars.join(', ') + ') mới xấu thực sự: dễ biến động mạnh, hao tán vốn khi đầu cơ thiếu kiểm soát.';
    } else {
      label = 'Không Kiếp Tầng 3 (+ Sát + Hao + Kỵ/Hình — Xấu nhất)';
      advice = 'Không Kiếp hội Lục sát, Hao Bại kèm ' + kyHinhStars.join('/') + ' là mức xấu nhất: dễ vi phạm pháp luật, bất chấp làm liều hoặc vướng tranh chấp kiện tụng; bắt buộc giữ kỷ luật pháp lý tuyệt đối.';
    }

    return {
      tier: tier,
      effectiveTier: effectiveTier,
      hasKK: true,
      hasKKLocal: hasKKLocal,
      hasKKTptc: hasKKTptc,
      isBuuDinh: isBuuDinh,
      kkStars: kkStars,
      kkLocalStars: kkLocalStars,
      otherSatStars: otherSatStars,
      haoBaiStars: haoBaiStars,
      kyHinhStars: kyHinhStars,
      phanViKy: phanViKy,
      isMitigatedByPhanViKy: isMitigatedByPhanViKy,
      canDungTai: canDungTai,
      canDungDien: canDungDien,
      label: label,
      advice: advice
    };
  }

  function detectLucHoiPairs(chart, idx) {
    var mIdx = m12(idx);
    var lhIdx = getLucHoiIdx(mIdx);
    var cA = chart.cells[mIdx];
    var cB = chart.cells[lhIdx];
    // Chỉ xét Lục hội khi bản cung có Tuần/Triệt che Tam phương và cung Lục hội chứa sao động lực mạnh
    if (!(cA.tuan || cA.triet)) return [];
    var setB = {};
    getCellStars(cB).forEach(function (s) { setB[s] = true; });
    var pairs = [];
    var strongStars = [
      { star: 'Hóa Lộc', meaning: 'Lục hội Hóa Lộc tại ' + cB.cungKey + ' → bổ trợ sinh khí qua đường gián tiếp khi bản cung có Tuần/Triệt.' },
      { star: 'Hóa Kỵ', meaning: 'Lục hội Hóa Kỵ tại ' + cB.cungKey + ' → kéo áp lực ngầm, cần giữ nhịp ổn định.' },
      { star: 'Địa Kiếp', meaning: 'Lục hội Địa Kiếp tại ' + cB.cungKey + ' → biến động bất ngờ ở tầng sâu.' },
      { star: 'Địa Không', meaning: 'Lục hội Địa Không tại ' + cB.cungKey + ' → dễ hụt nguồn lực khi chủ quan.' }
    ];
    for (var i = 0; i < strongStars.length; i++) {
      var item = strongStars[i];
      if (setB[item.star]) {
        pairs.push({
          starHere: (cA.tuan ? 'Tuần' : 'Triệt'),
          starThere: item.star,
          targetIdx: lhIdx,
          targetCung: cB.cungKey,
          targetChi: cB.chi,
          meaning: item.meaning,
          note: (cA.tuan ? 'Tuần' : 'Triệt') + ' (' + cA.cungKey + ') lục hội ' + item.star + ' (' + cB.cungKey + ' - ' + cB.chi + ').'
        });
      }
    }
    return pairs;
  }

  // Kiểm tra các hội chứng nặng trong KIEN THUC/
  function detectSyndromes(chart) {
    var alerts = [];
    var mScope = makeScope(chart, chart.menhIdx);
    var tScope = makeScope(chart, chart.thanIdx);
    var tatCell = chart.keyMap['Tật Ách'];
    var tatScope = tatCell ? makeScope(chart, tatCell.idx) : mScope;
    var noCell = chart.keyMap['Nô Bộc'];
    var phuMauCell = chart.keyMap['Phụ Mẫu'];
    var huynhCell = chart.keyMap['Huynh Đệ'];

    // 1. Quế Sứ Hoa Thương (QSHT)
    var noStars = noCell ? getCellStars(noCell) : [];
    var tatStars = tatCell ? getCellStars(tatCell) : [];
    var hasHoaThuong = noStars.indexOf('Văn Xương') !== -1 || (noCell && makeScope(chart, noCell.idx).oppSet['Văn Xương']);
    var hasQueSu = tatStars.indexOf('Văn Khúc') !== -1 || (tatCell && makeScope(chart, tatCell.idx).oppSet['Văn Khúc']);
    var giapXK = false;
    if ((chart.menhIdx === 1 || chart.menhIdx === 7) && phuMauCell && huynhCell) {
      var pmS = getCellStars(phuMauCell);
      var hdS = getCellStars(huynhCell);
      if ((pmS.indexOf('Văn Xương') !== -1 || pmS.indexOf('Văn Khúc') !== -1) &&
          (hdS.indexOf('Văn Xương') !== -1 || hdS.indexOf('Văn Khúc') !== -1)) {
        giapXK = true;
      }
    }
    if ((hasHoaThuong && hasQueSu) || giapXK) {
      var hasKkMtt = !!(mScope.tptcSet['Địa Không'] || mScope.tptcSet['Địa Kiếp'] ||
        tScope.tptcSet['Địa Không'] || tScope.tptcSet['Địa Kiếp'] ||
        tatScope.tptcSet['Địa Không'] || tatScope.tptcSet['Địa Kiếp']);
      var qshtWhere = (hasHoaThuong && hasQueSu)
        ? 'Văn Xương và Văn Khúc hội trục Thương Sứ'
        : 'Văn Xương, Văn Khúc giáp Mệnh Sửu/Mùi';
      alerts.push({
        code: 'QSHT',
        title: 'Dấu hiệu Quế Sứ Hoa Thương',
        severity: hasKkMtt ? 'high' : 'medium',
        detail: qshtWhere + (hasKkMtt
          ? '; có Không Kiếp chiếu Mệnh–Thân–Tật nên cần đặc biệt giữ sức khỏe.'
          : '; không bị Không Kiếp chiếu Mệnh–Thân–Tật nên mức ảnh hưởng nhẹ, chỉ cần duy trì sinh hoạt điều độ.')
      });
    }

    // 2. Linh Xương La Vũ & Linh Xương Đà Vũ
    for (var i = 0; i < 12; i++) {
      var sc = makeScope(chart, i);
      if ((i === 4 || i === 10) && sc.tptcSet['Linh Tinh'] && sc.tptcSet['Văn Xương'] && sc.tptcSet['Vũ Khúc']) {
        alerts.push({
          code: 'LXLV',
          title: 'Dấu hiệu Linh Xương La Vũ tại ' + sc.cell.cungKey + ' (' + sc.cell.chi + ')',
          severity: (sc.tptcSet['Địa Không'] || sc.tptcSet['Địa Kiếp']) ? 'high' : 'medium',
          detail: 'Bộ Linh Xương Vũ hội tại La Võng Thìn/Tuất, cần lưu ý giữ sức khỏe và tránh vận Địa Kiếp / Thất Sát.'
        });
        break;
      }
    }
    if ((mScope.tptcSet['Linh Tinh'] && mScope.tptcSet['Văn Xương'] && mScope.tptcSet['Đà La'] && mScope.tptcSet['Vũ Khúc']) ||
        (tScope.tptcSet['Linh Tinh'] && tScope.tptcSet['Văn Xương'] && tScope.tptcSet['Đà La'] && tScope.tptcSet['Vũ Khúc'])) {
      alerts.push({
        code: 'LXDV',
        title: 'Dấu hiệu Linh Xương Đà Vũ',
        severity: 'high',
        detail: 'Hội đủ Linh Tinh, Văn Xương, Đà La và Vũ Khúc trên trục Mệnh Thân, cần chú trọng phòng bệnh và an toàn đi lại.'
      });
    }

    // 3. Kỵ Binh Xương Khúc
    if ((mScope.tptcSet['Hóa Kỵ'] && mScope.tptcSet['Phục Binh'] && mScope.tptcSet['Văn Xương'] && mScope.tptcSet['Văn Khúc']) ||
        (tScope.tptcSet['Hóa Kỵ'] && tScope.tptcSet['Phục Binh'] && tScope.tptcSet['Văn Xương'] && tScope.tptcSet['Văn Khúc'])) {
      alerts.push({
        code: 'KBXK',
        title: 'Dấu hiệu Kỵ Binh Xương Khúc',
        severity: 'medium',
        detail: 'Hóa Kỵ, Phục Binh đi cùng Xương Khúc tại tam phương Mệnh Thân, cần giữ tâm lý ổn định và minh bạch giấy tờ.'
      });
    }

    // 4. Phan Tử Ngư (2 Không 3 Sát 1 Hình)
    var checkPhanTuNgu = function (sc) {
      var khong2 = sc.tptcSet['Địa Không'] && sc.tptcSet['Địa Kiếp'];
      var satCnt = countInSet(sc.tptcSet, ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh']);
      return !!(khong2 && satCnt >= 3 && sc.tptcSet['Thiên Hình']);
    };
    if (checkPhanTuNgu(mScope) || checkPhanTuNgu(tScope) || checkPhanTuNgu(tatScope)) {
      alerts.push({
        code: 'PTN',
        title: 'Cảnh báo tụ 2 Không 3 Sát 1 Hình',
        severity: 'high',
        detail: 'Hội nhiều sát tinh Không Kiếp kèm Kình Đà Hỏa Linh và Thiên Hình, cần hết sức cẩn trọng an toàn thân thể ở các đại tiểu vận trùng tụ.'
      });
    }

    // 5. CKHS Đuối nước
    var checkCKHS = function (sc) {
      return !!(sc.tptcSet['Cự Môn'] && sc.tptcSet['Hóa Kỵ'] && sc.tptcSet['Lưu Hà'] && sc.tptcSet['Kiếp Sát']);
    };
    if (checkCKHS(mScope) || checkCKHS(tScope) || checkCKHS(tatScope)) {
      alerts.push({
        code: 'CKHS',
        title: 'Cảnh báo sông nước (Cự Kỵ Hà Kiếp Sát)',
        severity: 'high',
        detail: 'Hội đủ Cự Môn, Hóa Kỵ, Lưu Hà và Kiếp Sát tại trục Mệnh Thân Tật, cần tránh bơi lội nơi sâu và đi qua sông nước khi mưa bão.'
      });
    }

    // 6. Ngạt khói / Bỏng
    var dienCell = chart.keyMap['Điền Trạch'];
    var dienSc = dienCell ? makeScope(chart, dienCell.idx) : null;
    if (dienSc && ((dienSc.tptcSet['Thiên Việt'] && dienSc.tptcSet['Hỏa Tinh']) ||
        (dienSc.tptcSet['Thiên Cơ'] && dienSc.tptcSet['Hỏa Tinh'] && (dienSc.tptcSet['Thiên Khốc'] || dienSc.tptcSet['Thiên Hư'])))) {
      alerts.push({
        code: 'FIRE',
        title: 'Phòng hỏa hoạn và ngạt khói tại nơi ở',
        severity: 'medium',
        detail: 'Cung Điền Trạch có bộ Hỏa Tinh đi với Thiên Việt hoặc Cơ Khốc Hư, nên chú ý an toàn điện lửa và lối thoát hiểm.'
      });
    }

    // 7. Âm Linh Kỵ
    if (mScope.tptcSet['Thái Âm'] && mScope.tptcSet['Linh Tinh'] && mScope.tptcSet['Hóa Kỵ']) {
      alerts.push({
        code: 'ALK',
        title: 'Nhạy cảm tâm linh và giấc ngủ (Âm Linh Kỵ)',
        severity: 'medium',
        detail: 'Tam phương Mệnh có Thái Âm, Linh Tinh và Hóa Kỵ, dễ nhạy cảm giác quan thứ sáu hoặc hay bị bóng đè, mất ngủ.'
      });
    }

    return alerts;
  }

  // =========================================================================
  // PHẦN 1: TÀI CHÍNH (5 CẤP + NGUỒN DÒNG TIỀN + CẢNH BÁO)
  // =========================================================================
  function evalTaiChinh(chart, subjectName) {
    var taiCell = chart.keyMap['Tài Bạch'] || chart.cells[0];
    var taiSc = makeScope(chart, taiCell.idx);
    var menhSc = makeScope(chart, chart.menhIdx);
    var thanSc = makeScope(chart, chart.thanIdx);
    var quanCell = chart.keyMap['Quan Lộc'];
    var quanSc = quanCell ? makeScope(chart, quanCell.idx) : taiSc;
    var dienCell = chart.keyMap['Điền Trạch'];
    var phoiCell = chart.keyMap['Phu Thê'];
    var phucCell = chart.keyMap['Phúc Đức'];
    var phuMauCell = chart.keyMap['Phụ Mẫu'];
    var tuCell = chart.keyMap['Tử Tức'];
    var noCell = chart.keyMap['Nô Bộc'];
    var tatCell = chart.keyMap['Tật Ách'];

    var taiSongLocInfo = detectSongLocWithNhiHop(chart, taiCell.idx);
    var hasSongLoc = taiSongLocInfo.hasSongLoc;
    var hasTamHoa = taiSc.tptcSet['Hóa Lộc'] && taiSc.tptcSet['Hóa Quyền'] && taiSc.tptcSet['Hóa Khoa'];
    var hasVuPhu = hasAll(taiSc.tptcSet, ['Vũ Khúc', 'Thiên Phủ']);
    var hasCoLuong = hasAll(taiSc.tptcSet, ['Thiên Cơ', 'Thiên Lương']);
    var hasThamHoaLinh = taiSc.tptcSet['Tham Lang'] && (taiSc.tptcSet['Hỏa Tinh'] || taiSc.tptcSet['Linh Tinh']);
    var hasLoc = taiSc.tptcSet['Lộc Tồn'] || taiSc.tptcSet['Hóa Lộc'] || hasSongLoc;
    // Phân tầng 3 cấp Không Kiếp tại Tài Bạch & Mệnh (dùng effectiveTier để không phạt oan Phản Vi Kỳ Cách)
    var taiKK = classifyKhongKiepTier(taiSc, chart);
    var menhKK = classifyKhongKiepTier(menhSc, chart);
    var dienSongLocInfo = dienCell ? detectSongLocWithNhiHop(chart, dienCell.idx) : { hasSongLoc: false };
    var dienPhanViKy = dienCell ? detectPhanViKyCach(chart, dienCell) : { isPhanViKy: false };
    var dienPhiFlow = dienCell ? tracePhiTinhNgaCungChain(chart, dienCell.idx) : { isMultiHopNgaFlow: false };
    var maxKKTier = Math.max(taiKK.effectiveTier, menhKK.effectiveTier);
    var hasHeavyKK = maxKKTier >= 2;
    var hasThienKhong = !taiKK.isBuuDinh && (taiSc.selfSet['Thiên Không'] || menhSc.selfSet['Thiên Không']);
    var hasSongHao = taiSc.tptcSet['Đại Hao'] || taiSc.tptcSet['Tiểu Hao'];
    var hasHuHao = taiSc.tptcSet['Thiên Hư'] && hasSongHao;
    var hasHaoKhongLoc = taiSc.tptcSet['Hóa Lộc'] && (taiSc.tptcSet['Thiên Không'] || taiSc.tptcSet['Địa Không']) && hasSongHao;
    var hasPhaLoc = (taiSc.axisSet['Phá Quân'] && taiSc.axisSet['Lộc Tồn']) || (menhSc.axisSet['Phá Quân'] && menhSc.axisSet['Lộc Tồn']);
    var brightTai = minBright(taiSc.effChinh, taiSc.effBrightIdx);

    var score = 0;
    if (hasSongLoc) score += (taiSongLocInfo.mode === 'nhi_hop' ? 3 : 4);
    else if (hasLoc) score += 2;
    if (dienPhanViKy.isPhanViKy) score += 3;
    else if (dienSongLocInfo.hasSongLoc) score += 1;
    if (dienPhiFlow.isMultiHopNgaFlow) score += 1;
    if (hasTamHoa) score += 3;
    else if (hasLoc && taiSc.tptcSet['Hóa Quyền']) score += 1; // Lộc Quyền tương phùng thúc đẩy tự chủ tài chính
    if (hasVuPhu || (hasCoLuong && hasSongLoc)) score += 2;
    if (hasThamHoaLinh && hasLoc) score += 2;
    if (brightTai >= 2) score += 1;
    if (taiSc.tptcSet['Tả Phụ'] || taiSc.tptcSet['Hữu Bật'] || taiSc.tptcSet['Ân Quang'] || taiSc.tptcSet['Thiên Quý']) score += 1;
    if (chart.thanIdx === taiCell.idx && hasLoc) score += 1; // Thân cư Tài Bạch có sao Lộc trợ lực hậu vận

    if (maxKKTier === 3) score -= 5;
    else if (maxKKTier === 2) score -= 3;
    // Tầng 1 hoặc đã chế hóa Phản Vi Kỳ Cách: không trừ điểm mù
    if (hasThienKhong) score -= 2;
    if (taiCell.triet && !taiKK.isMitigatedByPhanViKy && (taiSc.selfSet['Lộc Tồn'] || taiSc.selfSet['Thiên Phủ'])) score -= 2;
    if (hasHuHao) score -= 2;
    if (hasHaoKhongLoc && !taiKK.isMitigatedByPhanViKy) score -= 3;
    if (hasPhaLoc) score -= 2;
    if (taiSc.selfSet['Tuyệt'] || taiSc.selfSet['Tử']) score -= 1;

    var rank = 'trung_binh';
    var rankLabel = 'Trung Bình';
    if (score >= 7 && !hasHeavyKK && !hasHaoKhongLoc && !hasHuHao) {
      rank = 'dai_phu';
      rankLabel = 'Giàu (Đại Phú)';
    } else if (score >= 5 && maxKKTier < 3 && !hasHaoKhongLoc) {
      rank = 'phu_quy';
      rankLabel = 'Phú Quý';
    } else if (score >= 2) {
      rank = 'kha';
      rankLabel = 'Khá';
    } else if (score <= -2) {
      rank = 'ban_han';
      rankLabel = 'Bần Hàn';
    }

    var cashflowSources = [];
    var addFlow = function (label, text) {
      cashflowSources.push(label + ': ' + text);
    };

    if (menhSc.tptcSet['Hóa Lộc'] || thanSc.tptcSet['Hóa Lộc'] || menhSc.tptcSet['Lộc Tồn']) {
      addFlow('Mệnh và Thân', subjectName + ' có sao Lộc chiếu trực tiếp trục Mệnh Thân nên thu nhập cốt lõi đến từ năng lực tự thân và uy tín cá nhân.');
    }
    if (taiSc.selfSet['Vũ Khúc'] || taiSc.selfSet['Thiên Phủ'] || taiSc.selfSet['Thái Âm'] || taiSc.selfSet['Lộc Tồn'] || taiSc.selfSet['Hóa Lộc']) {
      addFlow('Tài Bạch', 'Có tài tinh thủ cung (' + (taiSc.effChinh.join(', ') || 'Vô Chính Diệu') + ') giúp trực tiếp tạo dòng tiền và xoay vòng vốn.');
    }
    if (quanSc.selfSet['Lộc Tồn'] || quanSc.selfSet['Hóa Lộc'] || (quanSc.tptcSet['Thiên Mã'] && hasSongHao)) {
      addFlow('Quan Lộc', 'Tiền bạc gắn chặt với lương bổng, chức vụ chuyên môn hoặc doanh thu từ nghề nghiệp chính.');
    }
    if (phoiCell) {
      var phoiSc = makeScope(chart, phoiCell.idx);
      if ((phoiSc.tptcSet['Lộc Tồn'] && phoiSc.tptcSet['Hóa Lộc']) || phoiSc.selfSet['Hóa Lộc'] || phoiSc.selfSet['Lộc Tồn']) {
        addFlow('Phu Thê (Cung Tài thứ hai)', 'Người bạn đời có vai trò giữ tiền hoặc mang lại nguồn lực tài chính bổ trợ cho gia đình.');
      }
    }
    if (dienCell) {
      var dienSc = makeScope(chart, dienCell.idx);
      if (dienPhanViKy.isPhanViKy) {
        addFlow('Điền Trạch (Phản Vi Kỳ Cách)', 'Tam Không hội Song Lộc' + (dienSongLocInfo.mode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLocInfo.nhCung + ')' : '') + ' kèm Hóa Khoa chế sát: giàu nhờ nhà đất; khéo mượn đòn bẩy ngân hàng, mua bán sửa chữa nhiều lần mà tích lũy tài sản lớn.');
      } else if (dienSongLocInfo.hasSongLoc || dienSc.selfSet['Hóa Lộc'] || dienSc.selfSet['Lộc Tồn'] || dienSc.selfSet['Đường Phù']) {
        addFlow('Điền Trạch', 'Có duyên sinh lời từ nhà đất' + (dienSongLocInfo.mode === 'nhi_hop' ? ' (nhờ thế Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLocInfo.nhCung + ')' : '') + ', cho thuê mặt bằng hoặc tích sản bất động sản.');
      }
      if (dienPhiFlow.isMultiHopNgaFlow) {
        addFlow('Mạch Phi Tinh Điền → Tài', 'Điền Trạch Tự Hóa Lộc chuyển Kỵ về ' + dienPhiFlow.ky1Cung + ' (Ngã cung) rồi chuyển tiếp nhập ' + dienPhiFlow.ky2Cung + ' (Ngã cung), lại không có Kỵ xung chiếu nên trọn vẹn giữ Lộc về kho tiền.');
      }
    }
    if (phucCell) {
      var phucSc = makeScope(chart, phucCell.idx);
      if (phucSc.selfSet['Hóa Lộc'] || phucSc.selfSet['Lộc Tồn'] || phucSc.selfSet['Thiên Lương']) {
        addFlow('Phúc Đức', 'Dòng tiền được hỗ trợ phần nào từ âm phúc gia tộc, quý nhân dòng họ hoặc khách hàng quen.');
      }
    }
    if (phuMauCell) {
      var pmSc = makeScope(chart, phuMauCell.idx);
      if (pmSc.selfSet['Vũ Khúc'] || pmSc.selfSet['Thiên Phủ'] || pmSc.selfSet['Lộc Tồn'] || pmSc.selfSet['Hóa Lộc']) {
        addFlow('Phụ Mẫu', 'Có dấu hiệu được cha mẹ hỗ trợ nền tảng vốn ban đầu hoặc thừa hưởng tài sản gia đình.');
      }
    }
    if (noCell) {
      var noSc = makeScope(chart, noCell.idx);
      if (noSc.selfSet['Tả Phụ'] || noSc.selfSet['Hữu Bật']) {
        addFlow('Nô Bộc', 'Có Tả Hữu đắc lực giúp mở rộng đối tác, bạn bè và khách hàng mang lại lợi nhuận.');
      }
    }
    if (tuCell) {
      var tuSc = makeScope(chart, tuCell.idx);
      if (tuSc.selfSet['Hóa Lộc'] && (tuSc.tptcSet['Đại Hao'] || tuSc.tptcSet['Tiểu Hao'])) {
        addFlow('Tử Tức', 'Dễ chi nhiều tiền chăm lo, đầu tư cho con cái đặc biệt ở giai đoạn trung và hậu vận.');
      }
    }
    if (tatCell && getCellStars(tatCell).indexOf('Lộc Tồn') !== -1) {
      addFlow('Tật Ách', 'Lộc Tồn đóng tại Tật Ách thường khiến tiền tích trữ đổ vào thuốc men chăm sóc sức khỏe, trừ khi làm trong ngành Y Dược.');
    }

    if (taiKK.hasKKLocal && taiKK.effectiveTier === 1) {
      addFlow('Dụng Không Kiếp (Tài Bạch)', 'Có ' + taiKK.kkLocalStars.join('/') + ' đơn thuần tại Tài Bạch (Tầng 1 — chưa tụ Lục sát + Hao Bại và không hội Kỵ/Hình): thuở ban đầu làm việc vất vả, tiền kiếm ra phải đổ mồ hôi mới bền; nếu biết Dụng Không Kiếp và quản lý tốt dòng vốn thì dễ vay ngân hàng để vay đầu tư.');
    }

    if (!cashflowSources.length) {
      addFlow('Tài - Quan - Phúc', 'Nguồn thu chủ yếu đi theo nhịp công việc ổn định và tích lũy từng bước theo đại vận.');
    }

    var warnings = [];
    if (maxKKTier === 3) {
      warnings.push('Cảnh báo Không Kiếp Tầng 3 (+ Lục sát + Hao Bại + Hóa Kỵ/Thiên Hình — xấu nhất): tuyệt đối tránh làm ăn bất chấp, lách luật hoặc đầu cơ liều lĩnh vì rất dễ vướng vi phạm pháp luật và kiện tụng.');
    } else if (maxKKTier === 2) {
      warnings.push('Cảnh báo Không Kiếp Tầng 2 (+ Lục sát + Hao Bại): dòng tiền dễ biến động mạnh và hao tán nhanh khi đầu cơ thiếu kỷ luật.');
    }
    if (hasHaoKhongLoc) {
      warnings.push('Cảnh báo Hao Không Lộc: tiền bạc dễ có rồi mất nhanh, tránh đầu cơ mạo hiểm hoặc tin người thái quá.');
    }
    if (hasPhaLoc) {
      warnings.push('Cảnh báo Phá Quân gặp Lộc Tồn: giữ và phá đối kháng nhau, cần phân tách tài khoản tích sản riêng.');
    }
    if (tatCell && getCellStars(tatCell).indexOf('Lộc Tồn') !== -1) {
      warnings.push('Cảnh báo Lộc Tồn cư Tật Ách: dễ hao tiền cho y tế sức khỏe; chuyển hướng làm nghề Y Dược hoặc bảo hiểm sức khỏe sẽ hóa giải tốt.');
    }
    if (taiSc.tamHopSet['Phục Binh'] && taiSc.tamHopSet['Hóa Lộc']) {
      warnings.push('Cảnh báo Phục Lộc: hạn chế cho vay mượn thiếu giấy tờ đảm bảo vì dễ mất vốn khó đòi.');
    }
    if (taiKK.hasKKLocal && taiSc.tptcSet['Hóa Lộc']) {
      if (taiKK.isMitigatedByPhanViKy) {
        warnings.push('Tài Bạch đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): biến áp lực vốn thành đòn bẩy tài chính có kiểm soát nhờ Hóa Khoa tiết chế.');
      } else if (taiKK.effectiveTier === 1) {
        warnings.push('Địa Không/Kiếp gặp Hóa Lộc ở Tầng 1 đơn thuần (chưa hẳn xấu): thuở ban đầu phải đổ mồ hôi mới bền; quản trị dòng vốn chặt sẽ dễ vay đầu tư (Dụng Không Kiếp) mà vẫn giữ được lợi nhuận.');
      } else {
        warnings.push('Cảnh báo Không Kiếp gặp Lộc ở tầng nặng: đề phòng tiền bạc bị lợi dụng hoặc hùn hạp thua lỗ.');
      }
    }
    if (!warnings.length) {
      warnings.push('Ưu tiên quản trị dòng tiền theo nguyên tắc giữ kho (Lộc Tồn / Điền Trạch) song song với luân chuyển vốn an toàn.');
    }

    var summary = subjectName + ' thuộc nhóm tài chính ' + rankLabel +
      (hasSongLoc ? ', hội Song Lộc' + (taiSongLocInfo.mode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc qua Nhị hợp)' : '') + ' giúp cân bằng giữa khả năng kiếm tiền và tích lũy.' :
      (dienPhanViKy.isPhanViKy ? ', kết hợp thế Phản Vi Kỳ Cách tại Điền Trạch giúp làm giàu từ nhà đất nhờ đòn bẩy vốn vay được Hóa Khoa kiểm soát chặt.' :
      (hasLoc ? ', có điểm tựa sao Lộc giúp chủ động tạo nguồn thu' + (taiKK.effectiveTier === 1 ? ' (biết Dụng Không Kiếp đòn bẩy vốn vay sẽ bứt phá mạnh).' : '.') : ', dòng tiền cần dựa vào chuyên môn nghề nghiệp và tích lũy kỷ luật.')));

    return {
      rank: rank,
      rankLabel: rankLabel,
      summary: summary,
      cashflowSources: cashflowSources,
      warnings: warnings
    };
  }

  // =========================================================================
  // PHẦN 2: NGHỀ NGHIỆP & BIÊN ĐỘ THU NHẬP
  // =========================================================================
  function hasSongHaoIfClean(sc) {
    return !!(sc.tptcSet['Đại Hao'] || sc.tptcSet['Tiểu Hao']);
  }

  function evalNgheNghiep(chart, subjectName) {
    var quanCell = chart.keyMap['Quan Lộc'] || chart.cells[0];
    var menhSc = makeScope(chart, chart.menhIdx);
    var thanSc = makeScope(chart, chart.thanIdx);
    var quanSc = makeScope(chart, quanCell.idx);
    var tatCell = chart.keyMap['Tật Ách'];
    var tatStars = tatCell ? getCellStars(tatCell) : [];

    var careerPool = {};
    var k;
    for (k in menhSc.tptcSet) careerPool[k] = true;
    for (k in thanSc.selfSet) careerPool[k] = true;
    for (k in quanSc.tptcSet) careerPool[k] = true;

    var professions = [];
    var reasons = [];
    var warnings = [];

    var hasLocBac = careerPool['Lộc Tồn'] && careerPool['Bác Sĩ'];
    var hasDieuY = careerPool['Thiên Diêu'] && careerPool['Thiên Y'];
    var hasTuDuc = countInSet(careerPool, TU_DUC) >= 1;
    var hasLuong = careerPool['Thiên Lương'];
    var hasSat = careerPool['Thất Sát'];
    if ((hasDieuY || (hasLocBac && hasTuDuc) || (hasLuong && (careerPool['Hóa Khoa'] || careerPool['Bệnh Phù'] || tatStars.indexOf('Lộc Tồn') !== -1))) && !hasSat) {
      var yStars = ['Thiên Y', 'Thiên Diêu', 'Thiên Lương', 'Hóa Khoa', 'Bệnh Phù'].filter(function (s) { return !!careerPool[s]; });
      if (tatStars.indexOf('Lộc Tồn') !== -1) yStars.push('Lộc Tồn cư Ách');
      professions.push('Y tế, Dược phẩm, Điều dưỡng, Chăm sóc sức khỏe');
      reasons.push('Hội sao y dược (' + (yStars.join(', ') || 'sao ấm giải') + '), đặc biệt không bị Thất Sát phá cách lâm sàng.');
    } else if (hasSat && (hasDieuY || careerPool['Thiên Hình'])) {
      professions.push('Giải phẫu, Pháp y, Chế biến thực phẩm hoặc Kỹ thuật dao kéo');
      reasons.push('Thất Sát đi cùng ' + (hasDieuY ? 'Thiên Y–Thiên Diêu' : 'Thiên Hình') + ' thiên về giải phẫu, phẫu thuật chuyên sâu hoặc cắt mổ.');
    }

    var hasTueHoPhu = careerPool['Thái Tuế'] && careerPool['Bạch Hổ'];
    var hasHinh = careerPool['Thiên Hình'];
    var hasBinhTuongAn = careerPool['Tướng Quân'] && careerPool['Quốc Ấn'];
    if ((hasTueHoPhu && (careerPool['Văn Xương'] || careerPool['Cự Môn'] || hasHinh)) ||
        (careerPool['Hóa Khoa'] && hasHinh) ||
        (hasBinhTuongAn && (hasSat || careerPool['Phá Quân'] || careerPool['Liêm Trinh']))) {
      var lawTags = [];
      if (hasTueHoPhu) lawTags.push('Tuế Hổ Phù');
      if (hasHinh) lawTags.push('Thiên Hình');
      if (careerPool['Hóa Khoa']) lawTags.push('Hóa Khoa');
      if (hasBinhTuongAn) lawTags.push('Tướng Ấn');
      professions.push('Luật sư, Pháp chế, Thanh tra, Công an, Quân đội, Quản lý nhà nước');
      reasons.push('Có ' + lawTags.join(', ') + ' hợp giữ kỷ cương và pháp luật.');
    }

    var taiCellNg = chart.keyMap['Tài Bạch'] || chart.cells[0];
    var dienCellNg = chart.keyMap['Điền Trạch'] || chart.cells[0];
    var taiScNg = makeScope(chart, taiCellNg.idx);
    var dienScNg = makeScope(chart, dienCellNg.idx);
    var menhKKNg = classifyKhongKiepTier(menhSc, chart);
    var taiKKNg = classifyKhongKiepTier(taiScNg, chart);
    var quanKKNg = classifyKhongKiepTier(quanSc, chart);
    var maxMtqKKTier = Math.max(menhKKNg.effectiveTier, taiKKNg.effectiveTier, quanKKNg.effectiveTier);
    var hasMtqLocMaKK1 = maxMtqKKTier === 1 &&
      (careerPool['Hóa Lộc'] || careerPool['Lộc Tồn']) &&
      (careerPool['Thiên Mã'] || tatStars.indexOf('Thiên Mã') !== -1 || (menhSc.oppSet && menhSc.oppSet['Thiên Mã']));
    var hasDienBdsAnchor = !!(dienScNg.selfSet['Thất Sát'] || dienScNg.selfSet['Thiên Việt'] || dienScNg.selfSet['Đường Phù'] || dienScNg.selfSet['Thiên Phủ'] || dienScNg.selfSet['Thái Âm']);

    if ((careerPool['Vũ Khúc'] && (careerPool['Tham Lang'] || careerPool['Thiên Phủ'])) ||
        careerPool['Hóa Lộc'] || careerPool['Lộc Tồn'] || careerPool['Đường Phù'] ||
        (hasDienBdsAnchor && hasMtqLocMaKK1) ||
        (careerPool['Thiên Cơ'] && careerPool['Đại Hao']) ||
        (careerPool['Thiên Mã'] && (careerPool['Đại Hao'] || careerPool['Tiểu Hao']))) {
      var bizTags = ['Vũ Khúc', 'Thiên Cơ', 'Thiên Mã', 'Đường Phù', 'Hóa Lộc', 'Lộc Tồn', 'Đại Hao', 'Tiểu Hao'].filter(function (s) { return !!careerPool[s]; });
      if (hasDienBdsAnchor && (hasMtqLocMaKK1 || quanKKNg.tier === 1 || taiKKNg.tier === 1)) {
        professions.unshift('Đầu tư & Môi giới Bất động sản, Tự doanh, Kinh doanh thương mại');
        reasons.unshift('Điền có Thất Sát/Thiên Việt/Đường Phù kết hợp trục Mệnh–Tài–Quan có Lộc–Mã và Không Kiếp Tầng 1 (Dụng Không Kiếp đòn bẩy vốn): rất thuận tự làm chủ, đầu tư và môi giới BĐS.');
      } else {
        professions.push('Kinh doanh thương mại, Tài chính ngân hàng, Kế toán, Xuất nhập khẩu, Bất động sản');
        reasons.push('Có ' + bizTags.slice(0, 4).join(', ') + ' giúp nhạy bén dòng tiền và thị trường.');
      }
    }
    if (careerPool['Thiên Trù'] && (careerPool['Tham Lang'] || careerPool['Thái Dương'] || careerPool['Hóa Lộc'])) {
      var fbMate = ['Tham Lang', 'Thái Dương', 'Hóa Lộc'].filter(function (s) { return !!careerPool[s]; });
      professions.push('Ẩm thực, F&B, Nhà hàng, Dịch vụ giải trí');
      reasons.push('Sự hiện diện của Thiên Trù cùng ' + fbMate.join(', ') + ' rất thuận ngành ăn uống và dịch vụ.');
    }

    if ((careerPool['Văn Xương'] && careerPool['Văn Khúc']) ||
        (careerPool['Thiên Cơ'] && careerPool['Thiên Lương'] && careerPool['Hóa Khoa']) ||
        (careerPool['Đào Hoa'] && (careerPool['Hồng Loan'] || careerPool['Tấu Thư'] || careerPool['Linh Tinh']))) {
      var eduTags = [];
      if (careerPool['Văn Xương'] && careerPool['Văn Khúc']) eduTags.push('Xương Khúc');
      if (careerPool['Thiên Cơ'] && careerPool['Thiên Lương'] && careerPool['Hóa Khoa']) eduTags.push('Cơ Lương Hóa Khoa');
      if (careerPool['Đào Hoa'] && (careerPool['Hồng Loan'] || careerPool['Tấu Thư'] || careerPool['Linh Tinh'])) eduTags.push('Đào Hoa');
      professions.push('Giáo dục đào tạo, Nghiên cứu học thuật, Văn học, Truyền thông, Nghệ thuật biểu diễn');
      reasons.push('Có ' + eduTags.join(', ') + ' giúp nổi bật về giảng dạy, viết lách và thẩm mỹ.');
    }

    if ((careerPool['Hỏa Tinh'] && careerPool['Linh Tinh'] && careerPool['Hóa Khoa']) ||
        (careerPool['Thiên Cơ'] && (careerPool['Kình Dương'] || careerPool['Đà La'])) ||
        careerPool['Phá Quân'] ||
        (careerPool['Thiên Mã'] && (careerPool['Phi Liêm'] || careerPool['Thanh Long'] || careerPool['Lưu Hà']))) {
      var techTags = [];
      if (careerPool['Hỏa Tinh'] && careerPool['Linh Tinh'] && careerPool['Hóa Khoa']) techTags.push('Hỏa Linh Khoa');
      if (careerPool['Thiên Cơ'] && (careerPool['Kình Dương'] || careerPool['Đà La'])) techTags.push('Thiên Cơ Kình/Đà');
      if (careerPool['Phá Quân']) techTags.push('Phá Quân');
      if (careerPool['Thiên Mã']) techTags.push('Thiên Mã');
      professions.push('Kỹ thuật cơ khí, Điện - Điện tử, Năng lượng, Xây dựng, Công nghệ, Vận tải hàng không');
      reasons.push('Bộ ' + techTags.join(', ') + ' hợp kỹ thuật và di chuyển.');
    }

    if ((careerPool['Thái Âm'] && careerPool['Linh Tinh'] && careerPool['Hóa Kỵ']) ||
        (careerPool['Ân Quang'] && careerPool['Thiên Quý'] && (careerPool['Thiên Lương'] || careerPool['Thiên Đồng']))) {
      var psyTags = [];
      if (careerPool['Thái Âm'] && careerPool['Linh Tinh'] && careerPool['Hóa Kỵ']) psyTags.push('Âm Linh Kỵ');
      if (careerPool['Ân Quang'] && careerPool['Thiên Quý']) psyTags.push('Quang Quý');
      professions.push('Tư vấn tâm lý, Huyền học, Công tác xã hội, Từ thiện');
      reasons.push('Bộ ' + psyTags.join(', ') + ' mang lại trực giác sâu và tâm hướng thiện.');
    }

    if (!professions.length) {
      professions.push('Chuyên môn văn phòng, Điều phối dịch vụ, Quản trị vận hành');
      reasons.push('Cấu trúc Mệnh - Thân - Quan hài hòa, phù hợp phát triển bền vững theo kỹ năng chuyên môn tích lũy.');
    }

    var isSPT = hasAny(menhSc.selfSet, ['Thất Sát', 'Phá Quân', 'Tham Lang']) || hasAny(thanSc.selfSet, ['Thất Sát', 'Phá Quân', 'Tham Lang']);
    var isTPVT = hasAny(menhSc.selfSet, ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh']);
    var isCNDL = hasAny(menhSc.selfSet, ['Thiên Cơ', 'Thiên Đồng', 'Thiên Lương', 'Thái Âm']);
    var hasQuanLyBo = (careerPool['Hóa Quyền'] && careerPool['Quốc Ấn']) || (careerPool['Tả Phụ'] && careerPool['Hữu Bật']);

    var hasDungKKProactive = maxMtqKKTier === 1 &&
      (careerPool['Hóa Lộc'] || careerPool['Lộc Tồn']) &&
      (chart.thanIdx === taiCellNg.idx || chart.thanIdx === quanCell.idx || quanCell.isLaiNhan || (careerPool['Tả Phụ'] && careerPool['Hữu Bật']) || careerPool['Thiên Mã']);

    var amplitude = 'Làm công ổn định';
    if (isSPT || chart.thanIdx === m12(chart.menhIdx + 6) ||
        hasDungKKProactive ||
        (careerPool['Hóa Lộc'] && (careerPool['Đại Hao'] || careerPool['Thiên Mã'])) ||
        (careerPool['Tham Lang'] && (careerPool['Hỏa Tinh'] || careerPool['Linh Tinh']))) {
      amplitude = 'Kinh doanh/tự do biên độ lớn';
    } else if (isTPVT && hasQuanLyBo && !quanCell.triet) {
      amplitude = 'Thăng tiến quản lý';
    } else if ((careerPool['Lộc Tồn'] && (careerPool['Vũ Khúc'] || careerPool['Liêm Trinh'] || careerPool['Thiên Phủ'])) ||
        (chart.keyMap['Điền Trạch'] && getCellStars(chart.keyMap['Điền Trạch']).indexOf('Hóa Lộc') !== -1)) {
      amplitude = 'Đầu tư tích lũy dài hạn';
    } else if (isCNDL && !hasSongHaoIfClean(quanSc)) {
      amplitude = 'Làm công ổn định';
    }

    if (maxMtqKKTier === 1 && (menhKKNg.hasKKLocal || taiKKNg.hasKKLocal || quanKKNg.hasKKLocal)) {
      reasons.push('Có Không Kiếp đơn thuần ở Tầng 1 (chưa tụ Lục sát + Hao Bại hay Kỵ/Hình): thuở ban đầu làm việc gì cũng vất vả, thành quả phải đổ mồ hôi mới bền; rất hợp tự làm cho mình và Dụng Không Kiếp (vay vốn ngân hàng đầu tư / kinh doanh).');
    } else if (maxMtqKKTier === 2) {
      warnings.push('Không Kiếp tụ Lục sát + Hao Bại (Tầng 2): công việc và thu nhập dễ biến động mạnh, cần dự phòng vốn chặt trước khi mở rộng.');
    } else if (maxMtqKKTier === 3) {
      warnings.push('Cảnh báo Không Kiếp Tầng 3 (+ Lục sát + Hao Bại + Hóa Kỵ/Thiên Hình — xấu nhất): tuyệt đối tránh làm ăn liều lĩnh hoặc lách luật, dễ vướng rủi ro pháp lý.');
    }

    if (quanCell.triet) {
      warnings.push('Quan Lộc gặp Triệt: ' + subjectName + ' rất dễ làm trái ngành so với bằng cấp đào tạo ban đầu hoặc có bước ngoặt đổi nghề giữa chừng.');
    }
    if (quanSc.selfSet['Phá Quân']) {
      warnings.push('Phá Quân tại Quan Lộc: xu hướng thích tự chủ, không chịu gò bó lâu dài trong môi trường làm thuê cứng nhắc.');
    }
    if (tatCell && (tatStars.indexOf('Địa Không') !== -1 || tatStars.indexOf('Địa Kiếp') !== -1)) {
      warnings.push('Soi Tật Ách để đánh giá môi trường làm việc: cần lưu ý cân bằng áp lực cường độ cao, tránh làm việc kiệt sức.');
    }

    return {
      professions: professions,
      amplitude: amplitude,
      reasons: reasons,
      warnings: warnings
    };
  }

  // =========================================================================
  // PHẦN 3: NHÀ CỬA & BẤT ĐỘNG SẢN (BĐS)
  // =========================================================================
  var DIEN_14_SHAPES = {
    'Tử Vi': 'Nhà cao cửa rộng, kín cổng cao tường, bề thế hoặc có không gian riêng kín đáo.',
    'Thiên Phủ': 'Nhà lớn, nhà cổ hoặc có nhiều đồ gỗ quý, đồ lưu niệm, hay có người lớn tuổi lui tới; lưu ý minh bạch giấy tờ.',
    'Vũ Khúc': 'Dễ tự tay tạo dựng nhà cửa; dáng nhà vuông vắn (chiều ngang rộng hơn chiều sâu), hay thay đổi nơi ở.',
    'Liêm Trinh': 'Móng nhà xây to chắc chắn, chú trọng an ninh và hay lắp camera giám sát; có xu hướng ở lâu dài.',
    'Thiên Tướng': 'Nhà ở khu vực văn minh, an ninh tốt, gần cơ quan công quyền hoặc gần ao hồ giếng nước; có xu hướng giữ đất tổ tiên.',
    'Phá Quân': 'Hay tự tay đập sửa nhà cũ xây nhà mới, nhà ở xa trung tâm hoặc gần dòng nước chảy xiết.',
    'Thất Sát': 'Trong nhà nhiều đồ kim khí hơn đồ gỗ, chú trọng an ninh; cần thận trọng pháp lý giải tỏa hoặc thế chấp.',
    'Tham Lang': 'Nhà đẹp, có tham vọng sở hữu nhiều bất động sản, hay lắp hệ thống giám sát bảo vệ.',
    'Thiên Đồng': 'Hợp ở chung cư, khu phân lô đông người, gần trường học nhà trẻ, dễ có vài căn nhà nhỏ hoặc đồng sở hữu.',
    'Thiên Cơ': 'Hợp nhà riêng mặt đất, xung quanh nhiều cây cối hoặc gần cơ sở cơ khí xưởng máy.',
    'Thiên Lương': 'Có duyên đất đai thường nhờ nữ giới mang lại, gần phòng khám, bệnh viện hoặc trường học.',
    'Thái Âm': 'Nhà do phụ nữ đứng tên hoặc quản lý.',
    'Thái Dương': 'Nhà mặt phố thoáng sáng, ưu tiên hướng Đông, nhiều nam giới ra vào hoặc thừa hưởng cơ nghiệp ông cha.',
    'Cự Môn': 'Nhà có cửa chính rộng mở, gần trục đường lớn hoặc dòng sông cũ đã lấp, không gian thường có tiếng ồn.'
  };

  function getDienVcdDesc(oppChinh, oppIdx, dienSc) {
    var pair = oppChinh.slice().sort().join('+');
    var chiOpp = CHI[oppIdx];
    var hasKyHinh = !!(dienSc && (dienSc.tptcSet['Hóa Kỵ'] || dienSc.tptcSet['Thiên Hình']));
    var map = {
      'Cự Môn+Thiên Đồng': 'Điền Vô Chính Diệu gặp Cự Đồng tại ' + chiOpp + ': ít để tâm giữ cố định một nơi' + (hasKyHinh ? ', dễ vướng tranh chấp đất thờ họ do có Kỵ Hình hội chiếu.' : '.'),
      'Thiên Đồng+Thiên Lương': 'Điền Vô Chính Diệu gặp Đồng Lương tại ' + chiOpp + ': có thể mua nhà để đấy đầu tư hoặc hưởng phúc chỗ ở thuận tiện.',
      'Tham Lang+Tử Vi': 'Điền Vô Chính Diệu gặp Tử Tham tại ' + chiOpp + ': thích nhà có gu thẩm mỹ, nhưng dễ thay đổi chỗ ở theo sự nghiệp.',
      'Thái Dương+Thiên Lương': 'Điền Vô Chính Diệu gặp Dương Lương tại ' + chiOpp + ': cơ ngơi sáng sủa đẹp mắt nhưng tránh đồng sở hữu phức tạp.',
      'Liêm Trinh+Tham Lang': 'Điền Vô Chính Diệu gặp Liêm Tham tại ' + chiOpp + ': dễ chuyển chỗ ở theo công việc kinh doanh hoặc đối tác.',
      'Thái Âm+Thiên Cơ': 'Điền Vô Chính Diệu gặp Cơ Âm tại ' + chiOpp + ': phù hợp đầu tư tích lũy nhẹ hoặc nhà yên tĩnh nhiều cây xanh.',
      'Thái Âm+Thái Dương': 'Điền Vô Chính Diệu gặp Nhật Nguyệt tại ' + chiOpp + ': có cơ hội sở hữu bất động sản nhưng dễ biến động theo chu kỳ vận.',
      'Cự Môn+Thiên Cơ': 'Điền Vô Chính Diệu gặp Cơ Cự tại ' + chiOpp + ': cần kiểm tra kỹ hợp đồng và quy hoạch trước khi xuống tiền.',
      'Thái Âm+Thiên Đồng': 'Điền Vô Chính Diệu gặp Đồng Âm tại ' + chiOpp + ': thiên về không gian ở thoáng mát, gần mặt nước.',
      'Tham Lang+Vũ Khúc': 'Điền Vô Chính Diệu gặp Tham Vũ tại ' + chiOpp + ': dễ bùng phát cơ hội nhà đất ở trung hậu vận.',
      'Cự Môn+Thái Dương': 'Điền Vô Chính Diệu gặp Cự Nhật tại ' + chiOpp + ': ở vị trí góc nên giao dịch mua bán nhanh nhưng nhớ phòng tranh chấp lời nói.',
      'Thiên Cơ+Thiên Lương': 'Điền Vô Chính Diệu gặp Cơ Lương tại ' + chiOpp + ': chỗ ở ổn định dần theo thời gian, tránh mua bán vội.'
    };
    return map[pair] || ('Điền Trạch Vô Chính Diệu mượn thế đối cung ' + (oppChinh.join(', ') || 'bình hòa') + ' tại ' + chiOpp + ', tâm lý sống linh hoạt ít cố chấp một nơi.');
  }

  function evalNhaDatBds(chart) {
    var dienCell = chart.keyMap['Điền Trạch'] || chart.cells[0];
    var dienSc = makeScope(chart, dienCell.idx);
    var menhScBds = makeScope(chart, chart.menhIdx);
    var taiCellBds = chart.keyMap['Tài Bạch'] || chart.cells[0];
    var taiScBds = makeScope(chart, taiCellBds.idx);
    var quanCellBds = chart.keyMap['Quan Lộc'] || chart.cells[0];
    var quanScBds = makeScope(chart, quanCellBds.idx);

    var dienKK = classifyKhongKiepTier(dienSc, chart);
    var taiKK = classifyKhongKiepTier(taiScBds, chart);
    var quanKK = classifyKhongKiepTier(quanScBds, chart);
    var dienSongLocInfo = detectSongLocWithNhiHop(chart, dienCell.idx);
    var dienPhanViKy = detectPhanViKyCach(chart, dienCell);
    var dienPvkFriction = evalPhanViKyFriction(chart, dienCell, dienPhanViKy);
    var dienPhiFlow = tracePhiTinhNgaCungChain(chart, dienCell.idx);
    var dienEffTier = dienKK.effectiveTier;
    var taiEffTier = taiKK.effectiveTier;
    var quanEffTier = quanKK.effectiveTier;

    var dIdx = dienCell.idx;
    var isTuSinh = dIdx === 2 || dIdx === 5 || dIdx === 8 || dIdx === 11;
    var isMaoDauNgo = dIdx === 3 || dIdx === 6 || dIdx === 9;
    var isThinTuat = dIdx === 4 || dIdx === 10;

    var hasMovingGood = (dienSc.tptcSet['Hóa Lộc'] && (dienSc.tptcSet['Đại Hao'] || dienSc.tptcSet['Tiểu Hao'] || dienSc.tptcSet['Thiên Mã'])) ||
      dienSc.selfSet['Đường Phù'] || (dienSc.selfSet['Hóa Lộc'] && dienSc.selfSet['Vũ Khúc']) || dienSongLocInfo.hasSongLoc;
    var hasHuHao = !!(dienSc.tptcSet['Thiên Hư'] && (dienSc.tptcSet['Đại Hao'] || dienSc.tptcSet['Tiểu Hao']));
    // Phản Vi Kỳ Cách hoặc Không Kiếp Tầng 1 KHÔNG bị ép thận trọng
    var hasHeavyDienRisk = !dienPhanViKy.isPhanViKy && (hasHuHao || dienEffTier >= 2);

    var hasDienBdsStars = !!(dienSc.selfSet['Thất Sát'] || dienSc.selfSet['Thiên Việt'] || dienSc.selfSet['Đường Phù'] ||
      dienSc.selfSet['Thiên Phủ'] || dienSc.selfSet['Thái Âm']);
    var hasMtqLocMaKK1 =
      (menhScBds.tptcSet['Hóa Lộc'] || menhScBds.tptcSet['Lộc Tồn'] || taiScBds.tptcSet['Hóa Lộc'] || taiScBds.tptcSet['Lộc Tồn']) &&
      (menhScBds.tptcSet['Thiên Mã'] || taiScBds.tptcSet['Thiên Mã'] || quanScBds.tptcSet['Thiên Mã'] || menhScBds.oppSet['Thiên Mã']) &&
      (taiEffTier === 1 || quanEffTier === 1);

    var hasHoldStars = isThinTuat || dienSc.selfSet['Cô Thần'] || dienSc.selfSet['Quả Tú'] ||
      dienSc.selfSet['Thiên Tướng'] || dienSc.selfSet['Liêm Trinh'] || dienSc.selfSet['Lộc Tồn'] || dienSc.selfSet['Hóa Kỵ'];

    var strategy = 'tich_luy';
    var strategyLabel = 'Tích lũy chắc chắn / An cư lâu dài';
    if (dienPhanViKy.isPhanViKy) {
      strategy = 'tich_luy';
      strategyLabel = 'Phản Vi Kỳ Cách tại Điền Trạch (Tam Không đắc Song Lộc + Hóa Khoa chế sát): giàu nhờ nhà đất nhưng không nhàn hạ — phải vất vả xoay vốn vay mượn và chịu áp lực nợ nần' +
        (dienPvkFriction.hasTrietMobility ? '; Triệt làm "van giảm nhiệt" kìm hung sát nhưng cũng dễ khiến giai đoạn đầu chuyển trọ, đổi chỗ ở nhiều lần mới an cư' : '') +
        (dienPvkFriction.hasLivingFlaw ? '; dễ vướng tỳ vết sinh hoạt nhỏ nơi ở (hàng xóm ồn ào/khó chịu hoặc nhà hay bừa bộn)' : '') +
        ', nhờ Hóa Khoa kiểm soát rủi ro nên kết quả có lợi';
    } else if (hasHeavyDienRisk) {
      strategy = 'than_trong';
      strategyLabel = dienEffTier === 3
        ? 'Cảnh báo Không Kiếp Tầng 3 tại Điền (+ Sát + Hao + Kỵ/Hình): tránh đầu cơ liều lĩnh, kiểm tra chặt pháp lý để ngừa tranh chấp và vi phạm pháp luật'
        : 'Thận trọng đầu cơ BĐS — ưu tiên giữ tiền mặt và kiểm tra pháp lý';
    } else if (((isTuSinh || isMaoDauNgo) && hasMovingGood && !isThinTuat) || (hasDienBdsStars && hasMtqLocMaKK1)) {
      strategy = 'luot_moi_gioi';
      strategyLabel = (dienKK.hasKKLocal && dienEffTier === 1)
        ? 'Đầu tư, môi giới BĐS & Dụng Không Kiếp: vay tiền ngân hàng mua nhà, mua đất (đòn bẩy BĐS có kiểm soát dòng tiền)'
        : (hasMtqLocMaKK1
          ? 'Phù hợp đầu tư & môi giới BĐS, mua bán luân chuyển tài sản (kết hợp đòn bẩy vốn vay kiểm soát tốt dòng tiền)'
          : 'Phù hợp mua bán, lướt sóng hoặc môi giới BĐS');
    } else if (dienKK.hasKKLocal && dienEffTier === 1) {
      strategy = hasHoldStars ? 'tich_luy_cho_thue' : 'tich_luy';
      strategyLabel = 'Dụng Không Kiếp tại Điền (Tầng 1): ban đầu vất vả tích lũy nhưng biết quản lý dòng vốn sẽ dễ vay tiền ngân hàng mua nhà, mua đất (đòn bẩy BĐS có kiểm soát dòng tiền)';
    } else if (dienSongLocInfo.hasSongLoc && dienSongLocInfo.mode === 'nhi_hop') {
      strategy = 'tich_luy';
      strategyLabel = 'Minh Lộc Ám Lộc qua Nhị hợp tại Điền Trạch: thuận tích lũy BĐS, dễ thu lợi từ nhà đất và nguồn lực gia tộc hỗ trợ';
    } else if (hasHoldStars) {
      strategy = 'tich_luy_cho_thue';
      strategyLabel = 'Phù hợp mua giữ dài hạn, cho thuê hoặc thừa kế bền vững';
    }

    var shapeParts = [];
    if (dienCell.chinh && dienCell.chinh.length) {
      for (var i = 0; i < dienCell.chinh.length; i++) {
        var st = dienCell.chinh[i];
        if (DIEN_14_SHAPES[st]) {
          shapeParts.push(DIEN_14_SHAPES[st]);
          if (st === 'Thái Âm' && BRIGHT['Thái Âm'] && BRIGHT['Thái Âm'][dienCell.idx] < 2) {
            shapeParts.push('Thái Âm ở vị trí tối nên thế nhà thường quay lưng hoặc lệch mặt đường chính.');
          }
        }
      }
      if (dienCell.chinh.indexOf('Cự Môn') !== -1 && dienSc.tptcSet['Đại Hao'] && dienSc.tptcSet['Hồng Loan']) {
        shapeParts.push('Hội cách Đại Hồng Môn: cửa nhà rộng rãi sáng sủa, thuận lợi mở rộng cơ ngơi.');
      }
    } else {
      shapeParts.push(getDienVcdDesc(dienSc.oppCell.chinh || [], dienSc.oppCell.idx, dienSc));
    }
    if (isTuSinh) {
      var taHuuDien = [dienSc.selfSet['Tả Phụ'] ? 'Tả Phụ' : '', dienSc.selfSet['Hữu Bật'] ? 'Hữu Bật' : ''].filter(Boolean);
      shapeParts.push(taHuuDien.length
        ? ('Điền ở bốn cung góc có ' + taHuuDien.join(' và ') + ' đồng cung: dễ có nhà hai đến ba mặt tiền.')
        : 'Điền ở bốn cung góc (Dần Thân Tỵ Hợi): dễ có nhà hai mặt tiền hoặc góc đường.');
    }
    if (dienSc.selfSet['Tam Thai'] || dienSc.selfSet['Bát Tọa'] || (dienSc.tptcSet['Long Trì'] && dienSc.tptcSet['Phượng Các'])) {
      shapeParts.push('Có Thái Tọa / Long Phượng: không gian nhà ở khang trang, cao ráo.');
    }
    var houseShape = shapeParts.join(' ');

    var neighborhood = [
      'Phía trước nhà (Xung chiếu ' + dienSc.oppCell.cungKey + ' - ' + dienSc.oppCell.chi + '): ' + (dienSc.oppCell.chinh.join(', ') || 'Vô Chính Diệu') + '.',
      'Bên trái & bên phải (Tiếp giáp ' + dienSc.tgLeftCell.chi + ' và ' + dienSc.tgRightCell.chi + '): cần giữ hòa khí láng giềng hai bên.',
      'Phía sau nhà (Lục hội ' + dienSc.lhCell.cungKey + ' - ' + dienSc.lhCell.chi + '): ' + (dienSc.lhCell.chinh.join(', ') || 'Vô Chính Diệu') + '.',
      'Thế Nhị hợp Điền Trạch nối với cung ' + dienSc.nhCell.cungKey + ' (' + dienSc.nhCell.chi + ').'
    ];
    if (dienSc.nhSet['Tả Phụ'] || dienSc.nhSet['Hữu Bật']) {
      var taHuuNhDien = [dienSc.nhSet['Tả Phụ'] ? 'Tả Phụ' : '', dienSc.nhSet['Hữu Bật'] ? 'Hữu Bật' : ''].filter(Boolean);
      neighborhood.push(taHuuNhDien.join(' và ') + ' nhị hợp Điền: trong đời dễ có cơ hội mua gộp thêm nhà đất hàng xóm cạnh bên.');
    }

    if (dienSongLocInfo.hasSongLoc && dienSongLocInfo.mode === 'nhi_hop') {
      neighborhood.push('Minh Lộc Ám Lộc qua Nhị hợp: Lộc Tồn trong Tam hợp Điền kết hợp Hóa Lộc tại ' + dienSongLocInfo.hlCung + ' (hoặc ngược lại) hợp thành thế Song Lộc ngầm trợ lực tài sản nhà đất.');
    }
    if (dienPhiFlow.isMultiHopNgaFlow) {
      neighborhood.push('Mạch Phi Tinh Ngã cung khép kín: Điền Tự Hóa Lộc chuyển Kỵ sang ' + dienPhiFlow.ky1Cung + ' (Ngã cung — lao tâm lo nghĩ) rồi chuyển tiếp về ' + dienPhiFlow.ky2Cung + ' (Ngã cung), đối cung Điền không bị Kỵ xung chiếu nên giữ trọn Lộc nhà đất.');
    }

    var moveCount = 0;
    if (isTuSinh) moveCount++;
    if (dienSc.tptcSet['Thiên Mã']) moveCount++;
    if (dienSc.selfSet['Đại Hao'] || dienSc.selfSet['Tiểu Hao'] || dienSc.selfSet['Vũ Khúc'] || dienSc.selfSet['Phá Quân']) moveCount++;
    if (dienCell.triet || dienSc.isVCD) moveCount++;
    var stability = dienPhanViKy.isPhanViKy
      ? ('Dù kết cục dựng được tài sản nhà đất vững nhờ Hóa Khoa kiểm soát đòn bẩy vốn vay, hành trình ban đầu vất vả với áp lực xoay vốn và trả nợ' +
        (dienPvkFriction.hasTrietMobility ? '; Triệt đóng vai trò "van giảm nhiệt" chiết giảm bớt hung sát Không Kiếp/Hỏa nhưng lại cắt nhịp an cư khiến giai đoạn đầu dễ phải chuyển trọ, chuyển đổi nhà ở nhiều lần mới ổn định' : '') +
        (dienPvkFriction.hasLivingFlaw ? '. Ngoài ra, dù ở nhà khang trang vẫn dễ vướng một điểm bất như ý thường trực như hàng xóm khó ưa/ồn ào hoặc không gian nhà đôi lúc bừa bộn dù chăm dọn dẹp' : '') + '.')
      : (moveCount >= 2
        ? 'Xu hướng hay thay đổi chỗ ở, sửa sang hoặc luân chuyển nhiều bất động sản trong đời.'
        : 'Xu hướng ổn định chỗ ở lâu dài, ít muốn dời chuyển khi đã an cư.');

    var warnings = [];
    if (dienPhanViKy.isPhanViKy) {
      warnings.push('Phản Vi Kỳ Cách tại Điền Trạch (Tam Không đắc Song Lộc + Hóa Khoa chế sát): có Không Kiếp' +
        (dienPvkFriction.hasDebtPressure ? ' đi kèm Hỏa Tinh/Thiên Hư/Tuế Phá nên vẫn vất vả, phải vay mượn và chịu áp lực trả nợ đáng kể chứ không nhàn hạ' : ' nên bước đầu tạo lập vẫn vất vả, cần xoay vốn vay có tính toán') +
        '; nhờ Hóa Khoa tính toán kỹ nên kiểm soát được rủi ro, kết quả có lợi.');
      if (dienPvkFriction.hasTrietMobility) {
        warnings.push('Tính hai mặt của Triệt ("van giảm nhiệt"): một mặt chiết giảm hung sát của Không Kiếp/Hỏa, mặt khác làm nhịp an cư thuở đầu bị xáo trộn nên dễ chuyển trọ hoặc đổi chỗ ở nhiều lần trước khi ổn định.');
      }
      if (dienPvkFriction.hasLivingFlaw) {
        warnings.push('Tỳ vết sinh hoạt/môi trường sống (Phá Quân + Không Kiếp + Triệt + Hỏa/Hư/Hình): ở nhà nào cũng dễ gặp một điểm khó chịu nhỏ như hàng xóm ồn ào/khó ưa hoặc nhà cửa đôi lúc dễ bừa bộn dù siêng dọn dẹp.');
      }
    } else if (dienEffTier === 3) {
      warnings.push('Cảnh báo Không Kiếp Tầng 3 tại Điền Trạch (+ Lục sát + Hao Bại + Hóa Kỵ/Thiên Hình — xấu nhất): tuyệt đối tránh giao dịch giấy tay, lách luật hoặc đầu cơ liều lĩnh dễ vướng kiện tụng và vi phạm pháp luật.');
    } else if (dienEffTier === 2) {
      warnings.push('Cảnh báo Không Kiếp Tầng 2 tại Điền Trạch (+ Lục sát + Hao Bại): rủi ro hao tán dòng tiền lớn, tránh vay quá sức.');
    } else if (dienKK.hasKKLocal && dienEffTier === 1) {
      warnings.push('Dụng Không Kiếp tại Điền Trạch (Tầng 1 — chưa hẳn xấu): thuở ban đầu tích lũy nhà đất vất vả mới bền; biết quản lý dòng vốn thì dễ vay tiền ngân hàng mua nhà, mua đất có kiểm soát.');
    } else if (taiKK.hasKKLocal && taiEffTier === 1) {
      warnings.push('Tài Bạch có Không Kiếp đơn thuần (Tầng 1): dễ huy động vốn vay đầu tư (Dụng Không Kiếp) hỗ trợ mua bán, đầu tư BĐS khi giữ kỷ luật dòng tiền.');
    }
    if (dienSc.tptcSet['Thiên Khốc'] && dienSc.tptcSet['Thiên Hư']) {
      warnings.push('Khốc Hư tại Tam phương Điền: lưu ý chống thấm dột mái trần, nứt tường bong sơn và mối mọt đồ gỗ.');
    }
    if (dienSc.tptcSet['Thiên Cơ'] && dienSc.tptcSet['Hỏa Tinh'] && dienSc.tptcSet['Tuế Phá'] && dienSc.tptcSet['Mộ']) {
      warnings.push('Cơ Hỏa Tuế Phá Mộ tại Điền: kiểm tra kỹ hệ thống chống sét và tiếp địa an toàn điện.');
    }
    if (dienSc.selfSet['Thiên Việt'] && dienSc.selfSet['Hỏa Tinh']) {
      warnings.push('Việt Hỏa đồng cung Điền: chú ý phòng chống cháy nổ, an toàn bếp và đường dây điện.');
    }
    if ((dienSc.tptcSet['Long Trì'] || dienSc.tptcSet['Lưu Hà']) && dienSc.tptcSet['Đà La']) {
      warnings.push('Long Trì / Lưu Hà gặp Đà La: quanh nơi ở dễ gần kênh rãnh thoát nước hoặc khu vực ẩm thấp dễ ứ đọng.');
    }
    if (dienSc.nhSet['Địa Kiếp']) {
      warnings.push('Điền Trạch nhị hợp Địa Kiếp: kiểm tra kỹ nền đất trước khi mua, đề phòng đất gần khu mộ cũ.');
    }
    if (dienSc.selfSet['Linh Tinh']) {
      warnings.push('Linh Tinh tại Điền: giữ nếp thờ tự trang nghiêm và không gian nhà thông thoáng.');
    }
    if (!warnings.length) {
      warnings.push('Cảnh quan nhà ở tương đối lành; khi giao dịch chỉ cần rà soát kỹ sổ sách pháp lý và phong thủy thông gió.');
    }

    return {
      strategy: strategy,
      strategyLabel: strategyLabel,
      houseShape: houseShape,
      neighborhood: neighborhood,
      stability: stability,
      warnings: warnings
    };
  }

  // =========================================================================
  // PHẦN 4: BỆNH TẬT & 5 GIÁC QUAN
  // =========================================================================
  var STAR_ORGAN_MAP = {
    'Tử Vi': 'Hệ tim mạch, tuần hoàn và huyết áp.',
    'Thiên Phủ': 'Lục phủ ngũ tạng, dạ dày và hấp thu (cần giữ ăn uống điều độ).',
    'Vũ Khúc': 'Răng miệng và hệ gân xương.',
    'Liêm Trinh': 'Máu huyết, tuần hoàn và các chứng mãn tính dai dẳng.',
    'Thiên Tướng': 'Vùng đầu mặt, mắt và độ nhạy cảm tâm lý dễ căng thẳng.',
    'Phá Quân': 'Chức năng gan, chuyển hóa và phòng viêm loét dạ dày hoặc ngoài da.',
    'Thất Sát': 'Hệ hô hấp và phổi.',
    'Tham Lang': 'Da liễu, dị ứng ngoài da và hệ tiết niệu.',
    'Thiên Cơ': 'Hệ thần kinh, tay chân và xương khớp.',
    'Thiên Đồng': 'Vị giác, bụng và hệ tiêu hóa nhạy cảm với thức ăn lạ.',
    'Thiên Lương': 'Khứu giác, vùng đầu và tiêu hóa nhẹ.',
    'Thái Dương': 'Thị giác và mắt trái.',
    'Thái Âm': 'Thính giác, mắt phải và hệ nội tiết.',
    'Cự Môn': 'Xúc giác, vòm họng, răng miệng và hệ tiêu hóa bài tiết.',
    'Bạch Hổ': 'Xương cốt, khớp và tuần hoàn máu.',
    'Thiên Mã': 'Chân tay, bệnh thấp khớp và an toàn khi điều khiển phương tiện.',
    'Thiên Khốc': 'Đường hô hấp trên, viêm xoang, dị ứng phấn hoa hoặc hải sản.',
    'Tam Thai': 'Vùng trán, thần kinh tọa và hệ vận động khớp.',
    'Bát Tọa': 'Vùng cằm, xương khớp và cần giữ vận động tránh tê thấp.',
    'Hỏa Tinh': 'Chứng viêm nhiệt, sốt cao và an toàn điện lửa.',
    'Linh Tinh': 'Rối loạn giấc ngủ, căng thẳng thần kinh hoặc chứng hàn nhiệt.',
    'Bệnh Phù': 'Sức đề kháng, dễ ốm vặt kéo dài.',
    'Lưu Hà': 'Lưu ý an toàn sông nước và các bệnh lây truyền theo đường nước.',
    'Thiên Diêu': 'Thị lực và mức độ nhạy cảm tâm lý.'
  };

  // Bảng 28 Sao Cơ Thể (Tử Vi Ứng Dụng Bửu Đình — chuẩn hóa Địa Không / Thiên Không)
  var BUU_DINH_28_STARS = {
    'Thái Dương': { part: 'Đôi mắt, đầu, tim mạch, huyết áp', risk: 'đau nửa đầu, mỏi/cận thị, biến động huyết áp' },
    'Thái Âm': { part: 'Thận, bàng quang, máu huyết, nội tiết', risk: 'suy nhược âm hàn, thận thủy, rối loạn nội tiết' },
    'Thiên Đồng': { part: 'Hệ tiêu hóa, dạ dày, đường ruột', risk: 'viêm ruột, đau dạ dày, rối loạn tiêu hóa' },
    'Cự Môn': { part: 'Miệng, vòm họng, thanh quản, răng lợi', risk: 'viêm họng, trào ngược dạ dày, nhiệt miệng' },
    'Tử Vi': { part: 'Quả tim, lồng ngực, cột sống, tủy sống', risk: 'tim mạch, huyết áp, thoái hóa đốt sống' },
    'Vũ Khúc': { part: 'Phổi, phế quản, xương cốt, lá lách', risk: 'viêm phế quản, kết sỏi hoặc can thiệp dao kéo' },
    'Liêm Trinh': { part: 'Hệ tuần hoàn mao mạch, máu huyết, tủy', risk: 'dị ứng da kéo dài, nội nhiệt, bệnh mãn tính' },
    'Thiên Phủ': { part: 'Dạ dày, tỳ vị, khoang ngực, nội tạng', risk: 'đau dạ dày, ứ trệ tiêu hóa, chuyển hóa' },
    'Thiên Tướng': { part: 'Khuôn mặt, da mặt, cơ bắp, thần kinh mặt', risk: 'mụn nhọt da mặt, căng cơ hoặc thần kinh ngoại biên' },
    'Thất Sát': { part: 'Xương cốt, phổi, thanh quản', risk: 'chấn thương xương khớp, hô hấp, phẫu thuật' },
    'Phá Quân': { part: 'Hệ bài tiết, ruột già, bàng quang, vùng chậu', risk: 'viêm bàng quang, sỏi tiết niệu, tiêu hóa dưới' },
    'Tham Lang': { part: 'Gan, mật, nội tiết, thận', risk: 'men gan cao, gan nhiễm mỡ, sỏi mật, đường huyết' },
    'Thiên Cơ': { part: 'Hệ thần kinh trung ương, gân cốt tứ chi', risk: 'suy nhược thần kinh, mất ngủ, đau dây thần kinh' },
    'Thiên Lương': { part: 'Đỉnh đầu, sống lưng, hệ miễn dịch', risk: 'đau đầu theo thời tiết, đau lưng (sao giải bệnh tốt)' },
    'Kình Dương': { part: 'Đầu, mắt, xương khớp, vết thương hở', risk: 'phẫu thuật, sỏi cứng, chấn thương va đập' },
    'Đà La': { part: 'Tai, màng nhĩ, gân chìm, khớp mãn tính', risk: 'ù tai, viêm tai giữa, thoái hóa khớp kéo dài' },
    'Hỏa Tinh': { part: 'Thân nhiệt, tim mạch, huyết áp cao', risk: 'sốt cao, bốc hỏa, tai nạn điện lửa' },
    'Linh Tinh': { part: 'Thần kinh thực vật, tâm lý, giấc ngủ', risk: 'stress âm ỉ, mất ngủ kéo dài, rối loạn thần kinh' },
    'Địa Không': { part: 'Não bộ, tiền đình, khoang cơ thể (Thiên Không(BĐ) - sao giờ)', risk: 'choáng váng, tụt sức đột ngột, ngã từ trên cao' },
    'Thiên Không': { part: 'Tâm lý lý tưởng, suy nhược tinh thần (sao vòng Thái Tuế)', risk: 'suy nhược thần kinh, hoa mắt, hụt hơi khi gặp sát tinh' },
    'Địa Kiếp': { part: 'Máu huyết, vết mổ sâu, mô mềm', risk: 'viêm nhiễm sâu, sẹo mổ, sự cố thể lực đột ngột' },
    'Hóa Kỵ': { part: 'Khí huyết ứ trệ, dịch nhầy, chuyển hóa', risk: 'dị ứng thuốc/thực phẩm, viêm mũi xoang ứ dịch' },
    'Thiên Hình': { part: 'Da thịt, vết sẹo mổ, xương khớp', risk: 'can thiệp dao kéo, vết khâu mổ, va chạm vật nhọn' },
    'Bệnh Phù': { part: 'Hệ miễn dịch, sức đề kháng tổng thể', risk: 'ốm vặt dai dẳng, suy nhược khi trái gió trở trời' },
    'Thiên Y': { part: 'Cơ chế phục hồi, đề kháng tự nhiên', risk: 'dấu hiệu gặp thầy giỏi thuốc hay, mau hồi phục' },
    'Hồng Loan': { part: 'Máu huyết, tĩnh mạch, tuần hoàn', risk: 'xuất huyết nhẹ, giãn tĩnh mạch, huyết áp theo cảm xúc' },
    'Bạch Hổ': { part: 'Xương cốt, răng, tủy sống', risk: 'loãng xương, đau răng hàm, va chạm giao thông' },
    'Thiên Mã': { part: 'Đôi chân, cánh tay, khớp gối, dây chằng', risk: 'trật khớp, căng dây chằng, an toàn xe cộ' },
    'Phi Liêm': { part: 'Lông, tóc, đường dẫn khí hô hấp', risk: 'rụng tóc, dị ứng đường hô hấp trên' }
  };

  var KHAM_THIEN_BODY_CHI = ['Mật', 'Gan', 'Phổi', 'Đại tràng', 'Vị (dạ dày)', 'Tỳ (lá lách)', 'Tim', 'Tiểu tràng', 'Bàng quang', 'Thận', 'Tâm bào', 'Tam tiêu'];

  var LP_BENH_LY_SAO = {
    'Thiên Cơ': { name: 'Thiên Cơ', organ: 'hệ thần kinh, giấc ngủ, gan mật và gân cốt tứ chi' },
    'Thái Dương': { name: 'Thái Dương', organ: 'tim mạch, huyết áp, tuần hoàn não và thị lực' },
    'Vũ Khúc': { name: 'Vũ Khúc', organ: 'hệ hô hấp, phổi, răng lợi, xương khớp và nguy cơ kết sỏi' },
    'Thiên Đồng': { name: 'Thiên Đồng', organ: 'hệ tiêu hóa, dạ dày, đường ruột và bàng quang' },
    'Liêm Trinh': { name: 'Liêm Trinh', organ: 'tuần hoàn khí huyết, nội nhiệt và các chứng viêm dị ứng' },
    'Thái Âm': { name: 'Thái Âm', organ: 'chức năng thận, tiết niệu, thị lực và nội tiết' },
    'Tham Lang': { name: 'Tham Lang', organ: 'chuyển hóa gan thận, đường huyết và axit uric' },
    'Cự Môn': { name: 'Cự Môn', organ: 'tiêu hóa trên, vòm họng, răng miệng và bệnh theo mùa' },
    'Văn Xương': { name: 'Văn Xương', organ: 'thần kinh thực vật, khí quản và chất lượng giấc ngủ' },
    'Văn Khúc': { name: 'Văn Khúc', organ: 'thần kinh cảm xúc, giấc ngủ sâu và đường tiết niệu' }
  };

  // Tính Xuyến Liên Kỵ thuần JS phục vụ R4 Sức khỏe (Thể = Tật Ách | Dụng = Mệnh, Phúc, Di, Huynh, Tử)
  function computeXuyenLienKyForHealth(chart) {
    var cells = chart.cells;
    var phiListAll = cells.map(function (_, idx) { return getPhiList(chart, idx); });
    var starKyOf = phiListAll.map(function (pl) { return (pl[3] && pl[3].star) || ''; });
    var destKyOf = phiListAll.map(function (pl) { return (pl[3] && typeof pl[3].to === 'number') ? pl[3].to : 0; });

    var nienKyStar = chart.nienTH && chart.nienTH[3] ? chart.nienTH[3] : '';
    var nienKyCell = 0;
    if (nienKyStar) {
      for (var ci = 0; ci < 12; ci++) {
        if (getCellStars(cells[ci]).indexOf(nienKyStar) !== -1) {
          nienKyCell = ci;
          break;
        }
      }
    }
    var menhKyCell = destKyOf[chart.menhIdx];
    var isTuKy = function (i) { return destKyOf[i] === i; };
    var isLuuXuat = function (i) { return destKyOf[i] === m12(i + 6); };

    var activeKeys = ['Tật Ách', 'Mệnh', 'Phúc Đức', 'Thiên Di', 'Huynh Đệ', 'Tử Tức'];
    var activeSet = {};
    activeKeys.forEach(function (k) {
      if (chart.keyMap[k]) activeSet[chart.keyMap[k].idx] = true;
    });

    var interNodes = {};
    Object.keys(activeSet).forEach(function (k) {
      var c = Number(k);
      var d = destKyOf[c];
      if (d !== c) interNodes[d] = true;
    });
    if (!isTuKy(nienKyCell)) interNodes[destKyOf[nienKyCell]] = true;

    var sources = [];
    if (nienKyStar) sources.push({ startCell: nienKyCell, star: nienKyStar, isNien: true });
    Object.keys(activeSet).forEach(function (k) {
      var c = Number(k);
      if (c !== nienKyCell && !interNodes[c] && !isTuKy(c)) {
        sources.push({ startCell: destKyOf[c], star: starKyOf[c], isNien: false });
      }
    });

    var countIn = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (nienKyStar) countIn[nienKyCell]++;
    Object.keys(activeSet).forEach(function (k) {
      var c = Number(k);
      if (!isTuKy(c)) countIn[destKyOf[c]]++;
    });

    var canTransfer = function (c) {
      return !isTuKy(c) && (c === nienKyCell || c === menhKyCell || !!activeSet[c] || countIn[c] >= 2);
    };

    var traces = sources.map(function (src) {
      var visited = [src.startCell];
      var starsPassed = src.star ? [src.star] : [];
      var curr = src.startCell;
      for (var step = 0; step < 12; step++) {
        if (!canTransfer(curr)) break;
        var next = destKyOf[curr];
        if (starKyOf[curr]) starsPassed.push(starKyOf[curr]);
        if (visited.indexOf(next) !== -1) {
          visited.push(next);
          break;
        }
        visited.push(next);
        curr = next;
        countIn[curr]++;
      }
      return { path: visited, starsPassed: starsPassed };
    });

    var axisStats = [];
    for (var ax = 0; ax < 6; ax++) {
      var c1 = ax;
      var c2 = m12(ax + 6);
      var touching = traces.filter(function (t) { return t.path.indexOf(c1) !== -1 || t.path.indexOf(c2) !== -1; });
      if (!touching.length) continue;
      var kyCount = touching.length;
      if (isLuuXuat(c1) && !activeSet[c1] && c1 !== nienKyCell) kyCount++;
      if (isLuuXuat(c2) && !activeSet[c2] && c2 !== nienKyCell) kyCount++;
      var starsMap = {};
      touching.forEach(function (t) { t.starsPassed.forEach(function (st) { starsMap[st] = true; }); });
      axisStats.push({
        axisTitle: cells[c1].cungKey + ' – ' + cells[c2].cungKey,
        kyCount: kyCount,
        stars: Object.keys(starsMap)
      });
    }
    axisStats.sort(function (a, b) { return b.kyCount - a.kyCount; });
    var maxKy = axisStats.length ? axisStats[0].kyCount : 0;

    var tatIdx = (chart.keyMap['Tật Ách'] || cells[0]).idx;
    var menhIdx = chart.menhIdx;
    var phucIdx = (chart.keyMap['Phúc Đức'] || cells[0]).idx;
    var huynhIdx = (chart.keyMap['Huynh Đệ'] || cells[0]).idx;

    var directSources = {};
    [tatIdx, menhIdx, phucIdx, huynhIdx].forEach(function (ci) {
      var st = starKyOf[ci];
      if (st) directSources[st] = (directSources[st] || 0) + 1;
    });
    if (nienKyStar) directSources[nienKyStar] = (directSources[nienKyStar] || 0) + 1;

    var starMaxAxisKy = {};
    axisStats.forEach(function (axItem) {
      axItem.stars.forEach(function (st) {
        if (!starMaxAxisKy[st] || axItem.kyCount > starMaxAxisKy[st]) starMaxAxisKy[st] = axItem.kyCount;
      });
    });

    var highProbItems = [];
    Object.keys(LP_BENH_LY_SAO).forEach(function (st) {
      var axKy = starMaxAxisKy[st] || 0;
      var dirCnt = directSources[st] || 0;
      if (axKy === 0 && dirCnt === 0) return;
      var prob = 35 + (axKy * 12) + (dirCnt * 10);
      if (st === starKyOf[tatIdx]) prob += 12;
      if (st === nienKyStar) prob += 10;
      var stAtTat = getCellStars(cells[tatIdx]).indexOf(st) !== -1 || getCellStars(cells[m12(tatIdx + 6)]).indexOf(st) !== -1;
      if (stAtTat) prob += 10;
      prob = Math.min(95, prob);
      if (prob > 60) {
        highProbItems.push({ star: st, prob: prob, organ: LP_BENH_LY_SAO[st].organ });
      }
    });
    highProbItems.sort(function (a, b) { return b.prob - a.prob; });

    return {
      maxKy: maxKy,
      axisStats: axisStats,
      highProbItems: highProbItems.slice(0, 4),
      tatKyStar: starKyOf[tatIdx] || ''
    };
  }

  function evalBenhTat(input) {
    var chart = (input && input.keyMap && input.cells) ? input : adaptR(input);
    if (!chart) return null;

    var tatCell = chart.keyMap['Tật Ách'] || chart.cells[0];
    var menhCell = chart.cells[chart.menhIdx];
    var thanCell = chart.cells[chart.thanIdx];
    var phucCell = chart.keyMap['Phúc Đức'];
    var noCell = chart.keyMap['Nô Bộc'];
    var diCell = chart.keyMap['Thiên Di'];

    var tatSc = makeScope(chart, tatCell.idx);
    var menhSc = makeScope(chart, menhCell.idx);
    var thanSc = makeScope(chart, thanCell.idx);

    // 1. Giữ nguyên legacy organRisks, syndromeAlerts, warnings để tương thích ngược 100%
    var organRisks = [];
    var seen = {};
    var collectOrgans = function (cell, label) {
      if (!cell) return;
      var stars = getCellStars(cell);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        if (STAR_ORGAN_MAP[st] && !seen[st]) {
          seen[st] = true;
          organRisks.push(st + ' (' + label + '): ' + STAR_ORGAN_MAP[st]);
        }
      }
    };

    collectOrgans(tatCell, 'Tật Ách');
    collectOrgans(menhCell, 'Mệnh');
    collectOrgans(thanCell, 'Thân');
    if (phucCell) collectOrgans(phucCell, 'Phúc Đức');

    var senses = [];
    if (tatSc.tptcSet['Thái Dương'] || menhSc.tptcSet['Thái Dương']) senses.push('Thị giác (Thái Dương: mắt trái)');
    if (tatSc.tptcSet['Thái Âm'] || menhSc.tptcSet['Thái Âm']) senses.push('Thính giác & mắt phải (Thái Âm)');
    if (tatSc.tptcSet['Thiên Lương']) senses.push('Khứu giác (Thiên Lương)');
    if (tatSc.tptcSet['Thiên Đồng']) senses.push('Vị giác & tiêu hóa (Thiên Đồng)');
    if (tatSc.tptcSet['Cự Môn']) senses.push('Xúc giác & vòm họng (Cự Môn)');
    if (senses.length) {
      organRisks.push('Năm giác quan cần lưu tâm: ' + senses.join('; ') + '.');
    }

    var syndromeAlerts = detectSyndromes(chart);
    var warnings = [];

    var tatHasKK = !!(tatSc.tptcSet['Địa Không'] || tatSc.tptcSet['Địa Kiếp']);
    var tatHasTrietRescueBlock = !!(tatCell.triet && (tatHasKK || tatSc.selfSet['Hóa Khoa'] || tatSc.selfSet['Thiên Lương']));
    if (tatCell.tuan || tatCell.triet) {
      warnings.push(tatHasTrietRescueBlock
        ? 'Tật Ách có Triệt kèm Không Kiếp/sao giải → giảm hiệu lực cứu giải, cần tầm soát kỹ.'
        : ('Tật Ách có ' + (tatCell.tuan ? 'Tuần' : 'Triệt') + ' → kìm bớt phát tác gấp nhưng vẫn cần giữ nếp điều độ.'));
    }
    if (tatSc.selfSet['Lộc Tồn']) {
      warnings.push('Lộc Tồn cư Tật Ách → dễ tích bệnh mãn tính, cần khám định kỳ.');
    }
    if (tatSc.tptcSet['Hóa Kỵ'] && (tatSc.tptcSet['Thái Dương'] || tatSc.tptcSet['Thái Âm'])) {
      warnings.push('Nhật/Nguyệt gặp Hóa Kỵ → chú ý thị lực và áp lực thần kinh.');
    }
    if (tatSc.tptcSet['Bệnh Phù'] && tatSc.tptcSet['Lưu Hà']) {
      warnings.push('Bệnh Phù – Lưu Hà → phòng cảm nhiễm theo mùa.');
    }
    if (!warnings.length) {
      warnings.push('Nền thể chất quân bình; duy trì nhịp sinh hoạt điều độ.');
    }

    // 2. Trường phái 1: Phi Tinh Lương Phái (xuyenLienKy > 60%)
    var lpHealth = computeXuyenLienKyForHealth(chart);
    var lpTop = lpHealth.highProbItems;
    var lpRiskPct = lpTop.length ? lpTop[0].prob : Math.min(58, 35 + lpHealth.maxKy * 6);
    var lpTriggers = lpTop.map(function (it) {
      return it.star + ' (' + it.prob + '%) → lưu tâm ' + it.organ + '.';
    });
    var lpSummary = lpTop.length
      ? ('Mạch Kỵ hội ' + lpHealth.maxKy + ' nhánh qua Tật Ách, ' + lpTop.length + ' tinh diệu vượt 60%' + (tatHasKK ? ' (kèm Không Kiếp)' : '') + ' → ưu tiên tầm soát sớm.')
      : ('Mạch Kỵ Tật – Mệnh – Phúc quân bình (<60%) → theo dõi cơ địa theo ' + (lpHealth.tatKyStar || 'bản cung') + '.');

    // 3. Trường phái 2: Tử Vi Hiện Đại (Sao Tử Vi "trái tim" + checklist 4 nhóm thọ yểu & cứu giải)
    var tvCell = menhCell;
    for (var ti = 0; ti < 12; ti++) {
      if ((chart.cells[ti].chinh || []).indexOf('Tử Vi') !== -1) {
        tvCell = chart.cells[ti];
        break;
      }
    }
    var tvStars = getCellStars(tvCell);
    var tvBad = tvStars.filter(function (s) {
      return ['Triệt', 'Địa Kiếp', 'Địa Không', 'Hóa Kỵ', 'Đà La', 'Thiên Hình', 'Thất Sát', 'Tang Môn', 'Thiên Hư'].indexOf(s) !== -1;
    });
    var tvBright = BRIGHT['Tử Vi'] ? BRIGHT['Tử Vi'][tvCell.idx] : 1;
    var heartStatus = tvBad.length
      ? ('Tử Vi (' + BRIGHT_NAME[tvBright] + ') tại ' + tvCell.cungKey + ' gặp ' + tvBad.slice(0, 3).join(', ') + ' → giữ nhịp tim mạch, huyết áp.')
      : ('Tử Vi (' + BRIGHT_NAME[tvBright] + ') tại ' + tvCell.cungKey + ' sáng sạch → nền sinh lực tim mạch vững.');

    var mtFull = {};
    Object.keys(menhSc.tptcSet).forEach(function (k) { mtFull[k] = true; });
    Object.keys(thanSc.tptcSet).forEach(function (k) { mtFull[k] = true; });
    var hasDaiHongAn = !!(((mtFull['Hồng Loan'] || mtFull['Đào Hoa']) && mtFull['Ân Quang'] && mtFull['Thiên Quý']) || (mtFull['Thiên Quan'] && mtFull['Thiên Phúc']));
    var lm = (chart.raw && chart.raw.lunar && chart.raw.lunar.m) || 1;
    var gioChi = (chart.raw && chart.raw.gioChi) || '';
    var qshtHours = {
      1: ['Dần', 'Thân'], 4: ['Tý', 'Sửu', 'Dần', 'Thìn', 'Ngọ', 'Mùi', 'Thân', 'Tuất'],
      8: ['Tý', 'Dần', 'Mão', 'Thìn', 'Ngọ', 'Thân', 'Dậu', 'Tuất'], 10: ['Sửu', 'Mão', 'Thìn', 'Tỵ', 'Mùi', 'Dậu', 'Tuất', 'Hợi'],
      12: ['Tý', 'Dần', 'Thìn', 'Tỵ', 'Ngọ', 'Thân', 'Tuất', 'Hợi']
    };
    var noSc = noCell ? makeScope(chart, noCell.idx) : null;
    var hasQSHT = !!(((qshtHours[lm] || []).indexOf(gioChi) !== -1) || (noSc && noSc.tptcSet['Văn Xương'] && tatSc.tptcSet['Văn Khúc']));
    var hasLXDV = !!(menhSc.tptcSet['Linh Tinh'] && menhSc.tptcSet['Văn Xương'] && menhSc.tptcSet['Đà La'] && menhSc.tptcSet['Vũ Khúc']) ||
                  !!(thanSc.tptcSet['Linh Tinh'] && thanSc.tptcSet['Văn Xương'] && thanSc.tptcSet['Đà La'] && thanSc.tptcSet['Vũ Khúc']);
    var hasKBXK = !!(menhSc.tptcSet['Hóa Kỵ'] && menhSc.tptcSet['Phục Binh'] && (menhSc.tptcSet['Văn Xương'] || menhSc.tptcSet['Văn Khúc'])) ||
                  !!(thanSc.tptcSet['Hóa Kỵ'] && thanSc.tptcSet['Phục Binh'] && (thanSc.tptcSet['Văn Xương'] || thanSc.tptcSet['Văn Khúc']));
    var kkCells = [menhCell, thanCell, tatCell, diCell].filter(Boolean);
    var kkHitList = [];
    kkCells.forEach(function (cc) {
      var st = getCellStars(cc);
      if (st.indexOf('Địa Không') !== -1 || st.indexOf('Địa Kiếp') !== -1) kkHitList.push(cc.cungKey);
    });
    var hasKK4 = kkHitList.length > 0;

    var cuuGiaiStars = ['Đại Hồng Ân', 'Thiên Lương', 'Hóa Khoa', 'Thiên Giải', 'Địa Giải', 'Thiên Quan', 'Thiên Phúc', 'Ân Quang', 'Thiên Quý', 'Thiên Y', 'Bác Sĩ']
      .filter(function (s) {
        if (s === 'Đại Hồng Ân') return hasDaiHongAn;
        return !!mtFull[s] || !!tatSc.tptcSet[s];
      });

    var highTatRisk = (lpRiskPct >= 70 && (tatHasKK || hasKK4)) || tatHasTrietRescueBlock;
    var thoYeuGroup = (hasQSHT || hasLXDV || hasKBXK) && hasKK4 && !hasDaiHongAn
      ? 'Tổ hợp cần giữ sức kỹ ở vận xung sát'
      : (highTatRisk
        ? 'Trục Tật gặp Không Kiếp/Triệt và mạch Kỵ cao → giảm kỳ vọng cứu giải thụ động, ưu tiên phòng bệnh sớm'
        : (hasDaiHongAn ? 'Có sao cứu giải nâng đỡ thọ nguyên' : 'Thể chất ổn định khi giữ nếp sinh hoạt đều'));

    var hdGroups = {
      daiHongAnQuanPhuc: {
        active: hasDaiHongAn,
        detail: hasDaiHongAn
          ? (highTatRisk ? 'Có Đại Hồng Ân / Quan Phúc nhưng trục Tật chịu Không Kiếp – Kỵ cao → vẫn cần tầm soát chủ động.' : 'Có Đại Hồng Ân / Quan Phúc → dễ gặp thầy thuốc hợp khi cần.')
          : 'Chưa hội Đại Hồng Ân → chủ động khám định kỳ.'
      },
      queSuHoaThuong: {
        active: hasQSHT,
        detail: hasQSHT ? 'Phạm Quế Sứ Hoa Thương → cẩn trọng vận Địa Kiếp.' : 'Không phạm Quế Sứ Hoa Thương.'
      },
      linhXuongDaVuKyBinh: {
        active: hasLXDV || hasKBXK,
        detail: (hasLXDV || hasKBXK) ? ([hasLXDV ? 'Linh Xương Đà Vũ' : '', hasKBXK ? 'Kỵ Binh Xương Khúc' : ''].filter(Boolean).join(' + ') + ' tại Mệnh/Thân → giữ nhịp sinh hoạt.') : 'Không phạm Linh Xương Đà Vũ / Kỵ Binh.'
      },
      khongKiepMenhThanAchDi: {
        active: hasKK4,
        detail: hasKK4 ? ('Không Kiếp tại ' + kkHitList.join(', ') + ' → phòng tụt sức đột ngột.') : 'Mệnh – Thân – Tật – Di sạch Không Kiếp.'
      }
    };

    // 4. Trường phái 3: Tử Vi Ứng Dụng (Bửu Đình) — CHỈ lọc 28 sao cơ thể thực có tại Tật Ách – Mệnh – Thân
    var bdFocus = [];
    var bdSeen = {};
    var bdTargets = [
      { cell: tatCell, label: 'Tật Ách' },
      { cell: menhCell, label: 'Mệnh' },
      { cell: thanCell, label: 'Thân' }
    ];
    bdTargets.forEach(function (t) {
      if (!t.cell) return;
      getCellStars(t.cell).forEach(function (rawSt) {
        var meta = BUU_DINH_28_STARS[rawSt];
        if (!meta) return;
        var dispName = rawSt === 'Địa Không'
          ? 'Thiên Không(BĐ) / Địa Không'
          : (rawSt === 'Thiên Không' ? 'Thiên Không (vòng Thái Tuế)' : rawSt);
        var key = dispName + '@' + t.label;
        if (bdSeen[key]) return;
        bdSeen[key] = true;
        bdFocus.push(dispName + ' (' + t.label + '): ' + meta.part + ' (' + meta.risk + ').');
      });
    });

    var bdBoList = [
      { name: 'Hình Kỵ (Thiên Hình + Hóa Kỵ)', req: ['Thiên Hình', 'Hóa Kỵ'], warn: 'dễ can thiệp thủ thuật/dao kéo.' },
      { name: 'Không Kiếp (Thiên Không(BĐ) / Địa Không + Địa Kiếp)', check: function (s) { return !!(s['Địa Không'] && s['Địa Kiếp']); }, warn: 'dễ suy kiệt đột ngột khi quá tải.' },
      { name: 'Hỏa Linh (Hỏa Tinh + Linh Tinh)', req: ['Hỏa Tinh', 'Linh Tinh'], warn: 'chú ý viêm nhiệt, huyết áp, mất ngủ.' },
      { name: 'Kình Đà (Kình Dương + Đà La)', req: ['Kình Dương', 'Đà La'], warn: 'dễ kéo dài mãn tính hoặc ngoại khoa.' },
      { name: 'Tang Hổ Điếu (Tang Môn + Bạch Hổ + Điếu Khách)', req: ['Tang Môn', 'Bạch Hổ', 'Điếu Khách'], warn: 'cẩn trọng xương khớp, đi lại.' },
      { name: 'Hình Hao (Thiên Hình + Đại/Tiểu Hao)', check: function (s) { return !!(s['Thiên Hình'] && (s['Đại Hao'] || s['Tiểu Hao'])); }, warn: 'hao sức và chi phí y tế.' },
      { name: 'Thiên Sứ + Thiên Thương', req: ['Thiên Sứ', 'Thiên Thương'], warn: 'khám tổng quát định kỳ.' }
    ];
    var bdSyndromes = [];
    [tatSc, menhSc, thanSc].forEach(function (scItem) {
      bdBoList.forEach(function (bo) {
        var hit = bo.check ? bo.check(scItem.tptcSet) : hasAll(scItem.tptcSet, bo.req);
        if (hit) {
          var line = scItem.cell.cungKey + ': ' + bo.name + ' → ' + bo.warn;
          if (bdSyndromes.indexOf(line) === -1) bdSyndromes.push(line);
        }
      });
    });
    var bdSummary = 'Tật Ách tại ' + tatCell.chi + ' (' + ((tatCell.chinh && tatCell.chinh.length) ? tatCell.chinh.join(' – ') : 'Vô Chính Diệu') + ') → ' + bdFocus.length + ' sao cơ thể hiện diện.';

    // 5. Trường phái 4: Khâm Thiên Tứ Hóa (tạng phủ Mệnh – Tật – Lai Nhân Cung + Tật phi hóa đồng hướng nguy cơ)
    var laiNhanCell = null;
    for (var li = 0; li < 12; li++) {
      if (chart.cells[li] && chart.cells[li].isLaiNhan) {
        laiNhanCell = chart.cells[li];
        break;
      }
    }
    var organsByChi = {
      menh: 'Mệnh (' + menhCell.chi + ') → ' + KHAM_THIEN_BODY_CHI[menhCell.idx],
      tat: 'Tật Ách (' + tatCell.chi + ') → ' + KHAM_THIEN_BODY_CHI[tatCell.idx],
      laiNhan: laiNhanCell
        ? ('Lai Nhân (' + laiNhanCell.cungKey + ' ' + laiNhanCell.chi + ') → ' + KHAM_THIEN_BODY_CHI[laiNhanCell.idx])
        : ('Lai Nhân đồng trục ' + menhCell.chi + ' → ' + KHAM_THIEN_BODY_CHI[menhCell.idx])
    };

    var tatPhi = getPhiList(chart, tatCell.idx);
    var tatPhiSentences = [];
    if (tatPhi.length === 4) {
      tatPhiSentences.push('Tật Hóa Lộc (' + tatPhi[0].star + ') → ' + tatPhi[0].targetCung + ' (' + KHAM_THIEN_BODY_CHI[tatPhi[0].to] + '); Hóa Kỵ (' + tatPhi[3].star + ') → ' + tatPhi[3].targetCung + ' (' + KHAM_THIEN_BODY_CHI[tatPhi[3].to] + ') dễ tích mệt mỏi khi lao lực.');
    }
    var tuKyPalaces = [];
    for (var ti2 = 0; ti2 < 12; ti2++) {
      var thArr = chart.cells[ti2].tuHoa || [];
      if (thArr.some(function (x) { return x.type === 'Kỵ' || x.code === 'D'; })) {
        tuKyPalaces.push(chart.cells[ti2].cungKey + ' (' + KHAM_THIEN_BODY_CHI[ti2] + ')');
      }
    }
    var tuKyNote = tuKyPalaces.length
      ? ('Tự Hóa Kỵ tại ' + tuKyPalaces.join(', ') + ' → tránh dồn áp lực lên tạng phủ tương ứng.')
      : (highTatRisk
        ? 'Trục Tật hội Không Kiếp và mạch Kỵ cao (' + lpRiskPct + '%) → cần tầm soát chủ động các tạng ' + KHAM_THIEN_BODY_CHI[tatCell.idx] + ', tránh chủ quan.'
        : 'Tật Ách không Tự Hóa Kỵ → khí huyết tương đối ổn định.');

    // 6. Badges & Dưỡng sinh cá nhân hóa (2-3 gạch đầu dòng)
    var badges = [
      {
        label: 'Nguy cơ chính',
        value: lpTop.length ? (lpTop[0].star + ' (' + lpTop[0].prob + '%)') : (syndromeAlerts.length ? syndromeAlerts[0].title : 'Thể chất cân bằng')
      },
      {
        label: 'Thể trạng gốc',
        value: tvBad.length ? ('Lưu tâm tim mạch (' + tvBad.slice(0, 2).join(', ') + ')') : ('Tử Vi vững · ' + KHAM_THIEN_BODY_CHI[tatCell.idx])
      },
      {
        label: 'Độ cứu giải',
        value: (hasDaiHongAn && !highTatRisk)
          ? 'Cứu giải mạnh (Đại Hồng Ân)'
          : (highTatRisk
            ? ('Cứu giải bị nén (Không Kiếp/Kỵ cao)')
            : (cuuGiaiStars.length ? ('Có ' + cuuGiaiStars.slice(0, 2).join(', ')) : 'Tự dưỡng điều độ'))
      }
    ];

    var duongSinh = [];
    if (lpTop.length) {
      duongSinh.push('Tầm soát theo ' + lpTop[0].star + ' → ' + lpTop[0].organ + '.');
    } else {
      duongSinh.push('Điều dưỡng tạng ' + KHAM_THIEN_BODY_CHI[tatCell.idx] + ' và ' + KHAM_THIEN_BODY_CHI[menhCell.idx] + '.');
    }
    if (tvBad.length || tatSc.tptcSet['Hỏa Tinh'] || tatSc.tptcSet['Linh Tinh']) {
      duongSinh.push('Ngủ trước 23h, kiểm soát huyết áp – nhịp tim, tránh thức khuya và lao lực.');
    } else {
      duongSinh.push('Vận động 30 phút/ngày giúp khí huyết lưu thông.');
    }
    if (bdSyndromes.length || tatSc.selfSet['Lộc Tồn'] || highTatRisk) {
      duongSinh.push('Khám tổng quát 6–12 tháng/lần, ăn thanh đạm để giảm tải chuyển hóa.');
    } else {
      duongSinh.push('Ăn ngủ đúng giờ để duy trì đề kháng tự nhiên.');
    }

    return {
      organRisks: organRisks,
      syndromeAlerts: syndromeAlerts,
      warnings: warnings,
      badges: badges,
      schools: {
        luongPhai: {
          name: 'Phi Tinh Lương Phái',
          riskPct: lpRiskPct,
          hasXuyenLienKy: lpHealth.maxKy >= 3,
          summary: lpSummary,
          triggers: lpTriggers
        },
        hienDai: {
          name: 'Tử Vi Hiện Đại',
          heartStatus: heartStatus,
          thoYeuGroup: thoYeuGroup,
          cuuGiaiStars: cuuGiaiStars,
          groups: hdGroups,
          summary: heartStatus
        },
        buuDinh: {
          name: 'Tử Vi Ứng Dụng (Bửu Đình)',
          organFocus: bdFocus,
          syndromes: bdSyndromes,
          summary: bdSummary
        },
        khamThien: {
          name: 'Khâm Thiên Tứ Hóa',
          organsByChi: organsByChi,
          tatPhiHoaSummary: tatPhiSentences.join(' '),
          tuKyNote: tuKyNote,
          summary: organsByChi.tat + '; ' + organsByChi.menh + '.'
        }
      },
      duongSinh: duongSinh.slice(0, 3)
    };
  }

  // =========================================================================
  // PHẦN 5: TÌNH CẢM & HÔN NHÂN (4-5 CUNG PHỐI + VCD PHỐI + HẠN)
  // =========================================================================
  var PHOI_14_DESC = {
    'Tử Vi': 'Bạn đời có bản lĩnh trụ cột, biết gánh vác gia đình.',
    'Thiên Phủ': 'Bạn đời điềm đạm, biết vun vén kinh tế và chăm lo gia đình.',
    'Vũ Khúc': 'Vợ chồng sống thực tế, đề cao trách nhiệm tài chính nhưng dễ khô khan, cần chủ động chia sẻ cảm xúc.',
    'Liêm Trinh': 'Tình cảm gắn với nguyên tắc đạo đức, đề cao sự thủy chung và minh bạch.',
    'Thiên Tướng': 'Bạn đời giàu tình cảm, thích chăm sóc hàn gắn.',
    'Phá Quân': 'Hôn nhân dễ trải qua thử thách hoặc thay đổi lớn trước khi ổn định.',
    'Thất Sát': 'Bạn đời cá tính mạnh, quyết đoán; cần nhường nhịn để tránh cảm giác áp đặt lẫn nhau.',
    'Tham Lang': 'Tình cảm nồng nhiệt, nhiều sức hút và giàu trải nghiệm.',
    'Thiên Cơ': 'Người phối ngẫu đảm đang, tháo vát, biết tính toán lo toan cho mái ấm.',
    'Thiên Đồng': 'Gia đạo hòa đồng vui vẻ, thiên về tình nghĩa gắn bó.',
    'Thiên Lương': 'Bạn đời nhân hậu, chín chắn, thường biết quan tâm chăm sóc gia đình như người thân.',
    'Thái Âm': 'Bạn đời nhẹ nhàng, tinh tế và chu toàn nội trợ.',
    'Thái Dương': 'Bạn đời đàng hoàng, quang minh, có trách nhiệm với gia đình và xã hội.',
    'Cự Môn': 'Giao tiếp trong hôn nhân thẳng thắn, coi trọng đối thoại rõ ràng.'
  };

  function getPhoiVcdDesc(oppChinh, oppIdx) {
    var pair = oppChinh.slice().sort().join('+');
    var chiOpp = CHI[oppIdx];
    var map = {
      'Cự Môn+Thiên Đồng': 'Phối Vô Chính Diệu gặp Đồng Cự tại ' + chiOpp + ': tình cảm dễ có lúc tranh luận khắc khẩu, cần kiềm chế lời nói nóng nảy.',
      'Thái Dương+Thiên Lương': 'Phối Vô Chính Diệu gặp Dương Lương tại ' + chiOpp + ': bạn đời có học thức và nguyên tắc, dễ gặp duyên trong môi trường công việc.',
      'Thiên Đồng+Thiên Lương': 'Phối Vô Chính Diệu gặp Đồng Lương tại ' + chiOpp + ': hôn nhân có nền tảng nhân hậu, dễ cảm thông và nâng đỡ nhau lúc khó.',
      'Liêm Trinh+Tham Lang': 'Phối Vô Chính Diệu gặp Liêm Tham tại ' + chiOpp + ': tình cảm nhiều màu sắc và cá tính, cần giữ sự chung thủy minh bạch.',
      'Thái Âm+Thiên Cơ': 'Phối Vô Chính Diệu gặp Cơ Âm tại ' + chiOpp + ': bạn đời khéo léo, đảm đang, thích sự nhẹ nhàng tinh tế.',
      'Tham Lang+Tử Vi': 'Phối Vô Chính Diệu gặp Tử Tham tại ' + chiOpp + ': có sức hút lẫn nhau mạnh nhưng dễ có cái tôi cao cần nhường nhịn.',
      'Cự Môn+Thái Dương': 'Phối Vô Chính Diệu gặp Cự Nhật tại ' + chiOpp + ': quan hệ cần sự cởi mở thẳng thắn để tránh nghi kỵ hiểu lầm.',
      'Thiên Cơ+Thiên Lương': 'Phối Vô Chính Diệu gặp Cơ Lương tại ' + chiOpp + ': vợ chồng dễ đồng điệu về quan điểm sống và đạo đức.',
      'Thái Âm+Thái Dương': 'Phối Vô Chính Diệu gặp Nhật Nguyệt tại ' + chiOpp + ': quan hệ có lúc sáng lúc trầm theo chu kỳ công việc, cần chia sẻ nhiều hơn.',
      'Thái Âm+Thiên Đồng': 'Phối Vô Chính Diệu gặp Đồng Âm tại ' + chiOpp + ': tình cảm dịu dàng, hướng về mái ấm gia đình êm đềm.',
      'Cự Môn+Thiên Cơ': 'Phối Vô Chính Diệu gặp Cơ Cự tại ' + chiOpp + ': hay suy nghĩ nhiều và dễ tranh luận chi tiết nhỏ, nên giữ sự tin tưởng.',
      'Tham Lang+Vũ Khúc': 'Phối Vô Chính Diệu gặp Tham Vũ tại ' + chiOpp + ': hôn nhân gắn chặt với mục tiêu tài chính thực tế, hậu vận vững hơn tiền vận.'
    };
    return map[pair] || ('Cung Phu Thê Vô Chính Diệu (mượn đối cung Quan Lộc ' + (oppChinh.join(', ') || 'bình hòa') + ' tại ' + chiOpp + '): tình cảm chịu ảnh hưởng trực tiếp từ công việc và cách hành xử hằng ngày.');
  }

  function evalTinhCam(chart, subjectName) {
    var phoiCell = chart.keyMap['Phu Thê'] || chart.cells[0];
    var phoiSc = makeScope(chart, phoiCell.idx);
    var menhCell = chart.cells[chart.menhIdx];
    var quanCell = chart.keyMap['Quan Lộc'];
    var taiCell = chart.keyMap['Tài Bạch'];
    var phucCell = chart.keyMap['Phúc Đức'];
    var diCell = chart.keyMap['Thiên Di'];

    var isMenhThanDongCung = (chart.menhIdx === chart.thanIdx);
    var baseOrder = [phoiCell, quanCell, taiCell, phucCell, diCell];
    var marryChain = [];
    var step = 1;

    for (var i = 0; i < baseOrder.length; i++) {
      var c = baseOrder[i];
      if (!c) continue;
      if (!isMenhThanDongCung && c.idx === chart.thanIdx) continue;
      var sc = makeScope(chart, c.idx);
      var hasTaHuu = sc.tptcSet['Tả Phụ'] || sc.tptcSet['Hữu Bật'];
      var starsSummary = (c.chinh.join(', ') || ('Vô Chính Diệu (mượn ' + (sc.oppCell.chinh.join(', ') || 'bình hòa') + ')'));
      var note = 'Đời ' + step + ' xét tại ' + c.cungKey + ' (' + c.chi + '): ' + starsSummary + '.';
      if (hasTaHuu) {
        note += ' Có Tả Phụ / Hữu Bật hội chiếu: cần giữ gắn kết ổn định để tránh lặp lại trắc trở tình cảm, đồng thời dễ có nét tương đồng hoặc chênh lệch hoàn cảnh với bạn đời.';
      }
      marryChain.push(note);
      step++;
    }

    var goodCnt = 0;
    var badCnt = 0;
    var effObj = {};
    phoiSc.effChinh.forEach(function (s) { effObj[s] = true; });
    if (hasAny(effObj, ['Thiên Đồng', 'Thiên Lương', 'Thiên Phủ', 'Thiên Cơ', 'Thái Dương', 'Tử Vi'])) goodCnt++;
    if (phoiCell.tuan) goodCnt++;
    if (phoiSc.selfSet['Kình Dương']) goodCnt++;
    if (phoiSc.tptcSet['Hóa Quyền'] || phoiSc.tptcSet['Lộc Tồn'] || phoiSc.tptcSet['Quốc Ấn'] || phoiSc.tptcSet['Ân Quang'] || phoiSc.tptcSet['Thiên Quý']) goodCnt++;
    if (phoiSc.tptcSet['Thanh Long'] && phoiSc.tptcSet['Phượng Các']) goodCnt++;

    var phoiKK = classifyKhongKiepTier(phoiSc, chart);
    var phucKK = phucCell ? classifyKhongKiepTier(makeScope(chart, phucCell.idx), chart) : { tier: 0, hasKKLocal: false };

    if (hasAny(phoiSc.selfSet, ['Phá Quân', 'Thất Sát', 'Vũ Khúc'])) badCnt++;
    if (phoiCell.triet || phoiSc.selfSet['Hóa Kỵ'] || phoiSc.selfSet['Phi Liêm'] || phoiSc.selfSet['Đà La']) badCnt += 2;
    if (phoiSc.selfSet['Cô Thần'] || phoiSc.selfSet['Quả Tú']) badCnt++;
    if (phoiKK.hasKKLocal) badCnt += (phoiKK.tier >= 2 ? 2 : 1);
    if (phoiSc.selfSet['Thiên Hình'] && phoiSc.selfSet['Thiên Diêu']) badCnt++;

    var harmonyLevel = badCnt >= 3 ? 'Nhiều thử thách, cần tăng cường nhường nhịn và thấu hiểu'
      : (goodCnt >= 2 && badCnt <= 1 ? 'Êm ấm / Có nền tảng gắn bó bền vững' : 'Cân bằng / Cần khéo léo dung hòa khác biệt');

    var chinhTxt = '';
    if (phoiCell.chinh && phoiCell.chinh.length) {
      chinhTxt = phoiCell.chinh.map(function (st) { return PHOI_14_DESC[st] || st; }).join(' ');
      if (phoiCell.chinh.indexOf('Thái Âm') !== -1 && BRIGHT['Thái Âm'] && BRIGHT['Thái Âm'][phoiCell.idx] < 2) {
        chinhTxt += (phoiCell.tuan || phoiCell.triet)
          ? ' Thái Âm hãm địa có Tuần/Triệt trợ sáng dần về hậu vận.'
          : ' Thái Âm hãm địa nên chú trọng chia sẻ nhẹ nhàng để tránh tâm tư dồn nén.';
      }
      if (phoiCell.chinh.indexOf('Thiên Tướng') !== -1 && phoiCell.triet) {
        chinhTxt += ' Thiên Tướng gặp Triệt tại Phu Thê: cần kiên nhẫn vượt qua thử thách giai đoạn đầu hôn nhân.';
      }
      if (phoiSc.tptcSet['Hóa Kỵ'] || phoiSc.tptcSet['Thiên Hình']) {
        chinhTxt += ' Có Kỵ/Hình hội chiếu: lưu ý tiết chế tranh luận căng thẳng và giữ minh bạch tình cảm.';
      }
    } else {
      chinhTxt = getPhoiVcdDesc(phoiSc.oppCell.chinh || [], phoiSc.oppCell.idx);
    }

    var yz = chart.raw && chart.raw.lunar && typeof chart.raw.lunar.y === 'number' ? m12(chart.raw.lunar.y - 4) : -1;
    var hasSoAiGia = false;
    if (yz === 2 || yz === 8) {
      var targetIdx = yz === 2 ? 1 : 7;
      var targetCell = chart.cells[targetIdx];
      var tStars = getCellStars(targetCell);
      if (tStars.indexOf('Quả Tú') !== -1 && tStars.indexOf('Hồng Loan') !== -1) {
        if (targetIdx === phoiCell.idx || targetIdx === chart.thanIdx ||
            targetIdx === getNhiHopIdx(phoiCell.idx) || targetIdx === getNhiHopIdx(chart.thanIdx)) {
          hasSoAiGia = true;
        }
      }
    }

    var advice = [chinhTxt];
    if (phoiSc.tptcSet['Thiên Khôi'] && phoiSc.tptcSet['Phục Binh']) {
      advice.push('Có bộ Khôi Phục: tình cảm có duyên nối lại hoặc quay về sau những lúc giận hờn xa cách.');
    }
    if (hasSoAiGia) {
      advice.push('Xuất hiện dấu hiệu Sở Ai Giả (Hồng Loan + Quả Tú tại đất Mộ liên đới Phối/Thân): nên kết hôn chín chắn và chia sẻ cảm xúc thường xuyên để tránh cô đơn trong hôn nhân.');
    }
    if (phoiCell.idx === 1 || phoiCell.idx === 4 || phoiCell.idx === 7 || phoiCell.idx === 10) {
      advice.push('Phu Thê đóng tại đất Thổ (Thìn Tuất Sửu Mùi): quan hệ có tính ràng buộc dai dẳng, khi có khúc mắc nên đối thoại sớm thay vì kéo dài âm ỉ.');
    }
    advice.push('Thế Nhị hợp Phu Thê nối với cung ' + phoiSc.nhCell.cungKey + ' (' + phoiSc.nhCell.chi + '), cho thấy sự gắn kết thực tế giữa đời sống hôn nhân và phương diện này.');

    var birthY = (chart.raw && chart.raw.lunar && typeof chart.raw.lunar.y === 'number')
      ? +chart.raw.lunar.y
      : ((chart.nx && chart.tuoi) ? (chart.nx - chart.tuoi + 1) : null);
    var curY = +(chart.nx || 2026);
    var effBirthY = birthY || (curY - 30);
    var hasSongHaoMenh = (getCellStars(menhCell).indexOf('Đại Hao') !== -1 || getCellStars(menhCell).indexOf('Tiểu Hao') !== -1);

    // Chắt lọc điểm nền Cung Phu Thê (tham chiếu doso_engine.js & doso_12_cung_engine.js)
    function clamp598(v) {
      return Math.max(5, Math.min(98, Math.round(v)));
    }
    function hasTuHoaCode(cell, code) {
      return !!(cell && Array.isArray(cell.tuHoa) && cell.tuHoa.some(function (t) { return t.code === code; }));
    }
    function hasCellStar(cell, st) {
      return !!(cell && getCellStars(cell).indexOf(st) !== -1);
    }
    function hasCellAny(cell, arr) {
      for (var ai = 0; ai < arr.length; ai++) {
        if (hasCellStar(cell, arr[ai])) return true;
      }
      return false;
    }

    var thanCell = chart.cells[chart.thanIdx] || menhCell;
    var dienCell = chart.keyMap['Điền Trạch'] || menhCell;
    var noCell = chart.keyMap['Nô Bộc'] || menhCell;
    var phoiIdx = phoiCell.idx;
    var phoiOppIdx = m12(phoiIdx + 6);
    var menhIdx = menhCell.idx;
    var menhOppIdx = m12(menhIdx + 6);
    var dienIdx = dienCell.idx;
    var phucIdx = phucCell ? phucCell.idx : menhIdx;
    var nhiHopPhuIdx = getNhiHopIdx(phoiIdx);

    var starIdx = {};
    for (var si = 0; si < 12; si++) {
      var scCell = chart.cells[si];
      (scCell.chinh || []).forEach(function (st) { starIdx[st] = scCell.idx; });
      (scCell.phu || []).forEach(function (st) { starIdx[st] = scCell.idx; });
    }

    var nienTH = (chart.nienTH && chart.nienTH.length === 4) ? chart.nienTH : [];
    var nLocIdx = nienTH[0] ? starIdx[nienTH[0]] : undefined;
    var nKhoaIdx = nienTH[2] ? starIdx[nienTH[2]] : undefined;
    var nKyIdx = nienTH[3] ? starIdx[nienTH[3]] : undefined;

    var phoiPhi = getPhiList(chart, phoiIdx);
    var menhPhi = getPhiList(chart, menhIdx);
    var noPhi = getPhiList(chart, noCell.idx);
    var dienPhi = getPhiList(chart, dienIdx);
    var phoiTuKy = hasTuHoaCode(phoiCell, 'D');

    var hasTaPhuPh = !!phoiSc.selfSet['Tả Phụ'];
    var hasHuuBatPh = !!phoiSc.selfSet['Hữu Bật'];
    var taHuuTptcPh = !!(phoiSc.tptcSet['Tả Phụ'] && phoiSc.tptcSet['Hữu Bật']);
    var huuBatDonPhu = hasHuuBatPh && !hasTaPhuPh && !taHuuTptcPh && !phoiCell.triet;
    var trietHuuBat = hasHuuBatPh && !!phoiCell.triet;
    var phuSatTuanChe = !!(phoiCell.tuan && hasCellAny(phoiCell, ['Thất Sát', 'Phá Quân']));
    var phuVcd = !phoiCell.chinh || phoiCell.chinh.length === 0;
    var phuBrokenHeavy = phoiTuKy ||
      (nKyIdx === phoiIdx && !phoiSc.selfSet['Lộc Tồn'] && !phuSatTuanChe) ||
      (phoiKK.hasKKLocal && phoiKK.tier >= 2) ||
      (!!phoiCell.triet && !phuVcd && !trietHuuBat) || huuBatDonPhu ||
      countInSet(phoiSc.selfSet, ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Thiên Hình', 'Phi Liêm']) >= 2;

    var ruleScore = 64;
    if (!phuBrokenHeavy && hasAny(phoiSc.selfSet, ['Thiên Phủ', 'Thiên Lương', 'Thiên Đồng', 'Thái Dương', 'Thái Âm', 'Tử Vi'])) {
      ruleScore += 7;
    }
    if (!phuVcd && hasAny(phoiSc.selfSet, ['Phá Quân', 'Thất Sát', 'Vũ Khúc']) &&
        !hasAny(phoiSc.selfSet, ['Lộc Tồn', 'Hóa Khoa', 'Hóa Lộc']) && !phuSatTuanChe) {
      ruleScore -= 6;
    }
    if (phoiSc.selfSet['Văn Xương'] && phoiSc.selfSet['Văn Khúc']) ruleScore += 9;
    else if (phoiSc.tptcSet['Văn Xương'] || phoiSc.tptcSet['Văn Khúc']) ruleScore += 5;
    if (phoiSc.tptcSet['Ân Quang'] || phoiSc.tptcSet['Thiên Quý'] || phoiSc.tptcSet['Hóa Khoa']) ruleScore += 5;
    if (phoiSc.tptcSet['Hóa Lộc'] || phoiSc.tptcSet['Lộc Tồn']) ruleScore += 4;

    if (phoiTuKy) ruleScore -= 8;
    if (nKyIdx === phoiIdx && !phoiSc.selfSet['Lộc Tồn'] && !phuSatTuanChe) ruleScore -= 8;
    if (phoiPhi.length === 4 && (phoiPhi[0].to === menhIdx || phoiPhi[0].to === dienIdx || phoiPhi[2].to === menhIdx)) ruleScore += 5;
    if (phoiPhi.length === 4 && (phoiPhi[3].to === menhOppIdx || phoiPhi[3].to === dienIdx)) ruleScore -= 6;
    // Trục 1-6 Phu–Điền phát Kỵ xung chiếu trục Mệnh–Phu (trừ khi Mệnh Đế Lộc giải)
    if (dienPhi.length === 4 && (dienPhi[3].to === menhOppIdx || dienPhi[3].to === phoiOppIdx) &&
        !(hasCellStar(menhCell, 'Tử Vi') && hasCellStar(menhCell, 'Lộc Tồn'))) {
      ruleScore -= 6;
    }
    if (menhPhi.length === 4 && menhPhi[3].to === phoiOppIdx) ruleScore -= 7;
    if (noPhi.length === 4 && (noPhi[3].to === phoiIdx || noPhi[3].to === phoiOppIdx)) ruleScore -= 6;
    if (nLocIdx === phoiIdx || nLocIdx === dienIdx || nKhoaIdx === phoiIdx) ruleScore += 5;

    if (huuBatDonPhu) ruleScore -= 11;
    else if (phoiCell.triet && !phuVcd && !trietHuuBat) ruleScore -= 7;
    else if (phoiCell.tuan && !(phoiSc.selfSet['Thiên Tướng'] && !phuBrokenHeavy) && !phuSatTuanChe) ruleScore -= 4;
    if (menhCell.triet) ruleScore -= 5;
    if (phoiSc.selfSet['Thiên Tướng'] && (phoiCell.triet || (phoiKK.hasKKLocal && phoiKK.tier >= 2) || (!phoiKK.isBuuDinh && phoiSc.selfSet['Thiên Không']))) ruleScore -= 8;
    else if (phoiSc.selfSet['Thiên Tướng'] && phoiKK.hasKKLocal && phoiKK.tier === 1) ruleScore -= 4;
    if (phoiKK.hasKKLocal) {
      ruleScore -= (phoiKK.tier === 3 ? 10 : (phoiKK.tier === 2 ? 7 : 2));
    }
    if (phoiSc.selfSet['Cô Thần'] || phoiSc.selfSet['Quả Tú'] || menhCell.idx === phoiIdx) {
      ruleScore -= (phoiSc.selfSet['Vũ Khúc'] || hasSoAiGia) ? 8 : 3;
    } else if (hasSoAiGia) {
      ruleScore -= 7;
    }
    if (phoiSc.selfSet['Phi Liêm'] || (menhCell.phu && menhCell.phu.indexOf('Phi Liêm') !== -1)) ruleScore -= 5;
    if (phoiSc.selfSet['Đà La'] && (phoiSc.tptcSet['Hóa Kỵ'] || phoiSc.tptcSet['Thiên Hình'])) ruleScore -= 7;
    if (chart.thanIdx === phoiIdx) ruleScore += (phuBrokenHeavy ? -7 : 4);
    if (phucCell) {
      if (hasCellStar(phucCell, 'Hóa Kỵ') || phucCell.triet || phucKK.tier >= 2) ruleScore -= 5;
      else if (phucKK.hasKKLocal && phucKK.tier === 1) ruleScore -= 2;
    }
    var ruleLoveScore = clamp598(ruleScore);

    function findChiIdx(chiStr) {
      var s = String(chiStr || '').trim().toLowerCase();
      if (!s) return -1;
      if (s === 'tị') s = 'tỵ';
      for (var ci = 0; ci < CHI.length; ci++) {
        if (CHI[ci].toLowerCase() === s) return ci;
      }
      return -1;
    }

    function findTieuHanIdx(lyz) {
      var targetChi = CHI[lyz].toUpperCase();
      for (var ti = 0; ti < chart.cells.length; ti++) {
        var cChi = String(chart.cells[ti].tieuHanChi || '').trim().toUpperCase().replace(/Ị/g, 'Ỵ');
        if (cChi === targetChi || (targetChi === 'TỴ' && cChi === 'TỊ')) return chart.cells[ti].idx;
      }
      return lyz;
    }

    // Hiển thị rõ năm, tuổi âm lịch và % riêng của từng năm
    function formatYearAgeList(recs) {
      return recs.map(function (r, idxY) {
        var agePart = birthY ? (r.tuoiAl + ' tuổi · ' + r.yrScore + '%') : (r.yrScore + '%');
        return (idxY === 0 ? 'Năm ' : '') + r.year + ' (' + agePart + ')';
      }).join(', ');
    }

    // 1. Chấm điểm từng Đại vận thực tế (aStart > 0 && aStart <= 85, sắp tăng dần)
    var sortedCells = chart.cells.slice().sort(function (a, b) {
      return (+a.aStart || 0) - (+b.aStart || 0);
    });
    var practicalAll = sortedCells.filter(function (dc) {
      return typeof dc.aStart === 'number' && dc.aStart > 0 && dc.aStart <= 85;
    });
    var practicalAdult = practicalAll.filter(function (dc) {
      return (dc.aStart + 9) >= 17;
    });
    var dvPool = practicalAdult.length >= 4 ? practicalAdult : (practicalAll.length ? practicalAll : sortedCells);

    var catDvStars = ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Thanh Long', 'Long Trì', 'Phượng Các', 'Ân Quang', 'Thiên Quý', 'Hóa Lộc', 'Hóa Khoa', 'Lộc Tồn'];
    var tuoiXem = +(chart.tuoi || (curY - effBirthY + 1));

    var dvScoredList = dvPool.map(function (dc) {
      var dSc = makeScope(chart, dc.idx);
      var dPhi = getPhiList(chart, dc.idx);
      var baseScore = 60 + 0.35 * (ruleLoveScore - 60);
      var delta = 0;
      var goodTags = [];
      var warnTags = [];

      var isSensitive = (dc.idx === phoiIdx || dc.idx === phucIdx || dc.idx === dienIdx || dc.idx === menhIdx || dc.idx === thanCell.idx);
      var catHits = catDvStars.filter(function (s) { return !!dSc.tptcSet[s]; });
      if (catHits.length >= 2) {
        delta += Math.min(14, 3 + catHits.length * 2.2);
        goodTags.push('hội ' + catHits.slice(0, 3).join(', '));
      }
      if (hasAny(dSc.selfSet, ['Tử Vi', 'Thiên Phủ', 'Thiên Tướng']) && !dc.triet && !dSc.tptcSet['Địa Không'] && !dSc.tptcSet['Địa Kiếp']) {
        delta += 5;
        goodTags.push('Tử/Phủ/Tướng vững');
      }

      if (dSc.tptcSet['Cô Thần'] || dSc.tptcSet['Quả Tú']) {
        delta -= (dSc.selfSet['Vũ Khúc'] ? 13 : 8);
        warnTags.push(dSc.selfSet['Vũ Khúc'] ? 'Vũ Khúc Cô Quả' : 'Cô Quả');
      }
      if (dSc.selfSet['Phi Liêm'] || dSc.tptcSet['Phi Liêm']) {
        delta -= (dSc.selfSet['Phi Liêm'] ? 9 : 5);
        warnTags.push('Phi Liêm');
      }
      if ((dSc.tptcSet['Phá Quân'] || dSc.tptcSet['Thất Sát']) && (dSc.tptcSet['Địa Không'] || dSc.tptcSet['Địa Kiếp'])) {
        delta -= 12;
        warnTags.push('Sát Phá gặp Không Kiếp');
      }
      if ((dSc.tptcSet['Cự Môn'] || dSc.tptcSet['Thái Âm']) && dSc.tptcSet['Hóa Kỵ'] && (dSc.tptcSet['Thai Phụ'] || dSc.tptcSet['Phong Cáo'])) {
        delta -= 11;
        warnTags.push('Cáo Phụ Kỵ dễ bất đồng');
      }
      if (dSc.selfSet['Thiên Tướng'] && (dc.triet || dSc.tptcSet['Địa Không'] || dSc.tptcSet['Thiên Không'])) {
        delta -= 11;
        warnTags.push('Thiên Tướng ngộ Triệt/Không');
      }
      if (dSc.tptcSet['Đại Hao'] && (dSc.tptcSet['Tuế Phá'] || dSc.tptcSet['Thiên Hư'])) {
        delta -= 7;
        warnTags.push('Hao Hư Tuế');
      }
      if (dSc.tptcSet['Đà La'] && dSc.tptcSet['Hóa Kỵ'] && dSc.tptcSet['Thiên Hình']) {
        delta -= 10;
        warnTags.push('Đà Kỵ Hình');
      }

      if (dPhi.length === 4) {
        if ([phoiIdx, menhIdx, dienIdx].indexOf(dPhi[0].to) !== -1 || [phoiIdx, menhIdx, dienIdx].indexOf(dPhi[2].to) !== -1) {
          delta += 7;
          goodTags.push('phi Lộc/Khoa về trục Phu–Mệnh–Điền');
        }
        if ([phoiIdx, phoiOppIdx, dienIdx, menhIdx, phucIdx].indexOf(dPhi[3].to) !== -1) {
          delta -= 10;
          warnTags.push('phi Kỵ chạm ' + chart.cells[dPhi[3].to].cungKey);
        }
      }
      if (hasTuHoaCode(dc, 'D')) {
        delta -= 8;
        warnTags.push('Tự Hóa Kỵ');
      }
      if (isSensitive) {
        delta *= 1.25;
      }

      // Phối hợp 60% dsLove + 40% ntLoveEst (khớp /do-so-12-cung & tuvi_unified_core domains.love.netBias)
      var dsLove = clamp598(baseScore + delta);
      var dvKkCount = countInSet(dSc.tptcSet, ['Địa Không', 'Địa Kiếp']);
      var hasDaoHongHyDv = !!(dSc.tptcSet['Đào Hoa'] || dSc.tptcSet['Hồng Loan'] || dSc.tptcSet['Thiên Hỷ']);
      var hasCoQuaDv = !!(dSc.tptcSet['Cô Thần'] || dSc.tptcSet['Quả Tú']);
      var hasSatPhaKinhHinhDv = (!!dSc.selfSet['Phá Quân'] || !!dSc.selfSet['Thất Sát']) &&
        (!!dSc.selfSet['Kình Dương'] || !!dSc.selfSet['Đà La'] || !!dSc.selfSet['Thiên Hình'] || dvKkCount > 0);
      var hasCuAmKyDv = (!!dSc.tptcSet['Cự Môn'] || !!dSc.tptcSet['Thái Âm']) && !!dSc.tptcSet['Hóa Kỵ'];
      var hasTuongTrietDv = !!dSc.selfSet['Thiên Tướng'] && (!!dc.triet || !!dSc.tptcSet['Địa Không'] || !!dSc.tptcSet['Thiên Không']);
      var dvPhiLocTo = dPhi.length === 4 ? dPhi[0].to : -1;
      var dvPhiKyTo = dPhi.length === 4 ? dPhi[3].to : -1;
      var loveGoodCnt = (hasDaoHongHyDv ? 1 : 0) +
        ([phoiIdx, menhIdx, phucIdx].indexOf(dvPhiLocTo) !== -1 ? 1 : 0) +
        (dSc.tptcSet['Hóa Khoa'] ? 1 : 0);
      var loveBadCnt = (hasCoQuaDv ? 1 : 0) +
        (hasSatPhaKinhHinhDv ? 1 : 0) +
        (hasCuAmKyDv ? 1 : 0) +
        (hasTuongTrietDv ? 1 : 0) +
        ((dvPhiKyTo === phoiIdx || dvPhiKyTo === phoiOppIdx) ? 1 : 0);
      var loveNetBias = loveGoodCnt - loveBadCnt;
      var ntLoveEst = clamp598(60 + 0.30 * (ruleLoveScore - 58) + loveNetBias * 6);
      var dvScore = clamp598(Math.round(0.60 * dsLove + 0.40 * ntLoveEst));
      var dvRisk = clamp598(100 - dvScore);
      var aStart = +dc.aStart || 1;
      var aEnd = aStart + 9;
      var yStart = effBirthY + aStart - 1;
      var yEnd = yStart + 9;
      var hangStr = dc.hang || (aStart + '–' + aEnd);
      var isCurrentDv = !!(dc.isDH || (tuoiXem >= aStart && tuoiXem <= aEnd));

      return {
        dc: dc,
        idx: dc.idx,
        cungKey: dc.cungKey,
        chi: dc.chi,
        aStart: aStart,
        aEnd: aEnd,
        yStart: yStart,
        yEnd: yEnd,
        hang: hangStr,
        dvScore: dvScore,
        dvRisk: dvRisk,
        isOver65: dvScore > 65,
        isCurrentDv: isCurrentDv,
        isPhoi: dc.idx === phoiIdx || dc.idx === phoiOppIdx,
        goodTags: goodTags,
        warnTags: warnTags
      };
    });

    // Bộ lọc NGHIÊM NGẶT: lấy TẤT CẢ ĐV trong dvPool có dvScore > 65 (Tốt) hoặc dvScore < 45 (Xấu) — không giới hạn cứng < 4
    var selectedDvs = dvScoredList.filter(function (d) { return d.dvScore > 65 || d.dvScore < 45; });
    if (!selectedDvs.length && dvScoredList.length) {
      // Fallback chỉ kích hoạt khi cả lá số không có ĐV nào > 65% hay < 45%
      var byHighDv = dvScoredList.slice().sort(function (a, b) { return (b.dvScore - a.dvScore) || (a.aStart - b.aStart); });
      var byLowDv = dvScoredList.slice().sort(function (a, b) { return (a.dvScore - b.dvScore) || (a.aStart - b.aStart); });
      selectedDvs.push(byHighDv[0]);
      if (byLowDv[0] && byLowDv[0].idx !== byHighDv[0].idx) {
        selectedDvs.push(byLowDv[0]);
      }
    }
    selectedDvs.sort(function (a, b) { return a.aStart - b.aStart; });

    var keyDaiVanItems = [];
    var keyDaiVan = [];
    var hasPhiLiemDv = false;
    selectedDvs.forEach(function (d) {
      var tone = d.dvScore > 65 ? 'good' : (d.dvScore < 45 ? 'warn' : (d.dvScore >= 55 ? 'good' : 'warn'));
      d.tone = tone;
      if (d.dc.phu && d.dc.phu.indexOf('Phi Liêm') !== -1) hasPhiLiemDv = true;

      var reason = '';
      if (tone === 'good') {
        if (d.dvScore > 65) {
          if (d.aStart <= 36) {
            reason = 'Vượng duyên' + (d.goodTags.length ? ' (' + d.goodTags[0] + ')' : '') + ', dễ nảy sinh tình cảm và cưới hỏi.';
          } else if (d.aStart <= 62) {
            reason = 'Tình cảm ấm êm' + (d.goodTags.length ? ' (' + d.goodTags[0] + ')' : '') + ', dễ có hỷ sự gia đạo.';
          } else {
            reason = 'Gia đạo thuận hòa' + (d.goodTags.length ? ' (' + d.goodTags[0] + ')' : '') + ', tình nghĩa bền lâu.';
          }
        } else {
          reason = 'Nhịp vận khá hài hòa, thuận lợi chủ động vun đắp gắn kết.';
        }
      } else {
        if (hasSongHaoMenh && d.warnTags.indexOf('Phi Liêm') !== -1) {
          reason = 'Mệnh Song Hao gặp Phi Liêm, cần giữ hòa khí và tránh hiểu lầm.';
        } else if (d.warnTags.length) {
          reason = 'Lưu ý ' + d.warnTags.slice(0, 2).join(', ') + ' — giữ đối thoại ôn hòa, tránh nóng vội.';
        } else {
          reason = 'Vận tình cảm nhiều thử thách, nên nhường nhịn để giữ bền.';
        }
      }

      var label = birthY
        ? ('Năm ' + d.yStart + '–' + d.yEnd + ' (' + d.hang + ' tuổi) · Cung ' + d.cungKey)
        : ('Đại vận ' + d.hang + ' tuổi · Cung ' + d.cungKey + ' (' + d.chi + ')');

      keyDaiVanItems.push({
        tone: tone,
        yStart: d.yStart,
        yEnd: d.yEnd,
        hang: d.hang,
        cungKey: d.cungKey,
        chi: d.chi,
        scorePct: d.dvScore,
        riskPct: d.dvRisk,
        isOver65: (tone === 'good' && d.dvScore > 65),
        label: label,
        reason: reason
      });
      keyDaiVan.push(label + ' (' + (tone === 'good' ? 'Tốt ' + d.dvScore + '%' : 'Xấu ' + d.dvScore + '%') + '): ' + reason);
    });

    if (hasSongHaoMenh && !hasPhiLiemDv) {
      advice.push('Mệnh có Song Hao: khi bước vào vận có Phi Liêm cần chủ động giao tiếp cởi mở để tránh rạn nứt.');
    }

    // 2. Chấm điểm từng năm (17..75 tuổi + toàn bộ 10 năm bên trong mọi Đại vận thuộc dvPool)
    var nam = chart.gender === 0 ? 0 : 1;
    var yc = m10(effBirthY - 4);
    var dir = ((yc % 2 === 0) === (nam === 1)) ? 1 : -1;
    var isPhoBang = !!(chart.raw && chart.raw.opts && chart.raw.opts.bang === 'pho');
    var kvlMode = !!(chart.raw && chart.raw.opts && (chart.raw.opts.kvlMode || chart.raw.opts.kvlTvvn || chart.raw.opts.kvl));
    var TB = isPhoBang ? TUHOA_PHO : TUHOA_LUONG;
    var LT_TBL = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    var KV_DEF = [[1, 7], [0, 8], [11, 9], [9, 11], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
    var KV_TVVN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [5, 3], [5, 3]];

    var scanMinY = Math.min(effBirthY + 16, curY - 1);
    var scanMaxY = Math.max(effBirthY + 74, curY + 35);
    dvScoredList.forEach(function (d) {
      if (d.yStart < scanMinY) scanMinY = d.yStart;
      if (d.yEnd > scanMaxY) scanMaxY = d.yEnd;
    });
    if (scanMinY < effBirthY) scanMinY = effBirthY;

    var dvAllForYear = dvScoredList.map(function (d) {
      return { idx: d.idx, aStart: d.aStart, aEnd: d.aEnd, yStart: d.yStart, yEnd: d.yEnd, cungKey: d.cungKey, dvScore: d.dvScore, isCurrentDv: d.isCurrentDv };
    });

    var natalHongIdx = starIdx['Hồng Loan'];
    var natalDaoIdx = starIdx['Đào Hoa'];
    var natalHyIdx = starIdx['Thiên Hỷ'];
    var natalKyIdx = starIdx['Hóa Kỵ'];
    var natalPhiIdx = starIdx['Phi Liêm'];
    var birthYz = m12(effBirthY - 4);
    var coreLoveClock = {};
    coreLoveClock[phoiIdx] = true;
    coreLoveClock[phoiOppIdx] = true;
    coreLoveClock[menhIdx] = true;
    coreLoveClock[dienIdx] = true;
    coreLoveClock[phucIdx] = true;

    var phoiTptc = {};
    [phoiIdx, phoiOppIdx, m12(phoiIdx + 4), m12(phoiIdx + 8)].forEach(function (x) { phoiTptc[x] = true; });

    var yearRecs = [];
    var yearMap = {};

    for (var yr = scanMinY; yr <= scanMaxY; yr++) {
      var tuoiAl = yr - effBirthY + 1;
      var lyc = m10(yr - 4);
      var lyz = m12(yr - 4);

      var dvMatch = null;
      for (var di = 0; di < dvAllForYear.length; di++) {
        if (yr >= dvAllForYear[di].yStart && yr <= dvAllForYear[di].yEnd) {
          dvMatch = dvAllForYear[di];
          break;
        }
      }
      if (!dvMatch && dvAllForYear.length) {
        dvMatch = yr < dvAllForYear[0].yStart ? dvAllForYear[0] : dvAllForYear[dvAllForYear.length - 1];
      }
      var dvIdxY = dvMatch ? dvMatch.idx : menhIdx;
      var dvOppY = m12(dvIdxY + 6);
      var dvScoreRef = dvMatch ? dvMatch.dvScore : 58;
      var thIdx = findTieuHanIdx(lyz);
      var thOpp = m12(thIdx + 6);
      var thTptc = {};
      [thIdx, thOpp, m12(thIdx + 4), m12(thIdx + 8)].forEach(function (x) { thTptc[x] = true; });
      var dvTptc = {};
      [dvIdxY, dvOppY, m12(dvIdxY + 4), m12(dvIdxY + 8)].forEach(function (x) { dvTptc[x] = true; });

      var lLt = LT_TBL[lyc];
      var lKinh = m12(lLt + 1);
      var lDa = m12(lLt - 1);
      var lThanhLong = m12(lLt + dir * 2);
      var lTauThu = m12(lLt + dir * 5);
      var lPhiLiem = m12(lLt + dir * 6);
      var lHyThan = m12(lLt + dir * 7);
      var lDaiHao = m12(lLt + dir * 9);
      var lTuongQuan = m12(lLt + dir * 4);
      var lPhucBinh = m12(lLt + dir * 10);
      var lDaoHoa = [9, 6, 3, 0][lyz % 4];
      var lHongLoan = m12(3 - lyz);
      var lThienHy = m12(9 - lyz);
      var lTangMon = m12(lyz + 2);
      var lBachHo = m12(lyz + 8);
      var lThienKhoc = m12(6 - lyz);
      var lThienHu = m12(6 + lyz);
      var lCoThan = [2, 5, 8, 11][Math.floor(((lyz + 1) % 12) / 3)];
      var lQuaTu = [10, 1, 4, 7][Math.floor(((lyz + 1) % 12) / 3)];
      var lKhoiViet = (kvlMode ? KV_TVVN : KV_DEF)[lyc];
      var lTriet = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]][lyc % 5];
      var lTuan0 = m12(lyz - lyc);
      var lTuan = [m12(lTuan0 - 2), m12(lTuan0 - 1)];

      var luuTH = TB[lyc];
      var lLocIdx = starIdx[luuTH[0]];
      var lQuyenIdx = starIdx[luuTH[1]];
      var lKhoaIdx = starIdx[luuTH[2]];
      var lKyIdx = starIdx[luuTH[3]];

      var hitPhuAx = function (ix) { return ix !== undefined && (ix === phoiIdx || ix === phoiOppIdx); };
      var hitMenhDien = function (ix) { return ix !== undefined && (ix === menhIdx || ix === menhOppIdx || ix === dienIdx); };
      var hitThAx = function (ix) { return ix !== undefined && (ix === thIdx || ix === thOpp); };
      var hitDvAx = function (ix) { return ix !== undefined && (ix === dvIdxY || ix === dvOppY); };
      var hitPhuThTptc = function (ix) { return ix !== undefined && (phoiTptc[ix] || thTptc[ix]); };
      var hitAnyLoveTptc = function (ix) { return ix !== undefined && (phoiTptc[ix] || thTptc[ix] || dvTptc[ix]); };

      var lyCell = chart.cells[lyz];
      var lyPhi = getPhiList(chart, lyz);
      var dvPhi = getPhiList(chart, dvIdxY);
      var lyPhiLoc = lyPhi.length === 4 ? lyPhi[0].to : -1;
      var lyPhiKhoa = lyPhi.length === 4 ? lyPhi[2].to : -1;
      var lyPhiKy = lyPhi.length === 4 ? lyPhi[3].to : -1;
      var dvPhiKy = dvPhi.length === 4 ? dvPhi[3].to : -1;

      // A. Điểm Tốt tình cảm / hỷ sự
      var goodPts = 20;
      var hasDaoHongTrigger = false;
      var hasPhiLocTrigger = false;

      var clockHits = (coreLoveClock[dvIdxY] ? 1 : 0) + (coreLoveClock[thIdx] ? 1 : 0) + (coreLoveClock[lyz] ? 1 : 0);
      if (clockHits >= 2) goodPts += clockHits >= 3 ? 8 : 4.5;

      if (dvIdxY === phoiIdx || dvIdxY === phoiOppIdx) goodPts += 7;
      else if (dvIdxY === dienIdx) goodPts += 4.5;
      else if (dvIdxY === nhiHopPhuIdx) goodPts += 4;

      if (thIdx === phoiIdx || thIdx === phoiOppIdx) goodPts += 7;
      else if (thIdx === menhIdx || thIdx === dienIdx || thIdx === phucIdx || thIdx === nhiHopPhuIdx) goodPts += 4;

      if (lyz === phoiIdx || lyz === phoiOppIdx) goodPts += 6;
      else if (lyz === dienIdx || lyz === menhIdx || phoiTptc[lyz] || lyz === nhiHopPhuIdx) goodPts += 3.5;

      if ((natalHongIdx !== undefined && (lyz === natalHongIdx || thIdx === natalHongIdx)) ||
          (natalDaoIdx !== undefined && (lyz === natalDaoIdx || thIdx === natalDaoIdx)) ||
          (natalHyIdx !== undefined && (lyz === natalHyIdx || thIdx === natalHyIdx))) {
        goodPts += 4.5;
        hasDaoHongTrigger = true;
      }

      var hongPts = (hitPhuAx(lHongLoan) || hitThAx(lHongLoan)) ? 6 : (hitMenhDien(lHongLoan) || hitAnyLoveTptc(lHongLoan) || lHongLoan === nhiHopPhuIdx ? 4 : 0);
      var daoPts = (hitPhuAx(lDaoHoa) || hitThAx(lDaoHoa)) ? 5 : (hitMenhDien(lDaoHoa) || hitAnyLoveTptc(lDaoHoa) || lDaoHoa === nhiHopPhuIdx ? 3.5 : 0);
      var hyPts = (hitPhuAx(lThienHy) || hitThAx(lThienHy)) ? 5 : (hitMenhDien(lThienHy) || hitAnyLoveTptc(lThienHy) || lThienHy === nhiHopPhuIdx ? 3.5 : 0);
      if (hongPts + daoPts + hyPts > 0) {
        goodPts += Math.min(15, hongPts + daoPts + hyPts);
        hasDaoHongTrigger = true;
      }

      var songHong = natalHongIdx !== undefined && (lHongLoan === natalHongIdx || m12(lHongLoan + 6) === natalHongIdx) && (hitPhuThTptc(lHongLoan) || hitMenhDien(lHongLoan));
      var songDao = natalDaoIdx !== undefined && (lDaoHoa === natalDaoIdx || m12(lDaoHoa + 6) === natalDaoIdx) && (hitPhuThTptc(lDaoHoa) || hitMenhDien(lDaoHoa));
      var songHy = natalHyIdx !== undefined && (lThienHy === natalHyIdx || lHyThan === natalHyIdx) && (hitPhuThTptc(lThienHy) || hitMenhDien(lThienHy));
      if (songHong || songDao || songHy) {
        goodPts += 8.5 + ((lHongLoan === 6 || lDaoHoa === 6 || lHongLoan === 2 || lDaoHoa === 2) ? 2 : 0);
        hasDaoHongTrigger = true;
      }

      var thiepHongCnt = (hitPhuThTptc(lThanhLong) ? 1 : 0) + (hitPhuThTptc(lTauThu) ? 1 : 0) + (hitPhuThTptc(lHyThan) ? 1 : 0);
      if (thiepHongCnt >= 2) {
        goodPts += 3 + thiepHongCnt * 1.5;
        hasDaoHongTrigger = true;
      }
      if ((hitPhuAx(lTuongQuan) && thTptc[lPhucBinh]) || (hitThAx(lTuongQuan) && phoiTptc[lPhucBinh])) goodPts += 3;

      if (lLocIdx !== undefined && (hitPhuAx(lLocIdx) || hitThAx(lLocIdx) || hitDvAx(lLocIdx))) {
        goodPts += 6.5;
        hasPhiLocTrigger = true;
      } else if (lLocIdx !== undefined && (hitPhuThTptc(lLocIdx) || hitMenhDien(lLocIdx))) {
        goodPts += 3.5;
      }
      if (lQuyenIdx !== undefined && (hitPhuAx(lQuyenIdx) || hitThAx(lQuyenIdx))) goodPts += 3;
      if (lKhoaIdx !== undefined && (hitPhuAx(lKhoaIdx) || hitThAx(lKhoaIdx) || hitDvAx(lKhoaIdx) || hitMenhDien(lKhoaIdx))) goodPts += 5;
      if (hitPhuAx(lLt) || hitThAx(lLt) || lLt === dienIdx) {
        goodPts += 4 + (lLt === 6 && (lHongLoan === 6 || lDaoHoa === 6 || lThienHy === 6) ? 3 : 0);
      }
      if (hitPhuAx(lKhoiViet[0]) || hitPhuAx(lKhoiViet[1]) || hitThAx(lKhoiViet[0]) || hitThAx(lKhoiViet[1])) {
        var hitTuong = starIdx['Thiên Tướng'] !== undefined && (lKhoiViet[0] === starIdx['Thiên Tướng'] || lKhoiViet[1] === starIdx['Thiên Tướng']);
        goodPts += hitTuong ? 5.5 : 3;
      }
      if ([phoiIdx, menhIdx, dienIdx, phucIdx].indexOf(lyPhiLoc) !== -1 || [phoiIdx, menhIdx, dienIdx].indexOf(lyPhiKhoa) !== -1) {
        goodPts += 5;
        hasPhiLocTrigger = true;
      }

      if (tuoiAl >= 17 && tuoiAl <= 35) goodPts += 7.5;
      else if (tuoiAl >= 36 && tuoiAl <= 42) goodPts += 3;
      else if (tuoiAl >= 43 && tuoiAl <= 50) goodPts += 0.5;
      else if (tuoiAl >= 54) goodPts -= 4.5;
      else if (tuoiAl < 17) goodPts -= 5;
      if (dvIdxY !== phoiIdx && dvIdxY !== phoiOppIdx) goodPts += 0.10 * (dvScoreRef - 58);

      var hasStrongMarClock = (dvIdxY === phoiIdx || dvIdxY === phoiOppIdx || dvIdxY === dienIdx) &&
        (thIdx === phoiIdx || thIdx === menhIdx || thIdx === dienIdx || lyz === phoiIdx || lyz === phoiOppIdx);
      if (lKyIdx !== undefined && hitPhuAx(lKyIdx)) goodPts -= (hasStrongMarClock ? 2 : 5);
      if (lTriet.indexOf(phoiIdx) !== -1) goodPts -= (hasStrongMarClock ? 1.5 : 3.5);

      var dvAtPhuBroken = (dvIdxY === phoiIdx || dvIdxY === phoiOppIdx) &&
        (phoiTuKy || phoiCell.triet || phoiCell.tuan || hasCellAny(phoiCell, ['Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Đà La', 'Kình Dương', 'Thiên Hình']));
      var thHitDienMenhSat = (thIdx === dienIdx || thIdx === menhIdx || thIdx === phoiIdx) &&
        hasCellAny(chart.cells[thIdx], ['Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Hóa Kỵ', 'Đà La', 'Kình Dương']);
      var luuKyHitLoveCore = lKyIdx !== undefined && (hitPhuAx(lKyIdx) || lKyIdx === menhIdx || lKyIdx === dienIdx || lKyIdx === phucIdx);
      if (ruleLoveScore < 60 && dvAtPhuBroken && thHitDienMenhSat && luuKyHitLoveCore) goodPts -= 11;

      // B. Điểm Lưu ý / Rủi ro tình cảm
      var riskPts = 18;
      var hasKyRisk = false;
      var hasPhiTrietRisk = false;

      if (lyz === phoiIdx || lyz === phoiOppIdx) riskPts += 8;
      else if (lyz === menhIdx || lyz === menhOppIdx || lyz === dienIdx) riskPts += 4.5;
      if (m12(lyz + 6) === birthYz) riskPts += 3;
      else if (tuoiAl >= 25 && lyz === birthYz) riskPts += (lyz === phoiIdx || lyz === phoiOppIdx) ? 9.5 : 3.5;
      if (thIdx === dvIdxY || thIdx === phoiIdx || thIdx === phoiOppIdx || thIdx === menhIdx) riskPts += 4;
      if ((dvIdxY === phoiIdx || dvIdxY === phoiOppIdx) && ruleLoveScore < 64) riskPts += (dvAtPhuBroken ? 7 : 5);
      if (dvAtPhuBroken && thHitDienMenhSat && luuKyHitLoveCore) {
        riskPts += 11;
        hasKyRisk = true;
      }

      if (lKyIdx !== undefined && (hitPhuAx(lKyIdx) || hitThAx(lKyIdx) || hitDvAx(lKyIdx) || hitAnyLoveTptc(lKyIdx) || lKyIdx === menhIdx || lKyIdx === dienIdx || lKyIdx === phucIdx)) {
        var directK = hitPhuAx(lKyIdx) || lKyIdx === menhIdx || lKyIdx === dienIdx || hitThAx(lKyIdx) || lKyIdx === phucIdx;
        var kPts = directK ? 11 : 5.5;
        var songKy = (natalKyIdx !== undefined && (lKyIdx === natalKyIdx || m12(lKyIdx + 6) === natalKyIdx)) || (dvPhiKy === lKyIdx);
        if (songKy) kPts += 4.5;
        var kyCell = chart.cells[lKyIdx];
        if (hasCellAny(kyCell, ['Cự Môn', 'Thái Âm', 'Vũ Khúc', 'Thiên Đồng'])) kPts += 2.5;
        if (lKyIdx === phoiIdx && hasCellAny(phoiCell, ['Liêm Trinh', 'Thất Sát', 'Vũ Khúc', 'Phá Quân', 'Cự Môn'])) kPts += 4;
        riskPts += Math.min(20, kPts);
        hasKyRisk = true;
      }
      if ([phoiIdx, phoiOppIdx, menhIdx, dienIdx, phucIdx, thIdx].indexOf(lyPhiKy) !== -1) {
        riskPts += 6.5;
        hasKyRisk = true;
      }
      if ((lyz === phoiIdx || lyz === phoiOppIdx) && lyPhiKy === menhIdx) riskPts += 6.5;
      if ([phoiIdx, phoiOppIdx, dienIdx, menhIdx].indexOf(dvPhiKy) !== -1) riskPts += 5;
      if (luuKyHitLoveCore && (lyz === phoiIdx || lyz === phoiOppIdx || [phoiIdx, phoiOppIdx, menhIdx, dienIdx, phucIdx].indexOf(lyPhiKy) !== -1)) riskPts += 6;
      if ((lyz === phoiIdx || lyz === phoiOppIdx) && [phoiIdx, phoiOppIdx, menhIdx, dienIdx, phucIdx].indexOf(lyPhiKy) !== -1) riskPts += 7;

      var natalRiskHit = [lyz, thIdx].some(function (idxC) {
        if (idxC !== phoiIdx && idxC !== menhIdx && idxC !== dienIdx && idxC !== phucIdx && idxC !== phoiOppIdx) return false;
        return hasCellAny(chart.cells[idxC], ['Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Cô Thần', 'Quả Tú', 'Phi Liêm']);
      });
      if (natalRiskHit) riskPts += 5;

      if (hitPhuAx(lPhiLiem) || hitThAx(lPhiLiem) || hitDvAx(lPhiLiem) || lPhiLiem === menhIdx || lPhiLiem === dienIdx) {
        var directPhi = hitPhuAx(lPhiLiem) || hitThAx(lPhiLiem);
        var luongPhi = natalPhiIdx !== undefined && (lPhiLiem === natalPhiIdx || m12(lPhiLiem + 6) === natalPhiIdx);
        riskPts += (directPhi ? 7 : 4.5) + (luongPhi ? 4.5 : 0) + (luuKyHitLoveCore ? 3.5 : 0);
        hasPhiTrietRisk = true;
      }

      var trietHits = lTriet.filter(function (ix) {
        return ix === phoiIdx || ix === phoiOppIdx || ix === menhIdx || ix === dienIdx || ix === phucIdx || ix === dvIdxY || ix === thIdx;
      });
      var tuanHits = lTuan.filter(function (ix) {
        return ix === phoiIdx || ix === menhIdx || ix === dvIdxY || ix === thIdx;
      });
      if (trietHits.length) {
        var hitMajorT = trietHits.some(function (ix) { return hasCellAny(chart.cells[ix], ['Thiên Tướng', 'Thái Âm', 'Tử Vi', 'Thiên Phủ']); });
        var luongTriet = trietHits.some(function (ix) { return !!chart.cells[ix].triet; });
        var trietSongKy = (lKyIdx !== undefined && ((natalKyIdx !== undefined && (lKyIdx === natalKyIdx || m12(lKyIdx + 6) === natalKyIdx)) || dvPhiKy === lKyIdx)) ? 4 : 0;
        riskPts += (hitMajorT ? 7 : 4.5) + (luongTriet ? 3 : 0) + trietSongKy;
        hasPhiTrietRisk = true;
      } else if (tuanHits.length && hasCellAny(chart.cells[tuanHits[0]], ['Thiên Tướng', 'Thái Âm'])) {
        riskPts += 3.5;
      }

      var thkhHits = [lTangMon, lBachHo, lThienKhoc, lThienHu].filter(function (ix) {
        return hitPhuAx(ix) || hitThAx(ix) || hitDvAx(ix) || hitMenhDien(ix);
      }).length;
      var lCoQuaHit = hitPhuAx(lCoThan) || hitPhuAx(lQuaTu) || hitThAx(lCoThan) || hitThAx(lQuaTu) || hitMenhDien(lCoThan) || hitMenhDien(lQuaTu);
      if (thkhHits >= 2 || lCoQuaHit) riskPts += Math.min(6, thkhHits * 1.5 + (lCoQuaHit ? 3 : 0));

      var kdHaoHit = [lKinh, lDa, lDaiHao].filter(function (ix) {
        if (!hitPhuAx(ix) && !hitThAx(ix) && !hitDvAx(ix) && ix !== menhIdx && ix !== dienIdx) return false;
        return hasCellAny(chart.cells[ix], ['Phá Quân', 'Hóa Kỵ', 'Thiên Hình', 'Địa Không', 'Địa Kiếp', 'Thai Phụ', 'Phong Cáo', 'Thiên Tướng', 'Đào Hoa', 'Hồng Loan']);
      }).length;
      if (kdHaoHit >= 1) riskPts += Math.min(6, 2.5 + kdHaoHit * 1.5);

      if ((hitPhuAx(lBachHo) || hitThAx(lBachHo) || hitPhuAx(lTangMon) || hitThAx(lTangMon)) &&
          hasCellAny(chart.cells[lBachHo], ['Tang Môn', 'Bạch Hổ', 'Thiên Khốc', 'Thiên Hư', 'Phá Quân', 'Cự Môn', 'Liêm Trinh'])) {
        riskPts += 3.5;
      }
      if (lKyIdx !== undefined && (lKyIdx === phoiIdx || lKyIdx === phoiOppIdx) && (lyz === phoiIdx || lyz === phoiOppIdx)) {
        riskPts += 3.5;
      }

      if (tuoiAl >= 24 && tuoiAl <= 52) riskPts += 5;
      else if (tuoiAl >= 53 && tuoiAl <= 66) riskPts += (ruleLoveScore < 60 ? 3.5 : 2);
      else if (tuoiAl < 20 || tuoiAl > 72) riskPts -= 5;
      if (dvIdxY !== phoiIdx && dvIdxY !== phoiOppIdx && lyz !== phoiIdx && lyz !== phoiOppIdx) {
        riskPts += 0.10 * (60 - dvScoreRef);
      }
      if (lKhoaIdx !== undefined && (hitPhuAx(lKhoaIdx) || hitThAx(lKhoaIdx))) riskPts -= 3;

      if (goodPts > 68) goodPts = 68 + (goodPts - 68) * 0.55;
      if (riskPts > 68) riskPts = 68 + (riskPts - 68) * 0.55;

      var dsLY = Math.max(25, Math.min(96, Math.round(goodPts)));
      var yrRiskRaw = Math.max(25, Math.min(96, Math.round(riskPts)));

      // Phối hợp 60% dsLY + 40% ntLYEst (khớp /do-so-12-cung & tuvi_unified_core year netBias)
      var lLocCellY = lLocIdx !== undefined ? chart.cells[lLocIdx] : null;
      var lKhoaCellY = lKhoaIdx !== undefined ? chart.cells[lKhoaIdx] : null;
      var lLocBlockedY = !lLocCellY || !!lLocCellY.triet || ((lLocCellY.chinh || []).indexOf('Phá Quân') !== -1) || hasCellAny(lLocCellY, ['Địa Kiếp', 'Địa Không']);
      var lKhoaBlockedY = !lKhoaCellY || !!lKhoaCellY.triet || hasCellAny(lKhoaCellY, ['Địa Kiếp', 'Địa Không']);
      var isLoveCoreYr = function (ix) { return ix !== undefined && (ix === phoiIdx || ix === phoiOppIdx || ix === thIdx); };
      var yrLoveGood = (isLoveCoreYr(lLocIdx) && !lLocBlockedY ? 1 : 0) + (isLoveCoreYr(lKhoaIdx) && !lKhoaBlockedY ? 1 : 0);
      var yrLoveBad = (isLoveCoreYr(lKyIdx) ? 1 : 0) + ((isLoveCoreYr(lTangMon) || isLoveCoreYr(lBachHo)) ? 1 : 0);
      var yrLoveBias = yrLoveGood - yrLoveBad;
      var ntLYEst = clamp598(0.30 * dvScoreRef + 0.70 * (56 + yrLoveBias * 6));
      var rawYr = Math.round(0.60 * dsLY + 0.40 * ntLYEst);
      // Năm thực sự nặng rủi ro (Lưu Kỵ/Song Kỵ/Phi Liêm/Triệt nặng) và rawYr chưa cao thì phản ánh cân bằng để đạt < 45%
      if (yrRiskRaw >= 72 && rawYr < 56) {
        rawYr = Math.round(0.70 * rawYr + 0.30 * (100 - yrRiskRaw));
      }
      var yrScore = clamp598(rawYr);
      var yrRisk = clamp598(100 - yrScore);

      var rec = {
        year: yr,
        tuoiAl: tuoiAl,
        dvIdx: dvIdxY,
        dvRange: dvMatch ? (dvMatch.yStart + '–' + dvMatch.yEnd) : '',
        inCurrentDv: !!(dvMatch && dvMatch.isCurrentDv),
        yrScore: yrScore,
        yrLovePct: yrScore,
        yrRiskPct: yrRisk,
        hasDaoHongTrigger: hasDaoHongTrigger,
        hasPhiLocTrigger: hasPhiLocTrigger,
        hasKyRisk: hasKyRisk,
        hasPhiTrietRisk: hasPhiTrietRisk
      };
      yearRecs.push(rec);
      yearMap[yr] = rec;
    }

    // 3. Lọc & gom Tiểu hạn theo từng Đại vận: CHỈ hiển thị năm > 65% (Tốt) và < 45% (Xấu)
    var keyTieuHanItems = [];
    var usedGoodYear = {};
    var usedWarnYear = {};

    function buildGoodReason(recs) {
      var top = recs[0];
      var maxScore = 0;
      var hasDH = false;
      recs.forEach(function (r) {
        if (r.yrScore > maxScore) maxScore = r.yrScore;
        if (r.hasDaoHongTrigger) hasDH = true;
      });
      var age = top.tuoiAl;
      if (maxScore > 65) {
        if (age < 19) {
          return 'Vận tình cảm khởi sắc — dễ gặp nhân duyên mới, ưu tiên tìm hiểu chín chắn.';
        }
        if (age <= 42) {
          return hasDH
            ? 'Đào Hồng Hỷ kích phát — dễ nảy sinh tình cảm, cưới hỏi hoặc đón hỷ sự.'
            : 'Vượng khí trục Phu–Điền — thuận lợi nên duyên, bàn chuyện cưới hỏi.';
        }
        if (age <= 65) {
          return 'Độ số ' + maxScore + '% — gia đạo ấm êm, dễ có tin vui hỷ sự.';
        }
        return 'Độ số ' + maxScore + '% — gia đạo thuận hòa, tình nghĩa bền lâu.';
      }
      return (age >= 19 && age <= 42)
        ? 'Thuận duyên gắn kết — dễ mở lòng đón tình cảm hoặc tiến triển bền vững.'
        : 'Nhịp tình cảm ôn hòa — thuận lợi sẻ chia và giữ gắn bó ấm áp.';
    }

    function buildWarnReason(rec) {
      if (rec.hasKyRisk) return 'Lưu Kỵ xung trục Phu–Điền — tránh nóng vội, giữ lời nói ôn hòa.';
      if (rec.hasPhiTrietRisk) return 'Gặp Lưu Phi Liêm/Triệt — tránh quyết định vội, chủ động giữ hòa khí.';
      return 'Áp lực lưu niên tăng — cần bình tĩnh đối thoại và nhường nhịn để giữ hòa khí.';
    }

    function pushThItem(tone, dvRange, recs) {
      if (!recs || !recs.length) return;
      var yrs = recs.map(function (r) { return r.year; });
      var yearLabel = formatYearAgeList(recs);
      var maxLove = 0;
      var minLove = 100;
      var maxRisk = 0;
      recs.forEach(function (r) {
        if (r.yrScore > maxLove) maxLove = r.yrScore;
        if (r.yrScore < minLove) minLove = r.yrScore;
        if (r.yrRiskPct > maxRisk) maxRisk = r.yrRiskPct;
      });
      var pillScore = tone === 'good' ? maxLove : minLove;
      var reason = (tone === 'good') ? buildGoodReason(recs) : buildWarnReason(recs[0]);
      keyTieuHanItems.push({
        tone: tone,
        dvRange: dvRange,
        years: yrs,
        yearLabel: yearLabel,
        reason: reason,
        text: yearLabel + ': ' + reason,
        scorePct: pillScore,
        riskPct: maxRisk,
        isOver65: (tone === 'good' && maxLove > 65)
      });
    }

    var selectedRangeMap = {};
    selectedDvs.forEach(function (d) {
      var dvRange = d.yStart + '–' + d.yEnd;
      selectedRangeMap[dvRange] = true;
      var yrsInDv = yearRecs.filter(function (r) { return r.year >= d.yStart && r.year <= d.yEnd; });
      if (!yrsInDv.length) return;

      var goodSorted = yrsInDv.slice().sort(function (a, b) { return (b.yrScore - a.yrScore) || (a.year - b.year); });
      var warnSorted = yrsInDv.slice().sort(function (a, b) { return (a.yrScore - b.yrScore) || (a.year - b.year); });

      var over65InDv = goodSorted.filter(function (r) { return r.yrScore > 65; }).slice(0, 4);
      over65InDv.sort(function (a, b) { return a.year - b.year; });

      var under45InDv = warnSorted.filter(function (r) { return r.yrScore < 45; }).slice(0, 3);
      under45InDv.sort(function (a, b) { return a.year - b.year; });

      if (over65InDv.length) {
        over65InDv.forEach(function (r) { usedGoodYear[r.year] = true; });
        pushThItem('good', dvRange, over65InDv);
      }
      if (under45InDv.length) {
        under45InDv.forEach(function (r) { usedWarnYear[r.year] = true; });
        pushThItem('warn', dvRange, under45InDv);
      }
    });

    // Bổ sung các năm > 65% và < 45% thuộc ĐV đang hành vận hoặc tương lai gần dù ĐV cha ở ngưỡng trung bình 45..65%
    var extraRecs = yearRecs.filter(function (r) {
      var inScope = r.inCurrentDv || (r.year >= (curY - 1) && r.year <= (curY + 35));
      return inScope && r.tuoiAl >= 17 && !selectedRangeMap[r.dvRange] && (r.yrScore > 65 || r.yrScore < 45);
    });
    if (extraRecs.length) {
      var extraGoodByRng = {};
      var extraWarnByRng = {};
      var extraGoodOrder = [];
      var extraWarnOrder = [];
      extraRecs.forEach(function (r) {
        var rng = r.dvRange || (r.year + '–' + r.year);
        if (r.yrScore > 65 && !usedGoodYear[r.year]) {
          if (!extraGoodByRng[rng]) { extraGoodByRng[rng] = []; extraGoodOrder.push(rng); }
          extraGoodByRng[rng].push(r);
        } else if (r.yrScore < 45 && !usedWarnYear[r.year]) {
          if (!extraWarnByRng[rng]) { extraWarnByRng[rng] = []; extraWarnOrder.push(rng); }
          extraWarnByRng[rng].push(r);
        }
      });
      extraGoodOrder.forEach(function (rngKey) {
        var grp = extraGoodByRng[rngKey].slice().sort(function (a, b) { return (b.yrScore - a.yrScore) || (a.year - b.year); }).slice(0, 4);
        grp.sort(function (a, b) { return a.year - b.year; });
        grp.forEach(function (r) { usedGoodYear[r.year] = true; });
        pushThItem('good', rngKey, grp);
      });
      extraWarnOrder.forEach(function (rngKey) {
        var grp = extraWarnByRng[rngKey].slice().sort(function (a, b) { return (a.yrScore - b.yrScore) || (a.year - b.year); }).slice(0, 3);
        grp.sort(function (a, b) { return a.year - b.year; });
        grp.forEach(function (r) { usedWarnYear[r.year] = true; });
        pushThItem('warn', rngKey, grp);
      });
    }

    // Fallback toàn lá số nếu vẫn chưa có mục Tiểu hạn nào (quét rộng toàn bộ năm > 65% / < 45% trước, nếu vẫn 0 mới lấy 1 năm sáng nhất)
    if (!keyTieuHanItems.length && yearRecs.length) {
      var anyExtreme = yearRecs.filter(function (r) { return r.tuoiAl >= 17 && (r.yrScore > 65 || r.yrScore < 45); });
      if (anyExtreme.length) {
        var exGood = anyExtreme.filter(function (r) { return r.yrScore > 65; }).sort(function (a, b) { return (b.yrScore - a.yrScore) || (a.year - b.year); });
        var exWarn = anyExtreme.filter(function (r) { return r.yrScore < 45; }).sort(function (a, b) { return (a.yrScore - b.yrScore) || (a.year - b.year); });
        if (exGood.length) {
          var rngG = exGood[0].dvRange || (exGood[0].year + '–' + exGood[0].year);
          var grpG = exGood.filter(function (r) { return (r.dvRange || (r.year + '–' + r.year)) === rngG; }).slice(0, 4).sort(function (a, b) { return a.year - b.year; });
          pushThItem('good', rngG, grpG);
        }
        if (exWarn.length) {
          var rngW = exWarn[0].dvRange || (exWarn[0].year + '–' + exWarn[0].year);
          var grpW = exWarn.filter(function (r) { return (r.dvRange || (r.year + '–' + r.year)) === rngW; }).slice(0, 3).sort(function (a, b) { return a.year - b.year; });
          pushThItem('warn', rngW, grpW);
        }
      } else {
        var bestYrFb = yearRecs.slice().sort(function (a, b) { return (b.yrScore - a.yrScore) || (a.year - b.year); })[0];
        var worstYrFb = yearRecs.slice().sort(function (a, b) { return (a.yrScore - b.yrScore) || (a.year - b.year); })[0];
        if (bestYrFb) pushThItem(bestYrFb.yrScore >= 55 ? 'good' : 'warn', bestYrFb.dvRange || (bestYrFb.year + '–' + bestYrFb.year), [bestYrFb]);
        if (worstYrFb && (!bestYrFb || worstYrFb.year !== bestYrFb.year)) pushThItem('warn', worstYrFb.dvRange || (worstYrFb.year + '–' + worstYrFb.year), [worstYrFb]);
      }
    }

    keyTieuHanItems.sort(function (a, b) { return (a.years[0] || 0) - (b.years[0] || 0); });
    var keyTieuHan = keyTieuHanItems.map(function (it) {
      return '[' + it.dvRange + '] ' + it.text + ' (' + (it.tone === 'good' ? ('Tốt ' + it.scorePct + '%') : ('Xấu ' + it.scorePct + '%')) + ')';
    });

    return {
      harmony: harmonyLevel + ' (' + subjectName + ' nên lấy sự thấu hiểu làm gốc).',
      marryChain: marryChain,
      keyDaiVan: keyDaiVan,
      keyDaiVanItems: keyDaiVanItems,
      keyTieuHan: keyTieuHan,
      keyTieuHanItems: keyTieuHanItems,
      advice: advice
    };
  }

  // =========================================================================
  // PHẦN 6: ẨN SÂU TRONG TÂM HỒN QUA PHI TINH (80% PHÚC ĐỨC + 20% TẬT ÁCH)
  // Nguồn trực tiếp: KIEN THUC/tu-vi-phi-tinh-luong-phai/Phi Hoa Menh Phuc Tat.txt
  // kết hợp sao Nam Phái, Tử Vi Hiện Đại và Từ Điển Bửu Đình
  // =========================================================================
  var PHUC_PHI_LOC_MAP = {
    'Phúc Đức': 'trong tâm hồn luôn có sẵn nguồn lạc quan và niềm yêu đời tự nhiên; dù gặp chuyện chưa như ý vẫn tự tìm được niềm vui tinh thần để vực mình dậy.',
    'Điền Trạch': 'rất yêu mái ấm và không gian sống riêng; dễ say mê chăm chút nhà cửa, vườn tược, cây cảnh hoặc nâng niu chiếc xe và góc quen của mình.',
    'Quan Lộc': 'có tình yêu chân thật với công việc và việc học hỏi; khi được làm đúng nghề mình chọn sẽ say mê quên thời gian chứ không làm cho xong chuyện.',
    'Nô Bộc': 'sống hết lòng, chân tình và thật sự quý mến bạn bè; đã coi ai là tri kỷ thì sẵn sàng sẻ chia không tính toán.',
    'Thiên Di': 'mỗi khi bước ra ngoài xã hội đều thấy tinh thần phơi phới, hớn hở và cởi mở; thế giới rộng lớn luôn mang lại cảm hứng tươi mới cho tâm hồn.',
    'Tật Ách': 'yêu thương, trân quý thân thể và sức khỏe của chính mình; biết cách tự chăm sóc để giữ tinh thần lẫn thể chất luôn dễ chịu.',
    'Tài Bạch': 'yêu cảm giác sung túc, đủ đầy và rất thích nhìn thấy thành quả vật chất sinh sôi từ chính đôi tay mình.',
    'Tử Tức': 'tràn đầy tình thương và rất chiều chuộng con cái; nụ cười và sự trưởng thành của thế hệ sau chính là niềm hạnh phúc ấm áp nhất.',
    'Phu Thê': 'sâu nặng, hết lòng và có phần lụy tình trong chuyện yêu đương; khi đã thương ai sẽ đặt trọn trái tim vào người bạn đời.',
    'Mệnh': 'biết tự yêu thương và nâng niu chính mình; tâm hồn ấm áp, dễ giữ được sự hài lòng với bản sắc riêng.',
    'Phụ Mẫu': 'luôn dành tình cảm ấm áp, kính trọng và gắn bó sâu sắc với cha mẹ cùng cội nguồn gia đình.',
    'Huynh Đệ': 'rất quý mến anh chị em ruột thịt, trân trọng tình cảm thân thuộc và luôn thấy ấm lòng khi người nhà quây quần.'
  };

  var PHUC_PHI_QUYEN_MAP = {
    'Phúc Đức': 'ẩn sâu trong lòng là nội lực tinh thần mạnh mẽ và ý chí kiên định; thường nuôi khát vọng lớn về thành công vượt bậc hoặc chạm tới sự tự tại, giác ngộ.',
    'Điền Trạch': 'luôn ấp ủ ước mơ sở hữu một cơ ngơi thật bề thế, khang trang — từ ngôi nhà đẹp, không gian sống đẳng cấp đến những tài sản giá trị vững bền.',
    'Quan Lộc': 'âm thầm nuôi hoài bão lớn về địa vị và quyền dẫn dắt; sâu thẳm bên trong luôn muốn đứng ở vị trí đầu tàu, làm chủ sự nghiệp của riêng mình.',
    'Nô Bộc': 'thầm mong kết giao với mạng lưới bạn bè tài giỏi, mở rộng vòng quan hệ chất lượng và có cơ hội đồng hành cùng những hình mẫu mình ngưỡng mộ.',
    'Thiên Di': 'mang trong tim khát khao tự do đi xa, du lịch khám phá thế giới hoặc vươn tới một chân trời mới rộng mở, đáng sống hơn.',
    'Tật Ách': 'rất chú trọng ngoại hình và sức sống cơ thể; sâu kín luôn mong mình sở hữu vóc dáng săn chắc, khỏe đẹp, cuốn hút và tràn đầy sinh lực.',
    'Tài Bạch': 'ấp ủ tham vọng tài chính rất rõ rệt; thầm đặt mục tiêu tự do tiền bạc và gây dựng khối tài sản lớn để làm chủ hoàn toàn cuộc sống.',
    'Tử Tức': 'gửi gắm nhiều kỳ vọng cao đẹp vào con cái, luôn mong thế hệ sau thông minh xuất chúng, giỏi giang và thành đạt rạng rỡ.',
    'Phu Thê': 'mơ ước một người bạn đời xứng tầm cả về ngoại hình, khí chất lẫn nền tảng vững vàng để cùng nhau xây dựng cuộc sống đáng tự hào.',
    'Mệnh': 'luôn giữ trong tim một giấc mơ lớn về phiên bản rực rỡ nhất của chính mình — muốn khẳng định tên tuổi, tài năng và dấu ấn cá nhân rõ nét.',
    'Phụ Mẫu': 'thầm mong bản thân đủ thành đạt để làm rạng danh gia đình, mang lại niềm tự hào và chỗ dựa vững chắc cho cha mẹ.',
    'Huynh Đệ': 'mong muốn anh chị em trong nhà cùng vươn lên vững mạnh, tạo thành thế gắn kết nâng đỡ nhau trong cuộc đời.'
  };

  var PHUC_PHI_KHOA_MAP = {
    'Phúc Đức': 'ưa sự yên tĩnh và thanh thản nội tâm; những lúc sống chậm, đọc sách, thiền tịnh hoặc suy ngẫm một mình giúp tâm hồn sáng rõ nhất.',
    'Điền Trạch': 'nhìn chuyện nhà cửa bằng tâm thế nhẹ nhàng, thanh lịch; chỉ cần mái ấm sạch sẽ, yên bình là đủ thấy an lòng.',
    'Quan Lộc': 'ứng xử điềm đạm và văn minh trong công việc; thích môi trường tôn trọng chuyên môn hơn là tranh đấu ồn ào.',
    'Tài Bạch': 'giữ thái độ ôn hòa và chừng mực với tiền bạc; biết đủ và không để áp lực vật chất làm xáo trộn sự thanh thản.',
    'Thiên Di': 'khi ra ngoài thường giữ phong thái nhã nhặn, hay mỉm cười nhẹ và nói năng từ tốn, tạo cảm giác dễ mến một cách tự nhiên.',
    'Mệnh': 'mỗi khi tự nhìn lại mình đều cảm thấy yên tâm và điềm tĩnh; biết cách tự xoa dịu để giữ lòng không bị chao đảo.',
    'Phu Thê': 'trìu mến, lịch thiệp và tôn trọng người bạn đời; thích nuôi dưỡng tình cảm bằng sự dịu dàng và đối thoại êm ái.',
    'Tử Tức': 'dành cho con cái sự yêu thương nhẹ nhàng, kiên nhẫn và khích lệ tinh thần hơn là áp đặt khắt khe.',
    'Phụ Mẫu': 'giữ nét hiếu thuận nhã nhặn, nói năng dịu dàng và luôn mong cha mẹ được bình an, thư thái.',
    'Huynh Đệ': 'trân trọng sự hòa khí nhẹ nhàng giữa anh chị em, ưu tiên nhường nhịn và thấu hiểu lẫn nhau.',
    'Nô Bộc': 'cư xử thanh lịch, chân thành và chừng mực với bạn bè, đồng nghiệp nên dễ giữ được mối giao tình êm đẹp lâu dài.',
    'Tật Ách': 'có ý thức giữ gìn lối sống điều độ, biết lắng nghe cơ thể và tìm sự cân bằng tinh thần khi mệt mỏi.'
  };

  var PHUC_PHI_KY_MAP = {
    'Phúc Đức': 'góc khuất lớn nhất nằm ở chỗ hay tự giữ nỗi buồn trong lòng và khó buông bỏ khi cảm xúc chạm đáy; gặp biến cố lớn rất cần người lắng nghe để không rơi vào trạng thái thu mình quá sâu.',
    'Điền Trạch': 'thường mang nỗi canh cánh thầm lặng về gia đạo, chuyện nhà cửa hoặc sự êm ấm dưới mái nhà — chỉ cần trong nhà có chuyện chưa yên là lòng khó vui trọn vẹn.',
    'Quan Lộc': 'hay bận tâm và lo lắng dai dẳng về công việc; một đầu việc chưa hoàn thiện cũng đủ khiến tâm trí trăn trở mãi không dứt.',
    'Tài Bạch': 'ẩn sâu luôn có nỗi lo ngầm về tiền bạc và sự an toàn tài chính; dù thu nhập đang ổn vẫn dễ cảm thấy bất an khi chưa có khoản dự phòng chắc tay.',
    'Nô Bộc': 'rất nặng lòng và dễ buồn lây cho chuyện của bạn bè; khi người thân quen gặp trắc trở, tâm hồn mình cũng chùng xuống như đang gánh thay nỗi đau của họ.',
    'Thiên Di': 'mỗi khi trong lòng có tâm sự thì rất khó giấu trên gương mặt; nét trầm tư dễ lộ ra bên ngoài hoặc vô tình để căng thẳng ảnh hưởng tới không khí xung quanh.',
    'Tật Ách': 'đôi lúc vẫn có nỗi tự ti hoặc chưa thật sự hài lòng về cơ thể, ngoại hình hay sức bền của chính mình.',
    'Phụ Mẫu': 'ẩn chứa khoảng cách nhất định trong cách nghĩ với cha mẹ hoặc dòng tộc; đôi khi muốn gần gũi nhưng lại thấy khó nói ra hết tâm tư.',
    'Huynh Đệ': 'dễ mang nỗi trăn trở về sự chưa thật sự đồng điệu tính cách với anh chị em, hoặc tâm tư liên quan tới sự hòa hợp giữa hai bên họ hàng nội ngoại.',
    'Mệnh': 'hay tự đặt tiêu chuẩn rất cao rồi lại âm thầm thất vọng, tự trách mình khi kết quả chưa đạt đúng như kỳ vọng trong lòng.',
    'Phu Thê': 'mang nhiều nỗi âu lo sâu kín trong tình yêu và hôn nhân — vừa sợ tổn thương tình cảm, vừa canh cánh chuyện hòa hợp giữa bạn đời với gia đình dòng họ.',
    'Tử Tức': 'luôn nặng lòng lo nghĩ cho tương lai, sức khỏe và bước đường trưởng thành của con cái, khó khi nào thật sự yên tâm buông tay.'
  };

  // 20% từ Cung Tật Ách: xu hướng hành động tự nhiên của thân thể (Tật Phi Lộc = điều cơ thể thích/thoải mái; Tật Phi Quyền = nơi cơ thể dốc sức/khắc chế)
  var TAT_PHI_LOC_MAP = {
    'Tật Ách': 'về bản năng thân thể, cơ thể ưa sự êm ái, thư giãn và những việc nhẹ nhàng thoải mái; cần tự tạo kỷ luật vận động để tránh ngại hoạt động nặng và giữ nhịp sống cân bằng.',
    'Thiên Di': 'thân thể thấy dễ chịu và giải tỏa năng lượng rõ nhất khi được bước chân ra ngoài, thay đổi không gian thay vì ngồi bó buộc một chỗ.',
    'Nô Bộc': 'rất có hứng thú với không khí gặp gỡ bạn bè; chỉ cần người quen rủ rê trò chuyện hay tụ họp là tinh thần lẫn cơ thể sẵn sàng lên đường ngay.',
    'Quan Lộc': 'cơ thể có thói quen gắn bó tự nhiên với môi trường làm việc — thích cảm giác đến chỗ làm, nhập nhịp công việc để thấy mình có ích.',
    'Điền Trạch': 'bản năng thích ở nhà, thích tự tay cầm lái chiếc xe của mình và tận hưởng cảm giác an toàn trong không gian quen thuộc.',
    'Phúc Đức': 'thấy lòng và thân dễ chịu nhất khi ở gần họ hàng, về quê thăm người thân hoặc tìm tới chốn linh thiêng, chùa chiền yên bình.',
    'Mệnh': 'cơ thể và cảm xúc phối hợp khá ăn ý; biết tự tạo niềm vui giản dị từ những sinh hoạt đời thường để giữ tinh thần tươi tắn.',
    'Huynh Đệ': 'có thiên hướng tự nhiên thích sống gần gũi mẹ và anh chị em ruột thịt, cảm thấy vững dạ khi gia đình ở cạnh bên.',
    'Phu Thê': 'trong tình cảm có xu hướng thích gần gũi, quấn quýt và ở kè kè bên người bạn đời; hơi ấm trực tiếp giúp giải tỏa mọi mệt mỏi.',
    'Tử Tức': 'rất quấn con, thích tự tay chăm sóc và vui đùa cùng con cái; ở bên trẻ nhỏ giúp tinh thần dịu lại nhanh chóng.',
    'Tài Bạch': 'cơ thể phản ứng rất nhanh trước cơ hội sinh lời — chỗ nào thấy có tiền hoặc giá trị thiết thực là có ngay động lực bắt tay hành động.',
    'Phụ Mẫu': 'cảm thấy thư thái, yên tâm khi gần gũi cha mẹ hoặc ở trong môi trường có người lớn từng trải nâng đỡ.'
  };

  var TAT_PHI_QUYEN_MAP = {
    'Tật Ách': 'khi đã quyết tâm lại rất có ý chí rèn luyện thể lực, hợp tập thể thao hoặc vận động cường độ cao để giải phóng căng thẳng.',
    'Tài Bạch': 'sẵn sàng dốc sức lao động chăm chỉ để kiếm tiền và nắm quyền chủ động nguồn thu.',
    'Quan Lộc': 'khi bước vào việc có thể làm với cường độ cao, bền bỉ theo đuổi mục tiêu đến cùng.',
    'Điền Trạch': 'sẵn lòng tự tay sửa sang, sắp xếp và gầy dựng cơ ngơi nhà cửa theo đúng ý mình.',
    'Thiên Di': 'xông xáo, không ngại đi xa hay đối diện môi trường mới để khẳng định bản lĩnh.',
    'Phu Thê': 'chủ động vun vén và có xu hướng muốn bảo vệ, dẫn dắt nhịp sống chung của hai vợ chồng.',
    'Phúc Đức': 'biết tự rèn kỷ luật tinh thần, vượt qua sự mệt mỏi bằng nghị lực bên trong.',
    'Mệnh': 'có sức bật tự thân mạnh, khi gặp áp lực thường chọn cách tự đứng lên kiểm soát tình hình.',
    'Tử Tức': 'chủ động đồng hành, uốn nắn và dồn sức chăm lo cho sự trưởng thành của con cái.',
    'Nô Bộc': 'nhiệt tình đứng ra kết nối, điều phối hoặc gánh vác phần việc nặng trong tập thể bạn bè.',
    'Phụ Mẫu': 'chủ động gánh vác trách nhiệm với cha mẹ và gia đình bằng hành động cụ thể.',
    'Huynh Đệ': 'sẵn sàng ra tay hỗ trợ, bảo vệ và giữ vai trò trụ cột thực tế cho anh chị em.'
  };

  var SOUL_CHINH_PHUC = {
    'Tử Vi': 'mang khí chất tự trọng và muốn giữ phẩm giá sâu bên trong; bề ngoài có thể điềm đạm nhưng trong lòng luôn cần được tôn trọng và tin cậy.',
    'Thiên Phủ': 'nội tâm trầm ổn, thích sự an toàn và cảm giác có chỗ dựa vững chắc; biết tự bao bọc cảm xúc và ít khi để lộ sự hoang mang.',
    'Vũ Khúc': 'tâm hồn thẳng thắn, đề cao giá trị thực tế nhưng sâu kín lại dễ cảm thấy cô đơn vì ít chia sẻ nỗi niềm riêng.',
    'Liêm Trinh': 'nội tâm sâu sắc, giàu nguyên tắc và tự tôn; cảm xúc yêu ghét phân minh, khi đã đặt niềm tin thì giữ rất lâu.',
    'Thiên Tướng': 'giàu lòng trắc ẩn, thích chăm sóc và hàn gắn người khác, nhưng cũng rất nhạy cảm trước thái độ lạnh nhạt hay sự vô ơn.',
    'Phá Quân': 'tâm hồn giàu khát vọng đổi mới, khó chấp nhận sự tẻ nhạt kéo dài; bên trong luôn có ngọn lửa muốn tự mở một lối đi riêng.',
    'Thất Sát': 'nội tâm quyết liệt, độc lập và chịu đựng áp lực giỏi; ít khi than vãn nhưng sâu kín rất cần một không gian thật sự bình yên để buông giáp.',
    'Tham Lang': 'đời sống cảm xúc phong phú, nhiều ước muốn và giàu sức sống; tâm hồn luôn bị cuốn hút bởi những trải nghiệm mới mẻ, nghệ thuật hoặc triết lý sâu xa.',
    'Thiên Cơ': 'tâm trí hoạt động không ngừng, giàu lòng trắc ẩn và hay suy nghĩ trước sau; dễ mệt đầu khi ôm quá nhiều lo toan cùng lúc.',
    'Thiên Đồng': 'tâm hồn giữ nét trong trẻo, ưa sự hòa ái và cảm giác được yêu thương nhẹ nhàng; sợ nhất là môi trường căng thẳng, đấu đá.',
    'Thiên Lương': 'có chiều sâu nhân hậu, hay suy nghĩ theo lẽ phải và sẵn lòng che chở người yếu thế; dễ tìm thấy sự thanh thản qua việc thiện và tri thức.',
    'Thái Âm': 'tâm hồn dịu dàng, tinh tế và giàu trực giác; sống thiên về cảm xúc sâu lắng, dễ rung động trước cái đẹp nhưng cũng hay suy tư về đêm.',
    'Thái Dương': 'tâm tính rộng rãi, thích cho đi và mong sống quang minh; đôi khi vì lo cho người xung quanh nhiều quá mà quên chăm sóc cảm xúc của chính mình.',
    'Cự Môn': 'nội tâm sắc sảo, hay quan sát và suy xét kỹ ẩn ý sau lời nói; sâu kín rất cần một người đủ chân thành để có thể nói thật lòng mà không phải dè chừng.'
  };

  function evalTamHon(chartOrR, subjectNameOpt) {
    var chart = (chartOrR && chartOrR.cells && chartOrR.keyMap) ? chartOrR : adaptR(chartOrR);
    if (!chart) return null;
    var subjectName = subjectNameOpt || getSubjectName(chart.raw);

    var phucCell = chart.keyMap['Phúc Đức'] || chart.cells[m12(chart.menhIdx + 2)];
    var tatCell = chart.keyMap['Tật Ách'] || chart.cells[m12(chart.menhIdx + 7)];
    var phucSc = makeScope(chart, phucCell.idx);
    var tatSc = makeScope(chart, tatCell.idx);

    var phucPhi = getPhiList(chart, phucCell.idx);
    var tatPhi = getPhiList(chart, tatCell.idx);

    var pLoc = phucPhi[0] || { star: '', targetCung: 'Phúc Đức', isSelf: true };
    var pQuyen = phucPhi[1] || { star: '', targetCung: 'Quan Lộc', isSelf: false };
    var pKhoa = phucPhi[2] || { star: '', targetCung: 'Mệnh', isSelf: false };
    var pKy = phucPhi[3] || { star: '', targetCung: 'Tài Bạch', isSelf: false };

    var tLoc = tatPhi[0] || { star: '', targetCung: 'Điền Trạch', isSelf: false };
    var tQuyen = tatPhi[1] || { star: '', targetCung: 'Quan Lộc', isSelf: false };

    // 80% Phúc Đức: 4 đường Phi Hóa cảm xúc + chiều sâu sao Nam Phái / Hiện Đại / Bửu Đình
    var loveText = subjectName + ' ' + (PHUC_PHI_LOC_MAP[pLoc.targetCung] || PHUC_PHI_LOC_MAP['Phúc Đức']);
    var dreamText = subjectName + ' ' + (PHUC_PHI_QUYEN_MAP[pQuyen.targetCung] || PHUC_PHI_QUYEN_MAP['Quan Lộc']);
    var peaceText = subjectName + ' ' + (PHUC_PHI_KHOA_MAP[pKhoa.targetCung] || PHUC_PHI_KHOA_MAP['Mệnh']);
    var worryText = subjectName + ' có một ' + (PHUC_PHI_KY_MAP[pKy.targetCung] || PHUC_PHI_KY_MAP['Phúc Đức']);

    var phucStarNotes = [];
    if (phucSc.effChinh.length) {
      var st0 = phucSc.effChinh[0];
      var prefix = phucSc.isVCD
        ? ('Cung Phúc Đức Vô Chính Diệu mượn khí chất ' + phucSc.effChinh.join(' – ') + ' từ đối cung Tài Bạch: tâm hồn nhạy với hoàn cảnh, ')
        : ('Chính tinh ' + phucSc.effChinh.join(' – ') + ' tọa tại Phúc Đức cho thấy nội tâm ');
      phucStarNotes.push(prefix + (SOUL_CHINH_PHUC[st0] || 'giàu chiều sâu và luôn tìm kiếm ý nghĩa bền vững.'));
    }
    if (phucSc.tptcSet['Thái Âm'] && phucSc.tptcSet['Linh Tinh'] && phucSc.tptcSet['Hóa Kỵ']) {
      phucStarNotes.push('Có dấu ấn Âm Linh Kỵ chiếu trục tinh thần: trực giác đặc biệt nhạy bén, dễ cảm nhận những tín hiệu tinh tế nhưng cần giữ giấc ngủ sâu và tránh suy diễn quá mức.');
    }
    if (countInSet(phucSc.tptcSet, TU_DUC) >= 2 || (phucSc.tptcSet['Ân Quang'] && phucSc.tptcSet['Thiên Quý'])) {
      phucStarNotes.push('Hội các sao đức độ và cứu giải (Tứ Đức hoặc Quang Quý): sâu thẳm trong lòng luôn có chất thiện lương, dễ được bình an tinh thần khi biết cho đi.');
    }
    if (phucSc.selfSet['Cô Thần'] || phucSc.selfSet['Quả Tú']) {
      var cqPhuc = [phucSc.selfSet['Cô Thần'] ? 'Cô Thần' : '', phucSc.selfSet['Quả Tú'] ? 'Quả Tú' : ''].filter(Boolean).join(' và ');
      phucStarNotes.push('Có ' + cqPhuc + ' tại Phúc Đức: luôn cần một khoảng lặng riêng tư để tự nạp năng lượng, khó bộc bạch hết lòng với số đông.');
    }
    if (phucSc.selfSet['Địa Không'] || phucSc.selfSet['Địa Kiếp'] || phucSc.selfSet['Thiên Không']) {
      phucStarNotes.push('Có sao Không Kiếp hiện diện tại đất tinh thần: tư duy khác biệt, đôi lúc có cảm giác trống trải bất chợt nhưng cũng rất dễ ngộ ra những góc nhìn sâu sắc về cuộc đời.');
    }
    if (phucSc.selfSet['Đào Hoa'] || phucSc.selfSet['Hồng Loan'] || phucSc.selfSet['Thiên Hỷ']) {
      phucStarNotes.push('Có sao tình cảm Đào Hồng Hỷ tô điểm: tâm hồn lãng mạn, giàu rung cảm thẩm mỹ và khao khát sự ấm áp chân thành.');
    }
    if (phucCell.tuan) {
      phucStarNotes.push('Tuần án ngữ Phúc Đức giúp bao bọc và giữ tụ phúc khí bên trong, khiến cảm xúc chín chắn và kín đáo hơn theo năm tháng.');
    } else if (phucCell.triet) {
      phucStarNotes.push('Triệt đóng tại Phúc Đức nhắc rằng sự bình yên thật sự đến từ việc tự lập tư tưởng, chủ động gỡ bỏ những ràng buộc cũ.');
    }

    // 20% Tật Ách: bản năng hành động thân thể + chiều sâu giải tỏa
    var comfortText = 'Về phần bản năng thân thể (20% từ cung Tật Ách), ' + (TAT_PHI_LOC_MAP[tLoc.targetCung] || TAT_PHI_LOC_MAP['Điền Trạch']);
    var driveText = 'Đồng thời, khi cần dốc sức, ' + subjectName + ' ' + (TAT_PHI_QUYEN_MAP[tQuyen.targetCung] || TAT_PHI_QUYEN_MAP['Quan Lộc']);

    var tatStarNotes = [];
    if (tatSc.effChinh.length) {
      tatStarNotes.push('Khí chất ẩn tại Tật Ách mang sắc thái ' + tatSc.effChinh.join(' – ') + (tatSc.isVCD ? ' (mượn từ Phụ Mẫu)' : '') +
        ', phản ánh cách cơ thể âm thầm tiếp nhận và giải tỏa áp lực mỗi ngày.');
    }
    if (tatSc.selfSet['Linh Tinh'] || tatSc.selfSet['Hỏa Tinh'] || tatSc.selfSet['Hóa Kỵ']) {
      tatStarNotes.push('Khi chịu căng thẳng kéo dài, cơ thể dễ lên tiếng trước qua giấc ngủ chập chờn hoặc sự bồn chồn, nên duy trì thói quen hít thở sâu và nghỉ ngơi đúng nhịp.');
    } else if (tatSc.selfSet['Thiên Phủ'] || tatSc.selfSet['Thiên Lương'] || tatSc.selfSet['Thiên Đồng']) {
      tatStarNotes.push('Nền tảng thể chất và sức phục hồi tâm lý khá lành; chỉ cần giữ sinh hoạt điều độ là tinh thần nhanh chóng cân bằng trở lại.');
    }

    var dreamClause = (pQuyen.targetCung === pLoc.targetCung)
      ? 'đồng thời giấc mơ thầm kín cũng hội tụ mạnh về chính phương diện này'
      : ('giấc mơ thầm kín hướng mạnh về ' + pQuyen.targetCung);
    var summary = cleanText(
      'Xét sâu vào thế giới nội tâm theo tỷ lệ tám phần cung Phúc Đức và hai phần cung Tật Ách, ' +
      'điều nuôi dưỡng trái tim ' + subjectName + ' nhiều nhất nằm ở phương diện ' + pLoc.targetCung + ', ' +
      dreamClause + ', ' +
      'trong khi nỗi trăn trở khó nói thành lời lại hay xoay quanh ' + pKy.targetCung + '. ' +
      'Ở tầng bản năng hành động, cơ thể thấy dễ chịu nhất khi gắn với ' + tLoc.targetCung + '.'
    );

    var advice = cleanText(
      'Để tâm hồn nhẹ nhõm và trọn vẹn hơn, ' + subjectName + ' hãy nuôi dưỡng niềm vui tự nhiên ở mảng ' + pLoc.targetCung + ', ' +
      'biến hoài bão tại ' + pQuyen.targetCung + ' thành từng bước đi vừa sức, ' +
      'và học cách chia sẻ nhẹ nhàng nỗi bận tâm về ' + pKy.targetCung + ' thay vì giữ kín một mình.'
    );

    var highlights = [
      'Điều trái tim yêu mến (Phúc Đức): ' + loveText,
      'Ước mơ & hoài bão thầm kín (Phúc Đức): ' + dreamText,
      'Góc thanh tịnh, bình yên (Phúc Đức): ' + peaceText,
      'Góc khuất & nỗi trăn trở sâu kín (Phúc Đức): ' + worryText,
      'Chiều sâu tinh thần qua các sao tại Phúc Đức: ' + phucStarNotes.join(' '),
      'Xu hướng hành động bản năng (20% Tật Ách): ' + comfortText + ' ' + driveText
    ];

    return {
      key: 'tam_hon',
      title: 'Ẩn Sâu Trong Tâm Hồn Qua Phi Tinh',
      badge: '80% Phúc Đức · 20% Tật Ách',
      summary: summary,
      phucDucSection: {
        title: 'Thế Giới Cảm Xúc & Ước Mơ Sâu Kín — Cung Phúc Đức (80%)',
        love: { label: 'Điều trái tim yêu mến tự nhiên', targetCung: pLoc.targetCung, star: pLoc.star, text: loveText },
        dream: { label: 'Ước mơ & hoài bão thầm kín', targetCung: pQuyen.targetCung, star: pQuyen.star, text: dreamText },
        peace: { label: 'Góc bình yên & sự thanh tịnh', targetCung: pKhoa.targetCung, star: pKhoa.star, text: peaceText },
        worry: { label: 'Góc khuất & nỗi trăn trở sâu kín', targetCung: pKy.targetCung, star: pKy.star, text: worryText },
        starDepth: cleanText(phucStarNotes.join(' '))
      },
      tatAchSection: {
        title: 'Bản Năng Hành Động & Giải Tỏa — Cung Tật Ách (20%)',
        comfort: { label: 'Nơi thân thể thấy thoải mái nhất', targetCung: tLoc.targetCung, star: tLoc.star, text: comfortText },
        drive: { label: 'Nơi cơ thể sẵn sàng dốc sức', targetCung: tQuyen.targetCung, star: tQuyen.star, text: driveText },
        starDepth: cleanText(tatStarNotes.join(' '))
      },
      highlights: highlights,
      advice: advice
    };
  }

  // =========================================================================
  // HÀM CHUYÊN BIỆT 1: buildPersonalityBrief(R, idx) (~150–230 từ, sát mảng cung)
  // Dùng cho khối "Đôi dòng khái quát" chế độ Đọc có giải thích về sao
  // =========================================================================
  var BRIEF_PALACE_META = {
    'Mệnh': {
      domain: 'cốt cách, tư duy và định hướng đường đời',
      focus: 'bản lĩnh cá nhân và lập trường sống',
      vcdNote: 'tính cách linh hoạt, dễ hòa nhập hoàn cảnh nhưng rất cần giữ vững chủ kiến trước tác động từ bên ngoài',
      advGood: 'Phát huy thế sáng sẵn có kết hợp kỷ luật dài hạn sẽ giúp {subj} khẳng định vị thế vững vàng và tạo uy tín bền lâu.',
      advMixed: 'Cần giữ sự điềm tĩnh trước biến động, biết tận dụng điểm mạnh sẵn có và tiết chế sự nóng vội để đi đường dài chắc chắn.',
      advWarn: 'Chìa khóa quan trọng nhất là rèn bản lĩnh ổn định, tránh thay đổi hướng đi theo cảm xúc nhất thời và luôn giữ phương án dự phòng.'
    },
    'Phụ Mẫu': {
      domain: 'duyên phận với cha mẹ, bậc tiền bối và nề nếp gia đình',
      focus: 'sự gắn kết và nâng đỡ giữa các thế hệ',
      vcdNote: 'mối liên kết với gia đình và cấp trên chịu ảnh hưởng mạnh từ hoàn cảnh sống, dễ tự lập sớm hoặc thay đổi nếp sinh hoạt',
      advGood: 'Nền sao thuận giúp {subj} dễ nhận sự chỉ dẫn quý giá từ cha mẹ và người đi trước; duy trì đối thoại chân thành sẽ càng thêm bền chặt.',
      advMixed: 'Trong ứng xử với cha mẹ và cấp trên, sự lắng nghe điềm đạm kết hợp thái độ tôn trọng chừng mực sẽ giúp giảm khác biệt quan điểm.',
      advWarn: 'Cần chủ động giữ hòa khí, tránh tranh luận thẳng mặt khi bất đồng thế hệ và quan tâm chu đáo hơn tới sức khỏe của cha mẹ.'
    },
    'Phúc Đức': {
      domain: 'đời sống tinh thần, chiều sâu nội tâm và phúc ấm dòng họ',
      focus: 'sự an yên tâm lý và nền tảng phúc phần',
      vcdNote: 'tâm lý dễ nhạy cảm với không khí xung quanh và thường tìm thấy sự cân bằng qua những trải nghiệm thực tế bên ngoài',
      advGood: 'Nền phúc khí sáng giúp tâm thế vững vàng và hay gặp may mắn tháo gỡ lúc khó; giữ thói quen sống thiện lành sẽ càng bồi đắp hậu vận.',
      advMixed: 'Đời sống tinh thần có lúc sâu lắng xen lẫn bận tâm; biết buông bớt suy nghĩ cầu toàn sẽ giúp tâm trí nhẹ nhõm và sáng suốt hơn.',
      advWarn: 'Cần ưu tiên chăm sóc sức khỏe tinh thần, tránh tự dồn nén âu lo kéo dài và giữ kết nối ấm áp với gia tộc, người thân.'
    },
    'Điền Trạch': {
      domain: 'nhà cửa, bất động sản và nếp giữ gìn gia đạo',
      focus: 'khả năng tích sản cố định và sự ổn định nơi ở',
      vcdNote: 'chỗ ở và tài sản đất đai dễ có sự dịch chuyển hoặc gắn với yếu tố gia đình bên ngoài trước khi định hình ổn định',
      advGood: 'Nền điền sản vững tạo điều kiện an cư và tích lũy tài sản lâu dài; ưu tiên chọn bất động sản có giá trị sử dụng bền vững.',
      advMixed: 'Chuyện nhà đất vừa có cơ hội mở rộng vừa dễ phát sinh thay đổi nơi ở hoặc sửa sang; cần kiểm tra kỹ pháp lý trước mỗi giao dịch.',
      advWarn: 'Tránh lướt sóng bất động sản thiếu dự phòng hoặc đứng tên vay mượn rủi ro; tích lũy từng bước chắc chắn sẽ giữ yên gia đạo.'
    },
    'Quan Lộc': {
      domain: 'con đường sự nghiệp, chuyên môn và phong cách làm việc',
      focus: 'vị thế công danh và hiệu suất nghề nghiệp',
      vcdNote: 'hướng phát triển nghề nghiệp mang tính đa nhiệm, thích nghi nhanh theo thời cuộc và dễ đảm nhận nhiều vai trò phối hợp',
      advGood: 'Tổ hợp công danh sáng thuận lợi phát triển chuyên môn sâu lẫn vai trò điều hành; kiên trì theo đuổi mục tiêu lớn sẽ gặt quả rõ rệt.',
      advMixed: 'Sự nghiệp có cơ hội bứt phá đi kèm áp lực cạnh tranh cao; giữ kỷ luật tiến độ và minh bạch trách nhiệm sẽ giúp tiến chắc từng bước.',
      advWarn: 'Hạn chế ôm đồm quá nhiều đầu việc hoặc nhảy việc vội vàng; tập trung hoàn thiện năng lực lõi và quy trình chặt chẽ là ưu tiên hàng đầu.'
    },
    'Nô Bộc': {
      domain: 'bạn bè, đồng nghiệp, nhân sự dưới quyền và đối tác',
      focus: 'chất lượng mạng lưới cộng tác và giao tế',
      vcdNote: 'vòng quan hệ xã hội biến đổi theo từng giai đoạn công việc, đòi hỏi sự chọn lọc tinh tế khi đặt niềm tin hợp tác',
      advGood: 'Mạng lưới bạn bè và cộng sự mang lại nhiều lực đẩy tích cực; biết trân trọng chữ tín sẽ mở rộng thêm những người đồng hành đắc lực.',
      advMixed: 'Quan hệ hợp tác vừa có người nâng đỡ vừa tiềm ẩn khác biệt lợi ích; phân định rạch ròi quyền lợi và trách nhiệm ngay từ đầu sẽ rất bền.',
      advWarn: 'Cần thận trọng khi hùn hạp vốn liếng, bảo lãnh tài chính hay chia sẻ chuyện riêng tư; chọn ít mà tinh sẽ tránh được phiền phức về người.'
    },
    'Thiên Di': {
      domain: 'môi trường xã hội bên ngoài, cơ hội đi xa và ấn tượng đối ngoại',
      focus: 'khả năng thích nghi và phát triển khi ra ngoài',
      vcdNote: 'khi bước ra ngoài xã hội dễ chịu ảnh hưởng trực tiếp từ hoàn cảnh và bạn đồng hành, cần chủ động chọn môi trường lành mạnh',
      advGood: 'Khí thế đối ngoại sáng giúp {subj} dễ gặp quý nhân, thuận lợi công tác xa, mở rộng thị trường và tạo thiện cảm tốt với cộng đồng.',
      advMixed: 'Môi trường bên ngoài mở ra nhiều cơ hội nhưng cũng đi kèm va chạm thực tế; giữ thái độ mềm mỏng và chuẩn bị kỹ trước khi đi xa sẽ rất lợi.',
      advWarn: 'Khi di chuyển hoặc mở rộng làm ăn bên ngoài, cần đặt an toàn lên hàng đầu, tránh cả tin lời hứa chưa kiểm chứng và giữ nhịp ổn định.'
    },
    'Tật Ách': {
      domain: 'thể trạng sức khỏe, sức bền thần kinh và khả năng giải ách',
      focus: 'nhịp sinh hoạt điều độ và phòng ngừa bệnh tật',
      vcdNote: 'sức khỏe chịu ảnh hưởng khá rõ từ nếp sinh hoạt và mức độ căng thẳng tâm lý hằng ngày',
      advGood: 'Nền sức khỏe có sao trợ lực giúp khả năng hồi phục tốt và dễ gặp thầy hợp thuốc; duy trì vận động đều sẽ giữ thể lực dẻo dai.',
      advMixed: 'Thể trạng nhìn chung ổn định nhưng dễ nhạy cảm khi làm việc quá sức; giữ lịch ngủ nghỉ khoa học và tầm soát định kỳ sẽ rất an tâm.',
      advWarn: 'Cần đặc biệt chú trọng nhịp nghỉ ngơi, an toàn đi lại và khám sức khỏe định kỳ để phát hiện sớm những dấu hiệu suy giảm thể lực.'
    },
    'Tài Bạch': {
      domain: 'năng lực kiếm tiền, quản trị dòng tiền và khẩu vị tích lũy',
      focus: 'độ vững của nguồn thu và kỷ luật tài chính',
      vcdNote: 'cách kiếm tiền linh hoạt theo thời cơ và nghề nghiệp, dòng thu tăng mạnh khi biết liên kết với chuyên môn cốt lõi',
      advGood: 'Cục diện tài chính sáng giúp khả năng tạo thu nhập và giữ vốn song hành; kết hợp đầu tư an toàn sẽ tích tụ tài sản bền vững.',
      advMixed: 'Dòng tiền có biên độ luân chuyển khá mạnh, kiếm được nhưng cũng dễ phát sinh khoản chi lớn; tách riêng quỹ dự phòng là nguyên tắc vàng.',
      advWarn: 'Tuyệt đối tránh đầu cơ theo đám đông hay cho vay thiếu đảm bảo; ưu tiên giữ tiền mặt an toàn và kiếm tiền từ giá trị thực chất.'
    },
    'Tử Tức': {
      domain: 'duyên con cái, cách nuôi dạy thế hệ sau và thành quả tâm huyết',
      focus: 'sự thấu hiểu và gắn bó giữa cha mẹ với con cái',
      vcdNote: 'chuyện con cái và việc dẫn dắt lớp trẻ chịu ảnh hưởng nhiều từ bầu không khí gia đình và cách giáo dục thực tế',
      advGood: 'Nền sao thuận mang lại sự ấm áp trong tình cảm gia đình và niềm tự hào từ con cái; khích lệ tính tự lập sớm sẽ rất tốt cho trẻ.',
      advMixed: 'Tình thương dành cho con cái sâu sắc nhưng đôi lúc dễ kỳ vọng cao; lắng nghe nhịp phát triển riêng của con sẽ giữ không khí nhẹ nhàng.',
      advWarn: 'Tránh áp đặt kỳ vọng quá cứng nhắc lên thế hệ sau, đồng thời quan tâm cân bằng thời gian làm việc với việc đồng hành cùng con.'
    },
    'Phu Thê': {
      domain: 'tình duyên, hôn nhân và sự đồng hành vợ chồng',
      focus: 'hòa khí lứa đôi và độ bền vững trong gắn kết',
      vcdNote: 'nhịp sống tình cảm chịu tác động mạnh từ cách giao tiếp hai chiều và môi trường sống chung của hai người',
      advGood: 'Nền tình duyên hài hòa giúp dễ gặp người bạn đời chín chắn, biết sẻ chia; giữ sự trân trọng hằng ngày sẽ giúp hôn nhân càng thêm ấm êm.',
      advMixed: 'Trong đời sống vợ chồng vừa có sự gắn bó vừa dễ nảy sinh khác biệt tính cách; đối thoại thẳng thắn nhưng dịu dàng là chìa khóa giữ lửa.',
      advWarn: 'Cần tránh phản ứng nóng vội hay giữ im lặng kéo dài khi có hiểu lầm; tôn trọng ranh giới và học cách nhường nhịn đúng lúc sẽ hóa giải tốt.'
    },
    'Huynh Đệ': {
      domain: 'tình cảm anh chị em và những người thân thiết ngang hàng',
      focus: 'sự chia sẻ, đồng hành và hỗ trợ lẫn nhau',
      vcdNote: 'mối quan hệ anh chị em phụ thuộc nhiều vào sự chủ động hỏi han và cách phân định rành mạch chuyện tình cảm với tiền bạc',
      advGood: 'Nền sao sáng giúp anh chị em dễ giữ được tình nghĩa ấm áp và sẵn sàng hỗ trợ nhau lúc cần; duy trì liên lạc đều sẽ càng thêm gắn bó.',
      advMixed: 'Tình cảm anh em nhìn chung chân thành nhưng đôi lúc khác quan điểm sống; tôn trọng sự tự lập của mỗi người sẽ giữ hòa khí bền lâu.',
      advWarn: 'Nên tách bạch rạch ròi tài chính chung riêng với anh chị em hoặc bạn thân ngang hàng để tình cảm gia đình luôn êm đẹp, nhẹ lòng.'
    }
  };

  var BRIEF_STAR_DOMAIN = {
    'Tử Vi': {
      core: 'có cốt cách đĩnh đạc, lòng tự trọng cao và bản lĩnh đứng mũi chịu sào',
      tai: 'kiếm tiền từ vị thế dẫn dắt, quản trị nguồn lực lớn và giữ uy tín lâu dài',
      quan: 'hợp vai trò quản trị tổng thể, điều hành và nắm vị trí chủ chốt',
      people: 'giữ phong thái chững chạc, trọng thể diện và thường chủ động dẫn dắt quan hệ',
      home: 'hướng tới cơ ngơi khang trang, gia phong nề nếp và giá trị bền vững'
    },
    'Thiên Phủ': {
      core: 'mang nét điềm đạm, chắc chắn, biết tích lũy và giữ chữ tín bền bỉ',
      tai: 'mạnh về tích lũy, bảo toàn dòng vốn và đầu tư theo hướng an toàn',
      quan: 'giỏi quản lý nguồn lực, giữ ổn định hệ thống và phát triển đường dài',
      people: 'tạo cảm giác tin cậy, bao dung và chín chắn khi đồng hành',
      home: 'chủ về khả năng giữ gìn điền sản vững vàng và chăm chút tổ ấm ổn định'
    },
    'Vũ Khúc': {
      core: 'thể hiện tính cương nghị, quả quyết, coi trọng kết quả và ý chí tự lập',
      tai: 'nhạy với con số, tạo dòng tiền trực tiếp và quản lý thu chi dứt khoát',
      quan: 'hợp tài chính, kỹ thuật, điều hành và công việc đo bằng hiệu suất rõ ràng',
      people: 'thẳng thắn, trọng lời hứa nhưng đôi lúc hơi khô khan trong biểu đạt cảm xúc',
      home: 'thiên về tự lực gây dựng tài sản, chú trọng giá trị sử dụng thiết thực'
    },
    'Liêm Trinh': {
      core: 'nêu bật nguyên tắc rõ ràng, trọng danh dự, bền bỉ và nội tâm sâu sắc',
      tai: 'kiếm tiền dựa trên kỷ luật, uy tín chuẩn mực và minh bạch tài chính',
      quan: 'phù hợp lĩnh vực kỷ luật cao, pháp chế, thanh tra hoặc quản trị quy trình',
      people: 'chung thủy, rạch ròi đúng sai nhưng dễ để tâm kỹ trước sự thiếu minh bạch',
      home: 'coi trọng quy củ gia đạo, rõ ràng giấy tờ và trật tự trong sinh hoạt'
    },
    'Thiên Tướng': {
      core: 'giàu lòng nhân hậu, trọng tình nghĩa, chỉn chu và biết điều phối hài hòa',
      tai: 'thu nhập ổn định từ vai trò trung gian, hợp tác và giữ uy tín cam kết',
      quan: 'mạnh về tham mưu, đại diện, đối ngoại và giữ nhịp cân bằng tập thể',
      people: 'ân cần, biết nghĩ cho người đối diện và hay làm cầu nối hòa giải',
      home: 'ưa không gian sống ngăn nắp, lịch sự và gia đạo giữ trọn chữ tình'
    },
    'Phá Quân': {
      core: 'mang khí chất tiên phong, dám nghĩ dám làm và sẵn sàng mở lối mới',
      tai: 'dòng tiền lên xuống mạnh theo nhịp cải tổ, cần tách riêng quỹ dự phòng',
      quan: 'hợp đổi mới mô hình, khai phá thị trường hoặc môi trường biến chuyển nhanh',
      people: 'thẳng tính, nhiệt tình nhưng dễ bốc đồng hoặc thay đổi nhịp gắn kết nhanh',
      home: 'hay có xu hướng mua bán, sửa sang hoặc thay đổi nơi ở qua nhiều chặng'
    },
    'Thất Sát': {
      core: 'đề cao tính độc lập, dũng cảm, quyết đoán trước thử thách lớn',
      tai: 'tạo thu nhập nhờ bản lĩnh xông pha, dám chịu áp lực và nắm thời cơ nhanh',
      quan: 'mạnh ở môi trường thực chiến, cạnh tranh cao và xoay chuyển cục diện khó',
      people: 'rõ ràng, dứt khoát, không ưa vòng vo nhưng cần tiết chế sự nóng nảy',
      home: 'tự lực gây dựng cơ ngơi từ nỗ lực cá nhân và ít dựa dẫm người khác'
    },
    'Tham Lang': {
      core: 'lanh lợi, đa tài, nhiều hoài bão và nhạy bén nắm bắt cơ hội mới',
      tai: 'nhạy với kinh doanh đa nguồn, giao thương và biết xoay chuyển cơ hội sinh lời',
      quan: 'hợp thương mại, truyền thông, sáng tạo và mở rộng mạng lưới công việc',
      people: 'khéo léo, giàu sức hút xã giao nhưng cần giữ ranh giới tình cảm rõ ràng',
      home: 'thích không gian sống có gu thẩm mỹ, tiện nghi và rộng mở giao lưu'
    },
    'Thiên Cơ': {
      core: 'thông minh, linh hoạt, giàu ý tưởng và tính toán chiến lược sắc bén',
      tai: 'sinh tài nhờ mưu trí, tư vấn chuyên môn và xoay chuyển vốn linh hoạt',
      quan: 'mạnh về lập kế hoạch, phân tích, kỹ thuật và ứng biến theo thời thế',
      people: 'tinh ý, khéo thu xếp nhưng hay suy nghĩ nhiều khiến lòng dễ băn khoăn',
      home: 'hay tính toán cải tạo, sắp xếp lại không gian sống hoặc đổi chỗ ở hợp lý'
    },
    'Thiên Đồng': {
      core: 'hiền hòa, cởi mở, giàu cảm xúc và trân trọng sự êm ấm xung quanh',
      tai: 'kiếm tiền theo hướng ôn hòa, hợp dịch vụ, phúc lợi và tích lũy dần',
      quan: 'hợp giáo dục, dịch vụ, sáng tạo nhẹ nhàng và môi trường thân thiện',
      people: 'dễ tạo thiện cảm, chuộng hòa khí nhưng cần giữ lập trường khi quyết việc',
      home: 'chú trọng sự thoải mái, ấm áp và niềm vui sum họp trong ngôi nhà'
    },
    'Thiên Lương': {
      core: 'chín chắn, nhân hậu, sống có đạo lý và hay che chở người xung quanh',
      tai: 'tài chính thiên về ổn định bền lâu, lợi từ uy tín chuyên môn hoặc phúc ấm',
      quan: 'vững ở ngành giáo dục, y dược, cố vấn, giám sát và chuyên môn truyền thống',
      people: 'điềm đạm, đáng tin cậy và thường làm chỗ dựa tinh thần cho người thân',
      home: 'ưu tiên sự bình yên, nề nếp lâu đời và tránh phô trương bề ngoài'
    },
    'Thái Âm': {
      core: 'tinh tế, dịu dàng, quan sát sâu sắc và biết tích lũy âm thầm bền bỉ',
      tai: 'có duyên tích sản, quản lý tài chính kín kẽ và hưởng lợi từ bất động sản',
      quan: 'hợp kế toán, tài chính, nghệ thuật, nghiên cứu và việc đòi hỏi sự tỉ mỉ',
      people: 'nhẹ nhàng, chu đáo và sâu sắc nhưng hay giữ suy tư kín trong lòng',
      home: 'rất có duyên chăm chút tổ ấm, giữ đất giữ nhà và tích lũy điền trạch'
    },
    'Thái Dương': {
      core: 'quang minh, hào sảng, giàu tinh thần cống hiến và sẵn sàng gánh việc chung',
      tai: 'tạo nguồn thu qua uy tín cá nhân, vị thế công khai và giao thương rộng',
      quan: 'lợi về danh tiếng, quản lý công khai, truyền thông và hoạt động cộng đồng',
      people: 'nhiệt thành, thẳng thắn và hay giúp đỡ người khác bằng tinh thần rộng lượng',
      home: 'ưa nhà cửa sáng sủa, thoáng đãng và không khí gia đình cởi mở, đàng hoàng'
    },
    'Cự Môn': {
      core: 'sắc sảo, tinh tường, giỏi phân tích phản biện và diễn đạt thuyết phục',
      tai: 'kiếm tiền từ tư vấn, đàm phán, giảng dạy, luật pháp hoặc chuyên môn ngôn từ',
      quan: 'hợp giảng dạy, pháp lý, nghiên cứu, truyền thông và công việc phân tích sâu',
      people: 'thẳng thắn, hay truy vấn đến tận gốc nên cần mềm mỏng để tránh hiểu lầm',
      home: 'quan tâm chặt chẽ tới ranh giới, giấy tờ và sự rõ ràng trong gia đình'
    }
  };

  function lcFirstBrief(str) {
    var s = String(str || '').trim();
    if (!s) return '';
    return s.charAt(0).toLowerCase() + s.slice(1);
  }

  function formatSubjectBrief(name) {
    var s = String(name || 'Bạn').trim();
    if (!s || s === 'Bạn') return 'Bạn';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function formatChinhBrightBrief(chinhList, cellIdx) {
    if (!chinhList || !chinhList.length) return '';
    if (chinhList.length === 1) {
      var st = chinhList[0];
      var lv = BRIGHT[st] ? BRIGHT[st][m12(cellIdx)] : 1;
      return st + ' (' + BRIGHT_NAME[lv] + ')';
    }
    var lv0 = BRIGHT[chinhList[0]] ? BRIGHT[chinhList[0]][m12(cellIdx)] : 1;
    var lv1 = BRIGHT[chinhList[1]] ? BRIGHT[chinhList[1]][m12(cellIdx)] : 1;
    if (lv0 === lv1) {
      return chinhList[0] + ' – ' + chinhList[1] + ' (cùng ' + BRIGHT_NAME[lv0] + ')';
    }
    return chinhList[0] + ' (' + BRIGHT_NAME[lv0] + ') đồng cung ' + chinhList[1] + ' (' + BRIGHT_NAME[lv1] + ')';
  }

  function getStarDomainClause(star, cungKey, isSecondaryTat) {
    if (cungKey === 'Tật Ách') {
      var org = STAR_ORGAN_MAP[star] ? STAR_ORGAN_MAP[star].replace(/\.$/, '') : 'sức bền thể chất và nhịp sinh hoạt';
      return isSecondaryTat
        ? ('để ý thêm ' + lcFirstBrief(org))
        : ('cần lưu tâm chăm sóc ' + lcFirstBrief(org));
    }
    var d = BRIEF_STAR_DOMAIN[star];
    if (!d) return 'tạo nét ổn định và chừng mực riêng';
    if (cungKey === 'Mệnh' || cungKey === 'Phúc Đức') return d.core;
    if (cungKey === 'Tài Bạch') return d.tai;
    if (cungKey === 'Quan Lộc') return d.quan;
    if (cungKey === 'Điền Trạch') return d.home;
    return d.people;
  }

  function formatShortComboTitle(name) {
    return String(name || '').replace(/\s*\([^)]{18,}\)\s*$/g, '').trim();
  }

  function shortenComboDesc(desc) {
    var d = lcFirstBrief(desc);
    var parts = d.split(';');
    if (parts.length > 1 && countWords(d) > 16) {
      return parts[0].trim() + '.';
    }
    return d;
  }

  function buildPersonalityBrief(R, idx) {
    var chart = adaptR(R);
    if (!chart) return '';
    var subjectName = formatSubjectBrief(getSubjectName(chart.raw));
    var mIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : chart.menhIdx;
    var sc = makeScope(chart, mIdx);
    var c = sc.cell;
    var isMenh = (mIdx === chart.menhIdx);
    var pMeta = BRIEF_PALACE_META[c.cungKey] || BRIEF_PALACE_META['Mệnh'];

    var mainStar = sc.effChinh[0] || '';
    var secondStar = sc.effChinh[1] || '';
    var brightLvl = minBright(sc.effChinh, sc.effBrightIdx);

    // 1. MỞ ĐẦU: Chính tinh bản cung / Vô Chính Diệu mượn đối cung + độ sáng + sắc thái đúng mảng cung
    var sOpen = '';
    if (sc.isVCD) {
      var oppChinhFmt = sc.oppCell.chinh && sc.oppCell.chinh.length
        ? formatChinhBrightBrief(sc.oppCell.chinh, sc.oppCell.idx)
        : 'các sao tại đối cung';
      var borrowedGloss = mainStar ? getStarDomainClause(mainStar, c.cungKey, false) : 'ứng biến linh hoạt theo hoàn cảnh';
      sOpen = 'Tại ' + c.cungKey + ' (' + c.chi + ') chủ về ' + pMeta.domain + ', thế Vô Chính Diệu mượn sáng từ ' +
        oppChinhFmt + ' ở ' + sc.oppCell.cungKey + ' khiến ' + pMeta.vcdNote + ', đồng thời ' + borrowedGloss + '.';
    } else {
      var chinhFmt = formatChinhBrightBrief(c.chinh, c.idx);
      var leadGloss = getStarDomainClause(mainStar, c.cungKey, false);
      var brightNote = brightLvl >= 3
        ? 'thế sáng rực giúp ưu điểm phát huy rõ nét'
        : (brightLvl === 2
          ? 'thế đắc địa tạo nền tảng khá vững'
          : (brightLvl === 1
            ? 'thế bình hòa giữ nhịp ổn định khi có kỷ luật'
            : 'thế hãm địa cần thêm rèn giũa kiên trì'));
      if (secondStar && BRIEF_STAR_DOMAIN[secondStar]) {
        var secGloss = getStarDomainClause(secondStar, c.cungKey, true);
        var joiner = (c.cungKey === 'Tật Ách') ? ', đồng thời ' : ', phối hợp thêm nét ';
        sOpen = 'Ở ' + c.cungKey + ' (' + c.chi + ') về ' + pMeta.domain + ', ' + chinhFmt +
          ' cho thấy ' + subjectName + ' ' + leadGloss + joiner + secGloss + ' (' + brightNote + ').';
      } else {
        sOpen = 'Ở ' + c.cungKey + ' (' + c.chi + ') về ' + pMeta.domain + ', chính tinh ' + chinhFmt +
          ' cho thấy ' + subjectName + ' ' + leadGloss + '; ' + brightNote + '.';
      }
    }

    // 2. BỘ SAO TỐT / XẤU TRỌNG YẾU TỪ buildMajorCombos(R, mIdx) & TAM PHƯƠNG TỨ CHÍNH
    var allCombos = buildMajorCombos(R, mIdx) || [];
    var skipComboRe = /^(?:Bộ Chính Tinh Thủ Cung:|Thế Vô Chính Diệu Mượn|Tuần Trung Không Vong Thủ Cung|Triệt Lộ Không Vong Thủ Cung|Thế Xung Chiếu:|Liên Kết Nhị Hợp:|Không Vong Đối Cung|Hóa (?:Lộc|Quyền|Khoa|Kỵ) Niên Can Chiếu Trục)/i;
    var meaningfulCombos = [];
    for (var ci = 0; ci < allCombos.length; ci++) {
      if (!skipComboRe.test(String(allCombos[ci].name || ''))) {
        meaningfulCombos.push(allCombos[ci]);
      }
    }

    var goodCombo = null;
    var secondGoodCombo = null;
    var badCombo = null;
    var mixedCombo = null;
    for (var mi = 0; mi < meaningfulCombos.length; mi++) {
      var cb = meaningfulCombos[mi];
      if (cb.polarity === 'good') {
        if (!goodCombo) goodCombo = cb;
        else if (!secondGoodCombo) secondGoodCombo = cb;
      } else if (cb.polarity === 'bad' && !badCombo) {
        badCombo = cb;
      } else if (cb.polarity === 'mixed' && !mixedCombo) {
        mixedCombo = cb;
      }
    }
    var warnCombo = badCombo || mixedCombo;

    var comboParts = [];
    if (goodCombo) {
      comboParts.push('Về cát khí, ' + formatShortComboTitle(goodCombo.name) + ' (' + goodCombo.relation.toLowerCase() + ') trợ lực cho ' +
        pMeta.focus + ': ' + lcFirstBrief(goodCombo.desc));
    } else {
      var catFound = [];
      ['Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Thiên Giải', 'Địa Giải', 'Giải Thần', 'Lộc Tồn', 'Hóa Lộc', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt'].forEach(function (st) {
        if (sc.tptcSet[st] && catFound.length < 3) catFound.push(st);
      });
      if (catFound.length) {
        comboParts.push('Trong tam phương có ' + catFound.join(', ') +
          ' đóng vai trò nâng đỡ và tháo gỡ bớt trở ngại cho ' + pMeta.focus + '.');
      } else {
        comboParts.push('Tam phương của ' + c.cungKey + ' thiên về tự lực, phát triển dựa vào nề nếp thực tế của bản thân.');
      }
    }

    if (warnCombo) {
      var warnVerb = warnCombo.polarity === 'bad' ? 'Ở chiều thử thách' : 'Điểm cần lưu ý thêm';
      comboParts.push(warnVerb + ', ' + formatShortComboTitle(warnCombo.name) + ' (' + warnCombo.relation.toLowerCase() + ') nhắc rõ: ' +
        lcFirstBrief(warnCombo.desc));
    } else if (secondGoodCombo) {
      comboParts.push('Ngoài ra, ' + formatShortComboTitle(secondGoodCombo.name) + ' (' + secondGoodCombo.relation.toLowerCase() + ') tiếp tục củng cố thuận lợi: ' +
        lcFirstBrief(secondGoodCombo.desc));
    } else {
      var satFound = [];
      ['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Hóa Kỵ', 'Thiên Hình'].forEach(function (st) {
        if (sc.tptcSet[st] && satFound.length < 3) satFound.push(st);
      });
      if (satFound.length) {
        comboParts.push('Tuy vậy, ' + satFound.join(', ') + ' trong trục chiếu nhắc ' + subjectName +
          ' giữ kỷ luật chặt chẽ khi xử lý chuyện ' + c.cungKey + '.');
      } else {
        comboParts.push('Nhờ ít sát tinh nặng xung phá trực diện, cung này giữ được độ êm ổn và ít biến cố bất ngờ.');
      }
    }

    // 3. TUẦN / TRIỆT + SINH NIÊN TỨ HÓA / TỰ HÓA / HƯỚNG TÂM / PHI HÓA
    var flowParts = [];
    if (c.tuan && c.triet) {
      flowParts.push('Tuần và Triệt cùng đóng tại ' + c.cungKey +
        ' khiến chặng đầu nhiều giằng co nhưng về sau tiết chế bớt sát khí và ổn định dần.');
    } else if (c.tuan) {
      if (sc.isVCD || brightLvl === 0) {
        flowParts.push('Tuần án ngữ giúp bao giữ khí thế, giảm độ chông chênh của thế sao và ổn định dần từ trung vận.');
      } else if (hasAny(sc.selfSet, LUC_SAT) || sc.selfSet['Hóa Kỵ']) {
        flowParts.push('Tuần thủ cung kìm chế bớt độ gắt của sát tinh tại chỗ, giúp mọi việc tiến chậm mà chắc hơn.');
      } else {
        flowParts.push('Tuần đóng tại đây làm nhịp khởi đầu thận trọng hơn, nhưng càng về sau càng giữ được độ bền.');
      }
    } else if (c.triet) {
      if (sc.selfSet['Thiên Tướng'] || sc.selfSet['Thiên Phủ']) {
        flowParts.push('Triệt đóng tại cung dễ tạo bước ngoặt gián đoạn ở chặng đầu, đòi hỏi chủ động dự phòng sớm.');
      } else if (sc.isVCD || brightLvl === 0 || hasAny(sc.selfSet, LUC_SAT)) {
        flowParts.push('Triệt tạo bước ngoặt rõ rệt trong ba mươi năm đầu, đồng thời cắt giảm bớt áp lực sát tinh hoặc thế sao tối về trung vận.');
      } else {
        flowParts.push('Triệt án ngữ tạo thử thách ban đầu ở tiền vận, rồi nhẹ dần khi bước sang trung và hậu vận.');
      }
    }

    var nienSelf = [];
    var nienOpp = [];
    ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].forEach(function (hs) {
      if (sc.selfSet[hs]) nienSelf.push(hs);
      else if (sc.oppSet[hs]) nienOpp.push(hs);
    });

    var tuHoaNotes = [];
    if (c.tuHoa && c.tuHoa.length) {
      for (var ti = 0; ti < c.tuHoa.length; ti++) {
        var th = c.tuHoa[ti];
        if (th.type === 'Kỵ' || th.code === 'D') {
          tuHoaNotes.push('Tự Hóa Kỵ (' + th.star + ') dễ gây áp lực tự thân hoặc phân tán kết quả');
        } else if (th.type === 'Lộc' || th.code === 'A') {
          tuHoaNotes.push('Tự Hóa Lộc (' + th.star + ') tự mở thuận duyên nhưng cần kế hoạch giữ bền');
        } else if (th.type === 'Quyền' || th.code === 'B') {
          tuHoaNotes.push('Tự Hóa Quyền (' + th.star + ') thể hiện ý chí tự chủ, quyết tâm làm chủ hành vi');
        } else {
          tuHoaNotes.push('Tự Hóa Khoa (' + th.star + ') giúp tự điều tiết ôn hòa, có chừng mực');
        }
      }
    }

    var htNotes = [];
    if (c.huongTam && c.huongTam.length) {
      var htList = c.huongTam.map(function (x) { return 'Hóa ' + x.type + ' (' + x.star + ')'; }).join(', ');
      var hasHtKy = c.huongTam.some(function (x) { return x.type === 'Kỵ' || x.code === 'D'; });
      htNotes.push('Hướng tâm ' + htList + ' từ ' + sc.oppCell.cungKey +
        (hasHtKy ? ' dồn áp lực kích hoạt khi nhập vận' : ' tiếp thêm sinh khí vào ' + c.cungKey));
    }

    var hasBacPhaiSignals = nienSelf.length || nienOpp.length || tuHoaNotes.length || htNotes.length;
    if (hasBacPhaiSignals) {
      var bpChunks = [];
      if (nienSelf.length) bpChunks.push('Sinh Niên ' + nienSelf.join(', ') + ' thủ cung tạo dấu ấn bẩm sinh rõ nét');
      else if (nienOpp.length) bpChunks.push('Sinh Niên ' + nienOpp.join(', ') + ' từ ' + sc.oppCell.cungKey + ' chiếu trực diện');
      if (tuHoaNotes.length) bpChunks.push(tuHoaNotes[0]);
      if (htNotes.length) bpChunks.push(htNotes[0]);
      flowParts.push('Về Tứ Hóa, ' + bpChunks.join('; ') + '.');
    }

    var phiList = getPhiList(chart, mIdx);
    var pLoc = phiList[0];
    var pKy = phiList[3];
    var sPhi = '';
    if (pLoc && pKy) {
      sPhi = 'Mạch Phi Hóa từ ' + c.cungKey + ' đưa Hóa Lộc (' + pLoc.star + ') về ' +
        (pLoc.isSelf ? 'chính bản cung' : pLoc.targetCung) + ' và dồn Hóa Kỵ (' + pKy.star + ') tới ' +
        (pKy.isSelf ? 'nội tại bản cung' : pKy.targetCung) + '.';
      if (!hasBacPhaiSignals) {
        flowParts.push(sPhi);
      }
    }

    // 4. DẤU ẤN THÂN / LAI NHÂN CUNG + KẾT LUẬN THỰC TẾ THEO CUNG
    var markParts = [];
    var isThan = (mIdx === chart.thanIdx);
    if (isThan) {
      if (isMenh) {
        markParts.push('Mệnh – Thân đồng cung giúp tư duy và hành động của ' + subjectName + ' nhất quán từ trẻ tới hậu vận.');
      } else {
        markParts.push('Cung Thân an tại ' + c.cungKey + ' nên từ ngoài ba mươi tuổi, trọng tâm đời sống càng quy tụ mạnh về mảng này.');
      }
    }
    if (c.isLaiNhan) {
      markParts.push('Đây cũng là Lai Nhân Cung (gốc nhân duyên toàn lá số), đặt trọng tâm ' + pMeta.focus + ' vào bài học lớn cả đời.');
    }

    var adviceRaw = (!warnCombo && goodCombo)
      ? pMeta.advGood
      : ((badCombo && !goodCombo) ? pMeta.advWarn : pMeta.advMixed);
    var sAdvice = adviceRaw.replace(/\{subj\}/g, subjectName);

    // Ghép câu chính và kiểm tra ngưỡng [155..225] từ (nằm gọn trong 150–230 từ)
    var coreSentences = [sOpen].concat(comboParts, flowParts, markParts, [sAdvice]);
    var text = cleanText(coreSentences.join(' '));
    var wc = countWords(text);

    if (wc < 155 && sPhi && hasBacPhaiSignals) {
      coreSentences = [sOpen].concat(comboParts, flowParts, [sPhi], markParts, [sAdvice]);
      text = cleanText(coreSentences.join(' '));
      wc = countWords(text);
    }

    if (wc < 155) {
      var thanCell = chart.cells[chart.thanIdx];
      var thanName = thanCell ? thanCell.cungKey : 'Mệnh';
      var oppLead = (sc.oppCell.chinh && sc.oppCell.chinh.length) ? sc.oppCell.chinh.join(' – ') : 'các sao đối cung';
      var sBridge = isThan
        ? ('Trục đối ứng ' + c.cungKey + ' – ' + sc.oppCell.cungKey + ' (' + oppLead + ') tác động trực tiếp lên ' + pMeta.focus + ' qua từng đại vận.')
        : ('Trục ' + c.cungKey + ' – ' + sc.oppCell.cungKey + ' (' + oppLead + ') cùng nhịp vận từ Thân cư ' + thanName + ' định hình chất lượng mảng này theo năm tháng.');
      coreSentences.splice(coreSentences.length - 1, 0, sBridge);
      text = cleanText(coreSentences.join(' '));
      wc = countWords(text);
    }

    if (wc < 155) {
      var thStars = [];
      (sc.th1Cell.chinh || []).concat(sc.th2Cell.chinh || []).forEach(function (st) {
        if (thStars.indexOf(st) === -1 && thStars.length < 3) thStars.push(st);
      });
      var sTamHop = thStars.length
        ? ('Hai cung tam hợp ' + sc.th1Cell.cungKey + ' và ' + sc.th2Cell.cungKey + ' (' + thStars.join(', ') + ') phối hợp bổ trợ dài lâu cho ' + c.cungKey + '.')
        : ('Hai cung tam hợp ' + sc.th1Cell.cungKey + ' và ' + sc.th2Cell.cungKey + ' tạo bối cảnh nâng đỡ trực tiếp cho ' + c.cungKey + '.');
      coreSentences.splice(coreSentences.length - 1, 0, sTamHop);
      text = cleanText(coreSentences.join(' '));
      wc = countWords(text);
    }

    // Nếu vượt 225 từ: ưu tiên rút ngắn mệnh đề phụ trong comboParts trước để BẢO TOÀN Tuần/Triệt, Tứ Hóa, Thân, Lai Nhân
    if (wc > 225) {
      var tightCombos = [];
      if (goodCombo) {
        tightCombos.push('Về cát khí, ' + formatShortComboTitle(goodCombo.name) + ' (' + goodCombo.relation.toLowerCase() + '): ' + shortenComboDesc(goodCombo.desc));
      } else if (comboParts[0]) {
        tightCombos.push(comboParts[0]);
      }
      if (warnCombo) {
        tightCombos.push((warnCombo.polarity === 'bad' ? 'Ở chiều thử thách, ' : 'Điểm cần lưu ý, ') +
          formatShortComboTitle(warnCombo.name) + ' (' + warnCombo.relation.toLowerCase() + ') — ' + shortenComboDesc(warnCombo.desc));
      } else if (secondGoodCombo) {
        tightCombos.push('Ngoài ra, ' + formatShortComboTitle(secondGoodCombo.name) + ' (' + secondGoodCombo.relation.toLowerCase() + '): ' + shortenComboDesc(secondGoodCombo.desc));
      } else if (comboParts[1]) {
        tightCombos.push(comboParts[1]);
      }
      text = cleanText([sOpen].concat(tightCombos, flowParts, markParts, [sAdvice]).join(' '));
      wc = countWords(text);
    }

    if (wc > 228) {
      // Chỉ rút bớt câu phụ thứ 2 nếu thực sự vẫn dài, giữ nguyên mở đầu, Tuần/Triệt, Tứ Hóa, Thân/Lai Nhân và kết luận
      var sents = text.split(/(?<=\.)\s+/);
      while (sents.length > 4 && countWords(sents.join(' ')) > 226) {
        sents.splice(2, 1);
      }
      text = cleanText(sents.join(' '));
    }

    return text;
  }

  // =========================================================================
  // HÀM CHUYÊN BIỆT 2: buildMajorCombos(R, idx)
  // Quét Tam phương tứ chính, Nhị hợp, Lục hội -> 10–16 bộ sao Tốt / Xấu / Pha
  // quan trọng nhất từ kho KIEN THUC/
  // =========================================================================
  function getStarRelation(sc, starName) {
    if (sc.selfSet[starName]) return 'Đồng cung';
    if (sc.oppSet[starName]) return 'Xung chiếu';
    if (sc.th1Set[starName] || sc.th2Set[starName]) return 'Tam hợp';
    if (sc.nhSet[starName]) return 'Nhị hợp';
    if (sc.lhSet[starName]) return 'Lục hội';
    return '';
  }

  function resolveComboRelation(sc, starsList) {
    var hasSelf = false;
    var hasOpp = false;
    var hasTh = false;
    var hasNh = false;
    var hasLh = false;
    for (var i = 0; i < starsList.length; i++) {
      var alts = starsList[i].split('|');
      var bestRel = '';
      for (var j = 0; j < alts.length; j++) {
        var r = getStarRelation(sc, alts[j]);
        if (r === 'Đồng cung') { bestRel = r; break; }
        if (r && !bestRel) bestRel = r;
      }
      if (bestRel === 'Đồng cung') hasSelf = true;
      else if (bestRel === 'Xung chiếu') hasOpp = true;
      else if (bestRel === 'Tam hợp') hasTh = true;
      else if (bestRel === 'Nhị hợp') hasNh = true;
      else if (bestRel === 'Lục hội') hasLh = true;
    }
    if (hasNh && !hasSelf && !hasOpp && !hasTh) return 'Nhị hợp';
    if (hasLh && !hasSelf && !hasOpp && !hasTh) return 'Lục hội';
    if (hasSelf && !hasOpp && !hasTh && !hasNh && !hasLh) return 'Đồng cung';
    if (hasSelf && hasNh && !hasOpp && !hasTh) return 'Nhị hợp';
    if (hasSelf && hasLh && !hasOpp && !hasTh) return 'Lục hội';
    if (hasOpp && !hasTh) return 'Xung chiếu';
    if (hasTh) return 'Tam hợp';
    if (hasSelf) return 'Đồng cung';
    if (hasNh) return 'Nhị hợp';
    if (hasLh) return 'Lục hội';
    return 'Tam hợp';
  }

  function matchTokenSet(setObj, tokens) {
    for (var i = 0; i < tokens.length; i++) {
      var alts = tokens[i].split('|');
      var ok = false;
      for (var j = 0; j < alts.length; j++) {
        if (setObj[alts[j]]) { ok = true; break; }
      }
      if (!ok) return false;
    }
    return true;
  }

  // Danh mục hơn 65 bộ sao trọng yếu trích trực tiếp từ KIEN THUC/
  var MAJOR_COMBO_RULES = [
    // --- ĐẠI CÁCH TỐT (Rất mạnh / Mạnh) ---
    { id: 'tam_ky', name: 'Tam Kỳ Gia Hội (Hóa Lộc – Hóa Quyền – Hóa Khoa)', polarity: 'good', impact: 'Rất mạnh', w: 98, scope: 'tptc', tokens: ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'], desc: 'Hội đủ tài lộc, thực quyền và uy tín chuyên môn; mở ra nhiều cơ hội bứt phá và được công nhận vị thế vững chắc.' },
    { id: 'song_loc', name: 'Song Lộc Triều Viên (Lộc Tồn + Hóa Lộc)', polarity: 'good', impact: 'Rất mạnh', w: 96, scope: 'tptc', tokens: ['Lộc Tồn', 'Hóa Lộc'], desc: 'Vừa có dòng tiền sinh sôi mạnh mẽ vừa có kho giữ của bền vững; rất thuận lợi cho tài chính và tích sản lâu dài.' },
    { id: 'tu_phu', name: 'Tử Phủ Đồng Cung / Triều Viên', polarity: 'good', impact: 'Rất mạnh', w: 95, scope: 'tptc', tokens: ['Tử Vi', 'Thiên Phủ'], desc: 'Đế tinh gặp Kho tàng bao bọc: nền tảng vững vàng, có năng lực gánh vác và quản trị nguồn lực lớn.' },
    { id: 'dai_hong_an', name: 'Đại Hồng Ân (Đào/Hồng + Quang Quý + Quan/Phúc)', polarity: 'good', impact: 'Rất mạnh', w: 95, scope: 'tptc', tokens: ['Đào Hoa|Hồng Loan', 'Ân Quang', 'Thiên Quý', 'Thiên Quan|Thiên Phúc'], desc: 'Bộ cứu giải hàng đầu trong Tử Vi Hiện Đại: khi gặp hiểm nguy hoặc biến cố nặng thường có quý nhân và may mắn giúp vượt qua.' },
    { id: 'tu_linh', name: 'Tứ Linh Hội Tụ (Long Trì – Phượng Các – Bạch Hổ – Hoa Cái)', polarity: 'good', impact: 'Rất mạnh', w: 93, scope: 'tptc', tokens: ['Long Trì', 'Phượng Các', 'Bạch Hổ', 'Hoa Cái'], desc: 'Tạo phong thái đĩnh đạc, khí chất nổi bật và uy tín xã hội cao; tăng sức cứu giải khi gặp sóng gió.' },
    { id: 'loc_tuong_an', name: 'Bộ Lộc – Tướng – Ấn', polarity: 'good', impact: 'Rất mạnh', w: 92, scope: 'tptc', tokens: ['Lộc Tồn', 'Tướng Quân', 'Quốc Ấn'], desc: 'Hội đủ tài lộc (Lộc), năng lực điều hành (Tướng) và danh vị chính thống (Ấn); thuận lợi thăng tiến quản lý và xây dựng vị thế.' },
    { id: 'binh_hinh_tuong_an', name: 'Bộ Binh – Hình – Tướng – Ấn', polarity: 'good', impact: 'Rất mạnh', w: 91, scope: 'tptc', tokens: ['Phục Binh', 'Thiên Hình', 'Tướng Quân', 'Quốc Ấn'], desc: 'Cách cục kỷ luật và thực quyền mạnh, rất hợp các ngành pháp chế, điều hành, an ninh hoặc quản trị hệ thống nghiêm ngặt.' },
    { id: 'tham_hoa', name: 'Tham Hỏa Tương Phùng (Tham Lang + Hỏa Tinh)', polarity: 'good', impact: 'Rất mạnh', w: 92, scope: 'tptc', tokens: ['Tham Lang', 'Hỏa Tinh'], desc: 'Khát vọng gặp ngọn lửa thúc đẩy tạo sức bật bùng nổ nhanh về tài lộc và cơ hội kinh doanh đột phá.' },
    { id: 'tham_linh', name: 'Tham Linh Tương Phùng (Tham Lang + Linh Tinh)', polarity: 'good', impact: 'Rất mạnh', w: 91, scope: 'tptc', tokens: ['Tham Lang', 'Linh Tinh'], desc: 'Sức bật bền bỉ và sắc bén, dễ tạo bước ngoặt giàu sang khi gặp thêm sao Lộc giữ thành quả.' },
    { id: 'quyen_loc', name: 'Quyền Lộc Trùng Phùng (Hóa Quyền + Hóa Lộc)', polarity: 'good', impact: 'Rất mạnh', w: 90, scope: 'tptc', tokens: ['Hóa Quyền', 'Hóa Lộc'], desc: 'Quyền chủ động đi liền nguồn lợi thực tế; làm chủ công việc hiệu quả và chuyển hóa nỗ lực thành thu nhập rõ rệt.' },
    { id: 'khoa_quyen', name: 'Khoa Quyền Hội Chiếu (Hóa Khoa + Hóa Quyền)', polarity: 'good', impact: 'Mạnh', w: 88, scope: 'tptc', tokens: ['Hóa Khoa', 'Hóa Quyền'], desc: 'Vừa có học thức chuyên sâu vừa có uy tín dẫn dắt; dễ tạo danh tiếng vững bền bằng thực lực.' },
    { id: 'loc_ma', name: 'Lộc Mã Giao Trì (Lộc Tồn/Hóa Lộc + Thiên Mã)', polarity: 'good', impact: 'Rất mạnh', w: 90, scope: 'tptc', tokens: ['Lộc Tồn|Hóa Lộc', 'Thiên Mã'], desc: 'Càng năng động, đi xa hoặc mở rộng giao thương càng sinh tài mạnh; tiền bạc đến từ sự dịch chuyển linh hoạt.' },
    { id: 'dai_loc', name: 'Đại Lộc (Hóa Lộc + Đại Hao)', polarity: 'good', impact: 'Mạnh', w: 86, scope: 'tptc', tokens: ['Hóa Lộc', 'Đại Hao'], desc: 'Dòng tiền luân chuyển quy mô lớn, hợp kinh doanh, đầu tư xoay vòng vốn hoặc giao dịch bất động sản.' },
    { id: 'ta_huu', name: 'Tả Phụ – Hữu Bật Hội Chiếu', polarity: 'good', impact: 'Rất mạnh', w: 89, scope: 'tptc', tokens: ['Tả Phụ', 'Hữu Bật'], desc: 'Có quý nhân và đội ngũ cộng sự đắc lực nâng đỡ hai bên; gánh việc lớn ít khi phải đơn độc một mình.' },
    { id: 'xuong_khuc', name: 'Văn Xương – Văn Khúc Hội Chiếu', polarity: 'good', impact: 'Mạnh', w: 88, scope: 'tptc', tokens: ['Văn Xương', 'Văn Khúc'], desc: 'Tư chất thông minh, văn tài và khiếu thẩm mỹ tốt; thuận lợi học thuật, truyền thông, giấy tờ và xây dựng uy tín.' },
    { id: 'khoi_viet', name: 'Thiên Khôi – Thiên Việt (Tọa Quý Hướng Quý)', polarity: 'good', impact: 'Mạnh', w: 87, scope: 'tptc', tokens: ['Thiên Khôi', 'Thiên Việt'], desc: 'Quý nhân bề trên nâng đỡ cả công khai lẫn âm thầm; gặp lúc khó thường có người chỉ lối hoặc mở cơ hội.' },
    { id: 'tam_minh', name: 'Tam Minh (Đào Hoa – Hồng Loan – Thiên Hỷ)', polarity: 'good', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'], desc: 'Mang lại sức hút giao tiếp tự nhiên, tin vui nhân duyên và bầu không khí thuận hòa trong công việc lẫn gia đạo.' },
    { id: 'tue_ho_phu_xk', name: 'Tuế Hổ Phù + Xương Khúc', polarity: 'good', impact: 'Mạnh', w: 86, scope: 'tptc', tokens: ['Thái Tuế', 'Bạch Hổ', 'Quan Phủ|Quan Phù', 'Văn Xương|Văn Khúc'], desc: 'Lý luận sắc bén, ăn nói có trọng lượng và sức thuyết phục cao; rất hợp luật pháp, giảng dạy, diễn thuyết hoặc quản lý.' },
    { id: 'vu_phu', name: 'Vũ Phủ Hội Chiếu (Vũ Khúc + Thiên Phủ)', polarity: 'good', impact: 'Rất mạnh', w: 90, scope: 'tptc', tokens: ['Vũ Khúc', 'Thiên Phủ'], desc: 'Tích ngọc đôi kim: kết hợp hoàn hảo giữa năng lực kiếm tiền thực tế và bản lĩnh giữ kho tài sản chắc chắn.' },
    { id: 'co_luong', name: 'Cơ Lương Hội Chiếu (Thiên Cơ + Thiên Lương)', polarity: 'good', impact: 'Mạnh', w: 86, scope: 'tptc', tokens: ['Thiên Cơ', 'Thiên Lương'], desc: 'Khéo mưu lược, giàu lòng thiện và có tư chất chuyên môn sâu; hợp cố vấn, giáo dục, y dược và hoạch định chiến lược.' },
    { id: 'dong_am', name: 'Đồng Âm Hội Chiếu (Thiên Đồng + Thái Âm)', polarity: 'good', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Thiên Đồng', 'Thái Âm'], desc: 'Khí chất ôn hòa, tinh tế và giàu phúc khí; thiên về xây dựng cuộc sống êm ấm và tích lũy bền bỉ.' },
    { id: 'duong_luong', name: 'Dương Lương Xương Lộc / Dương Lương Hội', polarity: 'good', impact: 'Mạnh', w: 86, scope: 'tptc', tokens: ['Thái Dương', 'Thiên Lương'], desc: 'Ánh sáng công minh đi cùng phúc ấm học thuật; rất lợi cho thi cử, nghiên cứu, tư vấn và danh tiếng xã hội.' },
    { id: 'cu_nhat', name: 'Cự Nhật Đồng Cung / Hội Chiếu (Cự Môn + Thái Dương)', polarity: 'good', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Cự Môn', 'Thái Dương'], desc: 'Ánh nắng soi tan mây mù của Cự Môn: lời nói sáng rõ, uy tín tăng cao và rất lợi khi phát triển môi trường rộng hoặc ngoại giao.' },
    { id: 'long_ky_ha', name: 'Long Kỵ Hà (Thanh Long + Hóa Kỵ + Lưu Hà)', polarity: 'good', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Thanh Long', 'Hóa Kỵ', 'Lưu Hà'], desc: 'Thế rồng gặp nước hóa giải trở ngại: biết xoay chuyển áp lực thành cơ hội thăng tiến rõ rệt.' },
    { id: 'dai_hong_mon', name: 'Đại Hồng Môn (Cự Môn + Đại Hao + Hồng Loan)', polarity: 'good', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Cự Môn', 'Đại Hao', 'Hồng Loan'], desc: 'Cánh cửa lớn rộng mở, thuận lợi đổi mới quy mô công việc và mở rộng cơ ngơi nhà cửa.' },
    { id: 'quang_quy', name: 'Ân Quang – Thiên Quý Hội Chiếu', polarity: 'good', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Ân Quang', 'Thiên Quý'], desc: 'Cặp sao ân phúc và quý nhân che chở; sống trọng chữ tín nên dễ được nâng đỡ đúng lúc cần thiết.' },
    { id: 'long_phuong', name: 'Long Trì – Phượng Các Hội Chiếu', polarity: 'good', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Long Trì', 'Phượng Các'], desc: 'Tăng nét thanh quý, khéo léo, dễ gặp tin vui về nhà cửa, học vấn và được người xung quanh nể trọng.' },
    { id: 'thai_toa', name: 'Tam Thai – Bát Tọa Hội Chiếu', polarity: 'good', impact: 'Mạnh', w: 80, scope: 'tptc', tokens: ['Tam Thai', 'Bát Tọa'], desc: 'Nâng đỡ danh vị, tác phong đàng hoàng và mở rộng không gian sống, làm việc khang trang.' },
    { id: 'cao_phu', name: 'Thai Phụ – Phong Cáo Hội Chiếu', polarity: 'good', impact: 'Mạnh', w: 79, scope: 'tptc', tokens: ['Thai Phụ', 'Phong Cáo'], desc: 'Chủ bằng cấp, khen thưởng, chứng nhận uy tín và sự ghi nhận xứng đáng cho năng lực thực tế.' },
    { id: 'tu_duc', name: 'Bộ Tứ Đức (Thiên – Nguyệt – Long – Phúc Đức)', polarity: 'good', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Thiên Đức|Nguyệt Đức', 'Long Đức|Phúc Đức'], desc: 'Tăng nền thiện tâm và khả năng hóa giải nhẹ nhàng những va chạm, thị phi trong cuộc sống.' },
    { id: 'loc_bac_si', name: 'Lộc Tồn – Bác Sĩ Đồng Cung / Hội', polarity: 'good', impact: 'Đáng chú ý', w: 76, scope: 'tptc', tokens: ['Lộc Tồn', 'Bác Sĩ'], desc: 'Khéo giữ của, có tư chất học sâu hiểu rộng và thuận lợi với các lĩnh vực chăm sóc sức khỏe, tư vấn chuyên môn.' },
    { id: 'y_duoc', name: 'Thiên Y – Thiên Diêu Hội Chiếu', polarity: 'mixed', impact: 'Đáng chú ý', w: 74, scope: 'tptc', tokens: ['Thiên Y', 'Thiên Diêu'], desc: 'Có duyên với ngành y dược, thẩm mỹ và chăm sóc sức khỏe; đồng thời nhắc giữ chừng mực trong chuyện tình cảm.' },
    { id: 'xuong_khoa', name: 'Khoa Xương / Khoa Khúc (Hóa Khoa + Xương/Khúc)', polarity: 'good', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Hóa Khoa', 'Văn Xương|Văn Khúc'], desc: 'Văn tinh gặp Khoa tinh: học sâu hiểu rộng, thi cử đỗ đạt và tạo dấu ấn uy tín bằng tri thức thật.' },
    { id: 'ma_truong_sinh', name: 'Mã Ngộ Trường Sinh', polarity: 'good', impact: 'Mạnh', w: 81, scope: 'self', tokens: ['Thiên Mã', 'Trường Sinh'], desc: 'Sức bền di chuyển và năng lực mở đường rất tốt; càng chủ động hành động càng dễ gặp đà phát triển.' },

    // --- ĐẠI CÁCH XẤU / CẢNH BÁO NẶNG ---
    { id: 'khong_kiep', name: 'Không Kiếp Hội Chiếu (Địa Không + Địa Kiếp)', polarity: 'bad', impact: 'Rất mạnh', w: 96, scope: 'tptc', tokens: ['Địa Không', 'Địa Kiếp'], desc: 'Gây biến động bất ngờ, lên nhanh xuống mạnh và dễ hao hụt tài sản khi đầu cơ thiếu kiểm soát; cần kỷ luật quản trị rủi ro chặt.' },
    { id: 'kinh_hinh_ky', name: 'Bộ Kình – Hình – Kỵ (Kình Dương + Thiên Hình + Hóa Kỵ)', polarity: 'bad', impact: 'Rất mạnh', w: 95, scope: 'tptc', tokens: ['Kình Dương', 'Thiên Hình', 'Hóa Kỵ'], desc: 'Dễ phát sinh tranh chấp gay gắt, thủ tục pháp lý hoặc va chạm thương tích; cần tuyệt đối minh bạch hợp đồng và kiềm chế nóng nảy.' },
    { id: 'ky_hinh', name: 'Kỵ Hình Tương Hội (Hóa Kỵ + Thiên Hình)', polarity: 'bad', impact: 'Rất mạnh', w: 91, scope: 'tptc', tokens: ['Hóa Kỵ', 'Thiên Hình'], desc: 'Áp lực kỷ luật, kiểm tra chặt hoặc mâu thuẫn pháp lý dễ nảy sinh; làm việc đúng quy trình giúp hóa giải hiệu quả.' },
    { id: 'hao_khong_loc', name: 'Hao Không Lộc (Hóa Lộc + Không + Song Hao)', polarity: 'bad', impact: 'Rất mạnh', w: 92, scope: 'tptc', tokens: ['Hóa Lộc', 'Thiên Không|Địa Không', 'Đại Hao|Tiểu Hao'], desc: 'Tiền bạc đến nhanh nhưng cũng dễ thoát nhanh khi thiếu kênh giữ vốn an toàn hoặc tin người quá vội.' },
    { id: 'tam_am', name: 'Tam Ám (Thiên Diêu – Đà La – Hóa Kỵ)', polarity: 'bad', impact: 'Rất mạnh', w: 90, scope: 'tptc', tokens: ['Thiên Diêu', 'Đà La', 'Hóa Kỵ'], desc: 'Dễ rơi vào hiểu lầm kéo dài, thông tin mập mờ hoặc thị phi âm thầm; nên kiểm chứng kỹ mọi cam kết và bảo vệ thị lực.' },
    { id: 'cu_da_ky', name: 'Cự Đà Kỵ (Cự Môn + Đà La + Hóa Kỵ)', polarity: 'bad', impact: 'Rất mạnh', w: 91, scope: 'tptc', tokens: ['Cự Môn', 'Đà La', 'Hóa Kỵ'], desc: 'Khẩu thiệt và nghi kỵ kéo dài dễ làm hỏng quan hệ tốt; chọn lời nói mềm mỏng, rõ ràng sẽ giảm mạnh rủi ro.' },
    { id: 'cu_ky', name: 'Cự Kỵ Hội Chiếu (Cự Môn + Hóa Kỵ)', polarity: 'bad', impact: 'Mạnh', w: 86, scope: 'tptc', tokens: ['Cự Môn', 'Hóa Kỵ'], desc: 'Dễ vướng lời ra tiếng vào, hiểu lầm trong giao tiếp hoặc tranh cãi không đáng có; chú ý minh bạch văn bản.' },
    { id: 'tuong_triet', name: 'Thiên Tướng Ngộ Triệt', polarity: 'bad', impact: 'Rất mạnh', w: 90, scope: 'self', tokens: ['Thiên Tướng', 'Triệt'], desc: 'Cách kỵ lớn của Ấn tinh: dễ gặp chuyện đứt gánh giữa chừng hoặc bị phụ lòng tin khi dồn hết kỳ vọng vào một chỗ.' },
    { id: 'phu_phung_khong', name: 'Thiên Phủ Phùng Không / Triệt', polarity: 'bad', impact: 'Rất mạnh', w: 89, scope: 'self', tokens: ['Thiên Phủ', 'Địa Không|Thiên Không|Triệt'], desc: 'Kho tàng dễ bị hụt sức chứa, tiền vào rồi khó tụ trọn vẹn; cần chia nhỏ quỹ tích lũy và tránh bảo lãnh tài chính.' },
    { id: 'pha_loc', name: 'Phá Quân Ngộ Lộc Tồn', polarity: 'bad', impact: 'Mạnh', w: 86, scope: 'axis', tokens: ['Phá Quân', 'Lộc Tồn'], desc: 'Một bên muốn đổi mới mạnh tay, một bên muốn giữ chặt nên tạo lực giằng co; cần tách riêng quỹ thử nghiệm và quỹ dự phòng.' },
    { id: 'hu_hao', name: 'Hư Hao (Thiên Hư + Đại/Tiểu Hao)', polarity: 'bad', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Thiên Hư', 'Đại Hao|Tiểu Hao'], desc: 'Dễ phát sinh khoản chi ngoài dự tính hoặc kế hoạch hao tổn vốn liếng; nên dự phòng ngân sách kỹ trước khi chi lớn.' },
    { id: 'tang_hu_khach', name: 'Tang Hư Khách (Tang Môn – Thiên Hư – Điếu Khách)', polarity: 'bad', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Tang Môn', 'Thiên Hư', 'Điếu Khách'], desc: 'Tâm lý dễ chùng xuống, gặp chuyện lo âu hoặc hao phí cho những cuộc vui xã giao thiếu thực chất.' },
    { id: 'kinh_da', name: 'Kình Dương – Đà La Hội Chiếu', polarity: 'bad', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Kình Dương', 'Đà La'], desc: 'Vừa có sức ép va chạm trực diện vừa có sự cản trở kéo dài; cần giữ bền bỉ và tránh quyết định trong lúc nóng nảy.' },
    { id: 'hoa_linh', name: 'Hỏa Tinh – Linh Tinh Hội Chiếu', polarity: 'bad', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Hỏa Tinh', 'Linh Tinh'], desc: 'Năng lượng dồn nén và bộc phát nhanh, dễ căng thẳng thần kinh hoặc nóng vội; nên chuyển hóa vào kỹ thuật và rèn luyện thể lực.' },
    { id: 'phuc_loc', name: 'Phục Lộc (Phục Binh + Hóa Lộc)', polarity: 'bad', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Phục Binh', 'Hóa Lộc'], desc: 'Cần cẩn trọng khi cho vay mượn hoặc hùn vốn làm ăn vì dễ bị lợi dụng niềm tin hoặc chậm thu hồi tiền.' },
    { id: 'dao_kiep', name: 'Đào Hoa + Địa Kiếp', polarity: 'bad', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Đào Hoa', 'Địa Kiếp'], desc: 'Rắc rối dễ nảy sinh từ chuyện tình cảm thiếu rõ ràng hoặc sự vội vàng trong mối quan hệ mới.' },
    { id: 'tue_pha_hu', name: 'Tuế Phá – Thiên Hư', polarity: 'bad', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Tuế Phá', 'Thiên Hư'], desc: 'Dễ gặp trục trặc kế hoạch, hư hỏng đồ đạc hoặc bất mãn ngầm; cần kiểm tra kỹ chi tiết trước khi triển khai.' },
    { id: 'phi_ky', name: 'Phi Liêm – Hóa Kỵ', polarity: 'bad', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Phi Liêm', 'Hóa Kỵ'], desc: 'Tin đồn và thị phi lan truyền nhanh bất ngờ; giữ thông tin minh bạch sẽ tránh bị hiểu sai.' },
    { id: 'khoc_hu', name: 'Thiên Khốc – Thiên Hư Hội Chiếu', polarity: 'bad', impact: 'Mạnh', w: 80, scope: 'tptc', tokens: ['Thiên Khốc', 'Thiên Hư'], desc: 'Thời đầu thường nhiều lo lắng và thử thách tinh thần, càng bền chí vượt qua giai đoạn đầu càng dần sáng sủa về sau.' },
    { id: 'ma_hoa_linh', name: 'Chích Hỏa Phần Mã (Thiên Mã + Hỏa/Linh)', polarity: 'bad', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Thiên Mã', 'Hỏa Tinh|Linh Tinh'], desc: 'Đi lại vội vàng dễ gặp trở ngại hoặc áp lực di chuyển lớn; luôn ưu tiên an toàn giao thông và kế hoạch rõ ràng.' },
    { id: 'ma_tuan_triet', name: 'Thiên Mã Ngộ Tuần / Triệt (Chiết Túc Mã)', polarity: 'bad', impact: 'Mạnh', w: 81, scope: 'self', tokens: ['Thiên Mã', 'Tuần|Triệt'], desc: 'Dễ tốn nhiều công sức di chuyển hoặc thay đổi phương án nhiều lần trước khi tìm được đúng hướng ổn định.' },
    { id: 'nhat_nguyet_ky', name: 'Nhật / Nguyệt Ngộ Hóa Kỵ', polarity: 'bad', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Thái Dương|Thái Âm', 'Hóa Kỵ'], desc: 'Như mây che ánh sáng: dễ gặp hiểu lầm, lao tâm vì người thân hoặc cần chú ý chăm sóc thị lực.' },
    { id: 'co_qua', name: 'Cô Thần – Quả Tú Hội Chiếu', polarity: 'mixed', impact: 'Mạnh', w: 78, scope: 'tptc', tokens: ['Cô Thần', 'Quả Tú'], desc: 'Đề cao sự độc lập và có khả năng giữ tài sản khá chắc, dễ tạo cảm giác xa cách nội tâm khi ít mở lòng.' },
    { id: 'am_linh_ky', name: 'Âm Linh Kỵ (Thái Âm + Linh Tinh + Hóa Kỵ)', polarity: 'mixed', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Thái Âm', 'Linh Tinh', 'Hóa Kỵ'], desc: 'Trực giác nhạy bén, có duyên tìm hiểu tâm lý và huyền học, nhưng cần giữ giấc ngủ tốt và tránh lo âu kéo dài.' },
    { id: 'khoi_phuc', name: 'Bộ Khôi – Phục (Thiên Khôi + Phục Binh)', polarity: 'mixed', impact: 'Mạnh', w: 79, scope: 'tptc', tokens: ['Thiên Khôi', 'Phục Binh'], desc: 'Dễ có duyên quay lại công việc cũ, nối lại quan hệ xưa hoặc gặp tình huống lặp lại để hoàn tất điều còn dang dở.' },
    { id: 'xuat_ngoai', name: 'Bộ Xuất Ngoại (Đào/Phi Liêm + Thiên Việt + Lưu Hà)', polarity: 'good', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Đào Hoa|Phi Liêm', 'Thiên Việt', 'Lưu Hà'], desc: 'Thuận lợi đi xa, làm việc có yếu tố nước ngoài, mở rộng tầm nhìn quốc tế hoặc thay đổi môi trường sống tích cực.' },
    { id: 'sat_pha_tham', name: 'Cách Cục Sát Phá Tham (Thất Sát – Phá Quân – Tham Lang)', polarity: 'mixed', impact: 'Rất mạnh', w: 89, scope: 'tptc', tokens: ['Thất Sát', 'Phá Quân', 'Tham Lang'], desc: 'Bộ sao hành động mạnh mẽ, thích bứt phá và dám chịu biến động lớn để tạo thành tựu khác biệt; càng có Lộc/Quyền càng phát mạnh.' },
    { id: 'co_nguyet_dong_luong', name: 'Cách Cục Cơ Nguyệt Đồng Lương', polarity: 'good', impact: 'Rất mạnh', w: 89, scope: 'tptc', tokens: ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'], desc: 'Bộ sao mưu trí, ổn định và bền bỉ; rất hợp chuyên môn sâu, tư vấn, giáo dục, y dược và xây dựng nền tảng lâu dài.' },
    { id: 'tu_phu_vu_tuong', name: 'Cách Cục Tử Phủ Vũ Tướng', polarity: 'good', impact: 'Rất mạnh', w: 89, scope: 'tptc', tokens: ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'], desc: 'Bộ sao quản trị và tài lộc chính thống: làm việc có kỷ luật, biết tổ chức nguồn lực và tạo uy tín vững bền.' },
    { id: 'nhat_nguyet_hoi', name: 'Nhật Nguyệt Hội Chiếu (Thái Dương + Thái Âm)', polarity: 'mixed', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Thái Dương', 'Thái Âm'], desc: 'Cân bằng giữa tính công khai năng động và chiều sâu kín đáo; sức phát huy tùy thuộc thế sáng tối và sao trợ lực.' },
    { id: 'liem_sat', name: 'Liêm Sát Hội Chiếu (Liêm Trinh + Thất Sát)', polarity: 'mixed', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Liêm Trinh', 'Thất Sát'], desc: 'Khí phách mạnh, dứt khoát và chịu áp lực tốt; dễ lập công lớn bằng bản lĩnh nhưng cần tránh nóng nảy và Kỵ Hình.' },
    { id: 'liem_pha', name: 'Liêm Phá Hội Chiếu (Liêm Trinh + Phá Quân)', polarity: 'mixed', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Liêm Trinh', 'Phá Quân'], desc: 'Dám xông pha cải tổ và không ngại thử thách; cần giữ kỷ luật tài chính và tránh xung đột đột ngột.' },
    { id: 'liem_tham', name: 'Liêm Tham Hội Chiếu (Liêm Trinh + Tham Lang)', polarity: 'mixed', impact: 'Mạnh', w: 80, scope: 'tptc', tokens: ['Liêm Trinh', 'Tham Lang'], desc: 'Đa tài, giỏi giao tế và giàu sức hút; cần giữ sự chừng mực trước cám dỗ tình cảm và tranh chấp lợi ích.' },
    { id: 'vu_tham', name: 'Vũ Tham Hội Chiếu (Vũ Khúc + Tham Lang)', polarity: 'good', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Vũ Khúc', 'Tham Lang'], desc: 'Đại khí vãn thành: có chí lớn về tiền bạc và kinh doanh, càng trải nghiệm trung hậu vận càng vững vàng phát đạt.' },
    { id: 'vu_sat', name: 'Vũ Sát Hội Chiếu (Vũ Khúc + Thất Sát)', polarity: 'mixed', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Vũ Khúc', 'Thất Sát'], desc: 'Quyết liệt, thực tế và sắc bén trong hành động; hợp kỹ thuật, tài chính, điều hành nhưng cần giảm bớt sự cứng nhắc.' },
    { id: 'tu_tham', name: 'Tử Tham Hội Chiếu (Tử Vi + Tham Lang)', polarity: 'mixed', impact: 'Mạnh', w: 81, scope: 'tptc', tokens: ['Tử Vi', 'Tham Lang'], desc: 'Vừa có tố chất dẫn dắt vừa khéo xã giao đa ngành; biết tiết chế hưởng thụ sẽ biến tham vọng thành thành quả lớn.' },
    { id: 'tu_sat', name: 'Tử Sát Hội Chiếu (Tử Vi + Thất Sát)', polarity: 'good', impact: 'Mạnh', w: 85, scope: 'tptc', tokens: ['Tử Vi', 'Thất Sát'], desc: 'Hóa sát vi quyền: Đế tinh điều phối Tướng tinh tạo uy lực chỉ huy mạnh và khả năng xoay chuyển tình thế khó.' },
    { id: 'tu_pha', name: 'Tử Phá Hội Chiếu (Tử Vi + Phá Quân)', polarity: 'mixed', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Tử Vi', 'Phá Quân'], desc: 'Khí chất tiên phong dám cải cách toàn diện; rất cần Tả Hữu hoặc Lộc Quyền phò trợ để thành tựu đi vào ổn định.' },
    { id: 'dong_cu', name: 'Cự Đồng Hội Chiếu (Cự Môn + Thiên Đồng)', polarity: 'mixed', impact: 'Mạnh', w: 79, scope: 'tptc', tokens: ['Cự Môn', 'Thiên Đồng'], desc: 'Giàu cảm xúc nhưng dễ suy nghĩ nhiều hoặc trải qua vài khúc quanh trước khi tìm được sự êm ấm bền lâu.' },
    { id: 'co_cu', name: 'Cự Cơ Hội Chiếu (Thiên Cơ + Cự Môn)', polarity: 'good', impact: 'Mạnh', w: 83, scope: 'tptc', tokens: ['Thiên Cơ', 'Cự Môn'], desc: 'Tư duy phân tích sắc bén, ăn nói có lý lẽ và giỏi thuyết phục; càng sáng khi tránh được Hóa Kỵ và Đà La.' },
    { id: 'dong_luong', name: 'Đồng Lương Hội Chiếu (Thiên Đồng + Thiên Lương)', polarity: 'good', impact: 'Mạnh', w: 84, scope: 'tptc', tokens: ['Thiên Đồng', 'Thiên Lương'], desc: 'Phúc thọ song toàn, tâm tính lành mạnh và hay gặp may mắn hóa giải khi rơi vào thế khó.' },
    { id: 'co_am', name: 'Cơ Âm Hội Chiếu (Thiên Cơ + Thái Âm)', polarity: 'good', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Thiên Cơ', 'Thái Âm'], desc: 'Thông minh, tinh tế và khéo thu xếp việc nhà lẫn việc công; hợp công việc đòi hỏi sự tỉ mỉ và thẩm mỹ.' },
    { id: 'am_long_truc', name: 'Bộ Âm – Long – Trực (Thiếu Âm – Long Đức – Trực Phù)', polarity: 'good', impact: 'Đáng chú ý', w: 74, scope: 'tptc', tokens: ['Thiếu Âm', 'Long Đức', 'Trực Phù'], desc: 'Tính tình hiền lành, biết nhường nhịn và ít thích tranh giành gay gắt; sống nhân hòa nên dễ giữ bình yên lâu dài.' },
    { id: 'tue_ho_phu', name: 'Bộ Tuế – Hổ – Phù (Thái Tuế – Bạch Hổ – Quan Phủ)', polarity: 'mixed', impact: 'Mạnh', w: 82, scope: 'tptc', tokens: ['Thái Tuế', 'Bạch Hổ', 'Quan Phủ'], desc: 'Ý chí kiên định, trọng lý lẽ và có tinh thần gánh vác; khi có thêm cát tinh rất lợi cho danh dự và công quyền.' },
    { id: 'tang_tue_dieu', name: 'Bộ Tang – Tuế – Điếu (Tang Môn – Tuế Phá – Điếu Khách)', polarity: 'mixed', impact: 'Mạnh', w: 79, scope: 'tptc', tokens: ['Tang Môn', 'Tuế Phá', 'Điếu Khách'], desc: 'Giàu nghị lực tự vươn lên từ khó khăn, thích thay đổi và hay mang nhiều tâm sự khi thiếu sao cứu giải.' },
    { id: 'dao_khong_sat', name: 'Bộ Đào – Không – Sát (Đào Hoa – Thiên Không – Kiếp Sát)', polarity: 'mixed', impact: 'Mạnh', w: 79, scope: 'tptc', tokens: ['Đào Hoa', 'Thiên Không', 'Kiếp Sát'], desc: 'Thông minh, nhạy bén và giàu sức sáng tạo khác biệt; nhắc giữ sự tỉnh táo để tránh vướng vào những kỳ vọng hão huyền.' },
    { id: 'tuong_an', name: 'Bộ Tướng Quân – Quốc Ấn', polarity: 'good', impact: 'Mạnh', w: 80, scope: 'tptc', tokens: ['Tướng Quân', 'Quốc Ấn'], desc: 'Cặp sao quyền hành và ấn tín: tăng uy tín cá nhân, thuận lợi nắm vai trò đại diện hoặc phụ trách đầu mối quan trọng.' },
    { id: 'co_kinh_da', name: 'Thiên Cơ gặp Kình Dương / Đà La', polarity: 'mixed', impact: 'Đáng chú ý', w: 75, scope: 'tptc', tokens: ['Thiên Cơ', 'Kình Dương|Đà La'], desc: 'Khéo tay về kỹ thuật, cơ khí, xây lắp; cần chú ý tránh vội vàng gây va chạm tay chân hoặc mệt mỏi thần kinh.' },
    { id: 'pha_phi_liem', name: 'Phá Quân – Phi Liêm', polarity: 'bad', impact: 'Đáng chú ý', w: 77, scope: 'tptc', tokens: ['Phá Quân', 'Phi Liêm'], desc: 'Quyết định thay đổi thường diễn ra rất nhanh và bất ngờ; nên cân nhắc kỹ trước khi cắt bỏ công việc hay mối quan hệ quan trọng.' }
  ];

  function buildMajorCombos(R, idx) {
    var chart = adaptR(R);
    if (!chart) return [];
    var mIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : chart.menhIdx;
    var sc = makeScope(chart, mIdx);
    var c = sc.cell;

    var found = [];
    var seenIds = {};

    var pushCombo = function (itemObj) {
      if (!itemObj || !itemObj.name || seenIds[itemObj.id]) return;
      seenIds[itemObj.id] = true;
      found.push(itemObj);
    };

    // 1. Quét danh mục bộ sao trọng yếu trong Tam phương tứ chính / Bản cung / Trục xung chiếu
    var kkTierInfo = classifyKhongKiepTier(sc, chart);
    var songLocInfo = detectSongLocWithNhiHop(chart, mIdx);
    var pvkInfo = detectPhanViKyCach(chart, c, { school: kkTierInfo.isBuuDinh ? 'buu_dinh' : undefined });
    var phiFlowInfo = tracePhiTinhNgaCungChain(chart, mIdx);

    if (pvkInfo.isPhanViKy) {
      pushCombo({
        id: 'phan_vi_ky',
        name: 'Phản Vi Kỳ Cách (Tam Không Đắc Song Lộc + Hóa Khoa Chế Sát)',
        polarity: 'good',
        relation: songLocInfo.mode === 'nhi_hop' ? 'Tam hợp + Nhị hợp' : 'Tam phương tứ chính',
        impact: 'Rất mạnh',
        w: 97,
        desc: 'Tam Không hội Song Lộc' + (songLocInfo.mode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc qua Nhị hợp ' + songLocInfo.nhCung + ')' : '') + ' và Hóa Khoa chế sát trên nền chính tinh sáng: tay trắng dựng cơ nghiệp, dễ mượn đòn bẩy ngân hàng, mua bán sửa chữa nhiều lần mà tụ tài lớn, nhờ Hóa Khoa nên tính toán giỏi và tiết chế rủi ro.'
      });
    }
    if (songLocInfo.hasSongLoc && songLocInfo.mode === 'nhi_hop') {
      pushCombo({
        id: 'minh_loc_am_loc',
        name: 'Minh Lộc Ám Lộc (Tam Hợp ' + (songLocInfo.ltCung || '') + ' + Nhị Hợp ' + (songLocInfo.hlCung || '') + ')',
        polarity: 'good',
        relation: 'Tam hợp + Nhị hợp',
        impact: 'Rất mạnh',
        w: 93,
        desc: 'Lộc Tồn trong Tam phương kết hợp Hóa Lộc ở cung Nhị hợp (hoặc ngược lại) hợp thành thế Song Lộc sạch, vừa có kho giữ của vừa có nguồn sinh tài ngầm trợ lực cho ' + c.cungKey + '.'
      });
    }
    if (phiFlowInfo.isMultiHopNgaFlow && c.cungKey !== 'Tật Ách') {
      pushCombo({
        id: 'phi_tinh_nga_cung',
        name: 'Mạch Phi Tinh Ngã Cung (Tự Lộc → Chuyển Kỵ ' + phiFlowInfo.ky1Cung + ' → ' + phiFlowInfo.ky2Cung + ')',
        polarity: 'good',
        relation: 'Phi tinh 2 bước',
        impact: 'Rất mạnh',
        w: 91,
        desc: c.cungKey + ' có Tự Hóa Lộc tạo nguồn lộc tự thân, chuyển Kỵ nhập ' + phiFlowInfo.ky1Cung + ' (Ngã cung — lo nghĩ tự thân) rồi chuyển tiếp về ' + phiFlowInfo.ky2Cung + ' (Ngã cung), đồng thời không bị Kỵ xung chiếu nên giữ trọn tài sản cho bản thân.'
      });
    }

    for (var i = 0; i < MAJOR_COMBO_RULES.length; i++) {
      var rule = MAJOR_COMBO_RULES[i];
      var pool = rule.scope === 'self' ? sc.selfSet : (rule.scope === 'axis' ? sc.axisSet : sc.tptcSet);
      if (matchTokenSet(pool, rule.tokens)) {
        var cPolarity = rule.polarity;
        var cImpact = rule.impact;
        var cW = rule.w;
        var cDesc = rule.desc;
        if (rule.id === 'khong_kiep' && kkTierInfo.tier > 0) {
          if (kkTierInfo.isMitigatedByPhanViKy) {
            cPolarity = 'good';
            cImpact = 'Mạnh';
            cW = 86;
            cDesc = kkTierInfo.advice;
          } else if (kkTierInfo.effectiveTier === 1) {
            cPolarity = 'mixed';
            cImpact = 'Đáng chú ý';
            cW = 78;
            cDesc = kkTierInfo.advice;
          } else if (kkTierInfo.effectiveTier === 2) {
            cPolarity = 'bad';
            cImpact = 'Rất mạnh';
            cW = 94;
            cDesc = kkTierInfo.advice;
          } else {
            cPolarity = 'bad';
            cImpact = 'Rất mạnh';
            cW = 98;
            cDesc = kkTierInfo.advice;
          }
        }
        pushCombo({
          id: rule.id,
          name: rule.name,
          polarity: cPolarity,
          relation: rule.scope === 'self' ? 'Đồng cung' : resolveComboRelation(sc, rule.tokens),
          impact: cImpact,
          w: cW,
          desc: cDesc
        });
      }
    }

    // 2. Quét bộ Tam Không (Tuần + Triệt + Địa Không / Thiên Không) — miễn/đảo thành cát khi đạt Phản Vi Kỳ Cách
    var hasTuanAxis = sc.selfSet['Tuần'] || sc.oppSet['Tuần'] || sc.tamHopSet['Tuần'];
    var hasTrietAxis = sc.selfSet['Triệt'] || sc.oppSet['Triệt'] || sc.tamHopSet['Triệt'];
    var hasKhongSelf = sc.selfSet['Địa Không'] || sc.selfSet['Địa Kiếp'] || sc.selfSet['Thiên Không'];
    if (hasTuanAxis && hasTrietAxis && hasKhongSelf && !pvkInfo.isPhanViKy) {
      if (sc.selfSet['Địa Không'] || sc.selfSet['Thiên Không'] || (sc.selfSet['Tuần'] && sc.selfSet['Triệt'])) {
        pushCombo({
          id: 'tam_khong',
          name: 'Tam Không Hội (Tuần – Triệt – Địa/Thiên Không)',
          polarity: 'bad',
          relation: 'Đồng cung',
          impact: 'Rất mạnh',
          w: 93,
          desc: 'Tác động mạnh tới độ ổn định của cung, khiến kết quả hay thay đổi bất thường; hợp phát triển tư duy chuyên sâu và tránh ôm đồm dàn trải.'
        });
      }
    } else if (pvkInfo.isPhanViKy) {
      pushCombo({
        id: 'tam_khong',
        name: 'Tam Không Đắc Cách Phản Vi Kỳ (Tuần – Triệt – Không Kiếp + Song Lộc)',
        polarity: 'good',
        relation: 'Tam hợp',
        impact: 'Rất mạnh',
        w: 92,
        desc: 'Tam Không hội Song Lộc và Hóa Khoa chế sát giúp chuyển biến động thành đòn bẩy bứt phá từ tay trắng, kết quả có lợi.'
      });
    }

    // 3. Nhị Hợp chỉ xét khi Vô Chính Diệu, Thìn–Tuất, Tuần/Triệt, Minh Lộc Ám Lộc, hoặc Hóa Lộc/Hóa Kỵ đi cùng Chính tinh mạnh
    var nhStrongCtx = !!(sc.isVCD || c.chi === 'Thìn' || c.chi === 'Tuất' || c.tuan || c.triet ||
      (songLocInfo.hasSongLoc && songLocInfo.mode === 'nhi_hop') ||
      ((sc.nhSet['Hóa Lộc'] || sc.nhSet['Hóa Kỵ']) && sc.nhCell.chinh && sc.nhCell.chinh.length));
    if (nhStrongCtx && (sc.nhSet['Lộc Tồn'] || sc.nhSet['Hóa Lộc'])) {
      var nhLocStar = sc.nhSet['Hóa Lộc'] ? 'Hóa Lộc' : 'Lộc Tồn';
      var isMinhAm = (songLocInfo.hasSongLoc && songLocInfo.mode === 'nhi_hop');
      pushCombo({
        id: 'nh_loc',
        name: isMinhAm ? ('Minh Lộc Ám Lộc Nhị Hợp (' + nhLocStar + ' từ ' + sc.nhCell.cungKey + ')') : ('Nhị Hợp Đắc Lộc (' + nhLocStar + ' từ ' + sc.nhCell.cungKey + ')'),
        polarity: 'good',
        relation: 'Nhị hợp',
        impact: isMinhAm ? 'Rất mạnh' : 'Mạnh',
        w: isMinhAm ? 88 : 79,
        desc: isMinhAm
          ? (nhLocStar + ' tại ' + sc.nhCell.cungKey + ' hợp với ' + (nhLocStar === 'Hóa Lộc' ? 'Lộc Tồn' : 'Hóa Lộc') + ' trong Tam phương tạo thế Minh Lộc Ám Lộc sạch, trợ lực tài sản rõ rệt cho ' + c.cungKey + '.')
          : (nhLocStar + ' tại ' + sc.nhCell.cungKey + ' → ngầm tiếp lực tài nguyên cho ' + c.cungKey + '.')
      });
    }
    if (nhStrongCtx && (sc.nhSet['Địa Không'] || sc.nhSet['Địa Kiếp'] || sc.nhSet['Hóa Kỵ'])) {
      var nhBad = sc.nhSet['Hóa Kỵ'] ? 'Hóa Kỵ' : (sc.nhSet['Địa Kiếp'] ? 'Địa Kiếp' : 'Địa Không');
      pushCombo({
        id: 'nh_bad',
        name: 'Nhị Hợp Sát/Kỵ (' + nhBad + ' từ ' + sc.nhCell.cungKey + ')',
        polarity: 'bad',
        relation: 'Nhị hợp',
        impact: 'Đáng chú ý',
        w: 76,
        desc: nhBad + ' tại ' + sc.nhCell.cungKey + ' → áp lực ngầm sang ' + c.cungKey + ', cần phòng sớm.'
      });
    }

    // 4. Lục Hội chỉ giữ khi bản cung có Tuần/Triệt VÀ cung Lục hội có Hóa Lộc/Hóa Kỵ/Không/Kiếp
    if (c.tuan || c.triet) {
      if (sc.lhSet['Hóa Lộc']) {
        pushCombo({
          id: 'lh_good',
          name: 'Lục Hội Hóa Lộc (' + sc.lhCell.cungKey + ')',
          polarity: 'good',
          relation: 'Lục hội',
          impact: 'Đáng chú ý',
          w: 72,
          desc: 'Hóa Lộc tại ' + sc.lhCell.cungKey + ' → ngầm trợ lực cho ' + c.cungKey + ' khi gặp ' + (c.tuan ? 'Tuần' : 'Triệt') + '.'
        });
      }
      if (sc.lhSet['Hóa Kỵ'] || sc.lhSet['Địa Kiếp'] || sc.lhSet['Địa Không']) {
        var lhBad = sc.lhSet['Hóa Kỵ'] ? 'Hóa Kỵ' : (sc.lhSet['Địa Kiếp'] ? 'Địa Kiếp' : 'Địa Không');
        pushCombo({
          id: 'lh_bad',
          name: 'Lục Hội Áp Lực (' + lhBad + ' tại ' + sc.lhCell.cungKey + ')',
          polarity: 'bad',
          relation: 'Lục hội',
          impact: 'Đáng chú ý',
          w: 71,
          desc: lhBad + ' tại ' + sc.lhCell.cungKey + ' → lực kéo ngầm qua trục Lục hội khi bản cung có ' + (c.tuan ? 'Tuần' : 'Triệt') + '.'
        });
      }
    }

    // 5. Các cấu trúc trọng yếu cấp trục (Tuần/Triệt, Tứ Hóa, Vô Chính Diệu, độ sáng chính tinh, Sát/Cát tụ trục)
    // giúp mọi lá số luôn có đủ 10–16 tổ hợp thực chất, đúng trọng tâm
    if (sc.isVCD) {
      var vcdGood = !!(c.tuan || c.triet || sc.oppSet['Thái Dương'] || sc.oppSet['Thái Âm']);
      pushCombo({
        id: 'vcd_struct',
        name: 'Thế Vô Chính Diệu Mượn ' + (sc.oppCell.chinh.join(' – ') || 'Đối Cung'),
        polarity: vcdGood ? 'mixed' : 'bad',
        relation: 'Xung chiếu',
        impact: 'Rất mạnh',
        w: 88,
        desc: c.tuan
          ? 'Bản cung Vô Chính Diệu gặp Tuần bao giữ và mượn sáng từ đối cung ' + sc.oppCell.cungKey + ': linh hoạt, khéo thích nghi và bền dần theo thời gian.'
          : (c.triet
            ? 'Bản cung Vô Chính Diệu gặp Triệt mở lối từ đối cung ' + sc.oppCell.cungKey + ': tiền vận dễ thay đổi hướng đi nhưng càng trải nghiệm càng sắc bén.'
            : 'Bản cung Vô Chính Diệu dựa mạnh vào đối cung ' + sc.oppCell.cungKey + ': dễ chịu tác động từ hoàn cảnh, rất cần chọn môi trường lành mạnh.')
      });
    } else {
      var bMin = minBright(c.chinh, c.idx);
      pushCombo({
        id: 'chinh_bright',
        name: 'Bộ Chính Tinh Thủ Cung: ' + c.chinh.join(' – ') + ' (' + BRIGHT_NAME[bMin] + ')',
        polarity: bMin >= 2 ? 'good' : (bMin === 0 ? 'bad' : 'mixed'),
        relation: 'Đồng cung',
        impact: 'Rất mạnh',
        w: 87,
        desc: bMin >= 2
          ? 'Chính tinh ' + c.chinh.join(', ') + ' ở vị trí sáng (' + BRIGHT_NAME[bMin] + ') tạo trụ cột vững vàng, phát huy rõ ưu thế tại ' + c.cungKey + '.'
          : (bMin === 0
            ? 'Chính tinh ' + c.chinh.join(', ') + ' đang ở thế hãm địa nên cần thêm nỗ lực rèn giũa, chọn đúng thời điểm và nhờ cát tinh tam phương nâng đỡ.'
            : 'Chính tinh ' + c.chinh.join(', ') + ' ở thế bình hòa: tiến triển ổn định, chất lượng tăng mạnh khi kết hợp cát tinh và kỷ luật cá nhân.')
      });
    }

    if (c.tuan) {
      pushCombo({
        id: 'tuan_self',
        name: 'Tuần Trung Không Vong Thủ Cung',
        polarity: (sc.isVCD || minBright(sc.effChinh, sc.effBrightIdx) === 0) ? 'good' : 'mixed',
        relation: 'Đồng cung',
        impact: 'Mạnh',
        w: 77,
        desc: 'Tuần mang tính bao bọc, giúp kiềm chế bớt sát khí hoặc làm sáng chính tinh hãm, nhưng cũng khiến khởi đầu chậm chắc hơn.'
      });
    }
    if (c.triet) {
      var trietGood = hasAny(sc.selfSet, LUC_SAT) || minBright(sc.effChinh, sc.effBrightIdx) === 0;
      pushCombo({
        id: 'triet_self',
        name: 'Triệt Lộ Không Vong Thủ Cung',
        polarity: trietGood ? 'mixed' : 'bad',
        relation: 'Đồng cung',
        impact: 'Mạnh',
        w: 78,
        desc: trietGood
          ? 'Triệt giúp cắt giảm bớt sức phá hoại của sát tinh hoặc mở đường khi chính tinh tối, nhưng tạo bước ngoặt thay đổi mạnh ở tiền vận.'
          : 'Triệt án ngữ tạo sự ngăn trở ban đầu hoặc dễ rẽ hướng đột ngột; sang trung hậu vận lực cản giảm dần.'
      });
    }

    var tuHoaDefs = [
      { star: 'Hóa Lộc', id: 'th_loc', name: 'Hóa Lộc Niên Can Chiếu Trục', polarity: 'good', impact: 'Mạnh', w: 78, desc: 'Mang lại nguồn duyên lành, cơ hội thu nhập và tâm thế cởi mở thuận lợi cho phương diện ' + c.cungKey + '.' },
      { star: 'Hóa Quyền', id: 'th_quyen', name: 'Hóa Quyền Niên Can Chiếu Trục', polarity: 'good', impact: 'Mạnh', w: 77, desc: 'Tăng tinh thần chủ động, bản lĩnh kiểm soát tình huống và sức bật cạnh tranh rõ rệt.' },
      { star: 'Hóa Khoa', id: 'th_khoa', name: 'Hóa Khoa Niên Can Chiếu Trục', polarity: 'good', impact: 'Mạnh', w: 77, desc: 'Đóng vai trò đệ nhất giải thần: nâng đỡ danh tiếng, chuyên môn và giúp hóa giải trắc trở bằng trí tuệ.' },
      { star: 'Hóa Kỵ', id: 'th_ky', name: 'Hóa Kỵ Niên Can Chiếu Trục', polarity: 'bad', impact: 'Mạnh', w: 78, desc: 'Tạo điểm nhấn lo toan, dễ vướng hiểu lầm hoặc áp lực cầu toàn; làm việc kỹ lưỡng sẽ biến áp lực thành sự chắc chắn.' }
    ];
    for (var ti = 0; ti < tuHoaDefs.length; ti++) {
      var th = tuHoaDefs[ti];
      if (sc.tptcSet[th.star]) {
        pushCombo({
          id: th.id,
          name: th.name,
          polarity: th.polarity,
          relation: getStarRelation(sc, th.star),
          impact: th.impact,
          w: th.w,
          desc: th.desc
        });
      }
    }

    // Bổ sung các tổ hợp Lục Cát / Lục Sát / Bàng tinh trọng yếu ở Tam phương & Nhị hợp nếu chưa đủ 12
    var extraChecks = [
      { id: 'ex_locton', test: sc.tptcSet['Lộc Tồn'], name: 'Lộc Tồn Trấn Trục', polarity: 'good', relStar: 'Lộc Tồn', impact: 'Mạnh', w: 75, desc: 'Sao giữ kho và tích lũy bền vững; giúp ổn định nguồn lực nhưng cần tránh thái độ quá khép kín.' },
      { id: 'ex_ma', test: sc.tptcSet['Thiên Mã'], name: 'Thiên Mã Khởi Động Trục', polarity: 'mixed', relStar: 'Thiên Mã', impact: 'Đáng chú ý', w: 73, desc: 'Thúc đẩy sự dịch chuyển, thay đổi môi trường và nắm bắt cơ hội nhanh ở bên ngoài.' },
      { id: 'ex_hinh', test: sc.tptcSet['Thiên Hình'], name: 'Thiên Hình Kỷ Luật Tại Trục', polarity: 'mixed', relStar: 'Thiên Hình', impact: 'Đáng chú ý', w: 73, desc: 'Tăng tính nguyên tắc, kỷ luật thép và khả năng rà soát chuẩn xác, nhưng kỵ sự cứng nhắc hoặc sai sót thủ tục.' },
      { id: 'ex_dao_hong', test: sc.tptcSet['Đào Hoa'] || sc.tptcSet['Hồng Loan'], name: 'Đào Hoa / Hồng Loan Tạo Duyên', polarity: 'good', relStar: sc.tptcSet['Hồng Loan'] ? 'Hồng Loan' : 'Đào Hoa', impact: 'Đáng chú ý', w: 72, desc: 'Tăng sức hút thẩm mỹ, thiện cảm xã hội và cơ hội gặp tin vui trong giao tiếp, hợp tác.' },
      { id: 'ex_song_hao', test: sc.tptcSet['Đại Hao'] || sc.tptcSet['Tiểu Hao'], name: 'Song Hao Luân Chuyển Tại Trục', polarity: 'mixed', relStar: sc.tptcSet['Đại Hao'] ? 'Đại Hao' : 'Tiểu Hao', impact: 'Đáng chú ý', w: 71, desc: 'Tăng nhịp đổi mới và chi tiêu xoay vòng; thuận cho việc làm mới tư duy nhưng cần quản chặt ngân sách.' },
      { id: 'ex_luc_cat_pair', test: countInSet(sc.tptcSet, LUC_CAT) >= 2, name: 'Cát Tinh Lục Cát Hội Chiếu', polarity: 'good', relStar: LUC_CAT.filter(function (s) { return sc.tptcSet[s]; })[0], impact: 'Mạnh', w: 74, desc: 'Hội nhiều sao trợ lực quý (Tả Hữu, Xương Khúc, Khôi Việt), giúp tăng cơ hội gặp người nâng đỡ và giải tỏa khó khăn.' },
      { id: 'ex_luc_sat_pair', test: countInSet(sc.tptcSet, LUC_SAT) >= 2, name: 'Cụm Sát Tinh Hội Áp Lực', polarity: 'bad', relStar: LUC_SAT.filter(function (s) { return sc.tptcSet[s]; })[0], impact: 'Mạnh', w: 75, desc: 'Từ hai sát tinh trở lên chiếu về trục làm nhịp biến động mạnh hơn; giữ kỷ luật và đi từng bước chắc là chìa khóa an toàn.' },
      { id: 'ex_opp_chinh', test: !!(sc.oppCell.chinh && sc.oppCell.chinh.length), name: 'Thế Xung Chiếu: ' + (sc.oppCell.chinh || []).join(' – ') + ' (' + sc.oppCell.cungKey + ')', polarity: 'mixed', relStar: (sc.oppCell.chinh || [])[0], impact: 'Đáng chú ý', w: 70, desc: 'Đối cung ' + sc.oppCell.cungKey + ' (' + sc.oppCell.chi + ') chiếu trực diện vào ' + c.cungKey + '.' },
      { id: 'ex_nh_link', test: !!(sc.isVCD || c.chi === 'Thìn' || c.chi === 'Tuất'), name: 'Liên Kết Nhị Hợp: ' + c.cungKey + ' – ' + sc.nhCell.cungKey, polarity: 'mixed', relStar: '', relOverride: 'Nhị hợp', impact: 'Đáng chú ý', w: 66, desc: 'Thế ' + (sc.isVCD ? 'Vô Chính Diệu' : c.chi) + ' liên thông Nhị hợp trực tiếp với ' + sc.nhCell.cungKey + ' (' + sc.nhCell.chi + ').' },
      { id: 'ex_tuan_opp', test: !!(sc.oppCell.tuan || sc.oppCell.triet), name: 'Không Vong Đối Cung (' + (sc.oppCell.tuan ? 'Tuần' : 'Triệt') + ' tại ' + sc.oppCell.cungKey + ')', polarity: 'mixed', relStar: '', relOverride: 'Xung chiếu', impact: 'Đáng chú ý', w: 62, desc: 'Tuần/Triệt tại ' + sc.oppCell.cungKey + ' → giảm bớt xung lực chiếu thẳng sang ' + c.cungKey + '.' }
    ];

    for (var ei = 0; ei < extraChecks.length; ei++) {
      var ex = extraChecks[ei];
      if (!ex.test) continue;
      pushCombo({
        id: ex.id,
        name: ex.name,
        polarity: ex.polarity,
        relation: ex.relOverride || (ex.relStar ? getStarRelation(sc, ex.relStar) : 'Tam hợp') || 'Tam hợp',
        impact: ex.impact,
        w: ex.w,
        desc: ex.desc
      });
    }

    // Sắp xếp theo trọng lượng ảnh hưởng giảm dần, chỉ giữ tối đa 12 bộ thực chất (không nhồi giả)
    found.sort(function (a, b) { return b.w - a.w; });
    var picked = found.slice(0, 12);
    return picked.map(function (it) {
      return {
        name: it.name,
        polarity: it.polarity,
        relation: it.relation,
        impact: it.impact,
        desc: it.desc
      };
    });
  }

  // =========================================================================
  // HÀM CHUYÊN BIỆT 3: buildSchoolInsights(R, idx)
  // Trả về { namphai, tvud, hiendai, buudinh, phitinh: { summary, tech }, khamthien_cutu }
  // =========================================================================
  var BUU_DINH_CORE = {
    'Tử Vi': 'Tử Vi là Đế tinh chủ định phận, sự gánh vác và khả năng quy tụ; cần có tả hữu hoặc kho tàng phò tá để khỏi rơi vào cảnh cô quân.',
    'Thiên Phủ': 'Thiên Phủ là kho tàng chủ che chở, vỗ về và giữ của; mạnh ở sự chắc chắn nhưng kỵ Không Vong làm kho rỗng.',
    'Vũ Khúc': 'Vũ Khúc là tài tinh hành động chủ tiền tệ, công trạng và sự thẳng thắn; cần Lộc Tồn giữ lâu và tránh thêm Cô Quả làm tăng nét đơn độc.',
    'Liêm Trinh': 'Liêm Trinh chủ sự thanh liêm, kỷ luật và tính bền bỉ lâu dài; gặp quyền khoa thì giữ uy nghiêm, gặp Kỵ Hình Bạch Hổ dễ sinh rắc rối cửa quan.',
    'Thiên Tướng': 'Thiên Tướng là Ấn tinh giàu tình cảm, chủ chăm sóc và hàn gắn; kỵ nhất gặp Triệt làm đứt gánh giữa chừng hoặc gặp Thiên Hình gây thương tổn.',
    'Phá Quân': 'Phá Quân chủ tháo dỡ cái cũ để dựng cái mới, cầm nắm rồi buông bỏ; ưa Tuần Triệt giữ đúng bỏ sai và rất kỵ Lộc Tồn gây thế đối kháng.',
    'Thất Sát': 'Thất Sát là tướng tinh chủ sát phạt, tranh đoạt và tính công khai; cần Hóa Khoa hoặc Tử Vi điều phối để biến dũng mãnh thành thành tựu.',
    'Tham Lang': 'Tham Lang chủ khát vọng đa ngành, tìm kiếm cơ hội và đào hoa; gặp Hỏa Linh dễ bùng phát mạnh nhưng kỵ Kình Dương sinh tranh đoạt.',
    'Thiên Cơ': 'Thiên Cơ là thiện tinh chủ mưu trí, thời cơ và sự xoay chuyển; ưa Cơ Lương Xương Khoa và kỵ Tang Môn, Tuế Phá làm gãy kế hoạch.',
    'Thiên Đồng': 'Thiên Đồng là phúc tinh chủ cộng đồng, sự hòa đồng và thay đổi nhẹ nhàng; ưa Thiên Việt, Đồng Âm sáng và kỵ Không Kiếp làm mất phúc.',
    'Thiên Lương': 'Thiên Lương là ấm tinh chủ thọ phúc, nhân đức và che chở; cần Khôi Việt hoặc Lộc Tồn kích hoạt may mắn và kỵ Thiên Mã gây phiêu bạt.',
    'Thái Âm': 'Thái Âm chủ điền tài kín đáo, cảm xúc tinh tế và nữ giới; vị trí sáng ưa Xương Khúc Khôi Việt, vị trí tối lại cần Tuần Triệt làm rạng.',
    'Thái Dương': 'Thái Dương chủ ánh sáng công khai, công danh và sự cống hiến; gặp Xương Khúc Lộc Tồn thì rạng rỡ, kỵ Hóa Kỵ Đà La che lấp.',
    'Cự Môn': 'Cự Môn chủ ngôn ngữ, sự chất vấn và cánh cửa giao tiếp; gặp Thanh Long hoặc Tuần thì lời nói có uy, kỵ nhất Hóa Kỵ Đà La gây khẩu thiệt.'
  };

  var TVUD_CAN_KY = {
    'Tử Vi': { can: ['Thiên Phủ', 'Tả Phụ', 'Hữu Bật', 'Hóa Quyền', 'Hóa Khoa', 'Thai Phụ', 'Phong Cáo'], ky: ['Triệt', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Hóa Kỵ', 'Tang Môn'] },
    'Thiên Phủ': { can: ['Lộc Tồn', 'Hóa Lộc', 'Tả Phụ', 'Hữu Bật', 'Thanh Long', 'Văn Xương'], ky: ['Triệt', 'Địa Không', 'Địa Kiếp', 'Thiên Không', 'Hóa Kỵ'] },
    'Vũ Khúc': { can: ['Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Tả Phụ', 'Văn Xương'], ky: ['Quả Tú', 'Cô Thần', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh', 'Hóa Kỵ'] },
    'Liêm Trinh': { can: ['Lộc Tồn', 'Hóa Quyền', 'Hóa Khoa', 'Tả Phụ', 'Phượng Các', 'Ân Quang'], ky: ['Bạch Hổ', 'Hóa Kỵ', 'Thiên Hình', 'Triệt', 'Địa Kiếp'] },
    'Thiên Tướng': { can: ['Hữu Bật', 'Tả Phụ', 'Lộc Tồn', 'Quốc Ấn', 'Tuần', 'Ân Quang'], ky: ['Triệt', 'Thiên Hình', 'Hóa Kỵ', 'Địa Không', 'Địa Kiếp'] },
    'Thất Sát': { can: ['Hóa Khoa', 'Tuần', 'Triệt', 'Phượng Các', 'Hóa Quyền', 'Tử Vi'], ky: ['Địa Kiếp', 'Thiên Không', 'Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Thiên Hình'] },
    'Phá Quân': { can: ['Tuần', 'Triệt', 'Đại Hao', 'Tiểu Hao', 'Phượng Các', 'Hóa Khoa'], ky: ['Lộc Tồn', 'Kình Dương', 'Địa Kiếp', 'Phi Liêm', 'Hóa Kỵ'] },
    'Tham Lang': { can: ['Hỏa Tinh', 'Linh Tinh', 'Tuần', 'Hóa Lộc', 'Lộc Tồn', 'Văn Xương'], ky: ['Địa Kiếp', 'Thiên Không', 'Kình Dương', 'Đà La', 'Hóa Kỵ'] },
    'Thiên Cơ': { can: ['Thiên Lương', 'Thái Âm', 'Tả Phụ', 'Văn Xương', 'Hóa Khoa', 'Đại Hao'], ky: ['Tang Môn', 'Thiên Hư', 'Tuế Phá', 'Hỏa Tinh', 'Địa Kiếp'] },
    'Thiên Đồng': { can: ['Thiên Việt', 'Thiên Lương', 'Thái Âm', 'Hồng Loan', 'Hóa Lộc', 'Hóa Khoa'], ky: ['Địa Không', 'Địa Kiếp', 'Thiên Hư', 'Tuế Phá', 'Linh Tinh'] },
    'Thiên Lương': { can: ['Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Hóa Khoa', 'Văn Xương', 'Thái Dương'], ky: ['Thiên Mã', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Hóa Kỵ'] },
    'Thái Âm': { can: ['Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Hóa Lộc', 'Tuần', 'Triệt'], ky: ['Hóa Kỵ', 'Thiên Diêu', 'Đà La', 'Địa Kiếp', 'Linh Tinh'] },
    'Thái Dương': { can: ['Văn Xương', 'Văn Khúc', 'Lộc Tồn', 'Thiên Khôi', 'Thiên Lương', 'Bát Tọa'], ky: ['Hóa Kỵ', 'Kình Dương', 'Đà La', 'Địa Không', 'Tang Môn'] },
    'Cự Môn': { can: ['Tuần', 'Thanh Long', 'Phượng Các', 'Thái Tuế', 'Đại Hao', 'Hóa Lộc'], ky: ['Hóa Kỵ', 'Đà La', 'Triệt', 'Lộc Tồn', 'Lưu Hà'] }
  };

  // Tuyển chọn Phú cổ Ma Thị & Đằng Sơn (Cụ Từ) đối chiếu thực tế theo sao của cung & lá số
  var PHU_CO_RULES = [
    { cond: function (sc) { return sc.tptcSet['Hóa Lộc'] && sc.tptcSet['Hóa Quyền'] && sc.tptcSet['Hóa Khoa']; }, quote: '“Khoa Quyền Lộc củng, phúc tất trùng lai”', meaning: 'ba hóa cát hội tụ đem lại phúc lộc nối tiếp, cơ hội danh tài mở rộng bền vững.' },
    { cond: function (sc) { return sc.tptcSet['Hóa Quyền'] && sc.tptcSet['Hóa Lộc']; }, quote: '“Quyền Lộc trùng phùng, Chu Bột tuế lai nhập tướng”', meaning: 'quyền chủ động đi liền tài lộc, dễ đảm nhận vị trí trụ cột có thực lực.' },
    { cond: function (sc) { return sc.tptcSet['Hóa Khoa'] && sc.tptcSet['Hóa Quyền']; }, quote: '“Khoa Quyền nhập mệnh, tuy nhàn lạc diệc hữu hiển danh”', meaning: 'vừa có tri thức vừa có uy tín chủ động nên dễ thành danh một cách ung dung.' },
    { cond: function (sc) { return sc.tptcSet['Lộc Tồn'] && sc.tptcSet['Hóa Lộc']; }, quote: '“Hoạt lộc trùng phùng, văn chương quán thế”', meaning: 'Song Lộc tương phùng giúp tài nguyên dồi dào, uy tín chuyên môn lan rộng.' },
    { cond: function (sc) { return sc.selfSet['Tử Vi'] && sc.selfSet['Thiên Phủ']; }, quote: '“Tử Phủ đồng cung tối vi phúc hậu, thiết hiềm nội trở Triệt Tuần”', meaning: 'bản chất phúc hậu, vững chãi khi giữ được thế cung thanh sạch.' },
    { cond: function (sc) { return sc.selfSet['Thiên Phủ'] && sc.selfSet['Vũ Khúc']; }, quote: '“Thiên Phủ Vũ Khúc tích ngọc đôi kim”', meaning: 'khả năng kiếm tiền và tích trữ tài sản đặc biệt chắc chắn.' },
    { cond: function (sc) { return sc.selfSet['Tả Phụ'] && sc.selfSet['Hữu Bật']; }, quote: '“Tả Hữu đồng cung thân vô hoạnh lự”', meaning: 'luôn có người phò tá đúng lúc, giảm bớt nỗi lo bất trắc.' },
    { cond: function (sc) { return sc.selfSet['Văn Xương'] && sc.selfSet['Văn Khúc']; }, quote: '“Xương Khúc nhập vị, tài danh quán thế”', meaning: 'nổi bật về văn tài, học thuật và khả năng truyền đạt tạo danh tiếng.' },
    { cond: function (sc) { return sc.tptcSet['Hóa Khoa'] && (sc.tptcSet['Văn Xương'] || sc.tptcSet['Văn Khúc']); }, quote: '“Hóa Khoa trợ thành Văn diệu, nhất giáp đề mai bảng chi vinh”', meaning: 'văn tinh gặp Khoa tinh rất lợi thi cử, bằng cấp và uy tín học vấn.' },
    { cond: function (sc) { return sc.selfSet['Thiên Mã'] && sc.cell.ts === 'Trường Sinh'; }, quote: '“Mã ngộ Trường Sinh, thanh vân đắc lộ”', meaning: 'năng động đúng thời vận giúp công danh thăng tiến thuận lợi.' },
    { cond: function (sc) { return sc.selfSet['Thiên Mã'] && (sc.selfSet['Lộc Tồn'] || sc.selfSet['Hóa Lộc']); }, quote: '“Lộc Mã sinh tài hữu lực”', meaning: 'càng đi lại, giao thương rộng càng mở ra nguồn thu đáng kể.' },
    { cond: function (sc) { return sc.selfSet['Thiên Mã'] && (sc.cell.tuan || sc.cell.triet); }, quote: '“Thiên Mã ngộ Tuần không, chung thân bôn tẩu”', meaning: 'cần chọn chiến lược đi chậm chắc, tránh vất vả thay đổi liên tục mà kém tụ.' },
    { cond: function (sc) { return sc.selfSet['Cự Môn'] && (sc.selfSet['Đà La'] || sc.selfSet['Hóa Kỵ']); }, quote: '“Cự Môn phùng Đà Kỵ tối hung”', meaning: 'cần giữ lời ăn tiếng nói chừng mực, minh bạch giấy tờ để hóa giải thị phi.' },
    { cond: function (sc) { return sc.selfSet['Thiên Phủ'] && (sc.selfSet['Địa Không'] || sc.selfSet['Thiên Không'] || sc.cell.tuan || sc.cell.triet); }, quote: '“Phủ phùng Không Sứ tài suy”', meaning: 'kho tài sản dễ hụt khi thiếu kỷ luật giữ vốn; nên ưu tiên tích lũy an toàn.' },
    { cond: function (sc) { return sc.selfSet['Tham Lang'] && (sc.selfSet['Hỏa Tinh'] || sc.selfSet['Linh Tinh']); }, quote: '“Tham Linh thủ vị miếu viên, tướng tướng chi quý”', meaning: 'khát vọng gặp sức bật mạnh mẽ giúp phát đạt lớn khi biết giữ chừng mực.' },
    { cond: function (sc) { return sc.selfSet['Thiên Cơ'] && sc.tptcSet['Thiên Lương'] && (sc.tptcSet['Văn Xương'] || sc.tptcSet['Văn Khúc']); }, quote: '“Cơ Lương sảo biến đa tài, ngộ Xương Khúc nhi đa tài mẫn tiệp”', meaning: 'mưu trí, khéo biến thông và nhanh nhạy trong chuyên môn trí tuệ.' },
    { cond: function (sc) { return sc.isVCD && sc.tptcSet['Thái Dương'] && sc.tptcSet['Thái Âm']; }, quote: '“Xuất thế vinh hoa, Nhật Nguyệt chiếu hư không chi địa”', meaning: 'cung Vô Chính Diệu đón ánh sáng Nhật Nguyệt chiếu về, dễ hưởng thuận lợi từ môi trường bên ngoài.' },
    { cond: function (sc) { return sc.selfSet['Thiên Khốc'] && sc.selfSet['Thiên Hư'] && (sc.idx === 0 || sc.idx === 6); }, quote: '“Khốc Hư Tý Ngọ đồng cung tiền bần hậu phú”', meaning: 'thuở đầu vất vả lo toan nhưng càng về sau càng vững vàng khá giả.' },
    { cond: function (sc) { return (sc.selfSet['Kình Dương'] || sc.selfSet['Đà La']) && [1, 4, 7, 10].indexOf(sc.idx) !== -1; }, quote: '“Tứ sát an tàng ư vượng địa”', meaning: 'sát tinh đắc địa đất Tứ Mộ được chế hóa thành nghị lực và tay nghề sắc bén.' },
    { cond: function (sc) { return sc.selfSet['Thất Sát'] && [0, 2, 6, 8].indexOf(sc.idx) !== -1; }, quote: '“Thất Sát Tý Ngọ Dần Thân thọ khảo”', meaning: 'Thất Sát đắc thế vững vàng, tạo bản lĩnh kiên cường và sức bền lâu dài.' },
    { cond: function (sc) { return sc.selfSet['Thiên Đồng'] && (sc.selfSet['Địa Không'] || sc.selfSet['Địa Kiếp']); }, quote: '“Thiên Đồng ngộ Kiếp Không bất cát”', meaning: 'phúc khí dễ bị hao giảm do biến cố bất ngờ, nên chọn hướng đi thận trọng.' },
    { cond: function (sc) { return sc.selfSet['Hóa Kỵ'] && (sc.cell.cungKey === 'Điền Trạch' || sc.cell.cungKey === 'Tài Bạch'); }, quote: '“Hóa Kỵ Điền Tài phản vi giai luận”', meaning: 'với chuyện tiền bạc và nhà đất, tính cẩn trọng chặt chẽ của Hóa Kỵ lại giúp giữ của bền.' },
    { cond: function (sc) { return sc.selfSet['Thiên Tướng'] && sc.cell.cungKey === 'Phu Thê'; }, quote: '“Thiên Tướng hỷ cư ư Thê vị”', meaning: 'bạn đời đoan chính, chu đáo và biết vun vén gia đình.' },
    { cond: function (sc) { return sc.selfSet['Thiên Lương'] && sc.tptcSet['Thiên Mã']; }, quote: '“Ngộ Mã Lương túng du vô yếm”', meaning: 'ưa tự do dịch chuyển, thích trải nghiệm mới và không hợp khuôn khổ quá chật.' },
    { cond: function (sc) { return sc.cell.tuan || sc.cell.triet; }, quote: '“Tuần Triệt đương đầu, thiếu niên tân khổ”', meaning: 'giai đoạn khởi đầu thường chậm và nhiều thử thách, càng về trung hậu vận càng vững vàng.' }
  ];

  // Phi Hóa sang lời văn đời thường cho bất kỳ cung nào (dùng trong phitinh.summary)
  function describePhiPlain(fromCung, hoaType, targetCung, isSelf) {
    if (hoaType === 'Lộc') {
      return isSelf
        ? ('bản thân mảng ' + fromCung + ' có sẵn sinh khí thuận lợi, dễ tự tìm thấy niềm vui và cơ hội ngay từ nội lực.')
        : ('năng lượng thuận duyên và sự quan tâm từ ' + fromCung + ' chảy mạnh sang ' + targetCung + ', mở ra cơ hội kết nối tích cực ở mảng này.');
    }
    if (hoaType === 'Quyền') {
      return isSelf
        ? ('tinh thần chủ động và sức bật tự khẳng định tại ' + fromCung + ' rất rõ, luôn muốn tự cầm lái tình hình.')
        : ('mong muốn kiểm soát, đầu tư công sức và tạo đột phá từ ' + fromCung + ' hướng thẳng về ' + targetCung + '.');
    }
    if (hoaType === 'Khoa') {
      return isSelf
        ? ('cách hành xử ở ' + fromCung + ' giữ được nét điềm đạm, thanh lịch và biết tự điều chỉnh cân bằng.')
        : ('sự ôn hòa, thiện cảm và cách giải quyết nhẹ nhàng từ ' + fromCung + ' lan tỏa sang ' + targetCung + '.');
    }
    return isSelf
      ? ('dễ tự tạo áp lực cầu toàn hoặc bận lòng nhiều ngay trong chính chuyện của ' + fromCung + ', cần học cách thả lỏng đúng lúc.')
      : ('nỗi lo toan, sự gắn bó nặng lòng hoặc điểm nghẽn cần chú ý từ ' + fromCung + ' dồn về ' + targetCung + '.');
  }

  function buildSchoolInsights(R, idx) {
    var chart = adaptR(R);
    if (!chart) {
      return {
        namphai: '',
        tvud: '',
        hiendai: '',
        buudinh: '',
        phitinh: { summary: '', tech: '' },
        khamthien_cutu: ''
      };
    }
    var mIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : chart.menhIdx;
    var sc = makeScope(chart, mIdx);
    var c = sc.cell;

    // -----------------------------------------------------------------------
    // 1. NAM PHÁI (KIEN THUC TU VIDEO 03/002, 01/024, 11/010): <= 45w
    //    Thủ vs Xung chiếu > Tam hợp; Tuần/Triệt điều chỉnh miếu-hãm & thời điểm
    // -----------------------------------------------------------------------
    var npParts = [];
    var oppChinhTxt = (sc.oppCell.chinh && sc.oppCell.chinh.length) ? sc.oppCell.chinh.join('–') : 'VCD';
    if (sc.isVCD) {
      npParts.push('Vô Chính Diệu (' + c.chi + ') mượn ' + oppChinhTxt + ' từ ' + sc.oppCell.cungKey + ' → ứng biến theo hoàn cảnh.');
    } else {
      var brightDesc = c.chinh.map(function (st) {
        var lv = BRIGHT[st] ? BRIGHT[st][c.idx] : 1;
        return st + ' (' + BRIGHT_NAME[lv] + ')';
      }).join('–');
      npParts.push('Thủ ' + brightDesc + ', xung ' + oppChinhTxt + ' (' + sc.oppCell.cungKey + ') → lực trực diện mạnh hơn tam hợp.');
    }

    var npCatHits = LUC_CAT.concat(['Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa']).filter(function (s) { return sc.tptcSet[s]; });
    var npSatHits = LUC_SAT.concat(['Hóa Kỵ', 'Thiên Hình']).filter(function (s) { return sc.tptcSet[s]; });
    if (npCatHits.length || npSatHits.length) {
      var mixLine = [];
      if (npCatHits.length) mixLine.push('Cát: ' + npCatHits.slice(0, 4).join(', '));
      if (npSatHits.length) mixLine.push('Sát: ' + npSatHits.slice(0, 3).join(', '));
      npParts.push(mixLine.join(' · ') + (c.tuan || c.triet ? (' · ' + (c.tuan ? 'Tuần' : 'Triệt') + ' điều tiết miếu–hãm và thời điểm ứng nghiệm.') : ' → thế tam hợp nâng đỡ.'));
    } else if (c.tuan || c.triet) {
      npParts.push((c.tuan ? 'Tuần' : 'Triệt') + ' thủ cung → điều tiết miếu–hãm và thời điểm ứng nghiệm.');
    }
    if (c.cungKey === 'Tật Ách') {
      if (sc.selfSet['Liêm Trinh'] && sc.selfSet['Tham Lang'] && (c.chi === 'Tỵ' || c.chi === 'Hợi')) {
        var tatGiai = ['Hóa Khoa', 'Thiên Giải', 'Địa Giải', 'Ân Quang', 'Thiên Quý', 'Thiên Y'].some(function (s) { return sc.tptcSet[s]; });
        npParts.push(tatGiai
          ? 'Cách Liêm Tham Tỵ/Hợi hãm có sao giải trợ lực → giữ nhịp khám định kỳ để hóa giải.'
          : 'Cách Liêm Tham Tỵ/Hợi hãm → dễ phát sinh bệnh mãn tính, cần tầm soát chủ động.');
      }
      var tatAux = ['Thiên Sứ', 'Thiên Thương', 'Thiên Quý', 'Thiên Y', 'Thiên Giải', 'Địa Giải'].filter(function (s) {
        return sc.selfSet[s] || sc.tptcSet[s];
      });
      if (tatAux.length) {
        npParts.push('Hội ' + tatAux.slice(0, 3).join(', ') + ' → điểm thử thách thể chất đi kèm sao y dược, giải ách ứng cứu.');
      }
    }
    var namphai = cleanText(npParts.join(' '));

    // -----------------------------------------------------------------------
    // 2. TỬ VI ỨNG DỤNG (KIEN THUC TU VIDEO 03/002, 03/007, 03/013): <= 45w
    //    Ngữ cảnh cung vị (R3) + Phản cách (Không+Sát+Cát) + Tuần(+)/Triệt(-)
    // -----------------------------------------------------------------------
    var canonTvudStar = function (s) {
      if (s === 'Tả Phù') return 'Tả Phụ';
      if (s === 'Thiên Riêu') return 'Thiên Diêu';
      return s;
    };
    var isPersonPalace = (c.cungKey === 'Phu Thê' || c.cungKey === 'Phụ Mẫu' || c.cungKey === 'Huynh Đệ' || c.cungKey === 'Tử Tức');
    var tvudParts = [];
    var leadStar = canonTvudStar(sc.effChinh[0] || '');
    var ck = TVUD_CAN_KY[leadStar];
    if (leadStar && ck) {
      var hitCan = ck.can.filter(function (rawS) {
        var s = canonTvudStar(rawS);
        if (!(sc.tptcSet[s] || sc.nhSet[s])) return false;
        if (isPersonPalace && (s === 'Tả Phụ' || s === 'Hữu Bật')) return false;
        if ((c.cungKey === 'Phu Thê' || c.cungKey === 'Phụ Mẫu' || c.cungKey === 'Mệnh') && (s === 'Tuần' || s === 'Triệt')) return false;
        if (c.cungKey === 'Tật Ách' && s === 'Lộc Tồn') return false;
        if ((c.cungKey === 'Phu Thê' || c.cungKey === 'Điền Trạch') && (s === 'Thiên Mã' || s === 'Đại Hao' || s === 'Tiểu Hao')) return false;
        return true;
      });
      var hitKy = ck.ky.filter(function (rawS) {
        var s = canonTvudStar(rawS);
        if (!sc.tptcSet[s]) return false;
        if (c.cungKey === 'Tật Ách' && (s === 'Tuần' || s === 'Triệt') && !(s === 'Triệt' && (leadStar === 'Tử Vi' || leadStar === 'Thiên Tướng'))) return false;
        if ((c.cungKey === 'Điền Trạch' || c.cungKey === 'Tài Bạch') && (s === 'Cô Thần' || s === 'Quả Tú')) return false;
        return true;
      });

      if (hitCan.length) {
        tvudParts.push(leadStar + ' gặp ' + hitCan.slice(0, 3).join(', ') + ' → đúng Cần gặp tại ' + c.cungKey + '.');
      } else {
        tvudParts.push(leadStar + ' tại ' + c.cungKey + ' chưa đủ bộ Cần gặp → tự lực phát triển.');
      }
      if (isPersonPalace && (sc.tptcSet['Tả Phụ'] || sc.tptcSet['Hữu Bật'])) {
        tvudParts.push('Tả/Hữu chiếu cung chỉ người → dễ có hai mối/hai nhánh.');
      }
      if (c.cungKey === 'Tật Ách' && sc.selfSet['Lộc Tồn']) {
        tvudParts.push('Lộc Tồn tại Tật Ách → dễ tích bệnh mãn tính.');
      }
      if ((c.cungKey === 'Điền Trạch' || c.cungKey === 'Tài Bạch') && (sc.tptcSet['Cô Thần'] || sc.tptcSet['Quả Tú'])) {
        tvudParts.push('Cô/Quả tại ' + c.cungKey + ' → chủ giữ của kín đáo.');
      }
      if (hitKy.length) {
        tvudParts.push('Kỵ gặp ' + hitKy.slice(0, 2).join(', ') + ' → dễ vướng nghẽn.');
      }
    }
    if (c.tuan || c.triet) {
      tvudParts.push((c.tuan && c.triet)
        ? 'Tuần (+) + Triệt (-) → vừa giữ khuôn trong vừa lọc sai ngoài.'
        : (c.tuan ? 'Tuần (+) → giữ ổn định nội bộ.' : 'Triệt (-) → cắt cái cũ, bộc lộ thực chất.'));
      if (c.cungKey === 'Tật Ách') {
        tvudParts.push('Ranh giới Tật Ách gặp ' + (c.tuan ? 'Tuần' : 'Triệt') + ' → kìm giữ xung lực sát tinh, chuyển nguy thành tầm soát sớm.');
      }
    }
    var tvudKK = classifyKhongKiepTier(sc, chart);
    if (tvudKK.hasKKLocal) {
      if (tvudKK.isMitigatedByPhanViKy) {
        tvudParts.push('Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa) → vay ngân hàng, sửa chữa mua bán nhiều lần mà tụ tài.');
      } else if (tvudKK.effectiveTier === 1) {
        tvudParts.push('Không Kiếp đơn thuần (Tầng 1) → ban đầu vất vả mới bền, biết Dụng sẽ dễ vay vốn ngân hàng.');
      } else if (tvudKK.effectiveTier === 2) {
        tvudParts.push('Không Kiếp + Sát + Hao (Tầng 2) → dễ hao tán, cần tránh đầu cơ nóng.');
      } else {
        tvudParts.push('Không Kiếp + Sát + Hao + Kỵ/Hình (Tầng 3) → xấu nhất, tránh làm liều hay vướng pháp lý.');
      }
    } else if (hasAny(sc.selfSet, ['Địa Không', 'Địa Kiếp']) && hasAny(sc.selfSet, LUC_SAT) && hasAny(sc.tptcSet, LUC_CAT)) {
      tvudParts.push('Phản cách Không + Sát + Cát → thành bại đột biến, tránh chủ quan.');
    }
    var lhPairs = detectLucHoiPairs(chart, mIdx);
    if (lhPairs.length) {
      tvudParts.push(lhPairs[0].meaning);
    }
    var tvud = cleanText(tvudParts.join(' '));

    // -----------------------------------------------------------------------
    // 3. TỬ VI HIỆN ĐẠI: <= 25w (chỉ bộ sao ứng nghiệm trực tiếp)
    // -----------------------------------------------------------------------
    var hdHits = [];
    var hdCatalog = [
      { tokens: ['Lộc Tồn', 'Tướng Quân', 'Quốc Ấn'], txt: 'Lộc – Tướng – Ấn → đủ tài, quyền, danh vị quản lý.' },
      { tokens: ['Phục Binh', 'Thiên Hình', 'Tướng Quân', 'Quốc Ấn'], txt: 'Binh – Hình – Tướng – Ấn → hợp kỷ luật, pháp chế, điều hành.' },
      { tokens: ['Hóa Lộc', 'Đại Hao'], txt: 'Đại Lộc (Hóa Lộc – Đại Hao) → tiền xoay vòng lớn, hợp thương mại/BĐS.' },
      { tokens: ['Hồng Loan|Đào Hoa', 'Ân Quang', 'Thiên Quý', 'Thiên Quan|Thiên Phúc'], txt: 'Đại Hồng Ân → có quý nhân cứu giải khi gặp sự cố.' },
      { tokens: ['Thái Tuế', 'Bạch Hổ', 'Quan Phủ|Quan Phù', 'Văn Xương|Văn Khúc'], txt: 'Tuế Hổ Phù + Xương Khúc → sắc bén ngôn từ, lợi luật/giảng dạy.' },
      { tokens: ['Văn Xương|Văn Khúc', 'Hóa Khoa', 'Thiên Khôi|Thiên Việt'], txt: 'Xương/Khúc – Khoa – Khôi/Việt → bằng cấp, uy tín chuyên môn.' },
      { tokens: ['Đào Hoa|Phi Liêm', 'Thiên Việt', 'Lưu Hà'], txt: 'Bộ Xuất ngoại → có duyên đi xa, hợp tác quốc tế.' },
      { tokens: ['Thái Âm', 'Linh Tinh', 'Hóa Kỵ'], txt: 'Âm – Linh – Kỵ → trực giác nhạy, tránh tự áp lực.' },
      { tokens: ['Thiên Khôi', 'Phục Binh'], txt: 'Khôi – Phục → dễ nối lại việc cũ hoặc duyên xưa.' },
      { tokens: ['Kình Dương', 'Thiên Hình', 'Hóa Kỵ'], txt: 'Kình – Hình – Kỵ → siết chặt hợp đồng, pháp lý và an toàn.' },
      { tokens: ['Cự Môn', 'Hóa Kỵ'], txt: 'Cự – Kỵ → dễ tranh luận thị phi, cần nói năng minh bạch.' },
      { tokens: ['Đào Hoa', 'Địa Kiếp'], txt: 'Đào Hoa – Địa Kiếp → giữ ranh giới tình cảm rõ ràng.' },
      { tokens: ['Tuế Phá', 'Thiên Hư'], txt: 'Tuế Phá – Thiên Hư → tránh hụt hơi hoặc vỡ kế hoạch.' },
      { tokens: ['Thiên Cơ', 'Kình Dương|Đà La'], txt: 'Thiên Cơ – Kình/Đà → nhạy kỹ thuật nhưng tránh vội.' },
      { tokens: ['Lộc Tồn', 'Bác Sĩ'], txt: 'Lộc – Bác Sĩ → lợi y dược, tư vấn chuyên sâu.' }
    ];
    for (var hi = 0; hi < hdCatalog.length; hi++) {
      if (matchTokenSet(sc.tptcSet, hdCatalog[hi].tokens)) {
        hdHits.push(hdCatalog[hi].txt);
        break;
      }
    }
    var dMT = m12(chart.thanIdx - chart.menhIdx);
    if (!hdHits.length && (dMT === 2 || dMT === 10)) {
      var omIdx = dMT === 2 ? m12(chart.menhIdx + 1) : m12(chart.thanIdx + 1);
      if (omIdx === mIdx || mIdx === chart.menhIdx) {
        hdHits.push('Mệnh–Thân ôm ' + chart.cells[omIdx].cungKey + ' (' + CHI[omIdx] + ') → tâm sức đời người quy về trục này.');
      }
    }
    if (!hdHits.length) {
      var grpTxt = hasAny(sc.tptcSet, ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'])
        ? 'Tử Phủ Vũ Tướng Liêm → thiên quản trị, kỷ luật, tích lũy bền.'
        : (hasAny(sc.tptcSet, ['Thất Sát', 'Phá Quân', 'Tham Lang'])
          ? 'Sát Phá Tham → hành động quyết liệt, ưa đổi mới.'
          : 'Cơ Nguyệt Đồng Lương / Cự Nhật → mạnh phân tích, giáo dục, dịch vụ.');
      hdHits.push(grpTxt);
    }
    if (c.cungKey === 'Tật Ách' && leadStar && STAR_ORGAN_MAP[leadStar]) {
      hdHits.push('Trọng tâm tầm soát: ' + STAR_ORGAN_MAP[leadStar] + '.');
    }
    var hiendai = cleanText(hdHits.join(' '));

    // -----------------------------------------------------------------------
    // 4. TỪ ĐIỂN BỬU ĐÌNH: <= 40w (triết tự cốt lõi + Nội bộ vs Đối tác)
    // -----------------------------------------------------------------------
    var bdParts = [];
    if (leadStar && BUU_DINH_CORE[leadStar]) {
      // Rút gọn câu triết tự Bửu Đình lấy mệnh đề đầu để đảm bảo <= 40w
      var coreShort = BUU_DINH_CORE[leadStar].split(';')[0];
      bdParts.push(coreShort + '.');
    }
    if (c.cungKey === 'Tật Ách' && sc.effChinh[1] && BUU_DINH_CORE[sc.effChinh[1]]) {
      bdParts.push(BUU_DINH_CORE[sc.effChinh[1]].split(';')[0] + '.');
    }
    var localPhu = (c.phu || []).filter(function (s) {
      return ['Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Thiên Mã', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Đào Hoa', 'Hồng Loan', 'Thái Tuế', 'Bạch Hổ', 'Tang Môn'].indexOf(s) !== -1;
    });
    bdParts.push('Nội bộ ' + c.cungKey + (localPhu.length ? (' (' + localPhu.slice(0, 3).join(', ') + ')') : ' (thanh sạch)') + ' · Đối tác ' + sc.oppCell.cungKey + ' (' + oppChinhTxt + ').');
    var buudinh = cleanText(bdParts.join(' '));

    // -----------------------------------------------------------------------
    // 5. PHI TINH LƯƠNG PHÁI (KIEN THUC TU VIDEO 06/022, 07/001, 08/003): summary <= 75w
    //    Nhấn mạnh Tam Tượng Nhất Thể / Xuyến Liên, Phi Kỵ xung > Kỵ thủ, Tự Hóa xuất (ly tâm)
    // -----------------------------------------------------------------------
    var phiList = getPhiList(chart, mIdx);
    var pLoc = phiList[0];
    var pQuyen = phiList[1];
    var pKhoa = phiList[2];
    var pKy = phiList[3];

    var ptSummaryParts = [];
    if (pLoc && pQuyen && pKhoa && pKy) {
      ptSummaryParts.push('Phi Lộc → ' + (pLoc.isSelf ? 'tự sinh tại chỗ' : pLoc.targetCung + ' (thuận duyên)') +
        '; Quyền → ' + (pQuyen.isSelf ? 'tự chủ tại chỗ' : pQuyen.targetCung + ' (dồn lực)') +
        '; Khoa → ' + (pKhoa.isSelf ? 'tự điều tiết' : pKhoa.targetCung + ' (cân bằng)') + '.');
      ptSummaryParts.push('Kỵ → ' + (pKy.isSelf ? 'tự áp lực tại chỗ' : (pKy.targetCung + ' (điểm nghẽn; xung nặng hơn thủ)')) + '.');
      if (pLoc.to === pKy.to || pLoc.to === m12(pKy.to + 6)) {
        ptSummaryParts.push('Lộc–Kỵ đồng trục → Tam Tượng tụ biến.');
      }
    }
    if (c.tuHoa && c.tuHoa.length) {
      var hasSelfKy = c.tuHoa.some(function (x) { return x.type === 'Kỵ' || x.code === 'D'; });
      var hasHoldLoc = !!(sc.selfSet['Hóa Lộc'] || sc.selfSet['Lộc Tồn'] || sc.selfSet['Hóa Quyền']);
      ptSummaryParts.push(hasSelfKy
        ? (hasHoldLoc ? 'Tự hóa xuất Kỵ (ly tâm) được Lộc/Quyền tại chỗ giữ lại phần nào.' : 'Tự hóa xuất Kỵ (ly tâm) → dễ tiêu tán tượng khi thiếu Lộc/Quyền giữ lại.')
        : 'Tự hóa xuất → năng lượng bộc phát nhanh ra ngoài.');
    }
    if (c.huongTam && c.huongTam.length) {
      ptSummaryParts.push('Hướng tâm từ đối cung ' + sc.oppCell.cungKey + ' → ngoại cảnh kích hoạt mạnh khi nhập vận.');
    }
    if (c.cungKey === 'Tật Ách' && pLoc && pKy) {
      ptSummaryParts.push('Mạch Tật–Mệnh–Phúc: Lộc dẫn sinh khí về ' + pLoc.targetCung + ', Kỵ dồn áp lực về ' + pKy.targetCung + ' → giữ nhịp nghỉ ngơi và tránh lao lực.');
    }

    var techArrows = phiList.map(function (p) {
      return 'Phi ' + p.type + ' (' + p.star + ') → ' + p.targetCung + ' (' + p.targetChi + ')' + (p.isSelf ? ' [Tự hóa]' : '');
    });
    var locSide = pLoc ? (NGA_CUNG.indexOf(pLoc.targetCung) !== -1 ? 'cung nội bộ' : 'cung ngoại biên') : '';
    var kySide = pKy ? (NGA_CUNG.indexOf(pKy.targetCung) !== -1 ? 'cung nội bộ' : 'cung ngoại biên') : '';
    var tuHoaTech = (c.tuHoa && c.tuHoa.length)
      ? ('Tự hóa xuất: ' + c.tuHoa.map(function (x) { return x.star + ' Hóa ' + x.type; }).join(', ') + '.')
      : 'Tự hóa xuất: không.';
    var huongTamTech = (c.huongTam && c.huongTam.length)
      ? ('Hướng tâm từ ' + sc.oppCell.cungKey + ': ' + c.huongTam.map(function (x) { return x.star + ' Hóa ' + x.type; }).join(', ') + '.')
      : 'Hướng tâm: không.';

    var phitinh = {
      summary: cleanText(ptSummaryParts.join(' ')),
      tech: cleanText(
        'Can ' + (c.can || '—') + ' ' + c.chi + ' (' + c.cungKey + '): ' +
        (techArrows.length ? techArrows.join(' · ') + '. ' : '') +
        (locSide && kySide ? ('Tượng Lộc nhập ' + locSide + ', Kỵ nhập ' + kySide + '. ') : '') +
        tuHoaTech + ' ' + huongTamTech
      )
    };

    // -----------------------------------------------------------------------
    // 6. KHÂM THIÊN TỨ HÓA & CỤ TỪ (KIEN THUC TU VIDEO 09/003, 09/006, 12/004): <= 55w
    //    Thể–Dụng–Lai Nhân, Pháp Tượng, Nam/Nữ tinh, Nhất Lục Cộng Tông (1–6)
    // -----------------------------------------------------------------------
    var ktParts = [];
    if (c.isLaiNhan) {
      ktParts.push('Lai Nhân Cung (' + c.can + ' ' + c.chi + ') → gốc nhân duyên toàn bàn.');
    }

    var nienHits = [];
    ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].forEach(function (hStar) {
      if (sc.selfSet[hStar]) nienHits.push(hStar + ' (thủ)');
      else if (sc.oppSet[hStar]) nienHits.push(hStar + ' (chiếu)');
    });
    if (nienHits.length) {
      ktParts.push('Niên Hóa (Thể): ' + nienHits.join(', ') + '.');
    }

    var namTinhList = [];
    var nuTinhList = [];
    (c.chinh || []).concat(c.phu || []).forEach(function (st) {
      if (KHAM_THIEN_GENDER[st] === 'Nam tinh' && namTinhList.indexOf(st) === -1) namTinhList.push(st);
      if (KHAM_THIEN_GENDER[st] === 'Nữ tinh' && nuTinhList.indexOf(st) === -1) nuTinhList.push(st);
    });
    if (namTinhList.length && nuTinhList.length) {
      ktParts.push('Nam tinh (' + namTinhList.slice(0, 2).join(', ') + ') + Nữ tinh (' + nuTinhList.slice(0, 2).join(', ') + ') → Âm Dương giao hòa.');
    } else if (namTinhList.length) {
      ktParts.push('Thuần Nam tinh (' + namTinhList.slice(0, 2).join(', ') + ') → thiên chủ động, lý trí.');
    } else if (nuTinhList.length) {
      ktParts.push('Thuần Nữ tinh (' + nuTinhList.slice(0, 2).join(', ') + ') → thiên tinh tế, bền bỉ.');
    }

    if (pLoc && pKy) {
      var loc16 = chart.cells[m12(pLoc.to - 1)];
      var ky16 = chart.cells[m12(pKy.to - 1)];
      ktParts.push('Nhất Lục (1–6): Lộc qua ' + pLoc.targetCung + '/' + loc16.cungKey + '; Kỵ qua ' + pKy.targetCung + '/' + ky16.cungKey + '.');
    }

    var matchedPhu = [];
    for (var pi = 0; pi < PHU_CO_RULES.length; pi++) {
      if (PHU_CO_RULES[pi].cond(sc)) {
        matchedPhu.push(PHU_CO_RULES[pi].quote + ' → ' + PHU_CO_RULES[pi].meaning);
        break;
      }
    }
    if (matchedPhu.length) {
      ktParts.push(matchedPhu[0]);
    }
    if (c.cungKey === 'Tật Ách' && KHAM_THIEN_BODY_CHI[c.idx]) {
      ktParts.push('Tạng phủ (' + c.chi + '): ' + KHAM_THIEN_BODY_CHI[c.idx] + '; trục 1–6 Tật–Phụ Mẫu phản ánh thể trạng di truyền.');
    }

    var khamthien_cutu = cleanText(ktParts.join(' '));

    return {
      namphai: namphai,
      tvud: tvud,
      hiendai: hiendai,
      buudinh: buudinh,
      phitinh: phitinh,
      khamthien_cutu: khamthien_cutu
    };
  }

  // =========================================================================
  // HÀM CHUYÊN BIỆT 4: buildNhomBInsights(R, idx)
  // Tinh lọc điểm đắt giá từ Phi Tinh Lương Phái & Khâm Thiên Tứ Hóa cho NHÓM B
  // (bỏ hoàn toàn Nhóm C 6 phái, chỉ nêu dữ kiện thực có trên lá số R)
  // =========================================================================
  function buildNhomBInsights(R, idx) {
    var chart = adaptR(R);
    if (!chart) {
      return { luongPhai: '', khamThien: '', phiTinhTech: '', items: [] };
    }
    var mIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : chart.menhIdx;
    var sc = makeScope(chart, mIdx);
    var c = sc.cell;
    var oppIdx = sc.oppCell.idx;

    var phiList = getPhiList(chart, mIdx);
    var pLoc = phiList[0];
    var pQuyen = phiList[1];
    var pKhoa = phiList[2];
    var pKy = phiList[3];

    // 1. PHI TINH LƯƠNG PHÁI: Giao dịch Phi Hóa 2 chiều, Song Kỵ Xung, Tam Tượng, Tự Hóa / Hướng Tâm
    var incomingLoc = [];
    var incomingKhoa = [];
    var incomingKy = [];
    var clashKy = [];
    for (var ci = 0; ci < 12; ci++) {
      if (ci === mIdx) continue;
      var srcCell = chart.cells[ci];
      var srcPhi = getPhiList(chart, ci);
      if (!srcPhi.length) continue;
      if (srcPhi[0].to === mIdx) incomingLoc.push(srcCell.cungKey);
      if (srcPhi[2].to === mIdx) incomingKhoa.push(srcCell.cungKey);
      if (srcPhi[3].to === mIdx) incomingKy.push(srcCell.cungKey);
      else if (srcPhi[3].to === oppIdx) clashKy.push(srcCell.cungKey);
    }

    var nienKyAtOpp = !!sc.oppSet['Hóa Kỵ'];
    var oppPhi = getPhiList(chart, oppIdx);
    var oppPhiKyToSelf = !!(oppPhi[3] && oppPhi[3].to === mIdx);
    var selfTuKy = !!(c.tuHoa && c.tuHoa.some(function (x) { return x.type === 'Kỵ' || x.code === 'D'; }));
    var hasSongKyXung = (clashKy.length >= 2) || (oppPhiKyToSelf && (clashKy.length >= 1 || nienKyAtOpp || selfTuKy));

    var lpParts = [];
    if (pLoc && pKy) {
      var locInInner = NGA_CUNG.indexOf(pLoc.targetCung) !== -1;
      if (pLoc.isSelf) {
        lpParts.push('Bản cung tự sinh Hóa Lộc (' + pLoc.star + '), tạo sẵn động lực thuận lợi từ nội tại nhưng cần kỷ luật giữ thành quả lâu dài.');
      } else {
        lpParts.push('Mạch thuận duyên từ ' + c.cungKey + ' (qua ' + pLoc.star + ') hướng tới ' + pLoc.targetCung + (locInInner ? ', trực tiếp bồi đắp nền tảng cá nhân.' : ', mở cơ hội qua kết nối đối ngoại.'));
      }

      if (pLoc.to === pKy.to || pLoc.to === m12(pKy.to + 6)) {
        lpParts.push('Lộc và Kỵ cùng quy tụ trên trục ' + pLoc.targetCung + ' (thành quả và nỗi bận tâm gắn chặt vào cùng một mảng).');
      }

      // Kiểm tra Xuyến liên hồi ứng 2 chiều (cung nhận Lộc cũng phi Lộc/Khoa về lại bản cung)
      var locDestPhi = (!pLoc.isSelf) ? getPhiList(chart, pLoc.to) : [];
      if (locDestPhi.length && (locDestPhi[0].to === mIdx || locDestPhi[2].to === mIdx)) {
        lpParts.push('Có mạch hồi ứng hai chiều giữa ' + c.cungKey + ' và ' + pLoc.targetCung + ', giúp công sức bỏ ra dễ khép vòng thành quả.');
      }
    }

    if (hasSongKyXung && clashKy.length) {
      lpParts.push('Lưu ý thế Song Kỵ xung từ ' + clashKy.slice(0, 3).join(', ') + ' dội qua đối cung ' + sc.oppCell.cungKey + ' (lực xung chiếu nặng hơn Kỵ thủ tại chỗ, cần giữ chắc phương án dự phòng).');
    } else if (clashKy.length) {
      lpParts.push('Cung ' + clashKy.slice(0, 2).join(', ') + ' đưa áp lực xung chiếu qua ' + sc.oppCell.cungKey + ', nhắc giữ chừng mực trước biến động bên ngoài.');
    } else if (incomingKy.length) {
      lpParts.push('Nhận sự gắn bó và gửi gắm trách nhiệm từ ' + incomingKy.slice(0, 2).join(', ') + ' đổ về.');
    }

    if (incomingLoc.length) {
      lpParts.push('Được ' + incomingLoc.slice(0, 3).join(', ') + ' chủ động đưa cơ hội thuận lợi vào ' + c.cungKey + '.');
    }

    if (c.tuHoa && c.tuHoa.length) {
      var hasSelfLoc = c.tuHoa.some(function (x) { return x.type === 'Lộc' || x.code === 'A'; });
      var hasSelfQuyen = c.tuHoa.some(function (x) { return x.type === 'Quyền' || x.code === 'B'; });
      var hasSelfKhoa = c.tuHoa.some(function (x) { return x.type === 'Khoa' || x.code === 'C'; });
      if (selfTuKy) {
        lpParts.push('Có Tự Hóa Kỵ ly tâm tại bản cung: dễ tự tạo áp lực hoặc làm tiêu tán thành quả, cần kỷ luật giữ nhịp ổn định.');
      } else if (c.cungKey === 'Tật Ách' && hasSelfLoc) {
        lpParts.push('Tật Ách có Tự Hóa Lộc: thân thể ưa thoải mái, cần chủ động duy trì lịch vận động và khám định kỳ.');
      } else if (hasSelfKhoa) {
        lpParts.push('Có Tự Hóa Khoa tại bản cung: biết tự điều chỉnh bình tĩnh, giải quyết vấn đề bằng chuyên môn và giữ chừng mực.');
      } else if (hasSelfQuyen) {
        lpParts.push('Có Tự Hóa Quyền tại bản cung: chủ động dồn sức khẳng định năng lực và làm chủ hành vi.');
      } else if (hasSelfLoc && !(pLoc && pLoc.isSelf)) {
        lpParts.push('Có Tự Hóa Lộc tại bản cung: tự tạo cơ hội thuận lợi, nên có kế hoạch tích lũy dài hạn.');
      }
    }
    if (c.huongTam && c.huongTam.length) {
      var htTypes = c.huongTam.map(function (x) { return 'Hóa ' + x.type; }).join(', ');
      var hasHtKy = c.huongTam.some(function (x) { return x.type === 'Kỵ' || x.code === 'D'; });
      lpParts.push('Có lực Hướng tâm (' + htTypes + ') từ đối cung ' + sc.oppCell.cungKey + (hasHtKy ? ' dồn áp lực kích hoạt khi gặp vận.' : ' chủ động tiếp sức cho ' + c.cungKey + '.'));
    }

    if (c.cungKey === 'Tật Ách') {
      if (sc.selfSet['Hóa Khoa'] || incomingKhoa.length) {
        lpParts.push('Hóa Khoa hội về Tật Ách giúp gặp thầy thuốc hợp và tăng sức phục hồi.');
      }
      if (sc.selfSet['Hóa Lộc'] && clashKy.length) {
        lpParts.push('Tại Tật Ách vừa có Lộc vừa chịu Kỵ xung từ ' + clashKy[0] + ': cần tầm soát sức khỏe sớm khi chuyển đại vận.');
      }
    }

    var techArrows = phiList.map(function (p) {
      return 'Phi ' + p.type + ' (' + p.star + ') → ' + p.targetCung + ' (' + p.targetChi + ')' + (p.isSelf ? ' [Tự hóa]' : '');
    });
    var phiTinhTech = cleanText(
      'Can ' + (c.can || '') + ' ' + c.chi + ' (' + c.cungKey + '): ' +
      (techArrows.length ? techArrows.join(' · ') : '') +
      (c.tuHoa && c.tuHoa.length ? (' · Tự hóa: ' + c.tuHoa.map(function (x) { return x.star + ' (' + x.type + ')'; }).join(', ')) : '') +
      (c.huongTam && c.huongTam.length ? (' · Hướng tâm từ ' + sc.oppCell.cungKey + ': ' + c.huongTam.map(function (x) { return x.star + ' (' + x.type + ')'; }).join(', ')) : '')
    );

    // 2. KHÂM THIÊN TỨ HÓA: Lai Nhân, Thể–Dụng (Niên Hóa + Tự Hóa), Đồng Tổ, Âm Dương Nam/Nữ tinh, Nhất Lục (1–6)
    var ktParts = [];
    var laiNhanCell = null;
    for (var li = 0; li < 12; li++) {
      if (chart.cells[li] && chart.cells[li].isLaiNhan) {
        laiNhanCell = chart.cells[li];
        break;
      }
    }
    if (c.isLaiNhan) {
      ktParts.push('Lai Nhân Cung đóng tại ' + c.cungKey + ' (' + c.can + ' ' + c.chi + ') — gốc nhân duyên và trọng tâm nghiệp lực toàn lá số.');
    } else if (laiNhanCell && pLoc && pKy && (pLoc.to === laiNhanCell.idx || pKy.to === laiNhanCell.idx)) {
      var lnLink = pLoc.to === laiNhanCell.idx ? 'Hóa Lộc' : 'Hóa Kỵ';
      ktParts.push('Kết nối trực tiếp với Lai Nhân Cung (' + laiNhanCell.cungKey + ') qua ' + lnLink + ', mang tính định hướng nhân duyên rõ rệt.');
    }

    // Niên Hóa tọa thủ / đối chiếu & Đồng Tổ
    var nienLocIdx = -1, nienQuyenIdx = -1, nienKhoaIdx = -1, nienKyIdx = -1;
    for (var ni = 0; ni < 12; ni++) {
      var nArr = chart.cells[ni].phu || [];
      if (nArr.indexOf('Hóa Lộc') !== -1) nienLocIdx = ni;
      if (nArr.indexOf('Hóa Quyền') !== -1) nienQuyenIdx = ni;
      if (nArr.indexOf('Hóa Khoa') !== -1) nienKhoaIdx = ni;
      if (nArr.indexOf('Hóa Kỵ') !== -1) nienKyIdx = ni;
    }
    var nienHere = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].filter(function (hs) { return !!sc.selfSet[hs]; });
    var nienOpp = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].filter(function (hs) { return !!sc.oppSet[hs]; });
    if (nienHere.length) {
      var theDungNote = (c.tuHoa && c.tuHoa.length)
        ? ' (gặp Tự Hóa tại chỗ tạo thế Thể–Dụng giao nhau, dễ biến chuyển rõ qua các vận)'
        : '';
      ktParts.push('Tọa thủ Tứ Hóa năm sinh (' + nienHere.join(', ') + ')' + theDungNote + '.');
    } else if (nienOpp.length) {
      ktParts.push('Đối cung ' + sc.oppCell.cungKey + ' chiếu ' + nienOpp.join(', ') + ' năm sinh sang ' + c.cungKey + '.');
    }
    if (!nienHere.length && c.tuHoa && c.tuHoa.length) {
      var ktSelfTxt = c.tuHoa.map(function (x) { return 'Tự Hóa ' + x.type + ' (' + x.star + ')'; }).join(', ');
      ktParts.push('Phát sinh ' + ktSelfTxt + (selfTuKy ? ' (ly tâm dễ tiêu tán tượng, cần kỷ luật giữ bền).' : ' giúp chủ động điều tiết khí tượng cung.'));
    }
    if (nienLocIdx >= 0 && nienKyIdx >= 0 && (nienLocIdx === nienKyIdx || nienLocIdx === m12(nienKyIdx + 6)) && (nienLocIdx === mIdx || nienLocIdx === oppIdx)) {
      ktParts.push('Trục này mang thế Đồng Tổ Lộc–Kỵ (cơ hội và thử thách đi song hành, càng chủ động minh bạch càng tụ phúc).');
    } else if (nienQuyenIdx >= 0 && nienKhoaIdx >= 0 && (nienQuyenIdx === nienKhoaIdx || nienQuyenIdx === m12(nienKhoaIdx + 6)) && (nienQuyenIdx === mIdx || nienQuyenIdx === oppIdx)) {
      ktParts.push('Trục này mang thế Đồng Tổ Quyền–Khoa (uy tín chuyên môn và quyền chủ động bổ trợ chặt cho nhau).');
    }

    // Âm Dương Nam tinh / Nữ tinh cho Mệnh và 5 cung Lục Thân
    var isLucThanOrMenh = ['Mệnh', 'Phụ Mẫu', 'Huynh Đệ', 'Phu Thê', 'Tử Tức', 'Nô Bộc'].indexOf(c.cungKey) !== -1;
    if (isLucThanOrMenh) {
      var namList = [], nuList = [];
      (c.chinh || []).concat(c.phu || []).forEach(function (st) {
        if (KHAM_THIEN_GENDER[st] === 'Nam tinh' && namList.indexOf(st) === -1) namList.push(st);
        if (KHAM_THIEN_GENDER[st] === 'Nữ tinh' && nuList.indexOf(st) === -1) nuList.push(st);
      });
      if (namList.length && nuList.length) {
        ktParts.push('Âm Dương giao hòa với Nam tinh (' + namList.slice(0, 2).join(', ') + ') cùng Nữ tinh (' + nuList.slice(0, 2).join(', ') + '), giúp cách ứng xử cân bằng.');
      } else if (namList.length >= 2) {
        ktParts.push('Thuần Nam tinh (' + namList.slice(0, 2).join(', ') + '): thiên về chủ động, trực tính và quyết đoán.');
      } else if (nuList.length >= 2) {
        ktParts.push('Thuần Nữ tinh (' + nuList.slice(0, 2).join(', ') + '): thiên về tinh tế, bền bỉ và kín đáo nội tâm.');
      }
    }

    // Nhất Lục Cộng Tông (1–6: ±5 cung) — chỉ xuất khi có liên kết Phi Hóa thực sự hoặc ở Tật Ách
    var fwd6 = chart.cells[m12(mIdx + 5)];
    var bwd6 = chart.cells[m12(mIdx - 5)];
    var nhatLucLinks = [];
    if (pLoc && (pLoc.to === fwd6.idx || pLoc.to === bwd6.idx)) {
      nhatLucLinks.push('Hóa Lộc nối trục 1–6 tới ' + pLoc.targetCung);
    }
    if (pKy && (pKy.to === fwd6.idx || pKy.to === bwd6.idx)) {
      nhatLucLinks.push('Hóa Kỵ nối trục 1–6 tới ' + pKy.targetCung);
    }
    if (nhatLucLinks.length) {
      ktParts.push('Nhất Lục Cộng Tông (1–6): ' + nhatLucLinks.join('; ') + ', cho thấy nhân quả giữa nền tảng và ứng dụng thực tế.');
    }
    if (c.cungKey === 'Tật Ách' && KHAM_THIEN_BODY_CHI[c.idx]) {
      ktParts.push('Tạng phủ theo chi ' + c.chi + ': ' + KHAM_THIEN_BODY_CHI[c.idx] + ', liên thông di truyền với Phụ Mẫu.');
    }

    // Bổ sung tối đa 1 câu phú cổ đặc trưng thực sự khớp (bỏ qua rule cuối quá chung chung)
    if (ktParts.length < 2) {
      for (var pi = 0; pi < PHU_CO_RULES.length - 1; pi++) {
        if (PHU_CO_RULES[pi].cond(sc)) {
          ktParts.push(PHU_CO_RULES[pi].quote + ' → ' + PHU_CO_RULES[pi].meaning);
          break;
        }
      }
    }
    if (!ktParts.length) {
      ktParts.push('Tứ Hóa năm sinh không xung kích trực diện tại ' + c.cungKey + '; giữ nhịp ổn định theo cục diện trục ' + c.cungKey + ' – ' + sc.oppCell.cungKey + '.');
    }

    var lpText = cleanText(lpParts.join(' '));
    var ktText = cleanText(ktParts.join(' '));
    var items = [
      { key: 'phitinh_luongphai', label: 'Phi Tinh Lương Phái — Mạch khí & Xuyến liên', text: lpText, tech: phiTinhTech },
      { key: 'khamthien_tuhoa', label: 'Khâm Thiên Tứ Hóa — Thể Dụng & Nhân duyên', text: ktText }
    ];
    return {
      luongPhai: lpText,
      khamThien: ktText,
      phiTinhTech: phiTinhTech,
      items: items
    };
  }

  // =========================================================================
  // MỞ RỘNG 12 CUNG: NHÓM A & NHÓM B (PHI TINH LƯƠNG PHÁI & KHÂM THIÊN TỨ HÓA)
  // =========================================================================
  function getPalaceEnrichment(R, idx, sig) {
    var chart = adaptR(R);
    if (!chart) return null;
    var mIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : 0;
    var sc = makeScope(chart, mIdx);
    var c = sc.cell;
    var subjectName = getSubjectName(chart.raw);
    var nhiHopIdx = getNhiHopIdx(mIdx);
    var lucHoiPairs = detectLucHoiPairs(chart, mIdx);
    var tiepGiap = getTiepGiapIdx(mIdx);
    var cKey = c.cungKey;

    var hHere = getCungHanhKey(mIdx);
    var hNh = getCungHanhKey(nhiHopIdx);
    var nhSyncNote = (SINH_MAP[hNh] === hHere || SINH_MAP[hHere] === hNh)
      ? ' Hai cung có ngũ hành tương sinh (' + HANH_LABEL[hHere] + ' - ' + HANH_LABEL[hNh] + ') giúp sự hỗ trợ Nhị hợp thêm bền chặt.'
      : '';

    var nhomAExtra = [];
    if (cKey === 'Phụ Mẫu') {
      var caoPhuHits = ['Thai Phụ', 'Phong Cáo'].filter(function (s) { return !!sc.tptcSet[s]; });
      var vanKhoaPm = ['Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Thiên Khôi', 'Thiên Việt'].filter(function (s) { return !!sc.tptcSet[s]; });
      var hasQsht = detectSyndromes(chart).some(function (a) { return a.code === 'QSHT'; });
      var pmGiapParts = ['Phụ Mẫu tiếp giáp Mệnh và nhị hợp trực tiếp với ' + sc.nhCell.cungKey + ' (' + sc.nhCell.chi + ').'];
      if (caoPhuHits.length) {
        pmGiapParts.push('Có ' + caoPhuHits.join(' và ') + ' hội chiếu: thuận lợi cho danh dự, học vấn và uy tín cha mẹ.');
      }
      if (hasQsht) {
        pmGiapParts.push('Ghi nhận dấu hiệu Quế Sứ Hoa Thương trên trục Xương Khúc, cần giữ nhịp sinh hoạt điều độ.');
      } else if (vanKhoaPm.length) {
        pmGiapParts.push('Hội ' + vanKhoaPm.slice(0, 3).join(', ') + ': tạo nền học vấn, nề nếp và sự nâng đỡ từ bậc đi trước.');
      }
      nhomAExtra.push({
        label: 'Thế cha mẹ & Giáp cung Mệnh',
        text: pmGiapParts.join(' ')
      });

      var hasTrietMenhPm = !!(c.triet || (chart.cells[chart.menhIdx] && chart.cells[chart.menhIdx].triet));
      var pmInheritTxt = '';
      if (sc.tptcSet['Vũ Khúc'] && sc.tptcSet['Thiên Phủ'] && sc.tptcSet['Lộc Tồn']) {
        pmInheritTxt = 'Có Vũ Phủ Lộc Tồn: thuận lợi nhận hỗ trợ hoặc thừa kế điền sản gia đình.';
      } else if (hasTrietMenhPm) {
        pmInheritTxt = 'Triệt án ngữ trục Mệnh – Phụ Mẫu: sớm tự lập, tự gây dựng thay vì dựa dẫm vào nguồn lực sẵn có.';
      } else if (c.tuan) {
        pmInheritTxt = 'Tuần đóng tại Phụ Mẫu: sự hỗ trợ từ gia đình mang tính kín đáo, bản thân tự lập từng bước vững chắc.';
      } else {
        var pmSupport = ['Thiên Phủ', 'Lộc Tồn', 'Hóa Lộc', 'Ân Quang', 'Thiên Quý'].filter(function (s) { return !!sc.selfSet[s]; });
        pmInheritTxt = pmSupport.length
          ? ('Phụ Mẫu có ' + pmSupport.join(', ') + ': gia đình có nền tảng nâng đỡ và tạo điểm tựa ban đầu.')
          : ('Trục Mệnh – Phụ Mẫu thông suốt, nguồn lực tích lũy chủ yếu dựa vào nỗ lực tự thân và sự đồng thuận gia đình.');
      }
      nhomAExtra.push({
        label: 'Khả năng thừa kế và Hỗ trợ từ gia đình',
        text: pmInheritTxt
      });
    } else if (cKey === 'Phúc Đức') {
      var phucVcdTxt = '';
      if (sc.isVCD) {
        if (c.tuan && !c.triet) {
          phucVcdTxt = 'Phúc Đức Vô Chính Diệu gặp Tuần bao giữ: phúc khí được tụ lại, càng về sau càng yên ổn và gặp may mắn âm thầm.';
        } else if (c.triet) {
          phucVcdTxt = 'Phúc Đức Vô Chính Diệu gặp Triệt: cần tự lập lập thân sớm, hướng ra môi trường rộng để tụ phúc khí mới.';
        } else {
          phucVcdTxt = 'Phúc Đức Vô Chính Diệu mượn chính tinh từ Tài Bạch (' + (sc.oppCell.chinh.join(' – ') || 'đối cung') + '): đời sống tinh thần nhạy với hoàn cảnh.';
        }
      } else {
        phucVcdTxt = 'Chính tinh ' + c.chinh.join(', ') + ' phản ánh nếp nghĩ, tâm linh gia tộc và khả năng gặp quý nhân âm thầm.';
      }
      nhomAExtra.push({
        label: 'Căn khí tinh thần & Thế đứng Phúc Đức',
        text: phucVcdTxt
      });
      nhomAExtra.push({
        label: 'Lập nghiệp gần hay xa quê & Nuôi Tài Bạch',
        text: 'Phúc Đức xung chiếu trực tiếp Tài Bạch (' + sc.oppCell.chi + '): phúc dày thì đồng tiền về nhẹ nhàng hơn, đồng thời ' + (sc.tptcSet['Thiên Mã'] ? 'có Thiên Mã chiếu nên dễ lập nghiệp phương xa.' : 'ổn định gần gia đình giúp giữ được gốc rễ tinh thần.')
      });
    } else if (cKey === 'Điền Trạch') {
      var bds = evalNhaDatBds(chart);
      nhomAExtra.push({
        label: 'Chiến lược Bất động sản & 6 Thế Nhị hợp Điền',
        text: bds.strategyLabel + '. Thế Nhị hợp nối sang ' + sc.nhCell.cungKey + ' (' + sc.nhCell.chi + ').' + nhSyncNote
      });
      nhomAExtra.push({
        label: 'Thế nhà & Cảnh quan 4 phía xung quanh',
        text: bds.houseShape + ' ' + bds.warnings[0]
      });
    } else if (cKey === 'Quan Lộc') {
      var nghe = evalNgheNghiep(chart, subjectName);
      nhomAExtra.push({
        label: 'Ngành nghề hợp cách & Biên độ thu nhập',
        text: 'Nhóm nghề nổi trội: ' + nghe.professions.slice(0, 2).join('; ') + '. Biên độ thu nhập thiên về ' + nghe.amplitude.toLowerCase() + '.'
      });
      nhomAExtra.push({
        label: 'Quan gặp Triệt & Môi trường làm việc (soi Tật Ách)',
        text: (c.triet ? 'Quan Lộc có Triệt: dễ làm trái ngành so với bằng cấp hoặc chuyển hướng nghề.' : 'Quan Lộc không bị Triệt cản trực tiếp, thuận theo trục Mệnh Thân.') +
          ' Môi trường công việc nhìn qua Tật Ách (' + (chart.keyMap['Tật Ách'] ? chart.keyMap['Tật Ách'].chi : '') + ') nhắc giữ cân bằng áp lực.'
      });
    } else if (cKey === 'Nô Bộc') {
      var noTaHuu = [sc.selfSet['Tả Phụ'] ? 'Tả Phụ' : '', sc.selfSet['Hữu Bật'] ? 'Hữu Bật' : ''].filter(Boolean);
      var noRiskReal = ['Phục Binh', 'Đà La', 'Hóa Kỵ', 'Địa Kiếp'].filter(function (s) { return !!(sc.selfSet[s] || sc.oppSet[s]); });
      var noMainTxt = noTaHuu.length
        ? ('Có ' + noTaHuu.join(' và ') + ' tại Nô Bộc: dễ gặp cộng sự đắc lực và mở rộng nguồn thu nhờ mạng lưới bạn bè.')
        : ((sc.selfSet['Văn Xương'] && hasAny(sc.tptcSet, LUC_SAT))
          ? 'Nô Bộc có Văn Xương hội sát tinh tại cung Thiên Thương: cần thận trọng cam kết giấy tờ để giữ trọn niềm tin.'
          : 'Nô Bộc giữ nhịp giao lưu ổn định, chú trọng chọn lọc bạn bè chân thành.');
      if (noRiskReal.length) {
        noMainTxt += ' Trục Nô – Huynh có ' + noRiskReal.join(', ') + ': cần phân định rạch ròi ranh giới tiền bạc khi hợp tác.';
      }
      nhomAExtra.push({
        label: 'Chất lượng Bạn bè, Đồng nghiệp & Thiên Thương',
        text: noMainTxt
      });
      nhomAExtra.push({
        label: 'Tuần và Triệt tại Nô Bộc',
        text: c.tuan ? 'Nô có Tuần: giữ được nhóm bạn cốt lõi lâu bền.' : (c.triet ? 'Nô có Triệt: quan hệ xã giao thay đổi theo từng giai đoạn, tránh hùn hạp dài hạn thiếu ràng buộc.' : 'Không bị Không Vong cắt ngang, hợp tác thuận theo uy tín cá nhân.')
      });
    } else if (cKey === 'Thiên Di') {
      nhomAExtra.push({
        label: 'Sân khấu bên ngoài & Thân cư Thiên Di',
        text: (chart.thanIdx === mIdx ? subjectName + ' có Thân cư Thiên Di: càng đi xa, giao lưu xã hội rộng càng phát triển mạnh.' : 'Thiên Di là môi trường bên ngoài đối diện Mệnh.') +
          (c.tuan ? ' Có Tuần thường đi xa rồi lại quay về quê hương.' : (c.triet ? ' Có Triệt dễ định cư hoặc gắn bó hẳn ở nơi xa.' : ''))
      });
      nhomAExtra.push({
        label: 'An toàn di chuyển & Cơ hội hội nhập',
        text: (sc.selfSet['Địa Không'] || sc.selfSet['Địa Kiếp'] || (sc.selfSet['Thiên Đồng'] && sc.selfSet['Thiên Không']))
          ? 'Ra ngoài cần cẩn trọng hợp tác làm ăn chung và an toàn di chuyển, tránh tin lời hứa suông.'
          : 'Môi trường xã hội tương đối thuận lợi để mở rộng quan hệ và tìm kiếm cơ hội.'
      });
    } else if (cKey === 'Tật Ách') {
      var benh = evalBenhTat(chart);
      nhomAExtra.push({
        label: 'Cơ quan trọng tâm & 5 Giác quan',
        text: benh.organRisks.slice(0, 2).join(' ')
      });
      nhomAExtra.push({
        label: 'Lộc Tồn, Tuần/Triệt & Hội chứng cần phòng',
        text: benh.warnings.join(' ') + (benh.syndromeAlerts.length ? (' Lưu ý thêm: ' + benh.syndromeAlerts[0].title + '.') : '')
      });
    } else if (cKey === 'Tài Bạch') {
      var tc = evalTaiChinh(chart, subjectName);
      nhomAExtra.push({
        label: 'Xếp hạng 5 cấp tài chính & Dòng tiền',
        text: tc.summary + ' ' + (tc.cashflowSources[0] || '')
      });
      nhomAExtra.push({
        label: 'Ba cực Lộc Tồn - Hóa Lộc - Đại Hao',
        text: (sc.tptcSet['Lộc Tồn'] ? 'Có Lộc Tồn làm kho giữ tài sản.' : 'Chú ý tự lập thói quen trích quỹ dự phòng.') + ' ' + tc.warnings[0]
      });
    } else if (cKey === 'Tử Tức') {
      var tuTaHuu = [sc.tptcSet['Tả Phụ'] ? 'Tả Phụ' : '', sc.tptcSet['Hữu Bật'] ? 'Hữu Bật' : ''].filter(Boolean);
      nhomAExtra.push({
        label: 'Truyền tinh, Sinh nở & Chi phí cho con',
        text: (tuTaHuu.length ? ('Có ' + tuTaHuu.join(' và ') + ' hội Tử Tức: gia tăng số lượng hoặc duyên sinh đôi.') : 'Số lượng và duyên con cái hài hòa theo chính tinh tọa thủ.') +
          (sc.selfSet['Hóa Lộc'] && (sc.tptcSet['Đại Hao'] || sc.tptcSet['Tiểu Hao']) ? ' Về hậu vận dễ đầu tư tốn nhiều tài chính cho con.' : '')
      });
      nhomAExtra.push({
        label: 'Ngăn cách Mệnh - Tử & Hướng phát triển của con',
        text: (c.triet ? 'Có Triệt tại ranh giới Tử Tức: cần chăm sóc kỹ giai đoạn đầu nuôi dưỡng con nhỏ.' : 'Ranh giới Mệnh - Tử thông suốt.') +
          ((sc.tptcSet['Thiên Cơ'] && sc.tptcSet['Thiên Lương'] && sc.tptcSet['Hóa Khoa']) ? ' Con cái có xu hướng giỏi chuyên môn sư phạm, y tế hoặc công chức.' : '')
      });
    } else if (cKey === 'Phu Thê') {
      var tinh = evalTinhCam(chart, subjectName);
      nhomAExtra.push({
        label: 'Chuỗi cung Phối (4-5 cung) & Nhị hợp Phối',
        text: tinh.marryChain[0] + ' Cung Nhị hợp kết nối với ' + sc.nhCell.cungKey + ' (' + sc.nhCell.chi + ').'
      });
      nhomAExtra.push({
        label: 'Hòa hợp hay Sóng gió & Cách giữ lửa',
        text: tinh.harmony + ' ' + tinh.advice[0]
      });
    } else if (cKey === 'Huynh Đệ') {
      var hdLhTxt = (c.tuan || c.triet) && lucHoiPairs.length
        ? (' ' + lucHoiPairs[0].meaning)
        : '';
      nhomAExtra.push({
        label: 'Kho tiền mặt của Điền Trạch & Thông gia',
        text: 'Huynh Đệ nằm cạnh Mệnh và tạo trục Tam hợp với Điền Trạch - Tật Ách, phản ánh lượng tiền mặt lưu động và sự sẻ chia tài sản gia đình.'
      });
      nhomAExtra.push({
        label: 'Hợp tác Anh em & Tiếp giáp Mệnh',
        text: (c.triet
          ? 'Có Triệt ở Huynh Đệ: anh em dễ sống xa nhau hoặc bản thân phải cáng đáng trách nhiệm trưởng.'
          : ('Anh em có sự tương trợ theo bộ sao tại cung (' + ((c.chinh && c.chinh.length) ? c.chinh.join(' – ') : 'Vô Chính Diệu') + ').')) + hdLhTxt
      });
    }

    var nhomB = buildNhomBInsights(chart.raw, mIdx);

    return {
      nhomAExtra: nhomAExtra,
      nhomBExtra: nhomB.items,
      nhomBLuongPhai: nhomB.luongPhai,
      nhomBKhamThien: nhomB.khamThien,
      nhiHopIdx: nhiHopIdx,
      lucHoiPairs: lucHoiPairs,
      tiepGiap: tiepGiap
    };
  }

  // =========================================================================
  // CHẤM ĐIỂM R4: SCORE CAPS & ĐA PHÁI (MỆNH < THÂN < VẬN HẠN)
  // =========================================================================
  function getScoreAdjustments(R, idx, rawScore) {
    var chart = adaptR(R);
    var score = typeof rawScore === 'number' && isFinite(rawScore) ? rawScore : 65;
    if (!chart) return { cappedScore: score, capsApplied: [], clusterWarnings: [] };

    var pIdx = (typeof idx === 'number' && isFinite(idx)) ? m12(idx) : 0;
    var sc = makeScope(chart, pIdx);
    var c = sc.cell;
    var capsApplied = [];
    var clusterWarnings = [];

    var kkInfo = classifyKhongKiepTier(sc, chart);
    var isTatAchAdj = (c.cungKey === 'Tật Ách');
    var adjKKTier = isTatAchAdj ? kkInfo.tier : kkInfo.effectiveTier;
    var otherLucSatList = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    var localLucSat = countInSet(sc.selfSet, LUC_SAT);
    var tamHopLucSat = countInSet(sc.tamHopSet, LUC_SAT);
    var nonKKLocalSat = countInSet(sc.selfSet, otherLucSatList);
    var nonKKTamHopSat = countInSet(sc.tamHopSet, otherLucSatList);
    // Phân tầng 3 cấp cho Không Kiếp: Tầng 1 đơn thuần hoặc Phản Vi Kỳ Cách không bị trừ cào bằng như Tầng 2/3
    var effLocalSat = (adjKKTier === 1) ? nonKKLocalSat : localLucSat;
    var effTamHopSat = (adjKKTier === 1) ? nonKKTamHopSat : tamHopLucSat;

    if (!kkInfo.isMitigatedByPhanViKy && (effLocalSat >= 2 || effTamHopSat >= 3)) {
      score -= 6;
      clusterWarnings.push('Tụ sát tinh tập trung (' + localLucSat + ' Lục sát tại bản cung, ' + tamHopLucSat + ' trong tam hợp): dễ phát sinh biến cố dồn cục khi tới vận.');
    }

    var hasKK = sc.tptcSet['Địa Không'] && sc.tptcSet['Địa Kiếp'];
    var hasKyHinh = sc.tptcSet['Hóa Kỵ'] && sc.tptcSet['Thiên Hình'];
    var hasHoaLinh = sc.tptcSet['Hỏa Tinh'] && sc.tptcSet['Linh Tinh'];
    var pvkFriction = (kkInfo.isMitigatedByPhanViKy && !isTatAchAdj)
      ? evalPhanViKyFriction(chart, c, kkInfo.phanViKy)
      : null;
    if (pvkFriction && pvkFriction.active) {
      // Không cộng mù +8 cho Phản Vi Kỳ Cách; giữ phản ánh ma sát thực tế (vay nợ, Triệt van giảm nhiệt, tỳ vết sinh hoạt)
      var pvkNotes = ['Phản Vi Kỳ Cách (' + c.cungKey + '): Tam Không đắc Song Lộc + Hóa Khoa chế sát giúp chuyển biến động thành đòn bẩy tích lũy tài sản có kiểm soát'];
      if (pvkFriction.hasDebtPressure) {
        pvkNotes.push('vẫn mang áp lực vất vả xoay vốn, vay mượn và trả nợ chứ không nhàn hạ');
      }
      if (pvkFriction.hasTrietMobility) {
        pvkNotes.push(c.cungKey === 'Điền Trạch'
          ? 'Triệt làm "van giảm nhiệt" giảm hung sát nhưng khiến giai đoạn đầu chuyển trọ/đổi nhà nhiều lần mới yên ổn'
          : 'Triệt làm "van giảm nhiệt" kìm hung sát nhưng gây nhịp xoay chuyển hướng làm ăn, thay đổi môi trường thuở đầu');
      }
      if (pvkFriction.hasLivingFlaw) {
        pvkNotes.push('dễ có điểm bất như ý nhỏ trong sinh hoạt (hàng xóm khó ưa/ồn ào hoặc nhà cửa dễ bừa bộn dù chăm dọn)');
      }
      clusterWarnings.push(pvkNotes.join('; ') + '.');
    } else if (adjKKTier === 3) {
      score -= 6;
      clusterWarnings.push('Cảnh báo Không Kiếp Tầng 3 (+ Lục sát + Hao Bại + Hóa Kỵ/Thiên Hình — xấu nhất): dễ vi phạm pháp luật, bất chấp làm liều; các sao giải thông thường không triệt tiêu hết rủi ro.');
    } else if (adjKKTier === 2) {
      score -= 4;
      clusterWarnings.push('Cảnh báo Không Kiếp Tầng 2 (+ Lục sát + Hao Bại): mới xấu thực sự, dễ phát sinh biến động mạnh và hao tán khi thiếu dự phòng.');
    } else if ((hasKK && hasKyHinh) || (hasKK && hasHoaLinh)) {
      score -= 5;
      clusterWarnings.push('Cảnh báo cụm sát tinh nặng đồng thời (Không Kiếp đi cùng Kỵ Hình hoặc Hỏa Linh): các sao giải thông thường chỉ giảm nhẹ, không triệt tiêu hết rủi ro.');
    }

    var hasBadIn = function (setObj) {
      return hasAny(setObj, LUC_SAT) || (hasAny(setObj, LUC_BAI) && !!setObj['Hóa Kỵ']);
    };
    if (adjKKTier !== 1 && hasBadIn(sc.selfSet) && hasBadIn(sc.oppSet) && hasBadIn(sc.th1Set) && hasBadIn(sc.th2Set)) {
      score -= 5;
      clusterWarnings.push('Thế Tứ diện Sở ca: cả bản cung, đối cung và hai cung tam hợp đều chịu áp lực sát bại tinh, thiếu điểm tựa giải vây.');
    }

    var localMinBright = c.chinh.length ? minBright(c.chinh, c.idx) : 1;
    var trietPhaChinh = c.triet && !kkInfo.isMitigatedByPhanViKy && (sc.selfSet['Thiên Tướng'] || sc.selfSet['Thiên Phủ'] || sc.selfSet['Cự Môn'] || sc.selfSet['Tử Vi']);
    var localBaiCount = countInSet(sc.selfSet, LUC_BAI);
    var localBadCombo = !kkInfo.isMitigatedByPhanViKy && ((localMinBright === 0 && (effLocalSat >= 1 || localBaiCount >= 2)) ||
      (trietPhaChinh && (effLocalSat >= 1 || sc.selfSet['Hóa Kỵ'])) ||
      (effLocalSat >= 2 && sc.selfSet['Hóa Kỵ']));

    if (localBadCombo && score > 68) {
      score = 68;
      capsApplied.push('Áp trần điểm 68 theo nguyên tắc Nhất tọa kém thì tam phương tứ chính khó cứu (bản cung hãm hoặc gặp Triệt/sát tinh phá cách).');
    }
    if (effLocalSat >= 3 && score > 58) {
      score = 58;
      capsApplied.push('Áp trần điểm 58 do bản cung tụ từ 3 Lục sát trở lên.');
    }

    if (score < 20) score = 20;
    if (score > 97) score = 97;

    // Phân tầng trần/sàn riêng cho Phản Vi Kỳ Cách có ma sát (75..85), tách bạch với cung sạch sát tinh (88..97)
    if (pvkFriction && pvkFriction.active) {
      if (score > pvkFriction.scoreCap) {
        score = pvkFriction.scoreCap;
        capsApplied.push('Áp trần điểm ' + pvkFriction.scoreCap + ' cho Phản Vi Kỳ Cách tại ' + c.cungKey + ' do còn ma sát tồn dư (vất vả vay nợ, sát bại tinh hoặc Triệt làm biến động bước đầu), tách biệt với nhóm cung sạch sát tinh (88%–97%).');
      }
      if (score < pvkFriction.scoreFloor) {
        score = pvkFriction.scoreFloor;
      }
    }

    return {
      cappedScore: Math.round(score),
      capsApplied: capsApplied,
      clusterWarnings: clusterWarnings
    };
  }

  function defaultRawPalaceScore(chart, idx) {
    var sc = makeScope(chart, idx);
    var s = 68;
    var bright = minBright(sc.effChinh, sc.effBrightIdx);
    s += (bright >= 3 ? 8 : (bright === 2 ? 4 : (bright === 0 ? -8 : 0)));
    s += countInSet(sc.tamHopSet, LUC_CAT) * 2;
    if (countInSet(sc.tamHopSet, TU_LINH) >= 2) s += 4;
    if (sc.tptcSet['Hóa Lộc']) s += 4;
    if (sc.tptcSet['Hóa Quyền']) s += 3;
    if (sc.tptcSet['Hóa Khoa']) s += 3;
    if (sc.tptcSet['Lộc Tồn']) s += 3;
    s -= countInSet(sc.selfSet, LUC_SAT) * 5;
    s -= countInSet(sc.tamHopSet, LUC_SAT) * 2;
    if (sc.selfSet['Hóa Kỵ']) s -= 4;
    if (sc.selfSet['Thiên Hình']) s -= 3;
    return s;
  }

  function getGlobalMultiSchoolScore(R, evalPalaceFn) {
    var chart = adaptR(R);
    if (!chart) return null;

    var evalFn = typeof evalPalaceFn === 'function' ? evalPalaceFn : function (rObj, i) {
      return defaultRawPalaceScore(chart, i);
    };

    var palaceScores = [];
    var cleanPalacesCount = 0;
    for (var i = 0; i < 12; i++) {
      var rawP = Number(evalFn(R, i));
      if (!isFinite(rawP)) rawP = defaultRawPalaceScore(chart, i);
      var adj = getScoreAdjustments(R, i, rawP);
      palaceScores.push(adj.cappedScore);
      var scI = makeScope(chart, i);
      var kkI = classifyKhongKiepTier(scI, chart);
      // Tật Ách giữ nguyên raw .tier để bảo toàn cảnh báo sức khỏe; các cung khác dùng .effectiveTier
      var isTatAchI = !!(chart.cells[i] && chart.cells[i].cungKey === 'Tật Ách');
      var effTierI = isTatAchI ? kkI.tier : kkI.effectiveTier;
      var localSat = effTierI === 1
        ? countInSet(scI.selfSet, ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'])
        : countInSet(scI.selfSet, LUC_SAT);
      if (adj.cappedScore >= 68 && localSat <= 1) cleanPalacesCount++;
    }

    var menhScore = palaceScores[chart.menhIdx];
    var thanScore = palaceScores[chart.thanIdx];
    var dvTargetIdx = chart.dvIdx !== -1 ? chart.dvIdx : chart.thanIdx;
    var dvScore = palaceScores[dvTargetIdx];

    // Nguyên tắc bắt buộc: Mệnh < Thân < Vận hạn (trọng số nội bộ 0.22 : 0.33 : 0.45)
    var weighted = menhScore * 0.22 + thanScore * 0.33 + dvScore * 0.45;
    if (cleanPalacesCount >= 10) weighted += 3;
    else if (cleanPalacesCount <= 4) weighted -= 4;

    var finalScore = Math.max(25, Math.min(97, Math.round(weighted)));

    var mSc = makeScope(chart, chart.menhIdx);
    var mKK = classifyKhongKiepTier(mSc, chart);
    var mEffTier = mKK.effectiveTier;
    var mOtherSat = countInSet(mSc.selfSet, ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh']);
    var mSatPenalty = mEffTier === 1
      ? (mOtherSat * 5 + mKK.kkLocalStars.length * 1.5)
      : (countInSet(mSc.selfSet, LUC_SAT) * 5 + (mEffTier === 3 ? 4 : 0));
    var namPhaiScore = Math.round(Math.max(25, Math.min(97, menhScore * 0.25 + thanScore * 0.35 + dvScore * 0.40)));
    var tvudScore = Math.round(Math.max(25, Math.min(97,
      65 + countInSet(mSc.tptcSet, ['Lộc Tồn', 'Hóa Lộc', 'Hóa Khoa', 'Hóa Quyền', 'Phượng Các']) * 4 -
      mSatPenalty - (chart.cells[chart.menhIdx].triet ? 3 : 0))));
    var phiCount = 0;
    for (var p = 0; p < 12; p++) {
      if (chart.cells[p].phi) {
        for (var k = 0; k < chart.cells[p].phi.length; k++) {
          var pf = chart.cells[p].phi[k];
          if (pf.type !== 'Kỵ' && (pf.to === chart.menhIdx || pf.to === chart.thanIdx)) phiCount++;
        }
      }
    }
    var phiTinhScore = Math.round(Math.max(25, Math.min(97, 62 + Math.min(18, phiCount * 2) - (mSc.selfSet['Hóa Kỵ'] ? 6 : 0))));
    var khamThienScore = Math.round(Math.max(25, Math.min(97,
      66 + (chart.raw.amDuongLyText === 'Âm dương thuận lý' ? 5 : -2) +
      (chart.raw.menhCucText && chart.raw.menhCucText.indexOf('sinh') !== -1 ? 4 : 0) +
      (chart.nienTH && chart.nienTH.length ? 3 : 0))));

    var tags = [];
    if (thanScore > menhScore) tags.push('Hậu vận (Thân) vững hơn tiên thiên (Mệnh)');
    if (dvScore >= 75) tags.push('Đại vận hiện tại nâng đỡ mạnh');
    else if (dvScore < 60) tags.push('Đại vận hiện tại nhiều thử thách, cần đi chậm chắc');
    if (cleanPalacesCount >= 10) tags.push('Toàn bàn có ' + cleanPalacesCount + '/12 cung sáng sạch');
    else if (cleanPalacesCount >= 8) tags.push('Toàn bàn khá hài hòa (' + cleanPalacesCount + '/12 cung sạch)');
    else tags.push('Cần chú ý các cung có sát tinh tụ hội (' + cleanPalacesCount + '/12 cung sạch)');

    return {
      finalScore: finalScore,
      menhScore: menhScore,
      thanScore: thanScore,
      dvScore: dvScore,
      cleanPalacesCount: cleanPalacesCount,
      schools: {
        namPhai: namPhaiScore,
        tuViUngDung: tvudScore,
        phiTinh: phiTinhScore,
        khamThien: khamThienScore
      },
      tags: tags
    };
  }

  // =========================================================================
  // TỔNG LUẬN 6 PHẦN QUAN TRỌNG (BỎ HOÀN TOÀN TỔNG QUAN 12 CUNG)
  // =========================================================================
  function analyzeChart(R, opts) {
    var chart = adaptR(R);
    if (!chart) return null;
    var subjectName = getSubjectName(chart.raw);

    var taiChinh = evalTaiChinh(chart, subjectName);
    var ngheNghiep = evalNgheNghiep(chart, subjectName);
    var nhaDatBds = evalNhaDatBds(chart);
    var benhTat = evalBenhTat(chart);
    var tinhCam = evalTinhCam(chart, subjectName);
    var tamHon = evalTamHon(chart, subjectName);
    var globalScoreAdj = getGlobalMultiSchoolScore(chart.raw, opts && opts.evalPalaceFn);

    return {
      title: SECTION_TITLE,
      subjectName: subjectName,
      tabs: SECTION_TABS.slice(),
      pillars: {
        taiChinh: taiChinh,
        ngheNghiep: ngheNghiep,
        nhaDatBds: nhaDatBds,
        benhTat: benhTat,
        tinhCam: tinhCam,
        tam_hon: tamHon,
        tamHon: tamHon
      },
      tam_hon: tamHon,
      globalScoreAdj: globalScoreAdj
    };
  }

  // =========================================================================
  // R7: LẬP NGHIỆP PHƯƠNG XA, MÔ HÌNH SỰ NGHIỆP & CHIẾN LƯỢC BĐS (100–150 TỪ)
  // =========================================================================
  function buildLapNghiepPhuongXa(R) {
    var disclaimerNote = '(Chỉ tham khảo thôi, nên tham vấn chuyên gia Tin tưởng ngoài đời thực)';
    var chart = adaptR(R);
    if (!chart) {
      return {
        verdict: 'Chưa đủ dữ liệu lá số để kết luận dứt khoát',
        text: 'Chưa có đủ dữ kiện từ cung Mệnh, Thiên Di, Cung An Thân, bộ Song Lộc và hệ thống Phi Tứ Hóa trên lá số để xác định dứt khoát nên lập nghiệp phương xa hay ở quê nhà, cũng như cân đối giữa tự kinh doanh riêng, đầu tư tài sản hay phát triển theo ngành nghề chuyên môn. Trước mắt nên giữ kỷ luật dòng tiền, tích lũy kinh nghiệm thực chiến vững vàng và ưu tiên kiểm tra kỹ pháp lý trước khi giao dịch bất động sản. ' + disclaimerNote + '.',
        citedStars: []
      };
    }

    var subjectName = getSubjectName(R);
    var menhCell = chart.cells[chart.menhIdx];
    var diCell = chart.keyMap['Thiên Di'] || chart.cells[m12(chart.menhIdx + 6)];
    var dienCell = chart.keyMap['Điền Trạch'] || chart.cells[m12(chart.menhIdx + 3)];
    var quanCell = chart.keyMap['Quan Lộc'] || chart.cells[m12(chart.menhIdx + 4)];
    var taiCell = chart.keyMap['Tài Bạch'] || chart.cells[m12(chart.menhIdx + 8)];
    var tatCell = chart.keyMap['Tật Ách'] || chart.cells[m12(chart.menhIdx + 7)];
    var phucCell = chart.keyMap['Phúc Đức'] || chart.cells[m12(chart.menhIdx + 2)];
    var huynhCell = chart.keyMap['Huynh Đệ'] || chart.cells[m12(chart.menhIdx + 11)];
    var thanCell = chart.cells[chart.thanIdx] || menhCell;
    var thanCungKey = thanCell ? thanCell.cungKey : 'Mệnh';

    var menhSc = makeScope(chart, menhCell.idx);
    var diSc = makeScope(chart, diCell.idx);
    var dienSc = makeScope(chart, dienCell.idx);
    var quanSc = makeScope(chart, quanCell.idx);
    var taiSc = makeScope(chart, taiCell.idx);
    var tatSc = makeScope(chart, tatCell.idx);
    var phucSc = makeScope(chart, phucCell.idx);
    var huynhSc = makeScope(chart, huynhCell.idx);
    var thanSc = makeScope(chart, thanCell.idx);

    var menhPhi = getPhiList(chart, menhCell.idx);
    var diPhi = getPhiList(chart, diCell.idx);
    var dienPhi = getPhiList(chart, dienCell.idx);
    var quanPhi = getPhiList(chart, quanCell.idx);
    var taiPhi = getPhiList(chart, taiCell.idx);

    // Xác định vị trí Lộc Tồn, Hóa Lộc (Song Lộc) và Lai Nhân Cung trên 12 cung
    var locTonCell = null;
    var hoaLocCell = null;
    var laiNhanCell = null;
    for (var ci0 = 0; ci0 < 12; ci0++) {
      var c0 = chart.cells[ci0];
      var s0 = getCellStars(c0);
      if (s0.indexOf('Lộc Tồn') !== -1) locTonCell = c0;
      if (s0.indexOf('Hóa Lộc') !== -1) hoaLocCell = c0;
      if (c0 && c0.isLaiNhan) laiNhanCell = c0;
    }

    var citedStars = [];
    var pushCite = function (st) {
      if (st && citedStars.indexOf(st) === -1) citedStars.push(st);
    };

    var menhBr = minBright(menhSc.effChinh, menhSc.effBrightIdx);
    var diBr = minBright(diSc.effChinh, diSc.effBrightIdx);
    var mainMenhStar = menhSc.effChinh[0] || (menhPhi[0] ? menhPhi[0].star : '');
    var mainDiStar = diSc.effChinh[0] || (diPhi[0] ? diPhi[0].star : '');
    var mainDienStar = dienSc.effChinh[0] || (dienPhi[0] ? dienPhi[0].star : '');

    var isNghichLy = !!(chart.raw && chart.raw.amDuongLyText && /nghịch/i.test(chart.raw.amDuongLyText));
    var nhatNguyetSang = !!(((menhSc.selfSet['Thái Dương'] && diSc.selfSet['Thái Âm']) ||
      (menhSc.selfSet['Thái Âm'] && diSc.selfSet['Thái Dương'])) && menhBr >= 2 && diBr >= 2);
    var dienKKLap = classifyKhongKiepTier(dienSc, chart);
    var menhKKLap = classifyKhongKiepTier(menhSc, chart);
    var taiKKLap = classifyKhongKiepTier(taiSc, chart);
    var quanKKLap = classifyKhongKiepTier(quanSc, chart);
    var dienPVKLap = detectPhanViKyCach(chart, dienCell);
    var dienSongLocLap = detectSongLocWithNhiHop(chart, dienCell.idx);
    var dienPhiLap = tracePhiTinhNgaCungChain(chart, dienCell.idx);
    var dienBreak = !dienPVKLap.isPhanViKy && !!(dienSc.selfSet['Phá Quân'] || dienCell.triet || dienKKLap.effectiveTier >= 2 ||
      dienSc.selfSet['Hỏa Tinh'] || dienSc.selfSet['Thất Sát']);
    var dienTuHoaLoc = !!(dienPhi.length === 4 && dienPhi[0].isSelf);
    var menhTuHoaLoc = !!(menhPhi.length === 4 && menhPhi[0].isSelf);

    // -----------------------------------------------------------------------
    // 1. ĐÁNH GIÁ PHƯƠNG HƯỚNG LẬP NGHIỆP: PHƯƠNG XA HAY QUÊ NHÀ
    // -----------------------------------------------------------------------
    var awayScore = 0;
    var homeScore = 0;
    var awayNotes = [];
    var homeNotes = [];

    if (nhatNguyetSang) {
      awayScore += 2;
      pushCite('Thái Dương');
      pushCite('Thái Âm');
      awayNotes.push('trục Mệnh ' + menhSc.effChinh.join(' – ') + ' đối chiếu Thiên Di sáng với ' + diSc.effChinh.join(' – '));
    } else if (diBr > menhBr && mainDiStar && !(menhSc.selfSet['Tử Vi'] && menhSc.selfSet['Thiên Phủ'])) {
      awayScore += 2;
      pushCite(mainDiStar);
      awayNotes.push('Thiên Di có ' + mainDiStar + ' vượng sáng hơn bản Mệnh');
    }

    if (isNghichLy) {
      awayScore += 1;
      awayNotes.push('cục diện Âm dương nghịch lý');
    }

    if (thanCungKey === 'Thiên Di') {
      awayScore += 3;
      awayNotes.push('Cung An Thân đóng tại Thiên Di');
    } else if (thanCungKey === 'Quan Lộc') {
      if (quanSc.isVCD || quanSc.selfSet['Phá Quân'] || quanSc.selfSet['Thiên Mã'] ||
          (quanPhi.length === 4 && ['Thiên Di', 'Tật Ách', 'Điền Trạch'].indexOf(quanPhi[0].targetCung) !== -1)) {
        awayScore += 2;
        awayNotes.push('Cung An Thân tại Quan Lộc chủ tự gây dựng sự nghiệp');
      } else {
        awayScore += 1;
        awayNotes.push('Cung An Thân đặt trọng tâm vào Quan Lộc');
      }
    } else if (thanCungKey === 'Tài Bạch' && (taiSc.selfSet['Thiên Mã'] || taiSc.selfSet['Đại Hao'] || taiSc.tptcSet['Phá Quân'])) {
      awayScore += 1;
      awayNotes.push('Cung An Thân tại Tài Bạch ưa giao thương lưu động');
    } else if ((thanCungKey === 'Điền Trạch' || thanCungKey === 'Mệnh' || thanCungKey === 'Phúc Đức') && !dienBreak && !dienTuHoaLoc) {
      homeScore += 2;
      homeNotes.push('Cung An Thân cư ' + thanCungKey + ' gắn bó gốc gia đình');
    } else if (thanCungKey === 'Điền Trạch' && dienBreak) {
      awayScore += 1;
    }

    if (laiNhanCell) {
      if (laiNhanCell.cungKey === 'Nô Bộc' || laiNhanCell.cungKey === 'Thiên Di') {
        awayScore += 2;
        awayNotes.push('cung khởi phát gốc gắn với ' + laiNhanCell.cungKey + ' hướng ra đối tác bên ngoài');
      } else if (['Điền Trạch', 'Phụ Mẫu', 'Mệnh', 'Phúc Đức'].indexOf(laiNhanCell.cungKey) !== -1 && !dienBreak) {
        homeScore += 1;
        homeNotes.push('cung gốc nằm ở ' + laiNhanCell.cungKey);
      }
    }

    // Phi hóa Thiên Di & Điền Trạch (phân biệt rõ Điền tự hóa Lộc / Phá Quân với Điền tĩnh)
    var diKyChallenge = false;
    if (diPhi.length === 4) {
      var diLocT = diPhi[0].targetCung;
      var diQuyenT = diPhi[1].targetCung;
      var diKyT = diPhi[3].targetCung;
      if (['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Phúc Đức', 'Phu Thê'].indexOf(diLocT) !== -1) {
        awayScore += 2;
        pushCite('Thiên Di hóa Lộc (' + diPhi[0].star + ')');
        awayNotes.push('Thiên Di phi Lộc qua ' + diPhi[0].star + ' nhập ' + diLocT);
      }
      if (['Mệnh', 'Quan Lộc', 'Phúc Đức', 'Tài Bạch'].indexOf(diQuyenT) !== -1) {
        awayScore += 1;
        pushCite('Thiên Di hóa Quyền (' + diPhi[1].star + ')');
      }
      if (diKyT === 'Mệnh' || diKyT === 'Tật Ách') {
        if (tatSc.selfSet['Thiên Mã'] || nhatNguyetSang || dienBreak) {
          // Ra ngoài phải tự lực lao tâm nhưng vẫn kích hoạt cơ hội xa quê
          diKyChallenge = true;
          awayScore += 1;
          pushCite('Thiên Di hóa Kỵ (' + diPhi[3].star + ')');
        } else if (diBr <= 1 && !diSc.selfSet['Hóa Lộc'] && !diSc.selfSet['Lộc Tồn']) {
          homeScore += 1;
          pushCite('Thiên Di hóa Kỵ (' + diPhi[3].star + ')');
          homeNotes.push('Thiên Di phi Kỵ qua ' + diPhi[3].star + ' hướng ' + diKyT);
        }
      }
    }

    if (dienPhi.length === 4) {
      var dienLocT = dienPhi[0].targetCung;
      var dienKyT = dienPhi[3].targetCung;
      if (dienBreak || dienTuHoaLoc || ['Thiên Di', 'Tử Tức', 'Nô Bộc'].indexOf(dienKyT) !== -1) {
        awayScore += 2;
        if (mainDienStar) pushCite(mainDienStar);
        awayNotes.push('Điền Trạch khó giữ yên cơ nghiệp cũ nên phải tự lập từ đầu');
      } else if (['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch'].indexOf(dienLocT) !== -1) {
        homeScore += 2;
        pushCite('Điền Trạch hóa Lộc (' + dienPhi[0].star + ')');
        homeNotes.push('Điền Trạch thuần hậu phi Lộc qua ' + dienPhi[0].star + ' giữ gốc vững');
      }
    } else if (dienBreak) {
      awayScore += 2;
    }

    if (menhPhi.length === 4 && (menhPhi[0].targetCung === 'Thiên Di' || menhPhi[1].targetCung === 'Thiên Di')) {
      awayScore += 1;
    }

    if ((huynhSc.selfSet['Thiên Hình'] && (huynhSc.selfSet['Địa Kiếp'] || dienSc.selfSet['Địa Kiếp'])) ||
        (dienSc.selfSet['Thiên Hình'] && dienSc.selfSet['Địa Kiếp'])) {
      awayScore += 1;
      pushCite('Thiên Hình');
      pushCite('Địa Kiếp');
    }

    if (diSc.selfSet['Thiên Mã'] || menhSc.selfSet['Thiên Mã']) {
      awayScore += 2;
      pushCite('Thiên Mã');
      awayNotes.push('có Thiên Mã kích hoạt dịch chuyển ở ' + (diSc.selfSet['Thiên Mã'] ? 'Thiên Di' : 'Mệnh'));
    } else if (tatSc.selfSet['Thiên Mã']) {
      awayScore += 1;
      pushCite('Thiên Mã');
    }

    if (!dienBreak && !dienTuHoaLoc) {
      var dienTuMo = ['Thìn', 'Tuất', 'Sửu', 'Mùi'].indexOf(dienCell.chi) !== -1;
      if (dienTuMo) homeScore += 1;
      var cleanAnchors = ['Thiên Phủ', 'Tử Vi', 'Lộc Tồn'].filter(function (st) {
        return (dienSc.selfSet[st] || (menhSc.selfSet[st] && !menhSc.selfSet['Phá Quân'] && menhKKLap.effectiveTier !== 2 && menhKKLap.effectiveTier !== 3));
      });
      if (cleanAnchors.length) {
        homeScore += 2;
        pushCite(cleanAnchors[0]);
        homeNotes.push(cleanAnchors[0] + ' giữ nền đất vững tại bản xứ');
      }
    }

    var placeType = 'mixed';
    if (awayScore >= homeScore + 2) placeType = 'away';
    else if (homeScore >= awayScore + 2) placeType = 'home';

    // -----------------------------------------------------------------------
    // 2. SONG LỘC + PHI HÓA + MÔ HÌNH SỰ NGHIỆP (KINH DOANH / ĐẦU TƯ / CHUYÊN MÔN)
    // -----------------------------------------------------------------------
    var ngheInfo = evalNgheNghiep(chart, subjectName);
    var taiInfo = evalTaiChinh(chart, subjectName);
    var bdsInfo = evalNhaDatBds(chart);

    var bizScore = 0;
    var invScore = 0;
    var proScore = 0;

    var hasSPT = hasAny(menhSc.selfSet, ['Thất Sát', 'Phá Quân', 'Tham Lang']) ||
      hasAny(thanSc.selfSet, ['Thất Sát', 'Phá Quân', 'Tham Lang']) ||
      hasAny(quanSc.selfSet, ['Thất Sát', 'Phá Quân', 'Tham Lang']);
    var hasDaiLoc = (taiSc.tptcSet['Hóa Lộc'] && (taiSc.tptcSet['Đại Hao'] || taiSc.tptcSet['Tiểu Hao'])) ||
      (menhSc.tptcSet['Hóa Lộc'] && (menhSc.tptcSet['Đại Hao'] || menhSc.tptcSet['Tiểu Hao']));
    var hasLocMa = ((menhSc.tptcSet['Lộc Tồn'] || menhSc.tptcSet['Hóa Lộc'] || quanSc.tptcSet['Lộc Tồn'] || quanSc.tptcSet['Hóa Lộc']) &&
      (menhSc.tptcSet['Thiên Mã'] || diSc.selfSet['Thiên Mã'] || quanSc.tptcSet['Thiên Mã'] || tatSc.selfSet['Thiên Mã']));
    var hasCuNhat = (taiSc.selfSet['Cự Môn'] || menhSc.tptcSet['Cự Môn']) &&
      (menhSc.selfSet['Thái Dương'] || diSc.selfSet['Thái Dương'] || quanSc.tptcSet['Thái Dương']);

    if (ngheInfo.amplitude === 'Kinh doanh/tự do biên độ lớn') bizScore += 3;
    if (hasSPT) bizScore += 2;
    if (hasDaiLoc) { bizScore += 2; pushCite('Hóa Lộc'); pushCite('Đại Hao'); }
    if (hasLocMa) { bizScore += 2; pushCite('Thiên Mã'); }
    if (menhTuHoaLoc) bizScore += 1;
    if (quanCell.triet || (thanCungKey === 'Quan Lộc' && quanSc.isVCD)) bizScore += 2;
    if (hasCuNhat) bizScore += 1;
    if (locTonCell && locTonCell.cungKey === 'Huynh Đệ' && (huynhSc.selfSet['Vũ Khúc'] || huynhSc.selfSet['Thất Sát'] || huynhSc.selfSet['Địa Không'])) {
      bizScore += 2;
      pushCite('Lộc Tồn');
    }
    if ((taiKKLap.effectiveTier === 1 || quanKKLap.effectiveTier === 1) && (taiSc.tptcSet['Hóa Lộc'] || taiSc.tptcSet['Lộc Tồn'] || menhSc.tptcSet['Hóa Lộc'])) {
      bizScore += 2; // Dụng Không Kiếp Tầng 1 kết hợp Lộc: hợp tự làm chủ, xoay vốn kinh doanh/đầu tư
    }

    if (ngheInfo.amplitude === 'Đầu tư tích lũy dài hạn') invScore += 3;
    if ((dienSc.selfSet['Hóa Lộc'] || dienSc.selfSet['Lộc Tồn'] || taiSc.selfSet['Vũ Khúc'] || taiSc.selfSet['Thiên Phủ']) && !dienBreak) {
      invScore += 2;
    }
    if (taiSc.tptcSet['Lộc Tồn'] && taiSc.tptcSet['Hóa Lộc'] && !hasDaiLoc) invScore += 2;

    if (ngheInfo.amplitude === 'Thăng tiến quản lý' || ngheInfo.amplitude === 'Làm công ổn định') proScore += 2;
    if ((menhSc.tptcSet['Văn Xương'] && menhSc.tptcSet['Văn Khúc']) ||
        (quanSc.tptcSet['Hóa Khoa'] && !quanCell.triet && !hasSPT)) {
      proScore += 2;
    }
    if (hasAny(quanSc.selfSet, ['Tử Vi', 'Thiên Tướng', 'Thiên Lương', 'Thái Dương']) && !quanCell.triet && !hasSPT) {
      proScore += 1;
    }
    if ((menhSc.selfSet['Tử Vi'] && menhSc.selfSet['Thiên Phủ']) && !quanCell.triet && !hasSPT) {
      proScore += 4;
    }

    var careerMode = 'kinh_doanh';
    if (invScore > bizScore && invScore >= proScore) careerMode = 'dau_tu';
    else if (proScore > bizScore && proScore > invScore) careerMode = 'chuyen_mon';

    // Mô tả vị trí Song Lộc & mạch Phi Hóa tài lộc chính xác theo từng lá số
    var songLocClause = '';
    if (locTonCell && hoaLocCell) {
      pushCite('Lộc Tồn');
      pushCite('Hóa Lộc');
      var locTonTxt = 'Lộc Tồn ở ' + locTonCell.cungKey;
      var hoaLocWhere = hoaLocCell.cungKey === 'Phúc Đức'
        ? 'Phúc Đức chiếu thẳng Tài Bạch'
        : (hoaLocCell.cungKey === 'Tài Bạch'
          ? 'Tài Bạch'
          : (hoaLocCell.cungKey + (taiSc.tptcSet['Hóa Lộc'] ? ' hội Tài Bạch' : '')));
      var haoJoin = (phucSc.selfSet['Đại Hao'] || taiSc.tptcSet['Đại Hao']) && hoaLocCell.cungKey === 'Phúc Đức'
        ? ' kết hợp Đại Hao'
        : '';
      songLocClause = 'bộ Song Lộc với ' + locTonTxt + ' và Hóa Lộc tại ' + hoaLocWhere + haoJoin;
    } else if (hoaLocCell) {
      pushCite('Hóa Lộc');
      songLocClause = 'Hóa Lộc tọa ' + hoaLocCell.cungKey;
    } else if (locTonCell) {
      pushCite('Lộc Tồn');
      songLocClause = 'Lộc Tồn đóng tại ' + locTonCell.cungKey;
    } else {
      songLocClause = 'cấu trúc ' + (taiSc.effChinh[0] || mainMenhStar || 'tài tinh bản mệnh');
    }

    var phiFlowNote = '';
    if (menhPhi.length === 4 && (menhPhi[1].targetCung === 'Huynh Đệ' || menhPhi[1].targetCung === 'Tài Bạch' || menhPhi[1].targetCung === 'Quan Lộc')) {
      phiFlowNote = 'cùng Mệnh tự chủ điều phối dòng vốn';
    } else if (quanPhi.length === 4 && (quanPhi[0].targetCung === 'Tài Bạch' || quanPhi[0].targetCung === 'Mệnh' || quanPhi[1].targetCung === 'Điền Trạch')) {
      phiFlowNote = 'cùng Quan Lộc chuyển hóa thành quyền lực tài sản';
    }

    // -----------------------------------------------------------------------
    // 3. CHIẾN LƯỢC BẤT ĐỘNG SẢN & TÍCH LŨY (ĐIỀN TRẠCH + PHI HÓA)
    // -----------------------------------------------------------------------
    var hasDienGiuGiai = !!(dienSc.selfSet['Tử Vi'] || dienSc.selfSet['Hóa Khoa'] || dienSc.selfSet['Thiên Phủ'] ||
      dienSc.selfSet['Lộc Tồn'] || dienCell.tuan);
    var hasDienQuyenTaiQuan = !!(
      (dienPhi.length === 4 && ['Tài Bạch', 'Quan Lộc', 'Thiên Di'].indexOf(dienPhi[1].targetCung) !== -1) ||
      (quanPhi.length === 4 && quanPhi[1].targetCung === 'Điền Trạch')
    );
    var hasDienTurnoverStar = !!(dienSc.selfSet['Phá Quân'] || dienCell.triet || dienTuHoaLoc ||
      dienSc.selfSet['Thiên Mã'] || dienSc.selfSet['Đại Hao']);
    var bdsMode = 'tich_luy_dan';
    if (dienPVKLap.isPhanViKy) {
      bdsMode = 'phan_vi_ky';
      pushCite('Hóa Khoa');
      pushCite('Lộc Tồn');
      pushCite('Hóa Lộc');
    } else if (hasDienTurnoverStar && (hasDienGiuGiai || hasDienQuyenTaiQuan || bdsInfo.strategy === 'luot_moi_gioi')) {
      bdsMode = 'xoay_vong';
    } else if (bdsInfo.strategy === 'luot_moi_gioi') {
      bdsMode = 'xoay_vong';
    } else if (bdsInfo.strategy === 'than_trong') {
      bdsMode = 'than_trong';
    } else if (bdsInfo.strategy === 'tich_luy_cho_thue') {
      bdsMode = 'giu_lau_dai';
    }

    // Kiểm tra độ chắc chắn của hệ thống quy tắc trên lá số hiện tại
    var missingPhi = (diPhi.length < 4 || dienPhi.length < 4 || menhPhi.length < 4);
    var missingLoc = (!locTonCell && !hoaLocCell);
    var hasConflict = (placeType === 'mixed') || missingPhi || missingLoc || (bdsMode === 'than_trong' && careerMode === 'kinh_doanh');

    // -----------------------------------------------------------------------
    // 4. TỔNG HỢP VĂN PHONG RÕ RÀNG, 100–150 TỪ, 0 JARGON
    // -----------------------------------------------------------------------
    var verdict = placeType === 'away'
      ? 'Nên lập nghiệp phương xa'
      : (placeType === 'home' ? 'Nên ổn định lập nghiệp tại quê nhà' : 'Nên đi xa rèn mở rồi chọn nơi an cư');

    var sPlaceFull = '';
    var sPlaceShort = '';
    if (placeType === 'away') {
      var reasonAway = awayNotes.slice(0, 3).join(', ') || ('Thiên Di có ' + (mainDiStar || 'cát tinh') + ' dẫn lối');
      var challengeTxt = diKyChallenge ? ', dù bước ra ngoài cần tự lực vượt áp lực công việc' : ', giúp gặp quý nhân và mở rộng tầm vóc';
      sPlaceFull = 'Nên lập nghiệp phương xa vì ' + reasonAway + challengeTxt + '.';
      sPlaceShort = 'Nên lập nghiệp phương xa vì ' + (awayNotes.slice(0, 2).join(', ') || reasonAway) + '.';
    } else if (placeType === 'home') {
      var reasonHome = homeNotes.slice(0, 2).join(', ') || ('Điền Trạch có ' + (mainDienStar || 'cát tinh') + ' giữ nền');
      sPlaceFull = 'Nên ổn định lập nghiệp tại quê nhà vì ' + reasonHome + ', thuận lợi tận dụng nền tảng gia đình và tích lũy lâu dài.';
      sPlaceShort = 'Nên ổn định tại quê nhà vì ' + reasonHome + ', dễ giữ vững cơ nghiệp.';
    } else {
      var mAway = awayNotes[0] || ('Thiên Di có ' + (mainDiStar || 'sao chủ chuyển động'));
      var mHome = homeNotes[0] || ('Điền Trạch giữ nền với ' + (mainDienStar || 'sao bản cung'));
      sPlaceFull = 'Nên đi xa rèn mở trước rồi tính chỗ an cư lâu dài vì ' + mAway + ' kéo ra ngoài mở cơ hội, song ' + mHome + ' vẫn giữ lực níu tại chỗ.';
      sPlaceShort = 'Nên đi xa mở mang trước rồi cân nhắc an cư vì ' + mAway + ' song hành ' + mHome + '.';
    }

    var sCareerFull = '';
    var sCareerShort = '';
    var flowPart = phiFlowNote ? (' ' + phiFlowNote) : '';
    if (careerMode === 'kinh_doanh') {
      sCareerFull = 'Về sự nghiệp, nên trọng kinh doanh riêng và tự làm chủ nhờ ' + songLocClause + flowPart + ', phát huy uy tín cá nhân và khả năng xoay vòng dòng tiền chủ động.';
      sCareerShort = 'Về sự nghiệp, nên trọng kinh doanh riêng và tự làm chủ nhờ ' + songLocClause + ', chủ động xoay vòng dòng tiền.';
    } else if (careerMode === 'dau_tu') {
      sCareerFull = 'Về sự nghiệp, nên theo hướng đầu tư và quản trị tài sản dựa trên ' + songLocClause + flowPart + ', ưu tiên nắm giữ giá trị sinh lời bền vững.';
      sCareerShort = 'Về sự nghiệp, nên kết hợp đầu tư tài sản nhờ ' + songLocClause + ' để tạo dòng lời bền.';
    } else {
      sCareerFull = 'Về sự nghiệp, nên đi lên từ ngành nghề chuyên môn và vị thế quản trị nhờ ' + songLocClause + flowPart + ', tích lũy thâm niên để bứt phá chắc chắn.';
      sCareerShort = 'Về sự nghiệp, nên phát triển từ ngành nghề chuyên môn đi lên nhờ ' + songLocClause + ', giữ đà tăng tiến vững.';
    }

    var sBdsFull = '';
    var sBdsShort = '';
    var dienTag = (dienSc.effChinh && dienSc.effChinh.length) ? dienSc.effChinh.join(' – ') : (mainDienStar || 'sao tại Điền Trạch');
    if (bdsMode === 'phan_vi_ky') {
      var dienPvkFrLap = evalPhanViKyFriction(chart, dienCell, dienPVKLap);
      var pvNhiNote = dienSongLocLap.mode === 'nhi_hop' ? (' kèm Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLocLap.nhCung) : '';
      var pvPhiNote = dienPhiLap.isMultiHopNgaFlow ? (' và mạch Tự Lộc chuyển Kỵ qua ' + dienPhiLap.ky1Cung + ' về ' + dienPhiLap.ky2Cung) : '';
      var pvTrietNote = dienPvkFrLap.hasTrietMobility ? ', Triệt giảm sát nhưng dễ chuyển trọ/đổi nhà nhiều lần mới yên' : '';
      var pvFlawNote = dienPvkFrLap.hasLivingFlaw ? ' và lưu ý chuyện hàng xóm, nhà cửa dễ bừa bộn' : '';
      sBdsFull = 'Về nhà đất, Điền Trạch đạt Phản Vi Kỳ Cách (' + dienTag + ' hội Tam Không và Song Lộc' + pvNhiNote + pvPhiNote + '): bước đầu vất vả vay vốn, chịu áp lực nợ' + pvTrietNote + pvFlawNote + ', nhưng Hóa Khoa giúp tiết chế rủi ro để tích lũy nhà đất vững.';
      sBdsShort = 'Về nhà đất, đạt Phản Vi Kỳ Cách: vất vả vay vốn' + (dienPvkFrLap.hasTrietMobility ? ', đổi chỗ ở nhiều lần' : '') + ' rồi tụ tài nhờ Hóa Khoa kiểm soát.';
    } else if (bdsMode === 'xoay_vong') {
      var hasTrietDien = dienCell.triet ? ' gặp Triệt' : '';
      var hasTuHoaDien = dienTuHoaLoc ? ' và tự sinh biến động tài sản' : '';
      sBdsFull = 'Về nhà đất, Điền Trạch có ' + dienTag + hasTrietDien + hasTuHoaDien + ' kết nối trục Tài Quan, phù hợp tích lũy bất động sản qua nhiều lần mua bán, sửa sang và nâng cấp thay vì giữ tĩnh một chỗ.';
      sBdsShort = 'Về nhà đất, Điền Trạch có ' + dienTag + hasTrietDien + ' hợp tích lũy bất động sản qua nhiều lần mua bán, sửa sang và nâng cấp.';
    } else if (bdsMode === 'giu_lau_dai') {
      sBdsFull = 'Về nhà đất, Điền Trạch có ' + dienTag + ' ổn định, thuận lợi mua giữ bất động sản lâu dài, cho thuê khai thác dòng tiền đều và truyền thừa bền vững.';
      sBdsShort = 'Về nhà đất, Điền Trạch có ' + dienTag + ' hợp mua giữ lâu dài và cho thuê ổn định.';
    } else if (bdsMode === 'than_trong') {
      sBdsFull = 'Về nhà đất, Điền Trạch có sát tinh biến động mạnh nên tránh lướt sóng mạo hiểm, ưu tiên tích lũy chậm chắc, giữ dự phòng tiền mặt và kiểm tra kỹ pháp lý trước khi mua.';
      sBdsShort = 'Về nhà đất, nên tránh lướt sóng mạo hiểm, ưu tiên giữ tiền mặt và kiểm tra kỹ pháp lý.';
    } else {
      sBdsFull = 'Về nhà đất, nên tích lũy từng bước chắc chắn từ nguồn thu chính, chọn tài sản có giá trị sử dụng thật để an cư bền vững.';
      sBdsShort = 'Về nhà đất, nên tích lũy dần từ thu nhập chính để an cư bền vững.';
    }

    var tailNote = hasConflict ? (' ' + disclaimerNote + '.') : '';
    var extraDetail = ' Cần bám sát nhịp vận trình từng giai đoạn, phối hợp chặt chẽ giữa Thân cư ' + thanCungKey + ' và quản trị rủi ro hợp đồng rõ ràng.';

    var candidates = [
      sPlaceFull + ' ' + sCareerFull + ' ' + sBdsFull + tailNote,
      sPlaceFull + ' ' + sCareerShort + ' ' + sBdsFull + tailNote,
      sPlaceShort + ' ' + sCareerShort + ' ' + sBdsFull + tailNote,
      sPlaceShort + ' ' + sCareerShort + ' ' + sBdsShort + tailNote
    ];

    var text = '';
    for (var ci = 0; ci < candidates.length; ci++) {
      var cand = cleanText(candidates[ci]);
      var wc = countWords(cand);
      if (wc >= 100 && wc <= 150) {
        text = cand;
        break;
      }
    }

    if (!text) {
      var base = cleanText(candidates[0]);
      var bw = countWords(base);
      if (bw < 100) {
        // Bổ sung 1 câu bám sát cấu trúc lá số nếu câu chữ quá ngắn (<100 từ)
        var baseBody = hasConflict ? cleanText(sPlaceFull + ' ' + sCareerFull + ' ' + sBdsFull) : base;
        var expanded = cleanText(baseBody + extraDetail + (hasConflict ? (' ' + disclaimerNote + '.') : ''));
        if (countWords(expanded) < 100) {
          expanded = cleanText(baseBody + extraDetail + ' Luôn giữ tỷ lệ vốn an toàn khi mở rộng quy mô làm ăn.' + (hasConflict ? (' ' + disclaimerNote + '.') : ''));
        }
        base = expanded;
      }
      if (countWords(base) > 150) {
        // Rút về phiên bản ngắn gọn nhất nhưng vẫn đủ 3 ý + disclaimer nếu cần
        base = cleanText(candidates[candidates.length - 1]);
        if (countWords(base) > 150) {
          base = cleanText(sPlaceShort + ' ' + sCareerShort + ' ' + sBdsShort);
        }
      }
      text = base;
    }

    if (!citedStars.length) {
      if (mainDiStar) citedStars.push(mainDiStar);
      if (mainDienStar) citedStars.push(mainDienStar);
      if (mainMenhStar) citedStars.push(mainMenhStar);
    }

    return {
      verdict: verdict,
      text: text,
      citedStars: citedStars.slice(0, 6)
    };
  }

  var api = {
    SECTION_TITLE: SECTION_TITLE,
    SECTION_TABS: SECTION_TABS,
    getSubjectName: getSubjectName,
    analyzeChart: analyzeChart,
    evalBenhTat: evalBenhTat,
    buildLapNghiepPhuongXa: buildLapNghiepPhuongXa,
    evalTamHon: evalTamHon,
    buildPersonalityBrief: buildPersonalityBrief,
    buildMajorCombos: buildMajorCombos,
    buildSchoolInsights: buildSchoolInsights,
    buildNhomBInsights: buildNhomBInsights,
    getPalaceEnrichment: getPalaceEnrichment,
    getScoreAdjustments: getScoreAdjustments,
    getGlobalMultiSchoolScore: getGlobalMultiSchoolScore,
    classifyKhongKiepTier: classifyKhongKiepTier,
    detectSongLocWithNhiHop: detectSongLocWithNhiHop,
    detectPhanViKyCach: detectPhanViKyCach,
    evalPhanViKyFriction: evalPhanViKyFriction,
    tracePhiTinhNgaCungChain: tracePhiTinhNgaCungChain,
    getNhiHopIdx: getNhiHopIdx,
    getLucHoiIdx: getLucHoiIdx,
    getTiepGiapIdx: getTiepGiapIdx
  };

  // Xuất đồng thời trên cả window.VQV_TONG_LUAN (chuẩn mới) và window.VQV_TONG_LUAN_KT (tương thích ngược)
  global.VQV_TONG_LUAN = api;
  global.VQV_TONG_LUAN_KT = api;
  if (typeof document !== 'undefined' && typeof Event !== 'undefined') {
    try {
      document.dispatchEvent(new Event('vqv:tongluan-ready'));
    } catch (e) {
      // Bỏ qua trong môi trường giả lập hạn chế Event
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
