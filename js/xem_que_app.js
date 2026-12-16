/**
 * ============================================================================
 * TỬ VI ĐỜI SỐNG - UNIFIED I CHING CASTING ENGINE & VISUALIZER
 * File: vuaquaviet/js/xem_que_app.js
 * Milestone: M3 (Features F6, F7, F8, F9, F10)
 * 
 * Implements Top 3 Divination Methods from M2 Empirical Benchmark:
 * 1. Chu Dịch Thoán - Hào Từ (Interactive 3 Coins, 0..6 Moving Lines) [57.5%]
 * 2. Mai Hoa Dịch Số - Dương Lịch (Solar Date/Time)                  [47.0%]
 * 3. Mai Hoa Dịch Số - Âm Lịch (Lunar Date/Time & Can Chi)          [43.5%]
 * + Bonus: Bốc Số Tâm Linh (Intuitive 3-Number Selection)
 * 
 * Standards: Pure Vanilla ES6+, Zero External Dependencies, UMD Export.
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. TIÊN THIÊN BÁT QUÁI (1..8)
  // Quy ước 3 hào: [hào 1, hào 2, hào 3] từ dưới lên trên (1=Dương, 0=Âm)
  // --------------------------------------------------------------------------
  const TRIGRAMS = {
    1: { id: 1, name: 'Càn', symbol: '☰', lines: [1, 1, 1], nature: 'Thiên (Trời)', element: 'Kim', binary: 7 },
    2: { id: 2, name: 'Đoài', symbol: '☱', lines: [1, 1, 0], nature: 'Trạch (Đầm)', element: 'Kim', binary: 6 },
    3: { id: 3, name: 'Ly', symbol: '☲', lines: [1, 0, 1], nature: 'Hỏa (Lửa)', element: 'Hỏa', binary: 5 },
    4: { id: 4, name: 'Chấn', symbol: '☳', lines: [1, 0, 0], nature: 'Lôi (Sấm)', element: 'Mộc', binary: 4 },
    5: { id: 5, name: 'Tốn', symbol: '☴', lines: [0, 1, 1], nature: 'Phong (Gió)', element: 'Mộc', binary: 3 },
    6: { id: 6, name: 'Khảm', symbol: '☵', lines: [0, 1, 0], nature: 'Thủy (Nước)', element: 'Thủy', binary: 2 },
    7: { id: 7, name: 'Cấn', symbol: '☶', lines: [0, 0, 1], nature: 'Sơn (Núi)', element: 'Thổ', binary: 1 },
    8: { id: 8, name: 'Khôn', symbol: '☷', lines: [0, 0, 0], nature: 'Địa (Đất)', element: 'Thổ', binary: 0 }
  };

  const CAN_CHI_GIO = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CAN_CHI_NAM = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

  // Tra quái đơn từ 3 hào [l1, l2, l3]
  function findTrigramBy3Lines(l1, l2, l3) {
    for (const t of Object.values(TRIGRAMS)) {
      if (t.lines[0] === l1 && t.lines[1] === l2 && t.lines[2] === l3) {
        return t;
      }
    }
    return TRIGRAMS[8];
  }

  // Tra cứu quẻ từ kho tri thức iching_data.js
  function resolveHexagram(upperId, lowerId, lines) {
    // 1. Thử tra cứu từ window.IChingData / window.ICHING_DATA
    const repo = global.IChingData || (global.window && global.window.IChingData);
    if (repo) {
      if (Array.isArray(lines) && typeof repo.findByCode === 'function') {
        const code = lines.join('');
        const hex = repo.findByCode(code);
        if (hex && hex.id) return hex;
      }
      if (typeof repo.findByTrigrams === 'function') {
        const uName = TRIGRAMS[upperId] ? TRIGRAMS[upperId].name : 'Càn';
        const lName = TRIGRAMS[lowerId] ? TRIGRAMS[lowerId].name : 'Càn';
        const hex = repo.findByTrigrams(uName, lName);
        if (hex && hex.id) return hex;
      }
    }

    // 2. Tra cứu trực tiếp từ window.ICHING_DATA nếu mảng có sẵn
    const rawData = global.ICHING_DATA || (global.window && global.window.ICHING_DATA);
    if (Array.isArray(rawData) && rawData.length > 0) {
      if (Array.isArray(lines)) {
        const code = lines.join('');
        const found = rawData.find(h => h && h.code === code);
        if (found) return found;
      }
      const uName = TRIGRAMS[upperId] ? TRIGRAMS[upperId].name : 'Càn';
      const lName = TRIGRAMS[lowerId] ? TRIGRAMS[lowerId].name : 'Càn';
      const found = rawData.find(h => h && (
        (typeof h.upper_trigram === 'string' && h.upper_trigram === uName) ||
        (h.upper_trigram && h.upper_trigram.name === uName)
      ) && (
        (typeof h.lower_trigram === 'string' && h.lower_trigram === lName) ||
        (h.lower_trigram && h.lower_trigram.name === lName)
      ));
      if (found) return found;
    }

    // 3. Fallback tối thiểu an toàn
    const uTrig = TRIGRAMS[upperId] || TRIGRAMS[1];
    const lTrig = TRIGRAMS[lowerId] || TRIGRAMS[1];
    return {
      id: 1,
      name: `${uTrig.name} ${lTrig.name}`,
      chinese: '易',
      upper_trigram: uTrig,
      lower_trigram: lTrig,
      lines: (lines || [1, 1, 1, 1, 1, 1]).map((val, idx) => ({
        line_number: idx + 1,
        line_name: `Hào ${idx + 1}`,
        yin_yang: val,
        han: '',
        am_han_viet: '',
        dich_nghia: '',
        tieu_tuong: '',
        luan_giai: '',
        loi_khuyen: '',
        cat_hung: 'Bình'
      })),
      thuan_tu: 'Nguyên hanh lợi trinh.',
      thuan_truyen: 'Đại tai Càn Nguyên, vạn vật tư thủy, nãi thống thiên.',
      dai_tuong: 'Thiên hành kiện, quân tử dĩ tự cường bất tức.',
      ung_dung: {
        tong_quat: 'Vận thế hanh thông.',
        su_nghiep: 'Kiên trì ắt thành công.',
        tai_chinh: 'Thu chi ổn định.',
        tinh_cam: 'Hòa hợp gắn kết.',
        thoi_van: 'Bình an vô sự.'
      }
    };
  }

  // --------------------------------------------------------------------------
  // 2. THUẬT TOÁN QUẺ HỖ (NUCLEAR / SUPPORT HEXAGRAM)
  // Hạ Hỗ: Hào 2, 3, 4 (index 1, 2, 3)
  // Thượng Hỗ: Hào 3, 4, 5 (index 2, 3, 4)
  // --------------------------------------------------------------------------
  function getNuclearHexagram(lines) {
    if (!Array.isArray(lines) || lines.length !== 6) {
      throw new Error('Hàm getNuclearHexagram yêu cầu mảng 6 hào [l1..l6]');
    }
    const lowerMutual = findTrigramBy3Lines(lines[1], lines[2], lines[3]);
    const upperMutual = findTrigramBy3Lines(lines[2], lines[3], lines[4]);
    const mutualLines = [...lowerMutual.lines, ...upperMutual.lines];
    return resolveHexagram(upperMutual.id, lowerMutual.id, mutualLines);
  }

  // --------------------------------------------------------------------------
  // 3. THUẬT TOÁN QUẺ BIẾN (TRANSFORMED HEXAGRAM)
  // Đảo cực tính các hào thuộc movingLines: 1 -> 0, 0 -> 1
  // --------------------------------------------------------------------------
  function getTransformedHexagram(lines, movingLines) {
    if (!Array.isArray(lines) || lines.length !== 6) {
      throw new Error('Hàm getTransformedHexagram yêu cầu mảng 6 hào [l1..l6]');
    }
    const moveSet = new Set(Array.isArray(movingLines) ? movingLines : []);
    if (moveSet.size === 0) {
      // Quẻ Tĩnh: Quẻ Biến trùng Quẻ Chủ
      const lowerT = findTrigramBy3Lines(lines[0], lines[1], lines[2]);
      const upperT = findTrigramBy3Lines(lines[3], lines[4], lines[5]);
      return resolveHexagram(upperT.id, lowerT.id, lines);
    }
    const changedLines = lines.map((val, idx) => moveSet.has(idx + 1) ? 1 - val : val);
    const lowerChanged = findTrigramBy3Lines(changedLines[0], changedLines[1], changedLines[2]);
    const upperChanged = findTrigramBy3Lines(changedLines[3], changedLines[4], changedLines[5]);
    return resolveHexagram(upperChanged.id, lowerChanged.id, changedLines);
  }

  // --------------------------------------------------------------------------
  // 4. QUAN HỆ NGŨ HÀNH THỂ - DỤNG
  // 5 mức: Sinh nhập (1.00), Tỷ hòa (0.80), Khắc xuất (0.60), Sinh xuất (0.30), Khắc nhập (0.00)
  // --------------------------------------------------------------------------
  function evaluateTheDung(theTrigram, dungTrigram, thePos, dungPos) {
    const generating = { 'Kim': 'Thủy', 'Thủy': 'Mộc', 'Mộc': 'Hỏa', 'Hỏa': 'Thổ', 'Thổ': 'Kim' };
    const overcoming = { 'Kim': 'Mộc', 'Mộc': 'Thổ', 'Thổ': 'Thủy', 'Thủy': 'Hỏa', 'Hỏa': 'Kim' };
    const theElem = theTrigram.element;
    const dungElem = dungTrigram.element;

    let relation = 'Tỷ hòa';
    let relationScore = 0.80;
    let nature = 'Cát';
    let description = 'Thể Dụng đồng hành, mọi việc cân bằng hòa thuận, bạn bè đồng nghiệp tương trợ.';

    if (generating[dungElem] === theElem) {
      relation = 'Sinh nhập';
      relationScore = 1.00;
      nature = 'Đại Cát';
      description = 'Dụng sinh Thể (Đại Cát), quý nhân phù trợ, hoàn cảnh trợ lực to lớn, mưu sự đại thành.';
    } else if (overcoming[theElem] === dungElem) {
      relation = 'Khắc xuất';
      relationScore = 0.60;
      nature = 'Tiểu Cát';
      description = 'Thể khắc Dụng (Tiểu Cát), dù hao phí công sức nhưng nắm quyền làm chủ, vượt qua mọi trở ngại.';
    } else if (generating[theElem] === dungElem) {
      relation = 'Sinh xuất';
      relationScore = 0.30;
      nature = 'Tiểu Hung';
      description = 'Thể sinh Dụng (Tiểu Hung), hao tài tốn lực vì người khác, nên cẩn trọng giữ gìn nguyên khí.';
    } else if (overcoming[dungElem] === theElem) {
      relation = 'Khắc nhập';
      relationScore = 0.00;
      nature = 'Đại Hung';
      description = 'Dụng khắc Thể (Đại Hung), gặp trắc trở lớn hoặc đối phương lấn lướt, nên án binh bất động.';
    }

    return {
      theTrigram,
      dungTrigram,
      theElement: theElem,
      dungElement: dungElem,
      thePosition: thePos,
      dungPosition: dungPos,
      relation,
      relationScore,
      nature,
      description
    };
  }

  // --------------------------------------------------------------------------
  // 5. PHƯƠNG PHÁP 1: CHU DỊCH THOÁN - HÀO TỪ (3 ĐỒNG XU, 0..6 HÀO ĐỘNG) [57.5%]
  // 6: Lão Âm (0 động -> 1)
  // 7: Thiếu Dương (1 tĩnh)
  // 8: Thiếu Âm (0 tĩnh)
  // 9: Lão Dương (1 động -> 0)
  // --------------------------------------------------------------------------
  function castCoins(tossScores) {
    let scores = tossScores;
    if (!scores || !Array.isArray(scores) || scores.length !== 6) {
      scores = [];
      for (let i = 0; i < 6; i++) {
        const c1 = Math.random() < 0.5 ? 2 : 3;
        const c2 = Math.random() < 0.5 ? 2 : 3;
        const c3 = Math.random() < 0.5 ? 2 : 3;
        scores.push(c1 + c2 + c3);
      }
    }

    for (let i = 0; i < 6; i++) {
      const s = scores[i];
      if (!Number.isInteger(s) || s < 6 || s > 9) {
        throw new Error(`Điểm gieo xu không hợp lệ tại hào ${i + 1}: ${s} (phải nằm trong [6..9])`);
      }
    }

    const mainLines = [];
    const movingLines = [];
    scores.forEach((s, idx) => {
      const lineNum = idx + 1;
      if (s === 6) { // Lão Âm -> biến Dương
        mainLines.push(0);
        movingLines.push(lineNum);
      } else if (s === 7) { // Thiếu Dương (tĩnh)
        mainLines.push(1);
      } else if (s === 8) { // Thiếu Âm (tĩnh)
        mainLines.push(0);
      } else if (s === 9) { // Lão Dương -> biến Âm
        mainLines.push(1);
        movingLines.push(lineNum);
      }
    });

    const lowerTrigram = findTrigramBy3Lines(mainLines[0], mainLines[1], mainLines[2]);
    const upperTrigram = findTrigramBy3Lines(mainLines[3], mainLines[4], mainLines[5]);
    const mainHex = resolveHexagram(upperTrigram.id, lowerTrigram.id, mainLines);
    const supportHex = getNuclearHexagram(mainLines);
    const changeHex = getTransformedHexagram(mainLines, movingLines);
    const changedLines = mainLines.map((v, idx) => movingLines.includes(idx + 1) ? 1 - v : v);

    // Xử lý Thể Dụng nếu có hào động
    let theDung = null;
    if (movingLines.length >= 1) {
      const m = movingLines[0];
      const theT = m <= 3 ? upperTrigram : lowerTrigram;
      const dungT = m <= 3 ? lowerTrigram : upperTrigram;
      const thePos = m <= 3 ? 'Thượng' : 'Hạ';
      const dungPos = m <= 3 ? 'Hạ' : 'Thượng';
      theDung = evaluateTheDung(theT, dungT, thePos, dungPos);
    }

    // Xử lý Dụng Cửu / Dụng Lục khi cả 6 hào toàn động
    let specialLine = null;
    if (movingLines.length === 6) {
      if (mainHex.id === 1 && mainHex.dung_cuu) {
        specialLine = {
          type: 'dung_cuu',
          title: 'Dụng Cửu (Quần long vô thủ)',
          text: mainHex.dung_cuu.dich_nghia || mainHex.dung_cuu.am_han_viet || 'Kiến quần long vô thủ, cát.'
        };
      } else if (mainHex.id === 2 && mainHex.dung_luc) {
        specialLine = {
          type: 'dung_luc',
          title: 'Dụng Lục (Lợi vĩnh trinh)',
          text: mainHex.dung_luc.dich_nghia || mainHex.dung_luc.am_han_viet || 'Lợi vĩnh trinh.'
        };
      }
    }

    return {
      method: 'coins',
      methodName: 'Chu Dịch Thoán - Hào Từ (Gieo 3 Đồng Xu)',
      coinScores: scores,
      mainLines,
      changedLines,
      movingLines,
      mainHex,
      supportHex,
      changeHex,
      theDung,
      specialLine,
      advice: mainHex.ung_dung || {}
    };
  }

  // --------------------------------------------------------------------------
  // 6. PHƯƠNG PHÁP 2: MAI HOA DỊCH SỐ - DƯƠNG LỊCH [47.0%]
  // --------------------------------------------------------------------------
  function castSolar(year, month, day, hour) {
    const now = new Date();
    const y = Math.abs(parseInt(year !== undefined ? year : now.getFullYear(), 10)) || 2026;
    const m = Math.abs(parseInt(month !== undefined ? month : now.getMonth() + 1, 10)) || 1;
    const d = Math.abs(parseInt(day !== undefined ? day : now.getDate(), 10)) || 1;
    let hRaw = hour !== undefined ? parseInt(hour, 10) : now.getHours();
    const h = (hRaw === 0) ? 24 : (Math.abs(hRaw) || 12);

    const sUpper = y + m + d;
    const upperId = (sUpper % 8) || 8;
    const sLower = sUpper + h;
    const lowerId = (sLower % 8) || 8;
    const movingLine = (sLower % 6) || 6;

    const upperTrigram = TRIGRAMS[upperId];
    const lowerTrigram = TRIGRAMS[lowerId];
    const mainLines = [...lowerTrigram.lines, ...upperTrigram.lines];
    const mainHex = resolveHexagram(upperId, lowerId, mainLines);
    const supportHex = getNuclearHexagram(mainLines);
    const movingLines = [movingLine];
    const changeHex = getTransformedHexagram(mainLines, movingLines);
    const changedLines = mainLines.map((v, idx) => (idx + 1 === movingLine) ? 1 - v : v);

    const theT = movingLine <= 3 ? upperTrigram : lowerTrigram;
    const dungT = movingLine <= 3 ? lowerTrigram : upperTrigram;
    const thePos = movingLine <= 3 ? 'Thượng' : 'Hạ';
    const dungPos = movingLine <= 3 ? 'Hạ' : 'Thượng';
    const theDung = evaluateTheDung(theT, dungT, thePos, dungPos);

    return {
      method: 'solar',
      methodName: 'Mai Hoa Dịch Số - Dương Lịch',
      timestamp: { year: y, month: m, day: d, hour: h },
      mainLines,
      changedLines,
      movingLines,
      mainHex,
      supportHex,
      changeHex,
      theDung,
      advice: mainHex.ung_dung || {}
    };
  }

  // --------------------------------------------------------------------------
  // 7. PHƯƠNG PHÁP 3: MAI HOA DỊCH SỐ - ÂM LỊCH [43.5%]
  // --------------------------------------------------------------------------
  function getHourChi(hour) {
    if (hour === 23 || hour === 0 || hour === 24) return 1; // Chi Tý
    return Math.floor((hour + 1) / 2) + 1;
  }

  function getYearChi(year) {
    const y = parseInt(year, 10) || 2026;
    return ((((y - 3) % 12) + 12) % 12) || 12;
  }

  function castLunar(yearChi, lunarMonth, lunarDay, hourChi) {
    const yc = (Math.abs(parseInt(yearChi, 10)) % 12) || 12;
    const lm = Math.abs(parseInt(lunarMonth, 10)) || 1;
    const ld = Math.abs(parseInt(lunarDay, 10)) || 1;
    const hc = (Math.abs(parseInt(hourChi, 10)) % 12) || 12;

    const sUpper = yc + lm + ld;
    const upperId = (sUpper % 8) || 8;
    const sLower = sUpper + hc;
    const lowerId = (sLower % 8) || 8;
    const movingLine = (sLower % 6) || 6;

    const upperTrigram = TRIGRAMS[upperId];
    const lowerTrigram = TRIGRAMS[lowerId];
    const mainLines = [...lowerTrigram.lines, ...upperTrigram.lines];
    const mainHex = resolveHexagram(upperId, lowerId, mainLines);
    const supportHex = getNuclearHexagram(mainLines);
    const movingLines = [movingLine];
    const changeHex = getTransformedHexagram(mainLines, movingLines);
    const changedLines = mainLines.map((v, idx) => (idx + 1 === movingLine) ? 1 - v : v);

    const theT = movingLine <= 3 ? upperTrigram : lowerTrigram;
    const dungT = movingLine <= 3 ? lowerTrigram : upperTrigram;
    const thePos = movingLine <= 3 ? 'Thượng' : 'Hạ';
    const dungPos = movingLine <= 3 ? 'Hạ' : 'Thượng';
    const theDung = evaluateTheDung(theT, dungT, thePos, dungPos);

    return {
      method: 'lunar',
      methodName: 'Mai Hoa Dịch Số - Âm Lịch',
      timestamp: { yearChi: yc, lunarMonth: lm, lunarDay: ld, hourChi: hc },
      mainLines,
      changedLines,
      movingLines,
      mainHex,
      supportHex,
      changeHex,
      theDung,
      advice: mainHex.ung_dung || {}
    };
  }

  // --------------------------------------------------------------------------
  // 8. PHƯƠNG PHÁP BỔ TRỢ: BỐC SỐ TÂM LINH (INTUITIVE 3 NUMBERS)
  // --------------------------------------------------------------------------
  function castNumbers(n1, n2, n3) {
    const v1 = Math.abs(parseInt(n1, 10)) || 8;
    const v2 = Math.abs(parseInt(n2, 10)) || 8;
    const v3 = Math.abs(parseInt(n3, 10)) || 8;

    const upperId = (v1 % 8) || 8;
    const lowerId = (v2 % 8) || 8;
    const movingLine = ((v1 + v2 + v3) % 6) || 6;

    const upperTrigram = TRIGRAMS[upperId];
    const lowerTrigram = TRIGRAMS[lowerId];
    const mainLines = [...lowerTrigram.lines, ...upperTrigram.lines];
    const mainHex = resolveHexagram(upperId, lowerId, mainLines);
    const supportHex = getNuclearHexagram(mainLines);
    const movingLines = [movingLine];
    const changeHex = getTransformedHexagram(mainLines, movingLines);
    const changedLines = mainLines.map((v, idx) => (idx + 1 === movingLine) ? 1 - v : v);

    const theT = movingLine <= 3 ? upperTrigram : lowerTrigram;
    const dungT = movingLine <= 3 ? lowerTrigram : upperTrigram;
    const thePos = movingLine <= 3 ? 'Thượng' : 'Hạ';
    const dungPos = movingLine <= 3 ? 'Hạ' : 'Thượng';
    const theDung = evaluateTheDung(theT, dungT, thePos, dungPos);

    return {
      method: 'numbers',
      methodName: 'Bốc Số Tâm Linh',
      numbers: [v1, v2, v3],
      mainLines,
      changedLines,
      movingLines,
      mainHex,
      supportHex,
      changeHex,
      theDung,
      advice: mainHex.ung_dung || {}
    };
  }

  // --------------------------------------------------------------------------
  // 9. CỔNG GIAO TIẾP HỢP NHẤT (UNIFIED GATEWAY)
  // --------------------------------------------------------------------------
  function castHexagram(method, params) {
    const m = (method || 'solar').toLowerCase();
    const p = params || {};
    switch (m) {
      case 'coins':
      case 'coin':
      case 'luc_hao':
        return castCoins(p.scores || p.tossScores);
      case 'solar':
      case 'time_solar':
      case 'duong_lich':
        return castSolar(p.year, p.month, p.day, p.hour);
      case 'lunar':
      case 'time_lunar':
      case 'am_lich':
        return castLunar(p.yearChi, p.lunarMonth, p.lunarDay, p.hourChi);
      case 'numbers':
      case 'number':
      case 'boc_so':
        return castNumbers(p.n1, p.n2, p.n3);
      default:
        return castSolar();
    }
  }

  // --------------------------------------------------------------------------
  // 10. VISUALIZER & UI RENDERING ENGINE (SVG / CSS)
  // --------------------------------------------------------------------------
  function renderSingleHexagramSVG(lines, movingLines, isMain) {
    // lines: mảng 6 phần tử [hào 1 (đáy) -> hào 6 (đỉnh)]
    // SVG vẽ từ hào 6 (trên cùng) xuống hào 1 (dưới cùng)
    const moveSet = new Set(Array.isArray(movingLines) ? movingLines : []);
    let svgContent = '';
    const startY = 8;
    const lineH = 10;
    const gap = 8;
    const middleGap = 10; // Khoảng cách bổ sung giữa Thượng quái và Hạ quái

    for (let i = 5; i >= 0; i--) {
      const lineNum = i + 1; // 1..6
      const isYang = lines[i] === 1;
      const isMoving = isMain && moveSet.has(lineNum);
      const slotIndex = 5 - i;
      let y = startY + slotIndex * (lineH + gap);
      if (i < 3) y += middleGap; // Hạ quái đẩy xuống

      const strokeColor = isMoving ? '#b91c1c' : '#111111';
      const movingIndicator = isMoving ? (isYang ? '○' : '✕') : '';

      if (isYang) {
        // Hào Dương: thanh liền
        svgContent += `
          <g class="hex-line-g line-${lineNum} ${isMoving ? 'hao-dong moving-line active-line' : ''}" data-line="${lineNum}" title="Hào ${lineNum} (${isMoving ? 'Động' : 'Tĩnh'})">
            <rect x="10" y="${y}" width="140" height="${lineH}" rx="3" class="hao-duong line-yang yang-line b" fill="${strokeColor}"/>
            ${isMoving ? `<circle cx="80" cy="${y + 5}" r="4" fill="#ffffff" stroke="#b91c1c" stroke-width="2"/>` : ''}
          </g>
        `;
      } else {
        // Hào Âm: thanh đứt (khe hở ở giữa)
        svgContent += `
          <g class="hex-line-g line-${lineNum} ${isMoving ? 'hao-dong moving-line active-line' : ''}" data-line="${lineNum}" title="Hào ${lineNum} (${isMoving ? 'Động' : 'Tĩnh'})">
            <rect x="10" y="${y}" width="62" height="${lineH}" rx="3" class="hao-am line-yin yin-line n" fill="${strokeColor}"/>
            <rect x="88" y="${y}" width="62" height="${lineH}" rx="3" class="hao-am line-yin yin-line n" fill="${strokeColor}"/>
            ${isMoving ? `<path d="M 76 ${y + 1} L 84 ${y + 9} M 84 ${y + 1} L 76 ${y + 9}" stroke="#b91c1c" stroke-width="2.5"/>` : ''}
          </g>
        `;
      }
    }

    return `
      <svg class="hex-svg" viewBox="0 0 160 136" width="160" height="136" role="img" aria-label="Hình tượng quẻ">
        ${svgContent}
      </svg>
    `;
  }

  function getTrigramInfo(hex, pos) {
    if (pos === 'upper') {
      if (hex.upper_trigram && typeof hex.upper_trigram === 'object') return hex.upper_trigram;
      return TRIGRAMS[1];
    } else {
      if (hex.lower_trigram && typeof hex.lower_trigram === 'object') return hex.lower_trigram;
      return TRIGRAMS[1];
    }
  }

  function renderHexagramCards(result) {
    const main = result.mainHex;
    const mutual = result.supportHex;
    const changed = result.changeHex;
    const theDung = result.theDung;

    // Xác định huy hiệu Thể/Dụng cho Quẻ Chủ
    const isUpperThe = theDung && theDung.thePosition === 'Thượng';
    const isLowerThe = theDung && theDung.thePosition === 'Hạ';
    const isUpperDung = theDung && theDung.dungPosition === 'Thượng';
    const isLowerDung = theDung && theDung.dungPosition === 'Hạ';

    const uMain = getTrigramInfo(main, 'upper');
    const lMain = getTrigramInfo(main, 'lower');
    const uMut = getTrigramInfo(mutual, 'upper');
    const lMut = getTrigramInfo(mutual, 'lower');
    const uChg = getTrigramInfo(changed, 'upper');
    const lChg = getTrigramInfo(changed, 'lower');

    return `
      <div class="hex-cards-grid">
        <!-- 1. QUẺ CHỦ -->
        <div class="que-card card que-chu hex-main">
          <div class="card-badge">QUẺ CHỦ (HIỆN TẠI)</div>
          <div class="hex-title">
            <span class="hex-num">#${main.id || 1}</span>
            <span class="hex-name">${main.name || 'Thuần Càn'}</span>
            <span class="hex-han">${main.chinese || '乾'}</span>
          </div>
          <div class="trigram-row trigram-upper">
            <span class="trig-pos">Thượng Quái (Ngoại):</span>
            <span class="trig-name">${uMain.name || 'Càn'} (${uMain.nature || 'Trời'})</span>
            ${isUpperThe ? '<span class="badge-the">THỂ</span>' : ''}
            ${isUpperDung ? '<span class="badge-dung">DỤNG</span>' : ''}
          </div>
          <div class="hex-svg-wrap">
            ${renderSingleHexagramSVG(result.mainLines, result.movingLines, true)}
          </div>
          <div class="trigram-row trigram-lower">
            <span class="trig-pos">Hạ Quái (Nội):</span>
            <span class="trig-name">${lMain.name || 'Càn'} (${lMain.nature || 'Trời'})</span>
            ${isLowerThe ? '<span class="badge-the">THỂ</span>' : ''}
            ${isLowerDung ? '<span class="badge-dung">DỤNG</span>' : ''}
          </div>
          <div class="card-footer-meta">
            Cung: <b>${(main.palace && main.palace.name) || (main.palace) || 'Càn Kim'}</b> | 
            Đánh giá: <span class="tag-cat-hung">${main.cat_hung || 'Cát'}</span>
          </div>
        </div>

        <!-- 2. QUẺ HỖ -->
        <div class="que-card card que-ho hex-mutual">
          <div class="card-badge">QUẺ HỖ (TRUNG GIAN)</div>
          <div class="hex-title">
            <span class="hex-num">#${mutual.id || 1}</span>
            <span class="hex-name">${mutual.name || 'Thuần Càn'}</span>
            <span class="hex-han">${mutual.chinese || '乾'}</span>
          </div>
          <div class="trigram-row trigram-upper">
            <span class="trig-pos">Thượng Hỗ (Hào 3,4,5):</span>
            <span class="trig-name">${uMut.name || 'Càn'} (${uMut.nature || 'Trời'})</span>
          </div>
          <div class="hex-svg-wrap">
            ${renderSingleHexagramSVG(
              [result.mainLines[1], result.mainLines[2], result.mainLines[3], result.mainLines[2], result.mainLines[3], result.mainLines[4]],
              [],
              false
            )}
          </div>
          <div class="trigram-row trigram-lower">
            <span class="trig-pos">Hạ Hỗ (Hào 2,3,4):</span>
            <span class="trig-name">${lMut.name || 'Càn'} (${lMut.nature || 'Trời'})</span>
          </div>
          <div class="card-footer-meta">
            Bản chất: <b>Mầm mống tiềm ẩn</b> | 
            Diễn biến: <span class="tag-cat-hung">${mutual.cat_hung || 'Bình'}</span>
          </div>
        </div>

        <!-- 3. QUẺ BIẾN -->
        <div class="que-card card que-bien hex-changed">
          <div class="card-badge">QUẺ BIẾN (TƯƠNG LAI)</div>
          <div class="hex-title">
            <span class="hex-num">#${changed.id || 1}</span>
            <span class="hex-name">${changed.name || 'Thuần Càn'}</span>
            <span class="hex-han">${changed.chinese || '乾'}</span>
          </div>
          <div class="trigram-row trigram-upper">
            <span class="trig-pos">Thượng Biến:</span>
            <span class="trig-name">${uChg.name || 'Càn'} (${uChg.nature || 'Trời'})</span>
          </div>
          <div class="hex-svg-wrap">
            ${renderSingleHexagramSVG(result.changedLines, [], false)}
          </div>
          <div class="trigram-row trigram-lower">
            <span class="trig-pos">Hạ Biến:</span>
            <span class="trig-name">${lChg.name || 'Càn'} (${lChg.nature || 'Trời'})</span>
          </div>
          <div class="card-footer-meta">
            Kết quả: <b>${result.movingLines.length === 0 ? 'Quẻ Tĩnh (Giữ nguyên)' : `${result.movingLines.length} hào động`}</b> | 
            Đánh giá: <span class="tag-cat-hung">${changed.cat_hung || 'Cát'}</span>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 11. DEEP READING DISPLAY ENGINE (CHU HI CHIÊM PHÁP & 4 TRỤ CỘT THỰC TẾ)
  // --------------------------------------------------------------------------
  function renderDeepReading(result) {
    const main = result.mainHex;
    const mutual = result.supportHex;
    const changed = result.changeHex;
    const theDung = result.theDung;
    const moving = result.movingLines || [];
    const moveCount = moving.length;

    // Chiêm đoán hào động theo Chu Hi
    let chuHiTitle = 'Quẻ Tĩnh (Không Có Hào Động)';
    let chuHiRule = 'Chu Hi Dịch Học: Quẻ Tĩnh lấy Thoán Từ Quẻ Chủ làm yếu quyết dự trắc.';
    let chuHiLinesHtml = '';

    if (moveCount === 0) {
      chuHiTitle = 'Quẻ Tĩnh (0 Hào Động) – Giữ Vững Đạo Chính';
      chuHiRule = 'Khi không có hào nào động, vạn sự giữ ở trạng thái căn bản. Xem xét Thoán Từ và Đại Tượng Truyện của Quẻ Chủ.';
      chuHiLinesHtml = `
        <div class="chuhi-static-card">
          <p><b>Thoán Từ Quẻ Chủ:</b> ${main.thuan_tu || (main.thoan_tu && main.thoan_tu.dich_nghia) || 'Nguyên hanh lợi trinh.'}</p>
          <p><b>Lời răn Đại Tượng:</b> ${main.dai_tuong || 'Quân tử dĩ tự cường bất tức.'}</p>
          <p class="chuhi-note">💡 <i>Lời khuyên: Thời vận tĩnh lặng, nên thận trọng tu dưỡng, không nên manh động khởi việc lớn ngoài tầm kiểm soát.</i></p>
        </div>
      `;
    } else if (moveCount === 1) {
      const lineNum = moving[0];
      const lineData = (main.lines && main.lines[lineNum - 1]) || {};
      chuHiTitle = `Chiêm Bốc 1 Hào Động: Hào ${lineNum} (${lineData.line_name || ''})`;
      chuHiRule = `Chu Hi Dịch Học: 1 hào động thì lấy Hào Từ của hào động đó ở Quẻ Chủ làm chủ thể quyết định.`;
      chuHiLinesHtml = `
        <div class="line-detail-card moving-line-reading">
          <div class="line-header">
            <span class="line-tag-dong">Hào ${lineNum} Động (Lâm Thời)</span>
            <span class="line-name-badge">${lineData.line_name || `Hào ${lineNum}`}</span>
            <span class="line-cat-hung">${lineData.cat_hung || 'Cát'}</span>
          </div>
          ${lineData.han ? `<p class="line-han"><b>Hán tự:</b> ${lineData.han}</p>` : ''}
          <p class="line-am-han"><b>Âm Hán Việt:</b> ${lineData.am_han_viet || 'Đang cập nhật'}</p>
          <p class="line-dich-nghia"><b>Dịch nghĩa Hào Từ:</b> ${lineData.dich_nghia || 'Đang cập nhật'}</p>
          <p class="line-tieu-tuong"><b>Tiểu Tượng Truyện:</b> ${lineData.tieu_tuong || 'Tượng viết: Trinh cát, vị đương dã.'}</p>
          <div class="line-luan-giai">
            <p><b>Luận giải thời vị:</b> ${lineData.luan_giai || 'Thời vị hào động ứng biến sâu sắc với câu hỏi.'}</p>
            <p><b>Lời khuyên hành động:</b> ${lineData.loi_khuyen || 'Thận trọng theo đạo chính thì cát tường vô cữu.'}</p>
          </div>
        </div>
      `;
    } else if (moveCount === 2) {
      chuHiTitle = `Chiêm Bốc 2 Hào Động: Hào ${moving[0]} & Hào ${moving[1]}`;
      chuHiRule = `Chu Hi Dịch Học: Có 2 hào động thì lấy cả 2 Hào Từ của Quẻ Chủ, nhưng lấy hào ở TRÊN (Hào ${Math.max(...moving)}) làm chủ đạo.`;
      const sorted = [...moving].sort((a, b) => a - b);
      chuHiLinesHtml = sorted.map((num, idx) => {
        const l = (main.lines && main.lines[num - 1]) || {};
        const isMaster = idx === sorted.length - 1;
        return `
          <div class="line-detail-card moving-line-reading ${isMaster ? 'line-master' : ''}">
            <div class="line-header">
              <span class="line-tag-dong">Hào ${num} Động ${isMaster ? '(⭐ Hào Chủ Đạo)' : ''}</span>
              <span class="line-name-badge">${l.line_name || `Hào ${num}`}</span>
              <span class="line-cat-hung">${l.cat_hung || 'Bình'}</span>
            </div>
            <p class="line-am-han"><b>Âm Hán Việt:</b> ${l.am_han_viet || ''}</p>
            <p class="line-dich-nghia"><b>Dịch nghĩa:</b> ${l.dich_nghia || ''}</p>
            <p class="line-luan-giai"><b>Lời khuyên:</b> ${l.loi_khuyen || ''}</p>
          </div>
        `;
      }).join('');
    } else if (moveCount === 3) {
      chuHiTitle = `Chiêm Bốc 3 Hào Động: Biến Quái Cân Bằng`;
      chuHiRule = `Chu Hi Dịch Học: Có 3 hào động thì biến số đã quá bán, lấy Thoán Từ của cả Quẻ Chủ và Quẻ Biến để phân đoán, Quẻ Chủ làm gốc, Quẻ Biến làm ngọn.`;
      chuHiLinesHtml = `
        <div class="line-detail-card moving-line-reading">
          <p><b>Thoán Từ Quẻ Chủ (#${main.id}):</b> ${main.thuan_tu || ''}</p>
          <p><b>Thoán Từ Quẻ Biến (#${changed.id}):</b> ${changed.thuan_tu || ''}</p>
        </div>
      `;
    } else if (moveCount === 6) {
      if (main.id === 1) {
        chuHiTitle = `Toàn Động Thuần Càn: Kích Hoạt Dụng Cửu`;
        chuHiRule = `Quẻ Thuần Càn 6 hào đều biến, kích hoạt hào đặc biệt Dụng Cửu: "Kiến quần long vô thủ, cát".`;
        chuHiLinesHtml = `
          <div class="line-detail-card moving-line-reading special-line-card">
            <h4 style="color:#b91c1c;margin:0 0 8px">🐉 DỤNG CỬU (QUẦN LONG VÔ THỦ)</h4>
            <p><b>Văn ngôn:</b> "Kiến quần long vô thủ, thiên đức bất khả vi thủ dã." (Thấy bầy rồng không đầu, đó là đức trời không thể đứng đầu).</p>
            <p><b>Ý nghĩa thực tiễn:</b> Đức của người quân tử đến chỗ cực thịnh là hòa mình cùng vạn vật, khiêm hạ ẩn tàng, không kiêu căng tự mãn thì đại cát đại lợi.</p>
          </div>
        `;
      } else if (main.id === 2) {
        chuHiTitle = `Toàn Động Thuần Khôn: Kích Hoạt Dụng Lục`;
        chuHiRule = `Quẻ Thuần Khôn 6 hào đều biến, kích hoạt hào đặc biệt Dụng Lục: "Lợi vĩnh trinh".`;
        chuHiLinesHtml = `
          <div class="line-detail-card moving-line-reading special-line-card">
            <h4 style="color:#b91c1c;margin:0 0 8px">🌱 DỤNG LỤC (LỢI VĨNH TRINH)</h4>
            <p><b>Văn ngôn:</b> "Dụng lục vĩnh trinh, dĩ đại chung dã." (Dụng lục lợi về giữ bền, lấy sự kết thúc lớn lao vậy).</p>
            <p><b>Ý nghĩa thực tiễn:</b> Thuận theo đạo trời, nhu hòa bao dung, kiên trì chính đạo đến cùng ắt được quả ngọt lâu dài.</p>
          </div>
        `;
      } else {
        chuHiTitle = `Toàn Động (6 Hào Đều Biến)`;
        chuHiRule = `Chu Hi Dịch Học: Khi cả 6 hào đều biến, cục diện đã đổi mới toàn bộ. Xem Thoán Từ của Quẻ Biến (#${changed.id}) làm chủ thể.`;
        chuHiLinesHtml = `
          <div class="line-detail-card moving-line-reading">
            <p><b>Thoán Từ Quẻ Biến (#${changed.id} ${changed.name}):</b> ${changed.thuan_tu || ''}</p>
          </div>
        `;
      }
    } else {
      // 4 hoặc 5 hào động
      chuHiTitle = `Chiêm Bốc ${moveCount} Hào Động`;
      chuHiRule = `Chu Hi Dịch Học: Hào động nhiều thì xem các hào TĨNH của Quẻ Biến làm chủ thể ổn định.`;
      chuHiLinesHtml = `
        <div class="line-detail-card moving-line-reading">
          <p>Các hào động: Hào ${moving.join(', ')}.</p>
          <p><b>Thoán Từ Quẻ Biến (#${changed.id}):</b> ${changed.thuan_tu || ''}</p>
        </div>
      `;
    }

    return `
      <!-- HEADER BÀI LUẬN -->
      <div id="reading-header" class="reading-header hex-header">
        <div class="header-left">
          <span class="badge-quai-so">Quẻ số ${main.id || 1} / 64</span>
          <h2 class="reading-hex-name">${main.name || 'Thuần Càn'} <span class="han-character">(${main.chinese || '乾'})</span></h2>
          <p class="reading-alias">${main.alias || ''} – ${main.short_meaning || 'Vạn vật sinh sôi khởi đầu'}</p>
        </div>
        <div class="header-right">
          <div class="score-display">
            <span class="score-num">${main.score || main.hexagram_score || 9.5}</span>
            <span class="score-lbl">Điểm Dịch Học</span>
          </div>
          <div class="cat-hung-display">
            <span class="badge-status ${main.cat_hung === 'Đại Cát' || main.cat_hung === 'Cát' ? 'bg-ok' : (main.cat_hung === 'Bình' ? 'bg-wn' : 'bg-ng')}">${main.cat_hung || 'Cát'}</span>
          </div>
        </div>
      </div>

      <!-- NÚT SAO CHÉP ĐẦU BÀI LUẬN (F9) -->
      <div class="reading-actions top-actions">
        <button class="btn btn-copy-reading btn-copy-top" onclick="window.IChingUI.copyCurrentReading()">
          <i class="fas fa-copy"></i> Sao Chép Toàn Bộ Bài Luận Quẻ
        </button>
      </div>

      <!-- TABS CHUYỂN ĐỔI BÀI LUẬN (F8) -->
      <div class="reading-nav-tabs">
        <button class="reading-tab-btn vqv-tab-btn active" data-tab="tab-thoan-tu" onclick="window.IChingUI.switchReadingTab('tab-thoan-tu')">
          📜 Thoán Từ & Đại Tượng
        </button>
        <button class="reading-tab-btn vqv-tab-btn" data-tab="tab-hao-dong" onclick="window.IChingUI.switchReadingTab('tab-hao-dong')">
          ⚡ Hào Từ Chi Tiết (${moveCount} Động)
        </button>
        <button class="reading-tab-btn vqv-tab-btn" data-tab="tab-que-bien" onclick="window.IChingUI.switchReadingTab('tab-que-bien')">
          🔄 Quẻ Biến & Thể Dụng
        </button>
        <button class="reading-tab-btn vqv-tab-btn" data-tab="tab-ung-dung" onclick="window.IChingUI.switchReadingTab('tab-ung-dung')">
          🧭 4 Trụ Cột Đời Sống
        </button>
      </div>

      <!-- NỘI DUNG TỪNG TAB -->
      <div class="reading-tab-content">
        <!-- TAB 1: THOÁN TỪ & ĐẠI TƯỢNG -->
        <div id="tab-thoan-tu" class="tab-pane active thoan-tu-panel">
          <div class="section-box">
            <h3 class="section-heading">📜 Thoán Từ (Quái Từ Nguyên Bản)</h3>
            <div class="thoan-box">
              ${(main.thoan_tu && main.thoan_tu.han) ? `<p class="han-quote"><b>Chữ Hán:</b> ${main.thoan_tu.han}</p>` : ''}
              ${(main.thoan_tu && main.thoan_tu.am_han_viet) ? `<p class="am-han-quote"><b>Âm Hán Việt:</b> ${main.thoan_tu.am_han_viet}</p>` : ''}
              <p class="dich-nghia-quote"><b>Dịch nghĩa:</b> ${main.thuan_tu || (main.thoan_tu && main.thoan_tu.dich_nghia) || 'Nguyên hanh lợi trinh.'}</p>
            </div>
            
            <h3 class="section-heading" style="margin-top:20px">📖 Thoán Truyện (Dịch Truyện Luận Cấu Trúc Quẻ)</h3>
            <p class="thoan-truyen-text">${main.thuan_truyen || (main.thoan_tu && main.thoan_tu.thoan_truyen) || 'Đại tai Càn Nguyên, vạn vật tư thủy, nãi thống thiên.'}</p>

            <h3 class="section-heading" style="margin-top:20px">🏛️ Đại Tượng Truyện (Tượng Quẻ & Lời Răn Quân Tử)</h3>
            <div class="dai-tuong-box poem">
              <p>${main.dai_tuong || 'Thiên hành kiện, quân tử dĩ tự cường bất tức.'}</p>
            </div>
          </div>
        </div>

        <!-- TAB 2: HÀO TỪ CHI TIẾT THEO CHU HI -->
        <div id="tab-hao-dong" class="tab-pane hao-dong-panel">
          <div class="section-box">
            <div class="chuhi-header">
              <h3 class="section-heading">⚡ ${chuHiTitle}</h3>
              <p class="chuhi-rule-desc"><i>${chuHiRule}</i></p>
            </div>
            <div class="chuhi-lines-container">
              ${chuHiLinesHtml}
            </div>
          </div>
        </div>

        <!-- TAB 3: QUẺ BIẾN & THỂ DỤNG -->
        <div id="tab-que-bien" class="tab-pane que-bien-panel changed-hex-reading">
          <div class="section-box">
            <h3 class="section-heading">🔄 Phân Tích Tiến Trình Biến Hóa Quẻ Dịch</h3>
            <p>Từ <b>Quẻ Chủ #${main.id} (${main.name})</b> biến đổi qua <b>Quẻ Hỗ #${mutual.id} (${mutual.name})</b> và định hình tại <b>Quẻ Biến #${changed.id} (${changed.name})</b>.</p>

            ${theDung ? `
              <div class="the-dung-analysis-card">
                <h4 style="margin:0 0 10px;color:#A67520">⚖️ Luận Thể Dụng (Mai Hoa Dịch Số Chiêm Đoán)</h4>
                <div class="the-dung-grid">
                  <div class="td-item">
                    <span class="td-lbl">Thể Quái (${theDung.thePosition}):</span>
                    <span class="td-val font-bold">${theDung.theTrigram.name} (${theDung.theElement})</span>
                  </div>
                  <div class="td-item">
                    <span class="td-lbl">Dụng Quái (${theDung.dungPosition}):</span>
                    <span class="td-val font-bold">${theDung.dungTrigram.name} (${theDung.dungElement})</span>
                  </div>
                  <div class="td-item">
                    <span class="td-lbl">Mối Quan Hệ:</span>
                    <span class="td-val font-bold" style="color:#b91c1c">${theDung.relation} (${theDung.nature})</span>
                  </div>
                </div>
                <p class="td-desc" style="margin-top:10px">👉 ${theDung.description}</p>
              </div>
            ` : ''}

            <h4 style="margin:16px 0 8px">Lời Thoán Quẻ Biến (#${changed.id} ${changed.name}):</h4>
            <p class="changed-thoan-quote">"${changed.thuan_tu || 'Nguyên hanh lợi trinh.'}"</p>
            <p class="changed-dai-tuong"><b>Đại Tượng Quẻ Biến:</b> ${changed.dai_tuong || 'Quân tử dĩ tự cường bất tức.'}</p>
          </div>
        </div>

        <!-- TAB 4: 4 TRỤ CỘT ĐỜI SỐNG -->
        <div id="tab-ung-dung" class="tab-pane ung-dung-panel">
          <div class="section-box">
            <h3 class="section-heading">🧭 Ứng Dụng Thực Tiễn 4 Phương Diện Đời Sống</h3>
            <div class="pillars-grid">
              <!-- Sự nghiệp -->
              <div class="pillar-card pillar-career">
                <div class="pillar-icon">💼</div>
                <div class="pillar-content">
                  <h4>Sự nghiệp & Công danh</h4>
                  <p>${(main.ung_dung && main.ung_dung.su_nghiep) || 'Thời cơ phát triển công danh sự nghiệp đang mở ra, cần kiên trì bền bỉ theo đuổi mục tiêu.'}</p>
                </div>
              </div>

              <!-- Tài chính -->
              <div class="pillar-card pillar-finance">
                <div class="pillar-icon">💰</div>
                <div class="pillar-content">
                  <h4>Tài chính & Tiền bạc</h4>
                  <p>${(main.ung_dung && main.ung_dung.tai_chinh) || 'Tài lộc có chiều hướng tích cực, quản lý ngân sách cẩn thận, tránh đầu tư mạo hiểm.'}</p>
                </div>
              </div>

              <!-- Tình cảm -->
              <div class="pillar-card pillar-romance">
                <div class="pillar-icon">❤️</div>
                <div class="pillar-content">
                  <h4>Tình cảm & Gia đạo</h4>
                  <p>${(main.ung_dung && main.ung_dung.tinh_cam) || 'Gia đạo êm ấm, tình cảm gắn kết khi đôi bên biết lắng nghe, tôn trọng và sẻ chia.'}</p>
                </div>
              </div>

              <!-- Thời vận -->
              <div class="pillar-card pillar-health">
                <div class="pillar-icon">🌿</div>
                <div class="pillar-content">
                  <h4>Thời vận & Sức khỏe</h4>
                  <p>${(main.ung_dung && main.ung_dung.thoi_van) || 'Vận khí hanh thông, chú ý điều độ sinh hoạt ăn uống để duy trì thể lực sung mãn.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 12. CLIPBOARD PAYLOAD FORMATTER (F9)
  // --------------------------------------------------------------------------
  function formatClipboardPayload(result) {
    if (!result || !result.mainHex) return '';
    const main = result.mainHex;
    let support = result.supportHex || null;
    if (!support && typeof getNuclearHexagram === 'function') {
      try {
        let lineVals = null;
        if (main && Array.isArray(main.lines) && main.lines.length === 6) {
          lineVals = main.lines.map(l => (typeof l === 'number' ? l : (typeof l.yin_yang === 'number' ? l.yin_yang : (l.yin_yang === 'yang' || l.line_type === 'Dương' ? 1 : 0))));
        } else if (main && typeof main.code === 'string' && main.code.length === 6) {
          lineVals = main.code.split('').map(Number);
        } else if (main && main.id) {
          const repo = (typeof window !== 'undefined' && window.IChingData) || (typeof global !== 'undefined' && global.IChingData);
          if (repo && typeof repo.get === 'function') {
            const full = repo.get(main.id);
            if (full && full.code && full.code.length === 6) {
              lineVals = full.code.split('').map(Number);
            }
          }
        }
        if (Array.isArray(lineVals) && lineVals.length === 6) {
          support = getNuclearHexagram(lineVals);
        }
      } catch (e) {
        support = null;
      }
    }
    const changed = result.changeHex || main;
    const moving = result.movingLines || [];
    const movingStr = moving.length > 0 ? moving.join(', ') : 'Không (Quẻ Tĩnh)';
    const ungDung = main.ung_dung || main.ung_dung_thuc_te || {};

    const lines = [
      `=== KẾT QUẢ XEM QUẺ KINH DỊCH - TỬ VI ĐỜI SỐNG ===`,
      `Phương Pháp: ${result.methodName || 'Kinh Dịch'}`
    ];

    let timeStr = '';
    if (result.timestamp) {
      if (typeof result.timestamp === 'object') {
        if (result.timestamp.year) {
          const hh = result.timestamp.hour !== undefined ? String(result.timestamp.hour).padStart(2, '0') + ':00' : '';
          timeStr = `${result.timestamp.day}/${result.timestamp.month}/${result.timestamp.year}${hh ? ' ' + hh : ''}`;
        } else if (result.timestamp.lunarMonth) {
          timeStr = `Ngày ${result.timestamp.lunarDay} Tháng ${result.timestamp.lunarMonth} (Âm Lịch)${result.timestamp.yearChi ? ' - Chi Năm ' + result.timestamp.yearChi : ''}`;
        } else if (result.timestamp instanceof Date && !isNaN(result.timestamp.getTime())) {
          timeStr = result.timestamp.toLocaleString('vi-VN');
        }
      } else {
        const d = new Date(result.timestamp);
        if (!isNaN(d.getTime())) {
          timeStr = d.toLocaleString('vi-VN');
        }
      }
    }
    if (!timeStr) {
      timeStr = new Date().toLocaleString('vi-VN');
    }
    lines.push(`Thời Gian: ${timeStr}`);

    lines.push(`Quẻ Chủ: #${main.id} ${main.name} (${main.chinese || ''})`);
    if (support) {
      lines.push(`Quẻ Hỗ: #${support.id} ${support.name} (${support.chinese || ''})`);
    }
    lines.push(`Quẻ Biến: #${changed.id} ${changed.name} (${changed.chinese || ''})`);
    lines.push(`Hào Động: ${movingStr}`);

    const thoanTu = main.thuan_tu || (main.thoan_tu && main.thoan_tu.dich_nghia) || '';
    if (thoanTu) {
      lines.push(`Thoán Từ: ${thoanTu}`);
    }

    const thoanTruyen = main.thuan_truyen || (main.thoan_tu && main.thoan_tu.thoan_truyen) || '';
    if (thoanTruyen) {
      lines.push(`Thoán Truyện: ${thoanTruyen}`);
    }

    if (main.dai_tuong) {
      lines.push(`Đại Tượng: ${main.dai_tuong}`);
    }

    // Lời Hào Động chi tiết
    if (moving.length > 0) {
      lines.push(`--- LỜI HÀO ĐỘNG CHI TIẾT ---`);
      if (moving.length === 6 && main.id === 1) {
        lines.push(`• Dụng Cửu: Kiến quần long vô thủ, cát (Thấy bầy rồng không đầu, tốt lành). Lời khuyên: Hòa mình cùng vạn vật, khiêm hạ ẩn tàng, không đứng đầu kiêu ngạo.`);
      } else if (moving.length === 6 && main.id === 2) {
        lines.push(`• Dụng Lục: Lợi vĩnh trinh (Lợi về giữ bền lâu dài). Lời khuyên: Thuận theo đạo trời, nhu hòa bao dung, kiên trì chính đạo đến cùng.`);
      } else {
        moving.forEach(lineNum => {
          const lData = (main.lines && main.lines[lineNum - 1]) || {};
          const lineName = lData.line_name || `Hào ${lineNum}`;
          const amHan = lData.am_han_viet || '';
          const dich = lData.dich_nghia || '';
          const khuyen = lData.loi_khuyen || '';
          let lineText = `• Hào ${lineNum} (${lineName}): `;
          if (amHan) lineText += `${amHan} - `;
          lineText += `${dich || 'Chuyển biến thời vị.'}`;
          lines.push(lineText);
          if (khuyen) {
            lines.push(`  Lời khuyên: ${khuyen}`);
          }
        });
      }
    }

    // Luận giải Thể Dụng nếu có
    if (result.theDung) {
      const td = result.theDung;
      lines.push(`--- LUẬN THỂ DỤNG ---`);
      lines.push(`• Thể: ${td.theTrigram ? td.theTrigram.name : ''} (${td.theElement || ''}) | Dụng: ${td.dungTrigram ? td.dungTrigram.name : ''} (${td.dungElement || ''})`);
      lines.push(`• Quan hệ: ${td.relation || ''} (${td.nature || ''}) - ${td.description || ''}`);
    }

    // 4 Phương diện đời sống
    lines.push(`--- 4 PHƯƠNG DIỆN ĐỜI SỐNG ---`);
    lines.push(`• Sự nghiệp - Công danh: ${ungDung.su_nghiep || 'Hanh thông phát triển, kiên trì theo đuổi chính đạo.'}`);
    lines.push(`• Tài chính - Tiền bạc: ${ungDung.tai_chinh || 'Ổn định bền vững, quản lý ngân sách thận trọng.'}`);
    lines.push(`• Tình cảm - Gia đạo: ${ungDung.tinh_cam || 'Hòa hợp gắn kết, biết sẻ chia và lắng nghe.'}`);
    lines.push(`• Thời vận - Sức khỏe: ${ungDung.thoi_van || 'Bình an cát tường, điều hòa thân tâm thanh tịnh.'}`);

    let advice = '';
    if (typeof result.advice === 'string' && result.advice.trim()) {
      advice = result.advice.trim();
    } else if (result.advice && typeof result.advice.tong_quat === 'string' && result.advice.tong_quat.trim()) {
      advice = result.advice.tong_quat.trim();
    } else if (result.advice && typeof result.advice.loi_khuyen === 'string' && result.advice.loi_khuyen.trim()) {
      advice = result.advice.loi_khuyen.trim();
    } else if (main.short_meaning && typeof main.short_meaning === 'string' && main.short_meaning.trim()) {
      advice = main.short_meaning.trim();
    } else {
      advice = 'Thuận theo thiên đạo, giữ gìn chính tâm.';
    }
    lines.push(`Lời Khuyên: ${advice}`);
    lines.push(`Xem chi tiết tại: https://vuaquaviet.com/xem-que.html`);
    lines.push(`Tử Vi Đời Sống - Luận giải Chu Dịch`);
    lines.push(`=== TỬ VI ĐỜI SỐNG ===`);

    return lines.join('\n');
  }

  // --------------------------------------------------------------------------
  // 13. UI CONTROLLER OBJECT (window.IChingUI)
  // --------------------------------------------------------------------------
  let currentResult = null;
  let coinTossState = []; // Mảng tích lũy điểm [s1..s6]
  let isCopying = false;
  let copyFeedbackTimer = null;

  const IChingUI = {
    currentMethod: 'solar', // 'coins' | 'solar' | 'lunar' | 'numbers'

    init: function () {
      this.bindMethodTabs();
      this.bindCoinControls();
      this.populateDefaultTimes();
      // Tự động lập quẻ mặc định khi load trang
      this.castCurrentMethod();
    },

    bindMethodTabs: function () {
      const tabs = document.querySelectorAll('.method-tab, .cast-tab, .btn-cast-method');
      tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          const method = tab.getAttribute('data-method') || 'solar';
          this.switchCastingMethod(method);
        });
      });
    },

    switchCastingMethod: function (method) {
      this.currentMethod = method;
      document.querySelectorAll('.method-tab, .cast-tab, .btn-cast-method').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-method') === method);
      });

      // Ẩn/hiện panel nhập liệu tương ứng
      const panels = ['panel-coins', 'panel-solar', 'panel-lunar', 'panel-numbers'];
      panels.forEach(pId => {
        const p = document.getElementById(pId);
        if (p) p.style.display = (pId === `panel-${method}`) ? 'block' : 'none';
      });

      // Reset coin toss state nếu chuyển sang coins
      if (method === 'coins') {
        this.resetCoinToss();
      }
    },

    populateDefaultTimes: function () {
      const now = new Date();
      const hInput = document.getElementById('h');
      const dInput = document.getElementById('d');
      const mInput = document.getElementById('m');
      const yInput = document.getElementById('y');

      if (hInput && !hInput.value) hInput.value = now.getHours();
      if (dInput && !dInput.value) dInput.value = now.getDate();
      if (mInput && !mInput.value) mInput.value = now.getMonth() + 1;
      if (yInput && !yInput.value) yInput.value = now.getFullYear();

      // Âm lịch fields nếu có
      const lhInput = document.getElementById('lunar-h');
      const ldInput = document.getElementById('lunar-d');
      const lmInput = document.getElementById('lunar-m');
      const lyInput = document.getElementById('lunar-y');
      if (lhInput && !lhInput.value) lhInput.value = getHourChi(now.getHours());
      if (ldInput && !ldInput.value) ldInput.value = now.getDate();
      if (lmInput && !lmInput.value) lmInput.value = now.getMonth() + 1;
      if (lyInput && !lyInput.value) lyInput.value = getYearChi(now.getFullYear());
    },

    bindCoinControls: function () {
      const btnToss = document.getElementById('btn-toss-single-coin') || document.getElementById('btn-cast-step');
      const btnCastStep = document.getElementById('btn-cast-step');
      const btnAuto = document.getElementById('btn-auto-toss-coins');
      const btnReset = document.getElementById('btn-reset-coins');

      if (btnToss) {
        btnToss.addEventListener('click', () => this.tossSingleCoinStep());
      }
      if (btnCastStep && btnCastStep !== btnToss) {
        btnCastStep.addEventListener('click', () => this.tossSingleCoinStep());
      }
      if (btnAuto) {
        btnAuto.addEventListener('click', () => this.autoTossAllCoins());
      }
      if (btnReset) {
        btnReset.addEventListener('click', () => this.resetCoinToss());
      }
    },

    resetCoinToss: function () {
      coinTossState = [];
      const statusEl = document.getElementById('coin-toss-status');
      if (statusEl) statusEl.innerHTML = 'Chưa gieo lần nào. Nhấn <b>"Gieo Lần 1"</b> hoặc <b>"Tự Động Gieo 6 Lần"</b>.';
      const listEl = document.getElementById('coin-lines-list');
      if (listEl) listEl.innerHTML = '';
      const btnToss = document.getElementById('btn-toss-single-coin') || document.getElementById('btn-cast-step');
      const btnCastStep = document.getElementById('btn-cast-step');
      [btnToss, btnCastStep].forEach(btn => {
        if (btn) {
          btn.innerText = '🪙 Gieo Hào 1 (Sơ Hào)';
          btn.disabled = false;
        }
      });
    },

    tossSingleCoinStep: function () {
      if (coinTossState.length >= 6) return;
      const c1 = Math.random() < 0.5 ? 2 : 3;
      const c2 = Math.random() < 0.5 ? 2 : 3;
      const c3 = Math.random() < 0.5 ? 2 : 3;
      const total = c1 + c2 + c3;
      coinTossState.push(total);

      const lineIndex = coinTossState.length; // 1..6
      const coinDesc = total === 6 ? 'Lão Âm (0 Động)' : (total === 7 ? 'Thiếu Dương (1 Tĩnh)' : (total === 8 ? 'Thiếu Âm (0 Tĩnh)' : 'Lão Dương (1 Động)'));

      const listEl = document.getElementById('coin-lines-list');
      if (listEl) {
        const item = document.createElement('div');
        item.className = 'coin-step-item';
        item.innerHTML = `<b>Hào ${lineIndex}:</b> ${c1}+${c2}+${c3} = <b>${total}</b> điểm (${coinDesc})`;
        listEl.appendChild(item);
      }

      const btnToss = document.getElementById('btn-toss-single-coin') || document.getElementById('btn-cast-step');
      const btnCastStep = document.getElementById('btn-cast-step');
      if (lineIndex < 6) {
        [btnToss, btnCastStep].forEach(btn => {
          if (btn) btn.innerText = `🪙 Gieo Hào ${lineIndex + 1}`;
        });
      } else {
        [btnToss, btnCastStep].forEach(btn => {
          if (btn) {
            btn.innerText = '✅ Đã Đủ 6 Hào';
            btn.disabled = true;
          }
        });
        // Tự động lập quẻ khi đủ 6 hào
        this.castCoinsNow(coinTossState);
      }
    },

    autoTossAllCoins: function () {
      this.resetCoinToss();
      const scores = [];
      for (let i = 0; i < 6; i++) {
        const c1 = Math.random() < 0.5 ? 2 : 3;
        const c2 = Math.random() < 0.5 ? 2 : 3;
        const c3 = Math.random() < 0.5 ? 2 : 3;
        scores.push(c1 + c2 + c3);
      }
      scores.forEach((total, idx) => {
        const cDesc = total === 6 ? 'Lão Âm (0 Động)' : (total === 7 ? 'Thiếu Dương (1 Tĩnh)' : (total === 8 ? 'Thiếu Âm (0 Tĩnh)' : 'Lão Dương (1 Động)'));
        const listEl = document.getElementById('coin-lines-list');
        if (listEl) {
          const item = document.createElement('div');
          item.className = 'coin-step-item';
          item.innerHTML = `<b>Hào ${idx + 1}:</b> <b>${total}</b> điểm (${cDesc})`;
          listEl.appendChild(item);
        }
      });
      coinTossState = scores;
      const btnToss = document.getElementById('btn-toss-single-coin');
      if (btnToss) {
        btnToss.innerText = '✅ Đã Đủ 6 Hào';
        btnToss.disabled = true;
      }
      this.castCoinsNow(scores);
    },

    castCoinsNow: function (scores) {
      try {
        const res = castCoins(scores);
        this.renderResult(res);
      } catch (err) {
        alert(err.message);
      }
    },

    castCurrentMethod: function () {
      try {
        let res = null;
        if (this.currentMethod === 'coins') {
          if (coinTossState.length === 6) {
            res = castCoins(coinTossState);
          } else {
            this.autoTossAllCoins();
            return;
          }
        } else if (this.currentMethod === 'solar') {
          const y = document.getElementById('y') ? document.getElementById('y').value : 2026;
          const m = document.getElementById('m') ? document.getElementById('m').value : 1;
          const d = document.getElementById('d') ? document.getElementById('d').value : 1;
          const h = document.getElementById('h') ? document.getElementById('h').value : 12;
          res = castSolar(y, m, d, h);
        } else if (this.currentMethod === 'lunar') {
          const yChi = document.getElementById('lunar-y') ? document.getElementById('lunar-y').value : 7;
          const lm = document.getElementById('lunar-m') ? document.getElementById('lunar-m').value : 10;
          const ld = document.getElementById('lunar-d') ? document.getElementById('lunar-d').value : 6;
          const hChi = document.getElementById('lunar-h') ? document.getElementById('lunar-h').value : 8;
          res = castLunar(yChi, lm, ld, hChi);
        } else if (this.currentMethod === 'numbers') {
          const n1 = document.getElementById('num-1') ? document.getElementById('num-1').value : 8;
          const n2 = document.getElementById('num-2') ? document.getElementById('num-2').value : 16;
          const n3 = document.getElementById('num-3') ? document.getElementById('num-3').value : 24;
          res = castNumbers(n1, n2, n3);
        } else {
          res = castSolar();
        }

        if (res) this.renderResult(res);
      } catch (e) {
        console.error('Lỗi khi lập quẻ:', e);
      }
    },

    renderResult: function (result) {
      currentResult = result;
      const visualContainer = document.getElementById('hexagram-visualizer-container');
      const readingContainer = document.getElementById('reading-display-container');

      if (visualContainer) {
        visualContainer.innerHTML = renderHexagramCards(result);
      }
      if (readingContainer) {
        readingContainer.innerHTML = renderDeepReading(result);
      }

      // Cuộn mượt đến kết quả nếu có thao tác người dùng
      const outWrap = document.getElementById('xem-que-output');
      if (outWrap && window.scrollY > 300) {
        outWrap.scrollIntoView({ behavior: 'smooth' });
      }
    },

    switchReadingTab: function (tabId) {
      document.querySelectorAll('.reading-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
      });
      document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.toggle('active', pane.id === tabId);
      });
    },

    copyCurrentReading: function () {
      if (isCopying) return;
      if (!currentResult) {
        alert('Chưa có kết quả lập quẻ để sao chép.');
        return;
      }

      isCopying = true;
      setTimeout(() => { isCopying = false; }, 400);

      const text = formatClipboardPayload(currentResult);
      const onCopySuccess = () => {
        this.triggerCopyFeedback();
        this.showToastNotification('Đã sao chép toàn bộ bài luận quẻ vào clipboard!');
      };

      // 1. Thử dùng window.copyTextToClipboard hoặc window.VQV
      if (typeof global.copyTextToClipboard === 'function') {
        global.copyTextToClipboard(text, onCopySuccess, () => this.copyFallback(text, onCopySuccess));
        return;
      }
      if (global.VQV && typeof global.VQV.copyTextToClipboard === 'function') {
        global.VQV.copyTextToClipboard(text, onCopySuccess, () => this.copyFallback(text, onCopySuccess));
        return;
      }
      if (typeof global.vqvCopyTextToClipboard === 'function') {
        global.vqvCopyTextToClipboard(text, 'Đã sao chép toàn bộ bài luận quẻ vào clipboard!');
        this.triggerCopyFeedback();
        return;
      }

      // 2. Trực tiếp dùng navigator.clipboard với fallback
      const nav = typeof navigator !== 'undefined' ? navigator : (typeof window !== 'undefined' ? window.navigator : null);
      if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
        nav.clipboard.writeText(text).then(() => {
          onCopySuccess();
        }).catch(() => {
          this.copyFallback(text, onCopySuccess);
        });
      } else {
        this.copyFallback(text, onCopySuccess);
      }
    },

    triggerCopyFeedback: function () {
      if (typeof document === 'undefined') return;
      const buttons = document.querySelectorAll('.btn-copy-reading, #btn-copy-reading-top, #btn-copy-reading-bottom');
      buttons.forEach(btn => {
        btn.classList.add('copied');
        if (!btn.getAttribute('data-original-html')) {
          btn.setAttribute('data-original-html', btn.innerHTML);
        }
        btn.innerHTML = '<span class="vqv-copy-icon">✓</span> Đã sao chép!';
      });

      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        buttons.forEach(btn => {
          btn.classList.remove('copied');
          const orig = btn.getAttribute('data-original-html');
          if (orig) {
            btn.innerHTML = orig;
          } else if (btn.classList.contains('btn-copy-top') || btn.id === 'btn-copy-reading-top') {
            btn.innerHTML = '<i class="fas fa-copy"></i> Sao Chép Toàn Bộ Bài Luận Quẻ';
          } else {
            btn.innerHTML = '<i class="fas fa-copy"></i> Sao Chép Kết Quả Luận Quẻ';
          }
        });
      }, 2000);
    },

    copyFallback: function (text, onSuccess) {
      if (typeof document === 'undefined') return;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      if (document.body && typeof document.body.appendChild === 'function') {
        document.body.appendChild(ta);
      }
      if (typeof ta.select === 'function') {
        ta.select();
      }
      if (typeof ta.setSelectionRange === 'function') {
        ta.setSelectionRange(0, 99999);
      }
      try {
        if (typeof document.execCommand === 'function') {
          const ok = document.execCommand('copy');
          if (ok) {
            if (typeof onSuccess === 'function') {
              onSuccess();
            } else {
              this.triggerCopyFeedback();
              this.showToastNotification('Đã sao chép toàn bộ bài luận quẻ vào clipboard!');
            }
          } else {
            throw new Error('execCommand copy returned false');
          }
        } else {
          throw new Error('execCommand not available');
        }
      } catch (e) {
        if (typeof window !== 'undefined' && typeof window.prompt === 'function') {
          window.prompt('Sao chép kết quả quẻ thủ công:', text);
        }
      }
      if (document.body && typeof document.body.removeChild === 'function') {
        try { document.body.removeChild(ta); } catch (err) {}
      }
    },

    showToastNotification: function (msg) {
      // 1. Dùng showToast từ global hoặc window.VQV nếu có
      if (typeof global.showToast === 'function') {
        global.showToast(msg);
        return;
      }
      if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
        window.showToast(msg);
        return;
      }
      if (global.VQV && typeof global.VQV.showToast === 'function') {
        global.VQV.showToast(msg);
        return;
      }

      // 2. Fallback toast cục bộ
      if (typeof document === 'undefined') return;
      let toast = document.getElementById('vqv-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'vqv-toast';
        toast.className = 'vqv-toast';
        document.body.appendChild(toast);
      }
      toast.innerHTML = `<span style="font-size:16px;">✓</span> <span>${msg}</span>`;
      toast.classList.remove('show');
      void toast.offsetWidth;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2600);
    }
  };

  // --------------------------------------------------------------------------
  // 14. XUẤT RA TOÀN CỤC (GLOBAL EXPORTS)
  // --------------------------------------------------------------------------
  const IChingEngine = {
    cast: castHexagram,
    castHexagram: castHexagram,
    castCoins: castCoins,
    castSolar: castSolar,
    castLunar: castLunar,
    castNumbers: castNumbers,
    getNuclearHexagram: getNuclearHexagram,
    getTransformedHexagram: getTransformedHexagram,
    getHourChi: getHourChi,
    getYearChi: getYearChi,
    evaluateTheDung: evaluateTheDung,
    renderHexagramCards: renderHexagramCards,
    renderDeepReading: renderDeepReading,
    formatClipboardPayload: formatClipboardPayload,
    TRIGRAMS: TRIGRAMS
  };

  global.IChingEngine = IChingEngine;
  global.IChingUI = IChingUI;

  // Tự động khởi tạo UI khi DOM sẵn sàng
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => IChingUI.init());
    } else {
      IChingUI.init();
    }
  }

  // CommonJS export cho môi trường kiểm thử Node.js
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      IChingEngine,
      IChingUI,
      castHexagram,
      castCoins,
      castSolar,
      castLunar,
      castNumbers,
      getNuclearHexagram,
      getTransformedHexagram,
      getHourChi,
      getYearChi,
      evaluateTheDung,
      TRIGRAMS
    };
  }

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
