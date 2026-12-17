/* ==========================================================================
 * TỬ VI ĐỜI SỐNG - KTLS DIAGNOSTICS ENGINE (ktls_diagnostics.js)
 * Phan tich dac diem thuc chien, ma tran tuong phan 10 tieu chi sac net
 * va quet moc han trong yeu (te xe, mo xe/ruot thua, thi dai hoc, tai loc-hon nhan).
 *
 * - Pure Vanilla JS, 0 dependency ngoai, defer-safe & Node require-safe.
 * - Zero-Hallucination Guard: moi evidenceStars deu xac minh co that trong R.cells.
 * - Tuan thu R5 & Anti-Jargon (khong dung tu cam, khong bia dat so lieu).
 * ========================================================================== */
(function (global) {
  'use strict';

  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];

  const TUHOA_PHO = {
    0: ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
    1: ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
    2: ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
    3: ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
    4: ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
    5: ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    6: ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
    7: ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
    8: ['Thiên Lương', 'Tử Vi', 'Tả Phụ', 'Vũ Khúc'],
    9: ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']
  };
  const TUHOA_LUONG = Object.assign({}, TUHOA_PHO, {
    6: ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm']
  });

  const LT_TABLE = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
  const KV_DEF = [[1, 7], [0, 8], [11, 9], [9, 11], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
  const KV_TVVN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [5, 3], [5, 3]];

  const BRIGHT = {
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

  function mod10(n) { return ((n % 10) + 10) % 10; }
  function mod12(n) { return ((n % 12) + 12) % 12; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(v))); }

  function getCellByKey(R, key) {
    if (!R || !Array.isArray(R.cells)) return null;
    return R.cells.find(c => c.cungKey === key) || R.cells[0];
  }

  function getThanCell(R) {
    if (!R || !Array.isArray(R.cells)) return null;
    return R.cells.find(c => String(c.cung || '').indexOf('(Thân)') !== -1) || getCellByKey(R, 'Mệnh');
  }

  function getCellStars(cell) {
    if (!cell) return [];
    const out = [];
    (cell.chinh || []).forEach(s => out.push(s));
    (cell.phu || []).forEach(s => out.push(s));
    if (cell.tuan) out.push('Tuần');
    if (cell.triet) out.push('Triệt');
    return out;
  }

  function getCellStarSet(cell) {
    return new Set(getCellStars(cell));
  }

  function getScopeStarSet(R, idx) {
    const s = new Set();
    [0, 4, 8, 6].forEach(off => {
      const c = R.cells[mod12(idx + off)];
      if (!c) return;
      getCellStars(c).forEach(st => s.add(st));
    });
    return s;
  }

  function getEffMain(R, cell) {
    if (!cell) return { isVCD: true, stars: [], brightIdx: 0, avgBright: 2, isBright: true };
    const isVCD = !cell.chinh || cell.chinh.length === 0;
    const opp = R.cells[mod12(cell.idx + 6)];
    const stars = isVCD ? (opp && opp.chinh ? opp.chinh.slice() : []) : cell.chinh.slice();
    const brightIdx = isVCD && opp ? opp.idx : cell.idx;
    let avg = 2;
    if (stars.length) {
      let sum = 0;
      stars.forEach(st => { sum += (BRIGHT[st] ? BRIGHT[st][brightIdx] : 2); });
      avg = sum / stars.length;
    }
    return { isVCD, stars, opp, brightIdx, avgBright: avg, isBright: avg >= 2 };
  }

  // Zero-Hallucination Guard: chi tra ve ten sao thuc su co mat trong danh sach cung da chi dinh
  function collectActualEvidence(R, cellList, preferredStars, limit) {
    const maxLen = limit || 5;
    const present = new Set();
    (cellList || []).forEach(c => {
      if (!c) return;
      getCellStars(c).forEach(st => present.add(st));
    });
    const out = [];
    const seen = new Set();
    (preferredStars || []).forEach(st => {
      if (out.length >= maxLen) return;
      if (present.has(st) && !seen.has(st)) {
        seen.add(st);
        out.push(st);
      }
    });
    if (out.length === 0) {
      // Fallback sang chinh tinh thuc su cua cung dau tien trong danh sach
      for (let i = 0; i < (cellList || []).length && out.length < maxLen; i++) {
        const c = cellList[i];
        if (!c) continue;
        getCellStars(c).forEach(st => {
          if (out.length < maxLen && !seen.has(st)) {
            seen.add(st);
            out.push(st);
          }
        });
      }
    }
    return out;
  }

  function findStarCell(R, starName) {
    if (!R || !Array.isArray(R.cells)) return null;
    return R.cells.find(c => (c.chinh || []).includes(starName) || (c.phu || []).includes(starName)) || null;
  }

  function getPhiFlowTargets(srcCell, R) {
    if (!srcCell || !Array.isArray(srcCell.phi) || !R || !Array.isArray(R.cells)) return {};
    const out = {};
    srcCell.phi.forEach(p => {
      const dst = R.cells[p.to];
      if (!dst) return;
      out[p.type] = { toIdx: p.to, toKey: dst.cungKey, star: p.star };
    });
    return out;
  }

  // =========================================================================
  // A. TRICH XUAT 8 TRUC DAC DIEM CHUAN XAC (extractChartDiagnostics)
  // =========================================================================
  function extractChartDiagnostics(R, meta) {
    const info = meta || {};
    const colKey = info.colKey || 'curr';
    const slotLabel = info.slotLabel || (R && R.gioChi ? ('Giờ ' + R.gioChi) : 'Lá số');

    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const phuc = getCellByKey(R, 'Phúc Đức');
    const dien = getCellByKey(R, 'Điền Trạch');
    const quan = getCellByKey(R, 'Quan Lộc');
    const no = getCellByKey(R, 'Nô Bộc');
    const di = getCellByKey(R, 'Thiên Di');
    const tat = getCellByKey(R, 'Tật Ách');
    const tai = getCellByKey(R, 'Tài Bạch');
    const tu = getCellByKey(R, 'Tử Tức');
    const pt = getCellByKey(R, 'Phu Thê');
    const hd = getCellByKey(R, 'Huynh Đệ');

    const mStars = getCellStarSet(menh);
    const mScope = getScopeStarSet(R, menh.idx);
    const tStars = getCellStarSet(than);
    const effM = getEffMain(R, menh);
    const effPM = getEffMain(R, pm);
    const effTat = getEffMain(R, tat);
    const effDi = getEffMain(R, di);
    const effPT = getEffMain(R, pt);
    const effTai = getEffMain(R, tai);

    // -----------------------------------------------------------------------
    // 1. PHYSIQUE (Chieu cao, voc dang, sac da)
    // -----------------------------------------------------------------------
    let scoreHeight = 50;
    let scoreBuild = 50;
    const phyCandidates = [];

    const TALL_SLIM_STARS = ['Thất Sát', 'Phá Quân', 'Thiên Cơ', 'Thiên Lương', 'Liêm Trinh'];
    const FULL_ROUND_STARS = ['Thiên Phủ', 'Thái Âm', 'Thiên Đồng', 'Tử Vi', 'Tham Lang'];

    effM.stars.forEach(st => {
      const b = BRIGHT[st] ? BRIGHT[st][effM.brightIdx] : 2;
      if (st === 'Thất Sát' || st === 'Thiên Lương' || st === 'Liêm Trinh') {
        scoreHeight += 12;
        scoreBuild -= 10;
      }
      if (st === 'Thiên Cơ') {
        scoreHeight += 6;
        scoreBuild -= 14;
      }
      if (st === 'Phá Quân') {
        scoreHeight += b >= 2 ? 4 : -4;
        scoreBuild += b >= 2 ? 6 : -6;
      }
      if (st === 'Thái Dương') {
        if (b >= 2) { scoreHeight += 6; scoreBuild += 4; }
        else { scoreHeight += 2; scoreBuild -= 10; }
      }
      if (st === 'Thiên Phủ') { scoreHeight += 2; scoreBuild += 18; }
      if (st === 'Thiên Đồng') { scoreHeight -= 6; scoreBuild += 18; }
      if (st === 'Thái Âm') {
        if (b >= 2) { scoreHeight += 2; scoreBuild += 10; }
        else { scoreHeight -= 2; scoreBuild -= 8; }
      }
      if (st === 'Tử Vi') { scoreHeight += 6; scoreBuild += 14; }
      if (st === 'Tham Lang') {
        if ([1, 4, 7, 10, 11].includes(menh.idx)) { scoreHeight -= 4; scoreBuild += 12; }
        else { scoreHeight += 4; scoreBuild -= 4; }
      }
      if (st === 'Cự Môn') { scoreHeight -= 4; scoreBuild -= 6; }
      if (st === 'Thiên Tướng') { scoreHeight += 6; scoreBuild += 6; }
      if (st === 'Vũ Khúc') { scoreHeight -= 4; scoreBuild += 8; }
      phyCandidates.push(st);
    });

    // Bang tinh anh huong voc dang tai Menh - Than
    const SLIM_MINORS = ['Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Tiểu Hao', 'Đại Hao', 'Thiên Khốc', 'Thiên Hư', 'Tuần'];
    const FULL_MINORS = ['Tả Phụ', 'Hữu Bật', 'Tam Thai', 'Bát Tọa', 'Hóa Lộc', 'Lộc Tồn', 'Thai Phụ', 'Phong Cáo', 'Thiên Thọ'];
    SLIM_MINORS.forEach(st => {
      if (mStars.has(st) || tStars.has(st)) {
        scoreBuild -= mStars.has(st) ? 7 : 4;
        phyCandidates.push(st);
      }
    });
    FULL_MINORS.forEach(st => {
      if (mStars.has(st) || tStars.has(st)) {
        scoreBuild += mStars.has(st) ? 7 : 4;
        phyCandidates.push(st);
      }
    });
    if (mStars.has('Thiên Khôi') || mStars.has('Thiên Việt') || mStars.has('Thiên Mã')) {
      scoreHeight += 7;
      phyCandidates.push('Thiên Khôi', 'Thiên Việt', 'Thiên Mã');
    }

    scoreHeight = clamp(scoreHeight, 5, 95);
    scoreBuild = clamp(scoreBuild, 5, 95);

    const heightTag = scoreHeight >= 57 ? 'cao_manh' : (scoreHeight <= 44 ? 'dam_day' : 'trung_binh');
    const buildTag = scoreBuild <= 42 ? 'gay_xuong' : (scoreBuild >= 58 ? 'day_tron' : 'can_doi');

    let skinScore = 0;
    const BRIGHT_SKIN = ['Đào Hoa', 'Hồng Loan', 'Văn Xương', 'Văn Khúc', 'Long Trì', 'Phượng Các', 'Thiên Hỷ'];
    const ROUGH_SKIN = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Thiên Hình', 'Bạch Hổ', 'Kiếp Sát'];
    BRIGHT_SKIN.forEach(st => { if (mStars.has(st)) { skinScore += 2; phyCandidates.push(st); } });
    ROUGH_SKIN.forEach(st => { if (mStars.has(st)) { skinScore -= 2; phyCandidates.push(st); } });
    if (effM.stars.includes('Thái Dương') || effM.stars.includes('Thái Âm')) {
      skinScore += effM.isBright ? 2 : -1;
    }
    const skinTag = skinScore >= 2 ? 'sang_thanh_tu' : (skinScore <= -2 ? 'goc_canh_ram' : 'hai_hoa');

    const phyCells = effM.isVCD ? [menh, effM.opp, than] : [menh, than];
    const phyEvidence = collectActualEvidence(R, phyCells, phyCandidates, 5);
    const buildLabel = buildTag === 'gay_xuong'
      ? (heightTag === 'cao_manh' ? 'Dáng cao gầy, xương cốt lộ nét thanh thoát' : 'Dáng mảnh, gầy gọn ít tích mỡ')
      : (buildTag === 'day_tron'
        ? (heightTag === 'dam_day' ? 'Dáng thấp đậm, người đầy đặn phúc hậu' : 'Vóc người đẫy đà, chắc khỏe đầy sức sống')
        : (heightTag === 'cao_manh' ? 'Dáng cao ráo cân đối, tác phong gọn gàng' : 'Vóc dáng vừa vặn, khung xương cân đối'));
    const skinText = skinTag === 'sang_thanh_tu'
      ? 'nét mặt sáng, thanh tú dễ gây thiện cảm'
      : (skinTag === 'goc_canh_ram' ? 'đường nét góc cạnh, sắc thái mạnh mẽ' : 'khí sắc hài hòa, tự nhiên');

    const physique = {
      heightTag,
      buildTag,
      skinTag,
      scoreHeight,
      scoreBuild,
      summary: buildLabel + ', ' + skinText + '.',
      evidenceStars: phyEvidence
    };

    // -----------------------------------------------------------------------
    // 2. SCARS (Seo mat/dau vs Seo tay chan vs It seo - Phu Mau la Tuong Mao cung)
    // -----------------------------------------------------------------------
    const pmStars = getCellStarSet(pm);
    const tatStars = getCellStarSet(tat);
    const hdStars = getCellStarSet(hd);
    const diStars = getCellStarSet(di);
    const CARDINAL_IDX = new Set([0, 3, 6, 9]); // Ty Ngo Mao Dau

    let faceRisk = 12;
    let limbRisk = 12;
    const faceEvCandidates = [];
    const limbEvCandidates = [];
    const rescueEvCandidates = [];

    const FACE_BLADE = [
      ['Kình Dương', 26], ['Thiên Hình', 24], ['Hỏa Tinh', 16], ['Linh Tinh', 15],
      ['Thất Sát', 18], ['Phá Quân', 16], ['Liêm Trinh', 14], ['Kiếp Sát', 15],
      ['Phá Toái', 14], ['Hóa Kỵ', 14], ['Địa Không', 13], ['Địa Kiếp', 13], ['Bạch Hổ', 12]
    ];
    FACE_BLADE.forEach(([st, w]) => {
      if (mStars.has(st)) {
        let add = w;
        if (st === 'Kình Dương' && CARDINAL_IDX.has(menh.idx)) add += 14; // Kinh Duong Ty Ngo Mao Dau hinh thuong
        faceRisk += add;
        faceEvCandidates.push(st);
      }
      if (pmStars.has(st)) {
        let addPm = Math.round(w * 0.9);
        if (st === 'Kình Dương' && CARDINAL_IDX.has(pm.idx)) addPm += 12;
        faceRisk += addPm;
        faceEvCandidates.push(st);
      }
    });
    if (effM.stars.includes('Thiên Tướng') && !effM.isBright) {
      faceRisk += 10;
      faceEvCandidates.push('Thiên Tướng');
    }

    // Sao cuu giai vung mat/dau
    const RESCUE_STARS = ['Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Thiên Giải', 'Địa Giải', 'Giải Thần', 'Hóa Lộc'];
    RESCUE_STARS.forEach(st => {
      if (mStars.has(st) || pmStars.has(st)) {
        faceRisk -= 10;
        rescueEvCandidates.push(st);
      }
    });
    if ((pm.tuan || pm.triet) && !pmStars.has('Kình Dương') && !pmStars.has('Thiên Hình')) {
      faceRisk -= 6;
      rescueEvCandidates.push(pm.tuan ? 'Tuần' : 'Triệt');
    }

    // Seo tay chan / than the (Tat Ach, Huynh De = than the van, Thien Di)
    const LIMB_BLADE = [
      ['Thiên Hình', 24], ['Kình Dương', 22], ['Thất Sát', 18], ['Phá Quân', 16],
      ['Hỏa Tinh', 14], ['Linh Tinh', 14], ['Kiếp Sát', 14], ['Bạch Hổ', 13],
      ['Địa Không', 12], ['Địa Kiếp', 12], ['Thiên Mã', 10], ['Hóa Kỵ', 10]
    ];
    LIMB_BLADE.forEach(([st, w]) => {
      if (tatStars.has(st)) {
        limbRisk += w;
        limbEvCandidates.push(st);
      }
      if (hdStars.has(st)) {
        limbRisk += Math.round(w * 0.85);
        limbEvCandidates.push(st);
      }
      if (diStars.has(st) && ['Thiên Hình', 'Kình Dương', 'Thất Sát', 'Thiên Mã', 'Kiếp Sát'].includes(st)) {
        limbRisk += Math.round(w * 0.6);
        limbEvCandidates.push(st);
      }
    });

    faceRisk = clamp(faceRisk, 4, 96);
    limbRisk = clamp(limbRisk, 4, 96);

    let locationVerdict = 'it_seo';
    if (faceRisk >= 44 && faceRisk >= limbRisk - 4) {
      locationVerdict = 'mat_dau';
    } else if (limbRisk >= 42) {
      locationVerdict = 'tay_chan';
    } else if (faceRisk >= 36 && faceRisk > limbRisk + 10) {
      locationVerdict = 'mat_dau';
    }

    const scarCells = locationVerdict === 'mat_dau'
      ? [menh, pm]
      : (locationVerdict === 'tay_chan' ? [tat, hd, di] : [menh, pm, tat]);
    const scarEvPool = locationVerdict === 'mat_dau'
      ? faceEvCandidates
      : (locationVerdict === 'tay_chan' ? limbEvCandidates : rescueEvCandidates.concat(effM.stars));
    const scarEvidence = collectActualEvidence(R, scarCells, scarEvPool, 5);

    const scarSummary = locationVerdict === 'mat_dau'
      ? 'Dễ có vết sẹo, nốt ruồi đậm hoặc dấu va chạm ở vùng mặt, trán hay đầu (' + (scarEvidence.slice(0, 3).join(', ') || 'hội sát tại Mệnh–Phụ Mẫu') + ').'
      : (locationVerdict === 'tay_chan'
        ? 'Vùng mặt sạch sẽ hơn; vết sẹo hoặc vết khâu nếu có thường nằm ở tay, chân hoặc thân mình (' + (scarEvidence.slice(0, 3).join(', ') || 'Tật Ách–Huynh Đệ') + ').'
        : 'Ít dấu vết sẹo rõ trên mặt lẫn tứ chi, có cát tinh hoặc sao giải che chở (' + (scarEvidence.slice(0, 3).join(', ') || 'cung Tướng mạo êm') + ').');

    const scars = {
      faceRisk,
      limbRisk,
      locationVerdict,
      summary: scarSummary,
      evidenceStars: scarEvidence
    };

    // -----------------------------------------------------------------------
    // 3. PARENTAL CARE (Xa ba me som vs Duoc cham soc an can)
    // -----------------------------------------------------------------------
    let parentScore = 52;
    const parentEvCandidates = [];

    const PARENT_WARM = [
      ['Thiên Phủ', 14], ['Thiên Đồng', 14], ['Thiên Lương', 15], ['Tử Vi', 12],
      ['Hóa Lộc', 14], ['Lộc Tồn', 13], ['Hóa Khoa', 10], ['Tả Phụ', 9], ['Hữu Bật', 9],
      ['Ân Quang', 12], ['Thiên Quý', 12], ['Tam Thai', 8], ['Bát Tọa', 8],
      ['Thiên Phúc', 9], ['Thiên Quan', 8], ['Long Đức', 7], ['Thiên Đức', 7]
    ];
    const PARENT_DIST = [
      ['Tuần', -16], ['Triệt', -18], ['Cô Thần', -15], ['Quả Tú', -15],
      ['Thiên Mã', -14], ['Địa Không', -14], ['Địa Kiếp', -14],
      ['Thất Sát', -14], ['Phá Quân', -15], ['Hóa Kỵ', -14],
      ['Hỏa Tinh', -12], ['Linh Tinh', -12], ['Tang Môn', -11], ['Kình Dương', -10], ['Đà La', -10]
    ];

    PARENT_WARM.forEach(([st, w]) => {
      if (pmStars.has(st)) {
        parentScore += w;
        parentEvCandidates.push(st);
      }
    });
    PARENT_DIST.forEach(([st, w]) => {
      if (pmStars.has(st)) {
        parentScore += w;
        parentEvCandidates.push(st);
      }
    });

    // Nhat Nguyet sang/ham tai Phu Mau hoac Menh (Phan 01 Bai 25)
    if (pmStars.has('Thái Dương')) {
      const bSun = BRIGHT['Thái Dương'][pm.idx];
      parentScore += bSun >= 2 ? 10 : -12;
      parentEvCandidates.push('Thái Dương');
    }
    if (pmStars.has('Thái Âm')) {
      const bMoon = BRIGHT['Thái Âm'][pm.idx];
      parentScore += bMoon >= 2 ? 10 : -12;
      parentEvCandidates.push('Thái Âm');
    }
    // Hoa Linh tai Menh/Than thuong khac than nhan, som tu lap (Phan 01 Bai 27)
    if (mStars.has('Hỏa Tinh') || mStars.has('Linh Tinh')) {
      parentScore -= 9;
      parentEvCandidates.push('Hỏa Tinh', 'Linh Tinh');
    }
    // Phi Tu Hoa tu Phu Mau ve Menh / Dien / Thien Di
    const pmPhi = getPhiFlowTargets(pm, R);
    if (pmPhi['Lộc'] && (pmPhi['Lộc'].toKey === 'Mệnh' || pmPhi['Lộc'].toKey === 'Điền Trạch')) {
      parentScore += 10;
      parentEvCandidates.push(pmPhi['Lộc'].star);
    }
    if (pmPhi['Kỵ'] && (pmPhi['Kỵ'].toKey === 'Mệnh' || pmPhi['Kỵ'].toKey === 'Thiên Di')) {
      parentScore -= 10;
      parentEvCandidates.push(pmPhi['Kỵ'].star);
    }
    if (pm.tuHoa && pm.tuHoa.some(t => t.type === 'Kỵ')) {
      parentScore -= 8;
    }

    parentScore = clamp(parentScore, 5, 95);
    const parentTag = parentScore <= 42 ? 'xa_som_tu_lap' : (parentScore >= 58 ? 'duoc_cham_soc' : 'dan_xen');
    const parentEvidence = collectActualEvidence(R, [pm, menh], parentEvCandidates.concat(effPM.stars), 5);
    const parentSummary = parentTag === 'xa_som_tu_lap'
      ? 'Tuổi nhỏ dễ xa cha mẹ sớm, ở riêng, tự lập hoặc hai thế hệ ít ở gần nhau thường xuyên.'
      : (parentTag === 'duoc_cham_soc'
        ? 'Được cha mẹ chăm sóc ân cần từ nhỏ, gia đình che chở và nâng đỡ nề nếp rõ rệt.'
        : 'Có sự quan tâm từ gia đình nhưng tính tự lập hình thành khá sớm.');

    const parentalCare = {
      tag: parentTag,
      score: parentScore,
      summary: parentSummary,
      evidenceStars: parentEvidence
    };

    // -----------------------------------------------------------------------
    // 4. STUDY HABIT (Ham hoc/hoc gioi vs Lam bieng hoc/hoc lech - Bai 16)
    // -----------------------------------------------------------------------
    let studyScore = 50;
    const studyEvCandidates = [];
    const phucStars = getCellStarSet(phuc);
    const quanStars = getCellStarSet(quan);
    const noStars = getCellStarSet(no);

    const STUDY_GOOD = [
      ['Văn Xương', 14], ['Văn Khúc', 14], ['Hóa Khoa', 16], ['Thiên Khôi', 13], ['Thiên Việt', 13],
      ['Lưu Niên Văn Tinh', 11], ['Quốc Ấn', 10], ['Phong Cáo', 10], ['Thai Phụ', 9],
      ['Tam Thai', 8], ['Bát Tọa', 8], ['Thiên Cơ', 10], ['Thiên Lương', 10], ['Hóa Lộc', 10], ['Hóa Quyền', 9]
    ];
    const STUDY_LAZY = [
      ['Hóa Kỵ', -14], ['Đà La', -12], ['Địa Không', -14], ['Địa Kiếp', -14],
      ['Thiên Diêu', -11], ['Phá Quân', -10], ['Hỏa Tinh', -9], ['Linh Tinh', -9],
      ['Đào Hoa', -7], ['Đại Hao', -8], ['Tiểu Hao', -7]
    ];

    STUDY_GOOD.forEach(([st, w]) => {
      if (pmStars.has(st)) { studyScore += w; studyEvCandidates.push(st); }
      if (mStars.has(st)) { studyScore += Math.round(w * 0.9); studyEvCandidates.push(st); }
      if (quanStars.has(st)) { studyScore += Math.round(w * 0.65); studyEvCandidates.push(st); }
    });
    STUDY_LAZY.forEach(([st, w]) => {
      if (pmStars.has(st)) { studyScore += w; studyEvCandidates.push(st); }
      if (mStars.has(st)) { studyScore += Math.round(w * 0.85); studyEvCandidates.push(st); }
      if (phucStars.has(st) && ['Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Thiên Diêu'].includes(st)) {
        studyScore += Math.round(w * 0.6);
        studyEvCandidates.push(st);
      }
    });

    if (effM.stars.includes('Thái Dương') && effM.isBright) {
      studyScore += 8;
      studyEvCandidates.push('Thái Dương');
    }
    if (effPM.stars.includes('Tham Lang') && !effPM.isBright && !pmStars.has('Hóa Khoa')) {
      studyScore -= 10;
      studyEvCandidates.push('Tham Lang');
    }
    if (effM.stars.includes('Thiên Đồng') && !effM.isBright && (mStars.has('Thiên Diêu') || mStars.has('Đà La'))) {
      studyScore -= 10;
      studyEvCandidates.push('Thiên Đồng');
    }
    if (pm.tuHoa && pm.tuHoa.some(t => t.type === 'Kỵ')) {
      studyScore -= 12; // Phu Mau Tu Hoa Ky: hoc hanh do dang / hoc lech
    }
    if (pmPhi['Lộc'] && (pmPhi['Lộc'].toKey === 'Nô Bộc' || pmPhi['Lộc'].toKey === 'Mệnh' || pmPhi['Lộc'].toKey === 'Thiên Di')) {
      studyScore += 9;
    }
    const mPhi = getPhiFlowTargets(menh, R);
    if (mPhi['Lộc'] && mPhi['Lộc'].toKey === 'Phụ Mẫu') studyScore += 10;
    if (mPhi['Khoa'] && (mPhi['Khoa'].toKey === 'Phụ Mẫu' || mPhi['Khoa'].toKey === 'Quan Lộc')) studyScore += 9;
    if (mPhi['Kỵ'] && mPhi['Kỵ'].toKey === 'Phụ Mẫu') studyScore -= 6;
    if (noStars.has('Văn Xương') || noStars.has('Văn Khúc')) { studyScore += 4; }

    studyScore = clamp(studyScore, 5, 95);
    const studyTag = studyScore >= 58 ? 'ham_hoc_do_dat' : (studyScore <= 42 ? 'luoi_hoc_lech' : 'binh_thuong');
    const studyEvidence = collectActualEvidence(R, [pm, menh, quan], studyEvCandidates.concat(effPM.stars, effM.stars), 5);
    const studySummary = studyTag === 'ham_hoc_do_dat'
      ? 'Ham học, tiếp thu nhanh, có nếp học tập nghiêm túc và dễ đạt thành tích thi cử tốt.'
      : (studyTag === 'luoi_hoc_lech'
        ? 'Dễ làm biếng học phần khô khan hoặc học lệch theo hứng thú, chóng chán khi bị ép khuôn.'
        : 'Sức học ở mức ổn định, cần môi trường kèm cặp đều đặn để giữ phong độ.');

    const studyHabit = {
      tag: studyTag,
      score: studyScore,
      summary: studySummary,
      evidenceStars: studyEvidence
    };

    // -----------------------------------------------------------------------
    // 5. LIFESTYLE (Thich di choi/xe dich vs Thich o nha/kin dao)
    // -----------------------------------------------------------------------
    let travelScore = 50;
    const lifeEvCandidates = [];
    const dienStars = getCellStarSet(dien);

    const OUTGOING_STARS = [
      ['Thiên Mã', 18], ['Phá Quân', 13], ['Tham Lang', 13], ['Thiên Đồng', 10],
      ['Đào Hoa', 11], ['Hồng Loan', 9], ['Thiên Diêu', 9], ['Thiên Hỷ', 8], ['Hóa Lộc', 8]
    ];
    const HOMEBODY_STARS = [
      ['Cô Thần', -16], ['Quả Tú', -16], ['Vũ Khúc', -12], ['Cự Môn', -10],
      ['Thiên Phủ', -12], ['Tử Vi', -8], ['Đà La', -9], ['Thái Âm', -7]
    ];

    OUTGOING_STARS.forEach(([st, w]) => {
      if (mStars.has(st)) { travelScore += w; lifeEvCandidates.push(st); }
      if (diStars.has(st)) { travelScore += Math.round(w * 0.9); lifeEvCandidates.push(st); }
      if (tStars.has(st) && st === 'Thiên Mã') { travelScore += 12; lifeEvCandidates.push(st); }
    });
    HOMEBODY_STARS.forEach(([st, w]) => {
      if (mStars.has(st)) { travelScore += w; lifeEvCandidates.push(st); }
      if (dienStars.has(st) && ['Thiên Phủ', 'Tử Vi', 'Thái Âm', 'Cô Thần'].includes(st)) {
        travelScore += Math.round(w * 0.65);
        lifeEvCandidates.push(st);
      }
    });

    if (R.thanCung === 'Thiên Di') { travelScore += 14; }
    if (R.thanCung === 'Phúc Đức' || R.thanCung === 'Điền Trạch') { travelScore -= 10; }
    if (effDi.isBright && effDi.stars.some(s => ['Thiên Đồng', 'Thái Dương', 'Tham Lang', 'Phá Quân'].includes(s))) {
      travelScore += 9;
    }
    if (di.tuan || di.triet) {
      travelScore -= 8; // Tuần/Triệt tại Thiên Di hạn chế nhịp đi xa tùy tiện
      lifeEvCandidates.push(di.tuan ? 'Tuần' : 'Triệt');
    }
    if (dienStars.has('Hóa Lộc') || dienStars.has('Lộc Tồn')) {
      travelScore -= 9;
      lifeEvCandidates.push('Hóa Lộc', 'Lộc Tồn');
    }

    travelScore = clamp(travelScore, 5, 95);
    const lifeTag = travelScore >= 58 ? 'thich_di_choi_xe_dich' : (travelScore <= 42 ? 'thich_o_nha_kin_dao' : 'linh_hoat');
    const lifeEvidence = collectActualEvidence(R, [menh, di, dien], lifeEvCandidates.concat(effDi.stars), 5);
    const lifeSummary = lifeTag === 'thich_di_choi_xe_dich'
      ? 'Thích đi chơi, giao du bạn bè, ưa dịch chuyển và thấy hào hứng ở môi trường bên ngoài.'
      : (lifeTag === 'thich_o_nha_kin_dao'
        ? 'Thích ở nhà nhiều hơn, chuộng không gian riêng tư yên tĩnh, ít thích tụ tập ồn ào.'
        : 'Linh hoạt giữa giao tiếp bên ngoài và nghỉ ngơi tại nhà tùy giai đoạn.');

    const lifestyle = {
      tag: lifeTag,
      score: travelScore,
      summary: lifeSummary,
      evidenceStars: lifeEvidence
    };

    // -----------------------------------------------------------------------
    // 6. PERSONALITY (Quyet liet / nong voi vs Diem tinh / mem deo)
    // -----------------------------------------------------------------------
    let intensityScore = 50;
    const persEvCandidates = [];
    const FIERY = [['Thất Sát', 16], ['Phá Quân', 15], ['Tham Lang', 10], ['Liêm Trinh', 14], ['Hỏa Tinh', 14], ['Linh Tinh', 12], ['Kình Dương', 14], ['Hóa Quyền', 12], ['Địa Không', 10], ['Địa Kiếp', 10]];
    const CALM = [['Thiên Phủ', -14], ['Thái Âm', -14], ['Thiên Đồng', -14], ['Thiên Lương', -13], ['Thiên Cơ', -9], ['Hóa Khoa', -10], ['Đà La', -9], ['Ân Quang', -7]];

    FIERY.forEach(([st, w]) => {
      if (mStars.has(st)) { intensityScore += w; persEvCandidates.push(st); }
      else if (mScope.has(st)) { intensityScore += Math.round(w * 0.4); persEvCandidates.push(st); }
    });
    CALM.forEach(([st, w]) => {
      if (mStars.has(st)) { intensityScore += w; persEvCandidates.push(st); }
      else if (mScope.has(st)) { intensityScore += Math.round(w * 0.4); persEvCandidates.push(st); }
    });

    intensityScore = clamp(intensityScore, 5, 95);
    const decisionStyle = intensityScore >= 58 ? 'quyet_liet_nong_voi' : (intensityScore <= 42 ? 'diem_tinh_mem_deo' : 'can_bang_linh_hoat');
    const persEvidence = collectActualEvidence(R, effM.isVCD ? [menh, effM.opp] : [menh], persEvCandidates.concat(effM.stars), 5);
    const archetype = (effM.stars.join(' – ') || 'Vô Chính Diệu') + ' tại ' + menh.chi;
    const temperamentVerdict = decisionStyle === 'quyet_liet_nong_voi'
      ? 'Quyết liệt, phản ứng nhanh và thẳng thắn, dễ nóng vội khi gặp cản trở.'
      : (decisionStyle === 'diem_tinh_mem_deo'
        ? 'Điềm tĩnh, mềm dẻo, suy tính kỹ lưỡng và giữ hòa khí trước khi hành động.'
        : 'Cương nhu đan xen, biết cứng rắn đúng lúc và linh hoạt khi cần thỏa hiệp.');

    const personality = {
      archetype,
      decisionStyle,
      scoreIntensity: intensityScore,
      temperamentVerdict,
      evidenceStars: persEvidence
    };

    // -----------------------------------------------------------------------
    // 7. HEALTH FOCUS (Co quan yeu theo Tat Ach & Hanh Cuc)
    // -----------------------------------------------------------------------
    const healthEvCandidates = [];
    let organKey = 'can_bang';
    let organLabel = 'Chú ý điều độ theo ngũ hành ' + (R.cucTen || '');
    let healthRisk = 35;

    const hasTat = st => tatStars.has(st);
    const hasTatOrMain = st => tatStars.has(st) || effTat.stars.includes(st);

    if (hasTatOrMain('Thiên Đồng') || hasTatOrMain('Thiên Phủ') || hasTatOrMain('Cự Môn')) {
      organKey = 'tieu_hoa_da_day';
      organLabel = 'Tiêu hóa, dạ dày, đường ruột và vòm họng';
      healthRisk += 22;
      healthEvCandidates.push('Thiên Đồng', 'Thiên Phủ', 'Cự Môn');
    } else if (hasTatOrMain('Thái Dương') || hasTatOrMain('Liêm Trinh') || hasTat('Hỏa Tinh')) {
      organKey = 'tim_mach_mat_huyet_ap';
      organLabel = 'Tim mạch, huyết áp, mắt và chứng nóng trong';
      healthRisk += 22;
      healthEvCandidates.push('Thái Dương', 'Liêm Trinh', 'Hỏa Tinh');
    } else if (hasTatOrMain('Vũ Khúc') || hasTatOrMain('Thất Sát') || hasTat('Bạch Hổ') || hasTat('Thiên Khốc')) {
      organKey = 'ho_hap_xuong_khop';
      organLabel = 'Hô hấp, phổi, răng xương khớp và va chạm';
      healthRisk += 22;
      healthEvCandidates.push('Vũ Khúc', 'Thất Sát', 'Bạch Hổ', 'Thiên Khốc');
    } else if (hasTatOrMain('Thiên Cơ') || hasTatOrMain('Thiên Lương') || hasTat('Thiên Diêu')) {
      organKey = 'than_kinh_gan_giac_ngu';
      organLabel = 'Thần kinh, giấc ngủ, gan mật và gân cốt';
      healthRisk += 18;
      healthEvCandidates.push('Thiên Cơ', 'Thiên Lương', 'Thiên Diêu');
    } else if (hasTatOrMain('Thái Âm') || hasTatOrMain('Tham Lang') || hasTatOrMain('Phá Quân')) {
      organKey = 'than_tiet_nieu_noi_tiet';
      organLabel = 'Thận, tiết niệu, nội tiết và chuyển hóa';
      healthRisk += 20;
      healthEvCandidates.push('Thái Âm', 'Tham Lang', 'Phá Quân');
    }

    ['Hóa Kỵ', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Bệnh Phù'].forEach(st => {
      if (tatStars.has(st)) { healthRisk += 7; healthEvCandidates.push(st); }
    });
    ['Thiên Giải', 'Địa Giải', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý'].forEach(st => {
      if (tatStars.has(st)) { healthRisk -= 6; healthEvCandidates.push(st); }
    });
    healthRisk = clamp(healthRisk, 10, 95);

    const healthEvidence = collectActualEvidence(R, effTat.isVCD ? [tat, effTat.opp] : [tat], healthEvCandidates.concat(effTat.stars), 5);
    const healthFocus = {
      organKey,
      organLabel,
      riskScore: healthRisk,
      summary: organLabel + ' (' + (healthEvidence.slice(0, 3).join(', ') || 'Tật Ách tại ' + tat.chi) + ').',
      evidenceStars: healthEvidence
    };

    // -----------------------------------------------------------------------
    // 8. WEALTH & CAREER (Tu tai vs Luan chuyen vs Hao tan kiem soat + 3 tang Khong Kiep + Phan Vi Ky)
    // -----------------------------------------------------------------------
    const NHI_HOP_IDX = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
    const PVK_PALACES = new Set(['Điền Trạch', 'Tài Bạch', 'Mệnh', 'Quan Lộc']);
    const detectSongLocNH = (cellIdx) => {
      if (!R.cells || R.cells.length < 12) return { hasSongLoc: false, mode: 'none', nhCung: '' };
      const i = mod12(cellIdx);
      const cell = R.cells[i];
      const tptc = [R.cells[i], R.cells[mod12(i + 4)], R.cells[mod12(i + 8)], R.cells[mod12(i + 6)]];
      const nh = R.cells[NHI_HOP_IDX[i]];
      const hasS = (cl, st) => !!(cl && getCellStarSet(cl).has(st));
      const ltT = tptc.find(c => hasS(c, 'Lộc Tồn')) || null;
      const hlT = tptc.find(c => hasS(c, 'Hóa Lộc')) || null;
      const ltN = hasS(nh, 'Lộc Tồn') ? nh : null;
      const hlN = hasS(nh, 'Hóa Lộc') ? nh : null;
      const bothTptc = !!(ltT && hlT);
      const viaNhiHop = !bothTptc && !!((ltT && hlN) || (hlT && ltN));
      const ltCell = bothTptc ? ltT : (ltT || ltN || null);
      const hlCell = bothTptc ? hlT : (hlT || hlN || null);
      const hasRaw = bothTptc || viaNhiHop;
      const clean = !!(
        hasRaw && cell && !(cell.tuan && cell.triet) &&
        (!viaNhiHop || (nh && !(nh.tuan && nh.triet))) &&
        ltCell && !hasS(ltCell, 'Hóa Kỵ') && !(ltCell.tuan && ltCell.triet) &&
        hlCell && !hasS(hlCell, 'Hóa Kỵ') && !(hlCell.tuan && hlCell.triet)
      );
      return {
        hasSongLoc: !!(hasRaw && clean),
        mode: bothTptc ? 'tptc' : (viaNhiHop ? 'nhi_hop' : 'none'),
        nhCung: nh ? nh.cungKey : ''
      };
    };
    const detectDiagPVK = (cell) => {
      if (!cell || !R.cells || R.cells.length < 12 || !PVK_PALACES.has(cell.cungKey)) {
        return { isPhanViKy: false, songLocInfo: { hasSongLoc: false, mode: 'none', nhCung: '' }, hasKhoaSelf: false };
      }
      const idx = mod12(cell.idx);
      const tptc = [R.cells[idx], R.cells[mod12(idx + 4)], R.cells[mod12(idx + 8)], R.cells[mod12(idx + 6)]];
      const nh = R.cells[NHI_HOP_IDX[idx]];
      const hasS = (cl, st) => !!(cl && getCellStarSet(cl).has(st));
      const hasAnyS = (cl, arr) => !!(cl && arr.some(s => getCellStarSet(cl).has(s)));
      const hasTamKhong = tptc.some(c => !!(c && c.tuan)) &&
        tptc.some(c => !!(c && c.triet)) &&
        tptc.some(c => hasAnyS(c, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'])) &&
        !!(cell.tuan || cell.triet || hasAnyS(cell, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']));
      const songLocInfo = detectSongLocNH(idx);
      const hasKhoaSelf = hasS(cell, 'Hóa Khoa');
      const hasKhoaTptc = tptc.some(c => hasS(c, 'Hóa Khoa')) || hasS(nh, 'Hóa Khoa');
      const chinh = Array.isArray(cell.chinh) ? cell.chinh : [];
      const brightAvg = chinh.length
        ? chinh.reduce((acc, st) => acc + (BRIGHT[st] ? BRIGHT[st][idx] : 1), 0) / (4 * chinh.length)
        : 0.30;
      const hasMainBright = !!(chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
      const hasSupport = tptc.some(c => hasAnyS(c, ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc']));
      const notBroken = !(cell.tuan && cell.triet) && !(cell.tuHoa || []).some(t => t.type === 'Kỵ' || t.code === 'D');
      return {
        isPhanViKy: !!(hasTamKhong && songLocInfo.hasSongLoc && hasKhoaTptc && hasMainBright && hasSupport && notBroken),
        songLocInfo,
        hasKhoaSelf
      };
    };

    const getKtlsKKTier = (cell) => {
      if (!cell || !R.cells) return 0;
      const ownS = getCellStarSet(cell);
      const pool = new Set(ownS);
      [4, 8, 6].forEach(off => {
        const xc = R.cells[(cell.idx + off) % 12];
        if (xc) getCellStarSet(xc).forEach(s => pool.add(s));
      });
      if (!pool.has('Địa Không') && !pool.has('Địa Kiếp')) return 0;
      const otherSats = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
      const otherCnt = otherSats.filter(s => pool.has(s)).length;
      const ownOther = otherSats.some(s => ownS.has(s));
      const hasSongHao = pool.has('Đại Hao') || pool.has('Tiểu Hao');
      const haoBaiCnt = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'].filter(s => pool.has(s)).length;
      const ky = pool.has('Hóa Kỵ'), hinh = pool.has('Thiên Hình');
      const satHao = (otherCnt > 0 && hasSongHao) || (otherCnt >= 2 && haoBaiCnt >= 2) || (ownOther && haoBaiCnt > 0);
      if ((satHao && (ky || hinh)) || (otherCnt > 0 && ky && hinh)) return 3;
      if (satHao || (ky && hinh)) return 2;
      return 1;
    };

    const taiStars = getCellStarSet(tai);
    const taiPVK = detectDiagPVK(tai);
    const dienPVK = detectDiagPVK(dien);
    const quanPVK = detectDiagPVK(quan);
    const taiSongLoc = detectSongLocNH(tai.idx);
    const dienSongLoc = detectSongLocNH(dien.idx);
    const taiKKTier = taiPVK.isPhanViKy ? 1 : getKtlsKKTier(tai);
    const dienKKTier = dienPVK.isPhanViKy ? 1 : getKtlsKKTier(dien);
    const quanKKTier = quanPVK.isPhanViKy ? 1 : getKtlsKKTier(quan);
    const wealthEvCandidates = [];
    let ownerScore = 50;
    let accumulateScore = 50;

    ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Hóa Quyền', 'Hóa Lộc', 'Lộc Tồn', 'Thất Sát', 'Phá Quân', 'Tả Phụ', 'Hữu Bật', 'Quốc Ấn', 'Thiên Mã'].forEach(st => {
      if (mStars.has(st) || quanStars.has(st)) { ownerScore += 8; wealthEvCandidates.push(st); }
    });
    if (than && (than.cungKey === 'Tài Bạch' || than.cungKey === 'Quan Lộc')) ownerScore += 8;
    if ((quan && quan.isLaiNhan) || (tai && tai.isLaiNhan)) ownerScore += 8;
    if (taiKKTier === 1 || quanKKTier === 1) ownerScore += 6;
    ['Thiên Cơ', 'Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Thiên Lương', 'Cự Môn'].forEach(st => {
      if (mStars.has(st) || quanStars.has(st)) { ownerScore -= 6; wealthEvCandidates.push(st); }
    });

    ['Thiên Phủ', 'Vũ Khúc', 'Thái Âm', 'Lộc Tồn', 'Hóa Lộc'].forEach(st => {
      if (taiStars.has(st) || dienStars.has(st)) { accumulateScore += 12; wealthEvCandidates.push(st); }
    });
    if (dienPVK.isPhanViKy) {
      accumulateScore += 18;
      if (dienPVK.hasKhoaSelf) accumulateScore += 6;
      wealthEvCandidates.push('Hóa Khoa', 'Lộc Tồn', 'Hóa Lộc');
    } else if (dienSongLoc.hasSongLoc && dienSongLoc.mode === 'nhi_hop') {
      accumulateScore += 10;
      wealthEvCandidates.push('Lộc Tồn', 'Hóa Lộc');
    }
    if (taiSongLoc.hasSongLoc && taiSongLoc.mode === 'nhi_hop') {
      accumulateScore += 8;
      wealthEvCandidates.push('Lộc Tồn', 'Hóa Lộc');
    }
    ['Đại Hao', 'Tiểu Hao', 'Địa Không', 'Địa Kiếp', 'Phá Quân', 'Thiên Mã', 'Hóa Kỵ'].forEach(st => {
      if (taiStars.has(st)) {
        if (st === 'Địa Không' || st === 'Địa Kiếp') {
          accumulateScore -= (taiKKTier === 1 ? 3 : (taiKKTier === 3 ? 18 : 12));
        } else if (!taiPVK.isPhanViKy) {
          accumulateScore -= 12;
        }
        wealthEvCandidates.push(st);
      }
    });
    if ((tai.triet || tai.tuan) && !taiPVK.isPhanViKy) { accumulateScore -= 8; wealthEvCandidates.push(tai.triet ? 'Triệt' : 'Tuần'); }

    ownerScore = clamp(ownerScore, 15, 88);
    accumulateScore = clamp(accumulateScore, 10, 92);
    const moneyStyle = accumulateScore >= 58 ? 'tu_tai' : (accumulateScore <= 42 ? 'hao_tan_kiem_soat' : 'luan_chuyen_nhanh');
    const wealthEvidence = collectActualEvidence(R, [tai, quan, dien], wealthEvCandidates.concat(effTai.stars), 5);
    let kkWealthNote = '';
    if (taiStars.has('Địa Không') || taiStars.has('Địa Kiếp')) {
      if (taiPVK.isPhanViKy) kkWealthNote = ' Tài Bạch đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): đòn bẩy vốn vay được tiết chế chặt, kết quả có lợi.';
      else if (taiKKTier === 1) kkWealthNote = ' Tài có Không Kiếp Tầng 1 (chưa hẳn xấu): ban đầu vất vả đổ mồ hôi mới bền, biết "Dụng" dễ vay ngân hàng / vay đầu tư.';
      else if (taiKKTier === 2) kkWealthNote = ' Tài có Không Kiếp + Lục sát + Hao Bại (Tầng 2): mới xấu, dễ hao tán nếu thiếu kiểm soát.';
      else kkWealthNote = ' Tài có Không Kiếp + Sát Hao + Kỵ/Hình (Tầng 3): xấu nhất, tuyệt đối tránh làm liều hay vi phạm pháp luật.';
    }
    if (dienPVK.isPhanViKy) {
      const dienPvkTptc = getScopeStarSet(R, dien.idx);
      const dienPvkHasDebt = (dienPvkTptc.has('Địa Không') || dienPvkTptc.has('Địa Kiếp')) &&
        ['Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Đà La', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình', 'Đại Hao', 'Tiểu Hao'].some(s => dienPvkTptc.has(s));
      const dienPvkHasLiving = Boolean(
        dienStars.has('Phá Quân') &&
        (dienPvkTptc.has('Địa Không') || dienPvkTptc.has('Địa Kiếp')) &&
        [0, 4, 6, 8].some(off => Boolean(R.cells[mod12(dien.idx + off)] && R.cells[mod12(dien.idx + off)].triet)) &&
        ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => dienPvkTptc.has(s))
      );
      kkWealthNote += ' Điền Trạch đạt Phản Vi Kỳ Cách (Tam Không đắc Song Lộc' +
        (dienSongLoc.mode === 'nhi_hop' ? ' Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLoc.nhCung : '') +
        ' + Hóa Khoa chế sát): giàu nhờ nhà đất nhưng không nhàn hạ — ' +
        (dienPvkHasDebt ? 'vẫn vất vả xoay vốn vay ngân hàng và chịu áp lực trả nợ' : 'khéo xoay vốn vay ngân hàng và mua bán sửa chữa nhiều lần') +
        (dien.triet ? '; Triệt làm "van giảm nhiệt" kìm hung sát nhưng dễ khiến giai đoạn đầu chuyển trọ, đổi chỗ ở nhiều lần mới ổn định' : '') +
        (dienPvkHasLiving ? '; nơi ở dù khang trang vẫn dễ vướng tỳ vết sinh hoạt nhỏ như hàng xóm khó ưa/ồn ào hoặc nhà cửa hay bừa bộn dù chăm dọn' : '') +
        '; nhờ Hóa Khoa kiểm soát rủi ro nên kết quả tích lũy có lợi.';
    } else if (dienStars.has('Địa Không') || dienStars.has('Địa Kiếp')) {
      if (dienKKTier === 1) kkWealthNote += ' Điền có Không Kiếp Tầng 1: biết "Dụng" dễ vay tiền mua nhà, mua đất.';
    }
    const wealthSummary = (moneyStyle === 'tu_tai'
      ? 'Giữ tiền chắc, hợp tích lũy tài sản bền và điền sản dài hạn.'
      : (moneyStyle === 'hao_tan_kiem_soat'
        ? 'Dòng tiền biến động mạnh, cần kiểm soát chi tiêu và tránh đầu tư dàn trải.'
        : 'Tiền bạc xoay vòng nhanh theo cơ hội nghề nghiệp và luân chuyển dòng vốn.')) + kkWealthNote;

    const wealthCareer = {
      ownerBiasPct: ownerScore,
      moneyStyle,
      accumulateScore,
      summary: wealthSummary,
      evidenceStars: wealthEvidence
    };

    // -----------------------------------------------------------------------
    // 9. LOVE & FAMILY (Som thuan vs Can ren giu vs Muon vung)
    // -----------------------------------------------------------------------
    const ptStars = getCellStarSet(pt);
    const loveEvCandidates = [];
    let stabilityScore = 55;

    ['Thiên Phủ', 'Thiên Đồng', 'Thiên Lương', 'Thái Âm', 'Hóa Lộc', 'Hóa Khoa', 'Tả Phụ', 'Hữu Bật', 'Ân Quang', 'Thiên Quý'].forEach(st => {
      if (ptStars.has(st)) { stabilityScore += 10; loveEvCandidates.push(st); }
    });
    ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'].forEach(st => {
      if (ptStars.has(st)) { stabilityScore += 5; loveEvCandidates.push(st); }
    });
    ['Cô Thần', 'Quả Tú', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thất Sát', 'Phá Quân', 'Triệt', 'Tuần'].forEach(st => {
      if (ptStars.has(st)) { stabilityScore -= 11; loveEvCandidates.push(st); }
    });

    stabilityScore = clamp(stabilityScore, 8, 95);
    const marriagePace = stabilityScore >= 60 ? 'som_thuan' : (stabilityScore <= 40 ? 'muon_vung' : 'can_ren_giu');
    const loveEvidence = collectActualEvidence(R, effPT.isVCD ? [pt, effPT.opp] : [pt], loveEvCandidates.concat(effPT.stars), 5);
    const stabilityHint = marriagePace === 'som_thuan'
      ? 'Duyên tình ấm áp, thuận lợi gắn kết và hỗ trợ nhau trong gia đạo.'
      : (marriagePace === 'muon_vung'
        ? 'Tình cảm dễ trải thử thách hoặc lập gia đình muộn mới bền vững lâu dài.'
        : 'Cần giữ lắng nghe và tránh áp đặt cái tôi để hôn nhân êm ổn.');

    const loveFamily = {
      stabilityHint,
      marriagePace,
      scoreStability: stabilityScore,
      summary: stabilityHint,
      evidenceStars: loveEvidence
    };

    return {
      colKey,
      slotLabel,
      menhChi: R.menhChi || menh.chi,
      thanCung: R.thanCung || than.cungKey,
      gioChi: R.gioChi || CHI[0],
      cucTen: R.cucTen || '',
      axes: {
        physique,
        scars,
        parentalCare,
        studyHabit,
        lifestyle,
        personality,
        healthFocus,
        wealthCareer,
        loveFamily
      }
    };
  }

  // =========================================================================
  // C. QUET MOC THOI GIAN TRONG YEU & TAI BIEN (scanLifeEventMilestones)
  //    Quet tu birthLunarYear + 6 .. birthLunarYear + 75, KHONG ghi de R.cells.luu
  // =========================================================================
  function getDaiVanAtAge(R, ageAl) {
    const sorted = (R.cells || []).slice().sort((a, b) => a.aStart - b.aStart);
    for (let i = 0; i < sorted.length; i++) {
      if (ageAl >= sorted[i].aStart && ageAl <= sorted[i].aStart + 9) return sorted[i];
    }
    return sorted[0] || R.cells[0];
  }

  function scanLifeEventMilestones(R) {
    const birthLunarY = (R && R.lunar && R.lunar.y) ? R.lunar.y : 1990;
    const curYear = (R && R.nx) ? R.nx : 2026;
    const curAge = (R && typeof R.tuoi === 'number') ? R.tuoi : (curYear - birthLunarY + 1);
    const nam = (R && R.opts && R.opts.gender === 0) ? 0 : 1;
    const yz = mod12(birthLunarY - 4);
    const startTH = [10, 7, 4, 1][yz % 4];
    const TB = (R && R.opts && R.opts.bang === 'luong') ? TUHOA_LUONG : TUHOA_PHO;
    const kvTable = (R && R.opts && R.opts.kvlMode) ? KV_TVVN : KV_DEF;

    const menhCell = getCellByKey(R, 'Mệnh');
    const diCell = getCellByKey(R, 'Thiên Di');
    const tatCell = getCellByKey(R, 'Tật Ách');
    const tatSet = getCellStarSet(tatCell);
    const pmCell = getCellByKey(R, 'Phụ Mẫu');
    const hdCell = getCellByKey(R, 'Huynh Đệ');
    const quanCell = getCellByKey(R, 'Quan Lộc');
    const noCell = getCellByKey(R, 'Nô Bộc');
    const taiCell = getCellByKey(R, 'Tài Bạch');
    const dienCell = getCellByKey(R, 'Điền Trạch');
    const ptCell = getCellByKey(R, 'Phu Thê');

    // Ban do vi tri cac sao co dinh de xac dinh Luu Tu Hoa nhanh & doc lap
    const starCellMap = {};
    (R.cells || []).forEach(c => {
      (c.chinh || []).forEach(st => { starCellMap[st] = c.idx; });
      (c.phu || []).forEach(st => {
        if (['Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Hữu Bật'].includes(st)) starCellMap[st] = c.idx;
      });
    });

    const startY = birthLunarY + 6;
    const endY = birthLunarY + 75;

    const trafficCandidates = [];
    const surgeryCandidates = [];
    const examWindowYears = [];
    const wealthCandidates = [];
    const marriageCandidates = [];

    for (let yr = startY; yr <= endY; yr++) {
      const ageAl = yr - birthLunarY + 1;
      const lyc = mod10(yr - 4);
      const lyz = mod12(yr - 4);
      const canChi = CAN[lyc] + ' ' + CHI[lyz];
      const llt = LT_TABLE[lyc];
      const lg = lyz % 4;

      const delta = mod12(lyz - yz);
      const thIdx = (nam === 1) ? mod12(startTH + delta) : mod12(startTH - delta);
      const thCell = R.cells[thIdx];
      const lttCell = R.cells[lyz];
      const dvCell = getDaiVanAtAge(R, ageAl);
      const daiVanText = 'Đại vận ' + dvCell.hang + 't (' + dvCell.cungKey + '–' + dvCell.chi + ')';

      const luuStarsByIdx = Array.from({ length: 12 }, () => []);
      const addLuu = (idx, name) => { luuStarsByIdx[mod12(idx)].push(name); };
      addLuu(lyz, 'L.Thái Tuế');
      addLuu(lyz + 2, 'L.Tang Môn');
      addLuu(lyz + 8, 'L.Bạch Hổ');
      addLuu(llt, 'L.Lộc Tồn');
      addLuu(llt + 1, 'L.Kình Dương');
      addLuu(llt - 1, 'L.Đà La');
      addLuu([2, 11, 8, 5][lg], 'L.Thiên Mã');
      addLuu(kvTable[lyc][0], 'L.Thiên Khôi');
      addLuu(kvTable[lyc][1], 'L.Thiên Việt');

      const luuTH = TB[lyc];
      if (starCellMap[luuTH[0]] !== undefined) addLuu(starCellMap[luuTH[0]], 'L.Hóa Lộc');
      if (starCellMap[luuTH[1]] !== undefined) addLuu(starCellMap[luuTH[1]], 'L.Hóa Quyền');
      if (starCellMap[luuTH[2]] !== undefined) addLuu(starCellMap[luuTH[2]], 'L.Hóa Khoa');
      if (starCellMap[luuTH[3]] !== undefined) addLuu(starCellMap[luuTH[3]], 'L.Hóa Kỵ');

      const tense = yr < curYear ? 'past' : (yr === curYear ? 'current' : 'future');
      const thSet = getCellStarSet(thCell);
      const thScope = getScopeStarSet(R, thIdx);
      const lttSet = getCellStarSet(lttCell);
      const luuAtTh = new Set(luuStarsByIdx[thIdx]);
      const luuAtLtt = new Set(luuStarsByIdx[lyz]);
      const luuAtMenh = new Set(luuStarsByIdx[menhCell.idx]);
      const luuAtTat = new Set(luuStarsByIdx[tatCell.idx]);

      const thPhi = getPhiFlowTargets(thCell, R);
      const dvPhi = getPhiFlowTargets(dvCell, R);
      const lttPhi = getPhiFlowTargets(lttCell, R);

      const hasInAxis = (idxA, idxB) => idxA === idxB || mod12(idxA + 6) === idxB;

      // ---------------------------------------------------------------------
      // 1. TAI NAN / TE XE / VA CHAM GIAO THONG
      // ---------------------------------------------------------------------
      let tScore = 0;
      const tStars = [];
      const addT = (st, pts) => { tScore += pts; if (!tStars.includes(st)) tStars.push(st); };

      const onMenhDiAxis = hasInAxis(thIdx, menhCell.idx) || hasInAxis(lyz, menhCell.idx);
      const onTatPmAxis = hasInAxis(thIdx, tatCell.idx) || hasInAxis(lyz, tatCell.idx);
      if (onMenhDiAxis) tScore += 10;
      if (onTatPmAxis) tScore += 10;

      ['Thiên Mã', 'Thiên Hình', 'Kình Dương', 'Đà La', 'Bạch Hổ', 'Tang Môn', 'Địa Không', 'Địa Kiếp', 'Thất Sát', 'Liêm Trinh', 'Hóa Kỵ'].forEach(st => {
        if (thSet.has(st)) addT(st, st === 'Thiên Mã' || st === 'Thiên Hình' || st === 'Kình Dương' ? 12 : 9);
        else if (thScope.has(st) && ['Thiên Mã', 'Thiên Hình', 'Kình Dương', 'Bạch Hổ', 'Hóa Kỵ'].includes(st)) addT(st, 5);
        if (lttSet.has(st) && ['Thiên Mã', 'Thiên Hình', 'Kình Dương', 'Bạch Hổ', 'Hóa Kỵ'].includes(st)) addT(st, 7);
      });
      if ((thSet.has('Thiên Cơ') || lttSet.has('Thiên Cơ')) && (thSet.has('Hóa Kỵ') || luuAtTh.has('L.Hóa Kỵ') || thSet.has('Kình Dương'))) {
        addT('Thiên Cơ', 10); // Phan 08 Bai 14: Thien Co ky la tai nan xe co
      }
      ['L.Kình Dương', 'L.Bạch Hổ', 'L.Tang Môn', 'L.Thiên Mã', 'L.Hóa Kỵ'].forEach(lst => {
        if (luuAtTh.has(lst) || luuAtMenh.has(lst) || luuAtTat.has(lst) || luuAtLtt.has(lst)) {
          addT(lst, lst === 'L.Kình Dương' || lst === 'L.Hóa Kỵ' ? 12 : 9);
        }
      });
      if (thPhi['Kỵ'] && (hasInAxis(thPhi['Kỵ'].toIdx, menhCell.idx) || hasInAxis(thPhi['Kỵ'].toIdx, tatCell.idx))) tScore += 10;
      if (dvPhi['Kỵ'] && (hasInAxis(dvPhi['Kỵ'].toIdx, menhCell.idx) || hasInAxis(dvPhi['Kỵ'].toIdx, tatCell.idx))) tScore += 8;
      if (lttPhi['Kỵ'] && (hasInAxis(lttPhi['Kỵ'].toIdx, menhCell.idx) || hasInAxis(lttPhi['Kỵ'].toIdx, tatCell.idx))) tScore += 8;

      const tRescueStars = [];
      ['Hóa Khoa', 'Thiên Giải', 'Địa Giải', 'Ân Quang', 'Thiên Quý', 'Hóa Lộc'].forEach(st => {
        if (thSet.has(st) || lttSet.has(st)) tRescueStars.push(st);
      });
      if (luuAtTh.has('L.Hóa Khoa') || luuAtTh.has('L.Hóa Lộc') || luuAtMenh.has('L.Hóa Khoa')) tRescueStars.push('Lưu Khoa/Lộc');
      const tHasRescue = tRescueStars.length > 0;

      if (tScore >= 32) {
        const prefix = tense === 'past' ? 'Giai đoạn dễ va chạm/té ngã' : (tense === 'current' ? 'Năm nay cần giữ an toàn xe cộ' : 'Dự báo lưu ý giao thông');
        const rescueText = tHasRescue ? ('Có ' + tRescueStars.slice(0, 2).join(', ') + ' hóa giải, dễ thoát hiểm hoặc chỉ xây xát nhẹ') : 'Cần chủ động đi chậm, tránh chạy đêm và kiểm tra phanh lốp';
        trafficCandidates.push({
          year: yr,
          ageAl,
          canChi,
          daiVanText,
          riskScore: clamp(tScore, 20, 99),
          hasRescue: tHasRescue,
          rescueText,
          tense,
          verdict: prefix + ' tại cung ' + thCell.cungKey + ' (' + thCell.chi + '): ' + rescueText + '.',
          stars: tStars.slice(0, 5)
        });
      }

      // ---------------------------------------------------------------------
      // 2. PHAU THUAT / MO XE / RUOT THUA (Tat Ach + Huynh De + Menh)
      // ---------------------------------------------------------------------
      let sScore = 0;
      const sStars = [];
      const addS = (st, pts) => { sScore += pts; if (!sStars.includes(st)) sStars.push(st); };

      const hitSurgicalPalace = hasInAxis(thIdx, tatCell.idx) || hasInAxis(thIdx, hdCell.idx) || hasInAxis(thIdx, menhCell.idx) ||
        hasInAxis(lyz, tatCell.idx) || hasInAxis(lyz, hdCell.idx);
      if (hitSurgicalPalace) sScore += 12;

      ['Thiên Hình', 'Kình Dương', 'Thất Sát', 'Phá Quân', 'Liêm Trinh', 'Hỏa Tinh', 'Linh Tinh', 'Bạch Hổ', 'Bệnh Phù', 'Kiếp Sát'].forEach(st => {
        if (thSet.has(st)) addS(st, st === 'Thiên Hình' || st === 'Kình Dương' ? 14 : 9);
        if (lttSet.has(st) && ['Thiên Hình', 'Kình Dương', 'Bệnh Phù', 'Bạch Hổ', 'Hỏa Tinh'].includes(st)) addS(st, 7);
      });
      ['L.Kình Dương', 'L.Bạch Hổ', 'L.Hóa Kỵ', 'L.Đà La'].forEach(lst => {
        if (luuAtTh.has(lst) || luuAtTat.has(lst) || luuAtLtt.has(lst)) addS(lst, 11);
      });
      if (thPhi['Kỵ'] && (hasInAxis(thPhi['Kỵ'].toIdx, tatCell.idx) || hasInAxis(thPhi['Kỵ'].toIdx, hdCell.idx))) sScore += 10;
      if (dvPhi['Kỵ'] && (hasInAxis(dvPhi['Kỵ'].toIdx, tatCell.idx) || hasInAxis(dvPhi['Kỵ'].toIdx, hdCell.idx))) sScore += 8;

      const isDigestive = thSet.has('Thiên Đồng') || thSet.has('Thiên Phủ') || thSet.has('Thái Âm') || thSet.has('Cự Môn') ||
        [0, 1, 4, 7, 10, 11].includes(thIdx);
      const isOrtho = thSet.has('Vũ Khúc') || thSet.has('Thất Sát') || thSet.has('Kình Dương');
      const sSubType = isDigestive && !isOrtho
        ? 'mổ nội khoa / tiêu hóa / ruột thừa'
        : (isOrtho ? 'phẫu thuật chấn thương / xương khớp' : 'tiểu phẫu / can thiệp dao kéo');

      const sRescueStars = [];
      ['Hóa Khoa', 'Thiên Giải', 'Địa Giải', 'Thiên Y', 'Ân Quang', 'Thiên Quý'].forEach(st => {
        if (thSet.has(st) || tatSet.has(st)) sRescueStars.push(st);
      });
      if (luuAtTh.has('L.Hóa Khoa') || luuAtTat.has('L.Hóa Khoa')) sRescueStars.push('Lưu Khoa');

      if (sScore >= 32) {
        const sPrefix = tense === 'past' ? 'Mốc dễ can thiệp y khoa' : (tense === 'current' ? 'Năm nay lưu ý khám sức khỏe' : 'Dự báo lưu ý sức khỏe');
        const sRescueTxt = sRescueStars.length ? ('có ' + sRescueStars.slice(0, 2).join(', ') + ' hỗ trợ gặp thầy hợp thuốc') : 'nên thăm khám sớm khi có triệu chứng';
        surgeryCandidates.push({
          year: yr,
          ageAl,
          canChi,
          daiVanText,
          riskScore: clamp(sScore, 20, 99),
          subType: sSubType,
          hasRescue: sRescueStars.length > 0,
          rescueText: sRescueTxt,
          tense,
          verdict: sPrefix + ' (' + sSubType + '): ' + sRescueTxt + '.',
          stars: sStars.slice(0, 5)
        });
      }

      // ---------------------------------------------------------------------
      // 3. THI CU / DAI HOC / CONG DANH (Cua so 17 - 24 tuoi AL)
      // ---------------------------------------------------------------------
      if (ageAl >= 17 && ageAl <= 24) {
        let eGood = 0;
        let eBad = 0;
        const eStars = [];
        const onStudyPalace = thIdx === pmCell.idx || thIdx === quanCell.idx || thIdx === menhCell.idx || thIdx === noCell.idx ||
          hasInAxis(thIdx, pmCell.idx) || hasInAxis(thIdx, quanCell.idx);
        if (onStudyPalace) eGood += 8;

        ['Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Thiên Khôi', 'Thiên Việt', 'Quốc Ấn', 'Phong Cáo', 'Hóa Lộc', 'Hóa Quyền', 'Lưu Niên Văn Tinh'].forEach(st => {
          if (thSet.has(st) || thScope.has(st)) { eGood += thSet.has(st) ? 11 : 5; if (!eStars.includes(st)) eStars.push(st); }
        });
        ['L.Hóa Khoa', 'L.Hóa Lộc', 'L.Hóa Quyền', 'L.Thiên Khôi', 'L.Thiên Việt'].forEach(lst => {
          if (luuAtTh.has(lst) || luuAtLtt.has(lst) || luuAtMenh.has(lst)) { eGood += 11; if (!eStars.includes(lst)) eStars.push(lst); }
        });
        ['Hóa Kỵ', 'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp'].forEach(st => {
          if (thSet.has(st)) { eBad += 10; if (!eStars.includes(st)) eStars.push(st); }
        });
        ['L.Hóa Kỵ', 'L.Kình Dương', 'L.Đà La'].forEach(lst => {
          if (luuAtTh.has(lst) || luuAtLtt.has(lst)) { eBad += 10; if (!eStars.includes(lst)) eStars.push(lst); }
        });
        if (thCell.tuan || thCell.triet) eBad += 7;
        if (thPhi['Lộc'] && (thPhi['Lộc'].toIdx === pmCell.idx || thPhi['Lộc'].toIdx === quanCell.idx || thPhi['Lộc'].toIdx === menhCell.idx)) eGood += 8;
        if (thPhi['Kỵ'] && (thPhi['Kỵ'].toIdx === pmCell.idx || thPhi['Kỵ'].toIdx === noCell.idx)) eBad += 8;

        const netExam = eGood - eBad;
        const examOutcome = netExam >= 12 ? 'thuan_loi_do_dat' : (netExam <= -6 ? 'ap_luc_trac_tro' : 'no_luc_can_bang');
        const isPeak1819 = ageAl === 18 || ageAl === 19;
        const isGrad2223 = ageAl === 22 || ageAl === 23;
        const milestoneRole = isPeak1819 ? 'Thi đại học / chuyển cấp' : (isGrad2223 ? 'Tốt nghiệp / khởi đầu công danh' : 'Học tập & tích lũy');

        const eTensePrefix = tense === 'future' ? 'Dự kiến năm ' : (tense === 'current' ? 'Năm nay ' : 'Năm ');
        const eOutcomeText = examOutcome === 'thuan_loi_do_dat'
          ? 'thuận lợi thi cử, dễ đỗ đạt nguyện vọng tốt'
          : (examOutcome === 'ap_luc_trac_tro'
            ? 'nhiều áp lực cạnh tranh hoặc dễ phải cân nhắc đổi hướng/thi lại'
            : 'đạt kết quả tương xứng nỗ lực thực tế');

        examWindowYears.push({
          year: yr,
          ageAl,
          canChi,
          daiVanText,
          scoreNet: netExam,
          outcome: examOutcome,
          isPeak1819,
          isGrad2223,
          milestoneRole,
          tense,
          verdict: eTensePrefix + yr + ' (' + ageAl + ' tuổi ÂL — ' + milestoneRole + '): ' + eOutcomeText + '.',
          stars: eStars.slice(0, 5)
        });
      }

      // ---------------------------------------------------------------------
      // 4. TAI LOC & HON NHAN (Tu 18 - 65 tuoi AL)
      // ---------------------------------------------------------------------
      if (ageAl >= 18 && ageAl <= 65) {
        let wScore = 0;
        let wDir = 'shift';
        const wStars = [];
        if (hasInAxis(thIdx, taiCell.idx) || hasInAxis(thIdx, quanCell.idx) || hasInAxis(thIdx, dienCell.idx)) wScore += 10;
        ['Hóa Lộc', 'Lộc Tồn', 'Hóa Quyền', 'Thiên Mã'].forEach(st => {
          if (thSet.has(st)) { wScore += 11; wDir = 'gain'; wStars.push(st); }
        });
        ['L.Hóa Lộc', 'L.Lộc Tồn'].forEach(lst => {
          if (luuAtTh.has(lst) || luuAtLtt.has(lst)) { wScore += 10; wDir = 'gain'; wStars.push(lst); }
        });
        ['Đại Hao', 'Tiểu Hao', 'Địa Không', 'Địa Kiếp', 'Hóa Kỵ'].forEach(st => {
          if (thSet.has(st)) { wScore += 10; if (wDir !== 'gain') wDir = 'spend'; wStars.push(st); }
        });
        if (luuAtTh.has('L.Hóa Kỵ') || luuAtLtt.has('L.Hóa Kỵ')) { wScore += 9; if (wDir === 'gain') wDir = 'mixed'; else wDir = 'spend'; wStars.push('L.Hóa Kỵ'); }
        if (wScore >= 28) {
          const wDesc = wDir === 'gain' ? 'cơ hội tăng thu nhập hoặc mở việc mới' : (wDir === 'spend' ? 'chi khoản lớn hoặc đổi việc biến động' : 'thu chi song hành, đổi hướng công việc');
          wealthCandidates.push({
            year: yr,
            ageAl,
            canChi,
            daiVanText,
            score: wScore,
            direction: wDir,
            tense,
            verdict: (tense === 'future' ? 'Dự kiến ' : (tense === 'current' ? 'Năm nay ' : 'Năm ')) + yr + ' (' + ageAl + ' tuổi ÂL): ' + wDesc + '.',
            stars: wStars.slice(0, 4)
          });
        }

        if (ageAl >= 20 && ageAl <= 50) {
          let mScore = 0;
          let mDir = 'bond';
          const mStars = [];
          if (hasInAxis(thIdx, ptCell.idx) || thIdx === menhCell.idx) mScore += 12;
          ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Hóa Lộc'].forEach(st => {
            if (thSet.has(st)) { mScore += 11; mDir = 'bond'; mStars.push(st); }
          });
          if (luuAtTh.has('L.Hóa Lộc') || luuAtTh.has('L.Hóa Khoa')) { mScore += 8; mStars.push('Lưu Lộc/Khoa'); }
          ['Cô Thần', 'Quả Tú', 'Hóa Kỵ', 'Tang Môn', 'Bạch Hổ'].forEach(st => {
            if (thSet.has(st)) { mScore += 9; if (mDir === 'bond' && !mStars.includes('Hồng Loan')) mDir = 'test'; mStars.push(st); }
          });
          if (luuAtTh.has('L.Hóa Kỵ')) { mScore += 8; mDir = 'test'; mStars.push('L.Hóa Kỵ'); }
          if (mScore >= 28) {
            const mDesc = mDir === 'bond' ? 'dễ có tin vui tình cảm, kết duyên hoặc hỉ sự gia đạo' : 'tình cảm thử thách, cần lắng nghe giữ hòa khí';
            marriageCandidates.push({
              year: yr,
              ageAl,
              canChi,
              daiVanText,
              score: mScore,
              direction: mDir,
              tense,
              verdict: (tense === 'future' ? 'Dự kiến ' : (tense === 'current' ? 'Năm nay ' : 'Năm ')) + yr + ' (' + ageAl + ' tuổi ÂL): ' + mDesc + '.',
              stars: mStars.slice(0, 4)
            });
          }
        }
      }
    }

    // Chon Top 3 moc cach nhau it nhat 2 nam de khong bi don cum
    function pickDistinctTop(list, count) {
      const sorted = list.slice().sort((a, b) => (b.riskScore || b.score || 0) - (a.riskScore || a.score || 0));
      const picked = [];
      for (let i = 0; i < sorted.length && picked.length < count; i++) {
        if (!picked.some(p => Math.abs(p.year - sorted[i].year) <= 1)) {
          picked.push(sorted[i]);
        }
      }
      if (picked.length < count) {
        for (let i = 0; i < sorted.length && picked.length < count; i++) {
          if (!picked.includes(sorted[i])) picked.push(sorted[i]);
        }
      }
      return picked.sort((a, b) => a.year - b.year);
    }

    const topTraffic = pickDistinctTop(trafficCandidates, 3);
    const topSurgery = pickDistinctTop(surgeryCandidates, 3);
    const topWealth = pickDistinctTop(wealthCandidates, 2);
    const topMarriage = pickDistinctTop(marriageCandidates, 2);

    const examPeak18_19 = examWindowYears.filter(x => x.isPeak1819).sort((a, b) => Math.abs(b.scoreNet) - Math.abs(a.scoreNet))[0] || examWindowYears[0] || null;
    const gradPeak22_23 = examWindowYears.filter(x => x.isGrad2223).sort((a, b) => Math.abs(b.scoreNet) - Math.abs(a.scoreNet))[0] || examWindowYears[examWindowYears.length - 1] || null;

    const avgExamNet = examWindowYears.length
      ? examWindowYears.reduce((acc, x) => acc + x.scoreNet, 0) / examWindowYears.length
      : 0;
    const examOverallVerdict = avgExamNet >= 8
      ? (curAge < 17 ? 'Dự kiến cửa sổ 18–23 tuổi ÂL nhiều cát hóa hỗ trợ thi đại học và công danh.' : 'Cửa sổ 18–23 tuổi ÂL thuận lợi thi cử, dễ đỗ đạt và nhận bằng cấp tốt.')
      : (avgExamNet <= -4
        ? (curAge < 17 ? 'Dự kiến giai đoạn 18–23 tuổi ÂL áp lực thi cử cao, cần chuẩn bị kỹ phương án dự phòng.' : 'Giai đoạn 18–23 tuổi ÂL thi cử có trắc trở hoặc dễ đổi ngành, học lệch hướng.')
        : (curAge < 17 ? 'Dự kiến giai đoạn 18–23 tuổi ÂL kết quả thi cử tương xứng sức học và sự chuẩn bị.' : 'Giai đoạn 18–23 tuổi ÂL học tập và thi cử ở mức ổn định, cần bền chí.'));

    return {
      birthLunarY,
      curYear,
      curAge,
      trafficAccident: {
        topYears: topTraffic,
        worstDaiVan: topTraffic[0] ? topTraffic[0].daiVanText : ''
      },
      surgeryMedical: {
        topYears: topSurgery,
        subType: topSurgery[0] ? topSurgery[0].subType : 'kiểm tra định kỳ',
        worstDaiVan: topSurgery[0] ? topSurgery[0].daiVanText : ''
      },
      studyAndExam: {
        windowYears: examWindowYears,
        examPeak18_19,
        gradPeak22_23,
        isFutureForMinor: curAge < 17,
        verdict: examOverallVerdict
      },
      wealthAndMarriage: {
        wealthYears: topWealth,
        marriageYears: topMarriage
      }
    };
  }

  function ensureDiagObject(item) {
    if (!item) return null;
    if (item.axes && item.milestones) return item;
    const R = item.R || item;
    const diag = extractChartDiagnostics(R, {
      colKey: item.colKey || item.slotKey || 'curr',
      slotLabel: item.slotLabel || (R.gioChi ? 'Giờ ' + R.gioChi : 'Lá số')
    });
    diag.milestones = item.milestones || scanLifeEventMilestones(R);
    diag.R = R;
    return diag;
  }

  // =========================================================================
  // B. MA TRAN TUONG PHAN 10 TIEU CHI SAC NET (buildSharpContrastMatrix)
  // =========================================================================
  function buildSharpContrastMatrix(charts) {
    const diags = (charts || []).map(ensureDiagObject).filter(Boolean);
    if (!diags.length) return { rows: [], diffCount: 0, totalCount: 0 };

    function hasDistinctValues(vals) {
      return new Set(vals).size > 1;
    }
    function scoreGap(nums) {
      if (!nums.length) return 0;
      return Math.max.apply(null, nums) - Math.min.apply(null, nums);
    }

    function makeHeadline(diffFlag, pairs, sameText) {
      if (!diffFlag) return sameText;
      return pairs.join(' | ');
    }

    const rawRows = [];

    // 1. Hinh dang & Voc nguoi
    {
      const tags = diags.map(d => d.axes.physique.heightTag + ':' + d.axes.physique.buildTag);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.physique.scoreBuild)) >= 18 || scoreGap(diags.map(d => d.axes.physique.scoreHeight)) >= 18;
      const cells = diags.map(d => {
        const p = d.axes.physique;
        const shortV = p.buildTag === 'gay_xuong'
          ? (p.heightTag === 'cao_manh' ? 'Cao gầy, thanh mảnh' : 'Gầy gọn, xương rõ')
          : (p.buildTag === 'day_tron'
            ? (p.heightTag === 'dam_day' ? 'Thấp đầy, đẫy đà' : 'Đầy đặn, chắc khỏe')
            : (p.heightTag === 'cao_manh' ? 'Cao ráo, cân đối' : 'Vóc dáng cân đối'));
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: p.summary,
          badgeTone: p.buildTag === 'gay_xuong' ? 'warn' : (p.buildTag === 'day_tron' ? 'good' : 'neutral'),
          stars: p.evidenceStars
        };
      });
      rawRows.push({
        key: 'physique',
        label: 'Hình dáng & Vóc người',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Các lá số có xu hướng vóc dáng khá tương đồng.'
        ),
        cells
      });
    }

    // 2. Dau vet / Seo tren co the
    {
      const tags = diags.map(d => d.axes.scars.locationVerdict);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.scars.faceRisk)) >= 18 || scoreGap(diags.map(d => d.axes.scars.limbRisk)) >= 18;
      const cells = diags.map(d => {
        const s = d.axes.scars;
        const shortV = s.locationVerdict === 'mat_dau'
          ? 'Dễ có sẹo vùng mặt / đầu'
          : (s.locationVerdict === 'tay_chan' ? 'Mặt sạch, sẹo nghiêng tay chân' : 'Ít dấu vết sẹo rõ');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: s.summary,
          badgeTone: s.locationVerdict === 'mat_dau' ? 'warn' : (s.locationVerdict === 'it_seo' ? 'good' : 'neutral'),
          stars: s.evidenceStars
        };
      });
      rawRows.push({
        key: 'scars',
        label: 'Sẹo & Thương Tích',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Mức độ dấu vết cơ thể giữa các lá số tương đối gần nhau.'
        ),
        cells
      });
    }

    // 3. Tuoi tho & Cha me
    {
      const tags = diags.map(d => d.axes.parentalCare.tag);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.parentalCare.score)) >= 18;
      const cells = diags.map(d => {
        const pc = d.axes.parentalCare;
        const shortV = pc.tag === 'xa_som_tu_lap'
          ? 'Dễ xa cha mẹ sớm / tự lập'
          : (pc.tag === 'duoc_cham_soc' ? 'Được cha mẹ chăm sóc ân cần' : 'Gần nhà, tự lập vừa phải');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: pc.summary,
          badgeTone: pc.tag === 'xa_som_tu_lap' ? 'warn' : (pc.tag === 'duoc_cham_soc' ? 'good' : 'neutral'),
          stars: pc.evidenceStars
        };
      });
      rawRows.push({
        key: 'parentalCare',
        label: 'Tuổi thơ & Cha mẹ',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Mức độ gắn bó cha mẹ thời nhỏ khá giống nhau giữa các lá.'
        ),
        cells
      });
    }

    // 4. Hoc tap & Thi cu
    {
      const tags = diags.map(d => d.axes.studyHabit.tag);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.studyHabit.score)) >= 18;
      const cells = diags.map(d => {
        const sh = d.axes.studyHabit;
        const shortV = sh.tag === 'ham_hoc_do_dat'
          ? 'Ham học, dễ đỗ đạt cao'
          : (sh.tag === 'luoi_hoc_lech' ? 'Dễ lười học / học lệch' : 'Học tập ở mức ổn định');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: sh.summary,
          badgeTone: sh.tag === 'ham_hoc_do_dat' ? 'good' : (sh.tag === 'luoi_hoc_lech' ? 'warn' : 'neutral'),
          stars: sh.evidenceStars
        };
      });
      rawRows.push({
        key: 'studyHabit',
        label: 'Học tập & Thi cử',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Thói quen học hành và thi cử giữa các lá tương đồng.'
        ),
        cells
      });
    }

    // 5. Thoi quen sinh hoat
    {
      const tags = diags.map(d => d.axes.lifestyle.tag);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.lifestyle.score)) >= 18;
      const cells = diags.map(d => {
        const lf = d.axes.lifestyle;
        const shortV = lf.tag === 'thich_di_choi_xe_dich'
          ? 'Thích đi chơi, ưa xê dịch'
          : (lf.tag === 'thich_o_nha_kin_dao' ? 'Thích ở nhà, kín đáo' : 'Cân bằng trong – ngoài');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: lf.summary,
          badgeTone: lf.tag === 'thich_di_choi_xe_dich' ? 'good' : 'neutral',
          stars: lf.evidenceStars
        };
      });
      rawRows.push({
        key: 'lifestyle',
        label: 'Thói quen sinh hoạt',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Nhịp sinh hoạt hướng nội hay hướng ngoại tương đương nhau.'
        ),
        cells
      });
    }

    // 6. Tinh cach cot loi
    {
      const tags = diags.map(d => d.axes.personality.decisionStyle);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.personality.scoreIntensity)) >= 18;
      const cells = diags.map(d => {
        const p = d.axes.personality;
        const shortV = p.decisionStyle === 'quyet_liet_nong_voi'
          ? 'Quyết liệt, dễ nóng vội'
          : (p.decisionStyle === 'diem_tinh_mem_deo' ? 'Điềm tĩnh, mềm dẻo' : 'Cương nhu linh hoạt');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: p.temperamentVerdict,
          badgeTone: p.decisionStyle === 'quyet_liet_nong_voi' ? 'warn' : (p.decisionStyle === 'diem_tinh_mem_deo' ? 'good' : 'neutral'),
          stars: p.evidenceStars
        };
      });
      rawRows.push({
        key: 'personality',
        label: 'Tính cách cốt lõi',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Khí chất phản ứng cốt lõi giữa các lá số khá gần nhau.'
        ),
        cells
      });
    }

    // 7. Suc khoe & Co quan yeu
    {
      const tags = diags.map(d => d.axes.healthFocus.organKey);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.healthFocus.riskScore)) >= 18;
      const cells = diags.map(d => {
        const h = d.axes.healthFocus;
        return {
          colKey: d.colKey,
          shortVerdict: h.organLabel,
          detail: h.summary,
          badgeTone: h.riskScore >= 55 ? 'warn' : 'neutral',
          stars: h.evidenceStars
        };
      });
      rawRows.push({
        key: 'health',
        label: 'Sức khỏe & Cơ quan yếu',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Các vùng sức khỏe cần lưu ý tương tự nhau.'
        ),
        cells
      });
    }

    // 8. Tai loc & Cach giu tien
    {
      const tags = diags.map(d => d.axes.wealthCareer.moneyStyle);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.wealthCareer.ownerBiasPct)) >= 18;
      const cells = diags.map(d => {
        const w = d.axes.wealthCareer;
        const shortV = w.moneyStyle === 'tu_tai'
          ? 'Tích sản chậm chắc'
          : (w.moneyStyle === 'hao_tan_kiem_soat' ? 'Dòng tiền biến động mạnh' : 'Luân chuyển vốn nhanh');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: w.summary,
          badgeTone: w.moneyStyle === 'tu_tai' ? 'good' : (w.moneyStyle === 'hao_tan_kiem_soat' ? 'warn' : 'neutral'),
          stars: w.evidenceStars
        };
      });
      rawRows.push({
        key: 'wealthCareer',
        label: 'Tài lộc & Cách giữ tiền',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Cách quản lý tài chính giữa các lá tương đối giống nhau.'
        ),
        cells
      });
    }

    // 9. Tinh cam & Hon nhan
    {
      const tags = diags.map(d => d.axes.loveFamily.marriagePace);
      const diff = hasDistinctValues(tags) || scoreGap(diags.map(d => d.axes.loveFamily.scoreStability)) >= 18;
      const cells = diags.map(d => {
        const lf = d.axes.loveFamily;
        const shortV = lf.marriagePace === 'som_thuan'
          ? 'Êm ấm, thuận duyên'
          : (lf.marriagePace === 'muon_vung' ? 'Thử thách / muộn mới vững' : 'Cần rèn giữ hòa khí');
        return {
          colKey: d.colKey,
          shortVerdict: shortV,
          detail: lf.stabilityHint,
          badgeTone: lf.marriagePace === 'som_thuan' ? 'good' : (lf.marriagePace === 'muon_vung' ? 'warn' : 'neutral'),
          stars: lf.evidenceStars
        };
      });
      rawRows.push({
        key: 'loveFamily',
        label: 'Tình cảm & Hôn nhân',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Nhịp tình cảm – gia đạo giữa các lá khá tương đồng.'
        ),
        cells
      });
    }

    // 10. Moc thoi gian nhay cam nhat
    {
      const sigs = diags.map(d => {
        const ms = d.milestones;
        const topT = ms.trafficAccident.topYears[0];
        const topS = ms.surgeryMedical.topYears[0];
        const peakE = ms.studyAndExam.examPeak18_19;
        const pick = (topT && (!topS || topT.riskScore >= topS.riskScore))
          ? ('Té xe ' + topT.year + ' (' + topT.ageAl + 't)')
          : (topS ? ('Y khoa ' + topS.year + ' (' + topS.ageAl + 't)') : (peakE ? ('Thi ' + peakE.year + ' (' + peakE.ageAl + 't)') : 'Bình hòa'));
        return {
          sig: pick,
          topT,
          topS,
          peakE
        };
      });
      const diff = hasDistinctValues(sigs.map(s => s.sig));
      const cells = diags.map((d, i) => {
        const s = sigs[i];
        const stars = (s.topT && s.topT.stars.length ? s.topT.stars : (s.topS && s.topS.stars.length ? s.topS.stars : (s.peakE ? s.peakE.stars : [])));
        const detail = s.topT ? s.topT.verdict : (s.topS ? s.topS.verdict : (s.peakE ? s.peakE.verdict : 'Ít biến cố đột ngột lớn.'));
        return {
          colKey: d.colKey,
          shortVerdict: s.sig,
          detail,
          badgeTone: s.topT || s.topS ? 'warn' : 'good',
          stars: stars.slice(0, 4)
        };
      });
      rawRows.push({
        key: 'sensitiveMilestone',
        label: 'Mốc thời gian nhạy cảm',
        hasClearDiff: diff,
        diffHeadline: makeHeadline(
          diff,
          diags.map((d, i) => d.slotLabel + ': ' + cells[i].shortVerdict),
          'Các mốc hạn trọng yếu trùng nhịp năm giống nhau.'
        ),
        cells
      });
    }

    // Sap xep hang co hasClearDiff === true len dau bang
    const diffRows = rawRows.filter(r => r.hasClearDiff);
    const sameRows = rawRows.filter(r => !r.hasClearDiff);
    const sortedRows = diffRows.concat(sameRows);

    return {
      rows: sortedRows,
      diffCount: diffRows.length,
      totalCount: sortedRows.length
    };
  }

  // =========================================================================
  // D. DOI CHIEU MOC HAN GIUA CAC LA SO (compareLifeMilestones)
  // =========================================================================
  function compareLifeMilestones(charts) {
    const diags = (charts || []).map(ensureDiagObject).filter(Boolean);
    const tracks = [
      {
        key: 'trafficAccident',
        title: 'Té xe / Va chạm giao thông',
        cols: diags.map(d => {
          const list = d.milestones.trafficAccident.topYears;
          return {
            colKey: d.colKey,
            slotLabel: d.slotLabel,
            items: list.length
              ? list.slice(0, 2).map(x => ({
                  year: x.year,
                  ageAl: x.ageAl,
                  tense: x.tense,
                  text: x.year + ' (' + x.ageAl + 't): ' + (x.hasRescue ? 'va chạm nhẹ, có cứu giải' : 'lưu ý an toàn xe cộ') + ' [' + (x.stars.slice(0, 2).join(', ') || x.canChi) + ']'
                }))
              : [{ year: 0, ageAl: 0, tense: 'neutral', text: 'Ít tụ sát tinh giao thông lớn.' }]
          };
        })
      },
      {
        key: 'surgeryMedical',
        title: 'Mổ xẻ / Ruột thừa / Phẫu thuật',
        cols: diags.map(d => {
          const list = d.milestones.surgeryMedical.topYears;
          return {
            colKey: d.colKey,
            slotLabel: d.slotLabel,
            items: list.length
              ? list.slice(0, 2).map(x => ({
                  year: x.year,
                  ageAl: x.ageAl,
                  tense: x.tense,
                  text: x.year + ' (' + x.ageAl + 't): ' + x.subType + ' [' + (x.stars.slice(0, 2).join(', ') || x.canChi) + ']'
                }))
              : [{ year: 0, ageAl: 0, tense: 'neutral', text: 'Ít dấu hiệu dao kéo cấp tính.' }]
          };
        })
      },
      {
        key: 'studyAndExam',
        title: 'Thi Đại học & Công danh (17–24 tuổi ÂL)',
        cols: diags.map(d => {
          const se = d.milestones.studyAndExam;
          const items = [];
          if (se.examPeak18_19) {
            items.push({
              year: se.examPeak18_19.year,
              ageAl: se.examPeak18_19.ageAl,
              tense: se.examPeak18_19.tense,
              text: se.examPeak18_19.verdict
            });
          }
          if (se.gradPeak22_23) {
            items.push({
              year: se.gradPeak22_23.year,
              ageAl: se.gradPeak22_23.ageAl,
              tense: se.gradPeak22_23.tense,
              text: se.gradPeak22_23.verdict
            });
          }
          if (!items.length) {
            items.push({ year: 0, ageAl: 0, tense: se.isFutureForMinor ? 'future' : 'past', text: se.verdict });
          }
          return { colKey: d.colKey, slotLabel: d.slotLabel, items };
        })
      },
      {
        key: 'wealthAndMarriage',
        title: 'Biến động Tài lộc & Hôn nhân',
        cols: diags.map(d => {
          const wm = d.milestones.wealthAndMarriage;
          const items = [];
          if (wm.wealthYears[0]) {
            items.push({ year: wm.wealthYears[0].year, ageAl: wm.wealthYears[0].ageAl, tense: wm.wealthYears[0].tense, text: wm.wealthYears[0].verdict });
          }
          if (wm.marriageYears[0]) {
            items.push({ year: wm.marriageYears[0].year, ageAl: wm.marriageYears[0].ageAl, tense: wm.marriageYears[0].tense, text: wm.marriageYears[0].verdict });
          }
          if (!items.length) {
            items.push({ year: 0, ageAl: 0, tense: 'neutral', text: 'Tài lộc và gia đạo chuyển nhịp êm đều.' });
          }
          return { colKey: d.colKey, slotLabel: d.slotLabel, items };
        })
      }
    ];

    return { charts: diags, tracks };
  }

  const api = {
    extractChartDiagnostics,
    buildSharpContrastMatrix,
    scanLifeEventMilestones,
    compareLifeMilestones
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof global !== 'undefined') {
    global.VQV_KTLS_DIAG = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
