/**
 * TỬ VI ĐỜI SỐNG - MODULE 11: XEM NHANH DAI VAN & TIEU VAN (xem_nhanh_van_han.js)
 * - Phan A: Engine Tinh Dai Van Kham Thien Tu Hoa (window.__KT_buildDaiVanHtml(S))
 *   + 12 Dai Van 10 nam (Can Chi, Cung Tien Thien, chuyen 12 chuc danh Dai Van).
 *   + Phi 4 Hoa Dai Van (A Loc, B Quyen, C Khoa, D Ky): Nga vs Tha, Tu hoa Ly tam / Huong tam,
 *     trung/xung Sinh Nien Tu Hoa & Ban Menh Phi Hoa.
 *   + Phat hien Phan Cung Ky, Tuyet Menh Ky, Loc Nhan Ky Qua, Nhat Luc Tam Diem.
 *   + 10 nam Luu Nien / Tieu Van trong moi Dai Van: Can Chi, Cung Luu Nien, Cung Tieu Han (tu #tv-board .tv-c-th),
 *     Luu Nien Phi 4 Hoa + Diep cung Tam tang (Tien Thien <-> Dai Van <-> Luu Nien).
 *   + Accordion .kt-dv2-list > .kt-dv2-item single-open qua event delegation tren document.
 * - Phan B: Module Menu 11 (#xnh-wrap)
 *   + 3 nut chon truong phai: Phi Tinh Luong Phai, Nam Phai TK, Kham Thien Tu Hoa.
 *   + Strict single-panel (mac dinh dong, bam moi mo, bam lai thu gon ve null).
 *   + Brand Gold (#FFF8E7, #E5B84D, #C9922E, #A67520, #111111, #1565C0) + Dark Mode + Responsive 375/768/1280.
 */
(function () {
  'use strict';

  // ===== 1. HANG SO CO BAN & BANG TU HOA =====
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'];
  const NGA = ['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Tật Ách', 'Phúc Đức'];
  const CODES = ['A', 'B', 'C', 'D'];
  const TYPES = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];
  const PK = [3, 2, 1, 0];

  // Dong bo bang do sang, Luc Cat va phan cuc Am Duong 18 sao voi worker/_lib/tuvi_unified_core.js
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
  const LUC_CAT = ['Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt'];
  const KHAM_THIEN_POLARITY = {
    'Thái Dương': 'Dương', 'Thiên Cơ': 'Dương', 'Thiên Đồng': 'Dương', 'Thiên Phủ': 'Dương',
    'Tham Lang': 'Dương', 'Thiên Tướng': 'Dương', 'Thiên Lương': 'Dương', 'Thất Sát': 'Dương',
    'Văn Xương': 'Dương', 'Tả Phụ': 'Dương',
    'Tử Vi': 'Âm', 'Thái Âm': 'Âm', 'Vũ Khúc': 'Âm', 'Phá Quân': 'Âm',
    'Cự Môn': 'Âm', 'Văn Khúc': 'Âm', 'Hữu Bật': 'Âm', 'Liêm Trinh': 'Âm–Dương'
  };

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

  const INFO = {
    'Mệnh': ['bản thân, vận mệnh chung', 'cơ hội khẳng định bản thân, tinh thần hanh thông', 'áp lực, trắc trở hay biến động trực tiếp lên bản thân'],
    'Phụ Mẫu': ['cha mẹ, cấp trên, giấy tờ', 'được cấp trên và cha mẹ nâng đỡ, giấy tờ thuận lợi', 'vướng giấy tờ, áp lực từ cấp trên hay lo cho cha mẹ'],
    'Phúc Đức': ['tinh thần, phúc phần, hưởng thụ', 'tinh thần an vui, phúc phần nâng đỡ', 'tâm trí nặng nề, lo âu, hao tổn phúc khí'],
    'Điền Trạch': ['nhà đất, chỗ ở, tài sản cố định', 'mua tậu, sửa sang nhà đất, tích lũy tài sản', 'xáo trộn chỗ ở, vướng giấy tờ hay hao tài về nhà cửa'],
    'Quan Lộc': ['công việc, sự nghiệp, học vấn', 'thăng tiến, mở rộng công việc, sự nghiệp hanh thông', 'áp lực công việc, đổi việc hay biến động chức vụ'],
    'Nô Bộc': ['bạn bè, nhân viên, đối tác, khách hàng', 'bạn hữu, cộng sự đắc lực trợ giúp', 'thị phi đồng nghiệp, bất đồng đối tác hay hao vì người ngoài'],
    'Thiên Di': ['đi xa, xuất hành, giao tiếp xã hội', 'ra ngoài gặp quý nhân, đi xa đắc lợi', 'đi lại bất lợi, va chạm hay dễ hao khi xuất hành'],
    'Tật Ách': ['sức khỏe, thân thể, bệnh tật', 'thể trạng ổn định, tai qua nạn khỏi', 'suy giảm sức khỏe, bệnh cũ tái phát hay dễ thương tật'],
    'Tài Bạch': ['tiền bạc, thu nhập, dòng tiền', 'tài lộc dồi dào, tăng nguồn thu', 'hao hụt tài chính, kẹt vốn hay nợ nần'],
    'Tử Tức': ['con cái, học trò, hợp tác đầu tư', 'tin vui con cái, lộc từ hậu bối, hợp tác', 'lo lắng cho con cái hay trắc trở hợp tác'],
    'Phu Thê': ['hôn nhân, tình cảm vợ chồng', 'tình cảm êm đẹp, hỷ tín gia đạo', 'bất đồng tình cảm, áp lực hay rạn nứt hôn nhân'],
    'Huynh Đệ': ['anh chị em, bạn thân, vốn lưu động', 'anh em, bạn bè hỗ trợ, dòng vốn lưu thông', 'bất hòa anh em hay thâm hụt vốn lưu động']
  };

  const mod12 = n => ((n % 12) + 12) % 12;
  const mod10 = n => ((n % 10) + 10) % 10;
  const opp = i => (i + 6) % 12;
  const canY = y => CAN[mod10(y - 4)];
  const chiY = y => CHI[mod12(y - 4)];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Tam Diem Kham Thien: Diem 1 (Truc tiep, w=3), Diem 2 (Xung chieu, w=2), Diem 3 (Nhat luc, w=1)
  function tamDiem(K) {
    if (K == null) return [];
    return [
      { p: K, w: 3, lb: 'Điểm 1 (Trực tiếp)' },
      { p: opp(K), w: 2, lb: 'Điểm 2 (Xung chiếu)' },
      { p: mod12(K - 1), w: 1, lb: 'Điểm 3 (Nhất lục)' }
    ];
  }

  // ===== 2. TRICH XUAT DU LIEU TU #tv-board =====
  function readTieuHanMapFromDOM() {
    const byCell = {};
    const byChi = {};
    const board = typeof document !== 'undefined' ? document.getElementById('tv-board') : null;
    if (board) {
      board.querySelectorAll('.tv-cell').forEach(el => {
        const idx = +el.getAttribute('data-idx');
        const thEl = el.querySelector('.tv-c-th');
        const raw = thEl ? thEl.textContent.trim() : '';
        if (raw) {
          byCell[idx] = raw;
          byChi[raw.toUpperCase()] = idx;
        }
      });
    }
    // Du phong tu window.TV_R neu DOM thieu
    if (typeof window !== 'undefined' && window.TV_R && Array.isArray(window.TV_R.cells)) {
      window.TV_R.cells.forEach(c => {
        if (c && c.tieuHanChi && byCell[c.idx] == null) {
          const raw = String(c.tieuHanChi).trim();
          byCell[c.idx] = raw;
          byChi[raw.toUpperCase()] = c.idx;
        }
      });
    }
    return { byCell, byChi };
  }

  function extractKTStateFromDOM() {
    if (typeof document === 'undefined') return null;
    const board = document.getElementById('tv-board');
    if (!board) return null;
    const els = board.querySelectorAll('.tv-cell');
    if (els.length !== 12) return null;

    const center = (board.querySelector('.tv-center') || {}).textContent || '';
    const mY = center.match(/Năm\s+(Giáp|Ất|Bính|Đinh|Mậu|Kỷ|Canh|Tân|Nhâm|Quý)\s+\S+\s*\(Âm Lịch\)/);
    let yc = mY ? CAN.indexOf(mY[1]) : -1;
    if (yc < 0 && typeof window !== 'undefined' && window.TV_R && window.TV_R.namCC) {
      yc = CAN.indexOf(String(window.TV_R.namCC).split(/\s+/)[0]);
    }
    if (yc < 0) return null;

    const mT = center.match(/(\d+)\s*tuổi/);
    const tuoi = mT ? +mT[1] : ((typeof window !== 'undefined' && window.TV_R && window.TV_R.tuoi) || 0);

    const bangEl = document.getElementById('tv-bang-th');
    const bang = (bangEl && bangEl.value) || (typeof window !== 'undefined' && window.TV_R && window.TV_R.opts && window.TV_R.opts.bang) || 'luong';
    const TB = bang === 'luong' ? TUHOA_LUONG : TUHOA_PHO;

    const nxEl = document.getElementById('tv-view-year');
    const nx = +(nxEl && nxEl.value) || (typeof window !== 'undefined' && window.TV_R && window.TV_R.nx) || new Date().getFullYear();

    const gEl = document.getElementById('tv-gender');
    let gender = gEl ? +gEl.value : NaN;
    if (isNaN(gender)) {
      gender = /Nữ/i.test(center) ? 0 : 1;
    }

    const W = {};
    const cells = [];
    let menhIdx = 0;

    els.forEach(el => {
      const idx = +el.getAttribute('data-idx');
      if (el.querySelector('.tv-menh-name')) menhIdx = idx;
      const dh = el.querySelector('.tv-c-dh');
      const txt = dh ? dh.textContent : '';
      const mh = txt.match(/(\d+)\D+(\d+)/);
      const m1 = txt.match(/(\d+)/);
      const hang = mh ? [+mh[1], +mh[2]] : (m1 ? [+m1[1], +m1[1] + 9] : null);
      const thEl = el.querySelector('.tv-c-th');
      const tieuHanChi = thEl ? thEl.textContent.trim() : '';

      const rCell = (typeof window !== 'undefined' && window.TV_R && Array.isArray(window.TV_R.cells)) ? window.TV_R.cells[idx] : null;
      const names = [];
      const chinh = [];
      const phu = [];
      el.querySelectorAll('.tv-c-chinh .tv-sname').forEach(n => {
        const t = n.textContent.trim();
        if (t && t.indexOf('L.') !== 0 && t.indexOf('Hóa ') !== 0) {
          chinh.push(t);
          names.push(t);
          W[t] = idx;
        }
      });
      el.querySelectorAll('.tv-c-phu .tv-sname').forEach(n => {
        const t = n.textContent.trim();
        if (t && t.indexOf('L.') !== 0) {
          phu.push(t);
          names.push(t);
          if (t.indexOf('Hóa ') !== 0) W[t] = idx;
        }
      });
      if (rCell && Array.isArray(rCell.phu)) {
        rCell.phu.forEach(s => {
          const t = String(s || '').trim();
          if (t && t.indexOf('Hóa ') === 0 && names.indexOf(t) < 0) {
            phu.push(t);
            names.push(t);
          }
        });
      }
      cells[idx] = {
        idx,
        hang,
        stars: names,
        chinh: chinh.length ? chinh : (rCell && Array.isArray(rCell.chinh) ? rCell.chinh.slice() : []),
        phu: phu.length ? phu : (rCell && Array.isArray(rCell.phu) ? rCell.phu.slice() : []),
        tuHoa: (rCell && Array.isArray(rCell.tuHoa)) ? rCell.tuHoa.slice() : [],
        tuan: !!(rCell && rCell.tuan),
        triet: !!(rCell && rCell.triet),
        cung: (rCell && rCell.cung) || '',
        cungKey: (rCell && rCell.cungKey) || null,
        isLaiNhan: !!(rCell && rCell.isLaiNhan),
        tieuHanChi
      };
    });

    return { cells, yc, menhIdx, W, TB, nx, gender, tuoi };
  }

  // Chuyen du lieu R (window.TV_R) thanh state tinh Khâm Thiên thuan tuy (khong doc DOM)
  function buildKTStateFromR(R, viewYear) {
    if (!R || !Array.isArray(R.cells) || R.cells.length !== 12) return null;

    // Xac dinh Can nam sinh (yc) tu namCC, yc, hoac nam sinh am lich
    let yc = -1;
    if (R.namCC) {
      yc = CAN.indexOf(String(R.namCC).trim().split(/\s+/)[0]);
    }
    if (yc < 0 && typeof R.yc === 'number') {
      yc = mod10(R.yc);
    }
    if (yc < 0 && R.lunar && typeof R.lunar.y === 'number') {
      yc = mod10(R.lunar.y - 4);
    }
    if (yc < 0) return null;

    const nx = (viewYear != null && !isNaN(+viewYear))
      ? +viewYear
      : (typeof R.nx === 'number' ? R.nx : new Date().getFullYear());

    // Tinh tuoi Am lich theo nam xem
    let tuoi = 0;
    if (R.lunar && typeof R.lunar.y === 'number') {
      tuoi = nx - R.lunar.y + 1;
    } else if (typeof R.tuoi === 'number' && typeof R.nx === 'number') {
      tuoi = R.tuoi + (nx - R.nx);
    } else if (typeof R.tuoi === 'number') {
      tuoi = R.tuoi;
    }

    // Chon bang Tu Hoa phu hop (uu tien R.opts.bang, du phong doi chieu R.nienTH)
    let bang = (R.opts && R.opts.bang) || '';
    if (!bang && Array.isArray(R.nienTH) && R.nienTH.length === 4) {
      bang = (TUHOA_PHO[yc] && R.nienTH[2] === TUHOA_PHO[yc][2] && R.nienTH[2] !== TUHOA_LUONG[yc][2]) ? 'pho' : 'luong';
    }
    const TB = bang === 'pho' ? TUHOA_PHO : TUHOA_LUONG;

    let menhIdx = 0;
    const W = {};
    const cells = new Array(12);

    R.cells.forEach((c, arrIdx) => {
      if (!c) return;
      const idx = c.idx != null ? +c.idx : arrIdx;
      if (c.menh || c.cungKey === 'Mệnh') menhIdx = idx;

      let hang = null;
      if (Array.isArray(c.hang) && c.hang.length >= 2) {
        hang = [+c.hang[0], +c.hang[1]];
      } else if (typeof c.aStart === 'number') {
        hang = [c.aStart, c.aStart + 9];
      } else if (typeof c.hang === 'string') {
        const mh = c.hang.match(/(\d+)\D+(\d+)/);
        if (mh) hang = [+mh[1], +mh[2]];
      }

      const names = [];
      const chinhList = Array.isArray(c.chinh) ? c.chinh.map(s => String(s || '').trim()).filter(Boolean) : [];
      const phuList = Array.isArray(c.phu) ? c.phu.map(s => String(s || '').trim()).filter(Boolean) : [];
      const rawStars = [].concat(chinhList, phuList, Array.isArray(c.stars) ? c.stars : []);
      rawStars.forEach(s => {
        const t = String(s || '').trim();
        if (t && t.indexOf('L.') !== 0) {
          if (names.indexOf(t) < 0) names.push(t);
          if (t.indexOf('Hóa ') !== 0) W[t] = idx;
        }
      });
      if (c.tuan && names.indexOf('Tuần') < 0) names.push('Tuần');
      if (c.triet && names.indexOf('Triệt') < 0) names.push('Triệt');

      cells[idx] = {
        idx,
        hang,
        stars: names,
        chinh: chinhList,
        phu: phuList,
        tuHoa: Array.isArray(c.tuHoa) ? c.tuHoa.slice() : [],
        tuan: !!c.tuan,
        triet: !!c.triet,
        cung: c.cung || '',
        cungKey: c.cungKey || null,
        isLaiNhan: !!c.isLaiNhan,
        tieuHanChi: c.tieuHanChi ? String(c.tieuHanChi).trim() : ''
      };
    });

    const gender = (R.opts && R.opts.gender != null)
      ? +R.opts.gender
      : (/Nữ/i.test(R.amduong || '') ? 0 : 1);

    return { cells, yc, menhIdx, W, TB, nx, gender, tuoi, pure: true };
  }

  // ===== 3. PHAN A: ENGINE TINH DAI VAN KHAM THIEN TU HOA =====
  // Tao context tinh toan dung chung cho ca HTML render va pure evalKTYear
  function computeKTContext(S) {
    const TB = S.TB || TUHOA_LUONG;
    const canDan = (S.yc % 5 * 2 + 2) % 10;
    const canOf = i => (canDan + mod12(i - 2)) % 10;
    const cungOf = i => (i == null ? '—' : CUNG[mod12(i - S.menhIdx)]);
    const dvCungOf = (dvCell, i) => (i == null ? '—' : 'Đại ' + CUNG[mod12(i - dvCell)]);
    const lnCungOf = (lnCell, i) => (i == null ? '—' : 'Lưu ' + CUNG[mod12(i - lnCell)]);
    const nga = i => i != null && NGA.indexOf(cungOf(i)) >= 0;

    const base = (S.nx || new Date().getFullYear()) - (S.tuoi || 0);
    const ageOf = y => y - base;

    // Chi doc DOM Tieu Han khi khong phai che do pure (tu R)
    const thByChi = {};
    S.cells.forEach(c => {
      if (c && c.tieuHanChi) {
        const key = String(c.tieuHanChi).trim().toUpperCase();
        if (key && thByChi[key] == null) thByChi[key] = c.idx;
      }
    });
    if (!S.pure) {
      const thDom = readTieuHanMapFromDOM();
      Object.keys(thDom.byChi).forEach(k => {
        if (thByChi[k] == null) thByChi[k] = thDom.byChi[k];
      });
    }

    // Sinh Nien Tu Hoa & Phi 4 Hoa 12 cung + Tu hoa Ly tam / Huong tam
    const nien = TB[S.yc] || [];
    const nienCell = nien.map(s => (S.W && S.W[s] != null ? S.W[s] : null));
    const phi = [];
    const tu = [];
    const ht = [];
    const nienAt = [];
    for (let i = 0; i < 12; i++) {
      tu[i] = [];
      ht[i] = [];
      nienAt[i] = [];
      phi[i] = (TB[canOf(i)] || []).map((st, k) => ({
        k,
        star: st,
        to: (S.W && S.W[st] != null) ? S.W[st] : null
      }));
    }
    for (let i = 0; i < 12; i++) {
      phi[i].forEach(p => {
        if (p.to === i) tu[i].push(p.k);
        else if (p.to === opp(i)) ht[p.to].push(p.k);
      });
    }
    nienCell.forEach((c, k) => {
      if (c != null) nienAt[c].push(k);
    });

    // Ban Menh Phi Hoa (phi[menhIdx])
    const menhPhi = phi[S.menhIdx] || [];
    const menhAt = Array.from({ length: 12 }, () => []);
    menhPhi.forEach(mp => {
      if (mp.to != null) menhAt[mp.to].push(mp.k);
    });

    // 12 Dai Van 10 nam sap xep tang dan theo h0
    const dvs = [];
    for (let i = 0; i < 12; i++) {
      const h = S.cells[i] && S.cells[i].hang;
      if (h && h.length >= 2) {
        dvs.push({ cell: i, h0: +h[0], h1: +h[1], y0: base + (+h[0]), y1: base + (+h[1]) });
      }
    }
    dvs.sort((a, b) => a.h0 - b.h0);

    return {
      S, TB, canDan, canOf, cungOf, dvCungOf, lnCungOf, nga, base, ageOf,
      thByChi, nien, nienCell, phi, tu, ht, nienAt, menhPhi, menhAt, dvs
    };
  }

  // Phân tầng 3 cấp độ Không Kiếp cho Đại Vận & Cứu Giải (Nam Phái: Địa Không/Kiếp; Bửu Đình: Thiên Không(BĐ)+Kiếp)
  // Gắn cờ phanViKy CHỈ cho đánh giá tài sản/BĐS (Điền/Tài/Mệnh/Quan), giữ nguyên tier thô để bảo toàn parity computeKhamThienDvScore & cảnh báo sức khỏe
  function classifyKKInXnh(cells, cellIdx, SObj) {
    const idx = mod12(cellIdx);
    const c = cells && cells[idx];
    if (!c) return { tier: 0, effectiveTier: 0, hasKKLocal: false, hasKKTptc: false, kkLocalCount: 0, kkTptcCount: 0, otherSatStars: [], haoBaiStars: [], kyHinhStars: [], phanViKy: false, isAssetPhanViKy: false, songLocMode: 'none' };
    const getSt = obj => (obj && Array.isArray(obj.stars)) ? obj.stars : ((obj ? [].concat(obj.chinh || [], obj.phu || []) : []));
    const localSet = new Set(getSt(c));
    const tptcSet = new Set();
    [idx, mod12(idx + 6), mod12(idx + 4), mod12(idx + 8)].forEach(pi => {
      getSt(cells[pi]).forEach(s => tptcSet.add(s));
    });
    const isBD = !!(SObj && (SObj.isBuuDinh || SObj.school === 'buudinh' || SObj.mode === 'buudinh')) ||
      tptcSet.has('Thiên Không (BĐ)') || tptcSet.has('Thiên Không(BĐ)');
    const kkList = isBD ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)', 'Thiên Không'] : ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];
    const kkLocalCount = (localSet.has('Địa Kiếp') ? 1 : 0) + ((localSet.has('Địa Không') || localSet.has('Thiên Không (BĐ)') || localSet.has('Thiên Không(BĐ)') || (isBD && localSet.has('Thiên Không'))) ? 1 : 0);
    const kkTptcCount = (tptcSet.has('Địa Kiếp') ? 1 : 0) + ((tptcSet.has('Địa Không') || tptcSet.has('Thiên Không (BĐ)') || tptcSet.has('Thiên Không(BĐ)') || (isBD && tptcSet.has('Thiên Không'))) ? 1 : 0);
    if (!kkLocalCount && !kkTptcCount) {
      return { tier: 0, effectiveTier: 0, hasKKLocal: false, hasKKTptc: false, kkLocalCount: 0, kkTptcCount: 0, otherSatStars: [], haoBaiStars: [], kyHinhStars: [], phanViKy: false, isAssetPhanViKy: false, songLocMode: 'none' };
    }
    const otherSatList = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    const songHaoList = ['Đại Hao', 'Tiểu Hao'];
    const haoBaiList = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'];
    const otherSatStars = otherSatList.filter(s => tptcSet.has(s));
    const localOtherSat = otherSatList.filter(s => localSet.has(s));
    const songHaoStars = songHaoList.filter(s => tptcSet.has(s));
    const haoBaiStars = haoBaiList.filter(s => tptcSet.has(s));
    const localHaoBai = haoBaiList.filter(s => localSet.has(s));
    const kyHinhStars = ['Hóa Kỵ', 'Thiên Hình'].filter(s => tptcSet.has(s));
    const localKyHinh = ['Hóa Kỵ', 'Thiên Hình'].filter(s => localSet.has(s));

    const hasSatHao = (otherSatStars.length >= 1 && songHaoStars.length >= 1) ||
      (otherSatStars.length >= 2 && haoBaiStars.length >= 1) ||
      (localOtherSat.length >= 1 && haoBaiStars.length >= 1);
    const hasBothKyHinh = tptcSet.has('Hóa Kỵ') && tptcSet.has('Thiên Hình');
    const hasKyOrHinh = kyHinhStars.length >= 1;
    const hasLocalKyHinhWithPressure = kkLocalCount > 0 && localKyHinh.length >= 1 &&
      (otherSatStars.length >= 1 || haoBaiStars.length >= 1 || localHaoBai.length >= 1);

    let tier = 1;
    if ((hasSatHao && hasKyOrHinh) || hasBothKyHinh || hasLocalKyHinhWithPressure) tier = 3;
    else if (hasSatHao) tier = 2;

    // Kiểm tra Phản Vi Kỳ Cách chỉ cho cung tài sản/sự nghiệp (không áp dụng cho Tật Ách)
    const menhIdx = (SObj && typeof SObj.menhIdx === 'number') ? SObj.menhIdx : 0;
    const cungKey = c.cungKey || CUNG[mod12(idx - menhIdx)];
    const isAssetPalace = ['Điền Trạch', 'Tài Bạch', 'Mệnh', 'Quan Lộc'].indexOf(cungKey) >= 0;
    let phanViKy = false;
    let songLocMode = 'none';
    if (isAssetPalace && Array.isArray(cells) && cells.length >= 12) {
      const nhiHopIdx = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2][idx];
      const tptcCells = [cells[idx], cells[mod12(idx + 4)], cells[mod12(idx + 8)], cells[mod12(idx + 6)]];
      const nhCell = cells[nhiHopIdx];
      const hasS = (cl, st) => !!(cl && getSt(cl).indexOf(st) >= 0);
      const hasTuanT = tptcCells.some(x => !!(x && (x.tuan || hasS(x, 'Tuần'))));
      const hasTrietT = tptcCells.some(x => !!(x && (x.triet || hasS(x, 'Triệt'))));
      const hasSelfK = !!(c.tuan || c.triet || localSet.has('Tuần') || localSet.has('Triệt') || kkLocalCount > 0);
      const ltT = tptcCells.find(x => hasS(x, 'Lộc Tồn')) || null;
      const hlT = tptcCells.find(x => hasS(x, 'Hóa Lộc')) || null;
      const ltN = hasS(nhCell, 'Lộc Tồn') ? nhCell : null;
      const hlN = hasS(nhCell, 'Hóa Lộc') ? nhCell : null;
      const bothT = !!(ltT && hlT);
      const viaNH = !bothT && !!((ltT && hlN) || (hlT && ltN));
      const ltC = bothT ? ltT : (ltT || ltN || null);
      const hlC = bothT ? hlT : (hlT || hlN || null);
      const isDoubleTT = cl => !!(cl && (cl.tuan || hasS(cl, 'Tuần')) && (cl.triet || hasS(cl, 'Triệt')));
      const cleanSL = !!((bothT || viaNH) && !isDoubleTT(c) && (!viaNH || (nhCell && !isDoubleTT(nhCell))) &&
        ltC && !hasS(ltC, 'Hóa Kỵ') && !isDoubleTT(ltC) && hlC && !hasS(hlC, 'Hóa Kỵ') && !isDoubleTT(hlC));
      if (cleanSL) songLocMode = bothT ? 'tptc' : 'nhi_hop';
      const hasKhoaSelf = localSet.has('Hóa Khoa');
      const hasKhoaTptc = tptcSet.has('Hóa Khoa') || hasS(nhCell, 'Hóa Khoa');
      const chinh = Array.isArray(c.chinh) ? c.chinh : [];
      const brightAvg = chinh.length
        ? chinh.reduce((acc, st) => acc + ((BRIGHT[st] && BRIGHT[st][idx] != null) ? BRIGHT[st][idx] : 1), 0) / (4 * chinh.length)
        : 0.30;
      const hasMainBright = !!(chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
      const hasSupport = ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc'].some(s => tptcSet.has(s));
      const hasTuKy = Array.isArray(c.tuHoa) && c.tuHoa.some(t => t.type === 'Kỵ' || t.code === 'D');
      phanViKy = !!(hasTuanT && hasTrietT && kkTptcCount > 0 && hasSelfK && cleanSL && hasKhoaTptc && hasMainBright && hasSupport && !isDoubleTT(c) && !hasTuKy);
    }
    const isAssetPhanViKy = !!(phanViKy && isAssetPalace);
    const hasTrietMobility = !!(isAssetPhanViKy && (c.triet || localSet.has('Triệt')));
    const hasDebtPressure = !!(isAssetPhanViKy && kkTptcCount > 0 && (otherSatStars.length > 0 || haoBaiStars.length > 0 || tptcSet.has('Tuế Phá') || tptcSet.has('Thiên Hình')));
    const hasLivingFlaw = !!(
      isAssetPhanViKy &&
      cungKey === 'Điền Trạch' &&
      (localSet.has('Phá Quân') || (Array.isArray(c.chinh) && c.chinh.indexOf('Phá Quân') >= 0)) &&
      kkTptcCount > 0 &&
      (c.triet || localSet.has('Triệt') || tptcSet.has('Triệt')) &&
      ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => tptcSet.has(s))
    );

    return {
      tier,
      effectiveTier: isAssetPhanViKy ? 1 : tier,
      hasKKLocal: kkLocalCount > 0,
      hasKKTptc: kkTptcCount > 0,
      kkLocalCount,
      kkTptcCount,
      kkList,
      otherSatStars,
      haoBaiStars,
      kyHinhStars,
      phanViKy,
      isAssetPhanViKy,
      hasDebtPressure,
      hasTrietMobility,
      hasLivingFlaw,
      songLocMode
    };
  }

  // Tinh diem va canh bao cho 1 Dai Van (dong bo 100% voi computeKhamThienDvScore trong tuvi_unified_core.js)
  function evaluateKTDaiVan(ctx, dv, dvOrder) {
    const { S, canOf, cungOf, dvCungOf, nga, nienCell, phi, tu, ht, nienAt, menhPhi, menhAt } = ctx;
    const isCur = S.tuoi >= dv.h0 && S.tuoi <= dv.h1;
    const dvCanChi = `${CAN[canOf(dv.cell)]} ${CHI[dv.cell]}`;
    const dvCungTT = cungOf(dv.cell);
    const dvPhi = phi[dv.cell] || [];
    const dvLocTo = dvPhi[0] ? dvPhi[0].to : null;
    const dvQuyenTo = dvPhi[1] ? dvPhi[1].to : null;
    const dvKhoaTo = dvPhi[2] ? dvPhi[2].to : null;
    const dvKyTo = dvPhi[3] ? dvPhi[3].to : null;
    const dvLset = tamDiem(dvLocTo);
    const dvKset = tamDiem(dvKyTo);

    const cells = S.cells || [];
    const c = cells[dv.cell] || { idx: dv.cell, stars: [] };
    const oppIdx = opp(dv.cell);
    const tptcIdxs = [dv.cell, oppIdx, mod12(dv.cell + 4), mod12(dv.cell + 8)];
    const tptcIdxSet = new Set(tptcIdxs);
    const tptcSet = new Set();
    tptcIdxs.forEach(i => {
      const ci = cells[i];
      if (ci && Array.isArray(ci.stars)) ci.stars.forEach(st => tptcSet.add(st));
    });
    const localSet = new Set(Array.isArray(c.stars) ? c.stars : []);
    const hasStarAt = (cellObj, st) => !!(cellObj && Array.isArray(cellObj.stars) && cellObj.stars.indexOf(st) >= 0);
    const hasAnyAt = (cellObj, arr) => arr.some(st => hasStarAt(cellObj, st));

    // Xac dinh cac chi so cot loi tu S.menhIdx (theo thu tu cung Menh -> Huynh De)
    const findIdxByKey = key => {
      const f = cells.findIndex(x => x && (x.cungKey === key || cungOf(x.idx) === key));
      return f >= 0 ? f : null;
    };
    const menhIdx = S.menhIdx;
    const taiIdx = findIdxByKey('Tài Bạch');
    const quanIdx = findIdxByKey('Quan Lộc');
    const dienIdx = findIdxByKey('Điền Trạch');
    const phucIdx = findIdxByKey('Phúc Đức');
    const tatIdx = findIdxByKey('Tật Ách');
    const vitalSet = new Set([menhIdx, taiIdx, quanIdx, dienIdx, phucIdx, tatIdx].filter(v => v != null));

    const isNgaIdx = idx => idx != null && idx >= 0 && idx < 12 && (
      nga(idx) || String((cells[idx] && cells[idx].cung) || '').indexOf('(Thân)') >= 0
    );
    const isDaiTamPhuong = idx => [dv.cell, oppIdx, mod12(dv.cell + 4), mod12(dv.cell + 8), mod12(dv.cell + 3)].indexOf(idx) >= 0;

    // 1. Structural strength (tuong duong computeKhamThienDvScore)
    const chinhArr = Array.isArray(c.chinh) ? c.chinh : [];
    const isVcd = chinhArr.length === 0;
    const effChinh = isVcd ? ((cells[oppIdx] && Array.isArray(cells[oppIdx].chinh)) ? cells[oppIdx].chinh : []) : chinhArr;
    const brightIdx = isVcd ? oppIdx : dv.cell;
    const brightAvg = effChinh.length
      ? effChinh.reduce((acc, st) => acc + ((BRIGHT[st] && BRIGHT[st][brightIdx] != null) ? BRIGHT[st][brightIdx] : 1), 0) / (4 * effChinh.length)
      : 0.30;

    const lucCatCnt = LUC_CAT.filter(s => tptcSet.has(s)).length;
    const dvKKInfo = classifyKKInXnh(cells, dv.cell, S);
    const kkLocalCount = dvKKInfo.kkLocalCount;
    const kkTptcCount = dvKKInfo.kkTptcCount;
    const tuSatCnt = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'].filter(s => tptcSet.has(s)).length;

    let namTinhCount = 0;
    let nuTinhCount = 0;
    tptcSet.forEach(st => {
      const pol = KHAM_THIEN_POLARITY[st];
      if (pol === 'Dương') namTinhCount++;
      else if (pol === 'Âm') nuTinhCount++;
    });
    const namNuBalanced = Math.abs(namTinhCount - nuTinhCount) <= 1;

    const laiNhanIdx = (function () {
      const f = cells.findIndex(x => x && x.isLaiNhan);
      if (f >= 0) return f;
      for (let i = 0; i < 12; i++) if (canOf(i) === S.yc) return i;
      return -1;
    })();
    const isLaiNhanDv = !!(c.isLaiNhan || dv.cell === laiNhanIdx);

    const nienLocIdx = nienCell[0] != null ? nienCell[0] : -1;
    const nienQuyenIdx = nienCell[1] != null ? nienCell[1] : -1;
    const nienKhoaIdx = nienCell[2] != null ? nienCell[2] : -1;
    const nienKyIdx = nienCell[3] != null ? nienCell[3] : -1;
    const menhPhiLoc = menhPhi[0] && menhPhi[0].to != null ? menhPhi[0].to : -1;
    const menhPhiKy = menhPhi[3] && menhPhi[3].to != null ? menhPhi[3].to : -1;

    let sc = 52;
    if (isNgaIdx(dv.cell)) sc += 3;
    if (!isVcd && brightAvg >= 0.70) sc += 3;
    else if (!isVcd && brightAvg >= 0.50) sc += 1.5;
    else if (isVcd && brightAvg < 0.45) sc -= 2;

    if (lucCatCnt > 0) sc += Math.min(5, lucCatCnt * 1.5);
    // Phân tầng 3 cấp Không Kiếp: dùng effectiveTier cho tài sản/sự nghiệp (giữ raw tier cho Tật Ách)
    const effDvKKTier = (dvCungTT === 'Tật Ách') ? dvKKInfo.tier : dvKKInfo.effectiveTier;
    if (effDvKKTier === 1) {
      if (kkLocalCount > 0) sc -= kkLocalCount * 1.2;
      else if (kkTptcCount > 0) sc -= kkTptcCount * 0.5;
    } else if (effDvKKTier === 2) {
      if (kkLocalCount > 0) sc -= kkLocalCount * 4.5;
      else if (kkTptcCount > 0) sc -= kkTptcCount * 2.0;
    } else if (effDvKKTier === 3) {
      if (kkLocalCount > 0) sc -= kkLocalCount * 5.5;
      else if (kkTptcCount > 0) sc -= kkTptcCount * 3.0;
    }
    if (dvKKInfo.isAssetPhanViKy && dvCungTT !== 'Tật Ách') {
      sc += 6;
    }
    if (tuSatCnt >= 4) sc -= 6;
    else if (tuSatCnt === 3) sc -= 4;

    if (c.tuan && c.triet) sc -= 6;
    else if (c.triet && !tptcSet.has('Hóa Lộc') && !dvPhi.some(p => p.to === oppIdx && p.k === 0)) sc -= 3.5;
    else if (c.tuan) sc -= 1;

    if (namNuBalanced) sc += 1.5;
    if (isLaiNhanDv) sc += 4;
    else if (laiNhanIdx >= 0 && tptcIdxSet.has(laiNhanIdx)) sc += 1.5;

    const fwd6 = mod12(dv.cell + 5);
    const bwd6 = mod12(dv.cell - 5);
    if ((menhIdx != null && (fwd6 === menhIdx || bwd6 === menhIdx)) || (tatIdx != null && (fwd6 === tatIdx || bwd6 === tatIdx))) sc += 1.5;

    // 2. Sinh Nien Tu Hoa in DV TPTC & Dong To
    if (nienLocIdx === dv.cell || nienLocIdx === oppIdx) sc += 6.5;
    else if (nienLocIdx >= 0 && tptcIdxSet.has(nienLocIdx)) sc += 4;

    if (nienQuyenIdx === dv.cell || nienQuyenIdx === oppIdx) sc += 4;
    else if (nienQuyenIdx >= 0 && tptcIdxSet.has(nienQuyenIdx)) sc += 2;

    const nienKhoaCell = nienKhoaIdx >= 0 ? cells[nienKhoaIdx] : null;
    const nienKhoaKK = nienKhoaCell ? classifyKKInXnh(cells, nienKhoaIdx, S) : { tier: 0 };
    const nienKhoaBlocked = !nienKhoaCell || (nienKhoaCell.triet && (nienKhoaCell.tuan || nienKhoaKK.tier >= 2));
    if (!nienKhoaBlocked) {
      if (nienKhoaIdx === dv.cell || nienKhoaIdx === oppIdx) sc += 4.5;
      else if (nienKhoaIdx >= 0 && tptcIdxSet.has(nienKhoaIdx)) sc += 2.5;
    }

    if (nienKyIdx === dv.cell || nienKyIdx === oppIdx) {
      const nkMit = isNgaIdx(nienKyIdx) && (tptcIdxSet.has(nienLocIdx) || dvKhoaTo === dv.cell || dvKhoaTo === nienKyIdx);
      sc -= nkMit ? 5 : 9;
    } else if (nienKyIdx >= 0 && tptcIdxSet.has(nienKyIdx)) {
      sc -= 4;
    }

    const dongToLocKy = nienLocIdx >= 0 && nienKyIdx >= 0 &&
      (nienLocIdx === nienKyIdx || nienLocIdx === mod12(nienKyIdx + 6)) && tptcIdxSet.has(nienLocIdx);
    const dongToQuyenKhoa = nienQuyenIdx >= 0 && nienKhoaIdx >= 0 &&
      (nienQuyenIdx === nienKhoaIdx || nienQuyenIdx === mod12(nienKhoaIdx + 6)) && tptcIdxSet.has(nienQuyenIdx);
    if (dongToQuyenKhoa) sc += 3;
    if (dongToLocKy) sc -= (isNgaIdx(nienLocIdx) || dvKhoaTo === dv.cell) ? 2 : 5;

    // 3. Dai Van Phi Tu Hoa (Nga vs Tha + Khoa/Nien Loc mitigation)
    const locDest = dvLocTo != null ? cells[dvLocTo] : null;
    const locBlocked = !locDest || locDest.triet || tu[dvLocTo].indexOf(3) >= 0 ||
      (dvLocTo === tatIdx && (tatIdx === nienKyIdx || hasStarAt(locDest, 'Hóa Kỵ')));
    if (dvLocTo != null) {
      if (isNgaIdx(dvLocTo)) {
        let d = locBlocked ? 1.5 : 5.5;
        if (!locBlocked && isDaiTamPhuong(dvLocTo)) d += 2;
        if (!locBlocked && (dvLocTo === nienLocIdx || dvLocTo === menhPhiLoc)) d += 2;
        sc += d;
      } else if (!locBlocked) {
        sc += 2;
      }
    }

    if (dvQuyenTo != null) {
      if (isNgaIdx(dvQuyenTo)) sc += (dvQuyenTo === nienKyIdx ? 1 : 3);
      else sc += (dvQuyenTo === nienKyIdx ? -1.5 : 1);
    }

    const khoaDest = dvKhoaTo != null ? cells[dvKhoaTo] : null;
    const khoaDestKK = khoaDest ? classifyKKInXnh(cells, dvKhoaTo, S) : { tier: 0 };
    const khoaBlocked = !khoaDest || (khoaDest.triet && (khoaDest.tuan || khoaDestKK.tier >= 2));
    if (dvKhoaTo != null && !khoaBlocked) {
      if (isNgaIdx(dvKhoaTo)) sc += (dvKhoaTo === dv.cell ? 5 : 4);
      else sc += 1.5;
    }

    const kyDest = dvKyTo != null ? cells[dvKyTo] : null;
    const kyInNga = isNgaIdx(dvKyTo);
    const kyHasMitigation = (dvKyTo === nienLocIdx) ||
      (!khoaBlocked && (dvKhoaTo === dv.cell || dvKhoaTo === dvKyTo || dvKhoaTo === oppIdx));
    let phanCungKy = false;
    let tuyetMenhKy = false;
    if (dvKyTo != null) {
      if (dvKyTo === oppIdx) {
        phanCungKy = true;
        sc -= (kyInNga && kyHasMitigation) ? 5 : (kyInNga ? 8 : 10.5);
      } else if (dvKyTo === dv.cell) {
        sc -= kyHasMitigation ? 6 : 9;
      } else if (kyInNga) {
        sc -= kyHasMitigation ? 2.5 : 4;
      } else if (vitalSet.has(mod12(dvKyTo + 6))) {
        sc -= kyHasMitigation ? 4.5 : 6.5;
      } else {
        sc -= 2;
      }

      const isOnVitalAxis = [menhIdx, mod12(menhIdx + 6), dv.cell, oppIdx, tatIdx, phucIdx].indexOf(dvKyTo) >= 0;
      const hitNienKy = nienKyIdx >= 0 && (dvKyTo === nienKyIdx || mod12(dvKyTo + 6) === nienKyIdx);
      const hitMenhKy = menhPhiKy >= 0 && (dvKyTo === menhPhiKy || mod12(dvKyTo + 6) === menhPhiKy);
      const destHasSelfKy = tu[dvKyTo].indexOf(3) >= 0;
      if (isOnVitalAxis && ((hitNienKy && hitMenhKy) || ((hitNienKy || hitMenhKy) && (destHasSelfKy || dvKyTo === dv.cell || dvKyTo === oppIdx)))) {
        tuyetMenhKy = true;
        sc -= 8;
      }
    }

    // Loc Nhan Ky Qua (giam nhe khi DV Khoa neo cung DV hoac Nga cung + >=2 Luc Cat)
    let locNhanKyQua = false;
    let locNhanMitigated = false;
    if (dvLocTo != null && locDest) {
      const destKy = phi[dvLocTo] && phi[dvLocTo][3] ? phi[dvLocTo][3].to : null;
      locNhanKyQua = tu[dvLocTo].indexOf(3) >= 0 || dvLocTo === nienKyIdx || dvLocTo === menhPhiKy ||
        (destKy != null && (destKy === dv.cell || destKy === menhIdx || destKy === dvKyTo));
      if (locNhanKyQua) {
        locNhanMitigated = (dvKhoaTo === dv.cell && !khoaBlocked) ||
          (isNgaIdx(dvLocTo) && !khoaBlocked && isNgaIdx(dvKhoaTo) && lucCatCnt >= 2);
        sc -= (dvLocTo === tatIdx && (tatIdx === nienKyIdx || hasStarAt(locDest, 'Hóa Kỵ')))
          ? 8
          : (locNhanMitigated ? 3 : 6.5);
      }
    }

    // Tu Hoa Huong Tam Cat (A/B/C): tinh cac hoa cung DV phi ra doi cung (khop c.huongTam trong tuvi_unified_core.js)
    const htGoodCnt = dvPhi.filter(p => p.to === oppIdx && p.k !== 3).length;
    if (htGoodCnt > 0) sc += Math.min(6, htGoodCnt * 3);

    const score = Math.max(15, Math.min(95, Math.round(sc)));
    const dvScore = Math.round(((score - 52) / 6.5) * 100) / 100;

    // Build phiItems & alerts for HTML + narrative
    const alerts = [];
    const phiItems = dvPhi.map(p => {
      const to = p.to;
      const k = p.k;
      const htmlHits = [];
      if (to != null) {
        if (to === dv.cell) {
          htmlHits.push(`<span class="kt-dv2-tag tag-tu">Tự hóa Ly Tâm ${TYPES[k]} tại chính cung ĐV</span>`);
        } else if (tu[to].length) {
          htmlHits.push(`<span class="kt-dv2-tag tag-tu">Cung đích có Tự hóa Ly Tâm: ${tu[to].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</span>`);
        }
        if (to === oppIdx) {
          htmlHits.push(`<span class="kt-dv2-tag tag-ht">Phi vào đối cung ĐV (Hướng tâm về Đại Mệnh)</span>`);
        } else if (ht[to].length) {
          htmlHits.push(`<span class="kt-dv2-tag tag-ht">Cung đích có Hướng Tâm nhập vào: ${ht[to].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</span>`);
        }
        if (nienAt[to].length) {
          htmlHits.push(`Trùng <b>Niên ${nienAt[to].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</b>`);
        }
        if (nienAt[opp(to)].length) {
          htmlHits.push(`Xung <b>Niên ${nienAt[opp(to)].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</b> (tại ${cungOf(opp(to))})`);
        }
        if (menhAt[to].length) {
          htmlHits.push(`Trùng <b>Mệnh phi ${menhAt[to].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</b>`);
        }
        if (menhAt[opp(to)].length) {
          htmlHits.push(`Xung <b>Mệnh phi ${menhAt[opp(to)].map(x => `<span class="kt-b kt-b-${CODES[x]}">Hóa ${TYPES[x]}</span>`).join(' ')}</b>`);
        }
      }
      return { k, star: p.star, to, htmlHits };
    });

    if (phanCungKy) {
      alerts.push({
        cls: kyHasMitigation ? 'alert-warn' : 'alert-ky',
        title: kyHasMitigation
          ? '<span class="vqv-star-ref">⚖️ Lộc Kỵ Giao Hội (Có Hóa Khoa/Niên Lộc tiết giảm)</span><span class="vqv-plain-only">⚖️ Áp lực có điểm tựa hóa giải</span>'
          : '<span class="vqv-star-ref">⚠️ Phản Cung Kỵ</span><span class="vqv-plain-only">⚠️ Lưu ý va chạm trực diện</span>',
        text: kyHasMitigation
          ? `<span class="vqv-star-ref">ĐV Kỵ nhập đối cung (${cungOf(dvKyTo)} · ${CHI[dvKyTo]}) gặp lực Khoa/Lộc nâng đỡ: </span><span class="vqv-plain-only">Áp lực ở mảng ${INFO[cungOf(dvKyTo)][0]} có yếu tố nâng đỡ đi kèm: </span>biến áp lực thành động lực điều chỉnh, tránh nóng vội.`
          : `<span class="vqv-star-ref">ĐV Kỵ nhập đối cung (${cungOf(dvKyTo)} · ${CHI[dvKyTo]}) xung thẳng về cung Đại Mệnh: </span><span class="vqv-plain-only">Áp lực từ mảng ${INFO[cungOf(dvKyTo)][0]} dội thẳng vào nhịp sống giai đoạn này: </span>giữ bình tĩnh và tránh đối đầu trực diện.`
      });
    }
    if (tuyetMenhKy) {
      alerts.push({
        cls: 'alert-danger',
        title: '<span class="vqv-star-ref">🚨 Tuyệt Mệnh Kỵ (Đa tầng Kỵ xung phá)</span><span class="vqv-plain-only">🚨 Điểm thử thách trọng yếu cần giữ an toàn</span>',
        text: `<span class="vqv-star-ref">ĐV Kỵ tại ${cungOf(dvKyTo)} (${CHI[dvKyTo]}) kích hoạt đa tầng Kỵ trên trục trọng yếu: </span><span class="vqv-plain-only">Nhiều áp lực hội tụ quanh mảng ${INFO[cungOf(dvKyTo)][0]}: </span>ưu tiên giữ sức khỏe, tài sản và tránh mạo hiểm.`
      });
    }
    if (locNhanKyQua) {
      const destKy = phi[dvLocTo] && phi[dvLocTo][3] ? phi[dvLocTo][3].to : null;
      const reason = tu[dvLocTo].indexOf(3) >= 0
        ? `ĐV Lộc nhập ${cungOf(dvLocTo)} có Tự Kỵ`
        : (dvLocTo === nienKyIdx ? `ĐV Lộc nhập nơi có Niên Kỵ (${cungOf(dvLocTo)})` : `Cung nhận ĐV Lộc (${cungOf(dvLocTo)}) phi Kỵ hồi ${cungOf(destKy)}`);
      alerts.push({
        cls: 'alert-warn',
        title: locNhanMitigated
          ? '<span class="vqv-star-ref">⚡ Lộc Nhân Kỵ Quả (Đã có Hóa Khoa hóa giải phần lớn)</span><span class="vqv-plain-only">⚡ Cơ hội đi kèm điều kiện kỷ luật</span>'
          : '<span class="vqv-star-ref">⚡ Lộc Nhân Kỵ Quả</span><span class="vqv-plain-only">⚡ Cơ hội ban đầu dễ kéo theo ràng buộc</span>',
        text: locNhanMitigated
          ? `<span class="vqv-star-ref">${reason}, nhưng có Hóa Khoa nâng đỡ nên </span><span class="vqv-plain-only">Cơ hội ở mảng ${INFO[cungOf(dvLocTo)][0]} có chút vướng bận nhưng có điểm tựa xử lý nên </span>vẫn thu thành quả tốt khi giữ kỷ luật tài chính.`
          : `<span class="vqv-star-ref">${reason}: </span><span class="vqv-plain-only">Cơ hội ở mảng ${INFO[cungOf(dvLocTo)][0]} </span>ban đầu thuận lợi nhưng dễ kéo theo ràng buộc về sau, cần chốt thành quả sớm.`
      });
    }

    if (dvKKInfo.isAssetPhanViKy && ['Điền Trạch', 'Tài Bạch', 'Mệnh', 'Quan Lộc'].indexOf(dvCungTT) >= 0) {
      alerts.push({
        cls: 'alert-warn',
        isPositivePVK: true,
        title: '<span class="vqv-star-ref">🏛️ Phản Vi Kỳ Cách (Tam Không Đắc Song Lộc + Hóa Khoa)</span><span class="vqv-plain-only">🏛️ Vượt vất vả ban đầu để tụ tài sản lớn</span>',
        text: `<span class="vqv-star-ref">Đại Vận ${dvCungTT} hội Tam Không đắc Song Lộc${dvKKInfo.songLocMode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc Nhị hợp)' : ''} kèm Hóa Khoa chế sát: </span><span class="vqv-plain-only">Tuy khởi đầu mua nhà đất hoặc xoay vốn vất vả, dễ mua bán sửa chữa nhiều lần nhưng </span>biết tận dụng đòn bẩy ngân hàng có tính toán chặt chẽ và tiết chế rủi ro nên kết quả có lợi.`
      });
    } else if (dvKKInfo.tier === 3) {
      alerts.push({
        cls: 'alert-danger',
        title: '<span class="vqv-star-ref">🚨 Không Kiếp Tầng 3 (+ Sát + Hao + Kỵ/Hình — Xấu Nhất)</span><span class="vqv-plain-only">🚨 Cảnh báo rủi ro pháp lý rất nặng</span>',
        text: `<span class="vqv-star-ref">Đại Vận ${dvCungTT} hội Không Kiếp kèm Lục sát (${dvKKInfo.otherSatStars.join(', ')}) + Hao Bại + ${dvKKInfo.kyHinhStars.join('/')}: </span><span class="vqv-plain-only">Giai đoạn này hội nhiều áp lực biến động và rủi ro giấy tờ: </span>tuyệt đối tránh bất chấp làm liều, lách luật hoặc ký kết mập mờ dễ vướng vi phạm pháp luật.`
      });
    } else if (dvKKInfo.tier === 2) {
      alerts.push({
        cls: 'alert-ky',
        title: '<span class="vqv-star-ref">⚠️ Không Kiếp Tầng 2 (+ Lục Sát + Hao Bại)</span><span class="vqv-plain-only">⚠️ Áp lực hao tán dòng tiền</span>',
        text: `<span class="vqv-star-ref">Đại Vận ${dvCungTT} có Không Kiếp tụ Lục sát (${dvKKInfo.otherSatStars.join(', ')}) + Hao Bại (${dvKKInfo.haoBaiStars.join(', ')}): </span><span class="vqv-plain-only">Dễ biến động mạnh và hao tán vốn: </span>tránh đầu cơ nóng, luôn giữ quỹ dự phòng chặt.`
      });
    } else if (dvKKInfo.tier === 1 && dvKKInfo.hasKKLocal) {
      const dungDVHint = dvCungTT === 'Điền Trạch'
        ? 'vay tiền ngân hàng mua nhà, mua đất (đòn bẩy BĐS có kiểm soát)'
        : (dvCungTT === 'Tài Bạch' ? 'vay ngân hàng để vay đầu tư xoay vốn hiệu quả' : 'huy động vốn vay ngân hàng (Tài vay đầu tư, Điền vay mua nhà đất)');
      alerts.push({
        cls: 'alert-warn',
        title: '<span class="vqv-star-ref">💡 Không Kiếp Tầng 1 Đơn Thuần (Dụng Không Kiếp)</span><span class="vqv-plain-only">💡 Vượt vất vả ban đầu để tạo đòn bẩy vốn</span>',
        text: `<span class="vqv-star-ref">Đại Vận ${dvCungTT} có Không Kiếp đơn thuần (chưa tụ Lục sát + Hao Bại hay Kỵ/Hình): </span><span class="vqv-plain-only">Không hẳn là xấu — </span>thuở ban đầu làm việc gì cũng vất vả, tiền kiếm ra phải đổ mồ hôi mới bền; nếu quản lý dòng vốn tốt thì dễ ${dungDVHint}.`
      });
    }

    let levelLabel = 'Bình Hòa · Biến Động Có Lực';
    let levelCls = 'kt-dv2-binh';
    let statusCls = 'kt-dv2-st-binh';
    let levelIcon = '⚖️';
    if (score >= 70) {
      levelLabel = 'Cát Thuận · Vượng Lộc';
      levelCls = 'kt-dv2-loc';
      statusCls = 'kt-dv2-st-loc';
      levelIcon = '🟢';
    } else if (score < 52) {
      levelLabel = 'Hung / Kỵ Phá Cần Phòng';
      levelCls = 'kt-dv2-ky';
      statusCls = 'kt-dv2-st-ky';
      levelIcon = '🔴';
    }

    return {
      dv, dvOrder, isCur, dvCanChi, dvCungTT, dvPhi, dvLocTo, dvKyTo,
      dvLset, dvKset, score, dvScore, alerts, phiItems, levelLabel, levelCls, statusCls, levelIcon
    };
  }

  // Tinh diem va luu nien cho 1 nam cu the trong Dai Van (thuan tuy)
  function evaluateKTYearInDV(ctx, dvData, y) {
    const { S, TB, cungOf, nga, ageOf, thByChi, nienAt, menhAt, tu } = ctx;
    const { dvLocTo, dvKyTo, dvLset, dvKset } = dvData;
    const age = ageOf(y);
    const nyc = mod10(y - 4);
    const nyz = mod12(y - 4);
    const thIdx = thByChi[CHI[nyz].toUpperCase()];
    const lnPhi = (TB[nyc] || []).map((st, k) => ({
      k,
      star: st,
      to: (S.W && S.W[st] != null) ? S.W[st] : null
    }));

    // Kiem tra Tam Khong / Triet chan cuu giai tai cung (chi chan cung khi Triet + KK Tang 2/3 hoac Tuan+Triet)
    const hasTamKhongBlockAt = idx => {
      const c = S.cells[idx];
      if (!c || !Array.isArray(c.stars)) return false;
      const hasTuan = c.stars.indexOf('Tuần') >= 0;
      const hasTriet = c.stars.indexOf('Triệt') >= 0;
      const kkAt = classifyKKInXnh(S.cells, idx, S);
      return (hasTuan && hasTriet) || (hasTriet && kkAt.tier >= 2);
    };

    let yrScore = 0;
    const yrNotes = [];
    const lnDetails = lnPhi.map(lp => {
      const to = lp.to;
      const inter = [];
      if (to != null) {
        const rescueBlocked = (lp.k === 2) && hasTamKhongBlockAt(to);
        if (to === dvLocTo) {
          inter.push(lp.k === 0 ? 'Trùng ĐV Lộc (Song Lộc)' : lp.k === 3 ? 'LN Kỵ phá ĐV Lộc' : 'Gặp ĐV Lộc');
          yrScore += (lp.k === 0 ? 2 : lp.k === 3 ? -1.5 : (rescueBlocked ? 0 : 0.5));
        }
        if (to === dvKyTo) {
          inter.push(lp.k === 3 ? 'Trùng ĐV Kỵ (Song Kỵ)' : lp.k === 0 ? 'LN Lộc nhập ĐV Kỵ' : 'Chạm ĐV Kỵ');
          yrScore += (lp.k === 3 ? -2.5 : lp.k === 0 ? -0.5 : (rescueBlocked ? -0.5 : -0.3));
        }
        if (nienAt[to].length) {
          inter.push(`Gặp Niên ${nienAt[to].map(x => CODES[x]).join(',')}`);
          if (lp.k === 0 && nienAt[to].indexOf(0) >= 0) yrScore += 1.5;
          if (lp.k === 3 && nienAt[to].indexOf(3) >= 0) yrScore -= 2.0;
        }
        if (menhAt[to].length) {
          inter.push(`Gặp Mệnh phi ${menhAt[to].map(x => CODES[x]).join(',')}`);
          if (lp.k === 3 && menhAt[to].indexOf(3) >= 0) yrScore -= 1.5;
        }
        if (tu[to].length) {
          inter.push(`Tại cung Tự ${tu[to].map(x => CODES[x]).join(',')}`);
        }
        if (lp.k === 0) yrScore += nga(to) ? 0.8 : 0.3;
        if (lp.k === 2 && !rescueBlocked) yrScore += nga(to) ? 0.4 : 0.15;
        if (lp.k === 3) yrScore -= nga(to) ? 0.9 : 0.4;
      }
      return { lp, inter };
    });

    // Kiem tra Tam Diem cua Dai Van kich hoat cung Luu Nien / Tieu Han & xung dot Tieu Han - Dai Van
    dvLset.forEach(tg => {
      if (nyz === tg.p) { yrScore += tg.w * 0.6; yrNotes.push(`Cung Lưu Niên (${CHI[nyz]}) chạm ${tg.lb} của ĐV Lộc`); }
      if (thIdx != null && thIdx === tg.p) { yrScore += tg.w * 0.5; yrNotes.push(`Cung Tiểu Hạn (${CHI[thIdx]}) chạm ${tg.lb} của ĐV Lộc`); }
    });
    dvKset.forEach(tg => {
      if (nyz === tg.p) { yrScore -= tg.w * 0.7; yrNotes.push(`Cung Lưu Niên (${CHI[nyz]}) chạm ${tg.lb} của ĐV Kỵ`); }
      if (thIdx != null && thIdx === tg.p) { yrScore -= tg.w * 0.5; yrNotes.push(`Cung Tiểu Hạn (${CHI[thIdx]}) chạm ${tg.lb} của ĐV Kỵ`); }
    });
    if (thIdx != null && (thIdx === dvData.dv.cell || thIdx === opp(dvData.dv.cell))) {
      const isTrg = thIdx === dvData.dv.cell;
      const thBlocked = hasTamKhongBlockAt(thIdx) || hasTamKhongBlockAt(dvData.dv.cell);
      const hasKyAxis = (dvKyTo === thIdx || dvKyTo === opp(thIdx) || dvKyTo === dvData.dv.cell || nienAt[thIdx].indexOf(3) >= 0);
      if (hasKyAxis || thBlocked) {
        yrScore -= isTrg ? 1.2 : 0.85;
        yrNotes.push(`Tiểu Hạn (${CHI[thIdx]}) ${isTrg ? 'trùng' : 'xung'} Đại Vận kèm Kỵ/Tam Không → tăng rủi ro biến động`);
      } else if (dvLocTo === thIdx || dvLocTo === dvData.dv.cell) {
        yrScore += isTrg ? 0.9 : 0.6;
      }
    }

    let yrBadge = '⚪ Bình Hòa';
    let yrCls = 'yr-binh';
    if (yrScore >= 1.5) { yrBadge = '🟢 Vượng Lộc'; yrCls = 'yr-loc'; }
    else if (yrScore <= -1.5) { yrBadge = '🔴 Kỵ Phá'; yrCls = 'yr-ky'; }
    else if (yrNotes.length >= 2) { yrBadge = '🟡 Biến Động'; yrCls = 'yr-mix'; }

    const lnLocTo = lnPhi[0] ? lnPhi[0].to : null;
    const lnKyTo = lnPhi[3] ? lnPhi[3].to : null;

    return {
      y, age, nyc, nyz, thIdx, lnPhi, lnDetails, yrScore, yrNotes,
      yrBadge, yrCls, lnLocTo, lnKyTo
    };
  }

  function buildKTDaiVanHtml(inputS) {
    const S = (inputS && Array.isArray(inputS.cells) && inputS.cells.length === 12)
      ? inputS
      : extractKTStateFromDOM();

    if (!S || !Array.isArray(S.cells) || S.cells.length !== 12 || S.yc == null || S.yc < 0) {
      return '<div class="kt-dv2-empty">Đang chờ dữ liệu lá số để tính 12 Đại Vận Khâm Thiên Tứ Hóa…</div>';
    }

    const ctx = computeKTContext(S);
    if (!ctx.dvs.length) {
      return '<div class="kt-dv2-empty">Không tìm thấy mốc tuổi Đại Vận trên 12 cung lá số.</div>';
    }

    const { canOf, cungOf, dvCungOf, lnCungOf, nga, nienCell, dvs } = ctx;
    const tagNT = i => (i == null ? '' : `<span class="kt-dv2-nt ${nga(i) ? 'is-nga' : 'is-tha'}">${nga(i) ? 'Tự chủ' : 'Đối ngoại'}</span>`);
    const B = k => `<span class="kt-b kt-b-${CODES[k]}">Hóa ${TYPES[k]}</span>`;

    const itemsHtml = dvs.map((dv, dvOrder) => {
      const dvData = evaluateKTDaiVan(ctx, dv, dvOrder);
      const {
        isCur, dvCanChi, dvCungTT, dvLocTo, dvKyTo, dvLset, dvKset,
        alerts, phiItems, levelLabel, levelCls, statusCls, levelIcon
      } = dvData;

      // 1) Render danh sach Phi 4 Hoa Dai Van
      const phiLines = phiItems.map(item =>
        `<li>ĐV ${B(item.k)} (<b>${esc(item.star)}</b>) → ${item.to == null ? '—' : `<b>${cungOf(item.to)}</b> (${CHI[item.to]}) ${tagNT(item.to)} · <b>${dvCungOf(dv.cell, item.to)}</b>`}` +
        `${item.htmlHits.length ? `<div class="kt-dv2-subhit">${item.htmlHits.join(' · ')}</div>` : ''}</li>`
      );

      // 2) Nhat Luc Tam Diem cua Dai Van
      const tdNotes = [];
      if (dvLocTo != null) {
        const lHits = [];
        dvLset.forEach(x => {
          if (x.p === dv.cell) lHits.push(`trùng cung ĐV [${x.lb}]`);
          if (x.p === S.menhIdx) lHits.push(`trùng Mệnh gốc [${x.lb}]`);
          if (x.p === nienCell[0]) lHits.push(`chạm Niên Lộc [${x.lb}]`);
        });
        tdNotes.push(`${B(0)} Tam Điểm ĐV Lộc: <b>${dvLset.map(x => `${cungOf(x.p)} (${CHI[x.p]})`).join(' / ')}</b>${lHits.length ? ' → <i>' + lHits.join(', ') + '</i>' : ''}`);
      }
      if (dvKyTo != null) {
        const kHits = [];
        dvKset.forEach(x => {
          if (x.p === dv.cell) kHits.push(`trùng cung ĐV [${x.lb}]`);
          if (x.p === S.menhIdx) kHits.push(`trùng Mệnh gốc [${x.lb}]`);
          if (x.p === nienCell[3]) kHits.push(`chạm Niên Kỵ [${x.lb}]`);
        });
        tdNotes.push(`${B(3)} Tam Điểm ĐV Kỵ: <b>${dvKset.map(x => `${cungOf(x.p)} (${CHI[x.p]})`).join(' / ')}</b>${kHits.length ? ' → <i>' + kHits.join(', ') + '</i>' : ''}`);
      }

      // 3) Chuyen 12 chuc danh Dai Van
      const roleChips = CUNG.map((cname, t) => {
        const cellIdx = mod12(dv.cell + t);
        return `<div class="kt-dv2-role-chip"><span><b>Đại ${cname}</b></span><small>${cungOf(cellIdx)} · ${CAN[canOf(cellIdx)]} ${CHI[cellIdx]}</small></div>`;
      }).join('');

      // 4) 10 nam Luu Nien / Tieu Van ben trong Dai Van
      const yearItemsHtml = [];
      for (let y = dv.y0; y <= dv.y1; y++) {
        const yr = evaluateKTYearInDV(ctx, dvData, y);
        const { age, nyc, nyz, thIdx, lnDetails, yrNotes, yrBadge, yrCls, lnLocTo, lnKyTo } = yr;
        const isNow = y === S.nx;

        const lnLines = lnDetails.map(d => {
          const lp = d.lp;
          const to = lp.to;
          if (to == null) return `<li>LN ${B(lp.k)} (${esc(lp.star)}) → —</li>`;
          const t1 = cungOf(to);
          const t2 = dvCungOf(dv.cell, to);
          const t3 = lnCungOf(nyz, to);
          const layers = `<span class="kt-dv2-layer">TT: <b>${t1}</b> ↔ ĐV: <b>${t2}</b> ↔ LN: <b>${t3}</b></span>`;
          return `<li>LN ${B(lp.k)} (<b>${esc(lp.star)}</b>) → <b>${CHI[to]}</b> ${tagNT(to)} · ${layers}${d.inter.length ? `<div class="kt-dv2-subhit">${d.inter.join(' · ')}</div>` : ''}</li>`;
        });

        const lnLocBrief = lnLocTo != null ? `${cungOf(lnLocTo)}/${dvCungOf(dv.cell, lnLocTo)}` : '—';
        const lnKyBrief = lnKyTo != null ? `${cungOf(lnKyTo)}/${dvCungOf(dv.cell, lnKyTo)}` : '—';
        const thTxt = thIdx != null
          ? `${CHI[thIdx]} (${cungOf(thIdx)} · ${dvCungOf(dv.cell, thIdx)})`
          : 'Không có trên bàn cờ';

        const yrExplain = `<span class="vqv-star-ref">Năm ${y} (${CAN[nyc]} ${CHI[nyz]}), Lưu Niên đóng tại <b>${cungOf(nyz)}</b> Tiên thiên (<b>${dvCungOf(dv.cell, nyz)}</b>), Tiểu Hạn tại <b>${thTxt}</b>. ` +
          (lnLocTo != null ? `Lưu Lộc dẫn nguồn lợi về <b>${cungOf(lnLocTo)}</b> (${INFO[cungOf(lnLocTo)][0]}); ` : '') +
          (lnKyTo != null ? `Lưu Kỵ nhắc giữ trọng tâm phòng ngừa ở <b>${cungOf(lnKyTo)}</b> (${INFO[cungOf(lnKyTo)][0]}).` : '') +
          (yrNotes.length ? ` Kích hoạt Tam Điểm ĐV: ${yrNotes.join('; ')}.` : '') +
          `</span><span class="vqv-plain-only">Năm ${y} xoay quanh mảng <b>${INFO[cungOf(nyz)][0]}</b>. ` +
          (lnLocTo != null ? `Cơ hội thuận lợi mở ra ở phương diện <b>${INFO[cungOf(lnLocTo)][0]}</b> (${INFO[cungOf(lnLocTo)][1]}); ` : '') +
          (lnKyTo != null ? `cần giữ trọng tâm phòng ngừa rủi ro ở phương diện <b>${INFO[cungOf(lnKyTo)][0]}</b> (${INFO[cungOf(lnKyTo)][2]}).` : '') +
          `</span>`;

        yearItemsHtml.push(`
          <div class="kt-dv2-yr-item ${yrCls}${isNow ? ' kt-dv2-yr-now' : ''}">
            <button type="button" class="kt-dv2-yr-head">
              <span class="kt-dv2-yr-title">
                <b>${y} <span class="vqv-star-ref">(${CAN[nyc]} ${CHI[nyz]})</span></b> · ${age} tuổi<span class="vqv-star-ref"> ÂL</span>
                ${isNow ? '<span class="kt-now">NĂM ĐANG XEM</span>' : ''}
              </span>
              <span class="kt-dv2-yr-meta">
                <span class="vqv-star-ref">LN: <b>${CHI[nyz]}</b> (${cungOf(nyz)})</span>
                <span class="vqv-star-ref">TH: <b>${thIdx != null ? CHI[thIdx] : '—'}</b></span>
                <span class="kt-dv2-yr-pill ${yrCls}">${yrBadge}</span>
                <span class="kt-dv2-yr-chev">▾</span>
              </span>
            </button>
            <div class="kt-dv2-yr-body">
              <div class="kt-dv2-yr-summary-line vqv-star-row">
                <span><b>Điệp cung Lưu Niên (${CHI[nyz]}):</b> TT <b>${cungOf(nyz)}</b> ↔ <b>${dvCungOf(dv.cell, nyz)}</b> ↔ <b>Lưu Mệnh</b></span>
                <span><b>Tiểu Hạn:</b> ${thTxt}</span>
                <span><b>Nhanh:</b> LN Lộc → ${lnLocBrief} · LN Kỵ → ${lnKyBrief}</span>
              </div>
              <ul class="kt-dv2-ul vqv-star-row">${lnLines.join('')}</ul>
              ${yrNotes.length ? `<div class="kt-dv2-td-box vqv-star-row"><b>Tam Điểm ĐV kích hoạt năm ${y}:</b> ${yrNotes.join(' · ')}</div>` : ''}
              <div class="kt-kl kt-dv2-kl">👉 <b>Giải nghĩa năm ${y}:</b> ${yrExplain}</div>
            </div>
          </div>
        `);
      }

      // 5) Luan giai tong quan Dai Van (chu xanh #1565C0)
      const dvLocName = dvLocTo != null ? `${cungOf(dvLocTo)} (${dvCungOf(dv.cell, dvLocTo)})` : '—';
      const dvKyName = dvKyTo != null ? `${cungOf(dvKyTo)} (${dvCungOf(dv.cell, dvKyTo)})` : '—';
      const dvExplain = `<span class="vqv-star-ref">Đại vận ${dvOrder + 1} (${dv.h0}–${dv.h1} tuổi, ${dv.y0}–${dv.y1}) đóng tại <b>${dvCungTT}</b> (${dvCanChi} · ${nga(dv.cell) ? 'nội tại tự chủ' : 'môi trường đối tác'}), định hướng trọng tâm 10 năm về ${INFO[dvCungTT][0]}. ` +
        `ĐV Lộc mở cơ hội lớn nhất tại <b>${dvLocName}</b> (${dvLocTo != null ? INFO[cungOf(dvLocTo)][1] : ''}); ` +
        `trong khi ĐV Kỵ đặt áp lực/nhiệm vụ trọng tâm tại <b>${dvKyName}</b> (${dvKyTo != null ? INFO[cungOf(dvKyTo)][2] : ''}). ` +
        `Tổng hợp mức độ: <b>${levelLabel}</b>.</span>` +
        `<span class="vqv-plain-only">Giai đoạn ${dv.h0}–${dv.h1} tuổi (${dv.y0}–${dv.y1}) xoay quanh chủ đề <b>${INFO[dvCungTT][0]}</b> (${nga(dv.cell) ? 'thiên về tự chủ quyết định' : 'gắn nhiều với đối tác và hoàn cảnh ngoài'}). ` +
        (dvLocTo != null ? `Cơ hội lớn nhất mở ra ở mảng <b>${INFO[cungOf(dvLocTo)][0]}</b> (${INFO[cungOf(dvLocTo)][1]}); ` : '') +
        (dvKyTo != null ? `trọng tâm rèn giũa và áp lực nằm ở mảng <b>${INFO[cungOf(dvKyTo)][0]}</b> (${INFO[cungOf(dvKyTo)][2]}). ` : '') +
        `Đánh giá chung: <b>${levelLabel}</b>.</span>`;

      return `
        <div class="kt-dv2-item ${levelCls}${isCur ? ' kt-dv2-cur' : ''}" data-kt-dv="${dv.cell}">
          <button type="button" class="kt-dv2-head">
            <span class="kt-dv2-head-main">
              <span class="kt-dv2-age"><span class="vqv-star-ref">ĐV ${dvOrder + 1}: </span><span class="vqv-plain-only">Giai đoạn </span>${dv.h0}–${dv.h1} tuổi (${dv.y0}–${dv.y1})</span>
              <span class="kt-dv2-cung"><span class="vqv-star-ref">Cung ${dvCanChi} · <b>${dvCungTT}</b> (${nga(dv.cell) ? 'Tự chủ' : 'Đối ngoại'})</span><span class="vqv-plain-only">Trọng tâm: <b>${INFO[dvCungTT][0]}</b> (${nga(dv.cell) ? 'tự chủ' : 'đối ngoại'})</span></span>
              ${isCur ? '<span class="kt-now">ĐANG HÀNH VẬN</span>' : ''}
            </span>
            <span class="kt-dv2-head-right">
              <span class="kt-dv2-status ${statusCls}">${levelIcon} ${levelLabel}</span>
              <span class="kt-dv2-chev">▾</span>
            </span>
          </button>
          <div class="kt-dv2-body">
            <div class="kt-dv2-sec vqv-star-row">
              <div class="kt-dv2-sec-t">1. Chuyển 12 chức danh Đại Vận (tại ${dvCanChi} · ${dvCungTT})</div>
              <div class="kt-dv2-roles">${roleChips}</div>
            </div>

            <div class="kt-dv2-sec">
              <div class="kt-dv2-sec-t vqv-star-row">2. Phi 4 Hóa Đại Vận (${dvCanChi}) &amp; Giao hội Tiên Thiên</div>
              <ul class="kt-dv2-ul vqv-star-row">${phiLines.join('')}</ul>
              ${tdNotes.length ? `<div class="kt-dv2-td-box vqv-star-row"><b>Nhất Lục Tam Điểm Đại Vận:</b><br>${tdNotes.join('<br>')}</div>` : ''}
              ${alerts.map(a => `<div class="kt-dv2-alert ${a.cls}"><b>${a.title}:</b> ${a.text}</div>`).join('')}
            </div>

            <div class="kt-kl kt-dv2-kl">👉 <b>Tổng kết giai đoạn ${dv.h0}–${dv.h1} tuổi:</b> ${dvExplain}</div>

            <div class="kt-dv2-sec" style="margin-top:10px">
              <div class="kt-dv2-sec-t">3. Chi tiết 10 năm <span class="vqv-star-ref">Lưu Niên &amp; Tiểu Vận </span>(${dv.y0}–${dv.y1}) — nhấp từng năm để xem chi tiết</div>
              <div class="kt-dv2-yr-list">${yearItemsHtml.join('')}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="kt-dv2-wrap">
        <div class="kt-dv2-intro">
          <b>⏳ Bảng Tính 12 Giai Đoạn Vận Hạn <span class="vqv-star-ref">(Khâm Thiên Tứ Hóa)</span></b> <span class="vqv-star-ref">(Can năm: <b>${CAN[S.yc]}</b> · </span><span class="vqv-plain-only">(</span>Năm xem: <b>${S.nx}</b> · <b>${S.tuoi} tuổi</b><span class="vqv-star-ref"> ÂL</span>). Nhấp vào từng giai đoạn để mở chi tiết từng năm.
        </div>
        <div class="kt-dv2-list">${itemsHtml}</div>
      </div>
    `;
  }

  // Expose ngay Phan A cho Muc 8 (#tv-khamthien-panel) va Muc 11 (#xnh-wrap)
  if (typeof window !== 'undefined') {
    window.__KT_buildDaiVanHtml = buildKTDaiVanHtml;
  }

  // ===== 3B. PURE EVALUATOR KHAM THIEN TU HOA & 3 TRUONG PHAI (0..100) =====
  // Ham ho tro loai bo HTML tag neu can lay van ban thuan tieng Viet
  function stripTags(str) {
    return String(str || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  // Tinh diem nam Khâm Thiên Tứ Hóa thuan tuy cho (R, viewYear)
  function evalKTYear(R, viewYear) {
    let S = (R && Array.isArray(R.cells) && R.cells.length === 12)
      ? buildKTStateFromR(R, viewYear)
      : null;

    if (!S) {
      S = extractKTStateFromDOM();
      if (S && viewYear != null && !isNaN(+viewYear)) {
        const targetY = +viewYear;
        S.tuoi = (S.tuoi || 0) + (targetY - (S.nx || targetY));
        S.nx = targetY;
      }
    }

    const emptyPalaces = Array.from({ length: 12 }, (_, idx) => ({
      idx,
      cungKey: CUNG[idx],
      score: 58,
      hits: [],
      notes: []
    }));

    if (!S || !Array.isArray(S.cells) || S.cells.length !== 12 || S.yc == null || S.yc < 0) {
      return {
        school: 'kt',
        name: 'Khâm Thiên Tứ Hóa',
        rawDvScore: 0,
        rawYrScore: 0,
        score: 58,
        label: 'Bình Hòa',
        dvLabel: 'Chưa đủ dữ liệu Đại Vận',
        yearChi: '',
        age: 0,
        thCung: '',
        lnCung: '',
        alerts: [],
        pros: ['Chưa đủ dữ liệu lá số để luận chi tiết Khâm Thiên Tứ Hóa.'],
        cons: ['Vui lòng nhập đầy đủ ngày giờ sinh để kích hoạt phân tích Tứ Hóa.'],
        summary: 'Chưa đủ dữ liệu lá số cho Khâm Thiên Tứ Hóa.',
        perPalace: emptyPalaces
      };
    }

    const ctx = computeKTContext(S);
    if (!ctx.dvs.length) {
      return {
        school: 'kt',
        name: 'Khâm Thiên Tứ Hóa',
        rawDvScore: 0,
        rawYrScore: 0,
        score: 58,
        label: 'Bình Hòa',
        dvLabel: 'Chưa tìm thấy Đại Vận',
        yearChi: `${canY(S.nx)} ${chiY(S.nx)}`,
        age: S.tuoi || 0,
        thCung: '',
        lnCung: '',
        alerts: [],
        pros: ['Cần mốc tuổi Đại Vận trên lá số để chấm Tứ Hóa theo năm.'],
        cons: ['Chưa xác định được cung Đại Vận hiện hành.'],
        summary: 'Không tìm thấy mốc tuổi Đại Vận trên 12 cung lá số.',
        perPalace: emptyPalaces
      };
    }

    // Chon Dai Van ung voi tuoi Am lich nam xem (fallback dau/cuoi neu ngoai khung)
    let dvOrder = ctx.dvs.findIndex(d => S.tuoi >= d.h0 && S.tuoi <= d.h1);
    if (dvOrder < 0) {
      dvOrder = S.tuoi < ctx.dvs[0].h0 ? 0 : ctx.dvs.length - 1;
    }
    const dv = ctx.dvs[dvOrder];
    const dvData = evaluateKTDaiVan(ctx, dv, dvOrder);
    const yrData = evaluateKTYearInDV(ctx, dvData, S.nx);

    const { cungOf, dvCungOf, nga, nienCell, tu, ht, nienAt } = ctx;
    const { dvScore, dvPhi, dvLocTo, dvKyTo, dvLset, dvKset, dvCungTT, dvCanChi, alerts } = dvData;
    const { nyc, nyz, thIdx, lnPhi, yrScore, yrNotes, lnLocTo, lnKyTo, age } = yrData;

    // Chuan hoa diem tho (yrScore + 0.3 * dvScore) ve thang [15, 95]
    const score = Math.round(Math.max(15, Math.min(95, 58 + (yrScore + 0.3 * dvScore) * 6.5)));
    let label = 'Bình Hòa';
    if (score >= 70 || yrScore >= 1.5) label = 'Vượng Lộc · Cát Thuận';
    else if (score <= 45 || yrScore <= -1.5) label = 'Kỵ Phá · Cần Phòng';
    else if (yrNotes.length >= 2) label = 'Biến Động';

    // Tinh diem chi tiet tung cung 0..11 dua tren lnPhi, dvPhi, tamDiem va tuHoa
    const perPalace = [];
    for (let i = 0; i < 12; i++) {
      let delta = 0;
      const hits = [];
      const notes = [];
      const cungKey = (S.cells[i] && S.cells[i].cungKey) || cungOf(i);

      // 1) Luu Nien Phi 4 Hoa nhap cung
      lnPhi.forEach(lp => {
        if (lp.to !== i) return;
        if (lp.k === 0) {
          delta += 11 + (i === dvLocTo ? 4 : 0) - (i === dvKyTo ? 4 : 0);
          hits.push(`LN Lộc (${lp.star})`);
          notes.push(`Lưu Niên Hóa Lộc (${lp.star}) bay vào cung ${cungKey}, kích hoạt cơ hội và sinh khí mới trong năm${i === dvLocTo ? ' (Song Lộc hội tụ)' : ''}.`);
        } else if (lp.k === 1) {
          delta += 6;
          hits.push(`LN Quyền (${lp.star})`);
          notes.push(`Lưu Niên Hóa Quyền (${lp.star}) nhập cung ${cungKey}, tăng tính chủ động và khả năng quyết đoán.`);
        } else if (lp.k === 2) {
          delta += 5;
          hits.push(`LN Khoa (${lp.star})`);
          notes.push(`Lưu Niên Hóa Khoa (${lp.star}) chiếu vào cung ${cungKey}, giúp hóa giải bớt trắc trở và giữ sự minh bạch.`);
        } else if (lp.k === 3) {
          delta -= 13 + (i === dvKyTo ? 6 : 0) + (nienAt[i].indexOf(3) >= 0 ? 4 : 0);
          hits.push(`LN Kỵ (${lp.star})`);
          notes.push(`Lưu Niên Hóa Kỵ (${lp.star}) nhập cung ${cungKey}, dễ phát sinh vướng bận hoặc áp lực cần xử lý thận trọng${i === dvKyTo ? ' (trùng Đại Vận Kỵ)' : ''}.`);
        }
      });

      // 2) Dai Van Phi 4 Hoa tai cung
      dvPhi.forEach(p => {
        if (p.to !== i) return;
        if (p.k === 0) {
          delta += 6;
          hits.push(`ĐV Lộc (${p.star})`);
          notes.push(`Đại Vận Hóa Lộc (${p.star}) đóng nền tại ${cungKey}, tạo hậu thuẫn thuận lợi xuyên suốt 10 năm.`);
        } else if (p.k === 1) {
          delta += 3;
          hits.push(`ĐV Quyền (${p.star})`);
          notes.push(`Đại Vận Hóa Quyền (${p.star}) tiếp sức bứt phá cho phương diện ${cungKey}.`);
        } else if (p.k === 2) {
          delta += 3;
          hits.push(`ĐV Khoa (${p.star})`);
          notes.push(`Đại Vận Hóa Khoa (${p.star}) bảo trợ sự ổn định và quý nhân cho cung ${cungKey}.`);
        } else if (p.k === 3) {
          delta -= 7;
          hits.push(`ĐV Kỵ (${p.star})`);
          notes.push(`Đại Vận Hóa Kỵ (${p.star}) đặt trọng tâm trách nhiệm hoặc thử thách dài hạn tại ${cungKey}.`);
        }
      });

      // 3) Tu hoa Ly tam, Huong tam & Sinh Nien
      if (tu[i].indexOf(0) >= 0) {
        delta += 2;
        hits.push('Tự Lộc');
        notes.push(`Cung ${cungKey} có Tự Hóa Lộc: dễ tự mở ra cơ hội nhưng cần giữ kỷ luật để tránh tiêu tán.`);
      }
      if (tu[i].indexOf(3) >= 0) {
        delta -= 6;
        hits.push('Tự Kỵ');
        notes.push(`Cung ${cungKey} có Tự Hóa Kỵ: nội tại dễ tự tạo áp lực hoặc phản ứng ngược khi gặp kích hoạt.`);
      }
      if (ht[i].indexOf(0) >= 0) {
        delta += 3;
        hits.push('Hướng Tâm Lộc');
        notes.push(`Có Hướng Tâm Lộc từ đối cung hội về bổ trợ cho ${cungKey}.`);
      }
      if (ht[i].indexOf(3) >= 0) {
        delta -= 4;
        hits.push('Hướng Tâm Kỵ');
        notes.push(`Có Hướng Tâm Kỵ từ đối cung dồn áp lực về ${cungKey}.`);
      }
      if (nienAt[i].indexOf(0) >= 0) {
        delta += 4;
        hits.push('Niên Lộc');
        notes.push(`Có Sinh Niên Hóa Lộc tọa thủ, giữ nền phúc lộc tự nhiên cho cung ${cungKey}.`);
      }
      if (nienAt[i].indexOf(3) >= 0) {
        delta -= 5;
        hits.push('Niên Kỵ');
        notes.push(`Có Sinh Niên Hóa Kỵ tọa thủ, cần lưu ý điểm nghẽn cố hữu khi lưu niên chạm tới.`);
      }

      // 4) Nhat Luc Tam Diem Dai Van
      dvLset.forEach(tg => {
        if (tg.p !== i) return;
        delta += tg.w * 2 + ((i === nyz || i === thIdx) ? 3 : 0);
        hits.push(`Tam Điểm ĐV Lộc (${tg.lb})`);
        notes.push(`Nằm trên ${tg.lb} của Đại Vận Lộc${i === nyz ? ' và trùng cung Lưu Niên' : i === thIdx ? ' và trùng cung Tiểu Hạn' : ''}.`);
      });
      dvKset.forEach(tg => {
        if (tg.p !== i) return;
        delta -= tg.w * 2 + ((i === nyz || i === thIdx) ? 4 : 0);
        hits.push(`Tam Điểm ĐV Kỵ (${tg.lb})`);
        notes.push(`Nằm trên ${tg.lb} của Đại Vận Kỵ${i === nyz ? ' và trùng cung Lưu Niên' : i === thIdx ? ' và trùng cung Tiểu Hạn' : ''}.`);
      });

      // 5) Luu Nien / Tieu Han & Xung chieu tu doi cung
      if (i === nyz) {
        hits.push(`Lưu Niên ${S.nx}`);
        notes.push(`Là cung Lưu Niên năm ${S.nx} (${CAN[nyc]} ${CHI[nyz]}), tâm điểm vận động của cả năm.`);
      }
      if (thIdx != null && i === thIdx) {
        hits.push(`Tiểu Hạn ${S.nx}`);
        notes.push(`Là cung Tiểu Hạn năm ${S.nx}, phản ánh trực tiếp trải nghiệm thực tế trong năm.`);
        if (i === dv.cell || i === opp(dv.cell)) {
          const isTrg = (i === dv.cell);
          const hasKyAxis = (dvKyTo === i || dvKyTo === opp(i) || nienAt[i].indexOf(3) >= 0);
          delta += hasKyAxis ? (isTrg ? -6 : -4) : (dvLocTo === i ? (isTrg ? 5 : 3) : 0);
        }
      }
      if (lnLocTo != null && lnLocTo === opp(i)) {
        delta += 3;
        notes.push(`Đối cung có Lưu Niên Hóa Lộc chiếu sang, mang lại sự hỗ trợ gián tiếp từ hoàn cảnh.`);
      }
      if (lnKyTo != null && lnKyTo === opp(i)) {
        delta -= 4;
        notes.push(`Đối cung có Lưu Niên Hóa Kỵ xung chiếu, cần linh hoạt trước tác động từ bên ngoài.`);
      }

      const pScore = Math.round(Math.max(15, Math.min(95, score + delta)));
      perPalace.push({ idx: i, cungKey, score: pScore, hits, notes });
    }

    // Tong hop pros / cons / summary thuan tieng Viet
    const pros = [];
    const cons = [];

    if (lnLocTo != null) {
      const cLoc = cungOf(lnLocTo);
      pros.push(`Lưu Niên Hóa Lộc (${lnPhi[0].star}) vào ${cLoc} (${dvCungOf(dv.cell, lnLocTo)}), giúp ${INFO[cLoc][1]}.`);
      if (lnLocTo === dvLocTo) {
        pros.push(`Song Lộc hội tụ tại ${cLoc}: Lưu Niên Lộc trùng Đại Vận Lộc, nhân đôi cơ hội mở rộng và thu hoạch.`);
      } else if (lnLocTo === nienCell[0]) {
        pros.push(`Lưu Niên Lộc chạm Sinh Niên Lộc tại ${cLoc}, thuận lợi phát huy thế mạnh sẵn có.`);
      }
    }
    if (lnPhi[2] && lnPhi[2].to != null) {
      const cKhoa = cungOf(lnPhi[2].to);
      pros.push(`Lưu Niên Hóa Khoa (${lnPhi[2].star}) trợ lực tại ${cKhoa}, giúp xử lý việc khó nhẹ nhàng và tăng uy tín.`);
    }
    if (lnPhi[1] && lnPhi[1].to != null && nga(lnPhi[1].to)) {
      const cQuyen = cungOf(lnPhi[1].to);
      pros.push(`Lưu Niên Hóa Quyền (${lnPhi[1].star}) nhập Ngã cung ${cQuyen}, tạo động lực bứt phá và nắm quyền chủ động.`);
    }
    if (dvScore >= 1.5) {
      pros.push(`Nền Đại Vận ${dv.h0}–${dv.h1} tuổi tại ${dvCungTT} đang thuận khí (${dvData.levelLabel}), nâng đỡ tốt cho kế hoạch trong năm.`);
    }
    if (yrNotes.some(n => n.indexOf('ĐV Lộc') >= 0)) {
      pros.push(`Cung Lưu Niên/Tiểu Hạn chạm Tam Điểm Đại Vận Lộc, dễ đón thời điểm kích hoạt cơ hội rõ rệt.`);
    }

    if (lnKyTo != null) {
      const cKy = cungOf(lnKyTo);
      cons.push(`Lưu Niên Hóa Kỵ (${lnPhi[3].star}) nhập ${cKy} (${dvCungOf(dv.cell, lnKyTo)}), cần phòng ${INFO[cKy][2]}.`);
      if (lnKyTo === dvKyTo) {
        cons.push(`Song Kỵ trùng tụ tại ${cKy}: Lưu Niên Kỵ gặp Đại Vận Kỵ, tránh quyết định nóng vội hoặc đầu tư quá sức ở mảng này.`);
      } else if (lnKyTo === nienCell[3]) {
        cons.push(`Lưu Niên Kỵ kích hoạt Sinh Niên Kỵ tại ${cKy}, cần giữ kỷ luật kiểm soát.`);
      }
    }
    if (yrNotes.some(n => n.indexOf('ĐV Kỵ') >= 0)) {
      cons.push(`Trục Lưu Niên/Tiểu Hạn chạm Tam Điểm Đại Vận Kỵ, cần giữ nhịp vừa phải và dự phòng phương án an toàn.`);
    }
    alerts.forEach(a => {
      cons.push(`${stripTags(a.title)}: ${stripTags(a.text)}`);
    });

    if (!pros.length) {
      pros.push(`Năm ${S.nx} thích hợp củng cố nội lực tại ${cungOf(nyz)} và giữ sự ổn định ở thế Ngã cung.`);
    }
    if (!cons.length) {
      cons.push(`Không có xung phá Kỵ nặng, nhưng vẫn nên giữ kỷ luật chi tiêu và cân bằng nhịp nghỉ ngơi.`);
    }

    const thCung = thIdx != null ? cungOf(thIdx) : '';
    const lnCung = cungOf(nyz);
    const thTxtPlain = thIdx != null ? `${CHI[thIdx]} (${thCung})` : 'không xác định trên bàn cờ';
    const summary = `Năm ${S.nx} (${CAN[nyc]} ${CHI[nyz]}, ${age} tuổi ÂL) thuộc Đại vận ${dv.h0}–${dv.h1} tuổi tại ${dvCungTT} (${dvCanChi}). Lưu Niên đóng ${lnCung}, Tiểu Hạn tại ${thTxtPlain}; Lưu Lộc dẫn khí về ${lnLocTo != null ? cungOf(lnLocTo) : '—'} còn Lưu Kỵ nhắc thận trọng ở ${lnKyTo != null ? cungOf(lnKyTo) : '—'} (Khâm Thiên chấm ${score}/100 · ${label}).`;

    return {
      school: 'kt',
      name: 'Khâm Thiên Tứ Hóa',
      rawDvScore: dvScore,
      rawYrScore: yrScore,
      score,
      label,
      dvLabel: `ĐV ${dv.h0}–${dv.h1} tuổi · ${dvCungTT} (${dvCanChi})`,
      yearChi: `${CAN[nyc]} ${CHI[nyz]}`,
      age,
      thCung: thIdx != null ? `${CHI[thIdx]} (${thCung})` : '',
      lnCung: `${CHI[nyz]} (${lnCung})`,
      alerts: alerts.map(a => `${stripTags(a.title)}: ${stripTags(a.text)}`),
      pros,
      cons,
      summary,
      perPalace
    };
  }

  // Tong hop danh gia deu 3 truong phai (1/3 moi phai) cho (R, viewYear)
  function evalThreeSchools(R, viewYear) {
    const targetR = (R && Array.isArray(R.cells) && R.cells.length === 12)
      ? R
      : (typeof window !== 'undefined' ? window.TV_R : null);

    let targetYear = +(viewYear || (targetR && targetR.nx) || 0);
    if (!targetYear && typeof document !== 'undefined') {
      const nxEl = document.getElementById('tv-view-year');
      if (nxEl && nxEl.value) targetYear = +nxEl.value;
    }
    if (!targetYear || isNaN(targetYear)) targetYear = new Date().getFullYear();

    // Goi an toan tung truong phai (bo qua neu phai nao chua duoc nap)
    let lp = null;
    let tkt = null;
    let kt = null;
    if (typeof window !== 'undefined' && typeof window.__LP_evalYear === 'function') {
      try { lp = window.__LP_evalYear(targetR, targetYear); } catch (e) { lp = null; }
    }
    if (typeof window !== 'undefined' && typeof window.__TKT_evalYear === 'function') {
      try { tkt = window.__TKT_evalYear(targetR, targetYear); } catch (e) { tkt = null; }
    }
    try { kt = evalKTYear(targetR, targetYear); } catch (e) { kt = null; }

    const availSchools = [lp, tkt, kt].filter(s => s && typeof s.score === 'number' && !isNaN(s.score));
    const overallPct = availSchools.length
      ? Math.round(availSchools.reduce((sum, s) => sum + s.score, 0) / availSchools.length)
      : 58;

    // Xac dinh menhIdx de suy ra ten cung neu thieu R
    let menhIdx = 0;
    if (targetR && Array.isArray(targetR.cells)) {
      const mIdx = targetR.cells.findIndex(c => c && (c.menh || c.cungKey === 'Mệnh'));
      if (mIdx >= 0) menhIdx = mIdx;
    }

    const palaces = [];
    for (let idx = 0; idx < 12; idx++) {
      const cungKey = (targetR && targetR.cells && targetR.cells[idx] && targetR.cells[idx].cungKey)
        || CUNG[mod12(idx - menhIdx)];

      const lpP = lp && Array.isArray(lp.perPalace) ? lp.perPalace[idx] : null;
      const tktP = tkt && Array.isArray(tkt.perPalace) ? tkt.perPalace[idx] : null;
      const ktP = kt && Array.isArray(kt.perPalace) ? kt.perPalace[idx] : null;

      const lpPct = (lpP && typeof lpP.score === 'number' && !isNaN(lpP.score)) ? Math.round(lpP.score) : null;
      const tktPct = (tktP && typeof tktP.score === 'number' && !isNaN(tktP.score)) ? Math.round(tktP.score) : null;
      const ktPct = (ktP && typeof ktP.score === 'number' && !isNaN(ktP.score)) ? Math.round(ktP.score) : null;

      const scores = [lpPct, tktPct, ktPct].filter(v => v !== null);
      const pct = scores.length
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : overallPct;

      const lpNotes = Array.isArray(lpP && lpP.notes) ? lpP.notes.map(stripTags).filter(Boolean) : [];
      const tktNotes = Array.isArray(tktP && tktP.notes) ? tktP.notes.map(stripTags).filter(Boolean) : [];
      const ktNotes = Array.isArray(ktP && ktP.notes) ? ktP.notes.map(stripTags).filter(Boolean) : [];

      const parts = [];
      if (lpPct !== null) parts.push(`Lương Phái ${lpPct}%`);
      if (tktPct !== null) parts.push(`Nam Phái TK ${tktPct}%`);
      if (ktPct !== null) parts.push(`Khâm Thiên ${ktPct}%`);

      const highlightNote = ktNotes[0] || lpNotes[0] || tktNotes[0] || '';
      const moodTxt = pct >= 70 ? 'khá hanh thông' : (pct <= 48 ? 'cần thận trọng' : 'ở mức cân bằng');
      const summary = `Cung ${cungKey} năm ${targetYear} đạt ${pct}/100 (${moodTxt}${parts.length ? '; ' + parts.join(' · ') : ''}).` +
        (highlightNote ? ` ${highlightNote}` : '');

      palaces.push({
        idx,
        cungKey,
        pct,
        lpPct,
        tktPct,
        ktPct,
        notes: { lp: lpNotes, tkt: tktNotes, kt: ktNotes },
        summary
      });
    }

    const findPalaceIdx = (name, offsetFromMenh) => {
      const found = palaces.findIndex(p => p.cungKey === name);
      return found >= 0 ? found : mod12(menhIdx + offsetFromMenh);
    };
    const quanIdx = findPalaceIdx('Quan Lộc', 4);
    const taiIdx = findPalaceIdx('Tài Bạch', 8);
    const ptIdx = findPalaceIdx('Phu Thê', 10);
    const tatIdx = findPalaceIdx('Tật Ách', 7);

    const domains = {
      career: palaces[quanIdx].pct,
      money: palaces[taiIdx].pct,
      love: palaces[ptIdx].pct,
      health: palaces[tatIdx].pct
    };

    // Tinh tuoi AL & Can Chi nam xem cho dvSummary
    let age = (kt && kt.age) || 0;
    if (!age && targetR) {
      if (targetR.lunar && typeof targetR.lunar.y === 'number') age = targetYear - targetR.lunar.y + 1;
      else if (typeof targetR.tuoi === 'number' && typeof targetR.nx === 'number') age = targetR.tuoi + (targetYear - targetR.nx);
      else if (typeof targetR.tuoi === 'number') age = targetR.tuoi;
    }
    const yearChi = `${canY(targetYear)} ${chiY(targetYear)}`;
    const dvPart = (kt && kt.dvLabel) || (lp && lp.dvLabel) || (tkt && tkt.dvLabel) || 'Đại vận hiện hành';
    const tvPart = (kt && kt.thCung) ? `Tiểu hạn ${kt.thCung}` : ((tkt && tkt.yearChi) ? `Tiểu vận ${tkt.yearChi}` : `Lưu niên ${chiY(targetYear)}`);
    const dvSummary = `Năm ${targetYear} (${yearChi}${age ? ', ' + age + ' tuổi ÂL' : ''}) · ${dvPart} · ${tvPart}`;

    // Chon loc danh sach Nên Làm (3 y) va Cần Tránh (2-3 y) tu 3 phai + linh vuc manh/yeu
    const domainList = [
      { key: 'career', label: 'Sự nghiệp (Quan Lộc)', pct: domains.career, pro: `Đẩy mạnh công việc và mở rộng mục tiêu nghề nghiệp khi Quan Lộc đạt ${domains.career}/100.`, con: `Tránh ôm đồm hoặc thay đổi công việc thiếu chuẩn bị vì Quan Lộc chỉ ở mức ${domains.career}/100.` },
      { key: 'money', label: 'Tài chính (Tài Bạch)', pct: domains.money, pro: `Chủ động nắm bắt cơ hội gia tăng thu nhập và tối ưu dòng tiền (Tài Bạch ${domains.money}/100).`, con: `Siết chặt quản lý chi tiêu, tránh đầu tư rủi ro cao vì Tài Bạch đang ở mức ${domains.money}/100.` },
      { key: 'love', label: 'Tình cảm (Phu Thê)', pct: domains.love, pro: `Bồi đắp sự gắn kết gia đạo và đối thoại chân thành khi cung Phu Thê đạt ${domains.love}/100.`, con: `Giữ bình tĩnh trong giao tiếp gia đình/tình cảm, tránh tranh cãi vì Phu Thê ở mức ${domains.love}/100.` },
      { key: 'health', label: 'Sức khỏe (Tật Ách)', pct: domains.health, pro: `Duy trì nhịp sinh hoạt điều độ để tận dụng nền thể lực tốt (Tật Ách ${domains.health}/100).`, con: `Ưu tiên nghỉ ngơi, kiểm tra sức khỏe định kỳ và giảm căng thẳng vì Tật Ách ở mức ${domains.health}/100.` }
    ];
    const sortedDomains = domainList.slice().sort((a, b) => b.pct - a.pct);

    const pickUnique = (lists, maxCount) => {
      const seen = {};
      const out = [];
      lists.forEach(arr => {
        if (!Array.isArray(arr)) return;
        arr.forEach(item => {
          const clean = stripTags(item);
          if (!clean || clean.length < 8) return;
          const norm = clean.toLowerCase().slice(0, 48);
          if (!seen[norm] && out.length < maxCount) {
            seen[norm] = true;
            out.push(clean);
          }
        });
      });
      return out;
    };

    // Gom can bang 1-2 y tieu bieu moi phai (round-robin de du 3 phai, khong cat thieu phai)
    const tagSchoolItems = (arr, tag) => Array.isArray(arr)
      ? arr.map(item => {
        const clean = stripTags(item);
        if (!clean || clean.length < 8) return '';
        return /^(Khâm Thiên|Lương Phái|Nam Phái)/i.test(clean) ? clean : `${tag}: ${clean}`;
      }).filter(Boolean)
      : [];

    const ktPros = tagSchoolItems(kt && kt.pros, 'Khâm Thiên');
    const lpPros = tagSchoolItems(lp && lp.pros, 'Lương Phái');
    const tktPros = tagSchoolItems(tkt && tkt.pros, 'Nam Phái TK');

    const doItems = pickUnique([
      ktPros.slice(0, 1),
      lpPros.slice(0, 1),
      tktPros.slice(0, 1),
      ktPros.slice(1, 2),
      lpPros.slice(1, 2),
      tktPros.slice(1, 2)
    ], 6);

    for (let dIdx = 0; doItems.length < 3 && dIdx < sortedDomains.length; dIdx++) {
      doItems.push(sortedDomains[dIdx].pro);
    }

    const ktCons = tagSchoolItems(kt && kt.cons, 'Khâm Thiên');
    const lpCons = tagSchoolItems(lp && lp.cons, 'Lương Phái');
    const tktCons = tagSchoolItems(tkt && tkt.cons, 'Nam Phái TK');

    const dontItems = pickUnique([
      ktCons.slice(0, 1),
      lpCons.slice(0, 1),
      tktCons.slice(0, 1),
      ktCons.slice(1, 2),
      lpCons.slice(1, 2),
      tktCons.slice(1, 2)
    ], 6);

    const weakestDesc = sortedDomains.slice().reverse();
    for (let wIdx = 0; dontItems.length < 3 && wIdx < weakestDesc.length; wIdx++) {
      dontItems.push(weakestDesc[wIdx].con);
    }

    const schoolNoteList = [];
    if (lp && typeof lp.score === 'number') schoolNoteList.push(`Phi Tinh Lương Phái ${lp.score}%${lp.label ? ' (' + lp.label + ')' : ''}`);
    if (tkt && typeof tkt.score === 'number') schoolNoteList.push(`Nam Phái TK ${tkt.score}%${tkt.label ? ' (' + tkt.label + ')' : ''}`);
    if (kt && typeof kt.score === 'number') schoolNoteList.push(`Khâm Thiên ${kt.score}%${kt.label ? ' (' + kt.label + ')' : ''}`);

    const yearSummary = `${dvSummary}. Bình quân ${availSchools.length || 1} trường phái (tỷ trọng 1/3 mỗi phái) đạt ${overallPct}/100${schoolNoteList.length ? ' [' + schoolNoteList.join(' · ') + ']' : ''}; điểm sáng nhất là ${sortedDomains[0].label} (${sortedDomains[0].pct}/100), cần giữ nhịp chắc chắn ở ${weakestDesc[0].label} (${weakestDesc[0].pct}/100).`;

    return {
      viewYear: targetYear,
      age,
      yearChi,
      overallPct,
      palaces,
      domains,
      schools: { lp, tkt, kt },
      dvSummary,
      doItems,
      dontItems,
      yearSummary
    };
  }

  // ===== 3C. PURE EVALUATOR 12 DAI VAN KHAM THIEN & TONG HOP 3 TRUONG PHAI =====
  // Chuan hoa 1 phan tu (string hoac object) thanh van ban thuan tieng Viet, loai bo hoan toan HTML
  function cleanPlainItem(item) {
    if (item == null) return '';
    if (typeof item === 'string') return stripTags(item);
    if (typeof item === 'object') {
      const txt = item.text || item.summary || item.label || item.name || item.d || '';
      const sc = (typeof item.score === 'number') ? item.score : (typeof item.v === 'number' ? item.v : null);
      const cleanTxt = stripTags(txt);
      if (!cleanTxt) return '';
      return sc != null && !isNaN(sc) ? `${cleanTxt} (${Math.round(sc)}%)` : cleanTxt;
    }
    return stripTags(String(item));
  }

  function cleanPlainArray(arr) {
    return Array.isArray(arr) ? arr.map(cleanPlainItem).filter(Boolean) : [];
  }

  // Tinh danh sach 12 Dai Van thuan tuy theo Kham Thien Tu Hoa (khong cham DOM khi co R)
  function evalKTDaiVanList(R) {
    // Neu truyen R tu ngoai thi bat buoc du 12 cung hop le (tranh roi ve placeholder rong)
    if (R !== undefined) {
      if (!R || !Array.isArray(R.cells) || R.cells.length !== 12 || R.cells.some(c => !c || typeof c.cungKey !== 'string' || !c.cungKey)) {
        return [];
      }
    }
    let S = (R && Array.isArray(R.cells) && R.cells.length === 12)
      ? buildKTStateFromR(R)
      : null;

    if (!S) {
      S = extractKTStateFromDOM();
    }
    if (!S || !Array.isArray(S.cells) || S.cells.length !== 12 || S.yc == null || S.yc < 0) {
      return [];
    }

    const ctx = computeKTContext(S);
    if (!ctx.dvs.length) return [];

    const { canOf, cungOf, nga, tu, ht, nienAt, menhAt } = ctx;
    const cap1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
    const lc1 = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
    const cleanSent = s => String(s || '').replace(/\.\.+/g, '.').replace(/\s+/g, ' ').trim();

    // Anh xa cung sang ngon ngu doi thuong theo nhom tuoi (tranh lech tuoi o nhi dong / thanh thieu nien)
    const ktDomain = (cungName, agePhase) => {
      const childMap = {
        'Mệnh': ['bản thân và nếp tính cách của trẻ', 'trẻ nhanh nhẹn, sáng dạ và sớm có ý thức tự lập', 'tính khí dễ bướng bỉnh, nóng vội hoặc khó chiều khi bị ép'],
        'Phụ Mẫu': ['cha mẹ, thầy cô và sự dạy dỗ', 'được gia đình và thầy cô nâng đỡ, tạo điều kiện học tốt', 'trẻ dễ nhạy cảm với áp lực học tập hoặc gia đình phải lo toan nhiều'],
        'Phúc Đức': ['tâm lý, niềm vui và sự an ổn tinh thần', 'tâm lý vui vẻ, hiền hòa và được phúc gia đình che chở', 'tâm trạng dễ buồn vặt, hay suy nghĩ hoặc thiếu kiên nhẫn'],
        'Điền Trạch': ['nhà cửa, chỗ ở và nếp sinh hoạt gia đình', 'môi trường sống êm ấm, điều kiện gia đình ổn định', 'nếp sinh hoạt gia đình dễ xáo trộn, đổi chỗ ở hoặc phát sinh chi phí nhà cửa'],
        'Quan Lộc': ['việc học hành, nề nếp và tiếp thu kiến thức', 'học tập tiến bộ, sớm bộc lộ năng khiếu và kỷ luật tốt', 'việc học dễ bị phân tâm, chán nản hoặc thay đổi môi trường học'],
        'Nô Bộc': ['bạn bè đồng trang lứa và môi trường lớp học', 'gặp bạn tốt, thầy hiền và dễ hòa nhập tập thể', 'dễ va chạm nhỏ hoặc bị bạn bè xung quanh làm xao nhãng'],
        'Thiên Di': ['việc đi lại, vui chơi bên ngoài và thích nghi môi trường', 'ra ngoài hoạt bát, dễ được người lớn quý mến', 'khi đi lại, chạy nhảy hoặc đổi môi trường dễ mệt mỏi và va quẹt'],
        'Tật Ách': ['sức khỏe, thể lực và sức đề kháng', 'thể trạng khỏe khoắn, ít ốm vặt và phục hồi nhanh', 'dễ ốm vặt theo mùa, sốt nóng hoặc trầy xước khi vui chơi'],
        'Tài Bạch': ['điều kiện vật chất và sự chăm lo của gia đình', 'gia đình vững kinh tế, chu toàn tốt cho ăn học và rèn luyện', 'gia đình dễ phát sinh khoản chi đột xuất cho sinh hoạt và chăm sóc trẻ'],
        'Tử Tức': ['bạn nhỏ xung quanh và sinh hoạt tập thể', 'hòa đồng trong các hoạt động đội nhóm, năng khiếu', 'dễ vướng chuyện lặt vặt trong sinh hoạt tập thể'],
        'Phu Thê': ['giao tiếp và hòa khí với người xung quanh', 'cư xử lễ phép, biết nhường nhịn và được quý mến', 'dễ nóng nảy, cố chấp trong giao tiếp hằng ngày'],
        'Huynh Đệ': ['anh chị em trong nhà và bạn thân thiết', 'anh chị em hòa thuận, gắn bó và hỗ trợ nhau', 'dễ tị nạnh, tranh cãi nhỏ với anh chị em hoặc bạn thân']
      };
      const elderMap = {
        'Mệnh': ['bản thân, tinh thần và nếp sống tuổi cao', 'tinh thần thư thái, giữ được sự minh mẫn và nếp sống an vui', 'bản thân dễ lo nghĩ nhiều, mất ngủ hoặc mệt mỏi khi gặp chuyện trái ý'],
        'Phụ Mẫu': ['giấy tờ, chế độ hưu trí và bậc trưởng bối', 'giấy tờ gia đình hanh thông, được con cháu và người thân kính trọng', 'dễ vướng bận thủ tục giấy tờ hành chính hoặc chuyện họ hàng'],
        'Phúc Đức': ['tinh thần, phúc phần và sự an yên tuổi xế chiều', 'tâm trí an nhiên, có phúc ấm nâng đỡ và gặp việc khó dễ hóa giải', 'tâm lý hay suy nghĩ nhiều, dễ mệt lòng vì lo cho con cháu'],
        'Điền Trạch': ['nhà cửa, điền sản và không khí gia đạo', 'chỗ ở yên ấm, thuận lợi sửa sang nhà cửa và sum vầy gia đình', 'nếp sinh hoạt gia đình dễ xáo trộn hoặc phát sinh việc sửa chữa nhà cửa'],
        'Quan Lộc': ['uy tín tuổi cao, vai trò cố vấn và nếp sinh hoạt', 'giữ được uy tín bền vững, được mọi người nể trọng và truyền kinh nghiệm tốt', 'nếp sinh hoạt hoặc việc thu xếp gia đình dễ phát sinh áp lực, bận tâm'],
        'Nô Bộc': ['bạn già, hàng xóm và người thân quen', 'gặp bạn bè đồng niên vui vẻ, láng giềng tốt bụng và có người đỡ đần', 'dễ nảy sinh hiểu lầm với người xung quanh hoặc hao tài vì cả nể người ngoài'],
        'Thiên Di': ['việc đi lại, thăm hỏi và giao lưu xã hội', 'ra ngoài gặp người quý mến, thăm thân và đi lại nhẹ nhàng thuận lợi', 'đi lại xa hoặc thay đổi thời tiết dễ mệt mỏi, cần chú ý an toàn'],
        'Tật Ách': ['sức khỏe, thể lực và khả năng hồi phục', 'thể trạng ổn định, ăn ngủ điều độ và giữ được sức bền tuổi cao', 'sức khỏe dễ suy giảm, bệnh cũ tái phát hoặc cần theo dõi y tế sát sao'],
        'Tài Bạch': ['tài sản tích lũy và chi tiêu dưỡng già', 'tài chính tuổi cao vững vàng, đủ đầy cho cuộc sống an nhàn và gia đình', 'tiền bạc tích lũy dễ hao hụt nếu chi tiêu lớn, cho vay mượn hoặc đầu tư rủi ro'],
        'Tử Tức': ['con cái, cháu chắt và hậu bối trong nhà', 'đón tin vui từ con cháu thành đạt, gia đình thêm người hoặc sum vầy ấm áp', 'dễ lo lắng cho chuyện làm ăn, cuộc sống của con cháu trong gia đình'],
        'Phu Thê': ['bạn đời tuổi xế chiều và hòa khí gia đạo', 'vợ chồng tuổi già nương tựa êm ấm, chia sẻ và chăm sóc nhau chu đáo', 'hòa khí với bạn đời hoặc người thân trong nhà dễ căng thẳng nếu thiếu lắng nghe'],
        'Huynh Đệ': ['anh chị em, họ hàng và quỹ dự phòng', 'anh chị em, họ hàng gắn bó thăm hỏi và có chỗ dựa tinh thần ấm áp', 'dễ nảy sinh vướng bận trong họ hàng hoặc thâm hụt khoản tiền dự phòng']
      };
      const adultMap = {
        'Mệnh': ['bản thân và định hướng cá nhân', 'tinh thần thông suốt, dễ khẳng định năng lực và vị thế', 'bản thân dễ ôm đồm, căng thẳng hoặc gặp biến động trực diện'],
        'Phụ Mẫu': ['cha mẹ, cấp trên và thủ tục giấy tờ', 'được cấp trên hoặc trưởng bối nâng đỡ, giấy tờ hanh thông', 'vướng áp lực từ cấp trên, giấy tờ hành chính hoặc lo cho sức khỏe cha mẹ'],
        'Phúc Đức': ['tinh thần, phúc phần và sự an yên', 'tâm trí sáng suốt, gặp chuyện khó dễ có đường tháo gỡ', 'tâm lý nặng nề, hay tự tạo áp lực và lo âu kéo dài'],
        'Điền Trạch': ['nhà cửa, điền sản và gia đạo', 'thuận lợi ổn định chỗ ở, sửa sang hoặc tích lũy nhà đất', 'nếp sống gia đình dễ xáo trộn, vướng giấy tờ hoặc hao tài về nhà cửa'],
        'Quan Lộc': ['công việc, sự nghiệp và uy tín nghề nghiệp', 'công việc mở rộng, thăng tiến hoặc xây dựng vị thế vững vàng', 'công việc áp lực cao, dễ thay đổi vị trí hoặc trục trặc tiến độ'],
        'Nô Bộc': ['bạn bè, nhân viên, đối tác và khách hàng', 'gặp cộng sự đắc lực, khách hàng tốt và mạng lưới hỗ trợ mạnh', 'dễ phát sinh thị phi, bất đồng với đồng nghiệp, đối tác hoặc hao vì người ngoài'],
        'Thiên Di': ['môi trường bên ngoài, đi lại và giao dịch xã hội', 'ra ngoài gặp quý nhân, đi xa hoặc mở rộng đối ngoại thuận lợi', 'đi lại và giao dịch bên ngoài dễ gặp trở ngại hoặc va chạm bất ngờ'],
        'Tật Ách': ['sức khỏe, thể lực và sức bền', 'thể lực ổn định, đủ sức bền theo đuổi mục tiêu dài hạn', 'dễ suy giảm sức khỏe do lao lực, căng thẳng hoặc bệnh vặt tái phát'],
        'Tài Bạch': ['tiền bạc, thu nhập và dòng tiền', 'tài lộc tăng trưởng rõ rệt, dòng tiền lưu thông thuận lợi', 'dòng tiền dễ hao hụt, kẹt vốn hoặc phát sinh khoản chi ngoài kế hoạch'],
        'Tử Tức': ['con cái, hậu bối và dự án hợp tác', 'thuận lợi mở dự án hợp tác mới hoặc đón tin vui từ hậu bối, con cái', 'dễ lo toan cho con cái hoặc vướng mắc trong hợp tác đầu tư'],
        'Phu Thê': agePhase === 'youth'
          ? ['chuyện tình cảm cá nhân và hòa khí với người thân cận', 'tình cảm trong sáng, giao tiếp hài hòa và được người xung quanh quý mến', 'dễ vướng bận chuyện tình cảm hoặc bất đồng với người thân cận']
          : ['tình cảm, hôn nhân và bạn đời', 'tình cảm êm ấm, bạn đời đồng hành và hỗ trợ tốt cho cuộc sống', 'dễ bất đồng quan điểm, thiếu lắng nghe làm căng thẳng hòa khí gia đạo'],
        'Huynh Đệ': ['anh chị em, bạn thân và vốn lưu động', 'anh em, cộng sự thân thiết trợ lực và xoay vòng vốn thuận lợi', 'dễ bất hòa với người thân cận hoặc thâm hụt nguồn vốn dự phòng']
      };
      const tbl = agePhase === 'child' ? childMap : (agePhase === 'elder' ? elderMap : adultMap);
      return tbl[cungName] || INFO[cungName] || ['vận trình chung', 'có điểm thuận lợi để phát triển', 'cần giữ nhịp an toàn và phòng rủi ro'];
    };

    const rawList = [];
    for (let dvOrder = 0; dvOrder < ctx.dvs.length; dvOrder++) {
      const dv = ctx.dvs[dvOrder];
      const d = evaluateKTDaiVan(ctx, dv, dvOrder);
      const cellObj = S.cells[dv.cell] || {};
      const can = CAN[canOf(dv.cell)] || '';
      const chi = CHI[dv.cell] || '';
      const cungKey = cellObj.cungKey || cungOf(dv.cell);
      const agePhase = dv.h1 <= 15 ? 'child' : (dv.h1 <= 22 ? 'youth' : (dv.h0 >= 60 ? 'elder' : 'adult'));

      // Su dung truc tiep score thong nhat tu computeKhamThienDvScore (15..95)
      const score = d.score;

      // Chuyen canh bao Kham Thien sang tieng Viet doi thuong ngan gon (phan biet alert cat PVK vs canh bao rui ro)
      const alertObjs = (d.alerts || []).map(a => {
        const t = stripTags(a.title || '');
        const isPositive = !!(a.isPositivePVK || /Phản Vi Kỳ|Vượt vất vả ban đầu để tụ tài sản lớn/i.test(t));
        const kyDest = d.dvKyTo != null ? ktDomain(cungOf(d.dvKyTo), agePhase)[0] : 'trọng tâm chặng';
        const locDest = d.dvLocTo != null ? ktDomain(cungOf(d.dvLocTo), agePhase)[0] : 'mảng thuận lợi';
        let txt = '';
        if (isPositive) {
          txt = cleanSent(`Phản Vi Kỳ Cách tại ${cungKey}: ${stripTags(a.text || '')}`);
        } else if (t.indexOf('Lộc Kỵ Giao Hội') >= 0) {
          txt = cleanSent(`Trục ${kyDest} vừa có áp lực vừa có Hóa Khoa/Lộc nâng đỡ: biến thử thách thành thành quả qua kỷ luật.`);
        } else if (t.indexOf('Phản Cung Kỵ') >= 0) {
          txt = cleanSent(`Mảng ${kyDest} có lực cản dội ngược khi thúc ép quá mức: nên đi chắc và giữ hòa khí.`);
        } else if (t.indexOf('Tuyệt Mệnh Kỵ') >= 0) {
          txt = cleanSent(`Trọng điểm ${kyDest} chịu áp lực đa tầng: ưu tiên giữ sức khỏe, tài sản và tránh mạo hiểm.`);
        } else if (t.indexOf('Lộc Nhân Kỵ Quả') >= 0) {
          if (t.indexOf('Hóa Khoa') >= 0) {
            txt = cleanSent(`Mảng ${locDest} có lộc đi kèm ràng buộc nhỏ, nhưng Hóa Khoa giúp kiểm soát ổn thỏa.`);
          } else {
            txt = cleanSent(`Cơ hội ở ${locDest} cần chốt lời sớm và minh bạch giấy tờ để tránh hao hụt về sau.`);
          }
        } else {
          txt = cleanSent(stripTags(a.text || ''));
        }
        return { text: txt, isPositive };
      }).filter(x => x.text);
      const alerts = alertObjs.map(x => x.text);

      const pros = [];
      const cons = [];
      const locP = d.dvPhi && d.dvPhi[0];
      const quyenP = d.dvPhi && d.dvPhi[1];
      const khoaP = d.dvPhi && d.dvPhi[2];
      const kyP = d.dvPhi && d.dvPhi[3];

      const locCung = (locP && locP.to != null) ? cungOf(locP.to) : '';
      const quyenCung = (quyenP && quyenP.to != null) ? cungOf(quyenP.to) : '';
      const khoaCung = (khoaP && khoaP.to != null) ? cungOf(khoaP.to) : '';
      const kyCung = (kyP && kyP.to != null) ? cungOf(kyP.to) : '';

      // Dich 4 Hoa Dai Van suc tich (~50% gon hon)
      if (locP && locP.to != null) {
        const isNga = nga(locP.to);
        const dom = ktDomain(locCung, agePhase);
        pros.push(cleanSent(`Mở lộc tại ${dom[0]} (${locP.star} ở ${locCung}): ${dom[1]} (${isNga ? 'tự chủ' : 'hợp tác'}).`));
      }

      if (quyenP && quyenP.to != null) {
        const isNga = nga(quyenP.to);
        const dom = ktDomain(quyenCung, agePhase);
        pros.push(cleanSent(`${isNga ? 'Chủ động điều phối' : 'Mượn lực tốt'} ở ${dom[0]} (${quyenP.star} ở ${quyenCung}).`));
      }

      if (khoaP && khoaP.to != null) {
        const dom = ktDomain(khoaCung, agePhase);
        pros.push(cleanSent(`Hóa Khoa (${khoaP.star}) trợ uy tín và hóa giải tại ${dom[0]}.`));
      }

      if (kyP && kyP.to != null) {
        const isNga = nga(kyP.to);
        const dom = ktDomain(kyCung, agePhase);
        cons.push(cleanSent(`Áp lực tại ${dom[0]} (${kyP.star} ở ${kyCung}): ${dom[2]} (${isNga ? 'tự điều chỉnh' : 'chọn đối tác kỹ'}).`));
      }

      alertObjs.forEach(aObj => {
        if (aObj.isPositive) pros.push(aObj.text);
        else cons.push(aObj.text);
      });

      if (!pros.length) {
        const infoCur = ktDomain(cungKey, agePhase);
        pros.push(cleanSent(`Chặng ${dv.h0}–${dv.h1}t tại ${cungKey} (${can} ${chi}) giữ nhịp ổn định cho ${infoCur[0]}.`));
      }
      if (!cons.length) {
        cons.push(cleanSent(`Không có xung phá nặng; giữ kỷ luật kế hoạch là đủ.`));
      }

      // Quet toan bo cac nam trong Dai Van (y0..y1) qua evaluateKTYearInDV de trich xuat 1-2 nam Chi xau nhat (badYears)
      const yrRows = [];
      for (let y = dv.y0; y <= dv.y1; y++) {
        const yr = evaluateKTYearInDV(ctx, d, y);
        const lnKyTo = yr.lnKyTo;
        const lnKyCung = lnKyTo != null ? cungOf(lnKyTo) : '';
        const hitSongKy = lnKyTo != null && lnKyTo === d.dvKyTo;
        const hitNienKy = lnKyTo != null && nienAt[lnKyTo] && nienAt[lnKyTo].indexOf(3) >= 0;
        const hitPhaLoc = lnKyTo != null && lnKyTo === d.dvLocTo;
        const hitTdKy = (yr.yrNotes || []).some(n => n.indexOf('ĐV Kỵ') >= 0);

        const kyDom = lnKyCung ? ktDomain(lnKyCung, agePhase) : ['trọng tâm chặng', '', 'dễ phát sinh trắc trở'];
        let reason = '';
        if (hitSongKy) {
          reason = `áp lực dồn kép vào mảng ${kyDom[0]}, khiến ${kyDom[2]}`;
        } else if (hitNienKy) {
          reason = `dễ khơi lại điểm nghẽn sẵn có ở mảng ${kyDom[0]}`;
        } else if (hitPhaLoc) {
          reason = `nguồn thuận lợi tại ${lnKyCung} dễ bị hao hụt hoặc trục trặc`;
        } else if (hitTdKy) {
          reason = `vận năm chạm trực tiếp điểm cản trở của chặng, dễ phát sinh xáo trộn`;
        } else if (lnKyCung) {
          reason = kyDom[2];
        } else {
          reason = 'nhiều biến động bất ngờ, cần giữ nhịp an toàn';
        }

        const yrScorePct = Math.round(Math.max(15, Math.min(95, 58 + (yr.yrScore + 0.3 * d.dvScore) * 6.5)));
        const severity = (hitSongKy ? 3 : 0) + (hitNienKy ? 2 : 0) + (hitPhaLoc ? 1 : 0) + (hitTdKy ? 1 : 0);
        yrRows.push({
          year: yr.y,
          age: yr.age,
          chi: CHI[yr.nyz],
          can: CAN[yr.nyc],
          canChi: `${CAN[yr.nyc]} ${CHI[yr.nyz]}`,
          score: yrScorePct,
          rawYrScore: yr.yrScore,
          severity,
          reason: lc1(reason).replace(/\.+$/, '')
        });
      }
      yrRows.sort((a, b) => (a.rawYrScore - b.rawYrScore) || (b.severity - a.severity) || (a.year - b.year));
      const badYears = yrRows.slice(0, 2).map(({ year, age: yrAge, chi: yrChi, can: yrCan, canChi, score: yrScore, reason }) => ({
        year, age: yrAge, chi: yrChi, can: yrCan, canChi, score: yrScore, reason
      }));

      // Tong hop cau truc 5 khia canh bang tieng Viet doi thuong cho the Kham Thien
      const levelPlain = score >= 70
        ? 'khởi sắc, vượng lộc'
        : (score >= 52 ? 'có lực phát triển, cần đi chắc' : 'nhiều lực cản cần thận trọng');
      const ngaCount = [locP, quyenP, khoaP].filter(p => p && p.to != null && nga(p.to)).length;
      const balanceText = ngaCount >= 2 ? 'chủ động nắm bắt' : 'cần phối hợp khéo';
      const lead = cleanSent(`Chặng ${dv.h0}–${dv.h1}t (${cungKey} · ${can} ${chi}): ${score}/100 (${levelPlain}), ${balanceText}.`);

      const bright = cleanSent(pros[0] || '');
      const caution = cleanSent(cons[0] || '');
      const badYearsLine = badYears.length
        ? cleanSent(`Phòng năm ${badYears.map(b => `${b.canChi} (${b.year})`).join(', ')}: ${badYears[0].reason}.`)
        : '';

      const narrative = cleanSent([lead, bright, caution, badYearsLine].filter(Boolean).join(' '));
      const summary = narrative;

      const locInfo = locCung ? ktDomain(locCung, agePhase)[0] : 'chưa rõ';
      const kyInfo = kyCung ? ktDomain(kyCung, agePhase)[0] : 'chưa rõ';
      const phiSummary = cleanSent(`Điểm mở thuận lợi tụ ở ${locInfo}; điểm áp lực chính nằm tại ${kyInfo}.`);

      rawList.push({
        order: dvOrder + 1,
        cellIdx: dv.cell,
        chi,
        can,
        cungKey,
        cung: cungKey,
        from: dv.h0,
        to: dv.h1,
        yFrom: dv.y0,
        yTo: dv.y1,
        isCurrent: !!d.isCur,
        score,
        label: stripTags(d.levelLabel || 'Bình Hòa'),
        lead,
        bright,
        caution,
        badYears,
        pros: cleanPlainArray(pros),
        cons: cleanPlainArray(cons),
        alerts,
        phiSummary,
        narrative,
        summary
      });
    }

    return rawList;
  }

  // Tong hop 12 Dai Van deu 3 truong phai (Phi Tinh Luong Phai, Nam Phai TK, Kham Thien Tu Hoa)
  function evalAllDaiVanThreeSchools(R) {
    const targetR = (R !== undefined)
      ? R
      : (typeof window !== 'undefined' ? window.TV_R : null);
    if (!targetR || !Array.isArray(targetR.cells) || targetR.cells.length !== 12 || targetR.cells.some(c => !c || typeof c.cungKey !== 'string' || !c.cungKey)) {
      return { currentIdx: -1, bestIdx: -1, watchIdx: -1, overallPct: 58, cycles: [] };
    }

    let lpList = [];
    let tktList = [];
    let ktList = [];

    if (typeof window !== 'undefined' && typeof window.__LP_evalAllDaiVan === 'function') {
      try {
        const res = window.__LP_evalAllDaiVan(targetR);
        if (Array.isArray(res)) lpList = res;
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) console.warn('[XNH] __LP_evalAllDaiVan error:', e);
        lpList = [];
      }
    }
    if (typeof window !== 'undefined' && typeof window.__TKT_evalAllDaiVan === 'function') {
      try {
        const res = window.__TKT_evalAllDaiVan(targetR);
        if (Array.isArray(res)) tktList = res;
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) console.warn('[XNH] __TKT_evalAllDaiVan error:', e);
        tktList = [];
      }
    }
    try {
      const res = evalKTDaiVanList(targetR);
      if (Array.isArray(res)) ktList = res;
    } catch (e) {
      if (typeof console !== 'undefined' && console.warn) console.warn('[XNH] evalKTDaiVanList error:', e);
      ktList = [];
    }

    // Tao danh sach khung 12 cung theo tuoi bat dau tang dan
    const basePeriods = [];
    if (targetR && Array.isArray(targetR.cells) && targetR.cells.length === 12) {
      targetR.cells.forEach((c, arrIdx) => {
        if (!c) return;
        const idx = c.idx != null ? +c.idx : arrIdx;
        let aStart = typeof c.aStart === 'number' ? c.aStart : null;
        let aEnd = aStart != null ? aStart + 9 : null;
        if (aStart == null && Array.isArray(c.hang) && c.hang.length >= 2) {
          aStart = +c.hang[0];
          aEnd = +c.hang[1];
        } else if (aStart == null && typeof c.hang === 'string') {
          const mh = c.hang.match(/(\d+)\D+(\d+)/);
          if (mh) { aStart = +mh[1]; aEnd = +mh[2]; }
        }
        if (aStart != null) {
          basePeriods.push({
            cellIdx: idx,
            chi: c.chi || CHI[idx] || '',
            can: c.can || '',
            cungKey: c.cungKey || '',
            aStart,
            aEnd: aEnd != null ? aEnd : aStart + 9
          });
        }
      });
    }

    if (!basePeriods.length) {
      const seed = ktList.length ? ktList : (lpList.length ? lpList : tktList);
      seed.forEach(item => {
        if (!item) return;
        basePeriods.push({
          cellIdx: item.cellIdx,
          chi: item.chi || '',
          can: item.can || '',
          cungKey: item.cungKey || '',
          aStart: +item.from,
          aEnd: +item.to
        });
      });
    }

    basePeriods.sort((a, b) => a.aStart - b.aStart);
    if (!basePeriods.length) {
      return { currentIdx: -1, bestIdx: -1, watchIdx: -1, overallPct: 58, cycles: [] };
    }

    // Xac dinh tuoi hien tai tu R.tuoi hoac (R.nx - R.lunar.y + 1)
    let currentAge = null;
    if (targetR && typeof targetR.tuoi === 'number' && !isNaN(targetR.tuoi) && targetR.tuoi > 0) {
      currentAge = targetR.tuoi;
    } else if (targetR && typeof targetR.nx === 'number' && targetR.lunar && typeof targetR.lunar.y === 'number') {
      currentAge = targetR.nx - targetR.lunar.y + 1;
    }
    const birthYear = (targetR && targetR.lunar && typeof targetR.lunar.y === 'number')
      ? targetR.lunar.y
      : (targetR && typeof targetR.nx === 'number' && currentAge ? targetR.nx - currentAge + 1 : null);

    const findMatch = (list, base) => {
      if (!Array.isArray(list) || !list.length) return null;
      return list.find(x => x && x.cellIdx === base.cellIdx)
        || list.find(x => x && +x.from === base.aStart)
        || null;
    };

    const cleanSent = s => String(s || '').replace(/^\[[^\]]+\]\s*/, '').replace(/\.\.+/g, '.').replace(/\s+/g, ' ').trim();
    const lc1 = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
    const normBadYears = arr => Array.isArray(arr)
      ? arr.filter(b => b && typeof b.year === 'number').map(b => ({
        year: b.year,
        age: b.age,
        chi: stripTags(b.chi || chiY(b.year)),
        can: stripTags(b.can || canY(b.year)),
        canChi: stripTags(b.canChi || `${canY(b.year)} ${chiY(b.year)}`),
        score: typeof b.score === 'number' ? Math.round(b.score) : 45,
        reason: cleanSent(b.reason || '').replace(/\.+$/, '')
      }))
      : [];

    // Hop nhat cac nam Chi xau nhat tu ca 3 phai trong khung nam yStart..yEnd
    const mergeBadYears = (ktBad, lpBad, tktBad, yStart, yEnd, aStart) => {
      const byYear = {};
      const addList = (list, schoolName) => {
        (list || []).forEach(b => {
          if (!b || typeof b.year !== 'number') return;
          if (yStart != null && yEnd != null && (b.year < yStart || b.year > yEnd)) return;
          const key = String(b.year);
          if (!byYear[key]) {
            byYear[key] = {
              year: b.year,
              age: typeof b.age === 'number' ? b.age : (yStart != null && aStart != null ? aStart + (b.year - yStart) : null),
              chi: b.chi || chiY(b.year),
              can: b.can || canY(b.year),
              canChi: b.canChi || `${canY(b.year)} ${chiY(b.year)}`,
              score: typeof b.score === 'number' ? b.score : 45,
              hits: 0,
              schools: [],
              reasons: []
            };
          }
          const rec = byYear[key];
          if (rec.schools.indexOf(schoolName) < 0) {
            rec.schools.push(schoolName);
            rec.hits += 1;
          }
          if (typeof b.score === 'number' && b.score < rec.score) rec.score = b.score;
          const rTxt = cleanSent(b.reason || '').replace(/\.+$/, '');
          if (rTxt && rec.reasons.indexOf(rTxt) < 0) rec.reasons.push(rTxt);
        });
      };
      addList(ktBad, 'Khâm Thiên');
      addList(lpBad, 'Lương Phái');
      addList(tktBad, 'Nam Phái TK');

      const sorted = Object.keys(byYear).map(k => byYear[k]).sort((a, b) =>
        (b.hits - a.hits) || (a.score - b.score) || (a.year - b.year)
      );
      const out = [];
      for (let i = 0; i < sorted.length && out.length < 3; i++) {
        if (i < 2 || sorted[i].hits >= 2 || sorted[i].score <= 45) {
          out.push({
            year: sorted[i].year,
            age: sorted[i].age,
            chi: sorted[i].chi,
            can: sorted[i].can,
            canChi: sorted[i].canChi,
            score: sorted[i].score,
            hits: sorted[i].hits,
            schools: sorted[i].schools,
            reason: sorted[i].reasons[0] || 'nhiều biến động cần thận trọng'
          });
        }
      }
      return out;
    };

    const pickDistinctSentences = (candidates, maxCount) => {
      const out = [];
      const seen = [];
      candidates.forEach(raw => {
        if (out.length >= maxCount) return;
        const txt = cleanSent(raw);
        if (!txt || txt.length < 12) return;
        const sig = txt.toLowerCase().replace(/[^a-zà-ỹ0-9\s]/gi, '').slice(0, 42);
        const dup = seen.some(prev => prev === sig || prev.slice(0, 26) === sig.slice(0, 26));
        if (!dup) {
          seen.push(sig);
          out.push(txt.endsWith('.') ? txt : (txt + '.'));
        }
      });
      return out;
    };

    const cycles = basePeriods.map((base, idx) => {
      const lpRaw = findMatch(lpList, base);
      const tktRaw = findMatch(tktList, base);
      const ktRaw = findMatch(ktList, base);

      const cellIdx = base.cellIdx != null ? base.cellIdx : (ktRaw ? ktRaw.cellIdx : (lpRaw ? lpRaw.cellIdx : idx));
      const chi = stripTags(base.chi || (ktRaw && ktRaw.chi) || (lpRaw && lpRaw.chi) || (tktRaw && tktRaw.chi) || CHI[cellIdx] || '');
      const can = stripTags(base.can || (ktRaw && ktRaw.can) || (lpRaw && lpRaw.can) || (tktRaw && tktRaw.can) || '');
      const cungKey = stripTags(base.cungKey || (ktRaw && ktRaw.cungKey) || (lpRaw && lpRaw.cungKey) || (tktRaw && tktRaw.cungKey) || CUNG[cellIdx] || '');
      const aStart = base.aStart;
      const aEnd = base.aEnd;
      const hang = `${aStart}–${aEnd}`;
      const yStart = (ktRaw && ktRaw.yFrom != null) ? ktRaw.yFrom
        : (lpRaw && lpRaw.yFrom != null) ? lpRaw.yFrom
        : (tktRaw && tktRaw.yFrom != null) ? tktRaw.yFrom
        : (birthYear ? birthYear + aStart - 1 : null);
      const yEnd = (ktRaw && ktRaw.yTo != null) ? ktRaw.yTo
        : (lpRaw && lpRaw.yTo != null) ? lpRaw.yTo
        : (tktRaw && tktRaw.yTo != null) ? tktRaw.yTo
        : (yStart != null ? yStart + 9 : null);

      const lp = lpRaw ? {
        score: Math.round(Math.max(15, Math.min(95, +lpRaw.score || 58))),
        label: stripTags(lpRaw.label || ''),
        lead: cleanSent(lpRaw.lead || ''),
        bright: cleanSent(lpRaw.bright || ''),
        caution: cleanSent(lpRaw.caution || ''),
        narrative: cleanSent(lpRaw.narrative || lpRaw.summary || ''),
        summary: cleanSent(lpRaw.summary || ''),
        pros: cleanPlainArray(lpRaw.pros).map(cleanSent),
        cons: cleanPlainArray(lpRaw.cons).map(cleanSent),
        badYears: normBadYears(lpRaw.badYears),
        locStar: stripTags(lpRaw.locStar || ''),
        locCung: stripTags(lpRaw.locCung || ''),
        quyenStar: stripTags(lpRaw.quyenStar || ''),
        quyenCung: stripTags(lpRaw.quyenCung || ''),
        khoaStar: stripTags(lpRaw.khoaStar || ''),
        khoaCung: stripTags(lpRaw.khoaCung || ''),
        kyStar: stripTags(lpRaw.kyStar || ''),
        kyCung: stripTags(lpRaw.kyCung || ''),
        locAxisCount: lpRaw.locAxisCount || 0,
        kyAxisCount: lpRaw.kyAxisCount || 0
      } : null;

      const tkt = tktRaw ? {
        score: Math.round(Math.max(15, Math.min(95, +tktRaw.score || 58))),
        label: stripTags(tktRaw.label || ''),
        lead: cleanSent(tktRaw.lead || ''),
        bright: cleanSent(tktRaw.bright || ''),
        caution: cleanSent(tktRaw.caution || ''),
        narrative: cleanSent(tktRaw.narrative || tktRaw.summary || ''),
        summary: cleanSent(tktRaw.summary || ''),
        pros: cleanPlainArray(tktRaw.pros).map(cleanSent),
        cons: cleanPlainArray(tktRaw.cons).map(cleanSent),
        badYears: normBadYears(tktRaw.badYears),
        boChinh: stripTags(tktRaw.boChinh || ''),
        vsMenhNote: cleanSent(tktRaw.vsMenhNote || ''),
        topAspects: cleanPlainArray(tktRaw.topAspects),
        lowAspects: cleanPlainArray(tktRaw.lowAspects)
      } : null;

      const kt = ktRaw ? {
        score: Math.round(Math.max(15, Math.min(95, +ktRaw.score || 58))),
        label: stripTags(ktRaw.label || ''),
        lead: cleanSent(ktRaw.lead || ''),
        bright: cleanSent(ktRaw.bright || ''),
        caution: cleanSent(ktRaw.caution || ''),
        narrative: cleanSent(ktRaw.narrative || ktRaw.summary || ''),
        summary: cleanSent(ktRaw.summary || ''),
        pros: cleanPlainArray(ktRaw.pros).map(cleanSent),
        cons: cleanPlainArray(ktRaw.cons).map(cleanSent),
        alerts: cleanPlainArray(ktRaw.alerts).map(cleanSent),
        badYears: normBadYears(ktRaw.badYears),
        phiSummary: cleanSent(ktRaw.phiSummary || '')
      } : null;

      const availScores = [lp && lp.score, tkt && tkt.score, kt && kt.score].filter(v => typeof v === 'number' && !isNaN(v));
      const overallPct = availScores.length
        ? Math.round(Math.max(15, Math.min(95, availScores.reduce((s, v) => s + v, 0) / availScores.length)))
        : 58;

      const mood = overallPct >= 75
        ? 'Rất thuận'
        : overallPct >= 63
          ? 'Khá sáng'
          : overallPct >= 50
            ? 'Trung bình'
            : 'Cần thận trọng';

      const badYears = mergeBadYears(kt && kt.badYears, lp && lp.badYears, tkt && tkt.badYears, yStart, yEnd, aStart);
      const agePhase = aEnd <= 15 ? 'child' : (aEnd <= 22 ? 'youth' : (aStart >= 60 ? 'elder' : 'adult'));
      const infoCung = INFO[cungKey] || ['vận trình chung', 'mở rộng cơ hội', 'rủi ro phát sinh'];

      // 1. Co hoi noi bat: cau tieng Viet hoan chinh, khong tien to [Phai] va khong cat chu
      const oppPool = [
        tkt && tkt.pros && tkt.pros[0],
        lp && lp.pros && lp.pros[0],
        kt && kt.pros && kt.pros[0],
        lp && lp.pros && lp.pros[1],
        kt && kt.pros && kt.pros[1],
        tkt && tkt.pros && tkt.pros[1]
      ];
      const opportunities = pickDistinctSentences(oppPool, 3);
      if (!opportunities.length) {
        opportunities.push(cleanSent(`Củng cố thế mạnh ${infoCung[0]} tại cung ${cungKey} (${chi}) để tạo đà cho giai đoạn tiếp theo.`));
      }

      // 2. Rui ro can phong: 2 luan diem chinh + 1 muc neu ro cac nam Chi can de phong
      const riskPool = [
        kt && kt.cons && kt.cons[0],
        tkt && tkt.cons && tkt.cons[0],
        lp && lp.cons && lp.cons[0],
        kt && kt.alerts && kt.alerts[0],
        tkt && tkt.cons && tkt.cons[1]
      ];
      const risks = pickDistinctSentences(riskPool, 2);
      if (!risks.length) {
        risks.push(cleanSent(`Giữ kỷ luật quản trị rủi ro và tránh chủ quan trước các biến động về ${infoCung[0]}.`));
      }
      if (badYears.length) {
        const yrText = badYears.map(b => `${b.canChi} (${b.year}${b.age != null ? `, ${b.age} tuổi` : ''})`).join(', ');
        risks.push(cleanSent(`Các năm Chi cần đặc biệt đề phòng: ${yrText} — ${lc1(badYears[0].reason)}.`));
      }

      // 3. Dinh huong thuc chien suc tich (~50% ngan gon hon)
      let leadAction = '';
      if (agePhase === 'elder') {
        leadAction = overallPct >= 70
          ? `Chặng ${hang}t (${cungKey}) thuận khí (${overallPct}/100): an vui gia đạo và giữ sức khỏe tốt.`
          : (overallPct >= 54
            ? `Chặng ${hang}t (${cungKey}) ổn định (${overallPct}/100): giữ nhịp sinh hoạt điều độ và quỹ dự phòng.`
            : `Chặng ${hang}t (${cungKey}) cần thận trọng (${overallPct}/100): ưu tiên sức khỏe và bảo toàn tài sản.`);
      } else {
        leadAction = overallPct >= 75
          ? `Chặng ${hang}t (${cungKey}) rất thuận (${overallPct}/100): mạnh dạn mở rộng mục tiêu trọng tâm.`
          : (overallPct >= 62
            ? `Chặng ${hang}t (${cungKey}) khá sáng (${overallPct}/100): đẩy mạnh sở trường và tích lũy bền.`
            : (overallPct >= 50
              ? `Chặng ${hang}t (${cungKey}) trung bình (${overallPct}/100): đi chắc từng bước và giữ dự phòng.`
              : `Chặng ${hang}t (${cungKey}) thử thách (${overallPct}/100): giữ ổn định, tránh mạo hiểm dàn trải.`));
      }

      const selfAuthAdult = lp && ['Mệnh', 'Quan Lộc', 'Tài Bạch', 'Điền Trạch'].includes(lp.quyenCung) && overallPct >= 60;
      const workMoneyAction = agePhase === 'child'
        ? 'Chú trọng sức khỏe, nếp học đều và môi trường bạn bè lành mạnh.'
        : (agePhase === 'youth'
          ? 'Tập trung rèn chuyên môn, kỹ năng nghề nghiệp và kỷ luật chi tiêu.'
          : (agePhase === 'elder'
            ? 'Giữ nhịp sống an nhàn, tránh ôm đồm mở rộng đầu tư mới.'
            : (selfAuthAdult
              ? 'Có thể chủ động điều hành hoặc tự chủ công việc với hợp đồng minh bạch và chốt lời đúng lúc.'
              : 'Làm sâu chuyên môn, chọn đối tác rõ ràng và tránh đứng tên vay hộ hay lướt sóng.')));

      const familyAction = (lp && ['Phu Thê', 'Điền Trạch', 'Phúc Đức', 'Phụ Mẫu'].includes(lp.kyCung))
        ? `Giữ hòa khí gia đạo và xử lý sớm việc liên quan ${INFO[lp.kyCung] ? INFO[lp.kyCung][0] : 'gia đình'}.`
        : 'Giữ ranh giới rõ giữa tình cảm và tiền bạc để hậu phương vững.';

      const yearAction = badYears.length
        ? `Riêng năm ${badYears.map(b => `${b.canChi} (${b.year})`).join(', ')} giữ nhịp an toàn (${lc1(badYears[0].reason)}).`
        : '';

      const guidance = cleanSent([leadAction, workMoneyAction, familyAction, yearAction].filter(Boolean).join(' '));

      const schoolParts = [];
      if (lp) schoolParts.push(`Lương Phái ${lp.score}%`);
      if (tkt) schoolParts.push(`Nam Phái TK ${tkt.score}%`);
      if (kt) schoolParts.push(`Khâm Thiên ${kt.score}%`);
      const summary = cleanSent(`Đại vận ${idx + 1} (${hang} tuổi${yStart != null && yEnd != null ? `, ${yStart}–${yEnd}` : ''}) tại ${can ? can + ' ' : ''}${chi} (${cungKey}) đạt ${overallPct}/100 · ${mood}${schoolParts.length ? ' [' + schoolParts.join(' · ') + ']' : ''}.`);

      return {
        order: idx + 1,
        idx,
        dvIndex: idx,
        cellIdx,
        palaceIdx: cellIdx,
        chi,
        can,
        cungKey,
        palaceName: cungKey,
        hang,
        aStart,
        aEnd,
        ageFrom: aStart,
        ageTo: aEnd,
        yStart,
        yEnd,
        yFrom: yStart,
        yTo: yEnd,
        isCurrent: false,
        overallPct,
        mood,
        label: mood,
        badge: mood,
        lp,
        tkt,
        kt,
        opportunities,
        risks,
        badYears,
        guidance,
        summary
      };
    });

    // Danh dau currentIdx, bestIdx, watchIdx
    let currentIdx = -1;
    if (currentAge != null && !isNaN(currentAge)) {
      currentIdx = cycles.findIndex(c => currentAge >= c.aStart && currentAge <= c.aEnd);
      if (currentIdx < 0 && cycles.length) {
        currentIdx = currentAge < cycles[0].aStart ? 0 : cycles.length - 1;
      }
    } else {
      currentIdx = cycles.findIndex(c => {
        const k = findMatch(ktList, { cellIdx: c.cellIdx, aStart: c.aStart });
        const l = findMatch(lpList, { cellIdx: c.cellIdx, aStart: c.aStart });
        const t = findMatch(tktList, { cellIdx: c.cellIdx, aStart: c.aStart });
        return (k && k.isCurrent) || (l && l.isCurrent) || (t && t.isCurrent);
      });
      if (currentIdx < 0 && cycles.length) currentIdx = 0;
    }

    let bestIdx = cycles.length ? 0 : -1;
    let watchIdx = cycles.length ? 0 : -1;
    cycles.forEach((c, idx) => {
      c.isCurrent = (idx === currentIdx);
      if (c.overallPct > cycles[bestIdx].overallPct) bestIdx = idx;
      if (c.overallPct < cycles[watchIdx].overallPct) watchIdx = idx;
    });

    const topOverallPct = (currentIdx >= 0 && cycles[currentIdx]) ? cycles[currentIdx].overallPct : 58;

    return {
      currentIdx,
      bestIdx,
      watchIdx,
      overallPct: topOverallPct,
      cycles
    };
  }

  // Expose ngay Phan A cho Muc 8 (#tv-khamthien-panel) va Muc 11 (#xnh-wrap)
  if (typeof window !== 'undefined') {
    window.__KT_buildDaiVanHtml = buildKTDaiVanHtml;
  }

  // ===== 4. DELEGATION TREN DOCUMENT CHO .kt-dv2-head, .kt-dv2-yr-head & 9. TINH HAN LUONG PHAI =====
  let docDelegated = false;
  function wireDocumentDelegation() {
    if (docDelegated || typeof document === 'undefined') return;
    docDelegated = true;

    document.addEventListener('click', function (e) {
      // Accordion 9. Tinh Han Luong Phai (ho tro moi container)
      const lphDvHead = e.target && e.target.closest ? e.target.closest('[data-xnh-lph="dv"]') : null;
      if (lphDvHead) {
        e.stopPropagation();
        const item = lphDvHead.closest('.lp-dv-item');
        const grid = lphDvHead.closest('.lp-dv-grid');
        if (item && grid) {
          const wasOpen = item.classList.contains('open');
          grid.querySelectorAll('.lp-dv-item.open').forEach(el => { if (el !== item) el.classList.remove('open'); });
          item.classList.toggle('open', !wasOpen);
        }
        return;
      }
      const lphLnHead = e.target && e.target.closest ? e.target.closest('[data-xnh-lph="ln"]') : null;
      if (lphLnHead) {
        e.stopPropagation();
        const item = lphLnHead.closest('.lp-ln-item');
        const list = lphLnHead.closest('.lp-ln-list');
        if (item && list) {
          const wasOpen = item.classList.contains('open');
          list.querySelectorAll('.lp-ln-item.open').forEach(el => { if (el !== item) el.classList.remove('open'); });
          item.classList.toggle('open', !wasOpen);
        }
        return;
      }

      // Accordion Dai Van Khâm Thien (.kt-dv2-head): chi mo 1 DV tai 1 thoi diem
      const dvHead = e.target && e.target.closest ? e.target.closest('.kt-dv2-head') : null;
      if (dvHead) {
        const item = dvHead.closest('.kt-dv2-item');
        const list = dvHead.closest('.kt-dv2-list');
        if (item && list) {
          const wasOpen = item.classList.contains('open');
          list.querySelectorAll('.kt-dv2-item.open').forEach(el => {
            if (el !== item) el.classList.remove('open');
          });
          item.classList.toggle('open', !wasOpen);
        }
        return;
      }

      // Accordion tung nam Luu Nien ben trong Dai Van Khâm Thien (.kt-dv2-yr-head)
      const yrHead = e.target && e.target.closest ? e.target.closest('.kt-dv2-yr-head') : null;
      if (yrHead) {
        const yrItem = yrHead.closest('.kt-dv2-yr-item');
        const yrList = yrHead.closest('.kt-dv2-yr-list');
        if (yrItem && yrList) {
          const wasOpen = yrItem.classList.contains('open');
          yrList.querySelectorAll('.kt-dv2-yr-item.open').forEach(el => {
            if (el !== yrItem) el.classList.remove('open');
          });
          yrItem.classList.toggle('open', !wasOpen);
        }
      }
    });
  }

  // ===== 5. CHEN CSS CHUAN BRAND GOLD + DARK MODE + RESPONSIVE (#xnh-style) =====
  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('xnh-style')) return;
    const st = document.createElement('style');
    st.id = 'xnh-style';
    st.textContent = `
/* ===== GLOBAL .kt-dv2-* (dung chung Muc 8 & Muc 11) ===== */
.kt-dv2-wrap{--xnh-gold:#C9922E;--xnh-gold-dark:#A67520;--xnh-gold-light:#FFF8E7;--xnh-gold-border:#E5B84D;--xnh-tech:#111111;--xnh-explain:#1565C0;--xnh-bg:#FFFFFF;--xnh-card:#FFFDF5;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:var(--xnh-tech);line-height:1.6}
.kt-dv2-wrap *{box-sizing:border-box}
.kt-dv2-intro{background:var(--xnh-gold-light);border:1px solid var(--xnh-gold-border);border-left:4px solid var(--xnh-gold);border-radius:6px;padding:8px 11px;margin-bottom:10px;font-size:13.5px;color:#111111}
.kt-dv2-empty{padding:12px;background:#FFF8E7;border:1px dashed #E5B84D;border-radius:6px;color:#1565C0;font-weight:700;text-align:center}
.kt-dv2-list{display:flex;flex-direction:column;gap:8px}
.kt-dv2-item{border:1px solid var(--xnh-gold-border);border-left:5px solid var(--xnh-gold);border-radius:7px;background:var(--xnh-bg);overflow:hidden;transition:box-shadow .15s}
.kt-dv2-item.kt-dv2-loc{border-left-color:#1b9e20}
.kt-dv2-item.kt-dv2-ky{border-left-color:#cc0000}
.kt-dv2-item.kt-dv2-binh{border-left-color:#C9922E}
.kt-dv2-item.kt-dv2-cur{box-shadow:0 0 0 2px rgba(201,146,46,.35)}
.kt-dv2-head{width:100%;text-align:left;background:#FFF8E7;border:1.5px solid #D9C382;border-radius:9px;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);padding:8px 12px;min-height:42px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px 10px;color:#064E3B;font-family:inherit;font-size:13.5px;font-weight:700;line-height:1.3;transition:background .15s,border-color .15s,box-shadow .15s}
.kt-dv2-head:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
.kt-dv2-item.open>.kt-dv2-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
.kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung,.kt-dv2-item.open>.kt-dv2-head .kt-dv2-age,.kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev{color:#FEF3C7}
.kt-dv2-head-main{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.kt-dv2-age{font-weight:800;font-size:14px;color:#064E3B}
.kt-dv2-cung{font-size:13.5px;color:#064E3B}
.kt-dv2-head-right{display:flex;align-items:center;gap:8px;margin-left:auto}
.kt-dv2-status{display:inline-flex;align-items:center;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:800;white-space:nowrap}
.kt-dv2-st-loc{background:#e6f4ea;color:#137333;border:1px solid #a8dab5}
.kt-dv2-st-ky{background:#fce8e6;color:#c5221f;border:1px solid #f6aea9}
.kt-dv2-st-binh{background:#fef7e0;color:#8a5200;border:1px solid #fde293}
.kt-dv2-chev{font-size:14px;font-weight:800;transition:transform .15s}
.kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev{transform:rotate(180deg)}
.kt-dv2-body{display:none;padding:10px 12px;background:var(--xnh-bg);color:#111111}
.kt-dv2-item.open>.kt-dv2-body{display:block}
.kt-dv2-sec{margin-bottom:10px}
.kt-dv2-sec-t{font-weight:800;font-size:13.8px;color:#A67520;border-bottom:1px solid #E5B84D;padding-bottom:3px;margin-bottom:6px}
.kt-dv2-roles{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
.kt-dv2-role-chip{background:#FFFDF5;border:1px solid #E5B84D;border-radius:5px;padding:4px 5px;font-size:12px;line-height:1.3;text-align:center}
.kt-dv2-role-chip span{display:block;color:#5D3800}
.kt-dv2-role-chip small{display:block;color:#111111;font-size:11px;margin-top:1px}
.kt-dv2-ul{margin:4px 0;padding-left:18px}
.kt-dv2-ul li{margin-bottom:5px;color:#111111;font-size:13.5px}
.kt-dv2-nt{display:inline-block;padding:0 5px;border-radius:4px;font-size:11.5px;font-weight:700;margin:0 2px}
.kt-dv2-nt.is-nga{background:#e6f4ea;color:#137333;border:1px solid #a8dab5}
.kt-dv2-nt.is-tha{background:#f1f5f9;color:#475569;border:1px solid #cbd5e1}
.kt-dv2-subhit{margin-top:3px;font-size:12.5px;color:#334155}
.kt-dv2-tag{display:inline-block;padding:0 5px;border-radius:4px;font-size:11.5px;font-weight:700;margin-right:4px}
.kt-dv2-tag.tag-tu{background:#fff3cd;color:#7a4f01;border:1px solid #ffe082}
.kt-dv2-tag.tag-ht{background:#e8f0fe;color:#174ea6;border:1px solid #aecbfa}
.kt-dv2-td-box{background:#FFF8E7;border:1px solid #E5B84D;border-radius:5px;padding:6px 9px;margin-top:6px;font-size:13px;color:#111111}
.kt-dv2-alert{border-radius:5px;padding:7px 9px;margin-top:6px;font-size:13px;line-height:1.5;color:#111111}
.kt-dv2-alert.alert-ky{background:#fff5f5;border:1px solid #fca5a5;border-left:4px solid #cc0000}
.kt-dv2-alert.alert-danger{background:#fef2f2;border:1px solid #f87171;border-left:4px solid #b91c1c}
.kt-dv2-alert.alert-warn{background:#fffbeb;border:1px solid #fcd34d;border-left:4px solid #d97706}
.kt-dv2-kl{color:#1565C0!important;background:#eef5ff;border:1px solid #bfd7ff;border-radius:6px;padding:7px 10px;margin:6px 0;font-size:13.5px;line-height:1.55;font-style:normal!important}
.kt-dv2-kl *{color:#1565C0!important;font-style:normal!important}
.kt-dv2-yr-list{display:flex;flex-direction:column;gap:5px}
.kt-dv2-yr-item{border:1px solid #cbd5e1;border-radius:5px;background:#FFFFFF;overflow:hidden}
.kt-dv2-yr-item.kt-dv2-yr-now{border:2px solid #C9922E;background:#FFFDF5}
.kt-dv2-yr-head{width:100%;text-align:left;background:#FFF8E7;border:1.5px solid #D9C382;border-radius:9px;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);padding:8px 12px;min-height:42px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-family:inherit;font-size:13.5px;font-weight:700;line-height:1.3;color:#064E3B;transition:background .15s,border-color .15s,box-shadow .15s}
.kt-dv2-yr-head:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
.kt-dv2-yr-item.open>.kt-dv2-yr-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
.kt-dv2-yr-item.open>.kt-dv2-yr-head b,.kt-dv2-yr-item.open>.kt-dv2-yr-head .kt-dv2-yr-chev{color:#FEF3C7}
.kt-dv2-yr-title{display:flex;flex-wrap:wrap;align-items:center;gap:5px}
.kt-dv2-yr-meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px}
.kt-dv2-yr-pill{padding:1px 7px;border-radius:10px;font-weight:700;font-size:11.5px}
.kt-dv2-yr-pill.yr-loc{background:#e6f4ea;color:#137333;border:1px solid #a8dab5}
.kt-dv2-yr-pill.yr-ky{background:#fce8e6;color:#c5221f;border:1px solid #f6aea9}
.kt-dv2-yr-pill.yr-mix{background:#fef7e0;color:#8a5200;border:1px solid #fde293}
.kt-dv2-yr-pill.yr-binh{background:#f1f5f9;color:#475569;border:1px solid #cbd5e1}
.kt-dv2-yr-chev{font-size:12px;transition:transform .15s}
.kt-dv2-yr-item.open>.kt-dv2-yr-head .kt-dv2-yr-chev{transform:rotate(180deg)}
.kt-dv2-yr-body{display:none;padding:8px 10px;background:#FFFFFF;font-size:13px}
.kt-dv2-yr-item.open>.kt-dv2-yr-body{display:block}
.kt-dv2-yr-summary-line{display:flex;flex-wrap:wrap;gap:6px 14px;background:#FFFDF5;border:1px dashed #E5B84D;border-radius:5px;padding:5px 8px;margin-bottom:6px;font-size:12.5px}
.kt-dv2-layer{color:#111111}
.kt-dv2-wrap .kt-b{display:inline-block;padding:0 6px;font-size:11.5px;font-weight:800;border-radius:3px;color:#fff;margin:0 1px}
.kt-dv2-wrap .kt-b-A{background:#1b9e20}
.kt-dv2-wrap .kt-b-B{background:#7b1fa2}
.kt-dv2-wrap .kt-b-C{background:#0044cc}
.kt-dv2-wrap .kt-b-D{background:#cc0000}
.kt-dv2-wrap .kt-now{background:#ffd54f;color:#111111;padding:1px 6px;border-radius:4px;font-size:11.5px;font-weight:800}

/* ===== MODULE 11 SHELL (#xnh-wrap) ===== */
#xnh-wrap{
  --xnh-gold:#C9922E;--xnh-gold-dark:#A67520;--xnh-gold-light:#FFF8E7;--xnh-gold-border:#E5B84D;
  --xnh-tech:#111111;--xnh-explain:#1565C0;--xnh-bg:#FFFDF5;--xnh-card:#FFFFFF;
  width:100%;max-width:950px;margin:10px auto;padding:12px;box-sizing:border-box;
  background:var(--xnh-bg);border:1.5px solid var(--xnh-gold-border);border-top:3px solid var(--xnh-gold);
  border-radius:8px;color:var(--xnh-tech);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;
  font-size:14.5px;line-height:1.6;-webkit-text-size-adjust:100%
}
#xnh-wrap *{box-sizing:border-box;max-width:100%}
#xnh-wrap .xnh-head{
  background:linear-gradient(90deg,#C9922E 0%,#A67520 100%);color:#FFFFFF;
  padding:9px 12px;border-radius:6px;margin-bottom:10px;
  display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px
}
#xnh-wrap .xnh-head-title{font-weight:800;font-size:15.5px}
#xnh-wrap .xnh-head-sub{font-size:12.5px;font-weight:700;background:rgba(255,255,255,.18);padding:2px 9px;border-radius:12px}
#xnh-wrap .xnh-school-bar{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}
#xnh-wrap .xnh-school-btn{
  min-height:42px;padding:8px 12px;border-radius:9px;cursor:pointer;text-align:center;
  background:#FFF8E7;color:#064E3B;border:1.5px solid #D9C382;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  font-family:inherit;font-size:13.5px;font-weight:700;line-height:1.3;transition:all .15s
}
#xnh-wrap .xnh-school-btn:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
#xnh-wrap .xnh-school-btn.active{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border:1.5px solid #C9922E;
  box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)
}
#xnh-wrap .xnh-guide{
  background:var(--xnh-gold-light);border:1px dashed var(--xnh-gold-border);border-radius:6px;
  padding:10px 12px;color:#1565C0;font-weight:600;font-size:13.8px
}
#xnh-wrap .xnh-body{margin-top:4px}

/* ===== SCOPED LUONG PHAI TRONG #xnh-wrap ===== */
#xnh-wrap .lp-card{border-left:4px solid #C9922E;background:#FFFDF5;border:1px solid #E5B84D;border-left-width:4px;padding:10px 12px;margin-bottom:10px;border-radius:0 6px 6px 0;color:#111111}
#xnh-wrap .lp-card.ky-card{border-left-color:#cc0000;background:#fff5f5;border-color:#fca5a5}
#xnh-wrap .lp-card-title{font-weight:800;font-size:14.5px;margin-bottom:6px;color:#5D3800}
#xnh-wrap .lp-ctrl{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;font-size:13.5px}
#xnh-wrap .lp-ctrl label{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#111111}
#xnh-wrap .lp-ctrl select,#xnh-wrap .lp-ctrl input{font-size:13.5px;padding:5px 8px;min-height:36px;border:1px solid #C9922E;border-radius:5px;background:#FFFFFF;color:#111111}
#xnh-wrap .lp-ctrl input{width:95px}
#xnh-wrap .lp-dim{color:#475569;font-size:12.5px}
#xnh-wrap .lp-dv-grid{display:flex;flex-direction:column;gap:8px;margin-top:8px}
#xnh-wrap .lp-dv-item{border:1px solid #E5B84D;border-radius:6px;background:#FFFFFF;overflow:hidden}
#xnh-wrap .lp-dv-item.active-dv{border:2px solid #C9922E;box-shadow:0 2px 6px rgba(201,146,46,.22)}
#xnh-wrap .lp-dv-head{padding:8px 12px;min-height:42px;border-radius:9px;background:#FFF8E7;border:1.5px solid #D9C382;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);cursor:pointer;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;color:#064E3B;font-size:13.5px;font-weight:700;line-height:1.3;transition:background .15s,border-color .15s,box-shadow .15s}
#xnh-wrap .lp-dv-head:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
#xnh-wrap .lp-dv-item.open>.lp-dv-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
#xnh-wrap .lp-dv-item.open>.lp-dv-head span:not(.lp-score-pill):not(.lp-badge){color:#FEF3C7!important}
#xnh-wrap .lp-dv-item.open>.lp-dv-head .lp-score-pill{background:rgba(255,255,255,.94);color:#111111!important}
#xnh-wrap .lp-dv-item.open>.lp-dv-head .lp-sc-good{color:#137333!important}
#xnh-wrap .lp-dv-item.open>.lp-dv-head .lp-sc-neutral{color:#8a5200!important}
#xnh-wrap .lp-dv-item.open>.lp-dv-head .lp-sc-bad{color:#c5221f!important}
#xnh-wrap .lp-dv-body{display:none;padding:11px;background:#FFFFFF;color:#111111}
#xnh-wrap .lp-dv-item.open>.lp-dv-body{display:block}
#xnh-wrap .lp-essay-box{background:#eef5ff;border:1px solid #bfd7ff;border-left:4px solid #1565C0;padding:9px 12px;border-radius:5px;color:#1565C0;line-height:1.65;margin-bottom:10px}
#xnh-wrap .lp-essay-box p{margin:0;color:#1565C0!important}
#xnh-wrap .lp-ln-list{display:flex;flex-direction:column;gap:6px;margin-top:8px}
#xnh-wrap .lp-ln-item{border:1px solid #cbd5e1;border-radius:5px;background:#FFFFFF;overflow:hidden}
#xnh-wrap .lp-ln-item.cur-ln{border:1.5px solid #1565C0;background:#f8fbff}
#xnh-wrap .lp-ln-head{padding:8px 12px;min-height:42px;border-radius:9px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;background:#FFF8E7;border:1.5px solid #D9C382;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);color:#064E3B;font-size:13.5px;font-weight:700;line-height:1.3;transition:background .15s,border-color .15s,box-shadow .15s}
#xnh-wrap .lp-ln-head:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
#xnh-wrap .lp-ln-item.open>.lp-ln-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
#xnh-wrap .lp-ln-item.open>.lp-ln-head b,#xnh-wrap .lp-ln-item.open>.lp-ln-head span:not(.lp-score-pill){color:#FEF3C7}
#xnh-wrap .lp-ln-body{display:none;padding:10px;background:#FFFFFF;color:#111111}
#xnh-wrap .lp-ln-item.open>.lp-ln-body{display:block}
#xnh-wrap .lp-m-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-top:8px}
#xnh-wrap .lp-m-card{border:1px solid #E5B84D;border-radius:5px;padding:8px 10px;background:#FFFDF5;font-size:13px;color:#111111}
#xnh-wrap .lp-score-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:800;white-space:nowrap}
#xnh-wrap .lp-sc-good{background:#e6f4ea;color:#137333;border:1px solid #a8dab5}
#xnh-wrap .lp-sc-neutral{background:#fef7e0;color:#8a5200;border:1px solid #fde293}
#xnh-wrap .lp-sc-bad{background:#fce8e6;color:#c5221f;border:1px solid #f6aea9}
#xnh-wrap .lp-badge{display:inline-block;padding:1px 6px;font-size:11px;font-weight:800;border-radius:3px;color:#fff;margin:0 2px}
#xnh-wrap .lp-b-loc{background:#1b9e20}
#xnh-wrap .lp-b-quyen{background:#7b1fa2}
#xnh-wrap .lp-b-khoa{background:#0044cc}
#xnh-wrap .lp-b-ky{background:#cc0000}

/* ===== SCOPED NAM PHAI TK TRONG #xnh-wrap ===== */
#xnh-wrap .dv-sum{background:#FFF8E7;border:1px solid #E5B84D;border-radius:6px;padding:8px 10px;margin-bottom:10px}
#xnh-wrap .kl{color:#1565C0!important;font-weight:600;font-style:normal!important}
#xnh-wrap .kl *{color:#1565C0!important;font-style:normal!important}
#xnh-wrap .mu{font-size:13.5px;color:#111111}
#xnh-wrap .kb{display:inline-block;padding:1px 9px;border-radius:12px;border:1.5px solid #1565C0;background:#eef5ff;color:#1565C0;font-weight:700;font-size:12.5px;white-space:nowrap}
#xnh-wrap .cd{background:#FFFFFF;border:1px solid #d0d7de;border-left:5px solid #94a3b8;padding:8px 10px;margin:7px 0;border-radius:5px;color:#111111}
#xnh-wrap .tg{border-left-color:#1b9e20}
#xnh-wrap .tb{border-left-color:#cc0000}
#xnh-wrap .tn{border-left-color:#d97706}
#xnh-wrap .g2{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:6px}
#xnh-wrap .g2 .cd{margin:0}
#xnh-wrap .td-acc{border:1px solid #E5B84D;border-radius:6px;margin:7px 0;overflow:hidden;background:#FFFFFF}
#xnh-wrap .td-acc-head{width:100%;text-align:left;background:#FFF8E7;border:1.5px solid #D9C382;border-radius:9px;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);padding:8px 12px;min-height:42px;font-family:inherit;font-weight:700;font-size:13.5px;line-height:1.3;color:#064E3B;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;transition:background .15s,border-color .15s,box-shadow .15s}
#xnh-wrap .td-acc-head:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B;box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8)}
#xnh-wrap .td-acc.open>.td-acc-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
#xnh-wrap .td-acc.open>.td-acc-head b,#xnh-wrap .td-acc.open>.td-acc-head span:not(.td-pct-pill){color:#FEF3C7}
#xnh-wrap .td-acc.open>.td-acc-head .td-pct-pill{background:rgba(255,255,255,.94)}
#xnh-wrap .td-acc-body{display:none;padding:9px 11px;background:#FFFFFF;color:#111111}
#xnh-wrap .td-acc.open>.td-acc-body{display:block}
#xnh-wrap .dv-acc-in{margin:6px 0 6px 4px;border-color:#cbd5e1}
#xnh-wrap .dv-acc-in>.td-acc-head{background:#FFF8E7;border:1.5px solid #D9C382;border-radius:9px;box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);font-size:13.5px;padding:8px 12px;min-height:42px;color:#064E3B}
#xnh-wrap .dv-acc-in.open>.td-acc-head{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18)}
#xnh-wrap .dv-lbl-g{display:inline-block;background:#dcfce7;color:#15803d;border:1px solid #86efac;border-radius:4px;padding:2px 8px;font-weight:700;font-size:13px;margin:7px 0 3px}
#xnh-wrap .dv-lbl-b{display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5;border-radius:4px;padding:2px 8px;font-weight:700;font-size:13px;margin:7px 0 3px}
#xnh-wrap .td-pct-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:12px;font-weight:700;font-size:12px;white-space:nowrap}
#xnh-wrap .pct-good{background:#dcfce7;color:#15803d;border:1px solid #86efac}
#xnh-wrap .pct-bad{background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5}
#xnh-wrap .pct-mid{background:#fef3c7;color:#b45309;border:1px solid #fde68a}
#xnh-wrap .td-meter-wrap{margin:6px 0 8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:7px 10px}
#xnh-wrap .td-meter-top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:13.5px;margin-bottom:4px;flex-wrap:wrap;gap:4px}
#xnh-wrap .td-meter-bar,#xnh-wrap .meter-bar{width:100%;height:10px;background:#fee2e2;border-radius:5px;overflow:hidden;display:flex;border:1px solid #cbd5e1}
#xnh-wrap .td-meter-fill-g{background:linear-gradient(90deg,#16a34a,#22c55e);height:100%}
#xnh-wrap .td-meter-fill-b{background:linear-gradient(90deg,#ef4444,#dc2626);height:100%}
#xnh-wrap h4{margin:12px 0 6px;font-size:15px;font-weight:800;color:#5D3800;border-bottom:2px solid #E5B84D;padding-bottom:3px}

/* ===== RESPONSIVE 768px & 375px ===== */
@media (max-width:768px){
  #xnh-wrap{padding:9px}
  #xnh-wrap .xnh-school-bar{grid-template-columns:1fr}
  #xnh-wrap .g2{grid-template-columns:1fr}
  .kt-dv2-roles{grid-template-columns:repeat(3,1fr)}
}
@media (max-width:480px){
  #xnh-wrap{padding:7px;font-size:14px}
  #xnh-wrap .xnh-school-btn{font-size:13.5px;padding:8px 12px;min-height:42px}
  .kt-dv2-roles{grid-template-columns:repeat(2,1fr)}
  .kt-dv2-head,.kt-dv2-yr-head,#xnh-wrap .lp-dv-head,#xnh-wrap .lp-ln-head,#xnh-wrap .td-acc-head{padding:8px 12px;min-height:42px}
  #xnh-wrap .lp-m-grid{grid-template-columns:1fr}
}

/* ===== DARK MODE (html.dark, body.dark, [data-theme="dark"], .dark-mode) ===== */
html.dark #xnh-wrap,body.dark #xnh-wrap,[data-theme="dark"] #xnh-wrap,.dark-mode #xnh-wrap{
  --xnh-bg:#141923;--xnh-card:#1c2331;--xnh-gold-light:#262116;--xnh-tech:#f1f5f9;--xnh-explain:#7dd3fc;
  background:#141923!important;color:#f1f5f9!important;border-color:#b48327!important
}
html.dark #xnh-wrap .xnh-head,body.dark #xnh-wrap .xnh-head,[data-theme="dark"] #xnh-wrap .xnh-head,.dark-mode #xnh-wrap .xnh-head{
  background:linear-gradient(90deg,#7a5110 0%,#5d3b08 100%)!important;color:#FFFFFF!important
}
html.dark #xnh-wrap p,body.dark #xnh-wrap p,[data-theme="dark"] #xnh-wrap p,.dark-mode #xnh-wrap p,
html.dark #xnh-wrap li,body.dark #xnh-wrap li,[data-theme="dark"] #xnh-wrap li,.dark-mode #xnh-wrap li,
html.dark .kt-dv2-wrap li,body.dark .kt-dv2-wrap li,[data-theme="dark"] .kt-dv2-wrap li,.dark-mode .kt-dv2-wrap li{
  color:#f1f5f9!important
}
/* Vuot qua quy tac global strong, b { color: #0f172a !important } trong style.css */
html.dark #xnh-wrap b,body.dark #xnh-wrap b,[data-theme="dark"] #xnh-wrap b,.dark-mode #xnh-wrap b,
html.dark #xnh-wrap strong,body.dark #xnh-wrap strong,[data-theme="dark"] #xnh-wrap strong,.dark-mode #xnh-wrap strong,
html.dark .kt-dv2-wrap b,body.dark .kt-dv2-wrap b,[data-theme="dark"] .kt-dv2-wrap b,.dark-mode .kt-dv2-wrap b,
html.dark .kt-dv2-wrap strong,body.dark .kt-dv2-wrap strong,[data-theme="dark"] .kt-dv2-wrap strong,.dark-mode .kt-dv2-wrap strong{
  color:#f8fafc!important
}
html.dark #xnh-wrap .xnh-school-btn,body.dark #xnh-wrap .xnh-school-btn,[data-theme="dark"] #xnh-wrap .xnh-school-btn,.dark-mode #xnh-wrap .xnh-school-btn{
  background:#FFF8E7!important;color:#064E3B!important;border-color:#D9C382!important;
  box-shadow:0 2px 5px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.7)!important
}
html.dark #xnh-wrap .xnh-school-btn:hover,body.dark #xnh-wrap .xnh-school-btn:hover,[data-theme="dark"] #xnh-wrap .xnh-school-btn:hover,.dark-mode #xnh-wrap .xnh-school-btn:hover{
  background:#FEF3C7!important;color:#064E3B!important;border-color:#C9922E!important;
  box-shadow:0 3px 8px rgba(0,0,0,.45)!important
}
html.dark #xnh-wrap .xnh-school-btn.active,body.dark #xnh-wrap .xnh-school-btn.active,[data-theme="dark"] #xnh-wrap .xnh-school-btn.active,.dark-mode #xnh-wrap .xnh-school-btn.active{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%)!important;color:#FEF3C7!important;border-color:#C9922E!important;
  box-shadow:0 2px 8px rgba(6,78,59,.45)!important
}
html.dark #xnh-wrap .xnh-guide,body.dark #xnh-wrap .xnh-guide,[data-theme="dark"] #xnh-wrap .xnh-guide,.dark-mode #xnh-wrap .xnh-guide{
  background:#1c2331!important;color:#7dd3fc!important;border-color:#b48327!important
}
html.dark .kt-dv2-wrap,body.dark .kt-dv2-wrap,[data-theme="dark"] .kt-dv2-wrap,.dark-mode .kt-dv2-wrap{
  color:#f1f5f9!important
}
html.dark .kt-dv2-intro,body.dark .kt-dv2-intro,[data-theme="dark"] .kt-dv2-intro,.dark-mode .kt-dv2-intro{
  background:#262116!important;color:#fde68a!important;border-color:#b48327!important
}
html.dark .kt-dv2-intro b,body.dark .kt-dv2-intro b,[data-theme="dark"] .kt-dv2-intro b,.dark-mode .kt-dv2-intro b{
  color:#FFF8E7!important
}
html.dark .kt-dv2-item,body.dark .kt-dv2-item,[data-theme="dark"] .kt-dv2-item,.dark-mode .kt-dv2-item,
html.dark .kt-dv2-body,body.dark .kt-dv2-body,[data-theme="dark"] .kt-dv2-body,.dark-mode .kt-dv2-body,
html.dark .kt-dv2-yr-item,body.dark .kt-dv2-yr-item,[data-theme="dark"] .kt-dv2-yr-item,.dark-mode .kt-dv2-yr-item,
html.dark .kt-dv2-yr-body,body.dark .kt-dv2-yr-body,[data-theme="dark"] .kt-dv2-yr-body,.dark-mode .kt-dv2-yr-body,
html.dark #xnh-wrap .lp-dv-item,body.dark #xnh-wrap .lp-dv-item,[data-theme="dark"] #xnh-wrap .lp-dv-item,.dark-mode #xnh-wrap .lp-dv-item,
html.dark #xnh-wrap .lp-dv-body,body.dark #xnh-wrap .lp-dv-body,[data-theme="dark"] #xnh-wrap .lp-dv-body,.dark-mode #xnh-wrap .lp-dv-body,
html.dark #xnh-wrap .lp-ln-item,body.dark #xnh-wrap .lp-ln-item,[data-theme="dark"] #xnh-wrap .lp-ln-item,.dark-mode #xnh-wrap .lp-ln-item,
html.dark #xnh-wrap .lp-ln-body,body.dark #xnh-wrap .lp-ln-body,[data-theme="dark"] #xnh-wrap .lp-ln-body,.dark-mode #xnh-wrap .lp-ln-body,
html.dark #xnh-wrap .td-acc,body.dark #xnh-wrap .td-acc,[data-theme="dark"] #xnh-wrap .td-acc,.dark-mode #xnh-wrap .td-acc,
html.dark #xnh-wrap .td-acc-body,body.dark #xnh-wrap .td-acc-body,[data-theme="dark"] #xnh-wrap .td-acc-body,.dark-mode #xnh-wrap .td-acc-body,
html.dark #xnh-wrap .cd,body.dark #xnh-wrap .cd,[data-theme="dark"] #xnh-wrap .cd,.dark-mode #xnh-wrap .cd{
  background:#1c2331!important;color:#f1f5f9!important;border-color:#334155!important
}
html.dark .kt-dv2-yr-item.kt-dv2-yr-now,body.dark .kt-dv2-yr-item.kt-dv2-yr-now,[data-theme="dark"] .kt-dv2-yr-item.kt-dv2-yr-now,.dark-mode .kt-dv2-yr-item.kt-dv2-yr-now{
  background:#231d12!important;border-color:#C9922E!important
}
html.dark .kt-dv2-head,body.dark .kt-dv2-head,[data-theme="dark"] .kt-dv2-head,.dark-mode .kt-dv2-head,
html.dark .kt-dv2-yr-head,body.dark .kt-dv2-yr-head,[data-theme="dark"] .kt-dv2-yr-head,.dark-mode .kt-dv2-yr-head,
html.dark #xnh-wrap .lp-dv-head,body.dark #xnh-wrap .lp-dv-head,[data-theme="dark"] #xnh-wrap .lp-dv-head,.dark-mode #xnh-wrap .lp-dv-head,
html.dark #xnh-wrap .lp-ln-head,body.dark #xnh-wrap .lp-ln-head,[data-theme="dark"] #xnh-wrap .lp-ln-head,.dark-mode #xnh-wrap .lp-ln-head,
html.dark #xnh-wrap .td-acc-head,body.dark #xnh-wrap .td-acc-head,[data-theme="dark"] #xnh-wrap .td-acc-head,.dark-mode #xnh-wrap .td-acc-head{
  background:#FFF8E7!important;color:#064E3B!important;border-color:#D9C382!important;
  box-shadow:0 2px 5px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.7)!important
}
html.dark .kt-dv2-head:hover,body.dark .kt-dv2-head:hover,[data-theme="dark"] .kt-dv2-head:hover,.dark-mode .kt-dv2-head:hover,
html.dark .kt-dv2-yr-head:hover,body.dark .kt-dv2-yr-head:hover,[data-theme="dark"] .kt-dv2-yr-head:hover,.dark-mode .kt-dv2-yr-head:hover,
html.dark #xnh-wrap .lp-dv-head:hover,body.dark #xnh-wrap .lp-dv-head:hover,[data-theme="dark"] #xnh-wrap .lp-dv-head:hover,.dark-mode #xnh-wrap .lp-dv-head:hover,
html.dark #xnh-wrap .lp-ln-head:hover,body.dark #xnh-wrap .lp-ln-head:hover,[data-theme="dark"] #xnh-wrap .lp-ln-head:hover,.dark-mode #xnh-wrap .lp-ln-head:hover,
html.dark #xnh-wrap .td-acc-head:hover,body.dark #xnh-wrap .td-acc-head:hover,[data-theme="dark"] #xnh-wrap .td-acc-head:hover,.dark-mode #xnh-wrap .td-acc-head:hover{
  background:#FEF3C7!important;color:#064E3B!important;border-color:#C9922E!important;
  box-shadow:0 3px 8px rgba(0,0,0,.45)!important
}
html.dark .kt-dv2-head .kt-dv2-age,body.dark .kt-dv2-head .kt-dv2-age,[data-theme="dark"] .kt-dv2-head .kt-dv2-age,.dark-mode .kt-dv2-head .kt-dv2-age,
html.dark .kt-dv2-head .kt-dv2-cung,body.dark .kt-dv2-head .kt-dv2-cung,[data-theme="dark"] .kt-dv2-head .kt-dv2-cung,.dark-mode .kt-dv2-head .kt-dv2-cung,
html.dark .kt-dv2-head .kt-dv2-cung b,body.dark .kt-dv2-head .kt-dv2-cung b,[data-theme="dark"] .kt-dv2-head .kt-dv2-cung b,.dark-mode .kt-dv2-head .kt-dv2-cung b,
html.dark .kt-dv2-head .kt-dv2-chev,body.dark .kt-dv2-head .kt-dv2-chev,[data-theme="dark"] .kt-dv2-head .kt-dv2-chev,.dark-mode .kt-dv2-head .kt-dv2-chev,
html.dark .kt-dv2-yr-head b,body.dark .kt-dv2-yr-head b,[data-theme="dark"] .kt-dv2-yr-head b,.dark-mode .kt-dv2-yr-head b,
html.dark .kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),body.dark .kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),[data-theme="dark"] .kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),.dark-mode .kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),
html.dark #xnh-wrap .lp-dv-head b,body.dark #xnh-wrap .lp-dv-head b,[data-theme="dark"] #xnh-wrap .lp-dv-head b,.dark-mode #xnh-wrap .lp-dv-head b,
html.dark #xnh-wrap .lp-dv-head span:not(.lp-score-pill):not(.lp-badge),body.dark #xnh-wrap .lp-dv-head span:not(.lp-score-pill):not(.lp-badge),[data-theme="dark"] #xnh-wrap .lp-dv-head span:not(.lp-score-pill):not(.lp-badge),.dark-mode #xnh-wrap .lp-dv-head span:not(.lp-score-pill):not(.lp-badge),
html.dark #xnh-wrap .lp-ln-head b,body.dark #xnh-wrap .lp-ln-head b,[data-theme="dark"] #xnh-wrap .lp-ln-head b,.dark-mode #xnh-wrap .lp-ln-head b,
html.dark #xnh-wrap .lp-ln-head span:not(.lp-score-pill),body.dark #xnh-wrap .lp-ln-head span:not(.lp-score-pill),[data-theme="dark"] #xnh-wrap .lp-ln-head span:not(.lp-score-pill),.dark-mode #xnh-wrap .lp-ln-head span:not(.lp-score-pill),
html.dark #xnh-wrap .td-acc-head b,body.dark #xnh-wrap .td-acc-head b,[data-theme="dark"] #xnh-wrap .td-acc-head b,.dark-mode #xnh-wrap .td-acc-head b,
html.dark #xnh-wrap .td-acc-head span:not(.td-pct-pill),body.dark #xnh-wrap .td-acc-head span:not(.td-pct-pill),[data-theme="dark"] #xnh-wrap .td-acc-head span:not(.td-pct-pill),.dark-mode #xnh-wrap .td-acc-head span:not(.td-pct-pill){
  color:#064E3B!important
}
html.dark .kt-dv2-item.open>.kt-dv2-head,body.dark .kt-dv2-item.open>.kt-dv2-head,[data-theme="dark"] .kt-dv2-item.open>.kt-dv2-head,.dark-mode .kt-dv2-item.open>.kt-dv2-head,
html.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head,body.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head,[data-theme="dark"] .kt-dv2-yr-item.open>.kt-dv2-yr-head,.dark-mode .kt-dv2-yr-item.open>.kt-dv2-yr-head,
html.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head,body.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head,[data-theme="dark"] #xnh-wrap .lp-dv-item.open>.lp-dv-head,.dark-mode #xnh-wrap .lp-dv-item.open>.lp-dv-head,
html.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head,body.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head,[data-theme="dark"] #xnh-wrap .lp-ln-item.open>.lp-ln-head,.dark-mode #xnh-wrap .lp-ln-item.open>.lp-ln-head,
html.dark #xnh-wrap .td-acc.open>.td-acc-head,body.dark #xnh-wrap .td-acc.open>.td-acc-head,[data-theme="dark"] #xnh-wrap .td-acc.open>.td-acc-head,.dark-mode #xnh-wrap .td-acc.open>.td-acc-head,
html.dark #xnh-wrap .dv-acc-in.open>.td-acc-head,body.dark #xnh-wrap .dv-acc-in.open>.td-acc-head,[data-theme="dark"] #xnh-wrap .dv-acc-in.open>.td-acc-head,.dark-mode #xnh-wrap .dv-acc-in.open>.td-acc-head{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%)!important;color:#FEF3C7!important;border-color:#C9922E!important;
  box-shadow:0 2px 8px rgba(6,78,59,.45)!important
}
html.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-age,body.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-age,[data-theme="dark"] .kt-dv2-item.open>.kt-dv2-head .kt-dv2-age,.dark-mode .kt-dv2-item.open>.kt-dv2-head .kt-dv2-age,
html.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev,body.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev,[data-theme="dark"] .kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev,.dark-mode .kt-dv2-item.open>.kt-dv2-head .kt-dv2-chev,
html.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung,body.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung,[data-theme="dark"] .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung,.dark-mode .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung,
html.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung b,body.dark .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung b,[data-theme="dark"] .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung b,.dark-mode .kt-dv2-item.open>.kt-dv2-head .kt-dv2-cung b,
html.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head b,body.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head b,[data-theme="dark"] .kt-dv2-yr-item.open>.kt-dv2-yr-head b,.dark-mode .kt-dv2-yr-item.open>.kt-dv2-yr-head b,
html.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),body.dark .kt-dv2-yr-item.open>.kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),[data-theme="dark"] .kt-dv2-yr-item.open>.kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),.dark-mode .kt-dv2-yr-item.open>.kt-dv2-yr-head span:not(.kt-dv2-yr-pill):not(.kt-now),
html.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head b,body.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head b,[data-theme="dark"] #xnh-wrap .lp-dv-item.open>.lp-dv-head b,.dark-mode #xnh-wrap .lp-dv-item.open>.lp-dv-head b,
html.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head span:not(.lp-score-pill):not(.lp-badge),body.dark #xnh-wrap .lp-dv-item.open>.lp-dv-head span:not(.lp-score-pill):not(.lp-badge),[data-theme="dark"] #xnh-wrap .lp-dv-item.open>.lp-dv-head span:not(.lp-score-pill):not(.lp-badge),.dark-mode #xnh-wrap .lp-dv-item.open>.lp-dv-head span:not(.lp-score-pill):not(.lp-badge),
html.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head span:not(.lp-score-pill),body.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head span:not(.lp-score-pill),[data-theme="dark"] #xnh-wrap .lp-ln-item.open>.lp-ln-head span:not(.lp-score-pill),.dark-mode #xnh-wrap .lp-ln-item.open>.lp-ln-head span:not(.lp-score-pill),
html.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head b,body.dark #xnh-wrap .lp-ln-item.open>.lp-ln-head b,[data-theme="dark"] #xnh-wrap .lp-ln-item.open>.lp-ln-head b,.dark-mode #xnh-wrap .lp-ln-item.open>.lp-ln-head b,
html.dark #xnh-wrap .td-acc.open>.td-acc-head b,body.dark #xnh-wrap .td-acc.open>.td-acc-head b,[data-theme="dark"] #xnh-wrap .td-acc.open>.td-acc-head b,.dark-mode #xnh-wrap .td-acc.open>.td-acc-head b,
html.dark #xnh-wrap .td-acc.open>.td-acc-head span:not(.td-pct-pill),body.dark #xnh-wrap .td-acc.open>.td-acc-head span:not(.td-pct-pill),[data-theme="dark"] #xnh-wrap .td-acc.open>.td-acc-head span:not(.td-pct-pill),.dark-mode #xnh-wrap .td-acc.open>.td-acc-head span:not(.td-pct-pill){
  color:#FEF3C7!important
}
html.dark .kt-dv2-cung,body.dark .kt-dv2-cung,[data-theme="dark"] .kt-dv2-cung,.dark-mode .kt-dv2-cung,
html.dark .kt-dv2-subhit,body.dark .kt-dv2-subhit,[data-theme="dark"] .kt-dv2-subhit,.dark-mode .kt-dv2-subhit,
html.dark .kt-dv2-layer,body.dark .kt-dv2-layer,[data-theme="dark"] .kt-dv2-layer,.dark-mode .kt-dv2-layer,
html.dark #xnh-wrap .mu,body.dark #xnh-wrap .mu,[data-theme="dark"] #xnh-wrap .mu,.dark-mode #xnh-wrap .mu,
html.dark #xnh-wrap .lp-dim,body.dark #xnh-wrap .lp-dim,[data-theme="dark"] #xnh-wrap .lp-dim,.dark-mode #xnh-wrap .lp-dim{
  color:#cbd5e1!important
}
html.dark .kt-dv2-role-chip,body.dark .kt-dv2-role-chip,[data-theme="dark"] .kt-dv2-role-chip,.dark-mode .kt-dv2-role-chip,
html.dark .kt-dv2-yr-summary-line,body.dark .kt-dv2-yr-summary-line,[data-theme="dark"] .kt-dv2-yr-summary-line,.dark-mode .kt-dv2-yr-summary-line,
html.dark .kt-dv2-td-box,body.dark .kt-dv2-td-box,[data-theme="dark"] .kt-dv2-td-box,.dark-mode .kt-dv2-td-box,
html.dark #xnh-wrap .lp-card,body.dark #xnh-wrap .lp-card,[data-theme="dark"] #xnh-wrap .lp-card,.dark-mode #xnh-wrap .lp-card,
html.dark #xnh-wrap .lp-m-card,body.dark #xnh-wrap .lp-m-card,[data-theme="dark"] #xnh-wrap .lp-m-card,.dark-mode #xnh-wrap .lp-m-card,
html.dark #xnh-wrap .dv-sum,body.dark #xnh-wrap .dv-sum,[data-theme="dark"] #xnh-wrap .dv-sum,.dark-mode #xnh-wrap .dv-sum,
html.dark #xnh-wrap .td-meter-wrap,body.dark #xnh-wrap .td-meter-wrap,[data-theme="dark"] #xnh-wrap .td-meter-wrap,.dark-mode #xnh-wrap .td-meter-wrap{
  background:#1e293b!important;color:#f1f5f9!important;border-color:#475569!important
}
html.dark .kt-dv2-role-chip span,body.dark .kt-dv2-role-chip span,[data-theme="dark"] .kt-dv2-role-chip span,.dark-mode .kt-dv2-role-chip span,
html.dark .kt-dv2-role-chip b,body.dark .kt-dv2-role-chip b,[data-theme="dark"] .kt-dv2-role-chip b,.dark-mode .kt-dv2-role-chip b,
html.dark #xnh-wrap h4,body.dark #xnh-wrap h4,[data-theme="dark"] #xnh-wrap h4,.dark-mode #xnh-wrap h4,
html.dark #xnh-wrap .lp-card-title,body.dark #xnh-wrap .lp-card-title,[data-theme="dark"] #xnh-wrap .lp-card-title,.dark-mode #xnh-wrap .lp-card-title,
html.dark .kt-dv2-sec-t,body.dark .kt-dv2-sec-t,[data-theme="dark"] .kt-dv2-sec-t,.dark-mode .kt-dv2-sec-t{
  color:#fbbf24!important
}
html.dark .kt-dv2-role-chip small,body.dark .kt-dv2-role-chip small,[data-theme="dark"] .kt-dv2-role-chip small,.dark-mode .kt-dv2-role-chip small{
  color:#e2e8f0!important
}
/* Thang do uu tien cua #tv-khamthien-panel .kt-kl trong Dark Mode */
html.dark .kt-dv2-kl,body.dark .kt-dv2-kl,[data-theme="dark"] .kt-dv2-kl,.dark-mode .kt-dv2-kl,
html.dark #tv-khamthien-panel .kt-dv2-kl,body.dark #tv-khamthien-panel .kt-dv2-kl,[data-theme="dark"] #tv-khamthien-panel .kt-dv2-kl,.dark-mode #tv-khamthien-panel .kt-dv2-kl,
html.dark #xnh-wrap .lp-essay-box,body.dark #xnh-wrap .lp-essay-box,[data-theme="dark"] #xnh-wrap .lp-essay-box,.dark-mode #xnh-wrap .lp-essay-box{
  background:#0f2942!important;border-color:#1e4d7a!important;color:#7dd3fc!important
}
html.dark .kt-dv2-kl *,body.dark .kt-dv2-kl *,[data-theme="dark"] .kt-dv2-kl *,.dark-mode .kt-dv2-kl *,
html.dark #tv-khamthien-panel .kt-dv2-kl *,body.dark #tv-khamthien-panel .kt-dv2-kl *,[data-theme="dark"] #tv-khamthien-panel .kt-dv2-kl *,.dark-mode #tv-khamthien-panel .kt-dv2-kl *,
html.dark #xnh-wrap .lp-essay-box *,body.dark #xnh-wrap .lp-essay-box *,[data-theme="dark"] #xnh-wrap .lp-essay-box *,.dark-mode #xnh-wrap .lp-essay-box *,
html.dark #xnh-wrap .kl,body.dark #xnh-wrap .kl,[data-theme="dark"] #xnh-wrap .kl,.dark-mode #xnh-wrap .kl,
html.dark #xnh-wrap .kl *,body.dark #xnh-wrap .kl *,[data-theme="dark"] #xnh-wrap .kl *,.dark-mode #xnh-wrap .kl *{
  color:#7dd3fc!important
}
html.dark #xnh-wrap .lp-ctrl select,body.dark #xnh-wrap .lp-ctrl select,[data-theme="dark"] #xnh-wrap .lp-ctrl select,.dark-mode #xnh-wrap .lp-ctrl select,
html.dark #xnh-wrap .lp-ctrl input,body.dark #xnh-wrap .lp-ctrl input,[data-theme="dark"] #xnh-wrap .lp-ctrl input,.dark-mode #xnh-wrap .lp-ctrl input{
  background:#0f172a!important;color:#f1f5f9!important;border-color:#475569!important
}
html.dark #xnh-wrap .lp-ctrl label,body.dark #xnh-wrap .lp-ctrl label,[data-theme="dark"] #xnh-wrap .lp-ctrl label,.dark-mode #xnh-wrap .lp-ctrl label{
  color:#f1f5f9!important
}
html.dark .kt-dv2-alert,body.dark .kt-dv2-alert,[data-theme="dark"] .kt-dv2-alert,.dark-mode .kt-dv2-alert{
  background:#28191c!important;color:#fecaca!important;border-color:#7f1d1d!important
}
html.dark .kt-dv2-alert.alert-warn,body.dark .kt-dv2-alert.alert-warn,[data-theme="dark"] .kt-dv2-alert.alert-warn,.dark-mode .kt-dv2-alert.alert-warn{
  background:#2a210f!important;color:#fde68a!important;border-color:#b45309!important
}
html.dark .kt-dv2-alert.alert-warn b,body.dark .kt-dv2-alert.alert-warn b,[data-theme="dark"] .kt-dv2-alert.alert-warn b,.dark-mode .kt-dv2-alert.alert-warn b{
  color:#fde68a!important
}
/* Giu nguyen do tuong phan cao tren cac nhan mau sang (pill/badge) trong Dark Mode */
html.dark .kt-dv2-wrap .kt-now,body.dark .kt-dv2-wrap .kt-now,[data-theme="dark"] .kt-dv2-wrap .kt-now,.dark-mode .kt-dv2-wrap .kt-now,
html.dark .kt-dv2-wrap .kt-now *,body.dark .kt-dv2-wrap .kt-now *,[data-theme="dark"] .kt-dv2-wrap .kt-now *,.dark-mode .kt-dv2-wrap .kt-now *,
html.dark #xnh-wrap .kt-now,body.dark #xnh-wrap .kt-now,[data-theme="dark"] #xnh-wrap .kt-now,.dark-mode #xnh-wrap .kt-now{
  color:#111111!important
}
html.dark .kt-dv2-st-loc,body.dark .kt-dv2-st-loc,[data-theme="dark"] .kt-dv2-st-loc,.dark-mode .kt-dv2-st-loc,
html.dark #xnh-wrap .lp-sc-good,body.dark #xnh-wrap .lp-sc-good,[data-theme="dark"] #xnh-wrap .lp-sc-good,.dark-mode #xnh-wrap .lp-sc-good,
html.dark #xnh-wrap .pct-good,body.dark #xnh-wrap .pct-good,[data-theme="dark"] #xnh-wrap .pct-good,.dark-mode #xnh-wrap .pct-good,
html.dark .kt-dv2-yr-pill.yr-loc,body.dark .kt-dv2-yr-pill.yr-loc,[data-theme="dark"] .kt-dv2-yr-pill.yr-loc,.dark-mode .kt-dv2-yr-pill.yr-loc{
  color:#137333!important
}
html.dark .kt-dv2-st-ky,body.dark .kt-dv2-st-ky,[data-theme="dark"] .kt-dv2-st-ky,.dark-mode .kt-dv2-st-ky,
html.dark #xnh-wrap .lp-sc-bad,body.dark #xnh-wrap .lp-sc-bad,[data-theme="dark"] #xnh-wrap .lp-sc-bad,.dark-mode #xnh-wrap .lp-sc-bad,
html.dark #xnh-wrap .pct-bad,body.dark #xnh-wrap .pct-bad,[data-theme="dark"] #xnh-wrap .pct-bad,.dark-mode #xnh-wrap .pct-bad,
html.dark .kt-dv2-yr-pill.yr-ky,body.dark .kt-dv2-yr-pill.yr-ky,[data-theme="dark"] .kt-dv2-yr-pill.yr-ky,.dark-mode .kt-dv2-yr-pill.yr-ky{
  color:#c5221f!important
}
html.dark .kt-dv2-st-binh,body.dark .kt-dv2-st-binh,[data-theme="dark"] .kt-dv2-st-binh,.dark-mode .kt-dv2-st-binh,
html.dark #xnh-wrap .lp-sc-neutral,body.dark #xnh-wrap .lp-sc-neutral,[data-theme="dark"] #xnh-wrap .lp-sc-neutral,.dark-mode #xnh-wrap .lp-sc-neutral,
html.dark #xnh-wrap .pct-mid,body.dark #xnh-wrap .pct-mid,[data-theme="dark"] #xnh-wrap .pct-mid,.dark-mode #xnh-wrap .pct-mid,
html.dark .kt-dv2-yr-pill.yr-mix,body.dark .kt-dv2-yr-pill.yr-mix,[data-theme="dark"] .kt-dv2-yr-pill.yr-mix,.dark-mode .kt-dv2-yr-pill.yr-mix{
  color:#8a5200!important
}
html.dark .kt-dv2-yr-pill.yr-binh,body.dark .kt-dv2-yr-pill.yr-binh,[data-theme="dark"] .kt-dv2-yr-pill.yr-binh,.dark-mode .kt-dv2-yr-pill.yr-binh{
  color:#334155!important
}
html.dark #xnh-wrap .dv-lbl-g,body.dark #xnh-wrap .dv-lbl-g,[data-theme="dark"] #xnh-wrap .dv-lbl-g,.dark-mode #xnh-wrap .dv-lbl-g{
  color:#15803d!important
}
html.dark #xnh-wrap .dv-lbl-b,body.dark #xnh-wrap .dv-lbl-b,[data-theme="dark"] #xnh-wrap .dv-lbl-b,.dark-mode #xnh-wrap .dv-lbl-b{
  color:#b91c1c!important
}
/* Ho tro 2 che do doc (Doc suon vs Doc co giai thich ve sao) trong #xnh-wrap */
body.vqv-pa5-home:not(.vqv-mode-stars) #xnh-wrap .vqv-star-ref,
body.vqv-pa5-home:not(.vqv-mode-stars) #xnh-wrap .vqv-star-row{display:none!important}
body.vqv-pa5-home.vqv-mode-stars #xnh-wrap .vqv-plain-only,
body:not(.vqv-pa5-home) #xnh-wrap .vqv-plain-only{display:none!important}
    `;
    document.head.appendChild(st);
  }

  // ===== 5B. MODULE CHUYEN SAU 3 PHAI: PHI TINH LUONG PHAI & KHAM THIEN =====
  // Ho tro dung chung: Nhi hop, pham vi noi tai tu chu vs moi truong ben ngoai, mo ta cung
  const nhiHop = i => mod12(1 - i);
  const DONG_TO_KEY = k => PK[k]; // 0<->3 (Loc-Ky), 1<->2 (Quyen-Khoa)

  function resolveChartContext(inputR) {
    const R = (inputR && Array.isArray(inputR.cells) && inputR.cells.length === 12)
      ? inputR
      : (typeof window !== 'undefined' ? window.TV_R : null);
    const S = buildKTStateFromR(R);
    if (!S || !Array.isArray(S.cells) || S.cells.length !== 12) return null;
    const ctx = computeKTContext(S);
    return { R, S, ctx };
  }

  function makeIdxLookup(S, cungOf) {
    return key => {
      const f = S.cells.findIndex(x => x && (x.cungKey === key || cungOf(x.idx) === key));
      return f >= 0 ? f : 0;
    };
  }

  function scopeText(isNga) {
    return isNga ? 'nhóm cung nội tại tự chủ' : 'nhóm cung đối tác, môi trường bên ngoài';
  }

  function findLaiNhanIdx(S, canOf) {
    // Kham Thien: Lai Nhan Cung luon nam tu Dan (2) -> Hoi (11), bo Ty (0) & Suu (1)
    for (let i = 2; i < 12; i++) {
      if (S.cells[i] && S.cells[i].isLaiNhan) return i;
    }
    for (let i = 2; i < 12; i++) {
      if (canOf(i) === S.yc) return i;
    }
    const f = S.cells.findIndex(x => x && x.isLaiNhan);
    return f >= 0 ? f : S.menhIdx;
  }

  // Bang dien giai thuc te cho Phong Thuy, Benh Ly, Lai Nhan Cung va Tu Hoa
  const HUONG_CHI_LP = {
    'Tý': 'Chính Bắc', 'Sửu': 'Bắc Đông Bắc', 'Dần': 'Đông Đông Bắc',
    'Mão': 'Chính Đông', 'Thìn': 'Đông Đông Nam', 'Tỵ': 'Nam Đông Nam',
    'Ngọ': 'Chính Nam', 'Mùi': 'Nam Tây Nam', 'Thân': 'Tây Tây Nam',
    'Dậu': 'Chính Tây', 'Tuất': 'Tây Tây Bắc', 'Hợi': 'Bắc Tây Bắc'
  };

  const BENH_LY_SAO_LP = {
    'Thiên Cơ': { name: 'Thiên Cơ (Ất Mộc)', desc: 'thần kinh, giấc ngủ, gan mật, gân cơ và hệ tuần hoàn' },
    'Thái Dương': { name: 'Thái Dương (Bính Hỏa)', desc: 'tim mạch, huyết áp, đau đầu và thị lực' },
    'Vũ Khúc': { name: 'Vũ Khúc (Tân Kim)', desc: 'hô hấp, phổi, mũi họng, xương khớp và sỏi' },
    'Thiên Đồng': { name: 'Thiên Đồng (Nhâm Thủy)', desc: 'tiêu hóa, dạ dày, tiết niệu và nội tiết' },
    'Liêm Trinh': { name: 'Liêm Trinh (Đinh Hỏa)', desc: 'huyết dịch, nội nhiệt, dị ứng và viêm nhiễm' },
    'Thái Âm': { name: 'Thái Âm (Quý Thủy)', desc: 'thận thủy, tiết niệu, thị lực, vùng bụng và nội tiết' },
    'Tham Lang': { name: 'Tham Lang (Giáp Mộc/Quý Thủy)', desc: 'chuyển hóa gan–thận, đường huyết và gân cơ' },
    'Cự Môn': { name: 'Cự Môn (Quý Thủy)', desc: 'dạ dày, thực quản, vòm họng và đường tiêu hóa' },
    'Văn Xương': { name: 'Văn Xương (Tân Kim)', desc: 'thần kinh thực vật, khí quản và giấc ngủ' },
    'Văn Khúc': { name: 'Văn Khúc (Quý Thủy)', desc: 'thần kinh cảm xúc, giấc ngủ và bài tiết' }
  };

  const KT_BODY_BY_CHI = [
    'Mật và chuyển hóa dịch mật (giờ Tý: 23h–1h)',
    'Gan và giải độc (giờ Sửu: 1h–3h)',
    'Phổi và đường hô hấp (giờ Dần: 3h–5h)',
    'Đại tràng và tiêu hóa dưới (giờ Mão: 5h–7h)',
    'Dạ dày và hấp thu buổi sáng (giờ Thìn: 7h–9h)',
    'Tỳ lách và chuyển hóa dinh dưỡng (giờ Tỵ: 9h–11h)',
    'Tim và tuần hoàn máu (giờ Ngọ: 11h–13h)',
    'Ruột non và hấp thu dưỡng chất (giờ Mùi: 13h–15h)',
    'Bàng quang và bài tiết nước (giờ Thân: 15h–17h)',
    'Thận và hệ lọc máu – xương tủy (giờ Dậu: 17h–19h)',
    'Màng bao tim và điều hòa huyết áp (giờ Tuất: 19h–21h)',
    'Tam tiêu và nội tiết toàn thân (giờ Hợi: 21h–23h)'
  ];

  const KT_STAR_BODY_GROUPS = [
    { stars: ['Thất Sát', 'Phá Quân', 'Tham Lang'], desc: 'da thịt, cơ bắp, gân sức và phản ứng tiêu hao năng lượng' },
    { stars: ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'], desc: 'cột sống, xương khớp, dây chằng và hệ tim mạch – huyết áp' },
    { stars: ['Thiên Cơ', 'Thiên Đồng', 'Cự Môn', 'Thiên Lương'], desc: 'hệ dây thần kinh, mạch máu, ống tiêu hóa và truyền dẫn' },
    { stars: ['Thái Dương', 'Thái Âm'], desc: 'não bộ, thị lực, vùng bụng, nội tiết và nhịp sinh học Âm Dương' }
  ];

  const KT_LAI_NHAN_MEANING = {
    'Mệnh': 'tự thân làm gốc, mọi bước ngoặt cuộc đời đều do chính năng lực tự quyết, thái độ sống và lựa chọn của bản thân tạo ra',
    'Phụ Mẫu': 'trọng tâm nhân duyên gắn chặt với nền tảng gia đình, cha mẹ, cấp trên, bằng cấp và các thủ tục giấy tờ pháp lý',
    'Phúc Đức': 'trục đời sống xoay quanh đời sống tinh thần, tâm linh, phúc phần dòng họ và cảm nhận an vui nội tâm',
    'Điền Trạch': 'bước ngoặt cuộc đời đặt vào mái ấm gia đình, nhà đất, điền sản tích lũy và trách nhiệm giữ gìn cơ ngơi',
    'Quan Lộc': 'lẽ sống và giá trị bản thân thể hiện rõ nhất qua công việc, chức nghiệp, học vấn chuyên môn và vị thế xã hội',
    'Nô Bộc': 'duyên nợ cuộc đời mở ra thông qua bạn bè, cộng sự, khách hàng, nhân sự và sức ảnh hưởng với tập thể bên ngoài',
    'Thiên Di': 'môi trường bên ngoài, việc đi xa, giao lưu xã hội và cách người khác nhìn nhận là cánh cửa mở ra cơ hội lớn nhất',
    'Tật Ách': 'mọi thành tựu và thử thách gắn liền với sức bền thân thể, nội lực tự rèn luyện và năng lực thực hành trực tiếp của chính mình',
    'Tài Bạch': 'bài toán trọng tâm suốt đời xoay quanh năng lực tạo thu nhập, xoay vòng dòng tiền và sự công bằng về giá trị vật chất',
    'Tử Tức': 'duyên nặng với con cái, học trò, thế hệ kế cận và các dự án hợp tác sáng tạo – đầu tư chung',
    'Phu Thê': 'hôn nhân và người bạn đời đóng vai trò cửa ngõ chuyển biến lớn nhất về tâm lý, trách nhiệm và vận trình đời sống',
    'Huynh Đệ': 'mối dây gắn kết mật thiết với anh chị em, bạn thân chí cốt, nguồn vốn lưu động và công việc kinh doanh kề cận'
  };

  // Ho tro 2 che do doc: Doc suon (an .vqv-star-ref, .vqv-star-row) vs Doc co giai thich ve sao (an .vqv-plain-only)
  const starRef = html => `<span class="vqv-star-ref">${html}</span>`;
  const plainOnly = html => `<span class="vqv-plain-only">${html}</span>`;

  const INCOME_BY_CUNG = {
    'Mệnh': 'năng lực cá nhân, tự làm tự hưởng và thương hiệu riêng',
    'Phụ Mẫu': 'hồ sơ pháp lý, bằng cấp, cơ quan nhà nước hoặc hỗ trợ từ gia đình/cấp trên',
    'Phúc Đức': 'lĩnh vực tinh thần, tư vấn, đầu tư dài hạn hoặc nền tảng phúc phần gia tộc',
    'Điền Trạch': 'bất động sản, cho thuê mặt bằng, tài sản cố định hoặc kinh doanh tại gia',
    'Quan Lộc': 'lương thưởng, chức vụ quản lý, chuyên môn nghề nghiệp và vận hành tổ chức',
    'Nô Bộc': 'mạng lưới khách hàng, cộng sự, hoa hồng môi giới hoặc dịch vụ đám đông',
    'Thiên Di': 'giao thương bên ngoài, khách hàng xa, thị trường rộng hoặc đi lại công tác',
    'Tật Ách': 'tay nghề thực hành trực tiếp, dịch vụ chăm sóc/kỹ thuật hoặc lao động tự thân',
    'Tài Bạch': 'doanh số, giao dịch tài chính, mua bán xoay vòng dòng tiền chủ động',
    'Tử Tức': 'hợp tác đầu tư chung, đào tạo, sản phẩm sáng tạo hoặc thế hệ kế cận',
    'Phu Thê': 'hợp tác cùng bạn đời hoặc tài chính gắn với đời sống gia đình',
    'Huynh Đệ': 'kinh doanh chung với người thân quen, quỹ tiền mặt lưu động hoặc đầu tư thanh khoản'
  };

  function hasStarCell(S, idx, name) {
    const c = S && S.cells && S.cells[idx];
    if (!c) return false;
    if (name === 'Tuần' && c.tuan) return true;
    if (name === 'Triệt' && c.triet) return true;
    return Array.isArray(c.stars) && c.stars.indexOf(name) >= 0;
  }

  // Truy vết mạch Phi Tinh 2 bước về Ngã cung (Tự Hóa Lộc -> chuyển Kỵ Ngã 1 -> chuyển Kỵ Ngã 2) & 0 Kỵ xung chiếu
  function tracePhiNgaCungXnh(ctx, startIdx) {
    const { S, phi, tu, nienCell, cungOf, nga } = ctx;
    const startCell = S && S.cells && S.cells[startIdx];
    if (!startCell) return { hasTuLoc: false, isMultiHopNgaFlow: false };
    const oppIdx = opp(startIdx);
    const hasTuLoc = (tu[startIdx] && tu[startIdx].indexOf(0) >= 0) ||
      (Array.isArray(startCell.tuHoa) && startCell.tuHoa.some(t => t.type === 'Lộc' || t.code === 'A'));
    const startHasTuKy = (tu[startIdx] && tu[startIdx].indexOf(3) >= 0) ||
      (Array.isArray(startCell.tuHoa) && startCell.tuHoa.some(t => t.type === 'Kỵ' || t.code === 'D'));
    let phiXungCount = 0;
    for (let i = 0; i < 12; i++) {
      if (phi[i] && phi[i][3] && phi[i][3].to === oppIdx) phiXungCount++;
    }
    const noNienKyXung = nienCell[3] !== oppIdx;
    const pKy1 = phi[startIdx] && phi[startIdx][3];
    const ky1Idx = (pKy1 && pKy1.to != null) ? pKy1.to : null;
    const ky1Cell = ky1Idx != null ? S.cells[ky1Idx] : null;
    const ky1HasTuKy = ky1Idx != null && (
      (tu[ky1Idx] && tu[ky1Idx].indexOf(3) >= 0) ||
      (Array.isArray(ky1Cell && ky1Cell.tuHoa) && ky1Cell.tuHoa.some(t => t.type === 'Kỵ' || t.code === 'D'))
    );
    const ky1IsNga = ky1Idx != null && ky1Idx !== startIdx && ky1Idx !== oppIdx && nga(ky1Idx);
    const pKy2 = (ky1Idx != null && phi[ky1Idx]) ? phi[ky1Idx][3] : null;
    const ky2Idx = (pKy2 && pKy2.to != null) ? pKy2.to : null;
    const ky1OppIdx = ky1Idx != null ? opp(ky1Idx) : -1;
    const ky2IsNga = ky2Idx != null && ky2Idx !== ky1Idx && ky2Idx !== ky1OppIdx && ky2Idx !== oppIdx && nga(ky2Idx);
    const isMultiHopNgaFlow = !!(hasTuLoc && !startHasTuKy && ky1IsNga && !ky1HasTuKy && ky2IsNga && phiXungCount === 0 && noNienKyXung);
    return {
      hasTuLoc,
      startHasTuKy,
      phiXungCount,
      noXungKy: phiXungCount === 0,
      noNienKyXung,
      ky1Cung: ky1Idx != null ? cungOf(ky1Idx) : '',
      ky1Star: pKy1 ? pKy1.star : '',
      ky1IsNga,
      ky2Cung: ky2Idx != null ? cungOf(ky2Idx) : '',
      ky2Star: pKy2 ? pKy2.star : '',
      ky2IsNga,
      isMultiHopNgaFlow
    };
  }

  function evalKhongTuanTrietNote(S, idxs, roleLabel, opts) {
    const hasTuan = idxs.some(i => hasStarCell(S, i, 'Tuần'));
    const hasTriet = idxs.some(i => hasStarCell(S, i, 'Triệt'));
    const hasKK = idxs.some(i => hasStarCell(S, i, 'Địa Không') || hasStarCell(S, i, 'Địa Kiếp'));
    const tags = [];
    if (hasTuan) tags.push('Tuần');
    if (hasTriet) tags.push('Triệt');
    if (hasKK) tags.push('Không–Kiếp');
    if (!tags.length) return '';
    const refTag = starRef(` (${tags.join(', ')})`);
    if (roleLabel === 'menh') {
      return `<b>Nhịp rèn giũa &amp; bước ngoặt${refTag}:</b> ` +
        (hasTriet || hasTuan
          ? `giai đoạn đầu đời thường phải tự bươn chải, thử thách nhiều hơn trước khi định hình hướng đi vững chắc (càng về sau càng điềm tĩnh, chắc tay). `
          : '') +
        (hasKK
          ? `Tư duy có độ bứt phá, dám nghĩ khác và đổi hướng nhanh — hợp việc sáng tạo, nhưng cần nguyên tắc giữ kỷ luật để tránh bỏ dở giữa chừng.`
          : `Nhờ có điểm chặn nên bạn biết tiết chế cái tôi và cân nhắc kỹ trước khi mạo hiểm.`);
    }
    const dienKKInfo = opts && opts.dienKKInfo;
    if (dienKKInfo && dienKKInfo.isAssetPhanViKy) {
      return `<b>Đòn bẩy vốn &amp; kiểm soát rủi ro (Phản Vi Kỳ Cách)${refTag}:</b> ` +
        `Dù khởi đầu mua nhà đất vất vả, phải mua bán sửa chữa nhiều lần mới tụ tài, nhưng nhờ có <b>Hóa Khoa</b> chế sát giúp tính toán kỹ và tiết chế khoản vay nên tận dụng tốt đòn bẩy ngân hàng mua nhà sinh lời, chỉ cần tránh hùn vốn miệng thiếu giấy tờ.`;
    }
    return `<b>Biến động &amp; cơ chế giữ vốn${refTag}:</b> ` +
      (hasKK
        ? `dòng tiền dễ có nhịp biến động đột ngột (tăng nhanh nhưng cũng dễ thoát nhanh nếu hùn vốn miệng hoặc dùng đòn bẩy quá tay). `
        : '') +
      (hasTuan || hasTriet
        ? `Giai đoạn đầu tích lũy thường chậm nhịp hoặc có lúc đứt quãng để rèn kỷ luật chi tiêu — `
        : '') +
      `nên tách riêng quỹ dự phòng tiền mặt, chốt lợi nhuận từng phần và tuyệt đối tránh vay mượn bảo lãnh hộ.`;
  }

  // Dien giai y nghia cu the cua 1 mui ten Phi Hoa trong Phi Tinh Luong Phai (grounded in Phi Hoa Menh Phuc Tat.txt & Sec 06/07/08)
  function explainLPArrow(fromKey, k, toKey, starName, isNgaDest, isSelf) {
    const ngaThaWhy = isNgaDest
      ? 'thu về phần tự chủ nên thành quả do chính mình nắm giữ và hưởng trực tiếp'
      : 'mở ra môi trường bên ngoài nên kết quả phụ thuộc tương tác với đối tác, khách hàng';

    if (isSelf) {
      const selfMap = {
        0: `${starRef(`<b>${fromKey} Tự Hóa Lộc xuất</b> qua <b>${starName}</b> (Ly tâm): `)}${plainOnly(`<b>Xu hướng tự bộc lộ ở ${INFO[fromKey][0]}:</b> `)}năng lượng tích cực bộc lộ hào phóng, dễ mở duyên nhưng cũng dễ tiêu tán nhanh nếu thiếu điểm thu giữ.`,
        1: `${starRef(`<b>${fromKey} Tự Hóa Quyền xuất</b> qua <b>${starName}</b> (Ly tâm): `)}${plainOnly(`<b>Tính chủ động ở ${INFO[fromKey][0]}:</b> `)}ý chí tự quyết rất cao, làm việc xông xáo dứt khoát nhưng đôi lúc dễ nóng vội, cứng rắn.`,
        2: `${starRef(`<b>${fromKey} Tự Hóa Khoa xuất</b> qua <b>${starName}</b> (Ly tâm): `)}${plainOnly(`<b>Cách tự điều tiết ở ${INFO[fromKey][0]}:</b> `)}biết tự điều chỉnh nhẹ nhàng, giữ vẻ nhã nhặn, điềm đạm và tự tìm lời giải khi gặp áp lực.`,
        3: `${starRef(`<b>${fromKey} Tự Hóa Kỵ xuất</b> qua <b>${starName}</b> (Ly tâm): `)}${plainOnly(`<b>Điểm hay tự bứt rứt ở ${INFO[fromKey][0]}:</b> `)}hay tự soi xét, tự tạo áp lực cho mình hoặc chủ động cắt bỏ khi thấy vướng; nên buông nhẹ để tránh tự kìm hãm.`
      };
      return selfMap[k];
    }

    if (fromKey === 'Mệnh') {
      const map = {
        0: `${starRef(`<b>Mệnh phi Lộc (${starName}) → ${toKey}</b> (${isNgaDest ? 'Ngã cung' : 'Tha cung'}): `)}${plainOnly(`<b>Điều bạn yêu thích và dễ gặp duyên lành:</b> `)}tâm trí hướng sự hứng khởi tự nhiên về mảng ${INFO[toKey][0]} (${ngaThaWhy}).`,
        1: `${starRef(`<b>Mệnh phi Quyền (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Nơi bạn đặt ý chí kiểm soát và quyết tâm:</b> `)}bạn chủ động nắm quyền, dồn nhiệt huyết và đặt tiêu chuẩn cao cho mảng ${INFO[toKey][0]} (${isNgaDest ? 'tự lực làm chủ' : 'thích dẫn dắt người khác'}).`,
        2: `${starRef(`<b>Mệnh phi Khoa (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Cách bạn giữ uy tín và xử lý khéo léo:</b> `)}bạn ứng xử nhã nhặn, giữ chữ tín, có kế hoạch chừng mực và biết dùng lý lẽ mềm dẻo ở mảng ${INFO[toKey][0]}.`,
        3: `${starRef(`<b>Mệnh phi Kỵ (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Điều bạn đặt nặng tâm huyết và hay trăn trở:</b> `)}bạn gắn trách nhiệm sâu sắc vào mảng ${INFO[toKey][0]} (${isNgaDest ? 'tự gánh và chuyên tâm nên dễ tự áp lực' : 'sống thẳng thắn với bên ngoài nên dễ vướng bận tâm lý'}).`
      };
      return map[k];
    }
    if (fromKey === 'Phúc Đức') {
      if (k === 1 && (toKey === 'Thiên Di' || toKey === 'Phụ Mẫu')) {
        return `${starRef(`<b>Phúc Đức phi Quyền (${starName}) → ${toKey}</b> (cách <i>"Bất bình tắc minh"</i>): `)}${plainOnly(`<b>Khí chất trọng lẽ phải:</b> `)}nội tâm có chính khí mạnh hướng ra bên ngoài, thấy điều bất công thường thẳng thắn lên tiếng bảo vệ công bằng.`;
      }
      const map = {
        0: `${starRef(`<b>Phúc Đức phi Lộc (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Niềm vui tinh thần bên trong:</b> `)}cảm xúc thư thái và hứng khởi tự nhiên gắn với mảng ${INFO[toKey][0]} (${ngaThaWhy}).`,
        1: `${starRef(`<b>Phúc Đức phi Quyền (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Hoài bão thầm kín:</b> `)}bên trong luôn ấp ủ nghị lực và quyết tâm mạnh mẽ hướng tới mảng ${INFO[toKey][0]}.`,
        2: `${starRef(`<b>Phúc Đức phi Khoa (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Sự điềm tĩnh nội tâm:</b> `)}giữ được tâm thế bình thản, sáng suốt và biết tự xoa dịu trước biến động của ${INFO[toKey][0]}.`,
        3: `${starRef(`<b>Phúc Đức phi Kỵ (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Nỗi bận tâm sâu kín:</b> `)}tâm trí dễ suy tư dai dẳng khi mảng ${INFO[toKey][0]} gặp trắc trở (${isNgaDest ? 'dồn nén vào nội tâm' : 'lo cho hoàn cảnh bên ngoài'}).`
      };
      return map[k];
    }
    if (fromKey === 'Tật Ách') {
      const map = {
        0: `${starRef(`<b>Tật Ách phi Lộc (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Thói quen hành động &amp; làm việc thoải mái:</b> `)}bạn hành động tự nhiên, thích gần gũi và phát huy tốt sức bền ở mảng ${INFO[toKey][0]}.`,
        1: `${starRef(`<b>Tật Ách phi Quyền (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Kỷ luật thực thi trực tiếp:</b> `)}cơ thể bền bỉ, sẵn sàng bỏ công sức trực tiếp và rèn kỷ luật cho mảng ${INFO[toKey][0]}.`,
        2: `${starRef(`<b>Tật Ách phi Khoa (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Nhịp sinh hoạt điều độ:</b> `)}biết giữ sức và hành xử tinh tế với mảng ${INFO[toKey][0]}.`,
        3: `${starRef(`<b>Tật Ách phi Kỵ (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Sự vất vả trong hành động thực tế:</b> `)}thói quen tự tay ôm việc khiến thân tâm dễ mệt vì lo cho mảng ${INFO[toKey][0]}.`
      };
      return map[k];
    }
    const genMap = {
      0: `${starRef(`<b>${fromKey} phi Lộc (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Mạch thuận giữa ${INFO[fromKey][0]} và ${INFO[toKey][0]}:</b> `)}hai mảng này hợp lực tạo dòng thuận lợi (${ngaThaWhy}).`,
      1: `${starRef(`<b>${fromKey} phi Quyền (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Lực thúc đẩy từ ${INFO[fromKey][0]} sang ${INFO[toKey][0]}:</b> `)}tạo thế chủ động, quyết đoán và kiểm soát rõ rệt.`,
      2: `${starRef(`<b>${fromKey} phi Khoa (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Điểm giữ uy tín của ${INFO[fromKey][0]}:</b> `)}giữ được chừng mực, chữ tín và giải pháp mềm dẻo nhờ điểm tựa ở mảng ${INFO[toKey][0]}.`,
      3: `${starRef(`<b>${fromKey} phi Kỵ (${starName}) → ${toKey}</b>: `)}${plainOnly(`<b>Trọng tâm trách nhiệm của ${INFO[fromKey][0]}:</b> `)}áp lực và điểm cần quản trị chặt chốt tại mảng ${INFO[toKey][0]} (${isNgaDest ? 'gom giữ về phần tự chủ nhưng dễ tự áp lực' : 'chịu tác động từ bên ngoài nên cần rành mạch ranh giới'}).`
    };
    return genMap[k];
  }

  // Truy vet Xuyen Lien 2-3 cung cho Phi Tinh Luong Phai (Loc chuyen Ky, Ky chuyen Ky, Loc-Ky dong tinh dieu, Song Ky / Tam Ky)
  function analyzeLuongPhaiFlows(ctx) {
    const { S, cungOf, nga, nienCell, phi, tu } = ctx;
    const idxOf = makeIdxLookup(S, cungOf);

    // Truy Loc chuyen Ky ("Loc theo Ky di"): Cung khoi -> Loc -> Ky cua cung dich
    const traceLocChuyenKy = startIdx => {
      const pLoc = phi[startIdx] && phi[startIdx][0];
      if (!pLoc || pLoc.to == null) return null;
      const locTo = pLoc.to;
      const pKyNext = phi[locTo] && phi[locTo][3];
      const kyTo = pKyNext ? pKyNext.to : null;
      const selfKyAtLoc = tu[locTo].indexOf(3) >= 0;
      const nienKyAtLoc = nienCell[3] === locTo;
      const nienLocAtLoc = nienCell[0] === locTo;
      const dongTinhNienKy = nienKyAtLoc && ctx.nien[3] === pLoc.star;
      const kyThu = kyTo != null && (kyTo === startIdx || kyTo === locTo || nga(kyTo));
      const kyXungStart = kyTo != null && kyTo === opp(startIdx);
      const startKey = cungOf(startIdx);
      const locKey = cungOf(locTo);
      const kyKey = kyTo != null ? cungOf(kyTo) : '—';

      let meaning = '';
      if (dongTinhNienKy) {
        if (nga(locTo)) {
          meaning = `${starRef(`<b>Cơ chế Song Lộc (Lộc–Kỵ đồng tinh diệu ${pLoc.star} tại Ngã cung ${locKey}):</b> ${startKey} phi Lộc trúng đúng sao đang mang Niên Kỵ ở phần tự chủ → `)}${plainOnly(`<b>Cơ chế nhân đôi thành quả tự chủ:</b> mảng ${INFO[startKey][0]} gắn chặt trách nhiệm với ${INFO[locKey][0]}, nên `)}vừa có trách nhiệm gắn bó sâu vừa mở cơ hội thu hoạch thực chất, lợi ích nhân đôi nếu kiên trì giữ kỷ luật.`;
        } else {
          meaning = `${starRef(`<b>Cơ chế thành Song Kỵ (Lộc–Kỵ đồng tinh diệu ${pLoc.star} tại Tha cung ${locKey}):</b> ${startKey} phi Lộc vào cung bên ngoài đang có Niên Kỵ cùng sao → `)}${plainOnly(`<b>Cảnh báo cơ hội bên ngoài dễ hóa áp lực kép:</b> khi mở rộng ${INFO[startKey][0]} qua ${INFO[locKey][0]}, `)}bề ngoài tưởng có cơ hội hợp tác sinh lời nhưng thực chất dễ "làm cho người khác hưởng" hoặc tổn thất nhân đôi, cần minh bạch hợp đồng tuyệt đối.`;
        }
      } else if (selfKyAtLoc) {
        meaning = `${starRef(`<b>Lộc nhập gặp Tự Kỵ xuất tại ${locKey}:</b> ${startKey} đưa cơ hội (${pLoc.star}) vào ${locKey}, nhưng ${locKey} lại Tự Hóa Kỵ đẩy ra → `)}${plainOnly(`<b>Cơ hội vào nhanh nhưng dễ rò rỉ về sau:</b> thuận lợi từ ${INFO[startKey][0]} mở ở mảng ${INFO[locKey][0]}, nên `)}khởi đầu hào hứng nhưng phía sau dễ rò rỉ hoặc bên nhận giữ phần lợi, phải chốt điều kiện và thu hồi thành quả sớm.`;
      } else if (nienKyAtLoc) {
        meaning = `${starRef(`Cơ hội từ ${startKey} mở tại ${locKey} (${pLoc.star}) chạm ngay Niên Kỵ bẩm sinh → `)}${plainOnly(`<b>Cơ hội đi kèm ràng buộc bẩm sinh:</b> thuận lợi từ ${INFO[startKey][0]} phát triển qua ${INFO[locKey][0]}, nhưng `)}có duyên làm ăn đi kèm ràng buộc và áp lực trách nhiệm cao, cần làm kỹ từng bước.`;
      } else if (kyXungStart) {
        meaning = `${starRef(`<b>Lộc chuyển Kỵ xung gốc:</b> Lộc từ ${startKey} (${pLoc.star}) mở ở ${locKey} rồi dùng Can ${locKey} chuyển Kỵ (${pKyNext.star}) đánh thẳng đối cung ${kyKey} (xung ngược về ${startKey}) → `)}${plainOnly(`<b>Làm ra nhưng dễ phân tán ngược:</b> cơ hội mở qua ${INFO[locKey][0]} nhưng dễ kéo áp lực dội ngược về gốc, khiến `)}làm ra dễ phân tán ngược, phải xoay xở vất vả mới giữ được.`;
      } else if (kyTo != null) {
        meaning = `${starRef(`<b>Truy Lộc theo Kỵ:</b> Lộc từ ${startKey} (${pLoc.star}) mới là điểm mở cơ hội tại ${locKey}; theo Can ${locKey} chuyển Kỵ (${pKyNext.star}) chốt kết quả cuối tại <b>${kyKey}</b> → `)}${plainOnly(`<b>Đường đi thực tế của thành quả:</b> cơ hội từ ${INFO[startKey][0]} khởi phát qua ${INFO[locKey][0]} và chốt kết quả cuối về mảng <b>${INFO[kyKey][0]}</b>: `)}${nga(kyTo) ? `vì đây là phần tự chủ của chính bạn nên thành quả cuối cùng quay về túi mình, tích lũy thực chất` : `vì đây là mảng gắn với đối tác hoặc chi tiêu bên ngoài nên thành quả dễ phân tán ra ngoài, cần phân chia quyền lợi rành mạch`}.`;
      } else {
        meaning = `${starRef(`Mạch Lộc từ ${startKey} dừng cơ hội tại ${locKey}.`)}${plainOnly(`Cơ hội từ ${INFO[startKey][0]} tập trung tại mảng ${INFO[locKey][0]}.`)}`;
      }
      return {
        startIdx, startKey, locStar: pLoc.star, locTo, locKey,
        kyStar: pKyNext ? pKyNext.star : '', kyTo, kyKey,
        selfKyAtLoc, nienKyAtLoc, nienLocAtLoc, dongTinhNienKy, kyThu, kyXungStart, meaning
      };
    };

    // Truy Ky chuyen Ky (2-3 buoc): Cung khoi -> Ky1 -> Ky2 -> Ky3 (tim diem dung cua no/trach nhiem)
    const traceKyChain = (startIdx, maxHops) => {
      const hops = [];
      const visited = new Set([startIdx]);
      let curr = startIdx;
      const limit = maxHops || 3;
      for (let step = 0; step < limit; step++) {
        const pKy = phi[curr] && phi[curr][3];
        if (!pKy || pKy.to == null) break;
        const nxt = pKy.to;
        hops.push({ from: curr, fromKey: cungOf(curr), star: pKy.star, to: nxt, toKey: cungOf(nxt) });
        if (nxt === curr || tu[nxt].indexOf(3) >= 0 || visited.has(nxt)) break;
        visited.add(nxt);
        curr = nxt;
      }
      const first = hops[0] || null;
      const last = hops.length ? hops[hops.length - 1] : null;
      const kyXungGoc = first ? first.to === opp(startIdx) : false;
      const kyThuBanCung = first ? (first.to === startIdx || tu[startIdx].indexOf(3) >= 0) : false;
      const stopKy = last && (tu[last.to].indexOf(3) >= 0 || nienCell[3] === last.to);

      let plain = '';
      if (!first) {
        plain = `${starRef(`Cung ${cungOf(startIdx)} không phát xung Kỵ mạnh.`)}${plainOnly(`Mảng ${INFO[cungOf(startIdx)][0]} không chịu áp lực dồn nén mạnh.`)}`;
      } else if (kyThuBanCung) {
        plain = `${starRef(`<b>Kỵ thủ tại ${cungOf(startIdx)}:</b> trách nhiệm quay về giữ ngay bản cung (không đẩy ra ngoài) → `)}${plainOnly(`<b>Áp lực tự giữ và tự gánh:</b> `)}tự ôm việc, chăm chút kỹ mảng ${INFO[cungOf(startIdx)][0]}, tuy vất vả tự gánh nhưng giữ được quyền chủ động.`;
      } else if (kyXungGoc) {
        plain = `${starRef(`<b>Kỵ xung đối cung (${cungOf(startIdx)} → ${first.toKey}):</b> ${cungOf(startIdx)} phi Kỵ thẳng sang đối cung để xung dội ngược về gốc → `)}${plainOnly(`<b>Áp lực va chạm trực diện:</b> vướng mắc ở mảng ${INFO[first.toKey][0]} dễ dội thẳng về gốc, nên `)}nếu nóng vội dễ biến động nhanh, cần xử lý từ gốc rễ.`;
      } else {
        const endTxt = last && last.to !== first.to
          ? ` rồi tiếp tục chuyển Kỵ (${last.star}) dừng ở <b>${last.toKey}</b>`
          : '';
        const endIdx = last ? last.to : first.to;
        const endPlainTxt = last && last.to !== first.to ? ` rồi chốt tại mảng <b>${INFO[last.toKey][0]}</b>` : '';
        plain = `${starRef(`${cungOf(startIdx)} đưa trách nhiệm qua ${first.star} tới <b>${first.toKey}</b>${endTxt}: `)}${plainOnly(`Áp lực từ ${INFO[cungOf(startIdx)][0]} kéo sang mảng <b>${INFO[first.toKey][0]}</b>${endPlainTxt}: `)}${stopKy ? `vì ${starRef(cungOf(endIdx) + ' có Tự Kỵ/Niên Kỵ làm ') + plainOnly('đây là ')}<b>điểm khóa</b> nên mọi vướng mắc sẽ lộ rõ tại đây để tháo gỡ dứt điểm` : (nga(endIdx) ? `điểm dừng thuộc ${starRef(`Ngã cung (${cungOf(endIdx)})`) + plainOnly('phần tự chủ')} nên bạn tự điều chỉnh và xoay xở được` : `điểm dừng thuộc ${starRef(`Tha cung (${cungOf(endIdx)})`) + plainOnly('môi trường bên ngoài')} nên chịu chi phối từ người khác, cần giữ ranh giới rõ`)}.`;
      }
      return { hops, first, last, kyXungGoc, kyThuBanCung, stopKy, plain };
    };

    // Dem Xuyen Lien Loc & Ky giua nhom The va nhom Dung (theo truc 6 cap cung doi)
    const analyzeXuyenLien = (theKeys, dungKeys) => {
      const theIdxs = theKeys.map(idxOf);
      const allKeys = Array.from(new Set(theKeys.concat(dungKeys)));
      const allIdxs = allKeys.map(idxOf);

      const axisDetails = [];
      let maxLoc = 0;
      let maxKy = 0;
      let luongDauCount = 0;

      for (let a = 0; a < 6; a++) {
        const b = a + 6;
        const locHits = [];
        const kyHits = [];
        const locStars = [];
        const kyStars = [];

        allIdxs.forEach(src => {
          const pL = phi[src][0];
          const pD = phi[src][3];
          const srcRole = theIdxs.indexOf(src) >= 0 ? 'Thể' : 'Dụng';
          if (pL && (pL.to === a || pL.to === b)) {
            locHits.push(`${cungOf(src)} (${srcRole}) phi Lộc (${pL.star}) → ${cungOf(pL.to)}`);
            locStars.push(pL.star);
          } else if (pL && pL.to != null) {
            const pL2 = phi[pL.to] && phi[pL.to][3];
            if (pL2 && (pL2.to === a || pL2.to === b)) {
              locHits.push(`${cungOf(src)} (${srcRole}) Lộc qua ${cungOf(pL.to)} chuyển Kỵ (${pL2.star}) → ${cungOf(pL2.to)}`);
              locStars.push(pL2.star);
            }
          }
          if (pD && (pD.to === a || pD.to === b)) {
            kyHits.push(`${cungOf(src)} (${srcRole}) phi Kỵ (${pD.star}) → ${cungOf(pD.to)}`);
            kyStars.push(pD.star);
          } else if (pD && pD.to != null) {
            const pD2 = phi[pD.to] && phi[pD.to][3];
            if (pD2 && (pD2.to === a || pD2.to === b)) {
              kyHits.push(`${cungOf(src)} (${srcRole}) Kỵ qua ${cungOf(pD.to)} chuyển Kỵ (${pD2.star}) → ${cungOf(pD2.to)}`);
              kyStars.push(pD2.star);
            }
          }
        });

        if (nienCell[0] === a || nienCell[0] === b) {
          locHits.push(`Niên Lộc (${ctx.nien[0]}) tọa ${cungOf(nienCell[0])}`);
          locStars.push(ctx.nien[0]);
        }
        if (nienCell[3] === a || nienCell[3] === b) {
          kyHits.push(`Niên Kỵ (${ctx.nien[3]}) tọa ${cungOf(nienCell[3])}`);
          kyStars.push(ctx.nien[3]);
        }

        const headA = kyHits.some(t => t.indexOf(`→ ${cungOf(a)}`) >= 0 || t.indexOf(`tọa ${cungOf(a)}`) >= 0) || tu[a].indexOf(3) >= 0;
        const headB = kyHits.some(t => t.indexOf(`→ ${cungOf(b)}`) >= 0 || t.indexOf(`tọa ${cungOf(b)}`) >= 0) || tu[b].indexOf(3) >= 0;
        const isLuongDau = headA && headB && kyHits.length >= 2;
        if (isLuongDau) luongDauCount++;

        const hasTheOnAxis = theIdxs.indexOf(a) >= 0 || theIdxs.indexOf(b) >= 0 ||
          allIdxs.some(s => theIdxs.indexOf(s) >= 0 && ((phi[s][0].to === a || phi[s][0].to === b) || (phi[s][3].to === a || phi[s][3].to === b)));

        if (hasTheOnAxis && (locHits.length || kyHits.length)) {
          if (locHits.length > maxLoc) maxLoc = locHits.length;
          if (kyHits.length > maxKy) maxKy = kyHits.length;
          axisDetails.push({
            axis: `${cungOf(a)} – ${cungOf(b)}`,
            chiAxis: `${CHI[a]}–${CHI[b]}`,
            locCount: locHits.length,
            kyCount: kyHits.length,
            isLuongDau,
            locHits,
            kyHits,
            locStars: Array.from(new Set(locStars)),
            kyStars: Array.from(new Set(kyStars))
          });
        }
      }

      axisDetails.sort((x, y) => (y.kyCount + y.locCount) - (x.kyCount + x.locCount));
      let kyTier = '0–1 Kỵ (Lao): vất vả trách nhiệm nhưng nền vẫn vững';
      if (maxKy === 2) kyTier = '2 Kỵ (Bệnh): mất cân bằng nhẹ, có trục trặc cần tháo gỡ kịp thời';
      else if (maxKy === 3) kyTier = '3 Kỵ (Phá · Tam Kỵ): áp lực tụ mạnh, dễ hao tổn và xáo trộn rõ';
      else if (maxKy >= 4) kyTier = `${maxKy} Kỵ (Bại · Đa Kỵ): sức ép rất cao, tránh mạo hiểm và giữ hòa khí`;

      return { axisDetails, maxLoc, maxKy, luongDauCount, kyTier };
    };

    return { idxOf, traceLocChuyenKy, traceKyChain, analyzeXuyenLien };
  }

  // Tinh toan 9. Tinh Han: Dai Van - Luu Nien - Luu Nguyet (Phi Tinh Luong Phai chuan hoa voi pass-gated engines)
  function buildLuongPhaiHanHtml(inputR, customOv) {
    const R = (inputR && Array.isArray(inputR.cells) && inputR.cells.length === 12)
      ? inputR
      : (typeof window !== 'undefined' ? window.TV_R : null);
    const S = buildKTStateFromR(R);
    if (!S || !Array.isArray(S.cells) || S.cells.length !== 12) {
      return '<div class="kt-dv2-empty">Đang chờ dữ liệu lá số để tính 9. Tính Hạn Phi Tinh Lương Phái…</div>';
    }
    const ctx = computeKTContext(S);
    if (!ctx.dvs.length) {
      return '<div class="kt-dv2-empty">Chưa xác định được mốc tuổi Đại Vận trên lá số.</div>';
    }

    const ovObj = customOv || xnhLpOv || {};
    const ovBy = parseInt(ovObj.birthYear, 10);
    const birthYear = (ovBy >= 1800 && ovBy <= 2200)
      ? ovBy
      : ((R && R.lunar && R.lunar.y) ? +R.lunar.y : ((S.nx || 2026) - (S.tuoi || 30) + 1));
    const genderVal = ovObj.gender ? (ovObj.gender === 'nu' ? 0 : 1) : S.gender;
    const viewYear = S.nx || 2026;
    const { cungOf, nga, phi, tu, nienCell } = ctx;
    const danIdx = 2;
    const kDan = CUNG.indexOf(cungOf(danIdx));
    const step = ((S.cells.findIndex(x => x && (x.cungKey === 'Phụ Mẫu' || cungOf(x.idx) === 'Phụ Mẫu')) - S.menhIdx + 12) % 12) || 11;
    const hasStarAt = (idx, st) => !!(S.cells[idx] && Array.isArray(S.cells[idx].stars) && S.cells[idx].stars.indexOf(st) >= 0);

    // Xuyen Lien Loc / Ky dong bo pass-gated engines (chan tu hoa ky ly tam va kiem tra cuu giai Khoa/Thien Luong)
    const traceHan = sources => {
      const countIn = Array(12).fill(0);
      sources.forEach(s => { if (s.cell != null) countIn[s.cell]++; });
      return sources.map(s => {
        if (s.cell == null) return { path: [] };
        const path = [s.cell];
        let curr = s.cell;
        for (let hop = 0; hop < 4; hop++) {
          if (hop >= 1 && countIn[curr] < 2) break;
          const nxt = phi[curr] && phi[curr][3] ? phi[curr][3].to : null;
          if (nxt == null || nxt === curr) break;
          path.push(nxt);
          if (path.indexOf(nxt) !== path.length - 1) break;
          curr = nxt;
        }
        return { path };
      });
    };
    const countAxis = (traces, c) => {
      const o = opp(c);
      return traces.filter(t => t.path.indexOf(c) >= 0 || t.path.indexOf(o) >= 0).length;
    };
    const calcScore = (locCnt, kyCnt, bonus) => {
      const raw = 60 + locCnt * 12 - kyCnt * 13 + (bonus || 0);
      const score = Math.max(15, Math.min(95, Math.round(raw)));
      const label = score >= 70 ? 'Cát Thuận' : (score <= 48 ? 'Cần Trọng' : 'Bình Hòa');
      const badgeCls = score >= 70 ? 'lp-sc-good' : (score <= 48 ? 'lp-sc-bad' : 'lp-sc-neutral');
      return { score, label, badgeCls };
    };
    // Kiem tra cuu giai Luong Phai (Thien Luong sang hoac Hoa Khoa khong bi Triet hay Khong Kiep Tang 2/3 chan; Tang 1 chi giam nhe)
    const rescueBonusAt = cellIdx => {
      let b = 0;
      [cellIdx, opp(cellIdx), mod12(cellIdx + 4), mod12(cellIdx + 8)].forEach(i => {
        const cObj = S.cells[i];
        if (!cObj) return;
        const kkAt = classifyKKInXnh(S.cells, i, S);
        const hardBlocked = cObj.triet || kkAt.tier >= 2;
        if (hardBlocked) return;
        const factor = (kkAt.tier === 1 && kkAt.hasKKLocal) ? 0.5 : 1;
        if (hasStarAt(i, 'Thiên Lương') && ((BRIGHT['Thiên Lương'][i] || 0) >= 2 || i === cellIdx)) b += 4 * factor;
        if (hasStarAt(i, 'Hóa Khoa') || nienCell[2] === i) b += 3 * factor;
      });
      return Math.min(8, Math.round(b));
    };

    const nienKy = { cell: nienCell[3] };
    const nienLoc = { cell: nienCell[0] };
    const ageNow = viewYear - birthYear + 1;

    const controls = `
      <div class="lp-card" style="margin-bottom:10px">
        <div class="lp-card-title">9. ⚙️ Tính Hạn Phi Tinh Lương Phái: Đại Vận – Lưu Niên – Lưu Nguyệt</div>
        <div class="lp-ctrl" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:13px">
          <label>Giới tính:
            <select data-xnh-lp="gender">
              <option value="" ${!ovObj.gender ? 'selected' : ''}>Tự nhận (${genderVal === 1 ? 'Nam' : 'Nữ'})</option>
              <option value="nam" ${ovObj.gender === 'nam' ? 'selected' : ''}>Nam</option>
              <option value="nu" ${ovObj.gender === 'nu' ? 'selected' : ''}>Nữ</option>
            </select>
          </label>
          <label>Năm sinh DL:
            <input data-xnh-lp="byear" type="number" min="1800" max="2200" placeholder="${birthYear}" value="${ovObj.birthYear || ''}">
          </label>
          <span class="lp-dim">Năm xem: <b>${viewYear}</b> (${ageNow} tuổi ÂL) · Nhấp từng <b>Đại vận</b> mở 10 <b>Lưu niên</b>, nhấp <b>Lưu niên</b> mở 12 <b>Lưu nguyệt</b>.</span>
        </div>
        <div class="lp-explain" style="margin-top:6px;font-size:13px">🧭 <b>Nguyên tắc 3 tầng:</b> Nền gốc bẩm sinh${starRef(' (<b>Thiên bàn</b>)')} định khung sẵn có; giai đoạn 10 năm${starRef(' (<b>Địa bàn / Đại vận</b>)')} chỉ ý nguyện và môi trường hành động; từng năm và từng tháng${starRef(' (<b>Nhân bàn / Lưu niên–Lưu nguyệt</b>)')} là giọt nước tràn ly ứng kỳ. Thuận lợi quy về phần tự chủ${starRef(' (Ngã cung)')} thì tự nắm giữ thành quả; áp lực xung ngược hoặc chạm đúng điểm đang mở cơ hội${starRef(' ("Đảo Lộc Kỵ")')} là lúc cần ghìm nhịp chốt chắc.</div>
      </div>`;

    const dvItemsHtml = ctx.dvs.slice(0, 9).map((dv, dvIdxOrder) => {
      const dvPhi = phi[dv.cell] || [];
      const dvLoc = { cell: dvPhi[0] ? dvPhi[0].to : null };
      const dvKy = { cell: dvPhi[3] ? dvPhi[3].to : null };
      const kyT = traceHan([nienKy, dvKy]);
      const locT = traceHan([nienLoc, dvLoc]);
      const dvKyM = countAxis(kyT, dv.cell);
      const dvLocM = countAxis(locT, dv.cell);
      const dvQuyenCung = dvPhi[1] && dvPhi[1].to != null ? cungOf(dvPhi[1].to) : '';
      const dvKhoaCung = dvPhi[2] && dvPhi[2].to != null ? cungOf(dvPhi[2].to) : '';
      const dvLocToNga = dvLoc.cell != null && nga(dvLoc.cell);
      const dvKyToNga = dvKy.cell != null && nga(dvKy.cell);
      const dvRescue = rescueBonusAt(dv.cell);
      const dvBonus = (['Mệnh', 'Quan Lộc', 'Tài Bạch', 'Điền Trạch'].indexOf(dvQuyenCung) >= 0 ? 5 : 0) +
        (dvLocToNga ? 4 : 0) + dvRescue - (tu[dv.cell].indexOf(3) >= 0 ? 6 : 0);
      const sc = calcScore(dvLocM, dvKyM, dvBonus);
      const isCurDv = ageNow >= dv.h0 && ageNow <= dv.h1;
      const y0 = birthYear + dv.h0 - 1;
      const y1 = y0 + 9;
      const dvLocKey = dvLoc.cell != null ? cungOf(dvLoc.cell) : '';
      const dvKyKey = dvKy.cell != null ? cungOf(dvKy.cell) : '';
      const dvLocDest = dvLocKey ? `${dvLocKey} (${INFO[dvLocKey][0]})` : '—';
      const dvKyDest = dvKyKey ? `${dvKyKey} (${INFO[dvKyKey][0]})` : '—';

      // Phan tich co che Luong Phai cua Dai Van 10 nam
      const dvMechNotes = [];
      if (dvLoc.cell === nienLoc.cell) dvMechNotes.push(`${starRef('ĐV Lộc trùng Niên Lộc (Song Lộc hợp lưu tăng trưởng mạnh)')}${plainOnly('Lộc giai đoạn trùng Lộc bẩm sinh nên đà tăng trưởng mở ra rất rõ')}`);
      if (dvKy.cell === opp(dv.cell)) dvMechNotes.push(`${starRef('ĐV Kỵ xung thẳng cung Đại Vận')}${plainOnly('Áp lực dội thẳng vào nhịp sống 10 năm')} (dễ va chạm trực diện, tránh nóng vội)`);
      else if (dvKy.cell === opp(S.menhIdx)) dvMechNotes.push(`${starRef('ĐV Kỵ xung Mệnh gốc')}${plainOnly('Áp lực tác động trực tiếp lên bản thân')} (cần giữ sức khỏe và sự điềm tĩnh)`);
      if (dvKy.cell === nienKy.cell) dvMechNotes.push(`${starRef('ĐV Kỵ trùng Niên Kỵ tại ' + dvKyKey)}${plainOnly('Áp lực kép dồn vào mảng ' + (dvKyKey ? INFO[dvKyKey][0] : 'trọng tâm'))}`);
      if (dvLoc.cell != null && dvLoc.cell === dvKy.cell) dvMechNotes.push(`${starRef('Lộc Kỵ đồng cung tại ' + dvLocKey)}${plainOnly('Cơ hội và ràng buộc cùng nằm ở mảng ' + INFO[dvLocKey][0])}`);
      if (tu[dv.cell].indexOf(3) >= 0) dvMechNotes.push(`${starRef('Cung Đại Vận Tự Hóa Kỵ xuất')}${plainOnly('Tâm lý giai đoạn này dễ tự bứt rứt, muốn đổi hướng nhanh')}`);
      if (dvRescue >= 4) dvMechNotes.push(`${starRef('Có Thiên Lương sáng / Hóa Khoa không bị Triệt–Không Kiếp chặn nên ')}${plainOnly('Có yếu tố nâng đỡ tự nhiên nên ')}gặp trắc trở vẫn có người giúp đỡ`);

      const dvLocExplain = dvLocKey
        ? `${starRef(`Đại Lộc (<b>${dvPhi[0].star}</b>) nhập <b>${dvLocDest}</b> giúp `)}${plainOnly(`Cơ hội lớn nhất mở ở mảng <b>${INFO[dvLocKey][0]}</b> giúp `)}mở cơ hội ${INFO[dvLocKey][1]} (${dvLocToNga ? `${starRef('về Ngã cung → ')}tự chủ nắm giữ thành quả` : `${starRef('ra Tha cung → ')}phát triển qua đối tác và môi trường ngoài`}).`
        : '';
      const dvKyExplain = dvKyKey
        ? `${starRef(`Đại Kỵ (<b>${dvPhi[3].star}</b>) đặt tại <b>${dvKyDest}</b> `)}${plainOnly(`Áp lực và trách nhiệm chính đặt ở mảng <b>${INFO[dvKyKey][0]}</b> `)}dồn thử thách về ${INFO[dvKyKey][2]} (${dvKyToNga ? `${starRef('thu về Ngã cung nên ')}tự điều chỉnh kỷ luật là qua` : `${starRef('gắn với Tha cung nên ')}giữ ranh giới rõ với bên ngoài`}).`
        : '';
      const dvQkLine = (dvQuyenCung || dvKhoaCung)
        ? `${starRef(`Đại Quyền (<b>${dvPhi[1].star}</b> → ${dvQuyenCung || '—'}) tạo lực thực thi; Đại Khoa (<b>${dvPhi[2].star}</b> → ${dvKhoaCung || '—'}) giữ chữ tín và phương án dự phòng.`)}${plainOnly(`Năng lực hành động tập trung vào mảng ${dvQuyenCung ? INFO[dvQuyenCung][0] : 'thực tế'}, còn sự điềm tĩnh và chữ tín giữ ở mảng ${dvKhoaCung ? INFO[dvKhoaCung][0] : 'dự phòng'}.`)}`
        : '';
      const dvProse = `<b>${starRef('ĐV ')}${plainOnly('Giai đoạn ')}${dv.h0}–${dv.h1}t (${y0}–${y1})</b>${starRef(` đóng tại <b>${CHI[dv.cell]} (${cungOf(dv.cell)})</b> [hội <b>${dvLocM} mạch Lộc / ${dvKyM} mạch Kỵ</b>]`)}: ${dvLocExplain} ${dvKyExplain} ${dvQkLine}` +
        (dvMechNotes.length ? ` <b>Điểm lưu ý:</b> ${dvMechNotes.join('; ')}.` : '');

      const lnRows = [];
      for (let y = y0; y <= y1; y++) {
        const cy = mod10(y - 4);
        const tz = mod12(y - 4);
        const ph = (ctx.TB[cy] || []).map((st, k) => ({ star: st, to: S.W[st] != null ? S.W[st] : null }));
        const lnLoc = { cell: ph[0].to };
        const lnKy = { cell: ph[3].to };
        const kTY = traceHan([nienKy, dvKy, lnKy]);
        const lTY = traceHan([nienLoc, dvLoc, lnLoc]);
        const kyL = countAxis(kTY, tz);
        const locL = countAxis(lTY, tz);
        const overlapKy = (lnKy.cell != null && (lnKy.cell === nienKy.cell || lnKy.cell === dvKy.cell)) ? -6 : 0;
        const lnBonus = overlapKy + ((lnLoc.cell != null && nga(lnLoc.cell)) ? 3 : 0) + Math.round(rescueBonusAt(tz) * 0.6);
        const lnSc = calcScore(locL, kyL, lnBonus);
        const isViewY = y === viewYear;
        const lnLocCung = lnLoc.cell != null ? `Lưu ${CUNG[mod12((lnLoc.cell - tz) * step)]} (${cungOf(lnLoc.cell)})` : '—';
        const lnKyCung = lnKy.cell != null ? `Lưu ${CUNG[mod12((lnKy.cell - tz) * step)]} (${cungOf(lnKy.cell)})` : '—';

        const m1 = mod12(tz + step * kDan);
        const mCards = [];
        for (let m = 1; m <= 12; m++) {
          const mc = mod12(m1 + m - 1);
          const mp = phi[mc] || [];
          const kTM = traceHan([nienKy, dvKy, lnKy, { cell: mp[3] ? mp[3].to : null }]);
          const lTM = traceHan([nienLoc, dvLoc, lnLoc, { cell: mp[0] ? mp[0].to : null }]);
          const mSc = calcScore(countAxis(lTM, tz), countAxis(kTM, tz), 0);
          const mLocKey = mp[0] && mp[0].to != null ? cungOf(mp[0].to) : '';
          const mKyKey = mp[3] && mp[3].to != null ? cungOf(mp[3].to) : '';
          const mLocTxt = mLocKey || '—';
          const mKyTxt = mKyKey || '—';
          const mLocPlain = mLocKey ? INFO[mLocKey][0] : 'bình ổn';
          const mKyPlain = mKyKey ? INFO[mKyKey][0] : 'ổn định';
          mCards.push(`<div class="lp-m-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px"><b>T${m} ÂL${starRef(` (${CHI[mc]})`)}</b><span class="lp-score-pill ${mSc.badgeCls}" style="font-size:11px;padding:1px 6px">${mSc.score}đ</span></div><div>${starRef(`Lộc (${mp[0].star}) → <b>${mLocTxt}</b> · Kỵ (${mp[3].star}) → <b>${mKyTxt}</b>`)}${plainOnly(`Thuận: <b>${mLocPlain}</b> · Lưu ý: <b>${mKyPlain}</b>`)}</div></div>`);
        }

        const lnLocKey = lnLoc.cell != null ? cungOf(lnLoc.cell) : '';
        const lnKyKey = lnKy.cell != null ? cungOf(lnKy.cell) : '';
        const lnLocHint = lnLocKey ? INFO[lnLocKey][1] : '';
        const lnKyHint = lnKyKey ? INFO[lnKyKey][2] : '';
        const lnQuyenCung = ph[1] && ph[1].to != null ? cungOf(ph[1].to) : '—';
        const lnKhoaCung = ph[2] && ph[2].to != null ? cungOf(ph[2].to) : '—';
        const lnMech = [];
        if (lnLoc.cell != null && (lnLoc.cell === dvLoc.cell || lnLoc.cell === nienLoc.cell)) {
          lnMech.push(`${starRef('<b>Hợp lưu Song Lộc</b> (Lưu Lộc trùng ĐV/Niên Lộc → ')}${plainOnly('<b>Đà thuận lợi cộng hưởng</b> (')}kích hoạt cơ hội rõ nét)`);
        }
        if (lnKy.cell != null && (lnKy.cell === dvLoc.cell || lnKy.cell === opp(dvLoc.cell))) {
          lnMech.push(`${starRef('<b>Đảo Lộc Kỵ</b> (Lưu Kỵ chạm/xung cung Đại Lộc → ')}${plainOnly('<b>Cẩn trọng bước ngoặt bất ngờ</b> (')}đang thuận dễ gặp thay đổi, cần chốt chắc)`);
        }
        if (overlapKy < 0) {
          lnMech.push(`${starRef('<b>Trùng mạch Kỵ gốc/Đại vận</b> (')}${plainOnly('<b>Áp lực dồn tụ</b> (')}nên giữ nhịp an toàn, tránh mạo hiểm)`);
        }
        if (lnKy.cell === opp(tz) || lnKy.cell === opp(dv.cell)) {
          lnMech.push(`${starRef('<b>Kỵ xung trục Lưu Niên/Đại Vận</b> (')}${plainOnly('<b>Va chạm trực diện</b> (')}nên lùi một bước để giữ thế)`);
        }

        lnRows.push(`
          <div class="lp-ln-item${isViewY ? ' cur-ln open' : ''}">
            <div class="lp-ln-head" data-xnh-lph="ln">
              <div><b>📅 ${y}${starRef(` (${CAN[cy]} ${CHI[tz]})`)}</b> · ${y - birthYear + 1}t ${isViewY ? '<span class="kt-now">ĐANG XEM</span>' : ''}</div>
              <div style="display:flex;align-items:center;gap:8px">
                <span class="lp-dim vqv-star-ref">${locL}A/${kyL}D</span>
                <span class="lp-score-pill ${lnSc.badgeCls}">${lnSc.score}đ · ${lnSc.label}</span>
                <span style="font-size:12px">▼ 12T</span>
              </div>
            </div>
            <div class="lp-ln-body">
              <div style="margin-bottom:4px">${starRef(`<b>Lộc (${ph[0].star}) → ${lnLocCung}</b>`)}${plainOnly(`<b>Điểm thuận năm ${y} (${lnLocKey ? INFO[lnLocKey][0] : 'chung'}):</b>`)}${lnLocHint ? ` (${lnLocHint}; ${lnLoc.cell != null && nga(lnLoc.cell) ? 'thu về phần tự chủ' : 'mở qua đối tác bên ngoài'})` : ''} · ${starRef(`<b>Kỵ (${ph[3].star}) → ${lnKyCung}</b>`)}${plainOnly(`<b>Điểm cần cẩn trọng (${lnKyKey ? INFO[lnKyKey][0] : 'chung'}):</b>`)}${lnKyHint ? ` (lưu ý ${lnKyHint})` : ''}.</div>
              <div style="margin-bottom:6px;font-size:12.5px">${starRef(`Quyền (${ph[1].star}) → <b>${lnQuyenCung}</b> · Khoa (${ph[2].star}) → <b>${lnKhoaCung}</b>${lnMech.length ? ' · ' : ''}`)}${lnMech.length ? `${plainOnly('Lưu ý vận năm: ')}${lnMech.join(' · ')}.` : ''}</div>
              <div class="lp-m-grid">${mCards.join('')}</div>
            </div>
          </div>`);
      }

      return `
        <div class="lp-dv-item${isCurDv ? ' active-dv open' : ''}">
          <div class="lp-dv-head" data-xnh-lph="dv">
            <div><b>${starRef(`ĐV ${dvIdxOrder + 1}: `)}${plainOnly('Giai đoạn ')}${dv.h0}–${dv.h1}t (${y0}–${y1})</b>${starRef(` · ${CHI[dv.cell]} (${cungOf(dv.cell)})`)} ${isCurDv ? '<span class="kt-now">HIỆN TẠI</span>' : ''}</div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="lp-score-pill ${sc.badgeCls}">${sc.score}/100 · ${sc.label}</span>
              <span style="font-size:12px;font-weight:700">▼ 10 năm</span>
            </div>
          </div>
          <div class="lp-dv-body">
            <div class="lp-essay-box" style="margin:0 0 8px"><p style="margin:0">${dvProse}</p></div>
            <div class="lp-ln-list">${lnRows.join('')}</div>
          </div>
        </div>`;
    }).join('');

    return `${controls}<div class="lp-dv-grid">${dvItemsHtml}</div>`;
  }

  // Tao cac module chuan 3 Phai cho Phi Tinh Luong Phai (6 muc cot loi + 4 muc dac trung)
  function buildLuongPhaiModules(inputR) {
    const resolved = resolveChartContext(inputR);
    if (!resolved) return null;
    const { R, S, ctx } = resolved;
    const { canOf, cungOf, nga, nienCell, phi, tu, ht } = ctx;
    const flow = analyzeLuongPhaiFlows(ctx);
    const { idxOf, traceLocChuyenKy, traceKyChain, analyzeXuyenLien } = flow;

    const mIdx = S.menhIdx;
    const phucIdx = idxOf('Phúc Đức');
    const tatIdx = idxOf('Tật Ách');
    const dienIdx = idxOf('Điền Trạch');
    const taiIdx = idxOf('Tài Bạch');
    const quanIdx = idxOf('Quan Lộc');
    const ptIdx = idxOf('Phu Thê');
    const noIdx = idxOf('Nô Bộc');
    const phuIdx = idxOf('Phụ Mẫu');
    const baoIdx = idxOf('Huynh Đệ');
    const diIdx = idxOf('Thiên Di');
    const tuIdx = idxOf('Tử Tức');

    const phiSummaryLine = (i, lbl) => {
      const p = phi[i] || [];
      const tuTxt = tu[i].length ? ` <i>(Tự hóa ${tu[i].map(x => TYPES[x]).join(', ')})</i>` : '';
      return `<b>${lbl} (${CAN[canOf(i)]} ${CHI[i]}):</b> Lộc (${p[0].star}) → <b>${cungOf(p[0].to)}</b> · Quyền (${p[1].star}) → <b>${cungOf(p[1].to)}</b> · Khoa (${p[2].star}) → <b>${cungOf(p[2].to)}</b> · Kỵ (${p[3].star}) → <b>${cungOf(p[3].to)}</b>${tuTxt}.`;
    };
    const explainListHtml = (i, fromKey, keys) => (keys || [0, 1, 3]).map(k => {
      const p = phi[i][k];
      if (!p || p.to == null) return '';
      return `<li>${explainLPArrow(fromKey, k, cungOf(p.to), p.star, nga(p.to), p.to === i)}</li>`;
    }).filter(Boolean).join('');
    const explainTuHoaLP = (idx, label) => {
      const out = [];
      if (tu[idx].length) {
        out.push(`${starRef(`<b>${label} Tự Hóa Ly tâm (${tu[idx].map(x => TYPES[x]).join(', ')}):</b> `)}${plainOnly(`<b>Xu hướng tự bộc lộ ở ${INFO[label][0]}:</b> `)}năng lượng đẩy ra ngoài, bộc lộ thẳng (${tu[idx].indexOf(3) >= 0 ? 'dễ tự bứt rứt, chủ động cắt bỏ khi thấy chướng' : 'tự mở lối nhanh nhưng cần điểm giữ'}).`);
      }
      if (ht[idx].length) {
        out.push(`${starRef(`<b>${label} nhận Hướng tâm (${ht[idx].map(x => TYPES[x]).join(', ')}) từ ${cungOf(opp(idx))}:</b> `)}${plainOnly(`<b>Tác động từ đối phương/hoàn cảnh lên ${INFO[label][0]}:</b> `)}${starRef(`đối cung đưa lực thẳng vào ${label} (`)}${ht[idx].indexOf(3) >= 0 ? 'nhận áp lực dồn về nhưng giữ chặt không buông' : 'được hoàn cảnh tiếp sức tự nhiên'}${starRef(')')}.`);
      }
      return out.length ? out.join(' ') : '';
    };

    const lpCard = (title, bodyHtml, klHtml, cls) =>
      `<div class="lp-card ${cls || ''}"><div class="lp-card-title">${title}</div>${bodyHtml}${klHtml ? `<div class="lp-essay-box"><p style="margin:0"><b>Kết luận${starRef(' Phi Tinh')}:</b> ${klHtml}</p></div>` : ''}</div>`;
    const techChainBox = (xl, label) => {
      if (!xl || !xl.axisDetails.length) return '';
      const rows = xl.axisDetails.slice(0, 3).map(ax =>
        `<div class="lp-chain"><b>Trục ${ax.axis} (${ax.chiAxis}) — ${ax.locCount} Lộc / ${ax.kyCount} Kỵ${ax.isLuongDau ? ' · Lưỡng đầu kiến Kỵ' : ''}:</b><br>` +
        (ax.locHits.length ? `• Mạch Lộc: ${ax.locHits.join(' | ')}<br>` : '') +
        (ax.kyHits.length ? `• Mạch Kỵ: ${ax.kyHits.join(' | ')}` : '') + `</div>`
      ).join('');
      return `<div class="lp-tech vqv-star-row" style="margin-top:8px"><div style="font-weight:700;margin-bottom:4px">🔬 ${esc(label)}:</div>${rows}</div>`;
    };

    const DAO_HOA_SAO = ['Liêm Trinh', 'Tham Lang', 'Thái Âm', 'Cự Môn'];
    const THO_TINH_SAO = ['Thiên Lương', 'Thiên Đồng', 'Tham Lang'];

    // --- 1. TINH CACH (Nhat Luc Cong Tong: Menh - Phuc - Tat) ---
    const tcXL = analyzeXuyenLien(['Mệnh', 'Phúc Đức', 'Tật Ách'], ['Thiên Di', 'Phụ Mẫu']);
    const mLocTr = traceLocChuyenKy(mIdx);
    const mKyTr = traceKyChain(mIdx, 3);
    const tcStars = Array.from(new Set([].concat(
      phi[mIdx].map(p => p.star),
      phi[phucIdx].map(p => p.star),
      phi[tatIdx].map(p => p.star)
    )));
    const tcDaoHoa = tcStars.filter(s => DAO_HOA_SAO.indexOf(s) >= 0);
    const phucQuyenTo = cungOf(phi[phucIdx][1].to);
    const isBatBinh = phucQuyenTo === 'Thiên Di' || phucQuyenTo === 'Phụ Mẫu';
    const mNgaLoc = nga(phi[mIdx][0].to);
    const mTuNote = explainTuHoaLP(mIdx, 'Mệnh');
    const pTuNote = explainTuHoaLP(phucIdx, 'Phúc Đức');
    const nhMenhIdx = nhiHop(mIdx);
    const nhMenhKey = cungOf(nhMenhIdx);
    const menhKhongNote = evalKhongTuanTrietNote(S, [mIdx, opp(mIdx)], 'menh');
    const mLocKey = cungOf(phi[mIdx][0].to);
    const mKhoaKey = cungOf(phi[mIdx][2].to);
    const mKyKey = cungOf(phi[mIdx][3].to);
    const tinhcach = lpCard(
      `1. Tính Cách ${starRef('Nhất Lục Cộng Tông (Mệnh Lý Trí – Phúc Tâm Cảnh – Tật Hành Động)')}${plainOnly('(Lý Trí – Tâm Cảnh – Hành Động Thực Tế)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Lương Phái hợp nhất 3 cung <b>Nhất Lục Cộng Tông</b>: <b>Mệnh</b> (lý trí chủ quan) – <b>Tật Ách</b> (vị trí thứ 6 nghịch từ Mệnh: phản xạ hành động thực tế) – <b>Phúc Đức</b> (từ Phúc đến Tật là 6 cung thuận: tâm cảnh, phúc ấm). Trục này hội tối đa <b>${tcXL.maxLoc} mạch Lộc</b> và <b>${tcXL.maxKy} mạch Kỵ</b> (${tcXL.kyTier}).`)}${plainOnly(`Tính cách của bạn được nhìn xuyên suốt qua 3 lớp: <b>lý trí chủ quan</b>, <b>phản xạ hành động thực tế</b> và <b>đời sống tinh thần bên trong</b>. Mạch năng lượng nền cho thấy sự cân bằng giữa động lực thuận lợi (mức ${tcXL.maxLoc}) và áp lực tự rèn (mức ${tcXL.maxKy}).`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      explainListHtml(mIdx, 'Mệnh', [0, 1, 2, 3]) +
      `<li>${explainLPArrow('Phúc Đức', 1, phucQuyenTo, phi[phucIdx][1].star, nga(phi[phucIdx][1].to), phi[phucIdx][1].to === phucIdx)}</li>` +
      `<li>${explainLPArrow('Phúc Đức', 3, cungOf(phi[phucIdx][3].to), phi[phucIdx][3].star, nga(phi[phucIdx][3].to), phi[phucIdx][3].to === phucIdx)}</li>` +
      `<li>${explainLPArrow('Tật Ách', 0, cungOf(phi[tatIdx][0].to), phi[tatIdx][0].star, nga(phi[tatIdx][0].to), phi[tatIdx][0].to === tatIdx)}</li>` +
      (mLocTr ? `<li>${mLocTr.meaning}</li>` : '') +
      `<li>${mKyTr.plain}</li>` +
      (mTuNote ? `<li>${mTuNote}</li>` : '') +
      (pTuNote ? `<li>${pTuNote}</li>` : '') +
      `<li><b>Tác động ngầm &amp; phối hợp đa chiều${starRef(` (Tam Phương &amp; Nhị Hợp ${nhMenhKey} · ${CHI[nhMenhIdx]})`)}:</b> cách bạn suy nghĩ và ra quyết định luôn kéo theo phản ứng dây chuyền sang mảng ${INFO[nhMenhKey][0]} (hỗ trợ tâm lý thầm lặng phía sau), đồng thời chịu ảnh hưởng trực tiếp từ công việc, tiền bạc và cách giao tiếp với thế giới bên ngoài.</li>` +
      (menhKhongNote ? `<li>${menhKhongNote}</li>` : '') +
      `</ul>` +
      `<div class="lp-explain" style="margin-bottom:6px">👉 <b>Bản chất khí chất:</b> ${mNgaLoc ? `${starRef('Mệnh phi Lộc quay về Ngã cung (tự chủ) nên ')}bạn có xu hướng tự tạo niềm vui, độc lập và giữ được nội lực cho riêng mình.` : `${starRef('Mệnh phi Lộc mở ra Tha cung (bên ngoài) nên ')}bạn cởi mở, nhạy bén xã hội và tìm thấy hứng khởi khi kết nối với người khác.`} ${isBatBinh ? `${starRef('Đặc biệt có cách <b>"Bất bình tắc minh"</b> (Phúc Quyền hướng ra Thiên Di/Phụ Mẫu): ')}bạn rất trọng công bằng, thấy điều trái tai gai mắt thường thẳng thắn lên tiếng.` : ''} ${tcDaoHoa.length ? `${starRef(`Mạch hóa chạm sao tài hoa <b>${tcDaoHoa.join(', ')}</b> nên `)}${plainOnly('Bên trong bạn ')}giàu cảm xúc, có gu thẩm mỹ và sự tinh tế.` : ''}</div>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(mIdx, 'Mệnh')}</li><li>${phiSummaryLine(phucIdx, 'Phúc Đức')}</li><li>${phiSummaryLine(tatIdx, 'Tật Ách')}</li></ul>${techChainBox(tcXL, 'Xuyến liên Mệnh – Phúc – Tật')}</div>`,
      `Dùng sự hứng khởi tự nhiên ở mảng ${INFO[mLocKey][0]}${starRef(` (<b>${mLocKey}</b> — Mệnh Lộc)`)} và nét điềm đạm ở mảng ${INFO[mKhoaKey][0]}${starRef(` (<b>${mKhoaKey}</b> — Mệnh Khoa)`)} làm điểm tựa để chuyển hóa áp lực ở mảng ${INFO[mKyKey][0]}${starRef(` (<b>${mKyKey}</b> — Mệnh Kỵ)`)}.`
    );

    // --- 2. TAI CHINH (The = Tai - Bao - Dien | Dung = Menh - Phuc - Di) ---
    const tcFinXL = analyzeXuyenLien(['Tài Bạch', 'Huynh Đệ', 'Điền Trạch'], ['Mệnh', 'Phúc Đức', 'Thiên Di']);
    const taiLocTr = traceLocChuyenKy(taiIdx);
    const taiKyTr = traceKyChain(taiIdx, 3);
    const baoLocTr = traceLocChuyenKy(baoIdx);
    const dienLocTr = traceLocChuyenKy(dienIdx);
    const taiToQuan = phi[taiIdx][0].to === quanIdx || phi[taiIdx][1].to === quanIdx;
    const quanToTai = phi[quanIdx][0].to === taiIdx || phi[quanIdx][1].to === taiIdx;
    const taiLocDestIdx = phi[taiIdx][0].to;
    const taiLocDestKey = cungOf(taiLocDestIdx);
    const nienLocKey = nienCell[0] != null ? cungOf(nienCell[0]) : 'Tài Bạch';
    const baoLocKey = cungOf(phi[baoIdx][0].to);
    const dienLocKey = cungOf(phi[dienIdx][0].to);
    const dienKKInfoLP = classifyKKInXnh(S.cells, dienIdx, S);
    const dienPhiFlowLP = tracePhiNgaCungXnh(ctx, dienIdx);
    const taiKhongNote = evalKhongTuanTrietNote(S, [taiIdx, baoIdx, dienIdx], 'tai', { dienKKInfo: dienKKInfoLP });
    const taiLocNga = nga(taiLocDestIdx);
    const quanLocNga = nga(phi[quanIdx][0].to);

    let ownerVsStaffTxt = '';
    if (quanToTai && !taiToQuan) {
      ownerVsStaffTxt = `<b>Làm chủ hay làm công:${starRef(' (Quan Lộc phi Lộc/Quyền về Tài Bạch)')}</b> Nghiêng rõ về <b>làm chuyên môn sâu, giữ chức vụ quản lý hoặc hưởng lương/thưởng từ tổ chức</b> trước, sau đó mới dùng uy tín hệ thống để tự chủ; nguồn tiền bền nhất đến từ năng lực vận hành nghề nghiệp thay vì lướt sóng ngắn hạn.`;
    } else if (taiToQuan) {
      ownerVsStaffTxt = `<b>Làm chủ hay làm công:${starRef(' (Tài Bạch phi Lộc/Quyền sang Quan Lộc)')}</b> Rất hợp <b>tự chủ kinh doanh, làm chủ dự án hoặc bán hàng theo doanh số</b>; bạn biết dùng vốn, nhạy bén thương mại và dòng tiền để mở rộng quy mô sự nghiệp.`;
    } else if (taiLocNga && !quanLocNga) {
      ownerVsStaffTxt = `<b>Làm chủ hay làm công:</b> Hợp <b>làm chủ quy mô vừa, tự kinh doanh độc lập hoặc làm nghề tự do theo năng lực cá nhân</b>, tránh phụ thuộc hoàn toàn vào một đầu mối bên ngoài.`;
    } else {
      ownerVsStaffTxt = `<b>Làm chủ hay làm công:</b> Cân bằng giữa <b>nền công việc ổn định (làm công/chuyên môn)</b> và <b>kênh đầu tư, kinh doanh bổ trợ</b>; nên lấy thu nhập chính làm bệ đỡ trước khi mở rộng làm riêng.`;
    }

    const incomeSrcTxt = `<b>Nguồn tiền cụ thể đến từ đâu:</b> Dòng thu chủ động phát triển thuận nhất qua mảng <b>${INCOME_BY_CUNG[taiLocDestKey] || INFO[taiLocDestKey][0]}</b>${starRef(` (Tài phi Lộc → ${taiLocDestKey})`)}; kết hợp thêm cơ hội tự nhiên từ <b>${INCOME_BY_CUNG[nienLocKey] || INFO[nienLocKey][0]}</b>${starRef(` (Niên Lộc tại ${nienLocKey})`)}. Quỹ tiền mặt dự phòng kết nối với mảng <b>${INCOME_BY_CUNG[baoLocKey] || INFO[baoLocKey][0]}</b>${starRef(` (Huynh Đệ phi Lộc → ${baoLocKey})`)}.`;

    const tichSanNote = (phi[taiIdx][3].to === dienIdx || phi[baoIdx][3].to === dienIdx) &&
      ((phi[dienIdx][0].to != null && nga(phi[dienIdx][0].to)) || nienCell[0] === dienIdx)
      ? `<b>${starRef('Cách "Cần kiệm tích sản": ') + plainOnly('Thói quen khóa tài sản an toàn: ')}</b>${starRef('Tài Bạch hoặc Huynh Đệ (tiền mặt) phi Kỵ nhập vào Điền Trạch gặp Lộc → ')}có tiền là ưu tiên đổ vào nhà đất/tài sản cố định, càng giữ kỹ càng tích tụ dày.`
      : '';

    const keepVsLeakTxt = `<b>Cơ chế giữ tiền vs hao tiền:${starRef(' (Lộc vs Kỵ/Không)')}</b> ${taiLocNga ? 'Dòng thu có xu hướng quay về phần tự chủ nên bạn giữ được thành quả nếu kỷ luật.' : 'Dòng thu đi qua đối tác và giao dịch bên ngoài nên tiền vào nhiều nhưng cũng dễ chi ra theo quan hệ — phải chốt hợp đồng và tách quỹ riêng.'} ${tu[taiIdx].indexOf(3) >= 0 || tu[baoIdx].indexOf(3) >= 0 ? 'Có dấu hiệu chi tiêu thoáng tay hoặc dễ rút tiền ra xoay việc đột xuất, cần đặt hạn mức chi hàng tháng.' : 'Nền giữ tiền khá ổn định nếu tránh bảo lãnh hay hùn vốn cảm tính.'}`;

    const taichinh = lpCard(
      `Tài Chính & Dòng Tiền ${starRef('(Thể: Tài – Bào – Điền | Dụng: Mệnh – Phúc – Di)')}${plainOnly('(Nguồn Thu – Làm Chủ/Làm Công – 3 Kho Giữ Tiền)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Lương Phái tách tài chính thành 3 kho <b>Thể</b>: <b>Tài Bạch</b> (dòng thu chủ động), <b>Huynh Đệ</b> (<i>Kinh tế vị</i> — kho tiền mặt lưu động) và <b>Điền Trạch</b> (kho tài sản cố định, BĐS), kết hợp bộ <b>Dụng</b> (Mệnh–Phúc–Di) hội <b>${tcFinXL.maxLoc} Lộc</b> / <b>${tcFinXL.maxKy} Kỵ</b> (${tcFinXL.kyTier}).`)}${plainOnly(`Tài chính bền vững dựa trên 3 lớp: <b>dòng tiền kiếm vào hằng ngày</b>, <b>quỹ tiền mặt dự phòng</b> và <b>tài sản cố định lâu dài</b> (nhà đất, tích lũy).`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      `<li>${ownerVsStaffTxt}</li>` +
      `<li>${incomeSrcTxt}</li>` +
      (taiLocTr ? `<li>${taiLocTr.meaning}</li>` : '') +
      `<li><b>Áp lực dòng tiền${starRef(' (Tài Kỵ)')}:</b> ${taiKyTr.plain}</li>` +
      (baoLocTr ? `<li><b>Quỹ tiền mặt dự phòng${starRef(' (Huynh Đệ)')}:</b> ${baoLocTr.meaning}</li>` : '') +
      (dienPhiFlowLP.isMultiHopNgaFlow
        ? `<li><b>Kho tài sản cố định${starRef(` Điền Trạch (${CAN[canOf(dienIdx)]} ${CHI[dienIdx]}) — Mạch Phi Tinh 2 bước Ngã cung`)}:</b> Điền Trạch có Tự Hóa Lộc (${phi[dienIdx][0].star}) chuyển Kỵ (${dienPhiFlowLP.ky1Star}) nhập <b>${dienPhiFlowLP.ky1Cung}</b> (${starRef('Ngã cung — ')}giữ được lộc nhưng phải lo nghĩ, vất vả tự thân) rồi chuyển Kỵ (${dienPhiFlowLP.ky2Star}) tiếp nhập <b>${dienPhiFlowLP.ky2Cung}</b> (${starRef('Ngã cung — ')}kho tiền tự chủ), đồng thời <b>0 Kỵ xung chiếu</b> nên toàn bộ dòng lộc được giữ trọn cho bản thân.</li>`
        : (dienLocTr ? `<li><b>Kho tài sản cố định${starRef(` Điền Trạch (${CAN[canOf(dienIdx)]} ${CHI[dienIdx]})`)}:</b> ${dienLocTr.meaning}</li>` : '')) +
      (dienKKInfoLP.isAssetPhanViKy
        ? `<li><b>Phản Vi Kỳ Cách tại Điền Trạch${starRef(` (Tam Không đắc Song Lộc${dienKKInfoLP.songLocMode === 'nhi_hop' ? ' · Minh Lộc Ám Lộc Nhị hợp' : ''} + Hóa Khoa)`)}:</b> khởi đầu mua nhà vất vả, ${dienKKInfoLP.hasDebtPressure ? 'chịu áp lực vay mượn, trả nợ và ' : ''}phải mua bán sửa chữa nhiều lần mới tích lũy${dienKKInfoLP.hasTrietMobility ? `; ${starRef('Triệt làm "van giảm nhiệt"')} giảm sát nhưng dễ chuyển trọ, đổi chỗ ở nhiều lần mới yên` : ''}${dienKKInfoLP.hasLivingFlaw ? '; dễ vướng chút bất tiện hàng xóm ồn ào hoặc nhà hay bừa bộn dù chăm dọn' : ''}; nhờ có <b>Hóa Khoa</b> tính toán kỹ và tiết chế khoản vay nên đòn bẩy ngân hàng mua nhà đất vẫn có lợi.</li>`
        : '') +
      (tichSanNote ? `<li>${tichSanNote}</li>` : '') +
      `<li>${keepVsLeakTxt}</li>` +
      (taiKhongNote ? `<li>${taiKhongNote}</li>` : '') +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(taiIdx, 'Tài Bạch')}</li><li>${phiSummaryLine(dienIdx, 'Điền Trạch')}</li><li>${phiSummaryLine(baoIdx, 'Huynh Đệ')}</li></ul>${techChainBox(tcFinXL, 'Xuyến liên Tài – Bào – Điền')}</div>`,
      `${starRef('Theo nguyên tắc <i>"Lộc nhập Ngã cát, Kỵ xung Ngã hung"</i>: ')}Hãy khóa chặt tiền dư về tài sản cố định hoặc quỹ dự phòng riêng${starRef(' (Điền Trạch/Huynh Đệ)')}, không hùn vốn cảm tính ở mảng ${INFO[cungOf(phi[taiIdx][3].to)][0]}${starRef(` (<b>${cungOf(phi[taiIdx][3].to)}</b>)`)} và luôn giữ quỹ tiền mặt dự phòng.`
    );

    // --- 3. CONG VIEC & SU NGHIEP (Quan - Tat [Dien cua Quan] - Phu - No) ---
    const cvXL = analyzeXuyenLien(['Quan Lộc', 'Tài Bạch', 'Huynh Đệ'], ['Mệnh', 'Phúc Đức', 'Thiên Di']);
    const quanLocTr = traceLocChuyenKy(quanIdx);
    const quanKyTr = traceKyChain(quanIdx, 3);
    const hvXL = analyzeXuyenLien(['Phụ Mẫu'], ['Mệnh', 'Phúc Đức', 'Thiên Di']);
    const tatLocTo = cungOf(phi[tatIdx][0].to);
    const tatKyTo = cungOf(phi[tatIdx][3].to);
    const quanQuyenTo = cungOf(phi[quanIdx][1].to);
    const quanKhoaTo = cungOf(phi[quanIdx][2].to);
    const quanLocTo = cungOf(phi[quanIdx][0].to);
    const congviec = lpCard(
      `Công Việc, Sự Nghiệp & Học Vị ${starRef('(Quan – Tật [Điền của Quan] – Phụ – Nô)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Ngoài <b>Quan Lộc</b> (vận hành công việc), Lương Phái lập cực lấy <b>Tật Ách làm Điền Trạch của Quan Lộc</b> (vị trí thứ 4 từ Quan: văn phòng, cơ sở công tác và sức bền nghề), <b>Phụ Mẫu</b> (bằng cấp, cấp trên, cơ quan chủ quản) và <b>Nô Bộc</b> (khách hàng, đồng nghiệp). Trục sự nghiệp hội <b>${cvXL.maxLoc} mạch Lộc</b> / <b>${cvXL.maxKy} mạch Kỵ</b>.`)}${plainOnly(`Sự nghiệp phát triển dựa trên 4 trụ: năng lực chuyên môn, môi trường và sức bền làm việc, bằng cấp/cấp trên, cùng mạng lưới khách hàng – đồng nghiệp.`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      (quanLocTr ? `<li>${quanLocTr.meaning}</li>` : '') +
      `<li><b>Thực quyền &amp; uy tín${starRef(' (Quan Quyền – Khoa)')}:</b> ${starRef(`Quan phi Quyền (${phi[quanIdx][1].star}) → <b>${quanQuyenTo}</b> (`)}${plainOnly(`Quyền điều hành và quyết tâm trong công việc thể hiện qua mảng ${INFO[quanQuyenTo][0]} (`)}${nga(phi[quanIdx][1].to) ? 'tự nắm quyền điều hành' : 'phối hợp nắm nhịp thị trường/đối tác'}); ${starRef(`phi Khoa (${phi[quanIdx][2].star}) → <b>${quanKhoaTo}</b> (`)}${plainOnly(`uy tín chuyên môn xây dựng bài bản qua mảng ${INFO[quanKhoaTo][0]} (`)}xây uy tín chuyên môn bài bản).</li>` +
      `<li><b>Môi trường &amp; cơ sở làm việc${starRef(' (Tật Ách = Điền của Quan)')}:</b> ${starRef(`Tật phi Lộc → <b>${tatLocTo}</b>, phi Kỵ → <b>${tatKyTo}</b> (`)}${plainOnly(`Nơi làm việc và sức bền nghề nghiệp gắn với mảng ${INFO[tatLocTo][0]}, còn điểm cần để ý khi vận hành là mảng ${INFO[tatKyTo][0]} (`)}${nga(phi[tatIdx][0].to) ? 'nơi làm việc tạo tích lũy ổn định cho bản thân' : 'môi trường làm việc năng động, tiếp xúc nhiều đối tác ngoài'}).</li>` +
      `<li><b>Thử thách công việc${starRef(' (Quan Kỵ)')}:</b> ${quanKyTr.plain}</li>` +
      `<li><b>Học vị &amp; Cộng sự:</b> ${hvXL.maxLoc >= 2 ? `${starRef('Phụ Mẫu hội Lộc tốt → ')}thuận thi cử, bằng cấp và dễ được cấp trên/trưởng bối nâng đỡ.` : 'Tiến thân vững nhờ thực lực tự học và kinh nghiệm thực chiến.'} ${explainLPArrow('Nô Bộc', 0, cungOf(phi[noIdx][0].to), phi[noIdx][0].star, nga(phi[noIdx][0].to), phi[noIdx][0].to === noIdx)}</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(quanIdx, 'Quan Lộc')}</li><li>${phiSummaryLine(phuIdx, 'Phụ Mẫu')}</li><li>${phiSummaryLine(noIdx, 'Nô Bộc')}</li></ul>${techChainBox(cvXL, 'Xuyến liên Sự nghiệp')}</div>`,
      `Lấy chuyên môn${starRef(' tại Quan Lộc')} cùng năng lực giải quyết vấn đề bài bản${starRef(` (${ctx.nien[2]} tại ${cungOf(nienCell[2])})`)} làm trụ cột uy tín, mở rộng hợp tác theo hướng ${INFO[quanLocTo][0]}${starRef(` (<b>${quanLocTo}</b>)`)} và giữ vững sức bền, cơ sở làm việc.`
    );

    // --- 4. TINH CAM (Menh - Phoi - Dien [1-6] - Phu - No) ---
    const hnXL = analyzeXuyenLien(['Phu Thê', 'Điền Trạch', 'Phụ Mẫu'], ['Mệnh', 'Phúc Đức', 'Thiên Di']);
    const ptLocTr = traceLocChuyenKy(ptIdx);
    const ptKyTr = traceKyChain(ptIdx, 3);
    const mToPt = phi[mIdx].filter(p => p.to === ptIdx).map(p => `${TYPES[p.k]} (${p.star})`);
    const ptToM = phi[ptIdx].filter(p => p.to === mIdx || p.to === tatIdx || p.to === dienIdx).map(p => `${TYPES[p.k]} về ${cungOf(p.to)}`);
    const tinhcam = lpCard(
      `Tình Cảm & Gia Đạo ${starRef('(Phu Thê – Điền [1–6 Cộng Tông] – Phụ – Nô)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Theo quy luật <b>1–6 Cộng Tông</b>, đếm thuận 6 cung từ <b>Phu Thê</b> ra <b>Điền Trạch</b> → hôn nhân gắn chặt với mái ấm chung và nếp nhà; cộng thêm <b>Phụ Mẫu</b> (gia đình hai bên, hôn thú) và <b>Nô Bộc</b> (duyên tiền hôn nhân). Trục này hội <b>${hnXL.maxLoc} Lộc</b> / <b>${hnXL.maxKy} Kỵ</b> (${hnXL.kyTier})${hnXL.luongDauCount ? ` và có <b>${hnXL.luongDauCount} trục Lưỡng đầu kiến Kỵ</b> (hai đầu trục cùng chịu Kỵ nên dễ giằng co)` : ''}.`)}${plainOnly(`Hôn nhân và tình cảm gắn chặt với việc xây dựng mái ấm chung, sự hòa hợp với gia đình hai bên và cách ứng xử trước khi kết hôn.${hnXL.luongDauCount ? ' Đời sống tình cảm có vài điểm giằng co hai chiều cần kiên nhẫn lắng nghe.' : ''}`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      (ptLocTr ? `<li>${ptLocTr.meaning}</li>` : '') +
      `<li><b>Áp lực &amp; trách nhiệm${starRef(' (Phu Thê Kỵ)')}:</b> ${ptKyTr.plain}</li>` +
      `<li><b>Tương tác hai chiều giữa bạn và người thương:</b> ${mToPt.length ? `${starRef(`Mệnh đưa <b>${mToPt.join(', ')}</b> vào Phu Thê → `)}bạn rất để tâm, chủ động vun đắp cho người thương.` : `${starRef('Mệnh không dồn trực tiếp 4 Hóa vào Phối nên ')}bạn giữ được khoảng thở riêng nhẹ nhàng trong tình cảm.`} ${ptToM.length ? `Ngược lại, ${starRef(`Phu Thê đưa <b>${ptToM.join(', ')}</b> (về Ngã cung) → `)}bạn đời gắn bó sát đời sống thực tế hằng ngày với bạn.` : ''}</li>` +
      `<li><b>Duyên trước cưới &amp; giao tế${starRef(' (Nô Bộc)')}:</b> ${explainLPArrow('Nô Bộc', 2, cungOf(phi[noIdx][2].to), phi[noIdx][2].star, nga(phi[noIdx][2].to), phi[noIdx][2].to === noIdx)}</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(ptIdx, 'Phu Thê')}</li><li>${phiSummaryLine(noIdx, 'Nô Bộc')}</li></ul>${techChainBox(hnXL, 'Xuyến liên Hôn nhân')}</div>`,
      `${hnXL.maxKy >= 3 ? `${starRef('Mạch Kỵ hôn nhân ở mức cao (Phá/Bại) nên ')}Áp lực tình cảm cần được giải tỏa sớm: hãy giữ bình tĩnh, tôn trọng gia đình hai bên và đối thoại thẳng thắn trước khi hiểu lầm tích tụ.` : 'Nền tảng tình cảm rõ trách nhiệm; giữ ấm mái nhà và chia sẻ chân thành giúp gia đạo bền lâu.'}`
    );

    // --- 5. BENH TAT (The = Tat Ach | Dung = Menh - Phuc - Di - Bao - Tu) ---
    const skXL = analyzeXuyenLien(['Tật Ách'], ['Mệnh', 'Phúc Đức', 'Thiên Di', 'Huynh Đệ', 'Tử Tức']);
    const starDirSrc = {};
    [tatIdx, mIdx, phucIdx, baoIdx].forEach(cIdx => {
      const st = phi[cIdx][3].star;
      starDirSrc[st] = (starDirSrc[st] || 0) + 1;
    });
    starDirSrc[ctx.nien[3]] = (starDirSrc[ctx.nien[3]] || 0) + 1;
    const starMaxAxKy = {};
    skXL.axisDetails.forEach(ax => {
      ax.kyStars.forEach(st => {
        if (!starMaxAxKy[st] || ax.kyCount > starMaxAxKy[st]) starMaxAxKy[st] = ax.kyCount;
      });
    });
    const highRisk = [];
    Object.keys(BENH_LY_SAO_LP).forEach(st => {
      const axKy = starMaxAxKy[st] || 0;
      const dirCnt = starDirSrc[st] || 0;
      if (axKy === 0 && dirCnt === 0) return;
      let prob = 35 + axKy * 12 + dirCnt * 10;
      if (st === phi[tatIdx][3].star) prob += 12;
      if (st === ctx.nien[3]) prob += 10;
      if (S.W[st] === tatIdx || S.W[st] === opp(tatIdx)) prob += 10;
      prob = Math.min(95, prob);
      if (prob > 60) highRisk.push({ star: st, prob, info: BENH_LY_SAO_LP[st] });
    });
    highRisk.sort((a, b) => b.prob - a.prob);

    const hasRescue = ['Thiên Lương', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Thiên Giải', 'Địa Giải'].filter(st => {
      const w = S.W[st];
      return w != null && [tatIdx, opp(tatIdx), mod12(tatIdx + 4), mod12(tatIdx + 8)].indexOf(w) >= 0 && !S.cells[w].triet;
    });
    const tatKyTr = traceKyChain(tatIdx, 3);
    const tatLocTr = traceLocChuyenKy(tatIdx);
    const nienKyInfo = BENH_LY_SAO_LP[ctx.nien[3]];
    const benhtat = lpCard(
      `Sức Khỏe & Cơ Địa ${starRef('Ngũ Hành (Thể = Tật Ách | Dụng = Mệnh – Phúc – Di – Bào – Tử)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Vì <b>Phúc–Tật</b> và <b>Mệnh–Tật</b> đều theo trục <b>1–6 Cộng Tông</b>, `)}Áp lực tinh thần và lối sống hằng ngày chuyển hóa trực tiếp thành phản ứng cơ thể.${starRef(` Trục Tật Ách hiện hội tối đa <b>${skXL.maxKy} mạch Kỵ</b> (${skXL.kyTier}).`)}</p>` +
      `<div class="lp-essay-box" style="margin:4px 0 8px"><div class="lp-essay-title">🩺 Trọng Điểm Cơ Địa${starRef(' (&gt;60% theo Ngũ Hành sao Kỵ)')}</div>` +
      (highRisk.length
        ? highRisk.map((it, i) => `<div class="lp-benh-item">${i + 1}. ${starRef(`<b>${it.info.name}</b> (${it.prob}%): do Kỵ dồn qua sao này nên `)}${plainOnly(`<b>Nhóm nhạy cảm (${it.prob}%):</b> `)}dễ quá tải ở <b>${it.info.desc}</b> khi thiếu ngủ hoặc căng thẳng.</div>`).join('')
        : `<p style="margin:4px 0">Không có điểm dồn áp lực vượt ngưỡng cao; chỉ cần giữ nhịp sinh hoạt đều${starRef(` và theo dõi tín hiệu sao <b>${phi[tatIdx][3].star}</b>`)}.</p>`) +
      `</div>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      `<li><b>Mạch áp lực sức khỏe${starRef(' (Tật Ách Kỵ)')}:</b> ${tatKyTr.plain}</li>` +
      `<li><b>Điểm tiêu hao khí lực bẩm sinh${starRef(` (Niên Kỵ ${ctx.nien[3]} tại ${cungOf(nienCell[3])})`)}:</b> dễ hao sức khi làm việc quá độ${nienKyInfo ? ` (nhạy cảm nhất ở vùng <b>${nienKyInfo.desc}</b>)` : ''}, cần điều độ ăn ngủ.</li>` +
      (tatLocTr ? `<li><b>Hướng thư giãn phục hồi${starRef(' (Tật Lộc)')}:</b> ${tatLocTr.meaning}</li>` : '') +
      `<li><b>Khả năng tự phục hồi &amp; gặp thầy hợp thuốc${starRef(' (Tuyến cứu giải)')}:</b> ${hasRescue.length ? `${starRef(`Có <b>${hasRescue.join(', ')}</b> chiếu Tam Phương Tật Ách (không bị Triệt chặn) → `)}cơ chế tự phục hồi tốt, dễ gặp đúng thầy hợp thuốc khi cần.` : `${starRef('Ít sao giải trực tiếp trên Tam Phương Tật Ách nên ')}cần chủ động tầm soát định kỳ, không đợi có triệu chứng mới khám.`}</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(tatIdx, 'Tật Ách')}</li></ul>${techChainBox(skXL, 'Đường đi Kỵ Tật Ách')}</div>`,
      `Thông tin tham khảo dưỡng sinh${starRef(' theo Phi Tinh Lương Phái')}, không thay thế chẩn đoán y khoa.`,
      'ky-card'
    );

    // --- 6. CAC VAN DE KHAC (Nien Hoa, Hinh Dang Tat-Bao, Phong Thuy Duong Trach) ---
    const hdXL = analyzeXuyenLien(['Tật Ách'], ['Mệnh', 'Thiên Di', 'Phụ Mẫu', 'Phúc Đức']);
    const catHuong = [];
    const hungHuong = [];
    S.cells.forEach((c, i) => {
      const hName = `${HUONG_CHI_LP[CHI[i]]}${starRef(` (${CHI[i]} · ${cungOf(i)})`)}`;
      const isKy = i === nienCell[3] || i === phi[mIdx][3].to || tu[i].indexOf(3) >= 0;
      const isLoc = i === nienCell[0] || i === phi[mIdx][0].to;
      if (isKy) {
        hungHuong.push(`<li><b>Hướng ${hName}:</b> ${starRef('Tụ Kỵ/Tự Kỵ → ')}phương <b>Tọa Âm</b> (khí tĩnh thu liễm: hợp phòng ngủ yên tĩnh, kho, thờ tự; tránh mở cửa chính ồn ào).</li>`);
      } else if (isLoc) {
        catHuong.push(`<li><b>Hướng ${hName}:</b> ${starRef('Đón Niên/Mệnh Lộc → ')}<b>Cát phương Hướng Dương</b> (khí động sinh tài: hợp cửa chính, phòng khách, bàn làm việc sáng thoáng).</li>`);
      } else {
        const lTo = cungOf(phi[i][0].to);
        const qTo = cungOf(phi[i][1].to);
        const kOpp = cungOf(opp(phi[i][3].to));
        if ((NGA.indexOf(lTo) >= 0 || NGA.indexOf(qTo) >= 0) && NGA.indexOf(kOpp) < 0) {
          catHuong.push(`<li><b>Hướng ${hName}:</b> ${starRef('Phi Lộc/Quyền về Ngã cung → ')}hợp góc sinh hoạt chung, học tập và tiếp khách.</li>`);
        }
      }
    });
    const khac = lpCard(
      `Nền Tảng Bẩm Sinh, Thần Thái & Phong Thủy Nhà Ở ${starRef('(Tứ Hóa Năm Sinh · Tật–Bào · Dương Trạch)')}`,
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      `<li><b>4 trụ năng lượng bẩm sinh${starRef(` (Tứ Hóa năm ${CAN[S.yc]})`)}:</b> Điểm mở duyên tự nhiên gắn với mảng ${INFO[cungOf(nienCell[0])][0]}${starRef(` (Lộc ${ctx.nien[0]} tại <b>${cungOf(nienCell[0])}</b>)`)} (${nga(nienCell[0]) ? 'tự chủ tạo thành quả' : 'thuận qua giao tế'}); ý chí bộc lộ qua mảng ${INFO[cungOf(nienCell[1])][0]}${starRef(` (Quyền ${ctx.nien[1]} tại <b>${cungOf(nienCell[1])}</b>)`)}; điểm quý nhân hóa giải ở mảng ${INFO[cungOf(nienCell[2])][0]}${starRef(` (Khoa ${ctx.nien[2]} tại <b>${cungOf(nienCell[2])}</b>)`)}; nơi cần dồn tâm sức rèn giũa là mảng ${INFO[cungOf(nienCell[3])][0]}${starRef(` (Kỵ ${ctx.nien[3]} tại <b>${cungOf(nienCell[3])}</b>)`)}.</li>` +
      `<li><b>Hình dáng &amp; thần thái${starRef(' (Tật–Bào)')}:</b> ${starRef(`Lộc đại diện cho sự nở nang, thoáng đạt; Kỵ đại diện cho sự thu gọn, gân sắc. Mạch Lộc (<b>${hdXL.maxLoc}</b>) vs Mạch Kỵ (<b>${hdXL.maxKy}</b>) cho thấy `)}${hdXL.maxLoc >= hdXL.maxKy ? 'Vóc dáng cân đối, dễ có da có thịt, phong thái khoáng đạt' : 'Vóc người gọn gàng, nhanh nhẹn, ánh nhìn tinh anh'}; nét thanh nhã thể hiện rõ qua cách giữ gìn hình ảnh${starRef(` (Tật Khoa tại <b>${cungOf(phi[tatIdx][2].to)}</b>)`)}.</li>` +
      `<li><b>Phong thủy dương trạch${starRef(' ("Tọa Âm Khoa–Kỵ · Hướng Dương Lộc–Quyền")')}:</b> Phương cát vượng hợp mở cửa chính, bàn làm việc đón sinh khí; phương tĩnh hợp phòng ngủ để an thần dưỡng sức.<ul>${catHuong.slice(0, 3).join('')}${hungHuong.slice(0, 3).join('')}</ul></li>` +
      `</ul>`,
      `Đặt cửa chính và bàn làm việc hướng về phương thoáng sáng${starRef(catHuong.length ? ` (${CHI[nienCell[0]]})` : '')} (${HUONG_CHI_LP[CHI[nienCell[0]]] || 'thoáng sáng'}), giữ phòng ngủ ở góc yên tĩnh giúp an tâm dưỡng sức.`,
      'khoa-card'
    );

    // --- 7. 2. GIA DAO HUNG SUY ---
    const gdXL = analyzeXuyenLien(['Điền Trạch'], ['Mệnh', 'Phúc Đức', 'Thiên Di']);
    const dienKyTr = traceKyChain(dienIdx, 3);
    const phucLocTr = traceLocChuyenKy(phucIdx);
    const giadao = lpCard(
      `2. Gia Đạo Hưng Suy ${starRef('(Đinh & Tài: Điền Trạch ↔ Mệnh – Phúc Đức – Thiên Di)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Lương Phái luận gia đạo qua <b>Đinh</b> (hòa khí nhân khẩu) và <b>Tài</b> (điền sản); mạch nối Điền Trạch với Mệnh–Phúc–Di hội <b>${gdXL.maxLoc} Lộc</b> và <b>${gdXL.maxKy} Kỵ</b> — xếp mức <b>${gdXL.kyTier}</b>${gdXL.luongDauCount ? ` (có <b>${gdXL.luongDauCount} trục Lưỡng đầu kiến Kỵ</b>: hai đầu bị Kỵ kẹp nên dễ giằng co)` : ''}.`)}${plainOnly(`Gia đạo được đánh giá qua 2 yếu tố: <b>hòa khí người trong nhà</b> và <b>độ vững của tài sản chung</b>.${gdXL.luongDauCount ? ' Đôi lúc có áp lực giằng co giữa chuyện nhà và áp lực cá nhân, cần phân định rành mạch.' : ''}`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      (dienLocTr ? `<li>${dienLocTr.meaning}</li>` : '') +
      `<li><b>Áp lực gia đạo${starRef(' (Điền Kỵ)')}:</b> ${dienKyTr.plain}</li>` +
      (phucLocTr ? `<li><b>Phúc ấm nâng đỡ${starRef(' (Phúc Đức)')}:</b> ${phucLocTr.meaning}</li>` : '') +
      `<li><b>Độ ổn định nội bộ${starRef(' (Tự Hóa tại Điền)')}:</b> ${tu[dienIdx].indexOf(3) >= 0 ? `${starRef('Điền Trạch có Tự Hóa Kỵ xuất → ')}nếp nhà hay có biến động sửa sang hoặc phát sinh chi phí nội bộ, nên phân công việc nhà và tài chính rành mạch.` : (ht[dienIdx].indexOf(3) >= 0 ? `${starRef('Điền Trạch nhận Hướng Tâm Kỵ từ Tử Tức → ')}bạn hay lo lắng nhiều cho con cái/hậu bối nhưng vẫn giữ chặt mái ấm.` : `${starRef('Điền Trạch không Tự Hóa Kỵ xuất nên ')}nếp nhà giữ được tính ổn định dài lâu.`)}</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(dienIdx, 'Điền Trạch')}</li><li>${phiSummaryLine(phucIdx, 'Phúc Đức')}</li></ul>${techChainBox(gdXL, 'Xuyến liên Gia đạo')}</div>`,
      `${gdXL.maxLoc >= 2 && gdXL.maxKy <= 2 ? 'Gia đạo có nền tảng tích lũy tốt, kinh tế gia đình vững theo năm tháng.' : 'Giữ hòa khí trong nhà, tránh bảo lãnh tài chính và tách bạch chuyện gia đình với áp lực bên ngoài.'}`
    );

    // --- 8. 3. CAN KHI & THO NGUYEN ---
    const ckXL = analyzeXuyenLien(['Phúc Đức', 'Thiên Di', 'Tử Tức'], ['Mệnh', 'Tật Ách']);
    const selfLocCount = [mIdx, tatIdx, phucIdx].filter(i => nga(phi[i][0].to)).length;
    const htGood = ht[mIdx].concat(ht[phucIdx]).filter(k => k !== 3);
    const ckThoStars = Array.from(new Set([].concat(
      phi[phucIdx].map(p => p.star),
      phi[diIdx].map(p => p.star),
      phi[tuIdx].map(p => p.star)
    ))).filter(s => THO_TINH_SAO.indexOf(s) >= 0);
    const cankhi = lpCard(
      `3. Căn Khí & Thọ Nguyên ${starRef('(Mệnh – Tật – Phúc & Phúc – Di – Tử)')}`,
      `<p style="margin:4px 0 6px">${starRef(`<b>Mệnh – Tật – Phúc</b> (1–6 Cộng Tông) đo sức bền nội lực; <b>Phúc – Di – Tử</b> đo phúc ấm, độ khoáng đạt và Thọ Nguyên hậu vận. Mạch này hội <b>${ckXL.maxLoc} Lộc</b> / <b>${ckXL.maxKy} Kỵ</b> (${ckXL.kyTier}).`)}${plainOnly(`Căn khí đo sức bền nội lực, độ khoáng đạt tinh thần và nền tảng sức khỏe hậu vận của bạn.`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      `<li><b>Độ tự chủ nội lực${starRef(` (${selfLocCount}/3 cung đưa Lộc về Ngã cung)`)}:</b> ${selfLocCount >= 2 ? `${starRef('Lộc từ Mệnh/Tật/Phúc quay về phần tự chủ rất rõ → ')}căn khí vững vàng, tự tạo động lực sống và phục hồi nhanh sau biến cố.` : `${starRef('Lộc mở ra môi trường ngoài (Tha cung) → ')}bạn trưởng thành mạnh qua trải nghiệm thực tế và giao lưu xã hội, cần biết giữ sức cho riêng mình.`}</li>` +
      `<li><b>Trợ lực từ hoàn cảnh bên ngoài${starRef(' (Hướng Tâm)')}:</b> ${htGood.length ? `${starRef(`Có dòng <b>${htGood.map(k => TYPES[k]).join(', ')}</b> từ đối cung hướng tâm nhập thẳng về Mệnh/Phúc → `)}nội lực được ngoại cảnh tiếp sức tự nhiên khi bước ra đời.` : `${starRef('Không có Hướng tâm cát trực tiếp → ')}căn khí bồi đắp bền bỉ qua thói quen sống điều độ hằng ngày.`}</li>` +
      `<li><b>Độ dẻo dai &amp; khả năng hóa giải${starRef(' (Thọ tinh &amp; Tuyến Phúc – Di – Tử)')}:</b> ${ckThoStars.length ? `${starRef(`Xuất hiện sao thọ tinh <b>${ckThoStars.join(', ')}</b> trên mạch hóa → `)}nền tảng dẻo dai, tinh thần biết điều tiết nên dễ hóa giải trắc trở.` : `${starRef(`Phúc Khoa về <b>${cungOf(phi[phucIdx][2].to)}</b>, Di Khoa về <b>${cungOf(phi[diIdx][2].to)}</b> `)}${plainOnly('Tâm thế biết giữ bình tĩnh và sự điềm đạm khi đi xa ')}giúp giữ tâm an và tránh tai ương.`}</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row">${techChainBox(ckXL, 'Xuyến liên Căn khí – Thọ nguyên')}</div>`,
      `Căn khí bền vững nhờ giữ tâm thái lạc quan, ăn ngủ điều độ và nuôi dưỡng lòng thiện.`,
      'quyen-card'
    );

    // --- 9. 5. HON NHAN & DAO HOA ---
    const dhStarsHit = [];
    [ptIdx, mIdx, phucIdx, noIdx, quanIdx, tuIdx].forEach(cIdx => {
      [0, 3].forEach(k => {
        const st = phi[cIdx][k] && phi[cIdx][k].star;
        if (DAO_HOA_SAO.indexOf(st) >= 0) {
          dhStarsHit.push(`${cungOf(cIdx)} ${TYPES[k]} (${st}) → ${cungOf(phi[cIdx][k].to)}`);
        }
      });
    });
    const ptLocInNga = phi[ptIdx][0].to === mIdx || phi[ptIdx][0].to === tatIdx || phi[ptIdx][0].to === dienIdx || nga(phi[ptIdx][0].to);
    const diPhuKy = [diIdx, phuIdx].filter(i => phi[i][3].to === mIdx || phi[i][3].to === phucIdx || tu[i].indexOf(3) >= 0);
    const ptTuNote = explainTuHoaLP(ptIdx, 'Phu Thê');
    const ptLocToKey = cungOf(phi[ptIdx][0].to);
    const quanLocToKey = cungOf(phi[quanIdx][0].to);
    const tuLocToKey = cungOf(phi[tuIdx][0].to);
    const honnhan_daohoa = lpCard(
      `5. Hôn Nhân & Đào Hoa ${starRef('(Phối – Nô – Điền – Phụ – Quan – Tử)')}`,
      `<p style="margin:4px 0 6px">${starRef(`Lương Phái luận trọn duyên qua <b>Nô Bộc</b> (duyên tiền hôn nhân), <b>Phu Thê – Điền (1–6) – Phụ</b> (hôn nhân chính thức và gia đình hai bên) và <b>Quan – Tử</b> (xã giao ngoài và hậu hôn nhân) cùng 4 sao Đào Hoa <b>Liêm Trinh, Tham Lang, Thái Âm, Cự Môn</b>.`)}${plainOnly(`Đời sống tình cảm được nhìn qua cả duyên trước hôn nhân, sự gắn bó với mái ấm chung, thái độ giao tiếp xã hội và ranh giới giữa công việc với gia đình.`)}</p>` +
      `<ul style="margin:4px 0 6px;padding-left:18px">` +
      `<li><b>Độ gắn bó nhân duyên:</b> ${starRef(`Phu Thê phi Lộc (${phi[ptIdx][0].star}) → <b>${ptLocToKey}</b> (`)}${plainOnly(`Duyên lành của bạn đời gắn với mảng ${INFO[ptLocToKey][0]} (`)}${ptLocInNga ? `${starRef('nhập Ngã cung → ')}bạn đời mang lại niềm vui, trợ lực thiết thực cho bản thân và mái ấm` : `${starRef('ra Tha cung → ')}bạn đời cởi mở quảng giao, nhân duyên gắn với môi trường công việc/xã hội`}).</li>` +
      (ptTuNote ? `<li>${ptTuNote}</li>` : '') +
      `<li><b>Sức hút tình cảm &amp; giao duyên${starRef(' (4 sao Đào Hoa)')}:</b> ${dhStarsHit.length ? `${starRef(`Mạch hóa chạm đào hoa tại <b>${dhStarsHit.slice(0, 3).join('; ')}</b> → `)}Bạn có sức hút cảm xúc tự nhiên, dễ được người khác phái chú ý (cần giữ ranh giới khi đã lập gia đình).` : `${starRef('Ít kích hoạt trực tiếp 4 sao đào hoa trên mạch Lộc–Kỵ nên ')}Tình cảm thiên về thủy chung, kín đáo và ít bị nhiễu bên ngoài.`}</li>` +
      `<li><b>Thái độ giao tiếp xã hội${starRef(' (Trục Di – Phụ)')}:</b> ${diPhuKy.length ? `${starRef(`Kỵ từ ${diPhuKy.map(cungOf).join(' / ')} hướng về Mệnh/Phúc hoặc Tự Kỵ → `)}Giao tiếp với người ngoài thẳng thắn, không khéo nịnh nhưng chân thành với người thân.` : `${starRef('Thiên Di và Phụ Mẫu hài hòa, ')}Bạn tạo thiện cảm lịch sự và chừng mực trong giao tiếp.`}</li>` +
      `<li><b>Ranh giới công tư:</b> ${starRef(`Quan Lộc phi Lộc → <b>${quanLocToKey}</b>; Tử Tức phi Lộc → <b>${tuLocToKey}</b> — `)}${plainOnly(`Công việc hướng sự quan tâm sang mảng ${INFO[quanLocToKey][0]}, còn đời sống hậu hôn nhân gắn với mảng ${INFO[tuLocToKey][0]} — `)}giữ ranh giới công tư rành mạch giúp hôn nhân bền chặt.</li>` +
      `</ul>` +
      `<div class="lp-tech vqv-star-row"><ul><li>${phiSummaryLine(ptIdx, 'Phu Thê')}</li><li>${phiSummaryLine(noIdx, 'Nô Bộc')}</li><li>${phiSummaryLine(tuIdx, 'Tử Tức')}</li></ul></div>`,
      `Luận hôn nhân trọn vẹn cần đối chiếu thêm lá số của bạn đời; giữ sự chân thành và ranh giới rõ ràng với xã giao là chìa khóa hạnh phúc.`
    );

    const hanvan = buildLuongPhaiHanHtml(R, xnhLpOv);

    return {
      title: 'Phi Tinh Lương Phái (Thể Dụng · Xuyến Liên · 9. Tính Hạn)',
      subtitle: `Can năm: ${CAN[S.yc]} · Mệnh ${CHI[mIdx]} · Năm xem: ${S.nx}`,
      tabs: [
        ['tinhcach', '🧠 Tính cách'],
        ['taichinh', '💰 Tài chính'],
        ['congviec', '💼 Công việc sự nghiệp'],
        ['tinhcam', '💞 Tình cảm'],
        ['benhtat', '🩺 Bệnh tật'],
        ['khac', '🧩 Các vấn đề khác'],
        ['giadao', '🏡 2. Gia đạo hưng suy'],
        ['cankhi', '🌿 3. Căn khí'],
        ['honnhan_daohoa', '💞 5. Hôn nhân và đào hoa'],
        ['hanvan', '⏳ 9. Tính hạn: ĐV – LN – LNguyệt']
      ],
      modules: { tinhcach, taichinh, congviec, tinhcam, benhtat, khac, giadao, cankhi, honnhan_daohoa, hanvan }
    };
  }

  // Tao cac module chuan 3 Phai cho Kham Thien Tu Hoa (6 muc cot loi + 3 muc dac trung)
  function buildKhamThienModules(inputR) {
    const resolved = resolveChartContext(inputR);
    if (!resolved) return null;
    const { R, S, ctx } = resolved;
    const { canOf, cungOf, nga, nienCell, phi, tu, ht, nienAt } = ctx;
    const idxOf = makeIdxLookup(S, cungOf);

    const mIdx = S.menhIdx;
    const taiIdx = idxOf('Tài Bạch');
    const quanIdx = idxOf('Quan Lộc');
    const ptIdx = idxOf('Phu Thê');
    const tatIdx = idxOf('Tật Ách');
    const dienIdx = idxOf('Điền Trạch');
    const phucIdx = idxOf('Phúc Đức');
    const phuIdx = idxOf('Phụ Mẫu');
    const baoIdx = idxOf('Huynh Đệ');
    const noIdx = idxOf('Nô Bộc');
    const diIdx = idxOf('Thiên Di');
    const tuIdx = idxOf('Tử Tức');
    const laiIdx = findLaiNhanIdx(S, canOf);
    const nhLaiIdx = nhiHop(laiIdx);

    const B = k => `<span class="kt-b kt-b-${CODES[k]}">Hóa ${TYPES[k]}</span>`;
    const cardKT = (t, bodyHtml, kl, cls) =>
      `<div class="kt-card ${cls || ''}"><div class="kt-ct">${t}</div>${bodyHtml}${kl ? `<div class="kt-kl">👉 <b>Giải nghĩa:</b> ${kl}</div>` : ''}</div>`;

    const starPolarity = st => {
      const p = KHAM_THIEN_POLARITY[st];
      if (!p) return '';
      if (p === 'Âm–Dương') return ctx.nien[3] === st ? 'Âm' : 'Dương';
      return p;
    };

    // Giai nghia Nam tinh / Nu tinh & Thuan/Nghich Am Duong theo gioi tinh tai cung bat ky
    const explainPolarityCardLine = (idx, roleMode) => {
      const cungName = cungOf(idx);
      const sts = (S.cells[idx] && S.cells[idx].stars) || [];
      const polStars = sts.map(s => ({ star: s, pol: starPolarity(s) })).filter(x => x.pol);
      if (!polStars.length) {
        return `${starRef(`<b>Phân cực sao tại ${cungName} (${CAN[canOf(idx)]} ${CHI[idx]}):</b> Không có sao định cực Âm/Dương trực tiếp trong 18 sao → `)}${plainOnly(`<b>Tính linh hoạt về ${INFO[cungName][0]}:</b> mảng này `)}đóng vai trò tiếp nhận linh hoạt theo môi trường và hoàn cảnh từng giai đoạn.`;
      }
      const listTxt = polStars.map(x => `<b>${x.star}</b> (${x.pol === 'Dương' ? 'Nam tinh – Dương' : 'Nữ tinh – Âm'})`).join(', ');
      const duongCnt = polStars.filter(x => x.pol === 'Dương').length;
      const amCnt = polStars.filter(x => x.pol === 'Âm').length;
      const isMale = S.gender === 1;

      if (roleMode === 'phuthe') {
        const wantPol = isMale ? 'Âm' : 'Dương';
        const matchCnt = polStars.filter(x => x.pol === wantPol).length;
        const mismatchCnt = polStars.length - matchCnt;
        let detail = '';
        if (matchCnt > 0 && mismatchCnt === 0) {
          detail = `${starRef('<b>hợp cực giới tính</b> → ')}bạn đời thể hiện đúng vai trò bổ trợ tự nhiên (${isMale ? 'vợ đảm đang, tinh tế, biết thu vén' : 'chồng bản lĩnh, vững chãi, chủ động che chở'}), gia đạo dễ phân vai hài hòa.`;
        } else if (mismatchCnt > 0 && matchCnt === 0) {
          detail = `${starRef(`<b>nghịch cực giới tính</b> (${isMale ? 'nam gặp Nam tinh' : 'nữ gặp Nữ tinh'}) → `)}dễ có xu hướng đổi vai và bạn đời mang cá tính khác khuôn mẫu (${isMale ? 'vợ độc lập, quyết đoán, gánh vác ngang ngửa chồng' : 'chồng tinh tế, nhạy cảm, còn bạn chủ động gánh nhiều việc chung hơn'}), cần tôn trọng sự khác biệt.`;
        } else {
          detail = `${starRef('hội cả Nam tinh lẫn Nữ tinh → ')}đời sống vợ chồng đa sắc thái, vừa nương tựa vừa có nét cạnh tranh cá tính, cần phân vai rõ ràng.`;
        }
        return `${starRef(`<b>Nam/Nữ tinh tại Phu Thê (${CAN[canOf(idx)]} ${CHI[idx]}):</b> Có ${listTxt} → `)}${plainOnly(`<b>Vai trò bổ trợ của bạn đời:</b> `)}${detail}`;
      }

      let polExplain = '';
      if (isMale) {
        if (duongCnt > 0 && amCnt === 0) {
          polExplain = `${starRef('Thuần Dương hợp cực với nam giới → ')}thẳng thắn, chủ động, dứt khoát và gánh vác tự nhiên.`;
        } else if (amCnt > 0 && duongCnt === 0) {
          polExplain = `${starRef('Nghịch cực (nam mang Nữ tinh thuộc Âm) → ')}bề ngoài không thô cứng mà sâu sắc, tinh tế, giỏi cảm nhận, thuyết phục khéo léo bằng ngôn từ và chú trọng chi tiết.`;
        } else {
          polExplain = `${starRef('Hội cả Nam tinh và Nữ tinh → ')}vừa quyết đoán chủ động vừa mềm dẻo khéo léo, dễ thích nghi đa vai trò.`;
        }
      } else {
        if (amCnt > 0 && duongCnt === 0) {
          polExplain = `${starRef('Thuần Âm hợp cực với nữ giới → ')}nữ tính, nhạy bén, uyển chuyển và thu xếp chu đáo.`;
        } else if (duongCnt > 0 && amCnt === 0) {
          polExplain = `${starRef('Nghịch cực (nữ mang Nam tinh thuộc Dương) → ')}cá tính độc lập, bản lĩnh mạnh mẽ, dám quyết và tự gánh vác việc lớn như trụ cột.`;
        } else {
          polExplain = `${starRef('Hội cả Nữ tinh và Nam tinh → ')}ngoài mềm dẻo linh hoạt nhưng bên trong nguyên tắc rất vững.`;
        }
      }
      return `${starRef(`<b>Phân cực Âm/Dương tại ${cungName} (${CAN[canOf(idx)]} ${CHI[idx]}):</b> Có ${listTxt}. `)}${plainOnly(`<b>Khí chất nổi bật về ${INFO[cungName][0]}:</b> `)}${polExplain}`;
    };

    // Giai nghia Tu Hoa Ly Tam (Xuat), Huong Tam (Nhap) & Dao Chieu Tien-Hau Thien tai 1 cung
    const explainTuHoaAt = idx => {
      const cName = cungOf(idx);
      const oppName = cungOf(opp(idx));
      const lyList = tu[idx] || [];
      const htList = ht[idx] || [];
      const parts = [];
      if (lyList.length) {
        const lyMean = lyList.map(k => {
          if (k === 0) return `${starRef(`${B(0)} Ly tâm (`)}hào phóng, chi tiêu thoáng hoặc dễ đẩy tài sản thành tiền mặt, tiêu hao nhanh nếu thiếu điểm giữ${starRef(')')}`;
          if (k === 1) return `${starRef(`${B(1)} Ly tâm (`)}chủ động tự quyết cao nhưng dễ nóng nảy hoặc đẩy đối phương ra${starRef(')')}`;
          if (k === 2) return `${starRef(`${B(2)} Ly tâm (`)}tự điều chỉnh nhã nhặn, giữ thể diện mềm dẻo${starRef(')')}`;
          return `${starRef(`${B(3)} Ly tâm (`)}tự bứt rứt, tự phá thế ổn định hoặc chủ động cắt bỏ khi thấy vướng${starRef(')')}`;
        }).join('; ');
        parts.push(`${starRef(`<b>Tự hóa Ly tâm xuất tại ${cName}:</b> `)}${plainOnly(`<b>Xu hướng tự bộc lộ ở ${INFO[cName][0]}:</b> `)}${lyMean}.`);
      }
      if (htList.length) {
        const htMean = htList.map(k => {
          if (k === 0) return `${starRef(`${B(0)} Hướng tâm (`)}hút cơ hội, khách hàng, tài lộc từ ${starRef(`đối cung ${oppName}`) + plainOnly('bên ngoài')} thu về mình${starRef(')')}`;
          if (k === 1) return `${starRef(`${B(1)} Hướng tâm (`)}gom nghị lực và quyền điều phối từ ${starRef(oppName) + plainOnly('bên ngoài')} về cho mình${starRef(` tại ${cName})`)}`;
          if (k === 2) return `${starRef(`${B(2)} Hướng tâm (`)}được trí tuệ, uy tín từ ${starRef(oppName) + plainOnly('bên ngoài')} nâng đỡ giữ ổn định${starRef(')')}`;
          return `${starRef(`${B(3)} Hướng tâm (`)}áp lực từ ${starRef(oppName) + plainOnly('bên ngoài')} dồn về nên có tâm lý giữ chặt không buông${starRef(')')}`;
        }).join('; ');
        parts.push(`${starRef(`<b>Tự hóa Hướng tâm nhập vào ${cName}:</b> `)}${plainOnly(`<b>Lực hút từ hoàn cảnh vào ${INFO[cName][0]}:</b> `)}${htMean}.`);
      }
      const reverseHits = htList.filter(k => (nienAt[idx] || []).indexOf(k) >= 0 || lyList.indexOf(k) >= 0);
      if (reverseHits.length) {
        parts.push(`${starRef(`<b>Đảo chiều Tiên–Hậu Thiên (${reverseHits.map(k => TYPES[k]).join(', ')}):</b> `)}${plainOnly(`<b>Trạng thái dễ đổi chiều theo thời vận:</b> `)}vừa có xu hướng đẩy ra lại gặp lực kéo ngược vào, khiến tâm lý và sự việc hay chuyển chiều theo giai đoạn (từ chán/thoáng chuyển sang gắn bó/giữ chặt, hoặc ngược lại).`);
      }
      if (!parts.length) {
        parts.push(`${starRef(`<b>Tự hóa tại ${cName}:</b> Không có Tự hóa Ly tâm lẫn Hướng tâm → `)}${plainOnly(`<b>Độ ổn định ở ${INFO[cName][0]}:</b> `)}nền khí ổn định, giữ đúng bản chất ban đầu, không tự phát tán bất ngờ.`);
      }
      return parts.join(' ');
    };

    // Giai nghia Nien Hoa (Tien Thien tinh), Phap Tuong & Dong To (Ha Do hop Ngu tong = 5)
    const NIEN_DESC = {
      0: (cName, isSelfNga) => `${starRef(`<b>Niên Lộc (${ctx.nien[0]})</b> tại <b>${cName}</b>: `)}${plainOnly(`<b>Duyên lành bẩm sinh về ${INFO[cName][0]}:</b> `)}mang duyên thuận lợi và nguồn lực sẵn có (${isSelfNga ? `${starRef('ở Ngã cung: ')}tự chủ tạo và giữ thành quả` : `${starRef('ở Tha cung: ')}đến từ môi trường, người ngoài hỗ trợ`}).`,
      1: (cName, isSelfNga) => `${starRef(`<b>Niên Quyền (${ctx.nien[1]})</b> tại <b>${cName}</b>: `)}${plainOnly(`<b>Ý chí &amp; thực quyền về ${INFO[cName][0]}:</b> `)}tăng sự quyết đoán, khả năng kiểm soát (${isSelfNga ? 'nắm thực quyền điều phối' : 'thể hiện uy tín với bên ngoài'}).`,
      2: (cName, isSelfNga) => `${starRef(`<b>Niên Khoa (${ctx.nien[2]})</b> tại <b>${cName}</b>: `)}${plainOnly(`<b>Quý nhân &amp; chữ tín về ${INFO[cName][0]}:</b> `)}tư duy sáng suốt, chữ tín và khả năng hóa giải trục trặc (${isSelfNga ? 'giữ phong thái chừng mực, đáng tin' : 'được người ngoài nể trọng'}).`,
      3: (cName, isSelfNga) => `${starRef(`<b>Niên Kỵ (${ctx.nien[3]})</b> tại <b>${cName}</b>: `)}${plainOnly(`<b>Trọng tâm trách nhiệm về ${INFO[cName][0]}:</b> `)}chấp niệm và thử thách buộc phải dồn tâm sức rèn giũa (${isSelfNga ? 'tự chịu khó, chuyên tâm để kết quả bền' : 'cần rành mạch với tác động từ bên ngoài'}).`
    };

    const explainNienInScope = (idxs, scopeTitle) => {
      const seen = new Set();
      const lines = [];
      const nienHits = [];
      idxs.forEach(i => {
        if (seen.has(i)) return;
        seen.add(i);
        (nienAt[i] || []).forEach(k => {
          nienHits.push({ idx: i, k });
          lines.push(`<li>${NIEN_DESC[k](cungOf(i), nga(i))}</li>`);
        });
      });

      const specialNotes = [];
      nienHits.forEach(h => {
        const cName = cungOf(h.idx);
        if (tu[h.idx].indexOf(h.k) >= 0) {
          specialNotes.push(`${starRef(`Tại <b>${cName}</b> có <b>Pháp Tượng đồng loại</b> (Niên ${TYPES[h.k]} gặp Tự Hóa ${TYPES[h.k]}): như nguồn pin nuôi bóng đèn, tính chất ${TYPES[h.k]} `)}${plainOnly(`<b>Cảnh báo hao hụt nhanh ở ${INFO[cName][0]}:</b> điểm này `)}bộc lộ rất mạnh nhưng dễ tiêu hao nhanh khi đến hạn kích hoạt.`);
        }
        if (tu[h.idx].indexOf(DONG_TO_KEY(h.k)) >= 0) {
          const dk = DONG_TO_KEY(h.k);
          specialNotes.push(`${starRef(`Tại <b>${cName}</b> có <b>Đồng Tổ biến đổi chất</b> (Niên ${TYPES[h.k]} gặp Tự Hóa ${TYPES[dk]} — hợp Ngũ tổng Hà Đồ): `)}${plainOnly(`<b>Chuyển hóa tính chất ở ${INFO[cName][0]}:</b> `)}sự việc không mất đi mà <b>đổi hướng bản chất</b> (${(h.k === 0 || h.k === 3) ? 'kỳ vọng thuận lợi và ràng buộc trách nhiệm chuyển hóa cho nhau, được–mất đi sát nhau' : 'quyền lực thực thi và uy tín danh tiếng chuyển hóa qua lại'}).`);
        }
      });

      if (!lines.length) {
        return `<p style="margin:4px 0"><b>${starRef(esc(scopeTitle) + ': ')}${plainOnly('Nền tảng bẩm sinh trong mảng này: ')}</b>Không có dấu ấn bẩm sinh đóng trực tiếp; biến động chủ yếu đến từ cách bạn hành động và nhịp vận từng giai đoạn.</p>`;
      }
      return `<ul style="margin:4px 0;padding-left:18px">${lines.join('')}${specialNotes.map(n => `<li>${n}</li>`).join('')}</ul>`;
    };

    // Giai nghia 4 mui ten Phi Hoa theo nguyen tac "Cung di theo Tuong, Tuong dua Cung lap"
    const explainKTPhiFrom = (srcIdx, onlyKeys) => {
      const srcName = cungOf(srcIdx);
      const keys = onlyKeys || [0, 1, 2, 3];
      return keys.map(k => {
        const p = phi[srcIdx][k];
        if (!p || p.to == null) return '';
        const toIdx = p.to;
        const toName = cungOf(toIdx);
        const destScope = scopeText(nga(toIdx));
        const isSelf = toIdx === srcIdx;
        const isOpp = toIdx === opp(srcIdx);

        const extraNotes = [];
        if (isSelf) extraNotes.push(`${starRef('tạo <b>Tự Hóa Ly Tâm</b> ') }đẩy khí bộc lộ thẳng ra ngoài`);
        if (isOpp) extraNotes.push(`${starRef(`bay thẳng vào đối cung tạo lực <b>${k === 3 ? 'Phản Cung Kỵ xung ngược về ' + srcName : 'Hướng Tâm chiếu về ' + srcName}</b>`)}${plainOnly(k === 3 ? 'tạo áp lực dội ngược trực diện cần giữ bình tĩnh' : 'tạo lực thu hút phản hồi trực tiếp')}`);
        if (nienAt[toIdx].length) {
          const nStr = nienAt[toIdx].map(x => `Niên ${TYPES[x]}`).join(', ');
          if (k === 0 && nienAt[toIdx].indexOf(3) >= 0) {
            extraNotes.push(`${starRef(`chạm <b>${nStr}</b> (Đồng tổ Lộc–Kỵ: `)}có cơ hội nhưng đi kèm ràng buộc, phải chốt điều kiện chặt${starRef(')')}`);
          } else if (k === 3 && nienAt[toIdx].indexOf(0) >= 0) {
            extraNotes.push(`${starRef(`chạm <b>${nStr}</b> (Kỵ đổ vào Lộc: `)}dễ hao mòn nguồn thuận lợi sẵn có nếu thiếu kiểm soát${starRef(')')}`);
          } else {
            extraNotes.push(`${starRef(`chạm <b>${nStr}</b> (`)}cộng hưởng rất rõ nét${starRef(')')}`);
          }
        }
        if (!isSelf && tu[toIdx].length) {
          extraNotes.push(`${starRef(`đích ${toName} có Tự Hóa ${tu[toIdx].map(x => TYPES[x]).join(', ')} nên `)}kết quả ${tu[toIdx].indexOf(3) >= 0 ? 'dễ bị xáo trộn hoặc rò rỉ lại' : 'bộc lộ rõ ra bên ngoài'}`);
        }

        const actionDesc = isSelf
          ? (k === 0
            ? `tự phát huy trực tiếp duyên lành ở ${INFO[srcName][0]}`
            : k === 1
              ? `tự đặt quyết tâm và quyền chủ động lên ${INFO[srcName][0]}`
              : k === 2
                ? `tự điều tiết ôn hòa, giữ chữ tín ở ${INFO[srcName][0]}`
                : `tự gánh trách nhiệm và suy xét kỹ ở ${INFO[srcName][0]}`)
          : (k === 0
            ? `hợp nhất ${INFO[srcName][0]} với ${INFO[toName][0]} thành dòng duyên lành, cơ hội thuận lợi`
            : k === 1
              ? `dồn nhiệt huyết và quyền chủ động từ ${INFO[srcName][0]} sang ${INFO[toName][0]}`
              : k === 2
                ? `giữ ôn hòa, chữ tín và lối giải mềm dẻo qua ${INFO[toName][0]}`
                : `đặt trọng tâm trách nhiệm, chấp niệm và thử thách của ${INFO[srcName][0]} lên ${INFO[toName][0]}`);
        const plainLabel = k === 0
          ? '<b>Mạch thuận lợi:</b> '
          : k === 1
            ? '<b>Lực thúc đẩy &amp; chủ động:</b> '
            : k === 2
              ? '<b>Điểm giữ uy tín &amp; ổn định:</b> '
              : '<b>Trọng tâm trách nhiệm &amp; thử thách:</b> ';
        return `<li>${starRef(`<b>${srcName} phi ${B(k)} (${p.star}) → ${toName}</b> (${destScope}): `)}${plainOnly(plainLabel)}${actionDesc}${extraNotes.length ? ` — ${extraNotes.join('; ')}` : ''}.</li>`;
      }).filter(Boolean).join('');
    };

    const moiGioiList = [];
    for (let k = 0; k < 4; k++) {
      const ci = nienCell[k];
      if (ci != null && [ptIdx, quanIdx, dienIdx, phucIdx].indexOf(ci) >= 0) {
        moiGioiList.push(`${starRef(`<b>${cungOf(ci)}</b> giữ <b>Niên ${TYPES[k]} (${ctx.nien[k]})</b> đóng vai trò cầu nối xúc tác cho `)}${plainOnly('cầu nối xúc tác nằm ở ')}trục đời sống liên quan ${INFO[cungOf(ci)][0]}`);
      }
    }

    // --- TAB 1: TINH CACH ---
    const mTptc = [mIdx, opp(mIdx), mod12(mIdx + 4), mod12(mIdx + 8)];
    const laiName = cungOf(laiIdx);
    const nhLaiName = cungOf(nhLaiIdx);
    const laiNote = KT_LAI_NHAN_MEANING[laiName] || 'quy định trọng tâm nhân duyên và hướng phát lực suốt đời';
    const ktMenhKhong = evalKhongTuanTrietNote(S, [mIdx, opp(mIdx)], 'menh');
    const tinhcach = cardKT(
      `1. Khí Chất Cá Nhân${starRef(', Phân Cực Âm Dương & Cơ Chế Phi Hóa Hậu Thiên')}`,
      `<p style="margin:4px 0 6px">${starRef(`Khâm Thiên phân tách <b>Tiên Thiên</b> (Sinh Niên Tứ Hóa — khung bẩm sinh cố định) và <b>Hậu Thiên</b> (Tự Hóa &amp; Phi Cung — cách vận hành và thời điểm ứng kỳ).`)}${plainOnly(`Tính cách của bạn được tạo nên từ 2 lớp: <b>khung bẩm sinh sẵn có (Thể)</b> và <b>cách bạn chủ động hành xử trong đời sống (Dụng)</b>.`)}</p>` +
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li>${explainPolarityCardLine(mIdx, 'menh')}</li>` +
      `<li>${explainTuHoaAt(mIdx)}</li>` +
      explainKTPhiFrom(mIdx, [0, 1, 2, 3]) +
      (ktMenhKhong ? `<li>${ktMenhKhong}</li>` : '') +
      `</ul>`,
      `Tính cách hình thành từ khí chất cốt lõi kết hợp với nơi đặt tâm huyết (${INFO[cungOf(phi[mIdx][0].to)][0]}${starRef(` — Mệnh Lộc → <b>${cungOf(phi[mIdx][0].to)}</b>`)}) và nơi tự gánh trăn trở (${INFO[cungOf(phi[mIdx][3].to)][0]}${starRef(` — Mệnh Kỵ → <b>${cungOf(phi[mIdx][3].to)}</b>`)}).`,
      'kt-c2'
    ) + cardKT(
      `2. Gốc Khởi Duyên${starRef(` (Lai Nhân Cung tại ${laiName} · ${CAN[canOf(laiIdx)]} ${CHI[laiIdx]})`)} & Bệ Đỡ Tam Phương`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Điểm khởi phát nhân duyên${starRef(` (Lai Nhân Cung: ${laiName} · Can ${CAN[S.yc]})`)}:</b> ${starRef(`Vì trùng Can năm sinh nên ${laiName} là gốc phát khởi 4 Niên Hóa Tiên Thiên: `)}${plainOnly('Trọng tâm lớn nhất xuyên suốt cuộc đời gắn với việc ')}${laiNote}. ${starRef(`Đóng ở <b>${scopeText(nga(laiIdx))}</b> nên `)}${nga(laiIdx) ? 'Bạn chủ động tự lập, tự tạo bước ngoặt bằng chính nỗ lực bản thân.' : 'Bước ngoặt lớn mở ra qua hoàn cảnh, đối tác và tương tác xã hội.'}</li>` +
      `<li><b>Mối liên hệ ngầm${starRef(` (Nhị Hợp ${nhLaiName} · ${CHI[nhLaiIdx]})`)}:</b> Những chuyển biến trọng yếu trong đời luôn kéo theo ảnh hưởng ngầm tới mảng ${INFO[nhLaiName][0]}.</li>` +
      (moiGioiList.length ? `<li><b>Điểm xúc tác chuyển vận${starRef(' (Môi giới hóa)')}:</b> ${moiGioiList.slice(0, 2).join('; ')}.</li>` : '') +
      `</ul>` +
      `<div style="font-weight:700;margin:4px 0 2px">${starRef('Niên Hóa trong Tam Phương Tứ Chính Mệnh:')}${plainOnly('Các điểm bẩm sinh nổi bật hỗ trợ tính cách:')}</div>` +
      explainNienInScope(mTptc, 'Tam Phương Mệnh'),
      `Hiểu rõ gốc khởi duyên của mình và tận dụng đúng thế mạnh bẩm sinh giúp bạn đi đường dài vững vàng.`,
      'kt-c4'
    );

    // --- TAB 2: TAI CHINH ---
    const taiTptc = [taiIdx, opp(taiIdx), mod12(taiIdx + 4), mod12(taiIdx + 8)];
    const taiLocDest = phi[taiIdx][0].to;
    const taiKyDest = phi[taiIdx][3].to;
    const taiLocKeyKT = cungOf(taiLocDest);
    const nienLocKeyKT = nienCell[0] != null ? cungOf(nienCell[0]) : 'Tài Bạch';
    const ktQuanToTai = phi[quanIdx][0].to === taiIdx || phi[quanIdx][1].to === taiIdx;
    const ktTaiToQuan = phi[taiIdx][0].to === quanIdx || phi[taiIdx][1].to === quanIdx;
    const ktOwnerTxt = ktQuanToTai && !ktTaiToQuan
      ? `<b>Làm chủ hay làm công:${starRef(' (Quan Lộc phi Lộc/Quyền về Tài Bạch)')}</b> Nghiêng về <b>làm chuyên môn sâu, giữ vị trí quản lý hoặc hưởng thu nhập từ tổ chức</b> trước, lấy uy tín nghề nghiệp làm đòn bẩy tài chính bền vững.`
      : (ktTaiToQuan
        ? `<b>Làm chủ hay làm công:${starRef(' (Tài Bạch phi Lộc/Quyền sang Quan Lộc)')}</b> Hợp <b>tự chủ kinh doanh, làm chủ dự án hoặc bán hàng theo doanh số</b>; dòng tiền trực tiếp nuôi lớn quy mô công việc.`
        : (nga(taiLocDest) && nga(laiIdx)
          ? `<b>Làm chủ hay làm công:${starRef(' (Tài Lộc & Lai Nhân nhập Ngã cung)')}</b> Có tố chất <b>tự chủ tài chính, làm nghề độc lập hoặc làm chủ quy mô vừa</b>, tự làm tự hưởng.`
          : `<b>Làm chủ hay làm công:</b> Nên kết hợp <b>công việc ổn định làm nền</b> với <b>kênh đầu tư/hợp tác có hợp đồng rõ ràng</b>, tránh bỏ vốn lớn một mình khi chưa chắc nguồn ra.`));
    const ktIncomeTxt = `<b>Nguồn tiền cụ thể đến từ đâu:</b> Dòng thu chủ động phát triển rõ nhất qua mảng <b>${INCOME_BY_CUNG[taiLocKeyKT] || INFO[taiLocKeyKT][0]}</b>${starRef(` (Tài phi Lộc → ${taiLocKeyKT})`)}; cộng hưởng thêm nguồn thuận lợi bẩm sinh từ <b>${INCOME_BY_CUNG[nienLocKeyKT] || INFO[nienLocKeyKT][0]}</b>${starRef(` (Niên Lộc tại ${nienLocKeyKT})`)}.`;
    const ktDienKKInfo = classifyKKInXnh(S.cells, dienIdx, S);
    const ktDienPhiFlow = tracePhiNgaCungXnh(ctx, dienIdx);
    const ktTaiKhong = evalKhongTuanTrietNote(S, [taiIdx, baoIdx, dienIdx], 'tai', { dienKKInfo: ktDienKKInfo });
    const ktDienAssetLine = ktDienPhiFlow.isMultiHopNgaFlow
      ? `<li><b>Kho tài sản cố định${starRef(` (Điền Trạch · ${CAN[canOf(dienIdx)]} ${CHI[dienIdx]})`)}:</b> Điền Trạch có Tự Hóa Lộc (${phi[dienIdx][0].star}) chuyển Kỵ (${ktDienPhiFlow.ky1Star}) nhập <b>${ktDienPhiFlow.ky1Cung}</b> (${starRef('Ngã cung — ')}vất vả, lo nghĩ tự thân nhưng giữ được lộc) rồi chuyển Kỵ (${ktDienPhiFlow.ky2Star}) tiếp nhập <b>${ktDienPhiFlow.ky2Cung}</b> (${starRef('Ngã cung — ')}kho tiền tự chủ), đồng thời <b>0 Kỵ xung chiếu</b> nên giữ trọn dòng lộc nhà đất mà không bị thất thoát.</li>`
      : `<li><b>Kho tài sản cố định${starRef(` (Điền Trạch · ${CAN[canOf(dienIdx)]} ${CHI[dienIdx]})`)}:</b> ${explainTuHoaAt(dienIdx)} ${starRef(`Điền phi Lộc → <b>${cungOf(phi[dienIdx][0].to)}</b> (`)}${plainOnly('Tiền tích lũy từ nhà đất/tài sản cố định ')}${nga(phi[dienIdx][0].to) ? 'có xu hướng quay về tích sản trong nhà' : 'luân chuyển qua giao dịch ngoài'}${starRef(`); phi Kỵ → <b>${cungOf(phi[dienIdx][3].to)}</b>`)}.</li>`;
    const ktPvkLine = ktDienKKInfo.isAssetPhanViKy
      ? `<li><b>Phản Vi Kỳ Cách tại Điền Trạch${starRef(` (Tam Không đắc Song Lộc${ktDienKKInfo.songLocMode === 'nhi_hop' ? ' · Minh Lộc Ám Lộc Nhị hợp' : ''} + Hóa Khoa)`)}:</b> khởi đầu mua nhà vất vả, ${ktDienKKInfo.hasDebtPressure ? 'chịu áp lực vay mượn, trả nợ và ' : ''}phải mua bán sửa chữa nhiều lần mới tụ tài${ktDienKKInfo.hasTrietMobility ? `; ${starRef('Triệt làm "van giảm nhiệt"')} hãm hung sát nhưng dễ chuyển trọ, đổi chỗ ở nhiều lần mới yên` : ''}${ktDienKKInfo.hasLivingFlaw ? '; ở nhà tốt vẫn dễ vướng chút bất tiện hàng xóm ồn ào hoặc nhà cửa dễ bừa bộn dù siêng dọn' : ''}; nhờ <b>Hóa Khoa</b> tính toán kỹ và tiết chế khoản vay ngân hàng nên tận dụng tốt đòn bẩy BĐS có lợi.</li>`
      : '';
    const taichinh = cardKT(
      `1. Tài Chính, Nguồn Thu & 3 Kho Giữ Tiền${starRef(' (Tài Bạch – Điền Trạch: Phân Cực, Tự Hóa & Phi Lộc – Phi Kỵ)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li>${ktOwnerTxt}</li>` +
      `<li>${ktIncomeTxt}</li>` +
      `<li>${explainPolarityCardLine(taiIdx, 'tai')}</li>` +
      `<li>${explainTuHoaAt(taiIdx)}</li>` +
      explainKTPhiFrom(taiIdx, [0, 1, 3]) +
      ktDienAssetLine +
      ktPvkLine +
      (ktTaiKhong ? `<li>${ktTaiKhong}</li>` : '') +
      `</ul>`,
      `${ktDienKKInfo.isAssetPhanViKy ? 'Nền tài sản nhà đất đạt Phản Vi Kỳ Cách: khéo tận dụng đòn bẩy vay ngân hàng mua bán cải tạo nhiều lần nhờ Hóa Khoa kiểm soát chặt rủi ro.' : (nga(taiLocDest) ? `Dòng tiền dễ quy về phần tự chủ${starRef(` (${cungOf(taiLocDest)})`)} giúp giữ tiền tốt từ năng lực cá nhân.` : `Tiền đến nhiều từ khách hàng, đối tác ngoài${starRef(` (${cungOf(taiLocDest)})`)} nên cần hợp đồng minh bạch để không thất thoát.`)}`,
      'kt-c4'
    ) + cardKT(
      `2. Nền Tảng Giữ Tiền vs Hao Tiền${starRef(' (Niên Lộc – Niên Kỵ, Đồng Tổ & Bảo Toàn Dòng Tiền)')}`,
      explainNienInScope([taiIdx, dienIdx, phucIdx].concat(taiTptc), 'Tam Phương Tài Bạch & Điền – Phúc') +
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Điểm hút tài lộc tự nhiên${starRef(` (Niên Lộc ${ctx.nien[0]} tại ${cungOf(nienCell[0])})`)}:</b> ${nga(nienCell[0]) ? 'Càng bền bỉ chuyên môn càng vững tài chính và tự giữ được thành quả.' : 'Tài vận khởi sắc mạnh khi kết nối thị trường và đối tác bên ngoài.'}</li>` +
      `<li><b>Cơ chế giữ tiền vs rò rỉ${starRef(' (Đồng Tổ Lộc gặp Tự Kỵ / Niên Kỵ)')}:</b> ${tu[taiLocDest].indexOf(3) >= 0 ? `${starRef(`Cung nhận Tài Lộc (<b>${cungOf(taiLocDest)}</b>) có Tự Hóa Kỵ → Lộc (4) gặp Kỵ (1) làm `)}Tiền vào dễ kèm chi phát sinh hoặc bị rò rỉ ngay sau khi nhận, cần trích quỹ tiết kiệm tự động ngay.` : (nienCell[3] === taiLocDest ? `${starRef(`Cung nhận Tài Lộc trùng Niên Kỵ (${cungOf(taiLocDest)}) → `)}Cơ hội tài chính đi liền trách nhiệm lớn, cần quản trị rủi ro chặt.` : `${starRef(`Cung nhận Tài Lộc (${cungOf(taiLocDest)}) sạch Tự Kỵ cản trở nên `)}Dòng tiền lưu thông êm và ít bị hao hụt bất ngờ.`)}</li>` +
      `</ul>`,
      `Giữ tài sản cố định ổn định và kiểm soát điểm dễ phát sinh áp lực ở mảng ${INFO[cungOf(taiKyDest)][0]}${starRef(` (<b>${cungOf(taiKyDest)}</b>)`)} giúp bảo toàn thành quả tài chính.`,
      'kt-c2'
    );

    // --- TAB 3: CONG VIEC ---
    const quanTptc = [quanIdx, opp(quanIdx), mod12(quanIdx + 4), mod12(quanIdx + 8)];
    const chuQuyenStars = ['Tử Vi', 'Thái Dương', 'Liêm Trinh', 'Vũ Khúc'];
    const nienQuyenIdx = nienCell[1];
    const quyenStarsHere = nienQuyenIdx != null ? ((S.cells[nienQuyenIdx] && S.cells[nienQuyenIdx].stars) || []).filter(s => chuQuyenStars.indexOf(s) >= 0) : [];
    const SONG_HOA_DESC = {
      '0,1': 'vừa có cơ hội tài lộc vừa có lực điều hành, hợp kinh doanh, quản trị, khởi nghiệp.',
      '1,2': 'uy quyền cương nghị chuyển hóa thành tri thức và danh tiếng, hợp quản lý chuyên môn, giảng dạy, công chức.',
      '0,2': 'làm việc nhẹ nhàng có uy tín, hợp tư vấn, công nghệ, dịch vụ trí tuệ và truyền thông.',
      '2,3': 'giỏi nghiên cứu, lập kế hoạch, phân tích luật lệ, kỹ thuật sâu nhưng hay tự lo lắng chi tiết.',
      '1,3': 'nhiều mưu lược và chịu áp lực cao, hợp đầu tàu kỹ thuật, giải quyết ca khó.',
      '0,3': 'cơ hội và thử thách chuyển hóa cho nhau, đòi hỏi quản trị tiến độ chặt chẽ.'
    };
    const SONG_HOA_TAGS = {
      '0,1': 'Lộc–Quyền hội (khác tổ, lượng tăng): ',
      '1,2': 'Quyền–Khoa hội (Đồng tổ B=2, C=3): ',
      '0,2': 'Lộc–Khoa hội (khác tổ): ',
      '2,3': 'Khoa–Kỵ hội (khác tổ): ',
      '1,3': 'Quyền–Kỵ hội (khác tổ): ',
      '0,3': 'Lộc–Kỵ hội (Đồng tổ A=4, D=1): '
    };
    const songPairs = [];
    [mIdx, quanIdx, taiIdx, baoIdx].forEach(ci => {
      const arr = Array.from(new Set((nienAt[ci] || []).concat(tu[ci] || []))).sort();
      for (let a = 0; a < arr.length; a++) {
        for (let b = a + 1; b < arr.length; b++) {
          const key = arr[a] + ',' + arr[b];
          if (SONG_HOA_DESC[key]) {
            songPairs.push(`<li>${starRef(`<b>Tại ${cungOf(ci)} (${CHI[ci]}):</b> ${SONG_HOA_TAGS[key]}`)}${plainOnly(`<b>Thế mạnh nghề nghiệp gắn với ${INFO[cungOf(ci)][0]}:</b> `)}${SONG_HOA_DESC[key]}</li>`);
          }
        }
      }
    });
    const tatLocKeyKT = cungOf(phi[tatIdx][0].to);
    const tatKyKeyKT = cungOf(phi[tatIdx][3].to);
    const congviec = cardKT(
      `1. Định Hướng Nghề Nghiệp, Thực Quyền & Môi Trường Làm Việc${starRef(' (Quan Lộc, Luận Quyền – Khoa)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li>${explainPolarityCardLine(quanIdx, 'quan')}</li>` +
      `<li>${explainTuHoaAt(quanIdx)}</li>` +
      explainKTPhiFrom(quanIdx, [0, 1, 2, 3]) +
      `<li><b>Cơ sở &amp; sức bền công việc${starRef(' (Tật Ách là Điền của Quan)')}:</b> ${starRef(`Tật phi Lộc → <b>${tatLocKeyKT}</b>, phi Kỵ → <b>${tatKyKeyKT}</b>`)}${plainOnly(`Môi trường làm việc thuận lợi khi gắn với mảng ${INFO[tatLocKeyKT][0]}, và cần giữ sức bền khi xử lý việc liên quan ${INFO[tatKyKeyKT][0]}`)}.</li>` +
      `</ul>`,
      `Hướng phát triển nghề nghiệp thuận nhất gắn với mảng ${INFO[cungOf(phi[quanIdx][0].to)][0]}${starRef(` (Quan Lộc phi Lộc → <b>${cungOf(phi[quanIdx][0].to)}</b>)`)} và giữ uy tín chuyên môn qua ${INFO[cungOf(phi[quanIdx][2].to)][0]}${starRef(` (Khoa → <b>${cungOf(phi[quanIdx][2].to)}</b>)`)}.`,
      'kt-c3'
    ) + cardKT(
      `2. Năng Lực Lãnh Đạo, Uy Tín Chuyên Môn${starRef(' (Niên Quyền, Niên Khoa & Song Hóa Sự Nghiệp)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Vị thế &amp; quyền điều hành${starRef(` (Niên Quyền ${ctx.nien[1]} tại ${cungOf(nienQuyenIdx)})`)}:</b> ${nga(nienQuyenIdx) ? 'Có duyên nắm vai trò điều hành, tự quyết công việc.' : 'Vị thế thăng tiến qua phối hợp cấp trên, tổ chức và đối tác.'} ${quyenStarsHere.length ? `${starRef(`Đi cùng sao chủ quyền <b>${quyenStarsHere.join(', ')}</b> nên `)}Uy lực lãnh đạo bộc lộ rất rõ.` : 'Uy tín đi lên từ thực lực chuyên môn bền bỉ.'}</li>` +
      `<li><b>Điểm sáng học thuật &amp; phương pháp${starRef(` (Niên Khoa ${ctx.nien[2]} tại ${cungOf(nienCell[2])})`)}:</b> Có lợi thế về bài bản chuyên môn và thường gặp người chỉ dẫn khi công việc gặp khúc mắc.</li>` +
      (songPairs.length ? songPairs.join('') : '') +
      `</ul>` +
      explainNienInScope(quanTptc, 'Niên Hóa tại Tam Phương Quan Lộc'),
      `Kết hợp sự chủ động và phương pháp bài bản giúp tiến vững, biến áp lực ở mảng ${INFO[cungOf(phi[quanIdx][3].to)][0]}${starRef(` (<b>${cungOf(phi[quanIdx][3].to)}</b>)`)} thành kinh nghiệm thực chiến.`,
      'kt-c2'
    );

    // --- TAB 4: TINH CAM ---
    const ptTptc = [ptIdx, opp(ptIdx), mod12(ptIdx + 4), mod12(ptIdx + 8)];
    const canSpecial = (S.yc === 2 || S.yc === 9)
      ? `<li><b>Lưu ý nhịp cảm xúc bẩm sinh${starRef(` (Thiên Can năm sinh ${CAN[S.yc]})`)}:</b> Dễ có nhiều thử thách hơn về sự hòa hợp vai trò trong hôn nhân, đòi hỏi kiên nhẫn lắng nghe từ hai phía.</li>`
      : '';
    const tinhcam = cardKT(
      `1. Hôn Nhân, Vai Trò Bạn Đời & Nhịp Giao Hòa${starRef(' (Phu Thê: Nam/Nữ Tinh & Tự Hóa)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li>${explainPolarityCardLine(ptIdx, 'phuthe')}</li>` +
      `<li>${explainTuHoaAt(ptIdx)}</li>` +
      `<li><b>Ảnh hưởng từ công việc tới gia đình${starRef(' (Trục đối cung Quan Lộc)')}:</b> ${tu[quanIdx].length ? `${starRef(`Quan Lộc có Tự hóa (${tu[quanIdx].map(k => TYPES[k]).join(', ')}) tác động thẳng trục Phối–Quan → `)}Bận rộn công việc dễ ảnh hưởng nhịp sinh hoạt chung, nhắc cân bằng thời gian giữa việc và nhà.` : `${starRef('Quan Lộc không Tự hóa nên trục Phối–Quan ')}Công việc và đời sống vợ chồng giữ được nhịp cân bằng tương đối ổn định.`}</li>` +
      canSpecial +
      `</ul>`,
      `Hiểu rõ cá tính tự nhiên của bạn đời giúp hai người đón nhận và bổ trợ cho nhau thay vì áp đặt khuôn mẫu.`
    ) + cardKT(
      `2. Tương Tác Giữa Bạn – Bạn Đời – Mái Ấm${starRef(' (Phi Hóa Phu Thê – Mệnh – Điền 1–6)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      explainKTPhiFrom(ptIdx, [0, 2, 3]) +
      `<li><b>Chiều bản thân bạn hướng về hôn nhân:</b> ${starRef(`Mệnh phi Lộc → <b>${cungOf(phi[mIdx][0].to)}</b>; Mệnh phi Kỵ → <b>${cungOf(phi[mIdx][3].to)}</b> (`)}${phi[mIdx][3].to === ptIdx ? 'Bạn đặc biệt quan tâm, hay lo lắng kỹ và có trách nhiệm cao với bạn đời' : 'Bạn giữ sự độc lập nhất định trong tâm tư, hướng sự trăn trở nhiều hơn về ' + INFO[cungOf(phi[mIdx][3].to)][0]}${starRef(')')}.</li>` +
      `</ul>` +
      explainNienInScope([ptIdx, dienIdx].concat(ptTptc), 'Niên Hóa tại Tam Phương Phu Thê & Điền'),
      `Giữ đối thoại chân thành ở mảng ${INFO[cungOf(phi[ptIdx][3].to)][0]}${starRef(` (<b>${cungOf(phi[ptIdx][3].to)}</b>)`)} và cùng vun đắp mái ấm chung giúp hôn nhân bền chặt.`,
      'kt-c4'
    );

    // --- TAB 5: BENH TAT ---
    const bodyGroupText = idx => {
      const sts = (S.cells[idx] && S.cells[idx].stars) || [];
      const hits = [];
      sts.forEach(s => {
        KT_STAR_BODY_GROUPS.forEach(g => {
          if (g.stars.indexOf(s) >= 0) hits.push(`${starRef(`<b>${s}</b> (`)}${g.desc}${starRef(')')}`);
        });
      });
      return hits.length ? hits.join('; ') : 'thể chất phụ thuộc nhịp sinh hoạt chung';
    };
    const tatPhiSignals = [0, 1, 2, 3].map(k => {
      const p = phi[tatIdx][k];
      if (!p || p.to == null) return '';
      const hitN = nienAt[p.to].length
        ? ` — <b>${starRef(`chạm Niên ${nienAt[p.to].map(x => TYPES[x]).join(', ')} (`)}nhấn mạnh vùng ${KT_BODY_BY_CHI[p.to]}${starRef(')')}</b>`
        : '';
      return `<li>${starRef(`Tật Ách phi ${B(k)} (${p.star}) → <b>${cungOf(p.to)} (${CHI[p.to]})</b> · `)}${plainOnly(`<b>Vùng cơ thể liên đới${k === 3 ? ' (điểm dễ quá tải)' : ''}:</b> `)}${KT_BODY_BY_CHI[p.to]}${hitN}.</li>`;
    }).filter(Boolean).join('');
    const tuKyPalaces = [];
    for (let i = 0; i < 12; i++) {
      if (tu[i].indexOf(3) >= 0) {
        tuKyPalaces.push(`<li>${starRef(`<b>${cungOf(i)} (${CHI[i]})</b> Tự Hóa Kỵ: `)}${plainOnly(`<b>Điểm dễ tiêu hao sức lực (${INFO[cungOf(i)][0]}):</b> `)}phản ứng mệt mỏi dễ dồn về vùng <b>${KT_BODY_BY_CHI[i]}</b>${i === tatIdx ? ' (tác động trực tiếp lên thể trạng)' : ''}.</li>`);
      }
    }
    const benhtat = cardKT(
      `1. Cơ Địa, Đồng Hồ Sinh Học & Vùng Nhạy Cảm${starRef(' (Mệnh – Tật Ách – Lai Nhân & Bộ Vị Đông Y)')}`,
      `<p style="margin:4px 0 6px">${starRef('Khâm Thiên gắn 12 Địa Chi với đồng hồ kinh lạc tạng phủ và 4 nhóm sao cơ địa để ')}${plainOnly('Lá số phản ánh đồng hồ tạng phủ và các nhóm cơ quan để ')}nhận diện vùng dễ quá tải khi làm việc căng thẳng hoặc thiếu ngủ.</p>` +
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Nhịp tạng phủ nền${starRef(` (Mệnh · ${CHI[mIdx]})`)}:</b> ${KT_BODY_BY_CHI[mIdx]}; vùng liên đới: ${bodyGroupText(mIdx)}.</li>` +
      `<li><b>Trọng điểm thể chất${starRef(` (Tật Ách · ${CHI[tatIdx]})`)}:</b> ${KT_BODY_BY_CHI[tatIdx]}; vùng nhạy cảm: ${bodyGroupText(tatIdx)}. ${explainTuHoaAt(tatIdx)}</li>` +
      `<li><b>Sức bền bẩm sinh${starRef(` (Lai Nhân Cung: ${laiName} · ${CHI[laiIdx]})`)}:</b> gắn với ${KT_BODY_BY_CHI[laiIdx]}, phản ánh sức đề kháng nền tảng từ nhỏ.</li>` +
      (nienCell[2] === tatIdx || nienCell[2] === ptIdx ? `<li><b>Khả năng phục hồi${starRef(` (Niên Khoa ${ctx.nien[2]} tại ${cungOf(nienCell[2])})`)}:</b> lưu ý nội tiết và căng thẳng cảm xúc nhẹ, nhưng dễ gặp đúng thầy thuốc và hồi phục nhanh.</li>` : '') +
      `</ul>`,
      `Giữ nhịp ngủ nghỉ đúng đồng hồ sinh học giúp bảo vệ trực tiếp vùng ${KT_BODY_BY_CHI[tatIdx]}.`,
      'kt-c2'
    ) + cardKT(
      `2. Tín Hiệu Tiêu Hao Năng Lượng & Vùng Cần Chú Ý${starRef(' (Phi Hóa Tật Ách & Tự Hóa Kỵ)')}`,
      `<ul style="margin:4px 0;padding-left:18px">${tatPhiSignals}${tuKyPalaces.length ? tuKyPalaces.join('') : '<li>Không có điểm hao hụt đột biến nặng: nền thể trạng tương đối ổn định.</li>'}</ul>`,
      `Thông tin cơ địa mang tính tham khảo dưỡng sinh${starRef(' theo Khâm Thiên')}, không thay thế chẩn đoán y khoa.`,
      'kt-ky'
    );

    // --- TAB 6: CAC VAN DE KHAC ---
    const dvList = evalKTDaiVanList(R);
    const curDvItem = dvList.find(d => d.isCurrent) || dvList[0];
    const lnIdx = mod12(S.nx - 4);
    const formatDvBright = raw => {
      if (!raw) return 'Giữ nhịp ổn định ở thế mạnh và tiến từng bước chắc chắn.';
      return esc(raw)
        .replace(/^Mở lộc tại /, `${starRef('Mở lộc tại ')}${plainOnly('Thuận lợi mở ra ở ')}`)
        .replace(/(\s+\([^()]*?\s+ở\s+[^()]*?\))/g, m => starRef(m))
        .replace(/(\s+tại\s+[^()]+\((?:Giáp|Ất|Bính|Đinh|Mậu|Kỷ|Canh|Tân|Nhâm|Quý)\s+[^()]+\))/g, m => starRef(m))
        .replace(/Hóa Khoa \(([^)]+)\)/g, (_, st) => `${starRef(`Hóa Khoa (${st})`)}${plainOnly('Có điểm tựa uy tín và hóa giải')}`);
    };
    const khac = cardKT(
      `1. Đời Sống Tinh Thần, Xuất Hành & Quan Hệ Gia Đình – Xã Hội${starRef(' (Phúc – Di – Lục Thân)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Đời sống tinh thần${starRef(` (Phúc Đức · ${CAN[canOf(phucIdx)]} ${CHI[phucIdx]})`)}:</b> ${explainPolarityCardLine(phucIdx, 'phuc')} ${explainTuHoaAt(phucIdx)}</li>` +
      `<li><b>Đi xa &amp; giao tế xã hội${starRef(` (Thiên Di · ${CAN[canOf(diIdx)]} ${CHI[diIdx]})`)}:</b> ${starRef(`Lộc → <b>${cungOf(phi[diIdx][0].to)}</b> (`)}${nga(phi[diIdx][0].to) ? 'Đi ra ngoài dễ đem cơ hội và lợi ích về cho mình' : 'Gặp thuận lợi qua giao lưu rộng rãi với người ngoài'}${starRef(`); Kỵ → <b>${cungOf(phi[diIdx][3].to)}</b> (`)}; cần thận trọng khi xuất hành ở mảng ${INFO[cungOf(phi[diIdx][3].to)][0]}${starRef(')')}.</li>` +
      `<li><b>Cha mẹ, cấp trên &amp; anh em, bạn thân${starRef(' (Phụ Mẫu &amp; Huynh Đệ)')}:</b> Gia đình và cấp trên thuận lợi qua mảng ${INFO[cungOf(phi[phuIdx][0].to)][0]}${starRef(` (Phụ Mẫu Lộc → <b>${cungOf(phi[phuIdx][0].to)}</b>, Kỵ → <b>${cungOf(phi[phuIdx][3].to)}</b>)`)}; bạn thân và vốn lưu động kết nối với mảng ${INFO[cungOf(phi[baoIdx][0].to)][0]}${starRef(` (Huynh Đệ Lộc → <b>${cungOf(phi[baoIdx][0].to)}</b>, Kỵ → <b>${cungOf(phi[baoIdx][3].to)}</b>)`)}.</li>` +
      `<li><b>Con cái, cộng sự &amp; khách hàng${starRef(' (Tử Tức &amp; Nô Bộc)')}:</b> Con cái và hợp tác gắn thuận lợi với ${INFO[cungOf(phi[tuIdx][0].to)][0]}${starRef(` (Tử Tức Lộc → <b>${cungOf(phi[tuIdx][0].to)}</b>)`)}; bạn bè và khách hàng kết nối qua ${INFO[cungOf(phi[noIdx][0].to)][0]}${starRef(` (Nô Bộc Lộc → <b>${cungOf(phi[noIdx][0].to)}</b>, Kỵ → <b>${cungOf(phi[noIdx][3].to)}</b>)`)}.</li>` +
      `</ul>`,
      `Cân bằng giữa chiều sâu tinh thần bên trong và sự khéo léo khi bước ra xã hội giúp các mối quan hệ xung quanh hài hòa.`
    ) + cardKT(
      `2. Nhịp Vận Năm Xem ${S.nx}${starRef(` (${canY(S.nx)} ${chiY(S.nx)})`)} & Giai Đoạn Hiện Hành`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Trọng tâm năm ${S.nx}:</b> ${starRef(`Lưu niên đóng tại <b>${cungOf(lnIdx)} (${CHI[lnIdx]})</b> — `)}Kích hoạt rõ mảng <b>${INFO[cungOf(lnIdx)][0]}</b>${starRef(' (cơ chế Điệp cung nối Tiên Thiên – Đại Vận – Lưu Niên)')}.</li>` +
      (curDvItem ? `<li><b>Giai đoạn 10 năm (${curDvItem.from}–${curDvItem.to}t${starRef(` · ${curDvItem.cungKey} · ${curDvItem.can} ${curDvItem.chi}`)}):</b> Điểm tổng hợp <b>${curDvItem.score}/100</b> (${curDvItem.label}). ${starRef(curDvItem.phiSummary || curDvItem.summary || '')}${plainOnly(`Trọng tâm giai đoạn xoay quanh mảng ${INFO[curDvItem.cungKey] ? INFO[curDvItem.cungKey][0] : 'vận trình chung'}.`)}</li>` : '') +
      `<li><b>Gợi ý hành động năm ${S.nx}:</b> ${formatDvBright(curDvItem && curDvItem.bright)}</li>` +
      `</ul>`,
      `Lấy định hướng 10 năm làm trục chiến lược và tập trung vào mảng ${INFO[cungOf(lnIdx)][0]}${starRef(` (<b>${cungOf(lnIdx)}</b>)`)} để khởi động kế hoạch năm ${S.nx}.`,
      'kt-c3'
    );

    // --- TAB 7: 12 CUNG VI ---
    const ngaLocList = [];
    const tuKyList = [];
    const phanCungList = [];
    S.cells.forEach((c, idx) => {
      const cName = (c && c.cungKey) || cungOf(idx);
      const lTo = phi[idx][0].to;
      const kTo = phi[idx][3].to;
      if (lTo != null && nga(lTo)) ngaLocList.push(`${cName} → ${cungOf(lTo)}`);
      if (tu[idx].indexOf(3) >= 0) tuKyList.push(`${cName} (${CHI[idx]})`);
      if (kTo === opp(idx)) phanCungList.push(`${cName} xung ${cungOf(opp(idx))}`);
    });
    const cung12 = cardKT(
      `Tổng Quan Đọc 12 Phương Diện Cuộc Sống${starRef(' (12 Cung Vị Khâm Thiên · Nhất Lộc – Nhất Kỵ Tam Điểm)')}`,
      `<p style="margin:4px 0 6px">${starRef('Theo Khâm Thiên, khi một cung phi Lộc hay Kỵ tới cung K thì lực ứng kỳ lan theo <b>Tam Điểm</b>: (1) <b>Trực tiếp</b> tại cung K, (2) <b>Xung chiếu</b> đối cung K+6, (3) <b>Nhất Lục liên đới</b> cung liền trước K−1. ')}${plainOnly('Bảng dưới đây tổng hợp các phương diện dễ tự chủ thu thành quả và các phương diện dễ biến động cần quản trị chặt. ')}Nhấp từng ô bên dưới để xem chi tiết từng giai đoạn và các năm ứng kỳ.</p>` +
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Phương diện tự chủ tạo thành quả (${ngaLocList.length}/12 mảng):</b> ${starRef(`${ngaLocList.slice(0, 6).join(', ') || 'Chưa nổi bật'}${ngaLocList.length > 6 ? ' cùng các cung khác' : ''} — `)}${ngaLocList.length >= 5 ? 'Nhiều mảng đời sống quy tụ thành quả về tay bạn thay vì chảy ra ngoài.' : 'Thành quả có phần phụ thuộc tương tác với môi trường bên ngoài, nên hợp tác có chọn lọc.'}</li>` +
      `<li><b>Phương diện dễ tự bứt rứt hoặc thay đổi nhanh${starRef(' (Tự Hóa Kỵ Ly tâm)')}:</b> ${tuKyList.length ? `${starRef(tuKyList.join(', ') + ' — ')}Các mảng này dễ tự bứt rứt hoặc tự cắt thay đổi giữa chừng, nên cân nhắc kỹ trước khi bỏ dở.` : 'Không có dấu hiệu biến động tự phát, nên mạch vận trình giữ được độ ổn định.'}</li>` +
      `<li><b>Phương diện dễ gặp va chạm trực diện${starRef(' (Phản Cung Kỵ)')}:</b> ${phanCungList.length ? `${starRef(phanCungList.join(', ') + ' — ')}Khi có áp lực dễ dội ngược trực diện nên tránh thúc ép quá mức.` : 'Không có điểm xung trực diện nặng.'}</li>` +
      `</ul>`,
      `Ưu tiên mở rộng ở những mảng mang nhãn xanh (Nghiêng thuận lợi) và quản trị rủi ro ở những mảng có cảnh báo biến động.`,
      'kt-c2'
    );

    // --- TAB 8: TINH DAI VAN (giu 100% parity 48/48) ---
    const daivan = buildKTDaiVanHtml(S);

    // --- TAB 9: TINH TOAN KHAC (Nga-Tha, Tu Hoa Ly/Huong tam, Xuyen Lien Ly tam chuan, Binh Hoanh & Diem Dung Ky) ---
    const nienSelfCnt = nienCell.filter(c => c != null && nga(c)).length;
    const tuCounts = [0, 1, 2, 3].map(k => tu.reduce((acc, arr) => acc + (arr.indexOf(k) >= 0 ? 1 : 0), 0));
    const htCounts = [0, 1, 2, 3].map(k => ht.reduce((acc, arr) => acc + (arr.indexOf(k) >= 0 ? 1 : 0), 0));

    // Xuyen Lien chuan Kham Thien: chi xet cac cung co Tu Hoa Ly Tam cung loai; bi Tu Hoa Ky (3) chan giua duong thi ngat mach
    const isBlockedLyArc = (a, b, k, d) => {
      let c = mod12(a + d);
      while (c !== b) {
        if (tu[c].indexOf(3) >= 0 && k !== 3) return true;
        for (const x of tu[c]) if (x !== k) return true;
        c = mod12(c + d);
      }
      return false;
    };
    const xlLines = [];
    for (let k = 0; k < 4; k++) {
      const nodes = [];
      for (let i = 0; i < 12; i++) if (tu[i].indexOf(k) >= 0) nodes.push(i);
      if (nodes.length < 2) continue;
      const par = {};
      nodes.forEach(n => { par[n] = n; });
      const findP = x => (par[x] === x ? x : (par[x] = findP(par[x])));
      for (let a = 0; a < nodes.length; a++) {
        for (let b = a + 1; b < nodes.length; b++) {
          if (!isBlockedLyArc(nodes[a], nodes[b], k, 1) || !isBlockedLyArc(nodes[a], nodes[b], k, -1)) {
            par[findP(nodes[a])] = findP(nodes[b]);
          }
        }
      }
      const groups = {};
      nodes.forEach(n => { (groups[findP(n)] = groups[findP(n)] || []).push(n); });
      Object.keys(groups).forEach(g => {
        if (groups[g].length < 2) return;
        const lbl = groups[g].map(n => `${cungOf(n)} (${CHI[n]})`).join(' ⇄ ');
        const plainLbl = groups[g].map(n => INFO[cungOf(n)][0]).join(' và ');
        const desc = k === 3
          ? 'nối chung dây áp lực nên khi một mảng chùng xuống là mảng kia lập tức chịu tác động lây'
          : (k === 0 ? 'nối chung mạch thuận lợi nên cơ hội và sự hào phóng thông suốt cho nhau' : 'liên thông nhịp chuyển biến đồng thời');
        xlLines.push(`<li>${starRef(`<b>Xuyến Liên Ly tâm ${B(k)}:</b> ${lbl} → `)}${plainOnly(`<b>Liên thông giữa ${plainLbl}:</b> `)}hai mảng này ${desc}.</li>`);
      });
    }
    const htPairs = [];
    for (let k = 0; k < 4; k++) {
      const htNodes = [];
      for (let i = 0; i < 12; i++) if (ht[i].indexOf(k) >= 0) htNodes.push(i);
      if (htNodes.length >= 2) {
        const starNames = htNodes.map(i => cungOf(i)).join(', ');
        const plainNames = htNodes.map(i => INFO[cungOf(i)][0]).join('; ');
        htPairs.push(`<li>${starRef(`<b>Hướng tâm ${B(k)} thu liễm tại:</b> ${starNames}`)}${plainOnly(`<b>Điểm thu hút lực từ hoàn cảnh:</b> mảng ${plainNames}`)} (cùng đón lực từ bên ngoài hút về).</li>`);
      }
    }

    const bhLines = [];
    for (let p = 0; p < 12; p++) {
      tu[p].forEach(k => {
        const pk = DONG_TO_KEY(k);
        const q = nienCell[pk];
        if (q == null) return;
        const r = phi[q][pk].to;
        if (r === q) {
          bhLines.push(`<li>${starRef(`<b>Bình Hoành cân bằng (${TYPES[k]} ↔ ${TYPES[pk]}):</b> Tự ${B(k)} tại <b>${cungOf(p)}</b> đối ứng với Niên ${B(pk)} tại <b>${cungOf(q)}</b> tự ${TYPES[pk]} → `)}${plainOnly(`<b>Cơ chế tự cân bằng ở ${INFO[cungOf(p)][0]}:</b> `)}biến động tự cân bằng lại thành ổn định nội lực.</li>`);
        } else if (r != null) {
          bhLines.push(`<li>${starRef(`<b>Bình Hoành bù trừ (${TYPES[k]} ↔ ${TYPES[pk]}):</b> Tự ${B(k)} tại <b>${cungOf(p)}</b> chuyển qua Niên ${B(pk)} (${cungOf(q)}) phi sang <b>${cungOf(r)}</b> → `)}${plainOnly(`<b>Cơ chế bù trừ liên mảng:</b> `)}dao động ở mảng ${INFO[cungOf(p)][0]} được bù trừ sang mảng ${INFO[cungOf(r)][0]}.</li>`);
        }
      });
    }

    const inKyCount = Array(12).fill(0);
    for (let i = 0; i < 12; i++) {
      if (phi[i][3].to != null) inKyCount[phi[i][3].to]++;
    }
    if (nienCell[3] != null) inKyCount[nienCell[3]]++;
    const stopKyLines = [];
    for (let q = 0; q < 12; q++) {
      if (tu[q].indexOf(3) >= 0) {
        stopKyLines.push(`<li>${starRef(`<b>Điểm dừng tại ${cungOf(q)} (${CHI[q]}):</b> có Tự Hóa Kỵ xuất → `)}${plainOnly(`<b>Điểm bộc phát rõ ràng:</b> `)}mọi vướng mắc liên quan ${INFO[cungOf(q)][0]} thường bộc phát rõ và chốt kết quả ngay tại đây.</li>`);
      } else if (inKyCount[q] >= 3) {
        stopKyLines.push(`<li>${starRef(`<b>Điểm tụ ${inKyCount[q]} Kỵ tại ${cungOf(q)} (${CHI[q]}):</b> `)}${plainOnly(`<b>Điểm dồn nhiều trách nhiệm (${INFO[cungOf(q)][0]}):</b> `)}nhiều đường áp lực dồn vào cùng một chỗ, cần tháo gỡ sớm khi đến hạn.</li>`);
      }
    }

    const tinhkhac = cardKT(
      `1. Cân Bằng Nội Tại Tự Chủ vs Đối Tác Ngoài${starRef(' (Ngã – Tha & Tự Hóa Toàn Bàn)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      `<li><b>Tỷ lệ tự chủ vs phụ thuộc bên ngoài${starRef(' (Phân bổ 4 Niên Hóa Tiên Thiên)')}:</b> Có <b>${nienSelfCnt}/4</b> trụ nền tảng nằm ở nhóm <b>tự chủ cá nhân</b>${starRef(' (Ngã cung: Mệnh, Tài, Quan, Điền, Tật, Phúc)')} và <b>${4 - nienSelfCnt}/4</b> trụ nằm ở nhóm <b>đối tác/hoàn cảnh ngoài</b>${starRef(' (Tha cung: Di, Phối, Phụ, Tử, Nô, Bào)')}. ${nienSelfCnt >= 3 ? 'Vận mệnh thiên về tự lực, tự quyết cao.' : (nienSelfCnt <= 1 ? 'Thành bại gắn mật thiết với đối tác, khách hàng và môi trường bên ngoài.' : 'Cân bằng hài hòa giữa nỗ lực tự thân và trợ lực bên ngoài.')}</li>` +
      `<li class="vqv-star-row"><b>Tự Hóa Ly Tâm (Xuất — đẩy ra ngoài):</b> Lộc ${tuCounts[0]} · Quyền ${tuCounts[1]} · Khoa ${tuCounts[2]} · Kỵ ${tuCounts[3]} (bộc lộ nhanh, dễ tiêu hao nếu thiếu giữ).</li>` +
      `<li class="vqv-star-row"><b>Tự Hóa Hướng Tâm (Nhập — thu vào trong):</b> Lộc ${htCounts[0]} · Quyền ${htCounts[1]} · Khoa ${htCounts[2]} · Kỵ ${htCounts[3]} (hút lực từ đối cung về tích lũy).</li>` +
      `<li class="vqv-plain-only"><b>Xu hướng phát tán vs thu giữ:</b> Tổng cộng có ${tuCounts[0] + tuCounts[1] + tuCounts[2] + tuCounts[3]} điểm dễ bộc lộ/đẩy ra ngoài (nhanh mở nhưng dễ hao nếu thiếu kỷ luật) và ${htCounts[0] + htCounts[1] + htCounts[2] + htCounts[3]} điểm có lực hút thu về bên trong để tích lũy.</li>` +
      `</ul>`,
      `Nhịp bộc lộ nhanh giúp nắm bắt cơ hội sớm nhưng cần điểm giữ; nhịp thu liễm giúp tích lũy có chủ đích nhưng cần tránh khép kín quá mức.`,
      'kt-c3'
    ) + cardKT(
      `2. Các Mạch Liên Thông & Điểm Tụ Trọng Yếu${starRef(' (Xuyến Liên Ly Tâm, Bình Hoành Đồng Tổ & Điểm Dừng Kỵ)')}`,
      `<ul style="margin:4px 0;padding-left:18px">` +
      (xlLines.length ? xlLines.join('') : '<li>Các mảng biến động đứng độc lập, không kéo dây chuyền sang nhau.</li>') +
      (htPairs.length ? htPairs.join('') : '') +
      (bhLines.length ? bhLines.slice(0, 4).join('') : '<li>Không phát sinh chuỗi bù trừ phức tạp giữa các mảng.</li>') +
      (stopKyLines.length ? stopKyLines.join('') : '<li>Chưa có điểm tụ áp lực nặng dồn một chỗ: mạch vận trình lưu thông êm.</li>') +
      `</ul>`,
      `Nắm rõ những mảng liên thông và điểm tụ áp lực giúp bạn biết cần điều chỉnh đúng gốc rễ nào.`,
      'kt-ky'
    );

    return {
      title: 'Khâm Thiên Tứ Hóa (12 Cung Vị · Tính Đại Vận · Nội Tại & Đối Tác)',
      subtitle: `Can năm: ${CAN[S.yc]} · Lai Nhân: ${laiName} · Năm xem: ${S.nx}`,
      tabs: [
        ['tinhcach', '🧠 Tính cách'],
        ['taichinh', '💰 Tài chính'],
        ['congviec', '💼 Công việc sự nghiệp'],
        ['tinhcam', '💞 Tình cảm'],
        ['benhtat', '🩺 Bệnh tật'],
        ['khac', '🧩 Các vấn đề khác'],
        ['cung12', '🧭 12 cung vị'],
        ['daivan', '⏳ Tính đại vận'],
        ['tinhkhac', '⚙️ Tính toán khác']
      ],
      modules: { tinhcach, taichinh, congviec, tinhcam, benhtat, khac, cung12, daivan, tinhkhac }
    };
  }

  // ===== 6. PHAN B: MODULE MENU 11 (#xnh-wrap) =====
  const SCHOOLS = [
    { key: 'lp', label: '1. Phi Tinh Lương Phái (9. Tính Hạn: ĐV – LN – LNguyệt)' },
    { key: 'tkt', label: '2. Nam Phái TK (1. Tổng Kết Đại Vận & Tiểu Vận)' },
    { key: 'kt', label: '3. Khâm Thiên Tứ Hóa (Tính Đại Vận & Lưu Niên)' }
  ];

  let activeSchool = null;
  const xnhLpOv = { gender: '', birthYear: '' };
  let xnhTktDV = {};
  let xnhTktDY = {};
  let lastChartSig = '';
  let lastBirthBaseSig = '';

  function getBoardSignature() {
    if (typeof document === 'undefined') return '';
    const board = document.getElementById('tv-board');
    if (!board) return '';
    const cells = board.querySelectorAll('.tv-cell');
    if (cells.length !== 12) return '';

    const parts = [];
    cells.forEach(c => {
      const idx = c.getAttribute('data-idx');
      const head = (c.querySelector('.tv-c-head') || {}).textContent || '';
      const dh = (c.querySelector('.tv-c-dh') || {}).textContent || '';
      const th = (c.querySelector('.tv-c-th') || {}).textContent || '';
      const stars = [];
      c.querySelectorAll('.tv-sname').forEach(s => stars.push(s.textContent.trim()));
      parts.push(`${idx}:${head}:${dh}:${th}:${stars.join(',')}`);
    });
    const center = ((board.querySelector('.tv-center') || {}).textContent || '').replace(/\s+/g, ' ').trim();
    const bang = (document.getElementById('tv-bang-th') || {}).value || '';
    const nx = (document.getElementById('tv-view-year') || {}).value || '';
    const gender = (document.getElementById('tv-gender') || {}).value || '';
    return [center, bang, nx, gender, parts.join('|')].join('||');
  }

  function renderSchoolBodyHtml() {
    if (!activeSchool) {
      return '<div class="xnh-guide">👉 Nhấp vào một trong 3 trường phái ở trên để xem nhanh Đại Vận &amp; Tiểu Vận. Hệ thống chỉ mở 1 trường phái tại một thời điểm; nhấp lại nút đang chọn để thu gọn.</div>';
    }

    if (activeSchool === 'lp') {
      const rObj = (typeof window !== 'undefined') ? window.TV_R : null;
      if (rObj && Array.isArray(rObj.cells) && rObj.cells.length === 12) {
        return buildLuongPhaiHanHtml(rObj, xnhLpOv);
      }
      if (typeof window !== 'undefined' && typeof window.__LP_getHanReport === 'function') {
        const html = window.__LP_getHanReport({ gender: xnhLpOv.gender, birthYear: xnhLpOv.birthYear });
        return html || '<div class="xnh-guide">Đang chờ dữ liệu lá số cho Phi Tinh Lương Phái…</div>';
      }
      return '<div class="xnh-guide">Đang nạp engine Phi Tinh Lương Phái…</div>';
    }

    if (activeSchool === 'tkt') {
      if (typeof window !== 'undefined' && typeof window.__TKT_renderTongDaiVan === 'function') {
        return window.__TKT_renderTongDaiVan(xnhTktDV, xnhTktDY);
      }
      return '<div class="xnh-guide">Đang nạp engine Nam Phái TK…</div>';
    }

    if (activeSchool === 'kt') {
      const S = extractKTStateFromDOM();
      return buildKTDaiVanHtml(S);
    }

    return '';
  }

  function updateHeaderSub(wrap) {
    const sub = wrap.querySelector('.xnh-head-sub');
    if (!sub) return;
    const S = extractKTStateFromDOM();
    if (S) {
      sub.textContent = `Can năm: ${CAN[S.yc]} · Năm xem: ${S.nx} · ${S.tuoi} tuổi ÂL`;
    } else {
      sub.textContent = 'Đang chờ lá số';
    }
  }

  function renderBodyOnly() {
    const wrap = typeof document !== 'undefined' ? document.getElementById('xnh-wrap') : null;
    if (!wrap) return;

    wrap.querySelectorAll('[data-xnh-school]').forEach(btn => {
      const k = btn.getAttribute('data-xnh-school');
      btn.classList.toggle('active', k === activeSchool);
    });

    const bodyEl = wrap.querySelector('#xnh-body');
    if (bodyEl) {
      bodyEl.innerHTML = renderSchoolBodyHtml();
    }
    updateHeaderSub(wrap);
  }

  function renderWrap() {
    const wrap = typeof document !== 'undefined' ? document.getElementById('xnh-wrap') : null;
    if (!wrap) return;
    injectStyles();
    wireWrapEvents(wrap);

    if (!wrap.querySelector('#xnh-body')) {
      wrap.innerHTML = `
        <div class="xnh-head">
          <span class="xnh-head-title">12. ⚡ Xem Nhanh Đại Vận Và Tiểu Vận (3 Phái Tổng Hợp)</span>
          <span class="xnh-head-sub">Đang chờ lá số</span>
        </div>
        <div class="xnh-school-bar no-copy">
          ${SCHOOLS.map(s => `<button type="button" class="xnh-school-btn${activeSchool === s.key ? ' active' : ''}" data-xnh-school="${s.key}">${esc(s.label)}</button>`).join('')}
        </div>
        <div id="xnh-body" class="xnh-body"></div>
      `;
    }
    renderBodyOnly();
  }

  function selectSchool(school) {
    const valid = school === 'lp' || school === 'tkt' || school === 'kt';
    activeSchool = valid ? school : null;
    renderWrap();
  }

  function getActiveSchool() {
    return activeSchool;
  }

  function wireWrapEvents(wrap) {
    if (!wrap || wrap._xnhWired) return;
    wrap._xnhWired = true;

    wrap.addEventListener('click', function (e) {
      const target = e.target;
      if (!target || !target.closest) return;

      // 1) Chon 1 trong 3 truong phai (bam lai nut dang mo -> thu gon ve null)
      const schoolBtn = target.closest('[data-xnh-school]');
      if (schoolBtn) {
        const key = schoolBtn.getAttribute('data-xnh-school');
        selectSchool(activeSchool === key ? null : key);
        return;
      }

      // 2) Phi Tinh Luong Phai: mo DV moi tu dong dong DV vua mo truoc do
      const lpDvHead = target.closest('.lp-dv-head');
      if (lpDvHead) {
        const item = lpDvHead.closest('.lp-dv-item');
        const grid = wrap.querySelector('#xnh-body .lp-dv-grid');
        if (item && grid) {
          const wasOpen = item.classList.contains('open');
          grid.querySelectorAll('.lp-dv-item.open').forEach(el => {
            if (el !== item) el.classList.remove('open');
          });
          item.classList.toggle('open', !wasOpen);
        }
        return;
      }

      // 3) Phi Tinh Luong Phai: mo LN moi tu dong dong LN khac
      const lpLnHead = target.closest('.lp-ln-head');
      if (lpLnHead) {
        const item = lpLnHead.closest('.lp-ln-item');
        const list = item ? item.closest('.lp-ln-list') : null;
        if (item && list) {
          const wasOpen = item.classList.contains('open');
          list.querySelectorAll('.lp-ln-item.open').forEach(el => {
            if (el !== item) el.classList.remove('open');
          });
          item.classList.toggle('open', !wasOpen);
        }
        return;
      }

      // 4) Nam Phai TK: mo DV moi thi dong DV cu vua mo
      const tktDvBtn = target.closest('[data-dv]');
      if (tktDvBtn) {
        const key = tktDvBtn.getAttribute('data-dv');
        const wasOpen = !!xnhTktDV[key];
        xnhTktDV = {};
        xnhTktDY = {};
        if (!wasOpen) xnhTktDV[key] = true;
        renderBodyOnly();
        return;
      }

      // 5) Nam Phai TK: mo tung nam (dong nam cu)
      const tktDyBtn = target.closest('[data-dy]');
      if (tktDyBtn) {
        const key = tktDyBtn.getAttribute('data-dy');
        const wasOpen = !!xnhTktDY[key];
        xnhTktDY = {};
        if (!wasOpen) xnhTktDY[key] = true;
        renderBodyOnly();
      }
    });

    wrap.addEventListener('change', function (e) {
      const t = e.target;
      if (!t || !t.getAttribute) return;
      const role = t.getAttribute('data-xnh-lp');
      if (role === 'gender') {
        xnhLpOv.gender = t.value;
        renderBodyOnly();
      } else if (role === 'byear') {
        xnhLpOv.birthYear = t.value;
        renderBodyOnly();
      }
    });
  }

  function refresh(force, fromOpen) {
    // Lazy-render tren trang co accordion: chi dung DOM khi muc dang mo
    if (!fromOpen && typeof window !== 'undefined' && window.__VQV_isPanelClosed && window.__VQV_isPanelClosed('xnh-wrap')) {
      lastChartSig = '';
      return;
    }
    const sig = getBoardSignature();
    if (!force && sig && sig === lastChartSig) return;
    if (sig) lastChartSig = sig;
    renderWrap();
  }

  function isOverlayOnlyMutation(muts) {
    return muts.every(m => {
      if (m.type !== 'childList') return false;
      const nodes = Array.prototype.slice.call(m.addedNodes).concat(Array.prototype.slice.call(m.removedNodes));
      return nodes.length > 0 && nodes.every(n =>
        n.nodeType === 1 && (n.classList.contains('tv-tt-mid') || n.classList.contains('tv-svg-layer'))
      );
    });
  }

  function boot() {
    // Boc UI setup trong try/catch de loi DOM Muc 12 khong chan su kien xnh:ready cho Trang chu
    try {
      injectStyles();
      wireDocumentDelegation();
      if (typeof window !== 'undefined') {
        window.__VQV_PANEL_RENDERERS = window.__VQV_PANEL_RENDERERS || {};
        window.__VQV_PANEL_RENDERERS['xnh-wrap'] = function () {
          refresh(true, true);
        };
      }
      if (!(typeof window !== 'undefined' && window.__VQV_isPanelClosed && window.__VQV_isPanelClosed('xnh-wrap'))) {
        renderWrap();
      }

      const board = typeof document !== 'undefined' ? document.getElementById('tv-board') : null;
      if (board && typeof MutationObserver !== 'undefined') {
        let obsTimer = null;
        new MutationObserver(function (muts) {
          // Bo qua thay doi overlay Tuan/Triet & SVG mui ten de khong lam tut DV khi luot mobile
          if (isOverlayOnlyMutation(muts)) return;
          clearTimeout(obsTimer);
          obsTimer = setTimeout(function () { refresh(false, false); }, 60);
        }).observe(board, { childList: true });
      }

      const app = typeof document !== 'undefined' ? document.getElementById('tv-app') : null;
      if (app) {
        app.addEventListener('change', function (e) {
          const wrap = document.getElementById('xnh-wrap');
          if (wrap && wrap.contains(e.target)) return;
          setTimeout(function () { refresh(false, false); }, 60);
        });
      }

      if (typeof document !== 'undefined') {
        document.addEventListener('tv:render', function () {
          // Reset manual Lương Phái override when underlying birth chart changes
          const R = (typeof window !== 'undefined') ? window.TV_R : null;
          if (R && R.solar) {
            const bSig = [R.solar.d, R.solar.m, R.solar.y, R.solar.timeStr, R.amduong].join('|');
            if (lastBirthBaseSig && bSig !== lastBirthBaseSig) {
              xnhLpOv.gender = '';
              xnhLpOv.birthYear = '';
            }
            lastBirthBaseSig = bSig;
          }
          setTimeout(function () { refresh(false, false); }, 40);
        });
      }

      // Du phong khi #tv-board duoc lap muon luc khoi tao
      let tries = 0;
      const poll = setInterval(function () {
        tries++;
        if (typeof window !== 'undefined' && window.__VQV_isPanelClosed && window.__VQV_isPanelClosed('xnh-wrap')) {
          clearInterval(poll);
          return;
        }
        const sig = getBoardSignature();
        if (sig && sig !== lastChartSig) {
          refresh(true, false);
          clearInterval(poll);
        } else if (tries >= 30) {
          clearInterval(poll);
        }
      }, 150);
    } catch (err) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[XNH] boot UI setup warning:', err);
      }
    }

    if (typeof window !== 'undefined') {
      window.__XNH = {
        selectSchool,
        getActiveSchool,
        refresh: function () { refresh(true, true); },
        evalKTYear,
        evalThreeSchools,
        evalKTDaiVanList,
        evalAllDaiVanThreeSchools,
        buildLuongPhaiHanHtml,
        buildLuongPhaiModules,
        buildKhamThienModules
      };
      window.VQV_XNH = window.__XNH;
      window.__XNH_READY = true;
      window.dispatchEvent(new CustomEvent('xnh:ready'));
    }
  }

  if (typeof window !== 'undefined') {
    window.__XNH = {
      selectSchool,
      getActiveSchool,
      refresh: function () { refresh(true); },
      evalKTYear,
      evalThreeSchools,
      evalKTDaiVanList,
      evalAllDaiVanThreeSchools,
      buildLuongPhaiHanHtml,
      buildLuongPhaiModules,
      buildKhamThienModules
    };
    window.VQV_XNH = window.__XNH;
    window.__XNH_READY = true;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
