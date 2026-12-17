/* ==========================================================================
 * VQV_STAR_INT — Kho tri thức tương tác từng sao & Cần/Kỵ gặp
 * Nguồn: KIEN THUC/ (TVUD 1-11, STK, Tu-vi-hien-dai, Tu-dien-Buu-Dinh, Nam-Phai-TK)
 * Khớp 100% 121 chuỗi sao do lapLaSo() sinh ra + alias Thiên Không(BĐ)
 * Pure Vanilla JS (defer-safe & Node vm-safe, 0 dependency ngoài)
 * ========================================================================== */
(function (global) {
  'use strict';

  var CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  var CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];

  function m12(n) {
    return ((n % 12) + 12) % 12;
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

  // Ngũ hành chuẩn theo index.html:835-853
  var STAR_HANH = {
    'Tử Vi': 'tho', 'Thiên Phủ': 'tho', 'Thiên Cơ': 'moc', 'Thiên Lương': 'moc',
    'Thái Dương': 'hoa', 'Liêm Trinh': 'hoa', 'Vũ Khúc': 'kim', 'Thất Sát': 'kim',
    'Thiên Đồng': 'thuy', 'Thái Âm': 'thuy', 'Tham Lang': 'thuy', 'Cự Môn': 'thuy', 'Thiên Tướng': 'thuy', 'Phá Quân': 'thuy',
    'Tả Phụ': 'tho', 'Hữu Bật': 'thuy', 'Văn Xương': 'kim', 'Văn Khúc': 'thuy', 'Thiên Khôi': 'hoa', 'Thiên Việt': 'hoa',
    'Kình Dương': 'kim', 'Đà La': 'kim', 'Hỏa Tinh': 'hoa', 'Linh Tinh': 'hoa', 'Địa Không': 'hoa', 'Địa Kiếp': 'hoa',
    'Hóa Lộc': 'moc', 'Hóa Quyền': 'moc', 'Hóa Khoa': 'moc', 'Hóa Kỵ': 'thuy', 'Lộc Tồn': 'tho', 'Thiên Mã': 'hoa',
    'Thiên Khốc': 'kim', 'Thiên Hư': 'kim', 'Thai Phụ': 'kim', 'Hoa Cái': 'kim', 'Bạch Hổ': 'kim', 'Lưu Niên Văn Tinh': 'kim', 'Âm Sát': 'kim',
    'Thiên Giải': 'moc', 'Địa Giải': 'moc', 'Giải Thần': 'moc', 'Đường Phù': 'moc', 'Đào Hoa': 'moc', 'Bát Tọa': 'moc', 'Ân Quang': 'moc', 'Tang Môn': 'moc',
    'Long Trì': 'thuy', 'Hồng Loan': 'thuy', 'Thiên Hỷ': 'thuy', 'Thiên Y': 'thuy', 'Thiên Diêu': 'thuy',
    'Tam Thai': 'thuy', 'Thanh Long': 'thuy', 'Bác Sĩ': 'thuy', 'Lưu Hà': 'thuy', 'Thiếu Âm': 'thuy',
    'Thiên Quan': 'hoa', 'Hỷ Thần': 'hoa', 'Phi Liêm': 'hoa', 'Tấu Thư': 'hoa', 'Tướng Quân': 'moc', 'Nguyệt Đức': 'hoa',
    'Thiên Đức': 'hoa', 'Long Đức': 'hoa', 'Thiên Hình': 'hoa', 'Thiên Không': 'hoa', 'Kiếp Sát': 'hoa', 'Phục Binh': 'hoa',
    'Quan Phủ': 'hoa', 'Quan Phù': 'hoa', 'Tử Phù': 'hoa', 'Tuế Phá': 'hoa', 'Điếu Khách': 'hoa', 'Trực Phù': 'hoa',
    'Bệnh Phù': 'hoa', 'Thái Tuế': 'hoa', 'Thiếu Dương': 'hoa', 'Lực Sĩ': 'hoa', 'Đại Hao': 'hoa', 'Tiểu Hao': 'hoa', 'Phá Toái': 'hoa', 'Đẩu Quân': 'hoa',
    'Quốc Ấn': 'tho', 'Phong Cáo': 'tho', 'Thiên Thọ': 'tho', 'Thiên Tài': 'tho', 'Thiên Phúc': 'tho', 'Thiên Quý': 'tho',
    'Thiên Trù': 'tho', 'Phượng Các': 'tho', 'Phúc Đức': 'tho', 'Cô Thần': 'tho', 'Quả Tú': 'tho',
    'Thiên La': 'tho', 'Địa Võng': 'tho', 'Thiên Thương': 'tho', 'Thiên Sứ': 'tho'
  };

  var HANH_LABEL = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ' };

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
  var BRIGHT_NAMES = ['Hãm địa', 'Bình hòa', 'Đắc địa', 'Vượng địa', 'Miếu địa'];

  var AM_DUONG_MAP = {
    'Tử Vi': 'Âm Thổ (-)', 'Thiên Cơ': 'Dương Mộc (+)', 'Thái Dương': 'Dương Hỏa (+)',
    'Vũ Khúc': 'Âm Kim (-)', 'Thiên Đồng': 'Dương Thủy (+)', 'Liêm Trinh': 'Âm/Dương Hỏa (+-)',
    'Thiên Phủ': 'Dương Thổ (+)', 'Thái Âm': 'Âm Thủy (-)', 'Tham Lang': 'Dương Mộc/Thủy (+)',
    'Cự Môn': 'Âm Thủy (-)', 'Thiên Tướng': 'Dương Thủy (+)', 'Thiên Lương': 'Dương Mộc (+)',
    'Thất Sát': 'Dương Kim (+)', 'Phá Quân': 'Âm Thủy (-)',
    'Văn Xương': 'Dương Kim (+)', 'Văn Khúc': 'Âm Thủy (-)',
    'Tả Phụ': 'Dương Thổ (+)', 'Hữu Bật': 'Âm Thủy (-)',
    'Thiên Khôi': 'Dương Hỏa (+)', 'Thiên Việt': 'Âm Hỏa (-)',
    'Lộc Tồn': 'Âm Thổ (-)', 'Kình Dương': 'Dương Kim (+)', 'Đà La': 'Âm Kim (-)',
    'Hỏa Tinh': 'Dương Hỏa (+)', 'Linh Tinh': 'Âm Hỏa (-)',
    'Địa Không': 'Âm Hỏa (-)', 'Địa Kiếp': 'Dương Hỏa (+)',
    'Hóa Lộc': 'Âm/Dương Mộc', 'Hóa Quyền': 'Dương Mộc (+)', 'Hóa Khoa': 'Dương Mộc (+)', 'Hóa Kỵ': 'Âm Thủy (-)',
    'Tuần': 'Không Vong dương (+)', 'Triệt': 'Không Vong âm (-)'
  };

  var SPELLING_ALIASES = {
    'Tràng Sinh': 'Trường Sinh',
    'Tả Phù': 'Tả Phụ',
    'Thiên Hỉ': 'Thiên Hỷ',
    'Bác Sỹ': 'Bác Sĩ',
    'Thiên Riêu': 'Thiên Diêu',
    'Phượng Cát': 'Phượng Các',
    'Thiên Không(BĐ)': 'Địa Không',
    'Thiên Không (BĐ)': 'Địa Không'
  };

  // Helper adapter đọc R từ R.cells (lapLaSo) hoặc fallback R.S
  function adaptR(R) {
    if (!R || typeof R !== 'object') return null;
    if (Array.isArray(R.cells) && R.cells.length === 12) return R;
    if (Array.isArray(R.S) && R.S.length === 12) {
      var menhIdx = typeof R.menh === 'number' ? m12(R.menh) : 0;
      var thanIdx = typeof R.than === 'number' ? m12(R.than) : menhIdx;
      var cells = [];
      for (var i = 0; i < 12; i++) {
        var sObj = R.S[i] || {};
        var cIdx = m12(i - menhIdx);
        cells.push({
          idx: i,
          chi: CHI[i],
          can: '',
          cung: CUNG[cIdx] + (i === thanIdx ? ' (Thân)' : ''),
          cungKey: CUNG[cIdx],
          menh: cIdx === 0,
          chinh: Array.isArray(sObj.c) ? sObj.c.slice() : [],
          phu: Array.isArray(sObj.p) ? sObj.p.slice() : [],
          luu: Array.isArray(sObj.l) ? sObj.l.slice() : [],
          ts: sObj.ts || '',
          tuan: !!sObj.tuan,
          triet: !!sObj.triet,
          phi: Array.isArray(sObj.phi) ? sObj.phi : [],
          tuHoa: Array.isArray(sObj.tuHoa) ? sObj.tuHoa : [],
          huongTam: Array.isArray(sObj.huongTam) ? sObj.huongTam : [],
          isDH: !!sObj.isDH
        });
      }
      return {
        opts: R.opts || { gender: typeof R.gender === 'number' ? R.gender : 1 },
        name: R.name || 'Bạn',
        nx: R.nx || R.year || 2026,
        lunar: R.lunar || {},
        cells: cells
      };
    }
    return null;
  }

  function getCellStars(cell) {
    if (!cell) return [];
    var out = [];
    var c = cell.chinh || [];
    var p = cell.phu || [];
    var l = cell.luu || [];
    for (var i = 0; i < c.length; i++) out.push(c[i]);
    for (var j = 0; j < p.length; j++) out.push(p[j]);
    for (var k = 0; k < l.length; k++) out.push(l[k]);
    if (cell.ts) out.push(cell.ts);
    if (cell.tuan) out.push('Tuần');
    if (cell.triet) out.push('Triệt');
    return out;
  }

  // Phát hiện Quan Phủ (vòng Thái Tuế, cạnh Long Trì, đối Điếu Khách) vs Quan Phù (vòng Bác Sĩ)
  function detectQuanPhuRing(palaceIdx, chart) {
    if (!chart || !chart.cells || typeof palaceIdx !== 'number') return 'thai_tue';
    var idx = m12(palaceIdx);
    var cell = chart.cells[idx];
    var opp = chart.cells[m12(idx + 6)];
    var cellStars = getCellStars(cell);
    var oppStars = getCellStars(opp);
    if (cellStars.indexOf('Long Trì') !== -1 || oppStars.indexOf('Điếu Khách') !== -1) {
      return 'thai_tue';
    }
    if (chart.lunar && typeof chart.lunar.y === 'number') {
      var yz = m12(chart.lunar.y - 4);
      if (idx === m12(yz + 4)) return 'thai_tue';
    }
    return 'bac_si';
  }

  // Chuẩn hóa danh sách tên mặc định cần chuyển sang "Bạn" (Unicode escape giữ mã nguồn sạch R5)
  var INVALID_SUBJECT_NAMES = [
    '\u0110\u01b0\u01a1ng S\u1ed1',
    '\u0111\u01b0\u01a1ng s\u1ed1',
    'Nguy\u1ec5n V\u0103n A',
    'Nh\u1eadt V\u01b0\u1ee3ng',
    'B\u1ea1n'
  ];

  var GROUP_LABELS = {
    chinh_tinh: 'Chính tinh',
    bang_tinh: 'Bàng tinh',
    sat_tinh: 'Sát tinh',
    tu_hoa: 'Tứ Hóa',
    khong_vong: 'Không Vong',
    trang_sinh: 'Vòng Trường Sinh',
    sao_luu: 'Sao Lưu'
  };

  function getSubjectName(R) {
    if (!R || typeof R.name !== 'string') return 'Bạn';
    var n = R.name.trim();
    if (!n) return 'Bạn';
    var lower = n.toLowerCase();
    for (var i = 0; i < INVALID_SUBJECT_NAMES.length; i++) {
      if (lower === INVALID_SUBJECT_NAMES[i].toLowerCase()) return 'Bạn';
    }
    return n;
  }

  function normalizeStarName(rawName, palaceIdx, R, context) {
    var s = String(rawName || '').trim();
    if (!s) return '';
    // Gỡ ký hiệu trang trí ở đầu chuỗi nếu click từ ô đã zoom hoặc thẻ overlay
    s = s.replace(/^[•★✨\-\s]+/, '').trim();
    if (SPELLING_ALIASES[s]) {
      s = SPELLING_ALIASES[s];
    }
    // Hỗ trợ click nhãn Tuần / Triệt viết hoa trong ô zoom
    if (/^TUẦN$/i.test(s)) s = 'Tuần';
    else if (/^TRIỆT$/i.test(s)) s = 'Triệt';
    // Gỡ nhãn độ sáng gắn kèm cuối tên sao như "Tử Vi (M)", "Thái Dương (V)" nhưng vẫn giữ "Thiên Không(BĐ)" đã map ở trên
    s = s.replace(/\s*\([MVDĐBH]\)\s*$/i, '').trim();
    if (SPELLING_ALIASES[s]) {
      s = SPELLING_ALIASES[s];
    }
    // Chỉ chuyển "Thiên Không" sang "Địa Không" khi có cờ sát tinh rõ ràng; dạng "Thiên Không(BĐ)" đã được map qua SPELLING_ALIASES
    if (s === 'Thiên Không' && context && context.isSatTinh === true) {
      return 'Địa Không';
    }
    // Chuẩn hóa sao Lưu có khoảng trắng như "L. Thái Tuế" -> "L.Thái Tuế"
    if (/^L\.\s+/.test(s)) {
      s = 'L.' + s.replace(/^L\.\s+/, '');
    }
    return s;
  }

  function item(star, reason) {
    return { star: star, reason: reason };
  }

  // Kho tri thức chuẩn 14 Chính tinh + Bàng tinh/Sát tinh/Tứ Hóa/Tuần-Triệt
  var STAR_DB = {
    // === 14 CHÍNH TINH ===
    'Tử Vi': {
      group: 'chinh_tinh',
      coreMeaning: 'Đế tinh hành Thổ, chủ định phận, sự gánh vác, suy nghĩ chuyển hóa thành hành động, con tim sự sống, bí mật và khả năng bao bọc.',
      canGap: [
        item('Thiên Phủ', 'Vua cần kho tàng và sự bao che của Thiên Phủ để thành thế Tử Phủ vững bền.'),
        item('Tả Phụ', 'Quân vương cần tả hữu phò tá mới có trợ lực thực thi quyết sách.'),
        item('Hữu Bật', 'Bổ trợ cánh tay phải giúp Tử Vi gánh vác công việc thực tế.'),
        item('Thai Phụ', 'Mang ý nghĩa phong thưởng, ân sủng giúp đế tinh có danh vị.'),
        item('Phong Cáo', 'Cùng Thai Phụ tôn vinh thành quả và uy tín lãnh đạo.'),
        item('Hóa Quyền', 'Biến ý định thành thực quyền và chế ngự được Thiên Hình.'),
        item('Hóa Khoa', 'Tạo nền tri thức và giải pháp xử lý tình huống chuẩn mực.'),
        item('Phượng Các', 'Khi đi cùng Thái Tuế giúp hành động có lý lẽ, được nể trọng.'),
        item('Linh Tinh', 'Tạo sự tinh vi, giúp mệnh lệnh ban ra sắc bén rõ ràng.')
      ],
      kyGap: [
        item('Triệt', 'Phá địa vị đế vương, làm lộ bí mật và dễ đẩy vào thế bên lề.'),
        item('Tuần', 'Gây thế Đế vô sở quyền, dễ bị gò bó khi đứng cô độc thiếu cát tinh phò trợ.'),
        item('Địa Không', 'Gặp Không Vong làm suy giảm uy quyền và sự ổn định của con tim.'),
        item('Địa Kiếp', 'Dễ tạo biến cố bất ngờ, mất vị thế hoặc tổn hại sức khỏe tim mạch.'),
        item('Thiên Không', 'Hội thành cách Tam Không làm mất thực quyền và sức sống.'),
        item('Hóa Kỵ', 'Khi đi kèm Thiên Hình dễ biến hành động thành vi phạm pháp luật nặng.'),
        item('Thiên Hình', 'Tạo áp lực hình khắc, cần Hóa Quyền chế hóa để tránh vướng lao lý.'),
        item('Tang Môn', 'Hội Tang Hư Khách chủ suy sụp, mất chỗ dựa tinh thần.'),
        item('Thiên Hư', 'Làm giảm thực chất quyền lực, suy bại uy tín.')
      ],
      coverageNote: 'Chuẩn hóa từ Tử Vi Ứng Dụng (TVUD1/TVUD2), Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Thiên Phủ': {
      group: 'chinh_tinh',
      coreMeaning: 'Tài tinh và kho tàng hành Thổ, chủ che chở, vỗ về, an ủi, tích lũy vật chất, lục phủ ngũ tạng và nhà lớn.',
      canGap: [
        item('Lộc Tồn', 'Kho tàng phải có tiền của tích trữ bên trong mới phát huy thế đệ nhất phú quý.'),
        item('Hóa Lộc', 'Giúp kho luôn có dòng tiền sinh sôi và sự sung túc lâu dài.'),
        item('Tả Phụ', 'Ưu tiên hàng đầu giúp bộ Phủ Tướng đắc lực và mở rộng quy mô.'),
        item('Hữu Bật', 'Trợ lực bảo vệ kho và nâng đỡ công việc quản lý.'),
        item('Thanh Long', 'Cứu giải hiệu quả khi Thiên Phủ bị Không Vong phủ nhận.'),
        item('Văn Xương', 'Giúp giàu có bền vững nhờ học vấn và văn tài.'),
        item('Văn Khúc', 'Tăng sự khéo léo trong quản trị tài sản và đối nhân xử thế.'),
        item('Hóa Khoa', 'Nâng cao uy tín quản lý kho và kiểm soát rủi ro.')
      ],
      kyGap: [
        item('Triệt', 'Kho bị phủ nhận toàn bộ, che chở nửa chừng dễ hóa thành trắng tay.'),
        item('Địa Không', 'Kho trống rỗng, tài chính hao hụt, tại Tật Ách dễ suy tạng.'),
        item('Địa Kiếp', 'Dễ thất thoát tài sản đột ngột hoặc tổn thương nội tạng.'),
        item('Thiên Không', 'Làm giảm sức chứa của kho tàng, tích lũy khó bền.'),
        item('Tang Môn', 'Hội Tang Hư Khách tạo cảnh lạnh lẽo, buồn thảm và đổ vỡ chỗ dựa.'),
        item('Thiên Hình', 'Bên vỗ về bên bắt bẻ, dễ trở nên phũ phàng khi đi kèm Hóa Kỵ.'),
        item('Hóa Kỵ', 'Sinh nghi kỵ trong quản lý tiền bạc hoặc kiện cáo giấy tờ nhà đất.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Vũ Khúc': {
      group: 'chinh_tinh',
      coreMeaning: 'Tài tinh hành Kim mang tính hành động, chủ tiền tệ, công trạng, sự ngắn ngủi, tính cô quả thứ hai, vũ khí và nhà vuông vắn.',
      canGap: [
        item('Lộc Tồn', 'Vũ Khúc vốn kiếm nhanh nhưng ngắn hạn, cần Lộc Tồn làm kho giữ tiền bền lâu.'),
        item('Hóa Lộc', 'Kích hoạt năng lực kinh doanh và dòng tiền thực tế mạnh mẽ.'),
        item('Hóa Quyền', 'Biến sự xúi giục hoặc tính cương quyết thành quyền ban lệnh rõ ràng.'),
        item('Hóa Khoa', 'Chuyển sức mạnh hành động thành tài năng chuyên môn có uy tín.'),
        item('Tả Phụ', 'Giúp giảm bớt tính đơn độc của Vũ Khúc và tăng hiệu quả thực thi.'),
        item('Hữu Bật', 'Hỗ trợ điều phối nhân sự và tài chính nhịp nhàng.'),
        item('Văn Xương', 'Giúp cân bằng chất võ bằng văn hóa, tránh dùng bạo lực.'),
        item('Thiên Khôi', 'Tăng quý nhân nâng đỡ và cơ hội thăng tiến rõ nét.')
      ],
      kyGap: [
        item('Quả Tú', 'Bản thân Vũ Khúc đã mang tính cô quả, gặp thêm Cô Quả thành cô độc cực độ.'),
        item('Cô Thần', 'Dễ tranh chấp tài sản và thu hẹp kết nối gia đình.'),
        item('Hỏa Tinh', 'Khi đồng cung Địa Kiếp hoặc Kình Dương dễ bạo phát bạo tàn, thương tích.'),
        item('Linh Tinh', 'Hội Xương Đà/La dễ rơi vào cách cục hiểm nghèo khi thiếu sao chế hóa.'),
        item('Địa Kiếp', 'Dễ mất tài sản bất ngờ theo thế nhân tài bị kiếp.'),
        item('Tang Môn', 'Công lao và thành tích dễ bị chôn vùi hoặc biến thành tang chứng.'),
        item('Kình Dương', 'Hội Cô Quả hoặc Kiếp Sát dễ tranh chấp tiền bạc dùng vũ lực.'),
        item('Hóa Kỵ', 'Đi kèm Thiên Hình dễ vướng sai phạm tài chính hoặc kiện tụng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Liêm Trinh': {
      group: 'chinh_tinh',
      coreMeaning: 'Tù tinh thanh bạch hành Hỏa, chủ dò xét ngầm, đạo đức, tiết hạnh, tính bền bỉ dài lâu, máu huyết và bệnh mãn tính.',
      canGap: [
        item('Lộc Tồn', 'Tạo cách trường tồn, giúp tài sản và vị thế bền vững lâu dài.'),
        item('Hóa Quyền', 'Giúp kiểm soát và sử dụng Thiên Hình đúng luật pháp, giữ uy nghiêm.'),
        item('Hóa Khoa', 'Chứng tỏ năng lực thanh liêm thực chất thay vì danh suông.'),
        item('Tả Phụ', 'Hoàn chỉnh bộ trợ lực cho Tử Phủ Vũ Tướng Liêm.'),
        item('Văn Xương', 'Nâng đỡ đạo đức, học vấn và danh tiếng bền lâu.'),
        item('Ân Quang', 'Tăng lòng nhân hậu và sự bao dung trong giám sát.'),
        item('Phượng Các', 'Giúp hóa giải tính hình ngục khi gặp Bạch Hổ.'),
        item('Thiên Mã', 'Tạo thế ngựa trung thành, bền bỉ theo đuổi mục tiêu xa.')
      ],
      kyGap: [
        item('Bạch Hổ', 'Khi thiếu Phượng Các dễ thành cách hình ngục cửa quan do lời nói.'),
        item('Hóa Kỵ', 'Làm hoen ố thanh danh, sinh nghi ngờ thất sủng và vướng rắc rối pháp lý.'),
        item('Thiên Hình', 'Kết hợp Hóa Kỵ dễ tạo án tù ngục hoặc bị giám sát khắc nghiệt.'),
        item('Triệt', 'Dễ làm suy giảm tiết hạnh, mất kiểm soát hoặc bị cai trị.'),
        item('Địa Kiếp', 'Phá vỡ nền nếp liêm khiết, qua vận Liêm Phá dễ lao đao tài sản.'),
        item('Thiên Hư', 'Dễ tạo vẻ thanh cao giả tạo, thiếu thực chất.'),
        item('Hỏa Tinh', 'Liêm mang tính Hỏa nóng nảy, gặp Hỏa thiếu chế hóa dễ bùng phát gây họa.')
      ],
      coverageNote: 'Chuẩn hóa từ Tử Vi Hiện Đại (Bài 207), TVUD1/TVUD2 và STK.'
    },
    'Thiên Tướng': {
      group: 'chinh_tinh',
      coreMeaning: 'Ấn tinh hành Thủy giàu tình cảm, chủ che chở, chăm sóc, hàn gắn, kế thừa, khuôn mặt và dễ nhạy cảm tâm lý.',
      canGap: [
        item('Hữu Bật', 'Thiên Tướng giúp người bằng hành động thực tế nên rất cần Hữu Bật tương trợ kịp thời.'),
        item('Tả Phụ', 'Tăng sức ảnh hưởng và thế quân bình với Phá Quân đối cung.'),
        item('Lộc Tồn', 'Giúp sự che chở có nền tảng vật chất vững chắc.'),
        item('Quốc Ấn', 'Tạo bộ ấn tín hoàn chỉnh cho công danh và trách nhiệm.'),
        item('Tuần', 'Tạo thế trung thành trọn vẹn, tình nghĩa bền chặt không dễ đứt gánh.'),
        item('Thai Phụ', 'Nhận được sự ghi nhận và ân thưởng xứng đáng.'),
        item('Phong Cáo', 'Nâng cao thanh danh và vị thế người giữ ấn.'),
        item('Ân Quang', 'Tăng nghĩa tình sâu nặng và khả năng hàn gắn.')
      ],
      kyGap: [
        item('Triệt', 'Kỵ nhất của Thiên Tướng: gây thế đứt gánh nửa chừng, lộ mặt hoặc vong ân.'),
        item('Thiên Hình', 'Tạo thế tương hình: dễ bắt bẻ, có sẹo hoặc thương tích vùng đầu mặt.'),
        item('Hóa Kỵ', 'Tạo thế tương kỵ: ghen tuông, vừa thương vừa ghét, tình cảm trắc trở.'),
        item('Địa Không', 'Làm mất thế quân bình, dễ bị ép buộc hoặc lận đận.'),
        item('Địa Kiếp', 'Khi hội Tuần, Cô Quả và Hỏa Linh dễ sinh stress tâm lý cực độ.'),
        item('Kình Dương', 'Tăng xung đột trực diện và thương tổn khuôn mặt.'),
        item('Đào Hoa', 'Tại cung Phu Thê dễ làm phát sinh chuyện tình cảm ngoài luồng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Thất Sát': {
      group: 'chinh_tinh',
      coreMeaning: 'Tướng tinh hành Kim, chủ sát phạt, công khai dò xét, được mất, đoạt quyền, phổi và sự áp đặt mạnh mẽ.',
      canGap: [
        item('Hóa Khoa', 'Giúp Thất Sát sử dụng uy quyền có khoa học, đúng đắn và khéo léo, tránh tù tội.'),
        item('Tuần', 'Giúp kiểm soát sự tranh đoạt trong giới hạn an toàn.'),
        item('Triệt', 'Chế ngự Thiên Không và sửa bớt cái sai nóng nảy của Thất Sát.'),
        item('Phượng Các', 'Biến sự cạnh tranh thành chiến thắng vẻ vang đáng nể.'),
        item('Hóa Quyền', 'Tập trung sức mạnh thành quyền uy chỉ huy chính danh.'),
        item('Tử Vi', 'Tạo cách Tử Sát chế hóa uy quyền, biến hung thành cát.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Cộng hưởng tính cướp đoạt và kích hoạt đại vận hiểm họa khi gặp nhiều sát tinh nặng.'),
        item('Thiên Không', 'Gây tai họa khó lường và sụp đổ bất ngờ.'),
        item('Hỏa Tinh', 'Dễ kích phát nóng giận hành hung, tai nạn cháy nổ hoặc gươm đao.'),
        item('Linh Tinh', 'Dễ gây hoảng loạn, thất kinh hoặc rắc rối tù tội.'),
        item('Kình Dương', 'Kết hợp Thiên Mã dễ sinh tai nạn giao thông hoặc va chạm dao kéo.'),
        item('Thiên Hình', 'Tăng sát khí áp bức, dễ dính pháp luật hoặc thương tật.'),
        item('Lộc Tồn', 'Khi đơn độc không hợp hành dễ thành thế cát xứ tàng hung, giữ mất phức tạp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, STK và Tử Vi Hiện Đại.'
    },
    'Phá Quân': {
      group: 'chinh_tinh',
      coreMeaning: 'Hao tinh hành Thủy, chủ phá cũ xây mới, cầm nắm hay buông bỏ, tháo ráp kỹ thuật, biến động bất ngờ và lá gan.',
      canGap: [
        item('Tuần', 'Giúp Phá Quân biết giữ lại những giá trị đúng đắn thay vì đập phá hết.'),
        item('Triệt', 'Giúp gạt bỏ cái sai lệch; đủ Tuần Triệt tạo thế nắm đúng bỏ sai.'),
        item('Đại Hao', 'Phá Quân chủ cải cách nên gặp Song Hao lại đổi mới thuận chiều.'),
        item('Tiểu Hao', 'Giúp luân chuyển tài sản hợp nhịp thay đổi.'),
        item('Phượng Các', 'Giúp sự khám phá mang nét tao nhã và được nể phục.'),
        item('Hóa Khoa', 'Mang lại phương pháp luận rõ ràng cho việc cải tổ.'),
        item('Hóa Quyền', 'Tăng bản lĩnh làm chủ trong công cuộc đổi mới.')
      ],
      kyGap: [
        item('Lộc Tồn', 'Lộc thích giữ còn Phá thích đập bỏ nên triệt tiêu nhau, dễ phá tán tài sản.'),
        item('Kình Dương', 'Đi với Hỏa hoặc Linh kích thích bạo phát, dễ gây tai ương bất ngờ.'),
        item('Hỏa Tinh', 'Làm tăng tính nóng nảy cực đoan trong phá cách.'),
        item('Linh Tinh', 'Dễ gây rối loạn kiểm soát và tổn thất nặng.'),
        item('Địa Kiếp', 'Dễ bị bắt giữ, lạm dụng hoặc mất sạch thành quả.'),
        item('Phi Liêm', 'Làm sự đổ vỡ diễn ra cực nhanh, hôn nhân dễ tan vỡ vội vàng.'),
        item('Hóa Kỵ', 'Kết hợp Thiên Hình dễ vướng kiện tụng hoặc thương tật lở loét.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Tham Lang': {
      group: 'chinh_tinh',
      coreMeaning: 'Dục tinh hành Thủy pha Mộc, chủ tham vọng đa ngành, tìm kiếm cơ hội, đào hoa thứ hai, bùng phát nhanh và làn da.',
      canGap: [
        item('Hỏa Tinh', 'Tạo cách Tham Hỏa tương phùng, biến khát vọng thành động lực phát phú nhanh.'),
        item('Linh Tinh', 'Tạo cách Tham Linh bộc phát tài lộc mạnh mẽ nhất là tại Sửu Mùi.'),
        item('Tuần', 'Giúp kiềm chế tham vọng đúng mực, kết hợp Hóa Khoa rất mãn nguyện.'),
        item('Hóa Lộc', 'Cung cấp nguồn lộc thực tế để thỏa chí kinh doanh.'),
        item('Lộc Tồn', 'Giữ được thành quả khi Tham Hỏa hoặc Tham Linh phát tài.'),
        item('Văn Xương', 'Dùng tri thức và văn hóa tiết chế dục vọng.'),
        item('Phượng Các', 'Nâng tầm phong thái và danh vọng cho khát vọng lớn.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Tạo cách lãng lý hành thuyền bấp bênh, dễ ghen tuông hoặc sụp đổ.'),
        item('Thiên Không', 'Hy vọng dễ tan vỡ hoặc tham vọng không điểm dừng.'),
        item('Kình Dương', 'Khi đã có Hỏa Linh rất kỵ Kình Dương sinh tranh đoạt bên ngoài.'),
        item('Bạch Hổ', 'Dễ gây xung đột nội bộ khi tranh giành quyền lợi.'),
        item('Đà La', 'Dễ sa đà vào hưởng thụ, lôi kéo sai đường.'),
        item('Tang Môn', 'Dễ nảy sinh tham lam bất chính hoặc ăn hối lộ.'),
        item('Hóa Kỵ', 'Đi với Thiên Diêu dễ gặp họa sông nước hoặc thị phi tình ái.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Nam Phái TK.'
    },
    'Thiên Cơ': {
      group: 'chinh_tinh',
      coreMeaning: 'Thiện tinh hành Mộc, chủ mưu trí, thời cơ, tính toán, cật vấn, chân tay thần kinh và nhà riêng nhiều cây cối hoặc xưởng máy.',
      canGap: [
        item('Thiên Lương', 'Tạo cặp Cơ Lương khéo léo, nhân hậu, hợp sư phạm và y dược.'),
        item('Thái Âm', 'Hoàn thiện bộ Cơ Nguyệt Đồng Lương tạo nền tảng trí tuệ vững.'),
        item('Tả Phụ', 'Giúp nhóm sao hiền hòa vượt lên nổi bật hơn người thường.'),
        item('Văn Xương', 'Phát huy tối đa năng lực tính toán, phân tích và văn bút.'),
        item('Hóa Khoa', 'Tăng chuyên môn nghiên cứu và xử lý sự cố chuẩn xác.'),
        item('Đại Hao', 'Đặc biệt tại Mão Dậu với Cự Môn tạo thế Đại Xảo đổi đời.'),
        item('Đào Hoa', 'Tăng sự khéo tay và duyên giao tiếp.'),
        item('Phượng Các', 'Cứu đỡ khi gặp Tang Môn để ngã rồi vẫn đứng dậy được.')
      ],
      kyGap: [
        item('Tang Môn', 'Phá hỏng thời cơ, ở Thiên Di dễ gặp tai nạn té ngã từ trên cao.'),
        item('Thiên Hư', 'Đi với Tuế Phá làm hỏng kế hoạch hoặc hư hại nhà cửa.'),
        item('Tuế Phá', 'Phá vỡ sự suôn sẻ của tính toán và cơ hội.'),
        item('Hỏa Tinh', 'Dễ gây chập cháy điện lửa, hoảng loạn hoặc sét đánh khi kèm Tuế Phá và Mộ.'),
        item('Linh Tinh', 'Gây bất ổn thần kinh và suy nghĩ ngơ ngẩn.'),
        item('Địa Kiếp', 'Làm cơ mưu bại lộ hoặc thương tổn chân tay huyết hư.'),
        item('Phong Cáo', 'Tại Thiên Di dễ biến tính cật vấn thành hỗn láo, phản bội.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình, STK và Nam Phái TK.'
    },
    'Thiên Đồng': {
      group: 'chinh_tinh',
      coreMeaning: 'Phúc tinh hành Thủy, chủ cộng đồng số đông, hòa đồng, trẻ thơ, sự thay đổi linh hoạt, vị giác dạ dày và nhà chung cư.',
      canGap: [
        item('Thiên Việt', 'Kích hoạt lòng thương người và phát phúc thực sự cho Thiên Đồng.'),
        item('Thiên Lương', 'Tạo bộ Đồng Lương phúc thọ, lành mạnh và dễ gặp may.'),
        item('Thái Âm', 'Khi Thái Âm sáng tạo thế Đồng Âm an nhàn, tình cảm thủy chung.'),
        item('Hồng Loan', 'Cùng Thiên Hỷ tạo hồng phúc thuận lợi trong công việc.'),
        item('Hóa Lộc', 'Giúp phúc tinh nổi bật thành công về tài chính.'),
        item('Hóa Khoa', 'Chuyển sự hòa đồng thành uy tín chuyên môn vững chắc.')
      ],
      kyGap: [
        item('Địa Không', 'Biến phúc tinh thành vô phúc, dễ thua lỗ làm ăn chung hoặc nạn tập thể.'),
        item('Địa Kiếp', 'Gây đói kém, bất ổn tiêu hóa và rủi ro khi đi xa.'),
        item('Thiên Hư', 'Đi với Tuế Phá khiến tâm tính thiếu chân thật và dễ đau dạ dày.'),
        item('Tuế Phá', 'Phá vỡ sự hòa hợp với cộng đồng xung quanh.'),
        item('Thai Phụ', 'Cùng Phong Cáo và Kỵ Hình dễ dẫn đến phản bội, tố cáo lẫn nhau.'),
        item('Linh Tinh', 'Khi thiếu Hóa Khoa dễ làm tinh thần bất ổn, nhạy cảm quá mức hoặc nóng nảy.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và STK.'
    },
    'Thiên Lương': {
      group: 'chinh_tinh',
      coreMeaning: 'Ấm tinh hành Mộc, chủ thọ phúc, nhân đức, che chở, thầy thuốc giáo viên, mái nhà cây cầu và khứu giác.',
      canGap: [
        item('Thiên Khôi', 'Thiên Lương vốn may mắn thụ động nên rất cần Khôi Việt để phát may.'),
        item('Thiên Việt', 'Giúp cơ hội cứu giải và phúc lộc bộc phát rõ rệt.'),
        item('Lộc Tồn', 'Khi thêm Tuần mang lại may mắn lớn về tiền bạc và điền sản.'),
        item('Hóa Khoa', 'Giữ vững sự trọng hậu, đạo đức và thành công học thuật.'),
        item('Văn Xương', 'Nâng đỡ năng lực giảng dạy, nghiên cứu và viết lách.'),
        item('Bệnh Phù', 'Duy nhất Thiên Lương hợp Bệnh Phù tạo thành thuốc hay thầy giỏi trị bệnh.'),
        item('Thái Dương', 'Khi Thái Dương sáng tạo thế Âm Dương Lương rực rỡ công danh.')
      ],
      kyGap: [
        item('Thiên Mã', 'Làm mất tính tĩnh tại nhân hậu, dễ thành Lương Mã phiêu đãng nay đây mai đó.'),
        item('Địa Không', 'Thiên Lương hành Mộc rất sợ Không Kiếp làm mất che chở và đau dạ dày.'),
        item('Địa Kiếp', 'Dễ rơi vào tai họa bất ngờ hoặc sụp đổ chỗ dựa.'),
        item('Hỏa Tinh', 'Mộc gặp Hỏa dễ hao tổn tinh thần và mất sự điềm tĩnh.'),
        item('Tang Môn', 'Làm tăng nguy cơ té ngã từ trên cao hoặc chuyện buồn gia đạo.'),
        item('Hóa Kỵ', 'Khi thiếu Hóa Khoa dễ mất lòng tin và vướng chuyện bạc nghĩa.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình và Tử Vi Hiện Đại.'
    },
    'Thái Âm': {
      group: 'chinh_tinh',
      coreMeaning: 'Tài tinh và điền tinh hành Thủy, chủ mặt trăng, người mẹ và nữ giới, sự kín đáo, mắt phải, thính giác và tử cung.',
      canGap: [
        item('Văn Xương', 'Khi Thái Âm sáng phát huy tối đa tài hoa văn chương nghệ thuật.'),
        item('Văn Khúc', 'Tăng sự tinh tế, nhạy cảm nghệ thuật và xuất thế vinh hoa.'),
        item('Thiên Khôi', 'Đóng vai trò khuếch đại danh tiếng và nâng đỡ khi Thái Âm sáng.'),
        item('Thiên Việt', 'Giúp mở rộng tầm ảnh hưởng và quý nhân nữ giới.'),
        item('Hóa Lộc', 'Tăng mạnh khả năng tích lũy tài sản và bất động sản.'),
        item('Tuần', 'Khi Thái Âm hãm địa, Tuần giúp được trọng vọng và giữ sự đúng đắn.'),
        item('Triệt', 'Khi Thái Âm hãm địa, Triệt giúp phá mây mù để rạng sáng trở lại.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Như mây đen che trăng, gây tối tăm, nghi kỵ, đau mắt phải hoặc bệnh phụ khoa.'),
        item('Thiên Diêu', 'Hội Đà Kỵ thành Tam Ám gây mù mờ, ám hại hoặc thị phi tình cảm.'),
        item('Đà La', 'Làm kéo dài sự u uất và trục trặc âm thầm.'),
        item('Địa Kiếp', 'Gây biến cố bất ngờ âm thầm và tổn hại tài sản điền trạch.'),
        item('Linh Tinh', 'Tạo bộ Âm Linh Kỵ dễ nhạy cảm tâm linh hoặc mất ngủ bất an.'),
        item('Tang Môn', 'Hội Tang Hư Khách dễ sinh ly tán buồn bã trong gia đình.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, Bửu Đình, Nam Phái TK và Tử Vi Hiện Đại.'
    },
    'Thái Dương': {
      group: 'chinh_tinh',
      coreMeaning: 'Quý tinh hành Hỏa, chủ mặt trời, ánh sáng công khai, công danh, người cha và nam giới, mắt trái thị giác và nhà mặt phố.',
      canGap: [
        item('Văn Xương', 'Khi Thái Dương sáng giúp công danh khoa bảng tỏa rạng.'),
        item('Văn Khúc', 'Tăng tài hùng biện và sức lan tỏa trong xã hội.'),
        item('Lộc Tồn', 'Giúp danh vọng đi kèm thực lực tài chính bền vững.'),
        item('Thiên Khôi', 'Cộng hưởng ánh sáng quý nhân nơi công sở và chính trường.'),
        item('Thiên Lương', 'Tạo bộ Dương Lương rực rỡ học vấn và nhân đức.'),
        item('Bát Tọa', 'Tạo cách thị tụng cung cấm, dễ ra vào chốn quyền quý.'),
        item('Tuần', 'Khi Thái Dương hãm địa, Tuần giúp xua tan mây mù để tỏa sáng.'),
        item('Triệt', 'Khi Thái Dương hãm địa, Triệt giúp mở lối thoát khỏi đêm tối.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Như hắc vân che mặt trời, gây thị phi công khai và bệnh mắt trái.'),
        item('Kình Dương', 'Kết hợp Hóa Kỵ và Kiếp Sát dễ dẫn đến phẫu thuật mắt hoặc xung đột.'),
        item('Đà La', 'Gây cách Dương Đà Kỵ Nhật làm suy giảm thị lực và cản trở công danh.'),
        item('Triệt', 'Khi Thái Dương đang sáng ở Mệnh hoặc Quan lại bị Triệt làm cản đường công danh.'),
        item('Địa Không', 'Ở nữ mệnh khi Thái Dương hãm dễ thêm lao khổ sớm.'),
        item('Tang Môn', 'Hội Tang Hư Khách và Cáo Phụ làm giảm uy tín và xung đột người thân nam.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2, STK, Nam Phái TK và Tử Vi Hiện Đại.'
    },
    'Cự Môn': {
      group: 'chinh_tinh',
      coreMeaning: 'Ám tinh hành Thủy, chủ ngôn ngữ, phản đối chất vấn, nghi kỵ thị phi, tài hùng biện, cửa chính, dòng chảy và vòm họng.',
      canGap: [
        item('Tuần', 'Trái với Triệt, Tuần giúp Cự Môn khai mở đúng đắn và nói năng có khuôn phép.'),
        item('Thanh Long', 'Tạo cách Lão bạng sanh châu, giúp lời nói có trọng lượng uy tín.'),
        item('Phượng Các', 'Khi đi với Tuế Hổ Phù tạo lý lẽ đanh thép được nể phục.'),
        item('Thái Tuế', 'Cùng Bạch Hổ và Thiên Hình rất hợp nghề luật sư, tranh tụng.'),
        item('Đại Hao', 'Giúp cải cách thông suốt và tạo cách Đại Hồng Môn khi thêm Hồng Loan.'),
        item('Văn Xương', 'Chuyển ngôn ngữ thành tác phẩm văn chương hoặc hợp đồng giá trị.'),
        item('Hóa Lộc', 'Giúp dùng lời nói và tư vấn tạo ra nguồn thu lớn.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Khắc tinh lớn nhất của Cự Môn: phản đối bị cấm đoán gây thị phi kiện tụng.'),
        item('Đà La', 'Hội Hóa Kỵ thành cách Cự Đà Kỵ rất hung về lời ăn tiếng nói.'),
        item('Triệt', 'Dễ khóa miệng, mất việc hoặc hỏng kế hoạch khi nghịch hành Thủy.'),
        item('Lộc Tồn', 'Khi không hợp hành Thủy dễ sinh bất mãn ngầm theo thế cát xứ tàng hung.'),
        item('Hỏa Tinh', 'Đi kèm Kình Dương dễ uất ức kéo dài không giải tỏa nổi.'),
        item('Lưu Hà', 'Đi cùng Hóa Kỵ và Kiếp Sát cần đặc biệt phòng tai nạn sông nước.')
      ],
      coverageNote: 'Chuẩn hóa từ Tử Vi Hiện Đại (Bài 206), TVUD1/TVUD2 và STK.'
    },

    // === KHÔNG VONG ===
    'Tuần': {
      group: 'khong_vong',
      coreMeaning: 'Không Vong mang dấu cộng (+), chủ người trong cuộc, sự bao bọc, phòng thủ, khuôn phép giáo dục và tuần hoàn.',
      canGap: [
        item('Hóa Khoa', 'Được trọng vọng, bảo toàn uy tín chuyên môn bên trong.'),
        item('Hóa Lộc', 'Giúp giữ lộc kín đáo và phát triển ổn định.'),
        item('Thiên Tướng', 'Tạo lòng trung thành trọn vẹn và tình nghĩa bền lâu.'),
        item('Thái Âm', 'Khi Thái Âm tối hãm, Tuần giúp làm sáng và nâng cao giá trị.'),
        item('Thái Dương', 'Khi Thái Dương tối hãm, Tuần giúp khai sáng từ nội tại.'),
        item('Phá Quân', 'Giúp Phá Quân giữ lại điều đúng và kiềm chế bốc đồng.'),
        item('Đào Hoa', 'Cùng Đà La và Xương Khúc tạo năng khiếu giáo dục đào tạo.')
      ],
      kyGap: [
        item('Địa Không', 'Tuần gom tụ cái xấu vào trong và hợp với Triệt thành Tam Không rất nặng.'),
        item('Địa Kiếp', 'Làm tai nạn hoặc khó khăn dồn nén lâu thoát ra.'),
        item('Hóa Kỵ', 'Cùng Thiên Hình dễ biến sai sót thành trọng tội.'),
        item('Bệnh Phù', 'Dễ tạo thế trúng bệnh hoặc phơi nhiễm kéo dài.'),
        item('Tử Vi', 'Dễ gây thế Đế vô sở quyền khi thiếu cát tinh phò tá.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 (mục Tuần - Triệt).'
    },
    'Triệt': {
      group: 'khong_vong',
      coreMeaning: 'Không Vong mang dấu trừ (-), chủ kẻ bên lề, sự bộc lộ ra ngoài, cắt bỏ, chế ngự sát tinh và thay đổi nửa chừng.',
      canGap: [
        item('Địa Không', 'Khi không có Tuần, Triệt giúp chế ngự và xóa bớt hung họa của Không Kiếp.'),
        item('Địa Kiếp', 'Giảm mạnh sức phá hoại của Địa Kiếp tại cung tọa thủ.'),
        item('Hỏa Tinh', 'Chế ngự sức nóng cháy nổ bất ngờ của Hỏa Tinh.'),
        item('Linh Tinh', 'Làm dịu bớt tác động cực đoan của Linh Tinh.'),
        item('Phá Quân', 'Giúp cắt bỏ cái sai lệch để cải tổ đúng hướng.'),
        item('Thái Âm', 'Khi Thái Âm hãm địa, Triệt làm lộ ánh sáng trở lại.')
      ],
      kyGap: [
        item('Thiên Tướng', 'Kỵ nhất: gây đứt gánh nửa chừng, lộ mặt hoặc vong ân.'),
        item('Thiên Phủ', 'Làm kho tàng bị phủ nhận, che chở nửa vời.'),
        item('Cự Môn', 'Khóa miệng, dễ mất việc hoặc trắng tay khi nghịch hành Thủy.'),
        item('Quốc Ấn', 'Dễ làm mất chức hoặc khó cầm ấn tín lâu dài.'),
        item('Lộc Tồn', 'Làm chiết giảm tài sản thừa kế và nguồn tích trữ.'),
        item('Hóa Kỵ', 'Đi với Thiên Hình dễ bị cai trị, kiểm soát hoặc chỉ trích công khai.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 (mục Tuần - Triệt) và Nam Phái TK.'
    },

    // === TỨ SÁT TINH & KÌNH ĐÀ ===
    'Địa Không': {
      group: 'sat_tinh',
      coreMeaning: 'Sát tinh hành Hỏa an theo giờ sinh (trong Bửu Đình gọi là Thiên Không (BĐ), phân biệt với Thiên Không sao năm). Áp dụng 3 tầng Không Kiếp: Tầng 1 (đơn thuần, không Sát+Hao và không Kỵ/Hình) chỉ chủ thuở ban đầu vất vả, tiền kiếm ra phải đổ mồ hôi mới bền — biết "Dụng" thì dễ vay ngân hàng (Tài vay đầu tư, Điền vay mua nhà đất), chưa hẳn là xấu; Tầng 2 (+ Lục sát + Hao Bại) mới xấu; Tầng 3 (+ Kỵ/Hình) xấu nhất dễ vi phạm pháp luật, bất chấp làm liều.',
      canGap: [
        item('Triệt', 'Khi không đi kèm Tuần, Triệt giúp chế ngự cái không để giảm họa.'),
        item('Hóa Lộc', 'Khi Không Kiếp ở Tầng 1 (không Lục sát + Hao Bại, không Kỵ/Hình), hội Hóa Lộc / Lộc Tồn dễ "Dụng" làm đòn bẩy vay đầu tư hoặc vay mua nhà đất.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Hợp thành bộ Không Kiếp: đơn thuần Tầng 1 chỉ vất vả ban đầu và nhạy đòn bẩy vốn vay; nhưng khi tụ thêm Lục sát + Hao Bại mới xấu mạnh.'),
        item('Hỏa Tinh', 'Gây biến động khẩn cấp hoặc cháy nổ khi đi kèm Hao Bại / Kỵ Hình.'),
        item('Linh Tinh', 'Kích hoạt biến cố bất ngờ và áp lực thần kinh khi tụ Sát Hao.'),
        item('Kình Dương', 'Kết hợp Lục sát + Hao Bại đẩy Không Kiếp lên Tầng 2 (hao tán, tranh chấp).'),
        item('Hóa Kỵ', 'Hội cùng Lục sát + Hao Bại + Thiên Hình đẩy lên Tầng 3 xấu nhất: dễ vi phạm pháp luật, bất chấp làm liều.'),
        item('Thiên Hình', 'Cùng Hóa Kỵ và Lục sát tạo Tầng 3 xấu nhất (phạm pháp, kiện tụng, làm liều).'),
        item('Tuần', 'Tạo thế Tam Không (Tuần – Triệt – Thiên Không BĐ) làm biến đổi mạnh bộ Tử Phủ Vũ Tướng và Đồng Lương.')
      ],
      coverageNote: 'Phân biệt rạch ròi với Thiên Không (Bàng tinh sau Thái Tuế); hỗ trợ alias Thiên Không(BĐ) & chuẩn 3 tầng Không Kiếp.'
    },
    'Địa Kiếp': {
      group: 'sat_tinh',
      coreMeaning: 'Sát tinh hành Hỏa an theo giờ sinh (cặp Không Kiếp cùng Địa Không / Thiên Không BĐ). Chuẩn 3 tầng: Tầng 1 (đơn thuần, không Lục sát + Hao Bại và không Kỵ/Hình) chưa hẳn là xấu — thuở ban đầu vất vả, phải đổ mồ hôi mới bền, biết "Dụng" dễ vay ngân hàng đầu tư (Tài) hoặc mua nhà đất (Điền); Tầng 2 (+ Lục sát + Hao Bại) mới xấu; Tầng 3 (+ Kỵ/Hình) xấu nhất dễ vi phạm pháp luật, bất chấp làm liều.',
      canGap: [
        item('Triệt', 'Giúp ngăn chặn và xóa giảm phần nào sức công phá của Địa Kiếp.'),
        item('Hóa Lộc', 'Ở Tầng 1 không Sát+Hao và không Kỵ/Hình, kết hợp Hóa Lộc/Hữu Bật/Quý tinh giúp xoay đòn bẩy vốn đầu tư hiệu quả.')
      ],
      kyGap: [
        item('Địa Không', 'Hợp thành bộ Không Kiếp: Tầng 1 chỉ vất vả ban đầu mới bền; Tầng 2 (+ Lục sát + Hao Bại) mới xấu, dễ hao tán.'),
        item('Hỏa Tinh', 'Tăng nguy cơ cháy nổ, nóng nảy khi tụ cùng Hao Bại.'),
        item('Linh Tinh', 'Dễ gây biến động tâm lý hoặc sự cố đột ngột khi hội Sát Hao.'),
        item('Hóa Kỵ', 'Kết hợp Lục sát + Hao Bại + Thiên Hình thành Tầng 3 xấu nhất: dễ vi phạm pháp luật, bất chấp làm liều.'),
        item('Thiên Hình', 'Cùng Hóa Kỵ và Lục sát tạo Tầng 3 xấu nhất (vi phạm pháp luật, kiện tụng nặng).'),
        item('Phục Binh', 'Dễ gặp trộm cắp, lừa đảo khi hội thêm Sát Hao Kỵ Hình.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 (Bửu Đình), Tử Vi Hiện Đại & Quy tắc 3 tầng Không Kiếp.'
    },
    'Hỏa Tinh': {
      group: 'sat_tinh',
      coreMeaning: 'Sát tinh hành Hỏa, chủ nhiệt lượng, ngọn lửa, sự khẩn cấp nóng nảy, bùng phát nhanh và các ngành điện năng kỹ thuật nhiệt.',
      canGap: [
        item('Tham Lang', 'Hợp nhất thành cách Tham Hỏa phát tài nhanh nhờ khát vọng mạnh.'),
        item('Hóa Khoa', 'Chuyển lửa thành chuyên môn kỹ thuật điện, năng lượng, luyện kim an toàn.'),
        item('Triệt', 'Giúp chế ngự sức nóng và hạn chế cháy nổ.')
      ],
      kyGap: [
        item('Thiên Việt', 'Đi kèm Thiên Hình dễ gây sét đánh, cháy nổ hoặc bỏng nặng.'),
        item('Kình Dương', 'Đi với Sát Phá Tham hoặc Cự Môn dễ bùng phát bạo loạn hoặc quẫn trí.'),
        item('Địa Không', 'Gây họa khẩn cấp bất ngờ khó lường.'),
        item('Địa Kiếp', 'Tăng nguy cơ hỏa hoạn và tổn thất cấp tốc.'),
        item('Thiên Cơ', 'Hội Tuế Phá và Mộ ở Điền Trạch cần đề phòng chập điện sét đánh.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Linh Tinh': {
      group: 'sat_tinh',
      coreMeaning: 'Sát tinh hành Hỏa mang tính âm, chủ ánh sáng điện tử, tính tinh vi, lạnh ngầm, mệnh lệnh, rơi rụng và yếu tố tâm linh.',
      canGap: [
        item('Tử Vi', 'Mang lại sự tinh vi sắc bén giúp mệnh lệnh ban ra rõ ràng.'),
        item('Tham Lang', 'Tạo cách Tham Linh phát phú bộc phát mạnh mẽ.'),
        item('Hóa Quyền', 'Tạo thế Linh Quyền ban lệnh uy lực.'),
        item('Hóa Khoa', 'Ứng dụng tốt vào kỹ thuật điện tử, công nghệ cao.'),
        item('Hồng Loan', 'Cùng Tấu Thư và Đào Hoa tạo sức hút nghệ sĩ tỏa sáng.')
      ],
      kyGap: [
        item('Thiên Đồng', 'Dễ gây bất ổn tinh thần hoặc thái quá cảm xúc khi thiếu Hóa Khoa.'),
        item('Thiên Lương', 'Mộc gặp lửa làm giảm sự điềm tĩnh che chở.'),
        item('Địa Không', 'Dễ gây rối loạn thần kinh hoặc biến cố đột ngột.'),
        item('Địa Kiếp', 'Kích hoạt tai họa ngầm khó phòng tránh.'),
        item('Thái Âm', 'Đi cùng Hóa Kỵ tạo bộ Âm Linh Kỵ dễ bất an giấc ngủ và chuyện tâm linh.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Kình Dương': {
      group: 'sat_tinh',
      coreMeaning: 'Sao lưỡng tính hành Kim (luôn đứng trước Lộc Tồn), chủ mũi nhọn tiên phong, chống đối, bộc lộ sớm, sự cứng rắn và dao kéo.',
      canGap: [
        item('Phượng Các', 'Hội Thái Tuế tạo cách thắng lợi công khai và được tán dương.'),
        item('Đào Hoa', 'Cùng Hồng Loan hoặc Thiên Hỷ làm tăng sự đắc ý và sức bật.'),
        item('Tuần', 'Giúp kiểm soát mũi nhọn thành thế phòng vệ chủ động.'),
        item('Hóa Lộc', 'Khi đi cùng Song Hao vẫn có thể kinh doanh sinh lời tốt.')
      ],
      kyGap: [
        item('Hỏa Tinh', 'Với Sát Phá hoặc Cự Môn dễ gây nóng nảy quá độ và tai nạn.'),
        item('Hóa Kỵ', 'Tạo thế ganh tị, cương kỷ va chạm trực diện.'),
        item('Địa Không', 'Làm khuếch đại mức độ tai họa.'),
        item('Thiên Hư', 'Dễ gặp chống đối thất bại và suy thoái.'),
        item('Thiên Hình', 'Tăng nguy cơ dao kéo, phẫu thuật hoặc va chạm pháp luật.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 (mục Kình - Đà) và Bửu Đình.'
    },
    'Đà La': {
      group: 'sat_tinh',
      coreMeaning: 'Sao lưỡng tính hành Kim (luôn đứng sau Lộc Tồn), chủ che chắn hậu vệ, trì hoãn, kéo dài, chìm sâu và lôi kéo ngầm.',
      canGap: [
        item('Phượng Các', 'Cùng Thái Tuế tạo sức hấp dẫn thuyết phục người khác nghe theo.'),
        item('Đào Hoa', 'Cùng Tuần và Xương Khúc rất hợp công tác giáo dục đào tạo.'),
        item('Triệt', 'Giúp cắt bớt tính trì trệ và cản trở kéo dài.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Cùng Thiên Diêu tạo bộ Tam Ám gây đố kỵ ngầm, mù mờ và lây họa.'),
        item('Thiên Hình', 'Tạo thế sa lưới, mắc bẫy rắc rối kéo dài.'),
        item('Tang Môn', 'Dễ gặp chuyện buồn kéo dài hoặc yếu tố tâm linh.'),
        item('Long Trì', 'Ở Điền Trạch hoặc tam hợp dễ gần kênh rãnh nước thải ô nhiễm.'),
        item('Địa Kiếp', 'Kéo dài thời gian khắc phục hậu quả tai họa.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 (mục Kình - Đà) và Nam Phái TK.'
    },

    // === 4 TỨ HÓA ===
    'Hóa Lộc': {
      group: 'tu_hoa',
      coreMeaning: 'Tứ Hóa hành Mộc, chủ tài lộc sinh sôi, sự chăm sóc, thuận lợi và khả năng chuyển hóa năng lực thành tiền bạc.',
      canGap: [
        item('Lộc Tồn', 'Tạo cách Song Lộc vừa biết kiếm tiền vừa có kho giữ tiền.'),
        item('Đế Vượng', 'Giúp tài lộc vượng phát mạnh mẽ và dễ tụ.'),
        item('Thiên Mã', 'Cùng Trường Sinh tạo thế buôn bán đi xa hanh thông.'),
        item('Hóa Khoa', 'Vừa có tài lộc vừa có danh tiếng chuyên môn bảo vệ.'),
        item('Hóa Quyền', 'Tạo bộ Tam Hóa nâng tầm quy mô tài chính và quyền lực.')
      ],
      kyGap: [
        item('Thiên Không', 'Tạo thế Hao Không Lộc khiến tiền vào rồi lại ra về tay trắng.'),
        item('Địa Không', 'Tiền bạc dễ bị lợi dụng hoặc mất oan.'),
        item('Phục Binh', 'Tạo thế Phục Lộc dễ mất tiền cho vay không đòi được.'),
        item('Phá Quân', 'Dễ chi tiêu hoặc cải tổ quá đà làm hao hụt vốn.'),
        item('Đại Hao', 'Tiền trôi nhanh như nước khi thiếu phương án kinh doanh sinh lời.'),
        item('Tuyệt', 'Khi đứng cùng tử tuyệt thì đồng tiền kiếm được rất chật vật.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Nam Phái TK.'
    },
    'Hóa Quyền': {
      group: 'tu_hoa',
      coreMeaning: 'Tứ Hóa hành Mộc, chủ uy quyền, chức vụ, năng lực điều hành, quyền quyết định và sự nể trọng.',
      canGap: [
        item('Hóa Lộc', 'Quyền lực gắn liền với nguồn lực tài chính dồi dào.'),
        item('Hóa Khoa', 'Quyền hành có tri thức và sự công nhận chuyên môn.'),
        item('Linh Tinh', 'Tạo thế Linh Quyền ban lệnh rõ ràng và quyết đoán.'),
        item('Thiên Hình', 'Tạo quyền thực thi kỷ luật và pháp chế hợp pháp.'),
        item('Thiên Khốc', 'Tạo cách Khốc Quyền dễ nổi danh nhờ tiếng nói mạnh.')
      ],
      kyGap: [
        item('Đại Hao', 'Hội Không Kiếp dễ bị đấu đá, đẩy đuổi dẫn đến mất quyền.'),
        item('Địa Không', 'Làm quyền lực mất thực chất hoặc sụp đổ bất ngờ.'),
        item('Kình Dương', 'Cùng Không Kiếp dễ gây tranh giành quyền lực căng thẳng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Hóa Khoa': {
      group: 'tu_hoa',
      coreMeaning: 'Tứ Hóa hành Mộc, chủ học thuật, tầm quan trọng, sự khéo léo, chuyên môn sâu và khả năng tìm giải pháp.',
      canGap: [
        item('Hóa Quyền', 'Củng cố vị thế chuyên gia và khả năng điều hành.'),
        item('Hóa Lộc', 'Tri thức chuyển hóa thành giá trị kinh tế.'),
        item('Thiên Khôi', 'Tạo cách Khôi Khoa dễ đỗ đạt đứng đầu.'),
        item('Văn Xương', 'Nâng cao thành tích học tập, thi cử và nghiên cứu.'),
        item('Hóa Kỵ', 'Biến Kỵ thành kỹ thuật chuyên sâu, lời khuyên y khoa hoặc kỳ tài.'),
        item('Thiên Hình', 'Rất hợp ngành luật pháp, kiểm toán và quy chuẩn.')
      ],
      kyGap: [
        item('Địa Không', 'Có thể biến Hóa Khoa thành khoa nạn khi sát tinh quá mạnh.'),
        item('Địa Kiếp', 'Làm giải pháp bị phá vỡ, cần cảnh giác dù có cát tinh.'),
        item('Thiên Hình', 'Khi gặp cả Hóa Kỵ và Thiên Hình cùng lúc vẫn dễ vướng tội nặng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Hóa Kỵ': {
      group: 'tu_hoa',
      coreMeaning: 'Tứ Hóa hành Thủy, chủ đố kỵ, nghi ngờ, cấm đoán, giới luật, kỹ thuật chuyên sâu và tính kỳ tài khi được chế hóa.',
      canGap: [
        item('Hóa Khoa', 'Chế hóa Kỵ thành năng lực kỹ thuật, tư vấn đúng đắn hoặc kỳ tài.'),
        item('Hóa Quyền', 'Tạo quyền lực kiểm soát và ban hành quy định.'),
        item('Thanh Long', 'Cùng Lưu Hà tạo cách Long Kỵ Hà mang lại vận hội hanh thông.')
      ],
      kyGap: [
        item('Cự Môn', 'Khắc tinh số một: phản đối gặp cấm đoán sinh thị phi nặng nề.'),
        item('Thiên Hình', 'Tạo bộ Kỵ Hình dễ vi phạm pháp luật hoặc vướng kiện tụng.'),
        item('Đà La', 'Cùng Thiên Diêu thành Tam Ám gây hiểu lầm, ám hại và bệnh mắt.'),
        item('Địa Kiếp', 'Dễ phát sinh nghiệp xấu hoặc tổn thất khó lường.'),
        item('Hỏa Tinh', 'Gây uất ức nóng giận dễ bùng thành sự cố.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },

    // === BÀNG TINH HÀNG CAN & HÀNG CHI (CÓ MỤC CẦN/KỴ TRONG TVUD / STK) ===
    'Lộc Tồn': {
      group: 'bang_tinh',
      coreMeaning: 'Tài tinh hành Thổ thuộc vòng Bác Sĩ, chủ sự tồn tại, kho để dành, tích lũy bền vững và giữ gìn tài sản.',
      canGap: [
        item('Thiên Phủ', 'Giữ kho đầy đặn, tạo nền tảng tài sản bền vững.'),
        item('Vũ Khúc', 'Giữ được dòng tiền hành động thành tài sản dài lâu.'),
        item('Liêm Trinh', 'Tạo cách trường tồn cả về tiền bạc lẫn uy tín.'),
        item('Hóa Lộc', 'Tạo bộ Song Lộc vừa sinh tài vừa giữ của.'),
        item('Cô Thần', 'Giúp giữ gìn chặt chẽ thành quả không bị thất thoát.'),
        item('Quả Tú', 'Tăng khả năng tích lũy độc lập, khó hao hụt.'),
        item('Lưu Hà', 'Giúp lưu trữ và duy trì dòng tài chính ổn định.')
      ],
      kyGap: [
        item('Phá Quân', 'Đồng cung hoặc xung chiếu tạo thế Lộc phùng xung Phá, dễ tán tài.'),
        item('Cự Môn', 'Dễ sinh thế cát xứ tàng hung, tích lũy kèm bất mãn ngầm.'),
        item('Thiên Không', 'Kho trống rỗng, tiền bạc khó tụ.'),
        item('Địa Kiếp', 'Nguy cơ mất mát tài sản đột ngột.'),
        item('Hóa Kỵ', 'Gây tranh chấp hoặc lo âu vì tiền bạc.'),
        item('Triệt', 'Làm chiết giảm tài sản thừa kế hoặc nguồn tích trữ.')
      ],
      coverageNote: 'Chuẩn hóa quy tắc giữ kho tài sản và độ tụ của Lộc Tồn theo từng cung vị.'
    },
    'Bác Sĩ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao khởi đầu vòng Bác Sĩ hành Thủy (luôn đồng cung Lộc Tồn), chủ sự học rộng biết nhiều hoặc phản biện bài xích khi thiếu văn tinh.',
      canGap: [
        item('Văn Xương', 'Giúp Bác Sĩ phát huy đúng chất học rộng hiểu sâu.'),
        item('Văn Khúc', 'Tăng khả năng diễn đạt tri thức mạch lạc.'),
        item('Hóa Khoa', 'Khẳng định chuyên môn học thuật và uy tín nghề nghiệp.'),
        item('Thiên Khôi', 'Mở rộng cơ hội nâng đỡ trong học vấn và công việc.')
      ],
      kyGap: [
        item('Triệt', 'Dễ đẩy tính phản biện thành bài trừ quyết liệt, gây căng thẳng.'),
        item('Hóa Kỵ', 'Dễ chuyển từ học thuật sang tranh luận gay gắt thị phi.'),
        item('Phá Quân', 'Làm suy giảm sự điềm tĩnh tích lũy tri thức.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 (vòng Lộc Tồn - Bác Sĩ).'
    },
    'Lực Sĩ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ sự gắng sức bằng ý chí hoặc thể lực, lôi kéo và tính chịu áp lực thực thi.',
      canGap: [
        item('Hóa Lộc', 'Sự gắng sức được đền đáp xứng đáng bằng thành quả tài chính.'),
        item('Văn Xương', 'Nỗ lực có văn hóa và phương pháp rõ ràng.'),
        item('Đào Hoa', 'Tạo sức hút và sự thuận lợi khi hợp tác.'),
        item('Thái Dương', 'Giúp làm việc đắc lực, bền bỉ và sáng suốt.')
      ],
      kyGap: [
        item('Kình Dương', 'Cùng Vũ Khúc và Cô Quả dễ sinh tranh giành bằng vũ lực.'),
        item('Địa Kiếp', 'Dễ gắng sức vô ích hoặc gặp rủi ro bạo lực.'),
        item('Thiên Hình', 'Kết hợp Hóa Kỵ dễ vi phạm quy định trong lúc nóng vội.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Thanh Long': {
      group: 'bang_tinh',
      coreMeaning: 'Cát tinh vòng Bác Sĩ hành Thủy, chủ thanh danh, tuyên bố chính thức, dòng sông, sự hòa hợp và thanh toán xong xuôi.',
      canGap: [
        item('Thiên Phủ', 'Cứu giải Thiên Phủ khi bị Không Vong phủ nhận.'),
        item('Cự Môn', 'Tạo cách Lão bạng sanh châu, giúp lời nói có trọng lượng.'),
        item('Phượng Các', 'Hội thành Long Phượng tạo uy tín đáng ngưỡng mộ.'),
        item('Lưu Hà', 'Cùng Hóa Kỵ tạo cách Long Kỵ Hà mang lại vận hội tốt.'),
        item('Bạch Hổ', 'Cùng Hoa Cái giúp hóa giải hung tính thành thanh sạch.')
      ],
      kyGap: [
        item('Địa Không', 'Làm suy giảm sự thanh bình và uy tín lời nói.'),
        item('Thiên Hư', 'Cùng Tuế Phá dễ thành hư danh, thêu dệt thiếu thực chất.'),
        item('Thất Sát', 'Kém hòa hợp với cục diện Sát Phá Tham khi thiếu cát tinh điều phối.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1/TVUD2.'
    },
    'Tiểu Hao': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ sự tiêu pha, luân chuyển, trao đổi mua bán ở mức độ vừa phải và linh hoạt.',
      canGap: [
        item('Hóa Lộc', 'Giúp tiền bạc luân chuyển kinh doanh sinh lời.'),
        item('Thiên Mã', 'Hỗ trợ buôn bán dịch chuyển và thương mại.'),
        item('Đào Hoa', 'Cùng Hồng Loan và Thiên Hỷ tạo sự thay đổi vui vẻ.'),
        item('Phá Quân', 'Hỗ trợ cải cách và đổi mới đúng hướng.')
      ],
      kyGap: [
        item('Thiên Hư', 'Cùng Tuế Phá tạo thế Hư Hao gây hao hụt khó tụ.'),
        item('Địa Không', 'Làm mất tác dụng đầu tư và dễ thất thoát.'),
        item('Hỏa Tinh', 'Tạo thế Hỏa Hao gây chi tiêu khẩn cấp mất kiểm soát.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Đại Hao': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ biến động lớn, chi tiêu quy mô rộng, cải cách và mua bán bất động sản khi hợp cách.',
      canGap: [
        item('Hóa Lộc', 'Tại Mão Dậu hoặc đi cùng Thiên Mã rất lợi buôn bán và bất động sản.'),
        item('Cự Môn', 'Cùng Thiên Cơ tại Mão Dậu tạo thế Đại Xảo mở cơ hội đổi đời.'),
        item('Hồng Loan', 'Tạo đại hồng phúc hoặc đại mỹ nhân tùy ngữ cảnh cung.'),
        item('Phá Quân', 'Tạo động lực cải tổ mạnh mẽ theo chiều hướng tích cực.')
      ],
      kyGap: [
        item('Thiên Hư', 'Hội Tuế Phá thành Hư Hao, bộ bại tinh nặng dễ phá sản kinh doanh.'),
        item('Địa Kiếp', 'Gây thất thoát tài sản lớn và khó gượng dậy.'),
        item('Cô Thần', 'Khi đi kèm Tang Hư Khách dễ thành cảnh mua phiền mua khổ.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Tướng Quân': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Mộc, chủ tình cảm gắn bó, bảo vệ, kế tục và ấn tượng sâu sắc trong quan hệ.',
      canGap: [
        item('Quốc Ấn', 'Tạo bộ Tướng Ấn chủ sự gắn bó, uy tín và trách nhiệm cao.'),
        item('Tuần', 'Giữ trọn tình nghĩa và lòng trung thành lâu bền.'),
        item('Hồng Loan', 'Tăng sự ấm áp và thiện tâm trong đối đãi.'),
        item('Đào Hoa', 'Giúp lựa chọn được người thương gắn kết.')
      ],
      kyGap: [
        item('Triệt', 'Gây tình cảm nửa vời hoặc bị xóa bỏ công sức bảo vệ.'),
        item('Địa Kiếp', 'Dễ bị cướp đoạt thành quả hoặc tình cảm bị lợi dụng.'),
        item('Hóa Kỵ', 'Đi với Cự Môn hoặc Phá Quân dễ dẫn tới chia cắt.'),
        item('Kình Dương', 'Cùng Thiên Hình gây phản cảm và xung đột gay gắt.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Tấu Thư': {
      group: 'bang_tinh',
      coreMeaning: 'Văn tinh vòng Bác Sĩ hành Hỏa, chủ viết lách, văn bản, đàn ca, diễn thuyết, biên soạn và sự nhàn nhã.',
      canGap: [
        item('Hỷ Thần', 'Tạo bộ Tấu Hỷ chủ tin vui cưới hỏi và sinh hoạt văn nghệ.'),
        item('Văn Xương', 'Nâng cao khả năng viết lách, âm nhạc và thuyết trình.'),
        item('Hoa Cái', 'Tạo phong thái thanh cao nổi bật giữa đám đông.'),
        item('Phượng Các', 'Giúp lời văn và tiếng nói được nhiều người ngưỡng mộ.')
      ],
      kyGap: [
        item('Đường Phù', 'Khi hội Cự Nhật dễ phát sinh đơn từ kiện tụng.'),
        item('Đà La', 'Hội Thái Tuế tại Dần Thân dễ vướng kiện cáo giấy tờ.'),
        item('Thiên Hư', 'Dễ thành tin báo giả hoặc văn bản sai lệch.'),
        item('Thiên Hình', 'Cần cẩn trọng sai sót pháp lý trong hợp đồng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Bửu Đình.'
    },
    'Phi Liêm': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ tốc độ nhanh, di chuyển hàng không, sự chia rẽ, chênh lệch tuổi tác và dễ vội vàng sai sót.',
      canGap: [
        item('Phượng Các', 'Cùng Tuế Hổ Phù giúp giữ vững lý lẽ và được tôn trọng dù có tranh luận.'),
        item('Thanh Long', 'Cùng Lưu Hà tạo thế chuyển vận nhanh và thông suốt.'),
        item('Đào Hoa', 'Hội Hồng Loan tạo tin vui đến nhanh hoặc hữu xạ tự nhiên hương.'),
        item('Hóa Khoa', 'Kiềm chế sự vội vã bằng kiến thức chuẩn xác.')
      ],
      kyGap: [
        item('Hỏa Tinh', 'Gây tai họa khẩn cấp; thêm Việt Hình cần đề phòng vật rơi hoặc điện lửa.'),
        item('Hóa Kỵ', 'Tạo thế Phi Kỵ dễ hành động sai trái và dính thị phi đố kỵ.'),
        item('Tang Môn', 'Hội Hư Khách dễ làm công việc hoặc gia đình tan rã nhanh.'),
        item('Phá Quân', 'Dễ phá vỡ tan tành hoặc kết thúc tình cảm rất vội.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1; khi đi vào tiểu hạn tình cảm cần giữ giao tiếp bình tĩnh.'
    },
    'Hỷ Thần': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ tin vui, hỉ sự và những bất ngờ nhẹ trong sinh hoạt.',
      canGap: [
        item('Thiên Hỷ', 'Tạo thế Song Hỉ nhân đôi niềm vui và tin mừng.'),
        item('Tấu Thư', 'Tạo bộ Tấu Hỷ thuận lợi cưới hỏi và giao lưu.'),
        item('Đường Phù', 'Cùng Đào Hồng mang lại lợi ích về nhà đất và hỉ sự.'),
        item('Phượng Các', 'Hỗ trợ giải tỏa áp lực khi đi cạnh Bạch Hổ.')
      ],
      kyGap: [
        item('Thiên Hư', 'Hội Tuế Phá dễ biến niềm vui thành giả tạo hoặc thất bại.'),
        item('Địa Kiếp', 'Cùng Kỵ Hình Hỏa Linh làm tiêu tan hỉ khí.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Bệnh Phù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ bệnh tật, hồ sơ bệnh án, sự lo sợ và vô tình hoặc cố ý gây tổn hại.',
      canGap: [
        item('Thiên Lương', 'Duy nhất Thiên Lương hợp với Bệnh Phù để thành thầy thuốc và thuốc hay trị bệnh.')
      ],
      kyGap: [
        item('Thiên Hư', 'Hội Tuế Phá tạo sự giả dối để gây hại, là thế xấu nhất của Bệnh Phù.'),
        item('Lưu Hà', 'Dễ liên quan đến dịch bệnh lây lan hoặc lỗi lầm cố ý.'),
        item('Cô Thần', 'Dễ nảy sinh tâm lý cố ý gây tổn thương cho người khác.'),
        item('Cự Môn', 'Dễ mang tiếng xấu hoặc vướng thị phi phá hoại.'),
        item('Địa Kiếp', 'Làm mức độ bệnh án hoặc tổn hại tăng nặng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Bửu Đình.'
    },
    'Phục Binh': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Hỏa, chủ phục vụ, quay trở lại, ẩn nấp rình mò, a dua hoặc giấu giếm ngầm.',
      canGap: [
        item('Thiên Khôi', 'Tạo bộ Khôi Phục giúp quay lại làm lại việc cũ hoặc nối lại tình xưa.'),
        item('Thanh Long', 'Cùng Lưu Hà giúp chuẩn bị hành trang kế hoạch chu đáo.'),
        item('Thiên Đồng', 'Có khả năng hóa giải mặt tối khi phải đi cùng Hư Phá.')
      ],
      kyGap: [
        item('Hóa Lộc', 'Tạo cách Phục Lộc dễ mất tiền vì cho vay mượn không đòi lại được.'),
        item('Địa Kiếp', 'Dễ gặp trộm cắp rình mò hoặc ám hại ngầm.'),
        item('Đào Hoa', 'Dễ phát sinh quan hệ ám muội hoặc bị lừa gạt tình cảm.'),
        item('Tuế Phá', 'Cùng Thiên Hư dễ giả bộ đầu hàng hoặc rơi vào đường tà.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Quốc Ấn': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Thổ, chủ ấn tín, huy hiệu, chức vụ chính thức, bảng hiệu và tầm vóc tổ chức.',
      canGap: [
        item('Tướng Quân', 'Tạo bộ Tướng Ấn đầy đủ uy tín và trách nhiệm cầm quyền.'),
        item('Hóa Quyền', 'Củng cố thực quyền đi đôi với con dấu chức vụ.'),
        item('Lộc Tồn', 'Giúp giữ ấn tín và quyền lợi tài chính ổn định.'),
        item('Phượng Các', 'Hội Tứ Linh làm tăng sự ngưỡng mộ công danh.')
      ],
      kyGap: [
        item('Triệt', 'Dễ bị mất chức hoặc không giữ được ấn tín lâu dài.'),
        item('Địa Kiếp', 'Dễ gặp biến cố quy mô lớn ảnh hưởng đến vị trí.'),
        item('Hóa Kỵ', 'Kết hợp Thiên Hình dễ vướng sai phạm quy chế tổ chức.'),
        item('Bệnh Phù', 'Dễ gặp chuyện làm tổn hại danh dự tập thể.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và STK.'
    },
    'Đường Phù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Bác Sĩ hành Mộc, chủ nhà đất bất động sản, công đường tòa án, sự thổi phồng và văn bản pháp lý.',
      canGap: [
        item('Hỷ Thần', 'Hợp Đào Hồng mang lại lợi thế lớn về bất động sản.'),
        item('Thiên Đồng', 'Giúp Đường Phù phát huy thuận lợi về nhà cửa và cộng đồng.'),
        item('Văn Xương', 'Hỗ trợ sáng tác văn học nghệ thuật và hồ sơ pháp lý chuẩn.'),
        item('Phượng Các', 'Tạo uy tín vững vàng khi phải đứng trước công đường.')
      ],
      kyGap: [
        item('Tấu Thư', 'Khi hội Cự Nhật rất dễ phát sinh tranh chấp kiện tụng.'),
        item('Hóa Kỵ', 'Cùng Thiên Hình tạo thế kiện cáo kéo dài.'),
        item('Bạch Hổ', 'Khi đi với Vũ Khúc dễ gặp hung họa nơi cửa quan.'),
        item('Thiên Hư', 'Dễ thổi phồng sự thật hoặc làm hồ sơ giả tạo.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Tử Vi Hiện Đại.'
    },
    'Thiên Khôi': {
      group: 'bang_tinh',
      coreMeaning: 'Quý tinh hàng Can hành Hỏa, chủ người nâng đỡ, đứng đầu tiên phong và khả năng làm bộc phát sự việc.',
      canGap: [
        item('Hóa Khoa', 'Tạo cách Khôi Khoa rất lợi thi cử đỗ đạt và danh vị.'),
        item('Văn Xương', 'Giúp văn chương và học vấn phát triển rực rỡ.'),
        item('Thiên Lương', 'Giúp sao ấm tinh phát huy tối đa sự may mắn.'),
        item('Phục Binh', 'Tạo thế Khôi Phục giúp nối lại hoặc tái khởi động việc cũ.')
      ],
      kyGap: [
        item('Hỏa Tinh', 'Quý nhân kích phát khiến cái xấu của Hỏa Tinh bùng nổ nhanh.'),
        item('Địa Không', 'Làm tai họa đang tiềm ẩn phát sinh đột ngột.'),
        item('Thiên Hình', 'Dễ đẩy vào tình huống phải nhập viện gặp bác sĩ hoặc ra tòa.'),
        item('Bệnh Phù', 'Dễ làm bệnh tiềm ẩn bộc phát rõ rệt.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và TVUD2.'
    },
    'Thiên Việt': {
      group: 'bang_tinh',
      coreMeaning: 'Quý tinh hàng Can hành Hỏa, chủ quý nhân vượt thoát, mầm mống bùng phát và cơ hội bất ngờ.',
      canGap: [
        item('Thiên Đồng', 'Kích hoạt lòng nhân hậu và phát phúc rõ ràng.'),
        item('Thiên Lương', 'Giúp vận may được kích hoạt đúng lúc cần thiết.'),
        item('Hóa Khoa', 'Nâng tầm thành tựu khoa bảng và giải pháp.'),
        item('Văn Khúc', 'Hỗ trợ nghệ thuật và giao tiếp có quý nhân.')
      ],
      kyGap: [
        item('Hỏa Tinh', 'Cùng Thiên Hình cần phòng cháy nổ, sét đánh hoặc sốc phản vệ.'),
        item('Linh Tinh', 'Dễ kích phát sự cố điện lửa hoặc tai nạn rơi rớt.'),
        item('Địa Kiếp', 'Làm nguy cơ ẩn giấu bùng lên thành sự cố lớn.'),
        item('Phá Quân', 'Dễ nảy sinh tâm lý chán nản bỏ cuộc giữa chừng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1, TVUD2 và Tử Vi Hiện Đại.'
    },
    'Văn Xương': {
      group: 'bang_tinh',
      coreMeaning: 'Văn tinh lưỡng tính hành Kim, chủ học hành, văn chương, văn bản chuẩn mực; đứng sai cung dễ dính cách cục hiểm nghèo.',
      canGap: [
        item('Hóa Khoa', 'Củng cố học vấn, thi cử và tư duy hệ thống.'),
        item('Thiên Khôi', 'Tạo cơ hội đứng đầu trong học thuật và nghề chữ nghĩa.'),
        item('Tả Phụ', 'Tăng trợ lực cho nhóm Cơ Nguyệt Đồng Lương.'),
        item('Thai Phụ', 'Mang lại bằng cấp, danh hiệu và sự ghi nhận.'),
        item('Thiên Hình', 'Giúp bút pháp hoặc nghệ thuật đi vào khuôn mẫu chuẩn mực.')
      ],
      kyGap: [
        item('Thiên Thương', 'Khi Văn Xương đóng hoặc chiếu Nô Bộc cần kiểm tra cách Quế Sứ Hoa Thương.'),
        item('Linh Tinh', 'Cùng Vũ Khúc tại Thìn Tuất hoặc kèm Đà La tạo cách hiểm nghèo khi thiếu sao giải.'),
        item('Phục Binh', 'Cùng Hóa Kỵ tạo cách Kỵ Binh Xương Khúc gây áp lực lớn lên Mệnh Thân.'),
        item('Thiên Hư', 'Cùng Tuế Phá dễ gây hư cấu hoặc rắc rối giấy tờ giả.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Tử Vi Hiện Đại (Bài 207).'
    },
    'Văn Khúc': {
      group: 'bang_tinh',
      coreMeaning: 'Văn tinh lưỡng tính hành Thủy, chủ nghệ thuật, âm nhạc, ngôn ngữ linh hoạt; đứng sai vị trí dễ vướng cách Quế Sứ Hoa Thương.',
      canGap: [
        item('Hóa Khoa', 'Đi cùng Hóa Kỵ tạo tài năng kỹ thuật hoặc văn chương kỳ lạ.'),
        item('Văn Xương', 'Song tinh văn nghệ giúp tài hoa phát lộ toàn diện.'),
        item('Hữu Bật', 'Hỗ trợ ứng biến linh hoạt và giao tiếp khéo léo.'),
        item('Phong Cáo', 'Tăng danh vọng trong lĩnh vực văn hóa nghệ thuật.')
      ],
      kyGap: [
        item('Thiên Sứ', 'Khi Văn Khúc đóng hoặc chiếu Tật Ách cần đề phòng cách Quế Sứ Hoa Thương.'),
        item('Hóa Kỵ', 'Khi thiếu Hóa Khoa dễ vướng thị phi lời nói hoặc rắc rối tình cảm.'),
        item('Đào Hoa', 'Khi đi với Hóa Kỵ dễ làm chuyện tình cảm rối ren phức tạp.'),
        item('Thiên Hư', 'Giảm tính chân thực trong phát ngôn nghệ thuật.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Tả Phụ': {
      group: 'bang_tinh',
      coreMeaning: 'Trợ tinh hành Thổ, chủ sự giúp đỡ đồng hành, điểm chung về xuất thân/nghề nghiệp và gia tăng số lượng.',
      canGap: [
        item('Tử Vi', 'Giúp Đế tinh có bộ hạ trung thành thực thi việc lớn.'),
        item('Thiên Phủ', 'Nâng cao sức chứa và hiệu quả quản lý tài sản.'),
        item('Hữu Bật', 'Song trợ tinh tạo mạng lưới hỗ trợ toàn diện; ở Nô dễ giàu nhờ bạn.'),
        item('Ân Quang', 'Tăng nghĩa tình đồng hành gắn bó.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Dễ thành tay sai cho kẻ xấu hoặc tăng quy mô rắc rối.'),
        item('Cô Thần', 'Làm tăng cảm giác cô độc dù đông người xung quanh.'),
        item('Hóa Kỵ', 'Tại Phu Thê khi cung suy yếu dễ làm tăng số lần trắc trở.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Tử Vi Hiện Đại (Bài 4, 195).'
    },
    'Hữu Bật': {
      group: 'bang_tinh',
      coreMeaning: 'Trợ tinh hành Thủy, chủ sự hỗ trợ thực tế kịp thời và yếu tố khác biệt hoặc chênh lệch về hoàn cảnh/tuổi tác.',
      canGap: [
        item('Thiên Tướng', 'Ấn tinh rất cần Hữu Bật để ứng cứu đúng lúc thực tế.'),
        item('Tả Phụ', 'Tạo thế song trợ vững vàng ở Mệnh Quan Tài Nô.'),
        item('Thiên Quý', 'Tăng quý nhân tương trợ âm thầm nhưng hiệu quả.'),
        item('Hóa Khoa', 'Hỗ trợ xử lý công việc chuyên môn khéo léo.')
      ],
      kyGap: [
        item('Địa Không', 'Dễ gia tăng rủi ro bất ngờ trong hợp tác.'),
        item('Quả Tú', 'Tăng sự tách biệt hoặc cô đơn nội tâm.'),
        item('Triệt', 'Tại Phu Thê khi cung suy yếu dễ dẫn tới biến động hôn nhân nhiều lần.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Tử Vi Hiện Đại (Bài 4, 195).'
    },
    'Ân Quang': {
      group: 'bang_tinh',
      coreMeaning: 'Quý tinh hành Mộc (theo ngày sinh và Văn Xương), chủ ân tình, lòng biết ơn, nghĩa phụ tử và sự cứu giải tâm linh.',
      canGap: [
        item('Thiên Quý', 'Hợp thành Quang Quý tạo phúc đức nâng đỡ và gặp thầy thuốc giỏi.'),
        item('Thai Phụ', 'Cùng Phong Cáo tạo bộ Tứ Vinh hiển đạt.'),
        item('Hồng Loan', 'Tạo cách Hồng Ân mang lại may mắn nhân duyên và cứu giải.'),
        item('Thiên Đồng', 'Làm dày thêm phúc khí hiền hòa.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Chỉ giảm nhẹ được một phần chứ không cứu hết tai họa, dễ làm ơn mắc oán.'),
        item('Hóa Kỵ', 'Cùng Tuế Đà vẫn dễ gặp thị phi hiểu lầm.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Thiên Quý': {
      group: 'bang_tinh',
      coreMeaning: 'Quý tinh hành Thổ (theo ngày sinh và Văn Khúc), chủ sự quý hiển, trọng nghĩa và thờ cúng tâm linh trang nghiêm.',
      canGap: [
        item('Ân Quang', 'Song tinh Quang Quý tạo tấm lòng cao thượng và duyên gặp quý nhân.'),
        item('Tam Thai', 'Cùng Bát Tọa củng cố vị thế tôn quý.'),
        item('Phong Cáo', 'Tăng danh dự và sự trân trọng từ tập thể.')
      ],
      kyGap: [
        item('Địa Không', 'Không thể triệt tiêu hoàn toàn sát tinh nặng, cần tránh chủ quan.'),
        item('Đà La', 'Dễ bị kéo vào chuyện ân nghĩa phức tạp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Thai Phụ': {
      group: 'bang_tinh',
      coreMeaning: 'Văn tinh hành Kim (theo Văn Khúc), chủ phong thưởng, bằng cấp, lời khen và sự cất nhắc; đi với sát tinh dễ hóa thành tố cáo.',
      canGap: [
        item('Phong Cáo', 'Song tinh Cáo Phụ tạo ân thưởng và danh hiệu rõ ràng.'),
        item('Tử Vi', 'Hội trợ cho đế tinh có nghi lễ phong tặng xứng tầm.'),
        item('Ân Quang', 'Củng cố vinh dự gắn liền với đạo đức.')
      ],
      kyGap: [
        item('Cự Môn', 'Dễ chuyển từ khen ngợi sang chỉ trích, tố cáo lẫn nhau.'),
        item('Thiên Đồng', 'Ở đối cung hoặc hội Kỵ Hình dễ sinh phản bội thay lòng.'),
        item('Hóa Kỵ', 'Làm mất giá trị bằng cấp hoặc vướng thị phi tố tụng.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Phong Cáo': {
      group: 'bang_tinh',
      coreMeaning: 'Văn tinh hành Thổ (theo Văn Khúc), chủ sắc phong, danh dự và tuyên dương; gặp hung tinh dễ thành phán xét hoặc phụ bạc.',
      canGap: [
        item('Thai Phụ', 'Tạo bộ Cáo Phụ hoàn chỉnh cho công danh học thuật.'),
        item('Tam Thai', 'Cùng Bát Tọa tạo nơi làm việc và vị thế trang trọng.'),
        item('Hóa Khoa', 'Khẳng định danh hiệu bằng thực lực chuyên môn.')
      ],
      kyGap: [
        item('Thiên Hình', 'Cùng Hóa Kỵ dễ dẫn tới văn bản kỷ luật hoặc tố cáo.'),
        item('Thiên Cơ', 'Tại Thiên Di dễ gây bất hòa lời nói với người trên.'),
        item('Hỏa Tinh', 'Gặp Không Kiếp ở đối cung dễ đổ vỡ hòa khí gia đình.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Tam Thai': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thủy, chủ tam đài bát tòa, chỗ ngồi tôn quý, công việc an nhàn văn phòng và vùng trán trên khuôn mặt.',
      canGap: [
        item('Bát Tọa', 'Tạo bộ Thai Tọa vững chãi cho nhà cửa lớn và địa vị ổn định.'),
        item('Thái Dương', 'Tạo thế thị tụng cung cấm, thuận lợi gần gũi giới quyền quý.'),
        item('Hồng Loan', 'Tăng sự sang trọng và niềm vui an cư.'),
        item('Phượng Các', 'Cùng Đường Phù tạo dinh thự cao rộng.')
      ],
      kyGap: [
        item('Thiên Hư', 'Cùng Tuế Phá làm hư hại chỗ ngồi, bất động hoặc bệnh tê thấp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Bát Tọa': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Mộc, chủ chỗ ngồi vững vàng, dinh thự cao rộng, thăng tiến êm ả và vùng cằm trên khuôn mặt.',
      canGap: [
        item('Tam Thai', 'Đủ cặp Thai Tọa tạo nền tảng an nhàn và xin việc thuận lợi.'),
        item('Thiên Lương', 'Hội Thiên Cơ và Hóa Khoa rất hợp nghề giáo, y tế.'),
        item('Thiên Mã', 'Tạo sự thuận lợi khi di chuyển và mở rộng vị thế.')
      ],
      kyGap: [
        item('Tuế Phá', 'Đi với Thiên Hư dễ gây trục trặc chỗ ở hoặc bệnh thần kinh tọa, khớp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Thiên Hình': {
      group: 'bang_tinh',
      coreMeaning: 'Hình tinh hành Hỏa, chủ luật pháp, khuôn mẫu, kỷ luật, dao kéo phẫu thuật, bắt bẻ và hình phạt.',
      canGap: [
        item('Hóa Khoa', 'Giúp hành nghề luật, kiểm định hoặc y khoa phẫu thuật chuẩn xác.'),
        item('Hóa Quyền', 'Chế ngự hung tính thành quyền lực thực thi pháp luật.'),
        item('Quốc Ấn', 'Cùng Tướng Quân tạo uy nghiêm ngành tư pháp hoặc lực lượng vũ trang.'),
        item('Văn Xương', 'Tạo nét kỷ luật khuôn mẫu trong văn chương nghệ thuật.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Tạo bộ Kỵ Hình dễ vi phạm pháp luật hoặc vướng kiện tụng.'),
        item('Địa Kiếp', 'Tăng nguy cơ tai nạn dao kéo, đạn dược hoặc án tù.'),
        item('Hỏa Tinh', 'Gây rủi ro bỏng, điện giật hoặc hành động thiếu kiềm chế.'),
        item('Thiên Diêu', 'Tại Mệnh hoặc Phu Thê nữ mệnh dễ lận đận tình duyên.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Thiên Diêu': {
      group: 'bang_tinh',
      coreMeaning: 'Bàng tinh hành Thủy, chủ sự mù mờ, đam mê, quyến rũ ngầm, tâm linh và kết hợp cùng Thiên Y thành y thuật.',
      canGap: [
        item('Thiên Y', 'Tạo bộ Diêu Y có duyên với nghề thuốc và chăm sóc sức khỏe.'),
        item('Hóa Khoa', 'Chuyển sự say mê thành nghiên cứu chuyên sâu sáng suốt.')
      ],
      kyGap: [
        item('Đà La', 'Cùng Hóa Kỵ thành bộ Tam Ám gây mù quáng, ám hại và bệnh thị lực.'),
        item('Thiên Hình', 'Ở Mệnh hoặc Phu Thê gây khắc khẩu và trắc trở hôn nhân.'),
        item('Tham Lang', 'Cùng Hóa Kỵ cần cẩn trọng tai nạn sông nước.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và STK.'
    },
    'Thiên Y': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thủy (luôn đồng cung Thiên Diêu), chủ thuốc men, y thuật, điều trị và chăm sóc vệ sinh sức khỏe.',
      canGap: [
        item('Lộc Tồn', 'Cùng Bác Sĩ và Tứ Đức tạo duyên hành nghề y dược mát tay.'),
        item('Thiên Lương', 'Tăng hiệu quả chữa trị và gặp thầy gặp thuốc.'),
        item('Hóa Khoa', 'Hỗ trợ chuyên môn y khoa và nghiên cứu dược phẩm.')
      ],
      kyGap: [
        item('Địa Không', 'Làm gián đoạn hoặc sai lệch hướng điều trị.'),
        item('Hóa Kỵ', 'Cần kiểm tra kỹ đơn thuốc và phản ứng phụ.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Tử Vi Hiện Đại.'
    },
    'Thiên Thương': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ cố định tại cung Nô Bộc, chủ sự buồn thương, tổn thất và đại diện giao tiếp trong quan hệ bạn bè.',
      canGap: [
        item('Ân Quang', 'Cùng Thiên Quý giúp giảm nhẹ áp lực tâm lý và trắc trở.'),
        item('Thiên Giải', 'Hỗ trợ xoa dịu bớt chuyện buồn từ bạn bè.')
      ],
      kyGap: [
        item('Văn Xương', 'Khi Văn Xương đóng hoặc chiếu Nô Bộc cần kiểm tra cách Quế Sứ Hoa Thương.'),
        item('Địa Kiếp', 'Làm tăng mức độ tổn thương và phản bội từ mạng lưới quan hệ.'),
        item('Hỏa Tinh', 'Gây xung đột nóng nảy với cộng sự hoặc cấp dưới.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Thiên Sứ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ cố định tại cung Tật Ách, chủ sứ giả truyền tin, áp lực bệnh lý và yếu tố thử thách tuổi thọ.',
      canGap: [
        item('Thiên Quý', 'Giúp giảm nhẹ phần nào nguy cơ khi gặp bộ sao xấu tại Tật Ách.'),
        item('Hóa Khoa', 'Hỗ trợ chẩn đoán sớm và phương pháp điều trị đúng.')
      ],
      kyGap: [
        item('Văn Khúc', 'Khi Văn Khúc đóng hoặc chiếu Tật Ách dễ kích hoạt thế Quế Sứ Hoa Thương.'),
        item('Địa Không', 'Làm biến cố sức khỏe diễn biến phức tạp hơn.'),
        item('Địa Võng', 'Làm tăng sự bế tắc và nặng nề tại cung Tật Ách.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Thiên La': {
      group: 'bang_tinh',
      coreMeaning: 'Lưới trời hành Thổ cố định tại cung Thìn, chủ sự ràng buộc, uẩn khúc, thử thách và tâm lý bị kìm kẹp.',
      canGap: [
        item('Phượng Các', 'Cùng Tứ Linh giúp vượt thoát thế bủa vây một cách đường hoàng.'),
        item('Hóa Khoa', 'Tìm ra lời giải sáng suốt thoát khỏi rắc rối.'),
        item('Tuần', 'Giúp phá vỡ hoặc bảo vệ an toàn bên trong lưới.')
      ],
      kyGap: [
        item('Linh Tinh', 'Cùng Văn Xương và Vũ Khúc tạo thế Linh Xương La Vũ rất kỵ.'),
        item('Thiên Khốc', 'Dễ sinh oán trách, u uất kéo dài.'),
        item('Cự Môn', 'Cùng Thiên Đồng dễ tạo uẩn khúc khó giải bày.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Địa Võng': {
      group: 'bang_tinh',
      coreMeaning: 'Lưới đất hành Thổ cố định tại cung Tuất, chủ sự giam hãm, rào cản thực tế và những vướng mắc khó gỡ.',
      canGap: [
        item('Triệt', 'Giúp cắt mở bớt sự giam hãm của lưới đất khi đi với cát tinh.'),
        item('Hóa Quyền', 'Tăng nghị lực tự vượt qua rào cản.'),
        item('Phượng Các', 'Giữ được phong thái và uy tín trong hoàn cảnh bó buộc.')
      ],
      kyGap: [
        item('Vũ Khúc', 'Cùng Linh Tinh và Văn Xương cần kiểm tra cách Linh Xương La Vũ.'),
        item('Liêm Trinh', 'Cùng Bạch Hổ và Đường Phù dễ tăng rủi ro vướng lao lý.'),
        item('Thiên Khốc', 'Dễ gây tâm trạng bức bối nặng nề.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2.'
    },
    'Đào Hoa': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Mộc, chủ vẻ đẹp, niềm vui, sức hút nhân duyên, sự chọn lựa, đào tạo, khéo tay và tính chất kích phát tạo nên.',
      canGap: [
        item('Hồng Loan', 'Cùng Thiên Hỷ tạo bộ Tam Minh rạng rỡ nhân duyên và hỉ sự.'),
        item('Thiên Cơ', 'Hoa trên cây xanh giúp tăng tài khéo tay và duyên lành.'),
        item('Thiên Hình', 'Cùng Hóa Khoa rất hợp nghệ thuật tạo mẫu, thời trang, trình diễn.'),
        item('Hóa Lộc', 'Giúp nhân duyên và sức hút mang lại lợi ích tài chính.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Đào Hoa kích hoạt làm tai họa của Không Kiếp phát sinh mạnh.'),
        item('Hóa Kỵ', 'Biến niềm vui và sức hút thành đố kỵ, tai tiếng.'),
        item('Phục Binh', 'Cần đề phòng quan hệ thiếu minh bạch hoặc bị lừa tình.'),
        item('Hỏa Tinh', 'Dễ gây giận hờn, nóng vội làm mất hòa khí.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và TVUD2.'
    },
    'Hồng Loan': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thủy, chủ tin mừng lớn, nhân duyên hôn nhân, sự keo sơn gắn kết, màu đỏ hồng và lưu ý liên quan máu huyết.',
      canGap: [
        item('Đào Hoa', 'Cùng Thiên Hỷ tạo Tam Minh mang lại hỉ tín và danh tiếng tốt.'),
        item('Hỷ Thần', 'Tạo thế Song Hỉ thuận lợi cho cưới hỏi và gia đạo.'),
        item('Lưu Hà', 'Tạo thế hồng ân được tha thứ, giảm nhẹ lỗi lầm.'),
        item('Đại Hao', 'Tạo đại hồng phúc hoặc nét đẹp nổi bật khi hợp cách.')
      ],
      kyGap: [
        item('Quả Tú', 'Tại Tứ Mộ ở Phối hoặc Thân tuổi Dần Thân dễ ứng cách Sở Ai Giả cô đơn.'),
        item('Bạch Hổ', 'Tang Hổ xung khắc với Hồng Hỷ khiến chuyện buồn phá đám vui.'),
        item('Đà La', 'Ở Phu Thê dễ ứng thế trước gắn bó sau chia lìa.'),
        item('Địa Kiếp', 'Kết hợp Kỵ Hình cần giữ an toàn tránh đổ máu.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Tử Vi Hiện Đại.'
    },
    'Thiên Hỷ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thủy, chủ niềm vui tinh thần, sự hân hoan, tin lành và khả năng xua tan không khí nặng nề.',
      canGap: [
        item('Hỷ Thần', 'Tạo thành Song Hỉ nhân đôi niềm vui gia đạo.'),
        item('Hồng Loan', 'Cùng Đào Hoa tạo bộ Tam Minh tươi sáng.'),
        item('Thiên Đồng', 'Tạo hồng phúc và bầu không khí làm việc cởi mở.')
      ],
      kyGap: [
        item('Tang Môn', 'Chuyện buồn dễ chen ngang làm giảm niềm vui.'),
        item('Bạch Hổ', 'Xung khắc khí chất khiến hỉ sự khó trọn vẹn.'),
        item('Hóa Kỵ', 'Gây hiểu lầm làm mất vui trong giao tiếp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Thiên Mã': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Hỏa (tại 4 cung Tứ Sinh Dần Thân Tỵ Hợi), chủ phương tiện di chuyển, thay đổi môi trường, tay chân khớp và lối cũ quay về.',
      canGap: [
        item('Lộc Tồn', 'Tạo thế Lộc Mã giao trì giúp đi xa phát tài thuận lợi.'),
        item('Hóa Lộc', 'Kinh doanh thương mại, vận tải và BĐS linh hoạt sinh lời.'),
        item('Trường Sinh', 'Tạo thế thanh vân đắc lộ giúp đường công danh hanh thông.'),
        item('Phượng Các', 'Giúp ngựa chạy vững vàng, ngã rồi vẫn đứng lên được.')
      ],
      kyGap: [
        item('Hỏa Tinh', 'Tạo thế Hỏa phần Thiên Mã, tránh phóng nhanh và đi xa bất cẩn.'),
        item('Thiên Hình', 'Cùng Vũ Phá dễ gây chấn thương tay chân nghiêm trọng.'),
        item('Địa Không', 'Khi gặp Lộc Tồn và Thái Tuế dễ thành Lộc đảo Mã đảo đổ vỡ.'),
        item('Tang Môn', 'Dễ mắc bệnh khớp hoặc té ngã khi đi lại.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và STK.'
    },
    'Phượng Các': {
      group: 'bang_tinh',
      coreMeaning: 'Quý tinh hành Thổ thuộc bộ Tứ Linh, chủ lầu son gác tía, sự ngưỡng mộ, phong thái tao nhã và khả năng cứu giải hung tinh.',
      canGap: [
        item('Long Trì', 'Tạo bộ Long Phượng đẹp về nhà cửa, học vấn và hôn nhân.'),
        item('Thái Tuế', 'Làm đẹp lập trường và lý lẽ của bộ Tuế Hổ Phù.'),
        item('Thiên Mã', 'Nâng đỡ bước đi xa thành công và oai phong.'),
        item('Tang Môn', 'Làm giảm mạnh tính tang tóc và tai nạn của Tang Hư Khách.')
      ],
      kyGap: [
        item('Địa Không', 'Làm giảm tác dụng che chở, mọi thứ dễ hóa thành không có.'),
        item('Hóa Kỵ', 'Cùng Thiên Hình khiến người đáng kính vẫn dễ vướng lỗi quy định.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Bửu Đình.'
    },
    'Hoa Cái': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Kim thuộc bộ Tứ Linh, chủ lọng che, sự thanh cao sang trọng, khí chất nghệ sĩ và trực giác nhạy bén.',
      canGap: [
        item('Phượng Các', 'Hoàn thiện bộ Tứ Linh giúp uy tín và phong thái tỏa sáng.'),
        item('Tấu Thư', 'Tạo cách thanh cao tủng chúng nổi bật tài năng.'),
        item('Hóa Quyền', 'Tăng sự tôn nghiêm và sức hút lãnh đạo.')
      ],
      kyGap: [
        item('Địa Kiếp', 'Làm mất vẻ thanh cao và dễ sinh phô trương rỗng.'),
        item('Hóa Kỵ', 'Gây đố kỵ vì phong cách khác biệt.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Thái Tuế': {
      group: 'bang_tinh',
      coreMeaning: 'Sao khởi đầu vòng Thái Tuế hành Hỏa, chủ thái độ sống, lý lẽ đúng sai, cửa quan pháp luật và năm tuổi.',
      canGap: [
        item('Phượng Các', 'Cần nhất Phượng Các để lập trường sắc bén trở nên đáng ngưỡng mộ.'),
        item('Văn Xương', 'Hỗ trợ khả năng hùng biện và tranh tụng chuẩn mực.'),
        item('Hóa Khoa', 'Giúp lý lẽ có cơ sở khoa học và thuyết phục.')
      ],
      kyGap: [
        item('Đà La', 'Khi thiếu Phượng Các dễ bị lôi kéo vào thị phi tại Dần Thân.'),
        item('Cự Môn', 'Đi kèm Kỵ Hình dễ phát sinh kiện tụng kéo dài.'),
        item('Địa Kiếp', 'Làm thái độ cứng nhắc dẫn tới va chạm lớn.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Quan Phủ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao thứ 5 vòng Thái Tuế hành Hỏa (luôn đồng cung Long Trì, đối Điếu Khách), chủ quan điểm, giấy tờ hành chính và lý lẽ công đường.',
      canGap: [
        item('Long Trì', 'Tạo cặp Phù Trì hỗ trợ lẫn nhau trong giấy tờ và uy tín.'),
        item('Phượng Các', 'Giúp quan điểm vững vàng và được nể trọng.'),
        item('Thái Tuế', 'Hoàn chỉnh bộ Tuế Hổ Phù giữ lập trường chính trực.')
      ],
      kyGap: [
        item('Liêm Trinh', 'Khi thiếu Phượng Các và thêm Bạch Hổ dễ vướng rắc rối cửa quan.'),
        item('Hóa Kỵ', 'Gây tranh chấp giấy tờ và hiểu lầm quan điểm.'),
        item('Địa Không', 'Làm hồ sơ pháp lý dễ gặp trở ngại bất ngờ.')
      ],
      coverageNote: 'Lưu ý chuẩn hóa: Trong lapLaSo(), THAITUE[4] ghi "Quan Phủ" (đứng cạnh Long Trì), còn BACSY[11] ghi "Quan Phù".'
    },
    'Quan Phù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao cuối vòng Bác Sĩ hành Hỏa, chủ lập trường cá nhân, giấy tờ giao dịch và xu hướng tranh biện khi gặp sát tinh.',
      canGap: [
        item('Phượng Các', 'Giúp lập trường được bảo vệ hợp lý và tạo thiện cảm.'),
        item('Hóa Khoa', 'Chuyển sự tranh biện thành phân tích có căn cứ.'),
        item('Tấu Thư', 'Hỗ trợ soạn thảo hồ sơ văn bản chặt chẽ.')
      ],
      kyGap: [
        item('Hóa Kỵ', 'Cùng Thiên Hình dễ sinh kiện cáo giấy tờ.'),
        item('Cự Môn', 'Làm tăng tranh cãi kéo dài khó phân thắng bại.'),
        item('Địa Kiếp', 'Dễ bị vướng bẫy thủ tục hành chính.')
      ],
      coverageNote: 'Lưu ý chuẩn hóa: Trong lapLaSo(), BACSY[11] ghi "Quan Phù", còn THAITUE[4] (đứng cùng Long Trì) ghi "Quan Phủ".'
    },
    'Bạch Hổ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Kim, chủ sự bày tỏ mạnh mẽ, xương cốt máu huyết, quyền uy võ nghiệp hoặc chuyện tang buồn.',
      canGap: [
        item('Phượng Các', 'Tạo Tứ Linh giúp hóa giải tính hung hãn thành uy phong.'),
        item('Hoa Cái', 'Cùng Thanh Long giúp tinh thần và ngoại hình thanh sạch đẹp.'),
        item('Thiên Hình', 'Tại cung Dần với Hóa Quyền tạo cách Hổ Hàm Kiếm rất uy quyền.')
      ],
      kyGap: [
        item('Tang Môn', 'Tạo cặp Tang Hổ báo hiệu áp lực buồn bã và bệnh xương cốt.'),
        item('Hồng Loan', 'Khắc với Hồng Hỷ làm giảm hỉ sự gia đạo.'),
        item('Liêm Trinh', 'Thiếu Phượng Các và đi với Đường Phù dễ vướng án cửa quan.'),
        item('Tiểu Hao', 'Tại Tật Ách cần kiểm tra kỹ sức khỏe xương cốt.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Tử Vi Hiện Đại.'
    },
    'Tang Môn': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Mộc, chủ sự buồn lo, chôn cất, cửa sau ngôi nhà và tâm lý suy tư sâu.',
      canGap: [
        item('Phượng Các', 'Giúp hóa giải mạnh nét u buồn và đỡ nạn té ngã.'),
        item('Thiên Đồng', 'Có khả năng chuyển hóa Tang Khách nhờ thế nhị hợp Tham Lang.'),
        item('Hóa Khoa', 'Giữ được sự tỉnh táo vượt qua biến cố gia đạo.')
      ],
      kyGap: [
        item('Thiên Cơ', 'Tạo cách Cơ Tang dễ gặp tai nạn té ngã từ trên cao.'),
        item('Thiên Khốc', 'Cùng Tuần dễ báo hiệu tang sự trùng phùng.'),
        item('Địa Kiếp', 'Cùng Hỏa Tinh cần đề phòng tai nạn cháy nổ.'),
        item('Thiên Mã', 'Dễ đau nhức xương khớp hoặc va chạm khi di chuyển.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Tử Vi Hiện Đại.'
    },
    'Điếu Khách': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Hỏa, chủ khách khứa giao lưu, đi lại ăn nói và xu hướng thích mua sắm hoặc chi tiêu rộng.',
      canGap: [
        item('Phượng Các', 'Giúp lời ăn tiếng nói và giao thiệp trở nên lịch thiệp.'),
        item('Thiên Đồng', 'Tạo sự khéo léo hòa nhập trong môi trường đông người.')
      ],
      kyGap: [
        item('Tang Môn', 'Hội Khốc Hư thành Tang Hư Khách chủ sự suy sụp và tán tài.'),
        item('Thiên Cơ', 'Cùng Thiên Lương và Tang Môn cần cẩn trọng khi đi xe và leo cao.'),
        item('Địa Kiếp', 'Dễ bị bạn bè khách khứa lợi dụng lừa gạt.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Thiên Khốc': {
      group: 'bang_tinh',
      coreMeaning: 'Bại tinh hành Kim, chủ tiếng khóc, sự thở dài, dị ứng, táo bạo khi đắc địa Tý Ngọ và khuyết tật tường mái khi ở Điền.',
      canGap: [
        item('Hóa Quyền', 'Tạo cách Khốc Quyền giúp tiếng nói có uy lực và nổi danh.'),
        item('Phượng Các', 'Cùng Kình Dương giúp biến buồn phiền thành bản lĩnh.'),
        item('Phá Quân', 'Tại Tý Ngọ tạo phong thái táo bạo và gan dạ.')
      ],
      kyGap: [
        item('Thiên Hư', 'Ở Điền Trạch dễ gây mưa dột, nứt tường, mối mọt đồ gỗ.'),
        item('Địa Không', 'Gây đau nhức răng miệng hoặc buồn phiền kéo dài.'),
        item('Tang Môn', 'Tăng áp lực tinh thần và chuyện buồn gia đình.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Nam Phái TK.'
    },
    'Thiên Hư': {
      group: 'bang_tinh',
      coreMeaning: 'Bại tinh hành Kim, chủ sự hư hỏng, dối trá, suy giảm, dị ứng xoang mũi và khi ở Tý Ngọ lại có nét táo bạo.',
      canGap: [
        item('Phượng Các', 'Cứu giải phần nào tính hư hao và nâng đỡ danh dự.'),
        item('Phá Quân', 'Tại Tý Ngọ tạo bản lĩnh dám nghĩ dám làm.')
      ],
      kyGap: [
        item('Đại Hao', 'Tạo bộ Hư Hao phá hoại tài sản và kinh doanh nặng nề.'),
        item('Thiên Cơ', 'Làm hỏng thời cơ thuận lợi hoặc hư hại nhà cửa.'),
        item('Bệnh Phù', 'Gây sự giả dối để làm hại, rất xấu trong giao tiếp.'),
        item('Hỏa Tinh', 'Kết hợp Thiên Cơ và Khốc tăng nguy cơ ngạt khói.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1.'
    },
    'Tuế Phá': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Hỏa (luôn đồng cung Thiên Hư), chủ sự chống đối, phá vỡ trật tự cũ và răng miệng.',
      canGap: [
        item('Phượng Các', 'Giúp sự phản biện giữ được chừng mực và phong thái.'),
        item('Phá Quân', 'Tại Tý Ngọ tạo khí phách anh hùng táo bạo.')
      ],
      kyGap: [
        item('Đại Hao', 'Cùng Thiên Hư tạo thế đại bại về tiền bạc.'),
        item('Thiên Cơ', 'Cùng Hỏa Tinh và Mộ ở Điền Trạch cần phòng sét đánh.'),
        item('Tam Thai', 'Cùng Bát Tọa làm hư hại vị thế hoặc đau nhức xương khớp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Nam Phái TK.'
    },
    'Cô Thần': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ, chủ sự cô độc, giữ gìn kiên định, tự chủ tài sản và tâm lý hướng nội ít chia sẻ.',
      canGap: [
        item('Lộc Tồn', 'Giúp giữ gìn tài sản và đất đai rất bền vững, khó bị phân tán.'),
        item('Thiên Phủ', 'Tăng độ chặt chẽ trong bảo vệ kho tàng.')
      ],
      kyGap: [
        item('Tang Môn', 'Tạo thế tang chứng dễ vướng chuyện buồn hoặc hiểu lầm cố ý.'),
        item('Vũ Khúc', 'Làm tăng sự cô độc và dễ tranh chấp tài sản với Kình Dương.'),
        item('Bệnh Phù', 'Dễ nảy sinh tâm lý cố chấp hoặc tự cô lập.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và STK.'
    },
    'Quả Tú': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ, chủ sự đơn lẻ, giữ của chắc chắn và dễ gây cảnh vắng vẻ tại cung Điền hoặc Phu Thê.',
      canGap: [
        item('Lộc Tồn', 'Giữ gìn nhà đất và tích lũy dài hạn rất chắc chắn.'),
        item('Hồng Loan', 'Khi đóng ngoài Tứ Mộ và có cát tinh vẫn giữ được tình cảm chung thủy.')
      ],
      kyGap: [
        item('Hồng Loan', 'Tại Sửu hoặc Mùi ở Phối/Thân tuổi Dần Thân dễ ứng cách Sở Ai Giả.'),
        item('Địa Kiếp', 'Dễ gặp chuyện buồn cô đơn sâu sắc.'),
        item('Phá Quân', 'Cùng Kỵ Hình dễ vướng rắc rối bắt quả tang.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Tử Vi Hiện Đại.'
    },
    'Kiếp Sát': {
      group: 'bang_tinh',
      coreMeaning: 'Sát tinh hàng Chi hành Hỏa, chủ sự sát thương nhẹ, cướp giật, va chạm giao thông hoặc phẫu thuật.',
      canGap: [
        item('Hóa Khoa', 'Chuyển hướng thành kỹ năng xử lý sự cố y khoa hoặc an ninh.')
      ],
      kyGap: [
        item('Lưu Hà', 'Cùng Cự Môn và Hóa Kỵ tạo cách đuối nước rất cần đề phòng.'),
        item('Hóa Kỵ', 'Cùng Kình Dương và Thái Dương/Thái Âm cần chú ý bảo vệ mắt.'),
        item('Kình Dương', 'Cùng Vũ Khúc làm tăng tính va chạm hung bạo.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1 và Nam Phái TK.'
    },
    'Lưu Hà': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hàng Can hành Thủy, chủ dòng sông, lưu trữ, sai lầm cần tha thứ và các nghề liên quan sông nước hoặc giao thông thủy.',
      canGap: [
        item('Thanh Long', 'Cùng Hóa Kỵ tạo bộ Long Kỵ Hà mang lại vận hội thuận lợi.'),
        item('Lộc Tồn', 'Tăng tính lưu giữ tài sản ổn định.'),
        item('Hồng Loan', 'Mang ý nghĩa hồng ân được tha thứ lỗi lầm.')
      ],
      kyGap: [
        item('Kiếp Sát', 'Cùng Cự Môn và Hóa Kỵ tạo cách CKHS dễ gặp nạn sông nước.'),
        item('Đà La', 'Ở Điền Trạch hoặc tam hợp dễ gần kênh rãnh nước ô nhiễm.'),
        item('Thất Sát', 'Dễ dẫn tới sai lầm nghiêm trọng hoặc thương tích ở cung Thân.'),
        item('Bệnh Phù', 'Dễ liên quan đến dịch bệnh lây lan.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1, Nam Phái TK và Tử Vi Hiện Đại.'
    },
    'Long Trì': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thủy thuộc bộ Tứ Linh, chủ ao hồ, con đê, thềm rồng, khứu giác và kiến trúc nhà cửa đẹp.',
      canGap: [
        item('Phượng Các', 'Tạo bộ Long Phượng giúp nhà cửa sang đẹp và thi cử thuận lợi.'),
        item('Quan Phủ', 'Tạo cặp Phù Trì giúp đỡ nhau trong công việc giấy tờ.')
      ],
      kyGap: [
        item('Đà La', 'Gần nhà dễ có ao tù, kênh rãnh hoặc nước thải hôi thối.'),
        item('Địa Kiếp', 'Cần lưu ý nền móng vùng trũng ngập nước.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD1, Bửu Đình và Nam Phái TK.'
    },
    'Thiên Không': {
      group: 'bang_tinh',
      coreMeaning: 'Bàng tinh hàng Chi đứng sau Thái Tuế (Nam Phái an theo năm sinh; hoàn toàn khác với Thiên Không (BĐ) trong Bửu Đình vốn là sao giờ Địa Không). Chủ giác ngộ, tĩnh tâm, học thuật huyền học; về vật chất dễ làm tiêu tan nếu quá tham cầu.',
      canGap: [
        item('Thiên Đức', 'Cùng Nguyệt Đức, Long Đức, Phúc Đức tạo người hiền có đức độ.'),
        item('Hóa Khoa', 'Hướng năng lượng vào nghiên cứu học thuật và tu dưỡng.')
      ],
      kyGap: [
        item('Lộc Tồn', 'Gây thế không giữ được kho của cải vật chất.'),
        item('Hóa Lộc', 'Cùng Đại Hao thành bộ Hao Không Lộc khiến tiền bạc vào rồi mất.'),
        item('Cô Thần', 'Cùng Hồng Loan tại Dần Thân dễ dẫn tới cô đơn và thiếu thốn.')
      ],
      coverageNote: 'Phân biệt rạch ròi: Đây là Thiên Không (vòng Thái Tuế theo năm sinh), khác với Thiên Không (BĐ) / Địa Không (an theo giờ sinh).'
    },
    'Phá Toái': {
      group: 'bang_tinh',
      coreMeaning: 'Bại tinh hàng Chi hành Hỏa, chủ sự phá phách nhỏ, lắt nhắt, hay làm sứt mẻ hòa khí và vùng hầu họng răng miệng.',
      canGap: [],
      kyGap: [
        item('Cự Môn', 'Làm tăng vấn đề viêm họng, răng miệng hoặc nói năng mất lòng.'),
        item('Hóa Kỵ', 'Gây lắt nhắt cản trở và bất hòa tại cung Phu Thê.')
      ],
      coverageNote: 'Chuẩn hóa từ Nam Phái TK (hầu họng/răng miệng) và Tử Vi Hiện Đại.'
    },

    // === 18 SAO PHỤ NHỎ + PHÚC ĐỨC VÒNG THÁI TUẾ (KHÔNG BỊA CẦN/KỴ TVUD) ===
    'Thiếu Dương': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Hỏa, chủ sự sáng sủa nhẹ nhàng, thông minh, hay nhường nhịn và có duyên với ánh sáng.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Thiếu Âm': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Thủy, chủ sự dịu dàng, nhân hậu, biết lắng nghe và hay nhún nhường trong giao tiếp.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Long Đức': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Hỏa thuộc bộ Tứ Đức, chủ đức hạnh, lòng thiện lương và sự che chở đạo đức nhẹ.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò thuộc Tứ Đức theo Tử Vi Hiện Đại và Nam Phái.'
    },
    'Phúc Đức': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Thổ thuộc bộ Tứ Đức, chủ phúc hậu, việc thiện và góp phần giảm nhẹ tai ách khi đi cùng cát tinh.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ vòng Thái Tuế — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; phân biệt với tên cung Phúc Đức.'
    },
    'Trực Phù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao cuối vòng Thái Tuế hành Hỏa, chủ tính thẳng thắn, bộc trực hoặc dễ gặp rắc rối nhỏ vì quá thẳng.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Đẩu Quân': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Hỏa an theo năm, tháng và giờ sinh, chủ sự chặt chẽ, nguyên tắc, quản lý chi tiêu và dùng để định Nguyệt hạn theo cổ pháp.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Thiên Trù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ, chủ bếp núc, ẩm thực, tài nấu ăn, ngành ăn uống nhà hàng và sự đầy đủ lộc ăn.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận vai trò ẩm thực và F&B theo Tử Vi Hiện Đại.'
    },
    'Thiên Thọ': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ gắn với cung Thân, chủ sự điềm đạm, bền bỉ, độ lượng và tăng thêm phần tuổi thọ.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Địa Giải': {
      group: 'bang_tinh',
      coreMeaning: 'Sao giải tinh hành Mộc, chủ giảm nhẹ một phần trắc trở, giúp chuyển hóa rủi ro nhỏ nhưng không tự cứu hết hạn nặng.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; lưu ý theo Tử Vi Hiện Đại là không thay thế được chính tinh khi gặp sát tinh nặng.'
    },
    'Lưu Niên Văn Tinh': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Kim (hiển thị khi bật chế độ Văn Tinh / Âm Sát), chủ duyên thi cử, học hành và văn chương theo năm.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò văn học theo Nam Phái.'
    },
    'Tử Phù': {
      group: 'bang_tinh',
      coreMeaning: 'Sao vòng Thái Tuế hành Hỏa (đồng cung Nguyệt Đức), chủ sự buồn lo thầm kín hoặc áp lực tinh thần nhẹ.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Thiên Tài': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Thổ gắn với cung Mệnh, chủ tài năng bẩm sinh, sự khéo léo và hỗ trợ năng lực tự thân.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Âm Sát': {
      group: 'bang_tinh',
      coreMeaning: 'Sao hành Kim (hiển thị khi bật chế độ Văn Tinh / Âm Sát), chủ yếu tố khuất tối, nghi kỵ ngầm hoặc chuyện tâm linh.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; chỉ ghi nhận vai trò theo Nam Phái và Bửu Đình.'
    },
    'Thiên Giải': {
      group: 'bang_tinh',
      coreMeaning: 'Sao giải tinh hành Mộc, chủ lòng thiện tâm, cứu giải nhẹ bệnh tật và tai nạn nhưng không hóa giải hoàn toàn sát tinh nặng.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; theo Tử Vi Hiện Đại chỉ mang tính hỗ trợ giảm nhẹ.'
    },
    'Giải Thần': {
      group: 'bang_tinh',
      coreMeaning: 'Sao giải tinh hành Mộc (luôn đồng cung Phượng Các), chủ tháo gỡ hiểu lầm, giảm nhẹ xui rủi và hóa giải trắc trở.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận theo Tử Vi Hiện Đại và Bửu Đình.'
    },
    'Thiên Quan': {
      group: 'bang_tinh',
      coreMeaning: 'Quý nhân hành Hỏa, chủ tính ngay thẳng, thiện tâm, nâng đỡ trong ngành y tế hoặc công tác phụng sự.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận theo Tử Vi Hiện Đại (hỗ trợ nhóm ngành Y tế).'
    },
    'Thiên Phúc': {
      group: 'bang_tinh',
      coreMeaning: 'Phúc tinh hành Thổ, chủ lòng nhân hậu, làm việc phúc đức và gặp may mắn nhờ hướng thiện.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận theo Tử Vi Hiện Đại và Nam Phái.'
    },
    'Thiên Đức': {
      group: 'bang_tinh',
      coreMeaning: 'Sao thuộc bộ Tứ Đức hành Hỏa, chủ đức hạnh, từ tâm, hỗ trợ nghề y dược và làm dịu hung họa nhẹ.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận theo Tử Vi Hiện Đại và Nam Phái TK.'
    },
    'Nguyệt Đức': {
      group: 'bang_tinh',
      coreMeaning: 'Sao thuộc bộ Tứ Đức hành Hỏa, chủ sự hiền hòa, nết na, hỗ trợ sinh nở thuận lợi khi đi với Đồng Lương Thanh Long và hỗ trợ ngành Y.',
      canGap: [],
      kyGap: [],
      coverageNote: 'Sao phụ nhỏ — giáo trình Tử Vi Ứng Dụng và STK không lập mục Cần/Kỵ chuyên biệt; ghi nhận theo Nam Phái TK và Tử Vi Hiện Đại.'
    },

    // === 12 VÒNG TRƯỜNG SINH ===
    'Trường Sinh': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn khởi sinh phát triển, sinh sôi nảy nở và hỗ trợ Thiên Mã thành cách thanh vân đắc lộ.',
      canGap: [
        item('Thiên Mã', 'Tạo thế thanh vân đắc lộ, giúp sự nghiệp và di chuyển phát đạt.'),
        item('Hóa Lộc', 'Giúp tài lộc sinh sôi bền bỉ theo thời gian.')
      ],
      kyGap: [
        item('Địa Không', 'Làm giảm sức phát triển ban đầu của cung.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Nam Phái TK (tên hiển thị Trường Sinh / Tràng Sinh).'
    },
    'Mộc Dục': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn tắm gội làm đẹp, trang điểm, cây cối ở Điền và dễ tăng nét đào hoa nhạy cảm.',
      canGap: [
        item('Đào Hoa', 'Tăng sự chăm chút ngoại hình và duyên nghệ thuật.')
      ],
      kyGap: [
        item('Triệt', 'Ở Điền Trạch báo hiệu cắt tỉa hoặc chặt bớt cây cối quanh nhà.'),
        item('Hóa Kỵ', 'Đi với Đào Hoa hoặc Văn Khúc dễ làm phát sinh chuyện tình ái phức tạp.')
      ],
      coverageNote: 'Chuẩn hóa từ TVUD2 và Nam Phái TK.'
    },
    'Quan Đới': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn trưởng thành, đội mũ cài đai, ý thức trách nhiệm và chuẩn bị bước vào công danh.',
      canGap: [item('Hóa Khoa', 'Củng cố bước tiến học vấn và nghề nghiệp.')],
      kyGap: [item('Địa Kiếp', 'Dễ gặp trở ngại sớm khi mới lập thân.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },
    'Lâm Quan': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn sung sức, làm việc chủ động và có khuynh hướng tự lập quyền lực.',
      canGap: [item('Hóa Quyền', 'Tăng uy tín điều hành và năng lực tự chủ.')],
      kyGap: [item('Kình Dương', 'Dễ quá tự tin dẫn đến va chạm.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },
    'Đế Vượng': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: đỉnh cao thịnh vượng, nội lực dồi dào và làm tăng mạnh lực sinh tài khi đi cùng Hóa Lộc.',
      canGap: [
        item('Hóa Lộc', 'Đóng tại cung cường giúp vượng tài rõ rệt, đại vận gặp rất phát.'),
        item('Lộc Tồn', 'Củng cố thế giàu có vững chắc.')
      ],
      kyGap: [
        item('Địa Không', 'Ở đỉnh cao dễ chủ quan dẫn tới suy thoái nhanh khi gặp Không Kiếp.')
      ],
      coverageNote: 'Chuẩn hóa từ Nam Phái TK.'
    },
    'Suy': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn chững lại, giảm xung lực bồng bột để đi vào chiều sâu kinh nghiệm.',
      canGap: [item('Hóa Khoa', 'Giữ sự ổn định bằng trí tuệ và kinh nghiệm.')],
      kyGap: [item('Tang Môn', 'Dễ làm tinh thần trùng xuống thiếu động lực.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },
    'Bệnh': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn suy giảm thể lực, hay lo nghĩ hoặc nhạy cảm với sức khỏe.',
      canGap: [item('Thiên Lương', 'Hỗ trợ chăm sóc và phục hồi thể trạng.')],
      kyGap: [item('Bệnh Phù', 'Làm tăng dấu hiệu mệt mỏi hoặc bệnh kéo dài.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },
    'Tử': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn lắng đọng sâu kín, ít biểu lộ ra ngoài và làm chậm nhịp sinh tài.',
      canGap: [item('Hóa Khoa', 'Chuyển sự tĩnh lặng thành nghiên cứu sâu.')],
      kyGap: [item('Hóa Lộc', 'Khi Hóa Lộc đóng đất Tử thì việc kiếm tiền thường chậm và nhọc nhằn hơn.')],
      coverageNote: 'Chuẩn hóa từ Nam Phái TK.'
    },
    'Mộ': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn thu giữ tích trữ vào kho hoặc liên quan đến đất đai mộ phần.',
      canGap: [item('Lộc Tồn', 'Tăng khả năng giữ gìn tích lũy kín đáo.')],
      kyGap: [item('Hỏa Tinh', 'Kết hợp Thiên Cơ và Tuế Phá tại Điền Trạch cần đề phòng sét đánh.')],
      coverageNote: 'Chuẩn hóa từ Nam Phái TK.'
    },
    'Tuyệt': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn chuyển tiếp cạn kiệt nguồn cũ để sang chu kỳ mới, dễ khiến tài chính khó tụ.',
      canGap: [item('Tuần', 'Giúp giữ ổn định trong giai đoạn chuyển đổi.')],
      kyGap: [
        item('Hóa Lộc', 'Tiền tài khó kiếm hoặc dễ hụt hơi khi thiếu cát tinh cứu.'),
        item('Thiên Không', 'Hội Hồng Không Cô Quả dễ rơi vào cảnh cô đơn thiếu thốn.')
      ],
      coverageNote: 'Chuẩn hóa từ Nam Phái TK.'
    },
    'Thai': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn thai nghén ý tưởng mới, nhạy cảm khởi đầu và liên quan đến sinh nở.',
      canGap: [item('Thái Âm', 'Thuận lợi cho kế hoạch mới và chuyện con cái.')],
      kyGap: [item('Triệt', 'Dễ làm dự định mới dang dở từ lúc khởi đầu.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },
    'Dưỡng': {
      group: 'trang_sinh',
      coreMeaning: 'Vòng Trường Sinh: giai đoạn nuôi dưỡng, chăm sóc, tích lũy âm thầm chờ ngày phát triển.',
      canGap: [item('Thiên Phủ', 'Tăng khả năng nuôi dưỡng và bảo toàn thành quả.')],
      kyGap: [item('Đại Hao', 'Dễ tiêu tán nguồn lực khi chưa đủ độ chín.')],
      coverageNote: 'Chuẩn hóa theo vòng Trường Sinh Nam Phái.'
    },

    // === 9 SAO LƯU NĂM XEM ===
    'L.Thái Tuế': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt cung bản mệnh hoặc tiểu hạn của năm, nhấn mạnh trách nhiệm, công quyền và tranh luận lý lẽ.',
      canGap: [item('Phượng Các', 'Giúp các sự việc phát sinh trong năm giữ được uy tín và thuận lý.')],
      kyGap: [item('Thái Tuế', 'Trùng phùng với sao gốc hoặc gặp Kỵ Hình dễ phát sinh kiện tụng, thay đổi lớn.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Tang Môn': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt tâm lý lo âu, chuyện buồn trong nhà hoặc sự xáo trộn môi trường sống trong năm.',
      canGap: [item('Phượng Các', 'Giúp giảm nhẹ chuyện buồn hoặc tin lo âu trong năm.')],
      kyGap: [item('Tang Môn', 'Trùng phùng Tang Môn gốc hoặc đi cùng Lưu Bạch Hổ cần chú ý sức khỏe người thân.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Bạch Hổ': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt vấn đề xương cốt, máu huyết, áp lực công việc hoặc cửa quan trong năm.',
      canGap: [item('Phượng Các', 'Làm dịu hung khí và chuyển thành động lực quyết đoán.')],
      kyGap: [item('Bạch Hổ', 'Trùng phùng hoặc gặp Kình Đà Hình Kỵ cần cẩn trọng va chạm giao thông và sức khỏe.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Thiên Khốc': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt chuyện suy nghĩ buồn phiền hoặc trục trặc nhỏ ở nơi ở trong năm.',
      canGap: [item('Hóa Quyền', 'Chuyển áp lực thành tiếng nói quyết đoán.')],
      kyGap: [item('Thiên Khốc', 'Trùng phùng Khốc gốc dễ sinh phiền muộn hoặc hỏng hóc nhà cửa.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Thiên Hư': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt sự hao hụt, kế hoạch thiếu thực tế hoặc rắc rối giấy tờ trong năm.',
      canGap: [item('Phượng Các', 'Giữ được thể diện và hạn chế thất vọng.')],
      kyGap: [item('Thiên Hư', 'Trùng phùng Thiên Hư gốc hoặc đi cùng Lưu Hà dễ gặp hỏng việc và ô nhiễm.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Lộc Tồn': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: mang thêm cơ hội tài chính hoặc lộc bất ngờ tới cung đi qua (riêng tại Tật Ách lại dễ tăng chi phí thuốc men).',
      canGap: [item('Hóa Lộc', 'Tạo thêm cơ hội tài chính ngắn hạn trong năm xem.')],
      kyGap: [item('Hóa Kỵ', 'Tại cung Tật Ách khi đi cùng Lưu Lộc Tồn dễ kích phát bệnh cần chữa trị.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Kình Dương': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: tạo xung lực va chạm, cạnh tranh trực diện hoặc phẫu thuật va quẹt trong năm.',
      canGap: [item('Hóa Khoa', 'Kiểm soát sự nóng vội bằng kế hoạch rõ ràng.')],
      kyGap: [item('Kình Dương', 'Trùng phùng Kình Dương hoặc gặp Thiên Hình dễ vướng thương tích và tranh chấp.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Đà La': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: gây trì hoãn kéo dài, vướng mắc ngầm hoặc lôi kéo thị phi trong năm.',
      canGap: [item('Triệt', 'Giúp cắt dứt sớm trở ngại kéo dài.')],
      kyGap: [item('Đà La', 'Trùng phùng Đà La hoặc gặp Hóa Kỵ làm công việc bị kéo lùi chậm tiến độ.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    },
    'L.Thiên Mã': {
      group: 'sao_luu',
      coreMeaning: 'Sao Lưu năm xem: kích hoạt di chuyển, đi công tác xa, đổi xe cộ hoặc thay đổi nơi làm việc trong năm.',
      canGap: [item('L.Lộc Tồn', 'Thuận lợi cho việc di chuyển kết hợp kinh doanh kiếm tiền.')],
      kyGap: [item('Hỏa Tinh', 'Khi đi với Kình Hình cần chú ý an toàn giao thông trong năm.')],
      coverageNote: 'Sao Lưu theo năm xem (R.nx).'
    }
  };

  // Các tổ hợp đa sao nổi bật trích từ KIEN THUC/
  var COMBO_DEFS = [
    {
      name: 'Tử Phủ đồng cung / hội chiếu',
      type: 'good',
      scope: 'tamHop',
      stars: ['Tử Vi', 'Thiên Phủ'],
      reason: 'Vua có kho tàng bao che, tạo nền tảng ổn định và khả năng gánh vác lớn.'
    },
    {
      name: 'Song Lộc (Lộc Tồn + Hóa Lộc)',
      type: 'good',
      scope: 'tptc',
      stars: ['Lộc Tồn', 'Hóa Lộc'],
      reason: 'Có cả nguồn sinh tài lẫn kho giữ tiền, thuận lợi tích lũy tài sản bền vững.'
    },
    {
      name: 'Tam Hóa / Tam Kỳ (Khoa Quyền Lộc)',
      type: 'good',
      scope: 'tptc',
      stars: ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'],
      reason: 'Hội đủ tài lộc, uy quyền và chuyên môn; càng vững khi tránh được Kỵ Hình cùng lúc.'
    },
    {
      name: 'Tứ Linh (Long Phượng Hổ Cái)',
      type: 'good',
      scope: 'tptc',
      stars: ['Long Trì', 'Phượng Các', 'Bạch Hổ', 'Hoa Cái'],
      reason: 'Mang lại phong thái đĩnh đạc, được ngưỡng mộ và tăng sức cứu giải hung họa.'
    },
    {
      name: 'Tam Minh (Đào Hồng Hỷ)',
      type: 'good',
      scope: 'tptc',
      stars: ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'],
      reason: 'Tăng duyên lành, tin vui gia đạo và sức hút giao tiếp xã hội.'
    },
    {
      name: 'Tham Hỏa tương phùng',
      type: 'good',
      scope: 'tamHop',
      stars: ['Tham Lang', 'Hỏa Tinh'],
      reason: 'Khát vọng gặp lửa thúc đẩy, dễ bộc phát thành quả nhanh khi không bị Không Kiếp phá.'
    },
    {
      name: 'Tham Linh tương phùng',
      type: 'good',
      scope: 'tamHop',
      stars: ['Tham Lang', 'Linh Tinh'],
      reason: 'Tạo sức bật tài lộc mạnh mẽ, đặc biệt thuận lợi khi có thêm Lộc bảo vệ.'
    },
    {
      name: 'Lộc Mã giao trì',
      type: 'good',
      scope: 'tamHop',
      stars: ['Thiên Mã', 'Lộc Tồn'],
      reason: 'Đi lại, giao thương và dịch chuyển mang lại dòng tiền thiết thực.'
    },
    {
      name: 'Long Kỵ Hà',
      type: 'good',
      scope: 'tptc',
      stars: ['Thanh Long', 'Hóa Kỵ', 'Lưu Hà'],
      reason: 'Tạo thế rồng gặp mây, biến trắc trở thành vận hội mở đường.'
    },
    {
      name: 'Đại Hồng Môn (Cự + Đại Hao + Hồng Loan)',
      type: 'good',
      scope: 'tptc',
      stars: ['Cự Môn', 'Đại Hao', 'Hồng Loan'],
      reason: 'Cửa lớn rộng mở, thuận lợi cải cách và mở rộng quy mô nhà cửa sự nghiệp.'
    },
    {
      name: 'Khôi Phục (Thiên Khôi + Phục Binh)',
      type: 'neutral',
      scope: 'tptc',
      stars: ['Thiên Khôi', 'Phục Binh'],
      reason: 'Báo hiệu xu hướng quay lại công việc cũ hoặc nối lại nhân duyên xưa.'
    },
    {
      name: 'Hao Không Lộc',
      type: 'bad',
      scope: 'tptc',
      checkFn: function (ctx) {
        var hasLoc = !!ctx.tptcSet['Hóa Lộc'];
        var hasKhong = !!(ctx.tptcSet['Thiên Không'] || ctx.tptcSet['Địa Không']);
        var hasHao = !!(ctx.tptcSet['Đại Hao'] || ctx.tptcSet['Tiểu Hao']);
        return !!(hasLoc && hasKhong && hasHao);
      },
      stars: ['Hóa Lộc', 'Thiên Không', 'Địa Không', 'Đại Hao', 'Tiểu Hao'],
      reason: 'Tiền bạc có đó rồi lại mất nhanh, cần tránh đầu tư rủi ro cao.'
    },
    {
      name: 'Hư Hao (Thiên Hư + Đại/Tiểu Hao)',
      type: 'bad',
      scope: 'tptc',
      checkFn: function (ctx) {
        return !!(ctx.tptcSet['Thiên Hư'] && (ctx.tptcSet['Đại Hao'] || ctx.tptcSet['Tiểu Hao']));
      },
      stars: ['Thiên Hư', 'Đại Hao', 'Tiểu Hao'],
      reason: 'Bộ bại tinh hao tán, dễ gây thất thoát vốn liếng hoặc hư hại tài sản.'
    },
    {
      name: 'Phục Lộc (Phục Binh + Hóa Lộc)',
      type: 'bad',
      scope: 'tamHop',
      stars: ['Phục Binh', 'Hóa Lộc'],
      reason: 'Cẩn trọng cho vay mượn khó đòi hoặc bị lợi dụng ngầm về tiền bạc.'
    },
    {
      name: 'Phá Quân ngộ Lộc Tồn',
      type: 'bad',
      scope: 'axis',
      stars: ['Phá Quân', 'Lộc Tồn'],
      reason: 'Một bên thích đập bỏ làm mới, một bên thích giữ nguyên nên dễ phá tán tài sản.'
    },
    {
      name: 'Kỵ Hình tương hội',
      type: 'bad',
      scope: 'tptc',
      stars: ['Hóa Kỵ', 'Thiên Hình'],
      reason: 'Dễ phát sinh tranh chấp pháp lý, kiểm tra gắt gao hoặc sai phạm kỷ luật.'
    },
    {
      name: 'Tam Ám (Diêu Đà Kỵ)',
      type: 'bad',
      scope: 'tptc',
      stars: ['Thiên Diêu', 'Đà La', 'Hóa Kỵ'],
      reason: 'Dễ gây hiểu lầm kéo dài, suy đoán mù mờ hoặc lưu ý thị lực.'
    },
    {
      name: 'Tam Không (Tuần + Triệt + Thiên Không/Địa Không)',
      type: 'mixed',
      scope: 'selfOrAxis',
      checkFn: function (ctx) {
        var hasTuan = ctx.selfSet['Tuần'] || ctx.axisSet['Tuần'];
        var hasTriet = ctx.selfSet['Triệt'] || ctx.axisSet['Triệt'];
        var hasKhong = ctx.selfSet['Thiên Không'] || ctx.selfSet['Địa Không'];
        return !!(hasTuan && hasTriet && hasKhong);
      },
      stars: ['Tuần', 'Triệt', 'Thiên Không', 'Địa Không'],
      reason: 'Trong Bửu Đình, Tam Không (Tuần – Triệt – Thiên Không BĐ) làm biến đổi mạnh tính chất cung: nếu chỉ Tầng 1 (không Lục sát + Hao Bại hay Kỵ/Hình) thì vất vả ban đầu rồi thành tựu độc lập; chỉ xấu nặng khi tụ Sát Hao Kỵ Hình.'
    },
    {
      name: 'Linh Xương La Vũ / Linh Xương Đà Vũ',
      type: 'bad',
      scope: 'tptc',
      checkFn: function (ctx) {
        var hasBase = ctx.tptcSet['Linh Tinh'] && ctx.tptcSet['Văn Xương'] && ctx.tptcSet['Vũ Khúc'];
        var hasLaOrDa = ctx.tptcSet['Thiên La'] || ctx.tptcSet['Đà La'];
        return !!(hasBase && hasLaOrDa);
      },
      stars: ['Linh Tinh', 'Văn Xương', 'Vũ Khúc', 'Thiên La', 'Đà La'],
      reason: 'Cần lưu ý an toàn sức khỏe và đề phòng áp lực nặng khi gặp thêm Không Kiếp.'
    },
    {
      name: 'Kỵ Binh Xương Khúc',
      type: 'bad',
      scope: 'tptc',
      stars: ['Hóa Kỵ', 'Phục Binh', 'Văn Xương', 'Văn Khúc'],
      reason: 'Cách cục gây áp lực tinh thần và bất lợi cho Mệnh Thân yếu khi hội sát tinh.'
    },
    {
      name: 'CKHS (Cự + Kỵ + Lưu Hà + Kiếp Sát)',
      type: 'bad',
      scope: 'tptc',
      stars: ['Cự Môn', 'Hóa Kỵ', 'Lưu Hà', 'Kiếp Sát'],
      reason: 'Cảnh báo cẩn trọng tuyệt đối với sông nước, ao hồ và thời tiết mưa bão.'
    },
    {
      name: 'Cơ Lương Tang Điếu',
      type: 'bad',
      scope: 'tptc',
      stars: ['Thiên Cơ', 'Thiên Lương', 'Tang Môn', 'Điếu Khách'],
      reason: 'Lưu ý an toàn khi đi xe, trèo cao hoặc di chuyển vùng đồi dốc.'
    },
    {
      name: 'Âm Linh Kỵ',
      type: 'bad',
      scope: 'tptc',
      stars: ['Thái Âm', 'Linh Tinh', 'Hóa Kỵ'],
      reason: 'Dễ nhạy cảm giấc ngủ, lo âu tinh thần hoặc tiếp xúc yếu tố tâm linh.'
    }
  ];

  // Nhị hợp chỉ xét khi cung Vô Chính Diệu, Thìn–Tuất hoặc Tuần/Triệt; Lục hội chỉ xét khi bản cung có Tuần/Triệt (bỏ cặp cố định)

  function buildScopeSets(chart, idx) {
    var mIdx = m12(idx);
    var oppIdx = m12(mIdx + 6);
    var th1 = m12(mIdx + 4);
    var th2 = m12(mIdx + 8);
    var nhIdx = getNhiHopIdx(mIdx);
    var lhIdx = getLucHoiIdx(mIdx);
    var tgPair = getTiepGiapIdx(mIdx);

    var toSet = function (cellIdx) {
      var set = {};
      var arr = getCellStars(chart.cells[cellIdx]);
      for (var i = 0; i < arr.length; i++) set[arr[i]] = true;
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
    var k;
    for (k in selfSet) { axisSet[k] = true; tamHopSet[k] = true; tptcSet[k] = true; }
    for (k in oppSet) { axisSet[k] = true; tptcSet[k] = true; }
    for (k in th1Set) { tamHopSet[k] = true; tptcSet[k] = true; }
    for (k in th2Set) { tamHopSet[k] = true; tptcSet[k] = true; }

    return {
      mIdx: mIdx, oppIdx: oppIdx, th1: th1, th2: th2, nhIdx: nhIdx, lhIdx: lhIdx, tgPair: tgPair,
      selfSet: selfSet, oppSet: oppSet, th1Set: th1Set, th2Set: th2Set,
      axisSet: axisSet, tamHopSet: tamHopSet, tptcSet: tptcSet,
      nhSet: nhSet, lhSet: lhSet, tgLeftSet: tgLeftSet, tgRightSet: tgRightSet
    };
  }

  function checkPresentInTPTCOrRelation(targetStar, sets, includeOuter) {
    var where = '';
    if (sets.selfSet[targetStar]) where = 'Đồng cung';
    else if (sets.oppSet[targetStar]) where = 'Xung chiếu';
    else if (sets.th1Set[targetStar] || sets.th2Set[targetStar]) where = 'Tam hợp';
    else if (includeOuter && sets.nhSet[targetStar]) where = 'Nhị hợp';
    else if (includeOuter && sets.lhSet[targetStar]) where = 'Lục hội';
    else if (includeOuter && (sets.tgLeftSet[targetStar] || sets.tgRightSet[targetStar])) where = 'Tiếp giáp';
    return where;
  }

  function formatDongCungAnalysis(normName, cell, brightTag, brightText) {
    var chinh = (cell.chinh || []).filter(function (s) { return s !== normName; });
    var phu = (cell.phu || []).filter(function (s) { return s !== normName; });
    var notes = [];
    if (brightText) {
      notes.push('Tại cung ' + cell.cungKey + ' (' + cell.chi + '), sao ' + normName + ' ở trạng thái ' + brightText + ' (' + brightTag + ').');
    } else {
      notes.push('Sao ' + normName + ' tọa thủ trực tiếp tại cung ' + cell.cungKey + ' (' + cell.chi + ').');
    }
    if (chinh.length) {
      notes.push('Đồng cung có Chính tinh ' + chinh.join(', ') + ' cùng chi phối trục chính của cung.');
    } else if ((cell.chinh || []).length === 0) {
      notes.push('Cung đang Vô Chính Diệu nên tính chất của ' + normName + ' thể hiện trực tiếp và nhạy với xung chiếu.');
    }
    if (phu.length) {
      notes.push('Các sao hội tụ cùng ô gồm: ' + phu.slice(0, 8).join(', ') + (phu.length > 8 ? ' cùng một số bàng tinh khác.' : '.'));
    }
    if (cell.tuan || cell.triet) {
      var tt = [];
      if (cell.tuan) tt.push('Tuần');
      if (cell.triet) tt.push('Triệt');
      notes.push('Cung có ' + tt.join(' và ') + ' án ngữ làm thay đổi đáng kể độ bộc lộ của ' + normName + '.');
    }
    return notes.join(' ');
  }

  function formatTptcAnalysis(normName, chart, sets) {
    var oppCell = chart.cells[sets.oppIdx];
    var th1Cell = chart.cells[sets.th1];
    var th2Cell = chart.cells[sets.th2];
    var oppChinh = (oppCell && oppCell.chinh && oppCell.chinh.length) ? oppCell.chinh.join(', ') : 'Vô Chính Diệu';
    var th1Chinh = (th1Cell && th1Cell.chinh && th1Cell.chinh.length) ? th1Cell.chinh.join(', ') : 'Vô Chính Diệu';
    var th2Chinh = (th2Cell && th2Cell.chinh && th2Cell.chinh.length) ? th2Cell.chinh.join(', ') : 'Vô Chính Diệu';

    var highlightStars = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ', 'Lộc Tồn', 'Thiên Mã', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Đà La', 'Thiên Hình', 'Phượng Các'];
    var foundTptc = [];
    for (var i = 0; i < highlightStars.length; i++) {
      var st = highlightStars[i];
      if (st !== normName && (sets.oppSet[st] || sets.th1Set[st] || sets.th2Set[st])) {
        foundTptc.push(st);
      }
    }
    var txt = 'Đối cung ' + oppCell.cungKey + ' (' + oppCell.chi + ') có ' + oppChinh + '; hai cung Tam hợp là ' +
      th1Cell.cungKey + ' (' + th1Cell.chi + ': ' + th1Chinh + ') và ' + th2Cell.cungKey + ' (' + th2Cell.chi + ': ' + th2Chinh + ').';
    if (foundTptc.length) {
      txt += ' Các sao đáng chú ý chiếu về từ Tam phương Tứ chính gồm: ' + foundTptc.slice(0, 8).join(', ') + '.';
    }
    return txt;
  }

  function formatNhiHopLucHoiAnalysis(normName, chart, sets) {
    var nhCell = chart.cells[sets.nhIdx];
    var lhCell = chart.cells[sets.lhIdx];
    var selfCell = chart.cells[sets.mIdx];
    var tgLeft = chart.cells[sets.tgPair[0]];
    var tgRight = chart.cells[sets.tgPair[1]];
    var notes = [];

    var isVCD = !(selfCell && selfCell.chinh && selfCell.chinh.length);
    var isThinTuat = selfCell && (selfCell.chi === 'Thìn' || selfCell.chi === 'Tuất');
    var hasTT = !!(selfCell && (selfCell.tuan || selfCell.triet));

    // Chỉ phân tích Nhị hợp khi cung Vô Chính Diệu, đóng Thìn–Tuất hoặc có Tuần/Triệt
    if (isVCD || isThinTuat || hasTT) {
      var nhChinh = (nhCell.chinh && nhCell.chinh.length) ? nhCell.chinh.join(', ') : 'Vô Chính Diệu';
      notes.push('Nhị hợp ' + nhCell.cungKey + ' (' + nhCell.chi + ': ' + nhChinh + ').');
    }

    // Chỉ phân tích Lục hội khi bản cung có Tuần/Triệt che Tam phương
    if (hasTT) {
      var lhStrong = ['Hóa Lộc', 'Hóa Kỵ', 'Địa Không', 'Địa Kiếp'].filter(function (s) { return sets.lhSet[s]; });
      if (lhStrong.length) {
        notes.push('Lục hội ' + lhCell.cungKey + ' (' + lhCell.chi + ') có ' + lhStrong.join(', ') + ' đối ứng khi gặp ' + (selfCell.tuan ? 'Tuần' : 'Triệt') + '.');
      }
    }

    notes.push('Tiếp giáp ' + tgLeft.cungKey + ' (' + tgLeft.chi + ') và ' + tgRight.cungKey + ' (' + tgRight.chi + ').');
    return notes.join(' ');
  }

  // Chuẩn hóa tên sao đồng bộ giữa các trường phái (Tả Phụ / Tả Phù, Thiên Diêu / Thiên Riêu...)
  function canonStarKey(name) {
    var s = String(name || '').trim();
    if (!s) return '';
    if (SPELLING_ALIASES[s]) return SPELLING_ALIASES[s];
    return s;
  }

  // R3: Điều chỉnh Cần gặp / Kỵ gặp theo 5 nhóm ngữ cảnh Cung vị
  function applyPalaceContextToCanKy(star, palaceKey, info) {
    var normStar = canonStarKey(normalizeStarName(star));
    var pKey = String(palaceKey || '').trim();
    var srcInfo = info || {};
    var canList = Array.isArray(srcInfo.canGap) ? srcInfo.canGap.map(function (x) {
      return { star: canonStarKey(x.star), reason: x.reason, present: !!x.present, where: x.where || 'Chưa hội' };
    }) : [];
    var kyList = Array.isArray(srcInfo.kyGap) ? srcInfo.kyGap.map(function (x) {
      return { star: canonStarKey(x.star), reason: x.reason, present: !!x.present, where: x.where || 'Chưa hội' };
    }) : [];
    var sets = srcInfo.sets || null;
    var cell = srcInfo.cell || null;
    var notes = [];

    if (!pKey) {
      return { canGap: canList, kyGap: kyList, palaceContextNote: '' };
    }

    function checkPresence(targetStar, includeOuter) {
      if (!sets) return { present: false, where: 'Chưa hội' };
      var w = checkPresentInTPTCOrRelation(targetStar, sets, !!includeOuter);
      if (!w && !includeOuter && (targetStar === 'Địa Kiếp' || targetStar === 'Thiên Hình') && sets.nhSet[targetStar]) {
        w = 'Nhị hợp';
      }
      return { present: !!w, where: w || 'Chưa hội' };
    }

    function upsertItem(arr, targetStar, reason, includeOuter) {
      var st = canonStarKey(targetStar);
      for (var i = 0; i < arr.length; i++) {
        if (canonStarKey(arr[i].star) === st) {
          if (reason) arr[i].reason = reason;
          return;
        }
      }
      var pres = checkPresence(st, includeOuter);
      arr.push({ star: st, reason: reason, present: pres.present, where: pres.where });
    }

    function removeAndMove(fromArr, toArr, matchList, reasonFn, includeOuter) {
      var kept = [];
      for (var i = 0; i < fromArr.length; i++) {
        var it = fromArr[i];
        var st = canonStarKey(it.star);
        if (matchList.indexOf(st) !== -1) {
          var newReason = typeof reasonFn === 'function' ? reasonFn(st, it.reason) : reasonFn;
          upsertItem(toArr, st, newReason || it.reason, includeOuter);
        } else {
          kept.push(it);
        }
      }
      return kept;
    }

    var isPersonPalace = (pKey === 'Phu Thê' || pKey === 'Phụ Mẫu' || pKey === 'Huynh Đệ' || pKey === 'Tử Tức');

    // Nhóm 1: Cung chỉ người (Phu Thê, Phụ Mẫu, Huynh Đệ, Tử Tức)
    if (isPersonPalace) {
      var taHuuReason = function (st) {
        if (pKey === 'Phu Thê') return 'Tại cung Phu Thê, ' + st + ' dễ báo hiệu nhân duyên hai lần hoặc có người thứ ba xen vào.';
        if (pKey === 'Phụ Mẫu') return 'Tại cung Phụ Mẫu, ' + st + ' chủ cha mẹ dễ có hai dòng hoặc thân phụ/mẫu tái hôn.';
        return 'Tại cung ' + pKey + ', ' + st + ' làm tăng số lượng hoặc dễ có nhánh dị bào khi hội Đào Hồng Thai Phục.';
      };
      var hadTaHuuCan = canList.some(function (x) {
        var c = canonStarKey(x.star);
        return c === 'Tả Phụ' || c === 'Hữu Bật';
      });
      canList = removeAndMove(canList, kyList, ['Tả Phụ', 'Hữu Bật'], taHuuReason, false);
      if (normStar === 'Tả Phụ' || normStar === 'Hữu Bật') {
        notes.push('Cung ' + pKey + ' thuộc nhóm cung chỉ người: ' + taHuuReason(normStar));
      } else if (hadTaHuuCan) {
        notes.push('Cung ' + pKey + ' thuộc nhóm cung chỉ người nên Tả Phụ / Hữu Bật không còn tính thuần cát như ở Mệnh – Quan – Tài mà chuyển sang lưu ý thêm duyên hoặc hai dòng.');
      }

      if (pKey === 'Phu Thê') {
        if (normStar === 'Giải Thần') {
          notes.push('Tại Phu Thê, Giải Thần dù giúp hóa giải hiểu lầm nhưng dễ tạo cảm giác xa cách nhẹ, cần chia sẻ thường xuyên.');
        }
        if (normStar === 'Đào Hoa' || normStar === 'Hồng Loan' || normStar === 'Thiên Diêu' || normStar === 'Văn Xương' || normStar === 'Văn Khúc') {
          notes.push('Tại Phu Thê, ' + normStar + ' mang sắc thái đa tình và tăng sức hút ngoài luồng; cần giữ ranh giới rõ ràng để bền vững hôn nhân.');
        }
        canList.forEach(function (it) {
          var cs = canonStarKey(it.star);
          if (cs === 'Văn Xương' || cs === 'Văn Khúc' || cs === 'Đào Hoa' || cs === 'Hồng Loan' || cs === 'Thiên Diêu') {
            it.reason = 'Tại Phu Thê, gặp ' + cs + ' dễ tăng nét đào hoa đa tình, cần chú trọng sự chung thủy và chia sẻ.';
          }
        });
      }
    } else if (pKey === 'Nô Bộc') {
      if (normStar === 'Đào Hoa' || normStar === 'Hồng Loan' || normStar === 'Thiên Diêu' || normStar === 'Văn Xương' || normStar === 'Văn Khúc') {
        notes.push('Tại Nô Bộc, ' + normStar + ' báo hiệu giao tiếp rộng rãi và dễ nảy sinh cảm mến tình cảm trong môi trường bạn bè, đối tác.');
      }
    }

    // Nhóm 2: Tuần / Triệt theo cung vị
    if (pKey === 'Phụ Mẫu' || pKey === 'Mệnh') {
      if (normStar === 'Tuần' || normStar === 'Triệt') {
        notes.push('Tại ' + pKey + ', ' + normStar + ' (đặc biệt là Triệt) chủ xu hướng tự lập sớm, ít nhờ cậy trực tiếp hoặc xa cách cha mẹ thuở nhỏ.');
      } else {
        canList = removeAndMove(canList, kyList, ['Triệt'], function () {
          return 'Tại ' + pKey + ', Triệt thường gây xa cách cha mẹ hoặc buộc phải tự lập sớm thuở thiếu thời.';
        }, false);
        if (cell && (cell.tuan || cell.triet)) {
          notes.push('Cung ' + pKey + ' có ' + (cell.triet ? 'Triệt' : 'Tuần') + ' án ngữ nên dễ tự lập sớm hoặc cách trở buổi đầu với gia đình gốc.');
        }
      }
    } else if (pKey === 'Phu Thê') {
      if (normStar === 'Tuần' || normStar === 'Triệt') {
        notes.push('Tại Phu Thê, ' + normStar + ' thường báo hiệu kết hôn muộn hoặc mối duyên đầu dễ trắc trở rồi mới ổn định.');
      } else {
        canList = removeAndMove(canList, kyList, ['Tuần', 'Triệt'], function (st) {
          return 'Tại Phu Thê, ' + st + ' dễ làm chậm duyên hoặc trắc trở mối tình đầu.';
        }, false);
      }
    } else if (pKey === 'Tật Ách') {
      var cellHasTuongOrTuVi = !!(cell && cell.chinh && (cell.chinh.indexOf('Thiên Tướng') !== -1 || cell.chinh.indexOf('Tử Vi') !== -1));
      if (normStar === 'Thiên Tướng' || normStar === 'Tử Vi') {
        upsertItem(kyList, 'Triệt', 'Dù ở Tật Ách, ' + normStar + ' gặp Triệt vẫn là đại kỵ vì làm suy yếu uy lực che chở và sức đề kháng.', false);
        notes.push('Riêng ' + normStar + ' tại Tật Ách rất kỵ gặp Triệt vì làm giảm khả năng bảo vệ tim mạch và diện mạo/sinh lực.');
      } else if (normStar === 'Tuần' || normStar === 'Triệt') {
        if (normStar === 'Triệt' && cellHasTuongOrTuVi) {
          notes.push('Triệt đóng Tật Ách vốn giúp tiêu trừ bệnh tật, nhưng do đồng cung có Tử Vi / Thiên Tướng nên vẫn cần lưu ý giữ gìn sức khỏe.');
        } else {
          notes.push('Tại cung Tật Ách, ' + normStar + ' chuyển sang tính chất cát: ngăn chặn và giảm nhẹ tai ách bùng phát.');
        }
      } else {
        var movedTT = false;
        var beforeLen = kyList.length;
        kyList = removeAndMove(kyList, canList, ['Tuần', 'Triệt'], function (st) {
          return 'Tại Tật Ách, ' + st + ' chuyển sang cát hóa giải, kìm bớt tai ách bộc phát (trừ khi đi cùng Tử Vi hoặc Thiên Tướng).';
        }, true);
        movedTT = kyList.length < beforeLen;
        if (movedTT) {
          notes.push('Tại Tật Ách, Tuần / Triệt (trừ trường hợp Tử Vi hoặc Thiên Tướng gặp Triệt) mang ý nghĩa cát hóa giải bớt bệnh tật.');
        }
      }
    } else if (pKey === 'Tài Bạch' || pKey === 'Điền Trạch' || pKey === 'Quan Lộc') {
      if (normStar === 'Lộc Tồn' || normStar === 'Thiên Phủ' || normStar === 'Quốc Ấn') {
        upsertItem(kyList, 'Triệt', 'Tại ' + pKey + ', ' + normStar + ' gặp Triệt là đại kỵ làm kho rỗng, ấn sứt hoặc tài lộc, công danh bị chặn.', false);
        upsertItem(kyList, 'Tuần', 'Tại ' + pKey + ', ' + normStar + ' gặp Tuần dễ bị giam hãm, chậm phát huy tiền tài và chức vị.', false);
        canList = canList.filter(function (x) { return x.star !== 'Tuần' && x.star !== 'Triệt'; });
        notes.push('Tại ' + pKey + ', ' + normStar + ' rất kỵ Tuần hoặc Triệt vì dễ làm hao hụt kho lộc và quyền ấn.');
      } else if (normStar === 'Tuần' || normStar === 'Triệt') {
        if (cell && ((cell.chinh || []).indexOf('Thiên Phủ') !== -1 || (cell.phu || []).indexOf('Lộc Tồn') !== -1 || (cell.phu || []).indexOf('Quốc Ấn') !== -1)) {
          notes.push('Tại ' + pKey + ', ' + normStar + ' đang đóng cùng Lộc Tồn / Thiên Phủ / Quốc Ấn là cách đại kỵ cần thận trọng giữ gìn thành quả.');
        }
      }
    }

    // Nhóm 3: Lộc Tồn tại Tật Ách
    if (pKey === 'Tật Ách') {
      if (normStar === 'Lộc Tồn') {
        notes.push('Lộc Tồn cư Tật Ách không chủ tụ tài thuần túy mà cảnh báo tích bệnh mãn tính/cơ địa và dễ chi tiền cho thuốc men, chăm sóc sức khỏe.');
      } else {
        var hadLocCan = canList.some(function (x) { return canonStarKey(x.star) === 'Lộc Tồn'; });
        canList = removeAndMove(canList, kyList, ['Lộc Tồn'], function () {
          return 'Tại Tật Ách, Lộc Tồn dễ chủ tích tụ bệnh lâu ngày và tốn chi phí thuốc men, điều trị.';
        }, false);
        if (hadLocCan) {
          notes.push('Tại Tật Ách, Lộc Tồn mang ý nghĩa tích bệnh hoặc chi tiêu cho y tế thay vì thuần tài lộc.');
        }
      }
    }

    // Nhóm 4: Thiên Mã / Song Hao (Đại Hao, Tiểu Hao)
    if (pKey === 'Phu Thê' || pKey === 'Điền Trạch') {
      if (normStar === 'Thiên Mã' || normStar === 'Đại Hao' || normStar === 'Tiểu Hao') {
        notes.push('Tại ' + pKey + ', ' + normStar + ' kỵ sự biến động thất thường, dễ thay đổi chỗ ở, hao tán tài sản hoặc phân ly xa cách.');
      } else {
        var hadMaHao = canList.some(function (x) {
          var s = canonStarKey(x.star);
          return s === 'Thiên Mã' || s === 'Đại Hao' || s === 'Tiểu Hao';
        });
        canList = removeAndMove(canList, kyList, ['Thiên Mã', 'Đại Hao', 'Tiểu Hao'], function (st) {
          return 'Tại ' + pKey + ', ' + st + ' dễ gây xáo trộn, thay đổi chỗ ở hoặc bất ổn gia đạo.';
        }, false);
        if (hadMaHao) {
          notes.push('Tại ' + pKey + ', Thiên Mã / Song Hao thiên về biến động và phân tán nên cần giữ ổn định.');
        }
      }
    } else if (pKey === 'Thiên Di' || pKey === 'Tài Bạch' || pKey === 'Quan Lộc') {
      if (normStar === 'Thiên Mã') {
        upsertItem(canList, 'Lộc Tồn', 'Tại ' + pKey + ', Thiên Mã gặp Lộc Tồn thành cách Lộc Mã giao trì, đi xa hoặc giao thương sinh tài mạnh.', true);
        upsertItem(canList, 'Hóa Lộc', 'Tại ' + pKey + ', Thiên Mã hội Hóa Lộc giúp xoay chuyển cơ hội và mở rộng thu nhập.', true);
        notes.push('Tại ' + pKey + ', Thiên Mã rất hợp Lộc Tồn / Hóa Lộc để phát động năng lượng giao thương và thăng tiến.');
      } else if (normStar === 'Đại Hao' || normStar === 'Tiểu Hao') {
        notes.push('Tại ' + pKey + ', Song Hao khi đắc địa hoặc gặp Hóa Lộc chủ dòng tiền luân chuyển lớn, hợp kinh doanh xoay vòng.');
      }
    }

    // Nhóm 5: Cô Thần / Quả Tú (Cô Quả)
    if (pKey === 'Phu Thê' || pKey === 'Phụ Mẫu' || pKey === 'Tử Tức') {
      if (normStar === 'Cô Thần' || normStar === 'Quả Tú') {
        notes.push('Tại ' + pKey + ', ' + normStar + ' chủ cảm giác cô độc, khó sẻ chia hoặc dễ chia cách về không gian sống.');
      } else {
        upsertItem(kyList, 'Cô Thần', 'Tại ' + pKey + ', Cô Thần dễ tạo khoảng cách tâm lý hoặc sự xa cách trong tình thân.', false);
        upsertItem(kyList, 'Quả Tú', 'Tại ' + pKey + ', Quả Tú làm giảm sự quây quần, cần chủ động gắn kết.', false);
      }
    } else if (pKey === 'Điền Trạch' || pKey === 'Tài Bạch') {
      if (normStar === 'Cô Thần' || normStar === 'Quả Tú') {
        notes.push('Tại ' + pKey + ', ' + normStar + ' lại phát huy mặt tích cực là biết giữ của, chi tiêu chặt chẽ và bảo toàn tài sản.');
      } else {
        var movedCoQua = false;
        var beforeCo = kyList.length;
        kyList = removeAndMove(kyList, canList, ['Cô Thần', 'Quả Tú'], function (st) {
          return 'Tại ' + pKey + ', ' + st + ' chuyển sang nghĩa giữ của kín đáo, tiết kiệm và tích lũy bền.';
        }, true);
        movedCoQua = kyList.length < beforeCo;
        if (movedCoQua) {
          notes.push('Tại ' + pKey + ', Cô Thần / Quả Tú hỗ trợ giữ tài sản và tích lũy kín đáo thay vì gây cô độc.');
        }
      }
    }

    return {
      canGap: canList,
      kyGap: kyList,
      palaceContextNote: notes.join(' ')
    };
  }

  function getStarDetail(starName, palaceIdx, R, context) {
    var chart = adaptR(R);
    var normName = canonStarKey(normalizeStarName(starName, palaceIdx, chart, context));
    var entry = STAR_DB[normName];

    // Dự phòng an toàn nếu tên truyền vào chưa khớp chính xác
    if (!entry && /^L\./.test(normName)) {
      entry = STAR_DB[normName.replace(/\s+/g, '')];
    }
    var hanhKey = STAR_HANH[normName] || STAR_HANH[normName.replace(/^L\./, '')] || 'thuy';
    var nguHanh = HANH_LABEL[hanhKey] || 'Thủy';
    var amDuong = AM_DUONG_MAP[normName] || (hanhKey === 'hoa' || hanhKey === 'moc' ? 'Dương tính' : 'Âm tính');

    var idx = (typeof palaceIdx === 'number' && isFinite(palaceIdx)) ? m12(palaceIdx) : 0;
    var brightIdx = BRIGHT[normName] ? BRIGHT[normName][idx] : -1;
    var brightTag = brightIdx >= 0 ? ['H', 'B', 'Đ', 'V', 'M'][brightIdx] : '';
    var brightText = brightIdx >= 0 ? BRIGHT_NAMES[brightIdx] : '';

    var coreMeaning = entry
      ? entry.coreMeaning
      : ('Sao ' + normName + ' mang hành ' + nguHanh + ', góp phần bổ trợ sắc thái riêng cho cung tọa thủ.');

    var coverageNote = entry ? entry.coverageNote : 'Thông tin sao được tổng hợp theo chuẩn lá số Nam Phái.';

    // Xử lý phân biệt Quan Phủ (Thái Tuế) vs Quan Phù (Bác Sĩ) nếu gọi trực tiếp
    if (normName === 'Quan Phủ' || normName === 'Quan Phù') {
      var ring = detectQuanPhuRing(idx, chart);
      if (ring === 'thai_tue' && normName === 'Quan Phù') {
        coverageNote += ' Cung này trùng vị trí vòng Thái Tuế (cạnh Long Trì / đối Điếu Khách), nên xét thêm tính chất Quan Phủ vòng Thái Tuế.';
      } else if (ring === 'bac_si' && normName === 'Quan Phủ') {
        coverageNote += ' Cung này thuộc vị trí vòng Bác Sĩ, nên xét thêm tính chất Quan Phù vòng Bác Sĩ.';
      }
    }

    var dongCungAnalysis = 'Chưa có dữ liệu lá số đầy đủ để soi đồng cung tại cung ' + CHI[idx] + '.';
    var tptcAnalysis = 'Chưa có dữ liệu Tam phương Tứ chính trên lá số.';
    var nhiHopLucHoiAnalysis = 'Nhị hợp với cung ' + CHI[getNhiHopIdx(idx)] + ', Lục hội với cung ' + CHI[getLucHoiIdx(idx)] + ', Tiếp giáp ' + CHI[getTiepGiapIdx(idx)[0]] + ' và ' + CHI[getTiepGiapIdx(idx)[1]] + '.';
    var detectedCombos = [];
    var canGapOut = [];
    var kyGapOut = [];

    var rawCan = entry ? entry.canGap : [];
    var rawKy = entry ? entry.kyGap : [];
    var activeSets = null;
    var activeCell = null;

    if (chart && chart.cells && chart.cells[idx]) {
      var cell = chart.cells[idx];
      var sets = buildScopeSets(chart, idx);
      activeCell = cell;
      activeSets = sets;

      // Nếu là Thái Dương hoặc Thái Âm, bổ sung ghi chú Sáng vs Hãm vào coverageNote
      if ((normName === 'Thái Dương' || normName === 'Thái Âm') && brightIdx >= 0) {
        if (brightIdx >= 2) {
          coverageNote += ' Đang ở vị trí sáng (' + brightText + '): ưu tiên hội Xương Khúc, Khôi Việt, Khoa Lộc.';
        } else {
          coverageNote += ' Đang ở vị trí tối (' + brightText + '): rất cần Tuần hoặc Triệt làm sáng lại.';
        }
      }

      dongCungAnalysis = formatDongCungAnalysis(normName, cell, brightTag, brightText);
      tptcAnalysis = formatTptcAnalysis(normName, chart, sets);
      nhiHopLucHoiAnalysis = formatNhiHopLucHoiAnalysis(normName, chart, sets);

      // Phát hiện các tổ hợp liên quan tới sao đang xét (cb.stars đã bao gồm toàn bộ các nhánh OR)
      for (var cIdx = 0; cIdx < COMBO_DEFS.length; cIdx++) {
        var cb = COMBO_DEFS[cIdx];
        if (cb.stars.indexOf(normName) === -1) {
          continue;
        }
        var matched = false;
        if (cb.checkFn) {
          matched = cb.checkFn(sets);
        } else {
          var pool = cb.scope === 'tamHop' ? sets.tamHopSet : (cb.scope === 'axis' ? sets.axisSet : sets.tptcSet);
          matched = true;
          for (var sIdx = 0; sIdx < cb.stars.length; sIdx++) {
            if (!pool[cb.stars[sIdx]]) {
              matched = false;
              break;
            }
          }
        }
        if (matched) {
          detectedCombos.push({
            name: cb.name,
            type: cb.type,
            reason: cb.reason
          });
        }
      }

      for (var i = 0; i < rawCan.length; i++) {
        var cg = rawCan[i];
        var canonCan = canonStarKey(cg.star);
        var whereCan = checkPresentInTPTCOrRelation(canonCan, sets, true);
        canGapOut.push({
          star: canonCan,
          reason: cg.reason,
          present: !!whereCan,
          where: whereCan || 'Chưa hội'
        });
      }

      for (var j = 0; j < rawKy.length; j++) {
        var kg = rawKy[j];
        var canonKy = canonStarKey(kg.star);
        var whereKy = checkPresentInTPTCOrRelation(canonKy, sets, false);
        // Với Tam Không hoặc Địa Kiếp/Hóa Kỵ cũng kiểm tra thêm Nhị hợp nếu muốn, ở đây giữ TPTC chuẩn để tránh báo động giả
        if (!whereKy && (canonKy === 'Địa Kiếp' || canonKy === 'Thiên Hình') && sets.nhSet[canonKy]) {
          whereKy = 'Nhị hợp';
        }
        kyGapOut.push({
          star: canonKy,
          reason: kg.reason,
          present: !!whereKy,
          where: whereKy || 'Chưa hội'
        });
      }
    } else {
      for (var k1 = 0; k1 < rawCan.length; k1++) {
        canGapOut.push({ star: canonStarKey(rawCan[k1].star), reason: rawCan[k1].reason, present: false, where: 'Chưa hội' });
      }
      for (var k2 = 0; k2 < rawKy.length; k2++) {
        kyGapOut.push({ star: canonStarKey(rawKy[k2].star), reason: rawKy[k2].reason, present: false, where: 'Chưa hội' });
      }
    }

    var palaceKey = (activeCell && activeCell.cungKey) ? activeCell.cungKey : ((context && context.palaceKey) ? String(context.palaceKey) : '');
    var ctxAdjusted = applyPalaceContextToCanKy(normName, palaceKey, {
      canGap: canGapOut,
      kyGap: kyGapOut,
      sets: activeSets,
      cell: activeCell,
      brightIdx: brightIdx
    });
    canGapOut = ctxAdjusted.canGap;
    kyGapOut = ctxAdjusted.kyGap;

    var groupKey = entry ? entry.group : 'bang_tinh';
    var subjectName = getSubjectName(chart || R);

    return {
      name: String(starName || ''),
      normalizedName: normName,
      subjectName: subjectName,
      palaceKey: palaceKey,
      palaceContextNote: ctxAdjusted.palaceContextNote,
      group: groupKey,
      groupLabel: GROUP_LABELS[groupKey] || 'Bàng tinh',
      nguHanh: nguHanh,
      amDuong: amDuong,
      brightness: brightText,
      coreMeaning: coreMeaning,
      dongCungAnalysis: dongCungAnalysis,
      tptcAnalysis: tptcAnalysis,
      nhiHopLucHoiAnalysis: nhiHopLucHoiAnalysis,
      detectedCombos: detectedCombos,
      canGap: canGapOut,
      kyGap: kyGapOut,
      coverageNote: coverageNote
    };
  }

  // Trả danh sách sao đã chuẩn hóa trong 1 cung để hỗ trợ bấm chọn nhanh khi ô cung đang zoom (Desktop & Mobile)
  function getPalaceStarList(R, palaceIdx) {
    var chart = adaptR(R);
    if (!chart || !chart.cells) return [];
    var idx = (typeof palaceIdx === 'number' && isFinite(palaceIdx)) ? m12(palaceIdx) : 0;
    var cell = chart.cells[idx];
    if (!cell) return [];
    var seen = {};
    var out = [];
    var pushStar = function (rawName, kind) {
      var nm = String(rawName || '').trim();
      if (!nm || seen[nm]) return;
      seen[nm] = true;
      var norm = normalizeStarName(nm, idx, chart);
      var entry = STAR_DB[norm];
      var grp = entry ? entry.group : (kind === 'chinh' ? 'chinh_tinh' : (kind === 'luu' ? 'sao_luu' : 'bang_tinh'));
      var bIdx = BRIGHT[norm] ? BRIGHT[norm][idx] : -1;
      out.push({
        rawName: nm,
        normalizedName: norm,
        kind: kind,
        group: grp,
        groupLabel: GROUP_LABELS[grp] || 'Bàng tinh',
        brightnessTag: bIdx >= 0 ? ['H', 'B', 'Đ', 'V', 'M'][bIdx] : ''
      });
    };
    (cell.chinh || []).forEach(function (s) { pushStar(s, 'chinh'); });
    (cell.phu || []).forEach(function (s) { pushStar(s, 'bang'); });
    (cell.luu || []).forEach(function (s) { pushStar(s, 'luu'); });
    if (cell.ts) pushStar(cell.ts, 'ts');
    if (cell.tuan) pushStar('Tuần', 'kv');
    if (cell.triet) pushStar('Triệt', 'kv');
    return out;
  }

  var api = {
    getStarDetail: getStarDetail,
    applyPalaceContextToCanKy: applyPalaceContextToCanKy,
    getPalaceStarList: getPalaceStarList,
    getSubjectName: getSubjectName,
    getNhiHopIdx: getNhiHopIdx,
    getTiepGiapIdx: getTiepGiapIdx,
    getLucHoiIdx: getLucHoiIdx,
    normalizeStarName: normalizeStarName,
    STAR_COUNT: Object.keys(STAR_DB).length
  };

  global.VQV_STAR_INT = api;
  if (typeof document !== 'undefined' && typeof Event !== 'undefined') {
    try {
      document.dispatchEvent(new Event('vqv:starint-ready'));
    } catch (e) {
      // Bỏ qua trong môi trường giả lập hạn chế Event
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
