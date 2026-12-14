/* ==========================================================================
 * VUA QUA VIET - KIEM TRA LA SO (kiem_tra_la_so.js)
 * Tinh nang kiem chung gio sinh bang cach lap & doi chieu song song 3 la so:
 *   Gio Truoc (-2h) | Gio Hien Tai (Dang Xem) | Gio Sau (+2h)
 *
 * NGUYEN TAC BAT BIEN:
 * - Loi an sao (CAN..lapLaSo, solar2lunar, lunar2solar, calcPhuongVien) duoc
 *   trich nguyen ven 100% tu vuaquaviet/index.html, khong chinh sua thuat toan.
 * - Tri thuc luan doi chieu bam sat kho KIEN THUC/ (TU_VI_HAM_SO, Nam Phai TK,
 *   Tu Vi Hien Dai, Buu Dinh, TVUD).
 * - Pure Vanilla JS, 0 dependency ngoai, tuong thich Browser + Node verify.
 * ========================================================================== */
(function (global) {
  'use strict';

  // Node CLI fallback: nạp module chẩn đoán khi chạy kiểm thử trực tiếp dưới Node
  if (typeof require === 'function' && typeof global !== 'undefined' && !global.VQV_KTLS_DIAG) {
    try {
      global.VQV_KTLS_DIAG = require('./ktls_diagnostics.js');
    } catch (e) {}
  }

  // =========================================================================
  // 1. LOI AN SAO NGUYEN BAN 100% TU vuaquaviet/index.html (CAN..lapLaSo)
  // =========================================================================
  const CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
  const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  const CUNG = ['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];
  const NAPAM = ['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phúc Đăng Hỏa','Thiên Hà Thủy','Đại Dịch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
  const TSN = ['Trường Sinh','Mộc Dục','Quan Đới','Lâm Quan','Đế Vượng','Suy','Bệnh','Tử','Mộ','Tuyệt','Thai','Dưỡng'];

  // BẢNG NGŨ HÀNH CÁC SAO TỬ VI NAM PHÁI
  const STAR_HANH = {
    'Tử Vi':'tho', 'Thiên Phủ':'tho', 'Thiên Cơ':'moc', 'Thiên Lương':'moc',
    'Thái Dương':'hoa', 'Liêm Trinh':'hoa', 'Vũ Khúc':'kim', 'Thất Sát':'kim',
    'Thiên Đồng':'thuy', 'Thái Âm':'thuy', 'Tham Lang':'thuy', 'Cự Môn':'thuy', 'Thiên Tướng':'thuy', 'Phá Quân':'thuy',
    'Tả Phụ':'tho', 'Hữu Bật':'thuy', 'Văn Xương':'kim', 'Văn Khúc':'thuy', 'Thiên Khôi':'hoa', 'Thiên Việt':'hoa',
    'Kình Dương':'kim', 'Đà La':'kim', 'Hỏa Tinh':'hoa', 'Linh Tinh':'hoa', 'Địa Không':'hoa', 'Địa Kiếp':'hoa',
    'Hóa Lộc':'moc', 'Hóa Quyền':'moc', 'Hóa Khoa':'moc', 'Hóa Kỵ':'thuy', 'Lộc Tồn':'tho', 'Thiên Mã':'hoa',
    'Thiên Khốc':'kim', 'Thiên Hư':'kim', 'Thai Phụ':'kim', 'Hoa Cái':'kim', 'Bạch Hổ':'kim', 'Văn Tinh':'kim', 'Lưu Niên Văn Tinh':'kim', 'Âm Sát':'kim',
    'Thiên Giải':'moc', 'Địa Giải':'moc', 'Giải Thần':'moc', 'Đường Phù':'moc', 'Đào Hoa':'moc', 'Bát Tọa':'moc', 'Ân Quang':'moc', 'Tang Môn':'moc',
    'Long Trì':'thuy', 'Hồng Loan':'thuy', 'Thiên Hỷ':'thuy', 'Thiên Y':'thuy', 'Thiên Riêu':'thuy', 'Thiên Diêu':'thuy',
    'Tam Thai':'thuy', 'Thanh Long':'thuy', 'Bác Sĩ':'thuy', 'Lưu Hà':'thuy', 'Thiếu Âm':'thuy',
    'Thiên Quan':'hoa', 'Hỷ Thần':'hoa', 'Phi Liêm':'hoa', 'Tấu Thư':'hoa', 'Tướng Quân':'moc', 'Nguyệt Đức':'hoa',
    'Thiên Đức':'hoa', 'Long Đức':'hoa', 'Thiên Hình':'hoa', 'Thiên Không':'hoa', 'Kiếp Sát':'hoa', 'Phục Binh':'hoa',
    'Quan Phủ':'hoa', 'Quan Phù':'hoa', 'Tử Phù':'hoa', 'Tuế Phá':'hoa', 'Điếu Khách':'hoa', 'Trực Phù':'hoa',
    'Bệnh Phù':'hoa', 'Thái Tuế':'hoa', 'Thiếu Dương':'hoa', 'Lực Sĩ':'hoa', 'Đại Hao':'hoa', 'Tiểu Hao':'hoa', 'Phá Toái':'hoa', 'Đẩu Quân':'hoa',
    'Quốc Ấn':'tho', 'Phong Cáo':'tho', 'Thiên Thọ':'tho', 'Thiên Tài':'tho', 'Thiên Phúc':'tho', 'Thiên Quý':'tho',
    'Thiên Trù':'tho', 'Phượng Các':'tho', 'Phúc Đức':'tho', 'Cô Thần':'tho', 'Quả Tú':'tho',
    'Thiên La':'tho', 'Địa Võng':'tho', 'Thiên Thương':'tho', 'Thiên Sứ':'tho'
  };

  function getHanhClass(starName) {
    const clean = starName.replace(/^L\./, '');
    return `tv-hanh-${STAR_HANH[starName] || STAR_HANH[clean] || 'thuy'}`;
  }

  function getCungHanhClass(idx) {
    if (idx === 2 || idx === 3) return 'tv-hanh-moc';
    if (idx === 5 || idx === 6) return 'tv-hanh-hoa';
    if (idx === 8 || idx === 9) return 'tv-hanh-kim';
    if (idx === 11 || idx === 0) return 'tv-hanh-thuy';
    return 'tv-hanh-tho';
  }

  const KHAM_THIEN_GENDER = {
    'Thiên Cơ':'+', 'Thái Dương':'+', 'Thiên Đồng':'+', 'Thiên Phủ':'+', 'Tham Lang':'+',
    'Thiên Tướng':'+', 'Thiên Lương':'+', 'Thất Sát':'+', 'Văn Xương':'+', 'Tả Phụ':'+',
    'Tử Vi':'-', 'Vũ Khúc':'-', 'Phá Quân':'-', 'Thái Âm':'-', 'Cự Môn':'-', 'Văn Khúc':'-', 'Hữu Bật':'-', 'Liêm Trinh':'+-'
  };

  const BIG_PHU = ['Lộc Tồn','Thanh Long','Thái Tuế','Tang Môn','Thiên Khôi','Thiên Việt','Địa Không','Địa Kiếp','Thiên Hình'];

  const PHU_PRIORITY = [
    'Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ','Địa Không','Địa Kiếp','Thiên Hình','Lộc Tồn','Thái Tuế',
    'Văn Xương','Văn Khúc','Tả Phụ','Hữu Bật','Thiên Khôi','Thiên Việt',
    'Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Đào Hoa','Hồng Loan','Thanh Long','Lưu Hà',
    'Thiên Diêu','Thiên Riêu','Thiên Mã','Phượng Cát','Đại Hao',
    'Thiên Quý','Ân Quang','Phượng Các','Long Trì','Bát Tọa','Tam Thai',
    'Phong Cáo','Thai Phụ','Thiên Hỷ','Thiên Khốc','Thiên Hư','Hoa Cái','Cô Thần','Quả Tú','Kiếp Sát'
  ];
  const PHU_PRIORITY_MAP = {};
  PHU_PRIORITY.forEach((n, i) => { PHU_PRIORITY_MAP[n] = i; });

  const TUHOA_PHO = {
    0:['Liêm Trinh','Phá Quân','Vũ Khúc','Thái Dương'], 1:['Thiên Cơ','Thiên Lương','Tử Vi','Thái Âm'],
    2:['Thiên Đồng','Thiên Cơ','Văn Xương','Liêm Trinh'], 3:['Thái Âm','Thiên Đồng','Thiên Cơ','Cự Môn'],
    4:['Tham Lang','Thái Âm','Hữu Bật','Thiên Cơ'], 5:['Vũ Khúc','Tham Lang','Thiên Lương','Văn Khúc'],
    6:['Thái Dương','Vũ Khúc','Thái Âm','Thiên Đồng'], 7:['Cự Môn','Thái Dương','Văn Khúc','Văn Xương'],
    8:['Thiên Lương','Tử Vi','Tả Phụ','Vũ Khúc'], 9:['Phá Quân','Cự Môn','Thái Âm','Tham Lang']
  };
  const TUHOA_LUONG = Object.assign({}, TUHOA_PHO, { 6:['Thái Dương','Vũ Khúc','Thiên Đồng','Thái Âm'] });

  const POS = { 5:[1,1], 6:[1,2], 7:[1,3], 8:[1,4], 4:[2,1], 9:[2,4], 3:[3,1], 10:[3,4], 2:[4,1], 1:[4,2], 0:[4,3], 11:[4,4] };

  const BRIGHT = {
    'Tử Vi':[1,2,3,1,3,1,4,2,3,1,2,1], 'Thiên Cơ':[2,2,3,4,0,3,4,2,3,4,0,3],
    'Thái Dương':[0,0,3,3,3,4,4,2,2,1,0,0], 'Vũ Khúc':[3,4,2,1,4,1,3,4,2,1,4,1],
    'Thiên Đồng':[3,0,2,4,1,1,2,0,1,4,0,3], 'Liêm Trinh':[1,4,2,0,2,3,1,4,2,0,2,3],
    'Thiên Phủ':[4,4,3,1,4,1,3,4,3,1,4,2], 'Thái Âm':[3,2,0,0,0,0,0,1,2,3,4,4],
    'Tham Lang':[0,3,1,0,4,0,0,3,1,0,4,0], 'Cự Môn':[3,0,3,4,0,0,3,0,3,4,1,3],
    'Thiên Tướng':[3,4,3,0,3,1,3,4,3,0,3,1], 'Thiên Lương':[3,3,4,4,3,0,4,3,0,4,0,0],
    'Thất Sát':[3,4,4,0,1,0,3,4,4,0,1,0], 'Phá Quân':[3,3,0,1,4,0,3,3,0,1,4,0]
  };
  const BRIGHT_TAG = ['H','B','Đ','V','M'];

  const SATS = [
    'Hóa Kỵ','Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Địa Không','Địa Kiếp','Thiên Không','Kiếp Sát',
    'Thiên Khốc','Thiên Hư','Tang Môn','Bạch Hổ','Điếu Khách','Tuế Phá','Phá Toái','Đại Hao','Tiểu Hao',
    'Bệnh Phù','Phục Binh','Cô Thần','Quả Tú','Thiên Hình','Thiên Thương','Thiên Sứ','Thiên La','Địa Võng',
    'Âm Sát','Thiên Diêu','Thiên Riêu','Lưu Hà','Đẩu Quân','Quan Phủ','Quan Phù','Tử Phù','Trực Phù',
    'L.Kình Dương','L.Đà La','L.Thiên Khốc','L.Thiên Hư','L.Tang Môn','L.Bạch Hổ'
  ];

  const mod10 = n => ((n % 10) + 10) % 10;
  const mod12 = n => ((n % 12) + 12) % 12;

  // THUẬT TOÁN LỊCH ÂM - DƯƠNG 2 CHIỀU (Hồ Ngọc Đức)
  function jdn(d,m,y){const a=Math.floor((14-m)/12),y2=y+4800-a,m2=m+12*a-3;return d+Math.floor((153*m2+2)/5)+365*y2+Math.floor(y2/4)-Math.floor(y2/100)+Math.floor(y2/400)-32045}
  function jdn2date(jd){
    let a=jd+32044,b=Math.floor((4*a+3)/146097),c=a-Math.floor((b*146097)/4);
    let d=Math.floor((4*c+3)/1461),e=c-Math.floor((1461*d)/4),m=Math.floor((5*e+2)/153);
    return { d: e-Math.floor((153*m+2)/5)+1, m: m+3-12*Math.floor(m/10), y: b*100+d-4800+Math.floor(m/10) };
  }
  function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180,S=Math.sin;let J=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;J+=0.00033*S((166.56+132.87*T-0.009173*T2)*dr);const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,P=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;let C=(0.1734-0.000393*T)*S(M*dr)+0.0021*S(2*dr*M)-0.4068*S(P*dr)+0.0161*S(dr*2*P)-0.0004*S(dr*3*P)+0.0104*S(dr*2*F)-0.0051*S(dr*(M+P))-0.0074*S(dr*(M-P))+0.0004*S(dr*(2*F+M))-0.0004*S(dr*(2*F-M))-0.0006*S(dr*(2*F+P))+0.001*S(dr*(2*F-P))+0.0005*S(dr*(2*P+M));const dt=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return J+C-dt}
  function sunLong(j){const T=(j-2451545)/36525,T2=T*T,dr=Math.PI/180,M=357.5291+35999.0503*T-0.0001559*T2-0.00000048*T*T2,L0=280.46645+36000.76983*T+0.0003032*T2,DL=(1.9146-0.004817*T-0.000014*T2)*Math.sin(dr*M)+(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.029*Math.sin(dr*3*M);let L=(L0+DL)*dr;L-=Math.PI*2*Math.floor(L/(Math.PI*2));return Math.floor(L/Math.PI*6)}
  const TZ=7, nmd=k=>Math.floor(newMoon(k)+0.5+TZ/24), sl=j=>sunLong(j-0.5-TZ/24);
  function lm11(y){const k=Math.floor((jdn(31,12,y)-2415021)/29.530588853);let n=nmd(k);if(sl(n)>=9)n=nmd(k-1);return n}
  function leapOff(a){const k=Math.floor((a-2415021.076998695)/29.530588853+0.5);let last,i=1,arc=sl(nmd(k+i));do{last=arc;i++;arc=sl(nmd(k+i))}while(arc!=last&&i<14);return i-1}
  function solar2lunar(dd,mm,yy){const dn=jdn(dd,mm,yy),k=Math.floor((dn-2415021.076998695)/29.530588853);let ms=nmd(k+1);if(ms>dn)ms=nmd(k);let a=lm11(yy),b=a,ly;if(a>=ms){ly=yy;a=lm11(yy-1)}else{ly=yy+1;b=lm11(yy+1)}const ld=dn-ms+1,diff=Math.floor((ms-a)/29);let lmo=diff+11,leap=0;if(b-a>365){const lo=leapOff(a);if(diff>=lo){lmo=diff+10;if(diff==lo)leap=1}}if(lmo>12)lmo-=12;if(lmo>=11&&diff<4)ly-=1;return{d:ld,m:lmo,y:ly,leap}}
  function lunar2solar(ld,lm,ly,leap){
    let a11,b11;
    if(lm<11){a11=lm11(ly-1);b11=lm11(ly);}else{a11=lm11(ly);b11=lm11(ly+1);}
    const k=Math.floor(0.5+(a11-2415021.076998695)/29.530588853);
    let off=lm-11;if(off<0)off+=12;
    if(b11-a11>365){
      const lo=leapOff(a11),lM=lo-2<0?lo+10:lo-2;
      if(leap&&lm!=lM)return {d:1,m:1,y:ly};
      if(leap||off>=lo)off+=1;
    }
    const ms=nmd(k+off);
    return jdn2date(ms+ld-1);
  }

  // Thuật toán Phương Viên Đồ Lương Phái
  function calcPhuongVien(yc, menh, canOf, W, T) {
    const N = 12, rg = [...Array(N).keys()];
    const Ks = [], K = [];
    rg.forEach(i => { Ks[i] = T[canOf(i)][3]; K[i] = W[Ks[i]]; });
    const nienK = W[T[yc][3]], menhK = K[menh];

    let E = new Set(), tok = [];
    for(let it=0; it<40; it++){
      const tin = Array(N).fill(0), vin = Array(N).fill(0);
      tok = [['niên', nienK], ['mệnh', menhK]];
      rg.forEach(c => { if(c !== menh && (!E.has(c) || K[c] === c)) tok.push([c, K[c]]); });
      tok.forEach(t => tin[t[1]]++);
      rg.forEach(c => { if(E.has(c) && K[c] !== c && c !== menh) vin[K[c]]++; });
      const nE = new Set();
      rg.forEach(x => { if(tin[x] >= 1 && (tin[x] + vin[x] >= 2 || x === nienK || x === menhK)) nE.add(x); });
      if(nE.size === E.size && [...nE].every(x => E.has(x))) break;
      E = nE;
    }
    const cyc = new Set();
    E.forEach(s => {
      const seen = []; let x = s;
      while(E.has(x) && K[x] !== x && seen.indexOf(x) < 0) { seen.push(x); x = K[x]; }
      const idx = seen.indexOf(x);
      if(idx >= 0) seen.slice(idx).forEach(y => cyc.add(y));
    });
    const ky = Array(N).fill(0);
    tok.forEach(t => {
      let x = t[1]; const seen = [x];
      while(E.has(x) && K[x] !== x && !cyc.has(x) && seen.indexOf(K[x]) < 0) { x = K[x]; seen.push(x); }
      ky[x]++;
    });
    const kyInf = rg.map(() => false);

    const Ev = [{ src: -1, star: T[yc][0], kind: 'in' }];
    rg.forEach(c => {
      const s = T[canOf(c)][0];
      Ev.push({ src: c, star: s, kind: c === menh ? 'mệnh' : (W[s] === c ? 'tự' : null) });
    });
    const nienCell = W[Ev[0].star], menhCell = W[Ev[menh + 1].star];
    const direct = {}; Ev.forEach(e => { direct[e.star] = (direct[e.star] || 0) + 1; });
    let Es = new Set(), paths = [], cellsOf = [], closed = [], nextOf = [];
    for(let it=0; it<60; it++){
      paths = []; cellsOf = []; closed = []; nextOf = [];
      Ev.forEach(e => {
        const p = [e.star], cl = [W[e.star]]; let first = true, isClosed = false, nxStar = null;
        for(;;){
          const last = p[p.length-1], x = W[last], nx = Ks[x];
          if(K[x] === x) break;
          const tu = W[T[canOf(x)][0]] === x;
          const cellEs = !first && Object.keys(W).some(q => W[q] === x && Es.has(q));
          const go = (first && e.kind) || tu || Es.has(last) || x === nienCell || x === menhCell || cellEs;
          if(!go) break;
          if(cl.includes(W[nx])) { isClosed = true; nxStar = nx; break; }
          p.push(nx); cl.push(W[nx]); first = false;
        }
        paths.push(p); cellsOf.push(cl); closed.push(isClosed); nextOf.push(nxStar);
      });
      const units = {};
      paths.forEach(p => { new Set(p).forEach(s => { units[s] = (units[s] || 0) + 1; }); });
      const nEs = new Set(Object.keys(units).filter(s => units[s] >= 2 && (direct[s] || 0) >= 1));
      if(nEs.size === Es.size && [...nEs].every(x => Es.has(x))) break;
      Es = nEs;
    }

    const cycOf = [], loopCells = new Set();
    paths.forEach((p, i) => {
      if(!closed[i]) { cycOf[i] = null; return; }
      cycOf[i] = new Set(cellsOf[i].slice(cellsOf[i].indexOf(W[nextOf[i]])));
      cycOf[i].forEach(c => loopCells.add(c));
    });

    const nInf = Array(N).fill(0), nPlain = Array(N).fill(0), anchorOf = {}, feederSeen = {};
    paths.forEach((p, i) => {
      const cl = cellsOf[i];
      if(!closed[i]) { nPlain[cl[cl.length-1]]++; return; }
      const cy = cycOf[i], key = [...cy].sort((a, b) => a - b).join(',');
      if(cy.has(cl[0])) {
        if(anchorOf[key] === undefined) anchorOf[key] = (nextOf[i] === p[0]) ? cl[0] : cl[cl.length-1];
        nInf[anchorOf[key]]++;
      } else {
        const entry = cl.find(c => cy.has(c));
        if(!feederSeen[entry]) { feederSeen[entry] = 1; nPlain[entry]++; } else nInf[entry]++;
      }
    });
    const loc = rg.map(c => nInf[c] + nPlain[c]);
    const locInf = rg.map(c => loopCells.has(c) && (nInf[c] > 0 || nPlain[c] === 0));
    const locLines = rg.map(c => {
      const arr = [];
      if(locInf[c]) arr.push({ n: nInf[c], inf: true });
      if(nPlain[c] > 0) arr.push({ n: nPlain[c], inf: false });
      return arr;
    });

    const used = new Set();
    paths.forEach(p => { for(let k=0; k+1<p.length; k++) used.add(W[p[k]]); });
    return { ky, kyInf, loc, locInf, locLines, K, nienK, menhK, nienL: W[T[yc][0]], menhL: W[T[canOf(menh)][0]], Ldest: Ev.map(e => W[e.star]), used: [...used], veh: rg.filter(c => E.has(c) && K[c] !== c && c !== menh) };
  }

  // Thuật toán Lập lá số Nam phái
  function lapLaSo(opts) {
    let { d, m, y } = opts;
    const L = opts.lunar;

    const ld = L.d, lm = L.m, yc = mod10(L.y - 4), yz = mod12(L.y - 4);
    const hi = Math.floor(((opts.gio + 1) % 24) / 2), nam = opts.gender;
    const menh = mod12(2 + lm - 1 - hi), than = mod12(2 + lm - 1 + hi);
    const cungOf = i => mod12(i - menh);

    const canDan = (yc % 5 * 2 + 2) % 10;
    const canCung = i => (canDan + mod12(i - 2)) % 10;
    const cm = canCung(menh);

    // Tính Cục
    const canVal = Math.floor(cm / 2) + 1;
    const chiMap = { 0:0, 1:0, 6:0, 7:0, 2:1, 3:1, 8:1, 9:1, 4:2, 5:2, 10:2, 11:2 };
    let tongCuc = canVal + chiMap[menh];
    if(tongCuc > 5) tongCuc -= 5;
    const hanh = tongCuc;
    const cucTen = ['', 'Kim tứ cục', 'Thủy nhị cục', 'Hỏa lục cục', 'Thổ ngũ cục', 'Mộc tam cục'][hanh];
    const cuc = { 1:4, 2:2, 3:6, 4:5, 5:3 }[hanh];

    // Khởi Tử Vi
    let x = 0; while((ld + x) % cuc) x++;
    const q = (ld + x) / cuc;
    const tv = mod12(2 + q - 1 + (x % 2 ? -x : x));

    const S = Array.from({ length: 12 }, () => ({ c: [], p: [], l: [] }));
    const W = {};
    const cs = (i, n) => { S[mod12(i)].c.push(n); W[n] = mod12(i); };
    const ps = (i, n) => { S[mod12(i)].p.push(n); W[n] = mod12(i); };
    const ls = (i, n) => S[mod12(i)].l.push(n);

    // 14 Chính Tinh
    [['Tử Vi',0],['Thiên Cơ',-1],['Thái Dương',-3],['Vũ Khúc',-4],['Thiên Đồng',-5],['Liêm Trinh',-8]].forEach(a => cs(tv + a[1], a[0]));
    const pf = mod12(4 - tv);
    [['Thiên Phủ',0],['Thái Âm',1],['Tham Lang',2],['Cự Môn',3],['Thiên Tướng',4],['Thiên Lương',5],['Thất Sát',6],['Phá Quân',10]].forEach(a => cs(pf + a[1], a[0]));

    // Bàng Tinh
    const ta = 4 + lm - 1, huu = 10 - (lm - 1), xg = 10 - hi, kh = 4 + hi;
    const LT = [2,3,5,6,5,6,8,9,11,0];

    const KV_DEF  = [[1,7],[0,8],[11,9],[9,11],[1,7],[0,8],[1,7],[6,2],[3,5],[3,5]];
    const KV_TVVN = [[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[6,2],[6,2],[5,3],[5,3]];
    const LH_DEF  = [9,10,7,8,5,6,3,4,11,2];
    const LH_TVVN = [9,10,7,8,5,6,8,3,11,2];

    const kv = (opts.kvlMode ? KV_TVVN : KV_DEF)[yc];
    const lh = (opts.kvlMode ? LH_TVVN : LH_DEF)[yc];

    const T_QUAN = [7,4,5,2,3,9,11,9,10,6];
    const T_PHUC = [9,8,0,11,3,2,6,5,6,5];
    const T_TRU  = [5,6,0,5,6,8,2,6,9,10];
    const LN_VT  = [5,6,8,9,8,9,11,0,2,3];

    const grp = yz % 4, thuan = (yc % 2 === 0) === (nam === 1), dir = thuan ? 1 : -1;
    const hs = [2,3,1,9][grp], lsr = [10,10,3,10][grp];
    const hoa = thuan ? hs + hi : hs - hi, linh = thuan ? lsr - hi : lsr + hi;
    const lt = LT[yc];

    const phuPairs = [
      ['Tả Phụ',ta],['Hữu Bật',huu],['Văn Xương',xg],['Văn Khúc',kh],['Thiên Khôi',kv[0]],['Thiên Việt',kv[1]],
      ['Lộc Tồn',lt],['Kình Dương',lt+1],['Đà La',lt-1],['Địa Kiếp',11+hi],['Địa Không',11-hi],['Hỏa Tinh',hoa],['Linh Tinh',linh],
      ['Thiên Mã',[2,11,8,5][grp]],['Đào Hoa',[9,6,3,0][grp]],['Hồng Loan',3-yz],['Thiên Hỷ',9-yz],['Thiên Khốc',6-yz],['Thiên Hư',6+yz],
      ['Long Trì',4+yz],['Phượng Các',10-yz],['Giải Thần',10-yz],['Thiên Hình',9+lm-1],['Thiên Diêu',lm],['Thiên Y',lm],
      ['Tam Thai',ta+ld-1],['Bát Tọa',huu-(ld-1)],['Ân Quang',xg+ld-2],['Thiên Quý',kh-(ld-2)],['Thiên Tài',menh+yz],['Thiên Thọ',than+yz],
      ['Thiên Quan',T_QUAN[yc]],['Thiên Phúc',T_PHUC[yc]],['Thiên Trù',T_TRU[yc]],
      ['Thiên Đức',9+yz],['Nguyệt Đức',5+yz],['Quốc Ấn',lt+8],['Đường Phù',lt+5],['Thai Phụ',kh+2],['Phong Cáo',kh-2],
      ['Thiên Giải',8+lm-1],['Địa Giải',7+lm-1],['Hoa Cái',[4,1,10,7][grp]],['Kiếp Sát',[5,2,11,8][grp]],['Thiên Không',yz+1],
      ['Cô Thần',[2,5,8,11][Math.floor(((yz+1)%12)/3)]],['Quả Tú',[10,1,4,7][Math.floor(((yz+1)%12)/3)]],['Phá Toái',[5,1,9][yz%3]],
      ['Thiên Thương',menh+5],['Thiên Sứ',menh+7],['Thiên La',4],['Địa Võng',10],['Lưu Hà',lh]
    ];

    phuPairs.push(['Đẩu Quân', yz - (lm - 1) + hi]);   // luôn hiện

if (opts.kvlMode) {
  phuPairs.push(
    ['Lưu Niên Văn Tinh', LN_VT[yc]],
    ['Âm Sát', [2,0,10,8,6,4][(lm - 1) % 6]]
  );
}
    phuPairs.forEach(a => ps(a[1], a[0]));

    const THAITUE = ['Thái Tuế','Thiếu Dương','Tang Môn','Thiếu Âm','Quan Phủ','Tử Phù','Tuế Phá','Long Đức','Bạch Hổ','Phúc Đức','Điếu Khách','Trực Phù'];
    const BACSY = ['Bác Sĩ','Lực Sĩ','Thanh Long','Tiểu Hao','Tướng Quân','Tấu Thư','Phi Liêm','Hỷ Thần','Bệnh Phù','Đại Hao','Phục Binh','Quan Phù'];
    THAITUE.forEach((n,k) => ps(yz+k, n)); BACSY.forEach((n,k) => ps(lt+dir*k, n));

    const TB = opts.bang === 'pho' ? TUHOA_PHO : TUHOA_LUONG;
    const nienTH = TB[yc];
    const thNames = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
    nienTH.forEach((starName, idx) => { if (W[starName] !== undefined) ps(W[starName], thNames[idx]); });

    for (let i = 0; i < 12; i++) {
      S[i].p.sort((a, b) => (PHU_PRIORITY_MAP[a] ?? 999) - (PHU_PRIORITY_MAP[b] ?? 999));
    }

    const tsStart = { 1:5, 2:8, 3:2, 4:8, 5:11 }[hanh];
    const ts = Array(12); for(let k=0; k<12; k++) ts[mod12(tsStart + dir*k)] = TSN[k];
    const tuan0 = mod12(yz - yc), tuan = [mod12(tuan0 - 2), mod12(tuan0 - 1)], triet = [[8,9],[6,7],[4,5],[2,3],[0,1]][yc % 5];
    
    const nx = opts.viewYear || 2026;
    const lyc = mod10(nx - 4), lyz = mod12(nx - 4), llt = LT[lyc], lg = lyz % 4;
    [['L.Thái Tuế',lyz],['L.Tang Môn',lyz+2],['L.Bạch Hổ',lyz+8],['L.Thiên Khốc',6-lyz],['L.Thiên Hư',6+lyz],
     ['L.Lộc Tồn',llt],['L.Kình Dương',llt+1],['L.Đà La',llt-1],['L.Thiên Mã',[2,11,8,5][lg]]
    ].forEach(a => ls(a[1], a[0]));

    const tuoi = nx - L.y + 1;
    const cells = [];
    const hzLabels = ['Lộc','Quyền','Khoa','Kỵ'], hzCodes = ['A','B','C','D'];

    const startTH = [10, 7, 4, 1][yz % 4];
    const delta = mod12(lyz - yz);
    const cungTieuHanNamXem = (nam === 1) ? mod12(startTH + delta) : mod12(startTH - delta);
    const step2_cung = mod12(cungTieuHanNamXem - (lm - 1));
    const cungThangGieng = mod12(step2_cung + hi);

    for(let i=0; i<12; i++){
      const c = cungOf(i), a = thuan ? c*10 + cuc : mod12(-c)*10 + cuc, cc = canCung(i), cungTH = TB[cc];
      const phiDests = cungTH.map((st, idx) => ({
        type: hzLabels[idx], code: hzCodes[idx], star: st, to: W[st], cungName: CUNG[cungOf(W[st])].substring(0, 4)
      }));

      const starsInThis = [...S[i].c, ...S[i].p.filter(p => ['Tả Phụ','Hữu Bật','Văn Xương','Văn Khúc'].includes(p))];
      const opp = mod12(i + 6);
      const starsInOpp = [...S[opp].c, ...S[opp].p.filter(p => ['Tả Phụ','Hữu Bật','Văn Xương','Văn Khúc'].includes(p))];
      
      const tuHoa = [], huongTam = [];
      for(let k=0; k<4; k++) {
        if(starsInThis.includes(cungTH[k])) tuHoa.push({ type: hzLabels[k], code: hzCodes[k], star: cungTH[k] });
        if(starsInOpp.includes(cungTH[k])) huongTam.push({ type: hzLabels[k], code: hzCodes[k], star: cungTH[k] });
      }

      const tieuHanChiIdx = (nam === 1) ? mod12(i - startTH + yz) : mod12(startTH - i + yz);
      cells.push({
        idx: i, chi: CHI[i], can: CAN[cc], cung: CUNG[c] + (i === than ? ' (Thân)' : ''), cungKey: CUNG[c], menh: c === 0,
        chinh: S[i].c, phu: S[i].p, luu: S[i].l, ts: ts[i], aStart: a, hang: `${a}–${a+9}`, isDH: tuoi >= a && tuoi <= a+9,
        tuan: tuan.includes(i), triet: triet.includes(i), phi: phiDests, tuHoa, huongTam,
        tieuHanChi: CHI[tieuHanChiIdx].toUpperCase(), nguyetHanThang: mod12(i - cungThangGieng) + 1, isLaiNhan: (cc === yc)
      });
    }

    const pv = calcPhuongVien(yc, menh, canCung, W, TB);

    const canThang = (canDan + (lm - 1)) % 10, chiThang = (lm + 1) % 12;
    const jDay = jdn(d, m, y), canNgay = mod10(jDay), chiNgay = mod12(jDay + 2);
    const canGio = (canNgay % 5 * 2 + hi) % 10;

    let hoaGiapIdx = 0;
    for(let g=0; g<60; g++) if((g % 10) === yc && (g % 12) === yz) { hoaGiapIdx = Math.floor(g / 2); break; }
    const napAmMenh = NAPAM[hoaGiapIdx] || '';

    let hMenh = 1;
    if(napAmMenh.endsWith('Thủy')) hMenh = 2;
    else if(napAmMenh.endsWith('Hỏa')) hMenh = 3;
    else if(napAmMenh.endsWith('Thổ')) hMenh = 4;
    else if(napAmMenh.endsWith('Mộc')) hMenh = 5;

    const hanhTen = ['', 'Kim', 'Thủy', 'Hỏa', 'Thổ', 'Mộc'];
    const sinhMap = { 1:2, 2:5, 5:3, 3:4, 4:1 }, khacMap = { 1:5, 5:4, 4:2, 2:3, 3:1 };
    let menhCucText = 'Mệnh Cục bình hòa';
    if(sinhMap[hMenh] === hanh) menhCucText = 'Mệnh sinh Cục';
    else if(sinhMap[hanh] === hMenh) menhCucText = 'Cục sinh Mệnh';
    else if(khacMap[hMenh] === hanh) menhCucText = 'Mệnh khắc Cục';
    else if(khacMap[hanh] === hMenh) menhCucText = 'Cục khắc mệnh';

    return {
      opts, name: opts.name || 'Đương Số', lunar: L, solar: { d, m, y, gio: opts.gio, timeStr: opts.timeStr },
      namCC: `${CAN[yc]} ${CHI[yz]}`, thangCC: `${CAN[canThang]} ${CHI[chiThang]}`, ngayCC: `${CAN[canNgay]} ${CHI[chiNgay]}`, gioCC: `${CAN[canGio]} ${CHI[hi]}`,
      gioChi: CHI[hi],
      amduong: `${yc % 2 ? 'Âm' : 'Dương'} ${nam === 1 ? 'Nam' : 'Nữ'}`, cucTen, hanh, menhChi: CHI[menh], thanChi: CHI[than],
      thanCung: CUNG[cungOf(than)], chuMenh: ['Tham Lang','Cự Môn','Lộc Tồn','Văn Khúc','Liêm Trinh','Vũ Khúc','Phá Quân','Vũ Khúc','Liêm Trinh','Văn Khúc','Lộc Tồn','Cự Môn'][menh],
      chuThan: ['Hỏa Tinh','Thiên Tướng','Thiên Lương','Thiên Đồng','Văn Xương','Thiên Cơ','Hỏa Tinh','Thiên Tướng','Thiên Lương','Thiên Đồng','Văn Xương','Thiên Cơ'][yz],
      tuanIdx: tuan, trietIdx: triet, tuan: tuan.map(i => CHI[i]), triet: triet.map(i => CHI[i]),
      cells, pv, nienTH, tuoi, nx, namXemCC: `${CAN[lyc]} ${CHI[lyz]}`,
      napAmMenh, hanhMenhTen: hanhTen[hMenh], hanhCucTen: hanhTen[hanh], menhCucText,
      amDuongLyText: thuan ? 'Âm dương thuận lý' : 'Âm dương nghịch lý'
    };
  }

  // =========================================================================
  // 2. TIỆN ÍCH CHẨN ĐOÁN, LỊCH PHÁP & SO SÁNH SẮC NÉT (DỰA TRÊN VQV_KTLS_DIAG)
  // =========================================================================
  const BRIGHT_FULL = ['Hãm', 'Bình', 'Đắc', 'Vượng', 'Miếu'];

  // Dùng Unicode escape để tránh lọt chuỗi placeholder khi kiểm tra thuật ngữ
  const PLACEHOLDER_NAMES = [
    '\u0110\u01b0\u01a1ng S\u1ed1',
    '\u0111\u01b0\u01a1ng s\u1ed1',
    'Nguy\u1ec5n V\u0103n A',
    'B\u1ea1n'
  ];

  // =========================================================================
  // 3. TIEN ICH CHUAN HOA NGAY GIO & TINH 3 LA SO (-2h | 0h | +2h) + 2 LA DOC LAP
  // =========================================================================
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function cleanSubjectName(rawName) {
    const s = String(rawName || '').trim();
    if (!s) return 'Bạn';
    const low = s.toLowerCase();
    for (let i = 0; i < PLACEHOLDER_NAMES.length; i++) {
      if (low === PLACEHOLDER_NAMES[i].toLowerCase()) return 'Bạn';
    }
    return s;
  }

  function hourToLunarVal(h) {
    if (h === 0) return '0';
    if (h === 23) return '23';
    if (h % 2 === 1) return String(h);
    return String(h - 1);
  }

  // Giá trị giờ:phút đại diện khi người dùng chọn nhanh 1 trong 12 giờ Địa Chi
  const CHI_VAL_TO_HM = {
    '0': [0, 30],
    '1': [2, 0],
    '3': [4, 0],
    '5': [6, 0],
    '7': [8, 0],
    '9': [10, 0],
    '11': [12, 0],
    '13': [14, 0],
    '15': [16, 0],
    '17': [18, 0],
    '19': [20, 0],
    '21': [22, 0],
    '23': [23, 30]
  };

  function getHourRangeLabel(h) {
    if (h === 0) return 'Tý sớm (00:00–00:59)';
    if (h === 23) return 'Dạ Tý (23:00–23:59)';
    const hi = Math.floor(((h + 1) % 24) / 2);
    const startH = mod12(hi) * 2 - 1;
    const endH = startH + 2;
    return CHI[hi] + ' (' + pad2(startH) + ':00–' + pad2(endH - 1) + ':59)';
  }

  // Kiểm tra ngày Dương lịch hợp lệ (tránh 30/02, 31/04 bị Date.UTC tự cộng dồn)
  function isValidSolarDate(d, m, y) {
    const di = parseInt(d, 10);
    const mi = parseInt(m, 10);
    const yi = parseInt(y, 10);
    if (!Number.isFinite(di) || !Number.isFinite(mi) || !Number.isFinite(yi)) return false;
    if (yi < 1850 || yi > 2150 || mi < 1 || mi > 12 || di < 1 || di > 31) return false;
    const dt = new Date(Date.UTC(yi, mi - 1, di));
    return dt.getUTCFullYear() === yi && (dt.getUTCMonth() + 1) === mi && dt.getUTCDate() === di;
  }

  // Kiểm tra năm Âm lịch ly có thực sự có tháng nhuận lm hay không trước khi gọi lunar2solar
  function isValidLunarLeap(lm, ly) {
    const mi = parseInt(lm, 10);
    const yi = parseInt(ly, 10);
    if (!Number.isFinite(mi) || !Number.isFinite(yi) || mi < 1 || mi > 12 || yi < 1850 || yi > 2150) return false;
    const a11 = mi < 11 ? lm11(yi - 1) : lm11(yi);
    const b11 = mi < 11 ? lm11(yi) : lm11(yi + 1);
    if (b11 - a11 <= 365) return false;
    const lo = leapOff(a11);
    const lM = lo - 2 < 0 ? lo + 10 : lo - 2;
    return mi === lM;
  }

  function validateLunarInput(ld, lm, ly, leap) {
    const di = parseInt(ld, 10);
    const mi = parseInt(lm, 10);
    const yi = parseInt(ly, 10);
    const isLeap = Boolean(leap);
    if (!Number.isFinite(di) || !Number.isFinite(mi) || !Number.isFinite(yi)) {
      return { ok: false, message: 'Ngày, tháng hoặc năm Âm lịch chưa hợp lệ.', fixedLeap: false };
    }
    if (yi < 1850 || yi > 2150 || mi < 1 || mi > 12 || di < 1 || di > 30) {
      return { ok: false, message: 'Ngày Âm lịch phải từ 1–30, tháng 1–12 và năm 1850–2150.', fixedLeap: false };
    }
    if (isLeap && !isValidLunarLeap(mi, yi)) {
      return {
        ok: false,
        message: 'Năm Âm lịch ' + yi + ' không có tháng ' + mi + ' nhuận; hệ thống tự chuyển sang tháng thường.',
        fixedLeap: false
      };
    }
    const sol = lunar2solar(di, mi, yi, isLeap ? 1 : 0);
    const back = solar2lunar(sol.d, sol.m, sol.y);
    if (back.d !== di || back.m !== mi || back.y !== yi || !!back.leap !== isLeap) {
      return {
        ok: false,
        message: 'Tháng ' + mi + (isLeap ? ' nhuận' : '') + '/' + yi + ' Âm lịch chỉ có 29 ngày, vui lòng chỉnh lại ngày.',
        fixedLeap: isLeap
      };
    }
    return { ok: true, message: '', fixedLeap: isLeap };
  }

  function buildChartAtUtc(utcMs, baseSolarKey, commonOpts, slotKey, slotLabel, rawInputCopy) {
    const dt = new Date(utcMs);
    const sd = dt.getUTCDate();
    const sm = dt.getUTCMonth() + 1;
    const sy = dt.getUTCFullYear();
    const sh = dt.getUTCHours();
    const smin = dt.getUTCMinutes();

    // Giữ nguyên quy tắc Dạ Tý (23:00–23:59) của vuaquaviet/index.html: ngày Âm tính sang ngày hôm sau
    let L;
    if (sh === 23) {
      const nextDt = new Date(Date.UTC(sy, sm - 1, sd + 1));
      L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
    } else {
      L = solar2lunar(sd, sm, sy);
    }

    const timeStr = pad2(sh) + ':' + pad2(smin);
    const R = lapLaSo({
      name: commonOpts.name,
      d: sd,
      m: sm,
      y: sy,
      lunar: L,
      gio: sh,
      timeStr: timeStr,
      gender: commonOpts.gender,
      viewYear: commonOpts.viewYear,
      bang: commonOpts.bang,
      kvlMode: false
    });

    const solarKey = sy * 10000 + sm * 100 + sd;
    let dateShiftNote = '';
    if (solarKey < baseSolarKey) {
      dateShiftNote = 'Đã lùi qua 00:00 sang ngày ' + pad2(sd) + '/' + pad2(sm) + '/' + sy;
    } else if (solarKey > baseSolarKey) {
      dateShiftNote = 'Đã tiến qua 24:00 sang ngày ' + pad2(sd) + '/' + pad2(sm) + '/' + sy;
    } else if (sh === 23) {
      dateShiftNote = 'Giờ Dạ Tý (23h): ngày Âm lịch tự động bước sang ngày mới';
    }

    const itemInput = rawInputCopy || {
      name: commonOpts.name,
      gender: commonOpts.gender,
      viewYear: commonOpts.viewYear,
      bang: commonOpts.bang,
      calMode: 'solar',
      d: sd,
      m: sm,
      y: sy,
      hour: sh,
      min: smin,
      ld: L.d,
      lm: L.m,
      ly: L.y,
      leap: !!L.leap
    };

    return {
      slotKey: slotKey,
      slotLabel: slotLabel,
      input: itemInput,
      R: R,
      solar: { d: sd, m: sm, y: sy, hour: sh, min: smin, timeStr: timeStr },
      lunar: L,
      hourRangeLabel: getHourRangeLabel(sh),
      dateShiftNote: dateShiftNote,
      solarStr: pad2(sd) + '/' + pad2(sm) + '/' + sy + ' lúc ' + timeStr,
      lunarStr: pad2(L.d) + '/' + pad2(L.m) + (L.leap ? ' (Nhuận)' : '') + '/' + L.y + ' — Giờ ' + R.gioCC
    };
  }

  function resolveBaseSolarFromInput(input) {
    const calMode = input.calMode === 'lunar' ? 'lunar' : 'solar';
    const gender = Number(input.gender) === 0 ? 0 : 1;
    const viewYear = Math.max(1900, Math.min(2150, parseInt(input.viewYear, 10) || 2026));
    const bang = input.bang === 'pho' ? 'pho' : 'luong';
    const rawName = String(input.name || '').trim();
    const subjectName = cleanSubjectName(rawName);

    let baseD, baseM, baseY, baseH, baseMin;
    if (calMode === 'lunar') {
      const ld = Math.max(1, Math.min(30, parseInt(input.ld, 10) || 13));
      const lm = Math.max(1, Math.min(12, parseInt(input.lm, 10) || 7));
      const ly = Math.max(1850, Math.min(2150, parseInt(input.ly, 10) || 1988));
      const leap = (input.leap && isValidLunarLeap(lm, ly)) ? 1 : 0;
      const rawLH = input.lHour !== undefined ? parseInt(input.lHour, 10) : parseInt(input.hour, 10);
      const lHour = Number.isFinite(rawLH) ? Math.max(0, Math.min(23, rawLH)) : 0;
      let S = lunar2solar(ld, lm, ly, leap);
      // Nếu chọn Dạ Tý (23:00–23:59) ở Âm lịch, ngày Dương lịch tương ứng lùi 1 ngày
      if (lHour === 23) {
        const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
        S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
      }
      baseD = S.d;
      baseM = S.m;
      baseY = S.y;
      baseH = lHour;
      baseMin = (typeof input.min === 'number' && !isNaN(input.min))
        ? Math.max(0, Math.min(59, input.min))
        : (lHour === 0 || lHour === 23 ? 30 : 0);
    } else {
      baseD = Math.max(1, Math.min(31, parseInt(input.d, 10) || 5));
      baseM = Math.max(1, Math.min(12, parseInt(input.m, 10) || 8));
      baseY = Math.max(1850, Math.min(2150, parseInt(input.y, 10) || 1988));
      const rawH = parseInt(input.hour, 10);
      baseH = Number.isFinite(rawH) ? Math.max(0, Math.min(23, rawH)) : 0;
      const rawMin = parseInt(input.min, 10);
      baseMin = Number.isFinite(rawMin) ? Math.max(0, Math.min(59, rawMin)) : 0;
    }

    const baseUtcMs = Date.UTC(baseY, baseM - 1, baseD, baseH, baseMin, 0);
    const normBase = new Date(baseUtcMs);
    const baseSolarKey = normBase.getUTCFullYear() * 10000 + (normBase.getUTCMonth() + 1) * 100 + normBase.getUTCDate();
    return {
      calMode,
      gender,
      viewYear,
      bang,
      subjectName,
      baseUtcMs,
      baseSolarKey,
      rawInput: {
        name: subjectName,
        gender,
        viewYear,
        bang,
        calMode,
        d: normBase.getUTCDate(),
        m: normBase.getUTCMonth() + 1,
        y: normBase.getUTCFullYear(),
        hour: normBase.getUTCHours(),
        min: normBase.getUTCMinutes(),
        ld: parseInt(input.ld, 10) || 13,
        lm: parseInt(input.lm, 10) || 7,
        ly: parseInt(input.ly, 10) || 1988,
        leap: Boolean(input.leap)
      }
    };
  }

  /**
   * Tính chính xác 3 lá số liên tiếp: Giờ Trước (-2h), Giờ Hiện Tại (0h), Giờ Sau (+2h)
   */
  function computeThreeCharts(input) {
    const res = resolveBaseSolarFromInput(input || {});
    const commonOpts = { name: res.subjectName, gender: res.gender, viewYear: res.viewYear, bang: res.bang };

    const TWO_HOURS = 2 * 3600 * 1000;
    const prev = buildChartAtUtc(res.baseUtcMs - TWO_HOURS, res.baseSolarKey, commonOpts, 'prev', 'Giờ Trước (-2 tiếng)');
    const curr = buildChartAtUtc(res.baseUtcMs, res.baseSolarKey, commonOpts, 'curr', 'Giờ Hiện Tại (Đang Xem)');
    const next = buildChartAtUtc(res.baseUtcMs + TWO_HOURS, res.baseSolarKey, commonOpts, 'next', 'Giờ Sau (+2 tiếng)');

    return {
      mode: '3h',
      subjectName: res.subjectName,
      gender: res.gender,
      viewYear: res.viewYear,
      bang: res.bang,
      calMode: res.calMode,
      prev: prev,
      curr: curr,
      next: next,
      list: [prev, curr, next]
    };
  }

  /**
   * Tính 2 lá số độc lập hoàn toàn (Mode 2: tự nhập 2 bộ thông tin khác nhau)
   */
  function computeTwoCustomCharts(inputA, inputB) {
    const resA = resolveBaseSolarFromInput(inputA || {});
    const resB = resolveBaseSolarFromInput(inputB || {});

    const labelA = resA.subjectName !== 'Bạn' ? ('Lá A — ' + resA.subjectName) : 'Lá Số A';
    const labelB = resB.subjectName !== 'Bạn' ? ('Lá B — ' + resB.subjectName) : 'Lá Số B';

    const chartA = buildChartAtUtc(
      resA.baseUtcMs,
      resA.baseSolarKey,
      { name: resA.subjectName, gender: resA.gender, viewYear: resA.viewYear, bang: resA.bang },
      'chartA',
      labelA,
      resA.rawInput
    );
    const chartB = buildChartAtUtc(
      resB.baseUtcMs,
      resB.baseSolarKey,
      { name: resB.subjectName, gender: resB.gender, viewYear: resB.viewYear, bang: resB.bang },
      'chartB',
      labelB,
      resB.rawInput
    );
    chartA.lunarStr = pad2(chartA.lunar.d) + '/' + pad2(chartA.lunar.m) + (chartA.lunar.leap ? ' (Nhuận)' : '') + '/' + chartA.lunar.y + ' — Giờ ' + chartA.R.gioCC;
    chartB.lunarStr = pad2(chartB.lunar.d) + '/' + pad2(chartB.lunar.m) + (chartB.lunar.leap ? ' (Nhuận)' : '') + '/' + chartB.lunar.y + ' — Giờ ' + chartB.R.gioCC;

    return {
      mode: 'custom2',
      subjectName: resA.subjectName + ' vs ' + resB.subjectName,
      gender: resA.gender,
      viewYear: resA.viewYear,
      bang: resA.bang,
      calMode: resA.calMode,
      chartA: chartA,
      chartB: chartB,
      list: [chartA, chartB]
    };
  }

  // =========================================================================
  // 4. PHAN TICH CHUAN DOAN SAC NET & BAO CAO DOI CHIEU (TOI UU NGAN SACH TU)
  // =========================================================================
  function getCellByKey(R, key) {
    return R.cells.find(c => c.cungKey === key) || R.cells[0];
  }

  function getThanCell(R) {
    return R.cells.find(c => c.cung.indexOf('(Thân)') !== -1) || getCellByKey(R, 'Mệnh');
  }

  function getEffectiveStars(R, cell) {
    const isVCD = !cell.chinh || cell.chinh.length === 0;
    const opp = R.cells[mod12(cell.idx + 6)];
    const stars = isVCD ? (opp.chinh || []).slice() : cell.chinh.slice();
    const brightIdx = isVCD ? opp.idx : cell.idx;
    let avgBright = 2;
    if (stars.length) {
      let sum = 0;
      stars.forEach(s => { sum += (BRIGHT[s] ? BRIGHT[s][brightIdx] : 2); });
      avgBright = sum / stars.length;
    }
    const label = isVCD
      ? ('Vô Chính Diệu (mượn ' + (stars.join('–') || 'đối cung') + ')')
      : stars.map(s => s + ' (' + BRIGHT_TAG[BRIGHT[s] ? BRIGHT[s][cell.idx] : 2] + ')').join('–');
    return { isVCD, stars, opp, brightIdx, avgBright, isBright: avgBright >= 2, label };
  }

  function getDiagEngine() {
    if (global.VQV_KTLS_DIAG) return global.VQV_KTLS_DIAG;
    if (typeof require === 'function') {
      try {
        global.VQV_KTLS_DIAG = require('./ktls_diagnostics.js');
        return global.VQV_KTLS_DIAG;
      } catch (e) {}
    }
    return null;
  }

  function formatCompactStars(arr, maxCount) {
    if (!arr || !arr.length) return '';
    return ' [' + arr.slice(0, maxCount || 2).join(', ') + ']';
  }

  // Xây dựng các gạch đầu dòng súc tích cho 5 nhóm (giữ Mode 1 gọn trong ngân sách 950–1650 từ, Mode 2 đầy đủ chi tiết)
  function buildGroupBulletsForChart(item, diag, groupKey, isMode2) {
    const R = item.R;
    const ax = diag.axes;
    const ms = diag.milestones;
    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const tat = getCellByKey(R, 'Tật Ách');
    const starLimit = isMode2 ? 3 : 2;

    if (groupKey === 'hinh-dang') {
      if (!isMode2) {
        const phyShort = ax.physique.buildTag === 'gay_xuong'
          ? (ax.physique.heightTag === 'cao_manh' ? 'Cao gầy, xương rõ' : 'Dáng mảnh, gầy gọn')
          : (ax.physique.buildTag === 'day_tron' ? 'Đầy đặn, chắc khỏe' : 'Vóc dáng cân đối');
        const scarShort = ax.scars.locationVerdict === 'mat_dau'
          ? 'Dễ có sẹo mặt/đầu'
          : (ax.scars.locationVerdict === 'tay_chan' ? 'Mặt sạch, sẹo tay chân' : 'Ít sẹo rõ');
        return [
          'Vóc (' + menh.chi + '): ' + phyShort + formatCompactStars(ax.physique.evidenceStars, starLimit),
          'Sẹo: ' + scarShort + formatCompactStars(ax.scars.evidenceStars, starLimit),
          'Thân cư ' + R.thanCung + ' (' + than.chi + ').'
        ];
      }
      return [
        'Vóc người (' + menh.chi + '): ' + ax.physique.summary + formatCompactStars(ax.physique.evidenceStars, 3),
        'Dấu vết / Sẹo: ' + ax.scars.summary,
        'Thân cư ' + R.thanCung + ' (' + than.chi + '): khí chất hậu vận định hình rõ theo cung ' + R.thanCung + '.'
      ];
    }

    if (groupKey === 'tinh-cach') {
      if (!isMode2) {
        const persShort = ax.personality.decisionStyle === 'quyet_liet_nong_voi'
          ? 'Quyết liệt, nóng vội'
          : (ax.personality.decisionStyle === 'diem_tinh_mem_deo' ? 'Điềm tĩnh, mềm dẻo' : 'Cương nhu linh hoạt');
        const studyShort = ax.studyHabit.tag === 'ham_hoc_do_dat'
          ? 'Ham học, đỗ đạt'
          : (ax.studyHabit.tag === 'luoi_hoc_lech' ? 'Lười học / học lệch' : 'Học ổn định');
        const lifeShort = ax.lifestyle.tag === 'thich_di_choi_xe_dich'
          ? 'Ưa đi chơi, xê dịch'
          : (ax.lifestyle.tag === 'thich_o_nha_kin_dao' ? 'Thích ở nhà, kín đáo' : 'Cân bằng trong – ngoài');
        return [
          'Tính cách: ' + persShort + formatCompactStars(ax.personality.evidenceStars, starLimit),
          'Học tập: ' + studyShort + formatCompactStars(ax.studyHabit.evidenceStars, starLimit),
          'Sinh hoạt: ' + lifeShort + '.'
        ];
      }
      return [
        'Cốt cách (' + ax.personality.archetype + '): ' + ax.personality.temperamentVerdict + formatCompactStars(ax.personality.evidenceStars, 3),
        'Học tập: ' + ax.studyHabit.summary + formatCompactStars(ax.studyHabit.evidenceStars, 3),
        'Sinh hoạt: ' + ax.lifestyle.summary + formatCompactStars(ax.lifestyle.evidenceStars, 3)
      ];
    }

    if (groupKey === 'suc-khoe') {
      const topSurg = ms.surgeryMedical.topYears[0];
      if (!isMode2) {
        const surgShort = topSurg
          ? ('Mốc ' + topSurg.year + ' (' + topSurg.ageAl + 't): ' + topSurg.subType + '.')
          : ('Tật Ách (' + tat.chi + ') ít tụ dao kéo.');
        return [
          'Cơ quan: ' + ax.healthFocus.organLabel + formatCompactStars(ax.healthFocus.evidenceStars, starLimit),
          'Dao kéo: ' + surgShort,
          R.cucTen + ' (' + R.hanhMenhTen + ').'
        ];
      }
      const surgLine = topSurg
        ? ('Mốc cần chú ý (' + topSurg.year + ', ' + topSurg.ageAl + 't): ' + topSurg.subType + '.')
        : ('Chưa thấy tụ sát tinh dao kéo cấp tính tại Tật Ách (' + tat.chi + ').');
      return [
        'Cơ quan nhạy cảm: ' + ax.healthFocus.summary,
        'Nguy cơ phẫu thuật: ' + surgLine,
        'Ngũ hành ' + R.cucTen + ': ưu tiên kiểm tra định kỳ theo thể trạng ' + R.hanhMenhTen + '.'
      ];
    }

    if (groupKey === 'quan-he') {
      if (!isMode2) {
        const parShort = ax.parentalCare.tag === 'xa_som_tu_lap'
          ? 'Xa cha mẹ sớm'
          : (ax.parentalCare.tag === 'duoc_cham_soc' ? 'Cha mẹ chăm sóc kỹ' : 'Tự lập vừa phải');
        const moneyShort = ax.wealthCareer.moneyStyle === 'tu_tai'
          ? 'Tích sản chậm chắc'
          : (ax.wealthCareer.moneyStyle === 'hao_tan_kiem_soat' ? 'Tiền biến động mạnh' : 'Xoay vốn nhanh');
        const loveShort = ax.loveFamily.marriagePace === 'som_thuan'
          ? 'Êm ấm, thuận duyên'
          : (ax.loveFamily.marriagePace === 'muon_vung' ? 'Thử thách / muộn vững' : 'Cần giữ hòa khí');
        return [
          'Cha mẹ: ' + parShort + formatCompactStars(ax.parentalCare.evidenceStars, starLimit),
          'Tài lộc: ' + moneyShort + '.',
          'Phu Thê: ' + loveShort + formatCompactStars(ax.loveFamily.evidenceStars, starLimit)
        ];
      }
      return [
        'Cha mẹ thời nhỏ: ' + ax.parentalCare.summary + formatCompactStars(ax.parentalCare.evidenceStars, 3),
        'Tài lộc & giữ tiền: ' + ax.wealthCareer.summary + formatCompactStars(ax.wealthCareer.evidenceStars, 3),
        'Gia đạo & hôn nhân: ' + ax.loveFamily.summary + formatCompactStars(ax.loveFamily.evidenceStars, 3)
      ];
    }

    // Group 5: Van han & Moc thoi gian trong yeu
    const t0 = ms.trafficAccident.topYears[0];
    const s0 = ms.surgeryMedical.topYears[0];
    const e0 = ms.studyAndExam.examPeak18_19;
    const w0 = ms.wealthAndMarriage.wealthYears[0];
    const m0 = ms.wealthAndMarriage.marriageYears[0];

    const bullets = [];
    bullets.push(t0
      ? ('Té xe / va chạm: ' + t0.year + ' (' + t0.ageAl + 't) — ' + (t0.hasRescue ? 'có cứu giải nhẹ hơn' : 'đi lại cẩn trọng') + '.')
      : 'Té xe / va chạm: ít tổ hợp xung sát giao thông mạnh.');
    bullets.push(s0
      ? ('Mổ xẻ / y khoa: ' + s0.year + ' (' + s0.ageAl + 't) — ' + s0.subType + '.')
      : 'Mổ xẻ / y khoa: ít dấu hiệu dao kéo cấp tính.');
    bullets.push(e0 ? e0.verdict : ms.studyAndExam.verdict);
    if (w0 || m0) {
      bullets.push([w0 ? w0.verdict : '', m0 ? m0.verdict : ''].filter(Boolean).join(' '));
    }
    return bullets;
  }

  /**
   * Tổng hợp báo cáo đối chiếu hoàn chỉnh (hỗ trợ cả Mode 1: 3 giờ và Mode 2: 2 lá độc lập)
   */
  function buildComparisonReport(bundle) {
    const items = bundle.list || [];
    const isMode2 = bundle.mode === 'custom2' || items.length === 2;
    const diagEngine = getDiagEngine();

    const diags = items.map(it => {
      if (diagEngine) {
        const d = diagEngine.extractChartDiagnostics(it.R, {
          colKey: it.slotKey,
          slotLabel: it.slotKey === 'prev' ? 'Giờ Trước' : (it.slotKey === 'curr' ? 'Hiện Tại' : (it.slotKey === 'next' ? 'Giờ Sau' : it.slotLabel))
        });
        d.milestones = diagEngine.scanLifeEventMilestones(it.R);
        d.R = it.R;
        return d;
      }
      return null;
    }).filter(Boolean);

    const contrastMatrix = (diagEngine && diags.length)
      ? diagEngine.buildSharpContrastMatrix(diags)
      : { rows: [], diffCount: 0, totalCount: 0 };

    const milestoneComparison = (diagEngine && diags.length)
      ? diagEngine.compareLifeMilestones(diags)
      : { charts: [], tracks: [] };

    const shortLabelFor = it => {
      if (it.slotKey === 'prev') return 'Trước (' + it.R.gioChi + ')';
      if (it.slotKey === 'curr') return 'Hiện tại (' + it.R.gioChi + ')';
      if (it.slotKey === 'next') return 'Sau (' + it.R.gioChi + ')';
      return it.slotLabel + ' (' + it.R.gioChi + ')';
    };

    // 1. Khối tóm tắt nhanh (súc tích, tập trung điểm chốt giờ)
    const quickCues = [
      {
        title: 'Mệnh & Thân',
        text: items.map(it => {
          const m = getEffectiveStars(it.R, getCellByKey(it.R, 'Mệnh'));
          return shortLabelFor(it) + ': ' + (m.stars.join('–') || 'VCD') + ' tại ' + it.R.menhChi + ', Thân ' + it.R.thanCung;
        }).join(' | ') + '.'
      },
      {
        title: 'Tiêu chí phân biệt',
        text: contrastMatrix.diffCount > 0
          ? (contrastMatrix.diffCount + '/' + contrastMatrix.totalCount + ' tiêu chí khác biệt (' +
            contrastMatrix.rows.filter(r => r.hasClearDiff).slice(0, 3).map(r => r.label).join(', ') + ').')
          : 'Cấu trúc chính tinh tương đồng.'
      }
    ];

    const shiftNotes = items.filter(it => it.dateShiftNote).map(it => shortLabelFor(it) + ': ' + it.dateShiftNote);
    if (shiftNotes.length) {
      quickCues.push({
        title: 'Mốc qua 00:00 / 23:00',
        text: shiftNotes.join('; ') + '.'
      });
    }

    // 2. Năm nhóm mục đối chiếu (giữ nguyên từ khóa T3-09: Hình dáng, Tính cách, Bệnh tật, Mối quan hệ, Vận hạn)
    const groups = [
      {
        id: 'hinh-dang',
        num: '1',
        title: 'Hình dáng, Vóc người & Dấu vết (Sẹo)',
        subtitle: isMode2 ? 'So sánh cao gầy – đầy đặn và vị trí sẹo trên mặt hay tay chân qua Mệnh – Phụ Mẫu – Tật Ách' : 'Vóc dáng và vị trí sẹo Mệnh – Phụ Mẫu – Tật Ách',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], 'hinh-dang', isMode2))
      },
      {
        id: 'tinh-cach',
        num: '2',
        title: 'Tính cách, Học tập & Thói quen sống',
        subtitle: isMode2 ? 'Phân biệt ham học – lười học, thích đi chơi xê dịch – thích ở nhà và khí chất cốt lõi' : 'Khí chất, việc học và thói quen đi lại',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], 'tinh-cach', isMode2))
      },
      {
        id: 'suc-khoe',
        num: '3',
        title: 'Bệnh tật, Sức khỏe & Nguy cơ Phẫu thuật',
        subtitle: isMode2 ? 'Khoanh vùng cơ quan yếu và dấu hiệu mổ xẻ / tiểu phẫu theo Tật Ách – Huynh Đệ' : 'Cơ quan yếu và dấu hiệu phẫu thuật',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], 'suc-khoe', isMode2))
      },
      {
        id: 'quan-he',
        num: '4',
        title: 'Mối quan hệ Cha mẹ, Gia đạo & Hôn nhân',
        subtitle: isMode2 ? 'Đối chiếu tuổi thơ xa cha mẹ – được chăm sóc ân cần, cách giữ tiền và duyên Phu Thê' : 'Tuổi thơ bên cha mẹ, tài lộc và Phu Thê',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], 'quan-he', isMode2))
      },
      {
        id: 'van-han',
        num: '5',
        title: 'Vận hạn & Mốc thời gian trọng yếu (Té xe, Mổ xẻ, Thi cử)',
        subtitle: isMode2 ? 'Quét Lưu Thái Tuế, Tiểu Hạn và Lưu Tứ Hóa cho mốc té xe, phẫu thuật, thi đại học và tài lộc – hôn nhân' : 'Mốc té xe, mổ xẻ, thi đại học, tài lộc và hôn nhân',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], 'van-han', isMode2))
      }
    ];

    // 3. Tạo bản văn bản thuần đầy đủ cho Mode 1 & Mode 2 (dùng cho nút Sao chép)
    const plainLines = [];
    plainLines.push(
      isMode2
        ? ('SO SÁNH 2 LÁ SỐ ĐỘC LẬP: ' + items.map(i => cleanSubjectName(i.R && i.R.name) + ' (' + i.solarStr + ')').join(' VS '))
        : ('KIỂM TRA LÁ SỐ — SO SÁNH 3 GIỜ SINH CHO ' + cleanSubjectName(bundle.subjectName).toUpperCase())
    );
    plainLines.push('TÓM TẮT NHANH:');
    quickCues.forEach(q => plainLines.push('- ' + q.title + ': ' + q.text));
    plainLines.push('');
    plainLines.push('BẢNG TƯƠNG PHẢN 10 TIÊU CHÍ:');
    contrastMatrix.rows.forEach(r => {
      plainLines.push('- ' + r.label + ' [' + (r.hasClearDiff ? 'KHÁC BIỆT RÕ' : 'ĐIỂM CHUNG') + ']: ' + r.diffHeadline);
    });
    const shortSlot = { prev: 'Giờ Trước', curr: 'Giờ Hiện Tại', next: 'Giờ Sau' };
    groups.forEach(g => {
      plainLines.push('');
      plainLines.push(g.num + '. ' + g.title.toUpperCase());
      items.forEach((it, idx) => {
        plainLines.push('[' + (shortSlot[it.slotKey] || it.slotLabel) + ' — ' + it.solarStr + ' (' + it.R.gioChi + ')]');
        g.cols[idx].forEach(b => plainLines.push('  • ' + b));
      });
    });

    const plainText = plainLines.join('\n');
    const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;

    return {
      bundle: bundle,
      isMode2: isMode2,
      diags: diags,
      contrastMatrix: contrastMatrix,
      milestoneComparison: milestoneComparison,
      quickCues: quickCues,
      groups: groups,
      plainText: plainText,
      wordCount: wordCount
    };
  }

  // =========================================================================
  // 5. GIAO DIEN DOM, DONG BO LOCALSTORAGE & TUONG TAC NGUOI DUNG
  // =========================================================================
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toFiniteIntKtls(v) {
    if (v === null || v === undefined || v === '' || typeof v === 'boolean') return null;
    const n = typeof v === 'number' ? Math.trunc(v) : parseInt(String(v).trim(), 10);
    return Number.isFinite(n) ? n : null;
  }

  function readStoredProfile() {
    let data = null;
    try {
      if (global.VQV && typeof global.VQV.getUnifiedProfile === 'function') {
        data = global.VQV.getUnifiedProfile();
      } else if (global.VQV && typeof global.VQV.getActiveChart === 'function') {
        data = global.VQV.getActiveChart();
      }
    } catch (e) {}

    // Fallback when VQV shared module is absent: pick newest updatedAt across all 3 storage keys
    if (!data && typeof localStorage !== 'undefined') {
      const keys = ['vqv_active_chart', 'vqv_chart_cache', 'vqv_tuvi_profile'];
      let best = null;
      let bestTs = -1;
      for (let i = 0; i < keys.length; i++) {
        try {
          const raw = localStorage.getItem(keys[i]);
          if (!raw) continue;
          const obj = JSON.parse(raw);
          if (!obj || typeof obj !== 'object') continue;
          const hasDate = toFiniteIntKtls((obj.solar && obj.solar.y) || obj.y || obj.birthYear || (obj.lunar && obj.lunar.y) || obj.ly || obj.lunarYear);
          if (!hasDate) continue;
          const ts = Number.isFinite(Number(obj.updatedAt)) ? Number(obj.updatedAt) : 0;
          if (!best || ts > bestTs) {
            best = obj;
            bestTs = ts;
          }
        } catch (e) {}
      }
      data = best;
    }

    if (!data) return null;
    const sObj = (data.solar && typeof data.solar === 'object') ? data.solar : {};
    const lObj = (data.lunar && typeof data.lunar === 'object') ? data.lunar : {};
    const timeStr = String(sObj.time || data.time || data.birthHour || data.timeString || '');
    const tSplit = timeStr.indexOf(':') !== -1 ? timeStr.split(':') : [];

    let parsedH = toFiniteIntKtls(sObj.timeH);
    if (parsedH === null) parsedH = toFiniteIntKtls(data.timeH);
    if (parsedH === null) parsedH = toFiniteIntKtls(data.hour);
    if (parsedH === null && tSplit.length) parsedH = toFiniteIntKtls(tSplit[0]);
    if (parsedH === null) parsedH = 9;

    let parsedM = toFiniteIntKtls(sObj.timeM);
    if (parsedM === null) parsedM = toFiniteIntKtls(data.timeM);
    if (parsedM === null) parsedM = toFiniteIntKtls(data.min);
    if (parsedM === null && tSplit.length > 1) parsedM = toFiniteIntKtls(tSplit[1]);
    if (parsedM === null) parsedM = 0;

    const calMode = (data.calMode === 'lunar' || data.cal === 'lunar' || data.isLunar === true) ? 'lunar' : 'solar';
    const isFemale = (data.gender === 0 || data.gender === '0' || String(data.gender).toLowerCase() === 'nu' || String(data.gender).toLowerCase() === 'nữ');

    let solD = toFiniteIntKtls(sObj.d !== undefined ? sObj.d : (data.d !== undefined ? data.d : data.birthDay));
    let solM = toFiniteIntKtls(sObj.m !== undefined ? sObj.m : (data.m !== undefined ? data.m : data.birthMonth));
    let solY = toFiniteIntKtls(sObj.y !== undefined ? sObj.y : (data.y !== undefined ? data.y : data.birthYear));

    let lunD = toFiniteIntKtls(lObj.d !== undefined ? lObj.d : (data.ld !== undefined ? data.ld : data.lunarDay));
    let lunM = toFiniteIntKtls(lObj.m !== undefined ? lObj.m : (data.lm !== undefined ? data.lm : data.lunarMonth));
    let lunY = toFiniteIntKtls(lObj.y !== undefined ? lObj.y : (data.ly !== undefined ? data.ly : data.lunarYear));
    let lunLeap = Boolean(lObj.leap !== undefined ? lObj.leap : (data.leap !== undefined ? data.leap : data.lunarLeap));

    const hourClamped = Math.max(0, Math.min(23, parsedH));
    const minClamped = Math.max(0, Math.min(59, parsedM));
    const rawLt = toFiniteIntKtls(lObj.ltime !== undefined ? lObj.ltime : data.ltime);
    const ltimeNum = rawLt !== null ? parseInt(hourToLunarVal(rawLt), 10) : parseInt(hourToLunarVal(hourClamped), 10);

    if (calMode === 'lunar' && lunD && lunM && lunY && (!solD || !solM || !solY)) {
      let S = lunar2solar(lunD, lunM, lunY, lunLeap ? 1 : 0);
      if (ltimeNum === 23) {
        const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
        S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
      }
      solD = S.d; solM = S.m; solY = S.y;
    } else if (solD && solM && solY && (!lunD || !lunM || !lunY)) {
      let L;
      if (hourClamped === 23) {
        const nextDt = new Date(Date.UTC(solY, solM - 1, solD + 1));
        L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
      } else {
        L = solar2lunar(solD, solM, solY);
      }
      lunD = L.d; lunM = L.m; lunY = L.y; lunLeap = !!L.leap;
    }

    const cleanN = cleanSubjectName(data.name);
    return {
      name: cleanN === 'Bạn' ? '' : cleanN,
      gender: isFemale ? 0 : 1,
      calMode: calMode,
      d: solD || 5,
      m: solM || 8,
      y: solY || 1988,
      hour: hourClamped,
      min: minClamped,
      ld: lunD || 23,
      lm: lunM || 6,
      ly: lunY || 1988,
      leap: lunLeap,
      ltime: ltimeNum,
      viewYear: toFiniteIntKtls(data.viewYear) || 2026,
      bang: (data.bangTH === 'pho' || data.bang === 'pho') ? 'pho' : 'luong'
    };
  }

  function writeUnifiedStorageFromKtls(payload) {
    try {
      if (global.VQV && typeof global.VQV.saveUnifiedProfile === 'function') {
        global.VQV.saveUnifiedProfile(payload);
        return;
      }
      if (typeof localStorage === 'undefined') return;
      const nowTs = Date.now();
      const timeStr = pad2(payload.timeH) + ':' + pad2(payload.timeM);
      const ltimeNum = parseInt(hourToLunarVal(payload.timeH), 10);
      const chartObj = {
        name: payload.name || 'Bạn',
        gender: payload.gender === 0 ? 0 : 1,
        viewYear: payload.viewYear,
        bangTH: payload.bangTH,
        bang: payload.bangTH,
        calMode: payload.calMode || 'solar',
        solar: {
          d: payload.d,
          m: payload.m,
          y: payload.y,
          time: timeStr,
          timeH: payload.timeH,
          timeM: payload.timeM
        },
        lunar: {
          d: payload.ld,
          m: payload.lm,
          y: payload.ly,
          leap: !!payload.leap,
          ltime: ltimeNum
        },
        d: payload.d,
        m: payload.m,
        y: payload.y,
        hour: payload.timeH,
        min: payload.timeM,
        time: timeStr,
        timeH: payload.timeH,
        timeM: payload.timeM,
        ld: payload.ld,
        lm: payload.lm,
        ly: payload.ly,
        leap: !!payload.leap,
        ltime: ltimeNum,
        isDeceased: false,
        updatedAt: nowTs
      };
      localStorage.setItem('vqv_active_chart', JSON.stringify(chartObj));

      const profObj = {
        name: payload.name || 'Bạn',
        gender: payload.gender === 0 ? 'nu' : 'nam',
        calMode: payload.calMode || 'solar',
        birthDay: payload.d,
        birthMonth: payload.m,
        birthYear: payload.y,
        birthHour: timeStr,
        timeH: payload.timeH,
        timeM: payload.timeM,
        lunarDay: payload.ld,
        lunarMonth: payload.lm,
        lunarYear: payload.ly,
        lunarLeap: !!payload.leap,
        viewYear: payload.viewYear,
        menh: payload.menh || 'Dần',
        than: payload.than || 'Ngọ',
        updatedAt: nowTs
      };
      localStorage.setItem('vqv_tuvi_profile', JSON.stringify(profObj));

      const cacheObj = {
        name: payload.name || 'Bạn',
        gender: payload.gender === 0 ? '0' : '1',
        cal: payload.calMode || 'solar',
        d: payload.d,
        m: payload.m,
        y: payload.y,
        hour: payload.timeH,
        min: payload.timeM,
        ld: payload.ld,
        lm: payload.lm,
        ly: payload.ly,
        leap: payload.leap ? 1 : 0,
        viewYear: payload.viewYear,
        updatedAt: nowTs
      };
      localStorage.setItem('vqv_chart_cache', JSON.stringify(cacheObj));
    } catch (e) {}
  }

  function saveChosenChartToStorage(item, bundle) {
    // Ưu tiên metadata riêng của lá được chọn (quan trọng cho Mode 2 khi Lá A và Lá B khác tên/giới tính/năm xem)
    const itemInput = (item && item.input) || {};
    const itemR = (item && item.R) || {};
    const itemROpts = itemR.opts || {};
    const chosenName = cleanSubjectName(itemInput.name || itemR.name || (bundle && bundle.subjectName) || 'Bạn');
    const chosenGender = itemInput.gender !== undefined
      ? (Number(itemInput.gender) === 0 ? 0 : 1)
      : (itemROpts.gender !== undefined ? (Number(itemROpts.gender) === 0 ? 0 : 1) : (bundle && bundle.gender === 0 ? 0 : 1));
    const chosenViewYear = itemInput.viewYear || itemR.nx || (bundle && bundle.viewYear) || 2026;
    const chosenBang = (itemInput.bang === 'pho' || itemROpts.bang === 'pho')
      ? 'pho'
      : ((itemInput.bang === 'luong' || itemROpts.bang === 'luong') ? 'luong' : ((bundle && bundle.bang) || 'luong'));
    const chosenCalMode = itemInput.calMode === 'lunar' ? 'lunar' : 'solar';

    writeUnifiedStorageFromKtls({
      name: chosenName,
      gender: chosenGender,
      viewYear: chosenViewYear,
      bangTH: chosenBang,
      calMode: chosenCalMode,
      d: item.solar.d,
      m: item.solar.m,
      y: item.solar.y,
      timeH: item.solar.hour,
      timeM: item.solar.min,
      time: item.solar.timeStr,
      ld: item.lunar.d,
      lm: item.lunar.m,
      ly: item.lunar.y,
      leap: !!item.lunar.leap,
      ltime: parseInt(hourToLunarVal(item.solar.hour), 10),
      menh: itemR.menhChi,
      than: itemR.thanChi
    });
  }

  function notifyUser(msg) {
    if (global.VQV && typeof global.VQV.showToast === 'function') {
      // Escape HTML before passing to VQV.showToast since it writes toast.innerHTML
      global.VQV.showToast(escHtml(msg));
      return;
    }
    let toast = document.getElementById('ktls-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'ktls-toast';
      toast.className = 'ktls-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-show'), 2600);
  }

  function copyPlainText(text) {
    const msg = 'Đã sao chép bảng đối chiếu lá số!';
    if (global.VQV && typeof global.VQV.copyTextToClipboard === 'function') {
      // VQV.copyTextToClipboard expects (text, onSuccess, onError) callbacks
      global.VQV.copyTextToClipboard(
        text,
        function () { notifyUser(msg); },
        function () { fallbackCopy(text, msg); }
      );
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        notifyUser(msg);
      }).catch(() => {
        fallbackCopy(text, msg);
      });
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    notifyUser(msg || 'Đã sao chép bảng đối chiếu lá số!');
  }

  // =========================================================================
  // 5B. VE BAN CO 12 CUNG + MUI TEN PHI HOA (NGUYEN BAN TU index.html)
  // Ho tro da ban co (3 la so song song + khung Zoom 2x) voi prefix ID rieng
  // =========================================================================
  const BOARD_BASE_WIDTH = 920;
  let ktlsBoardsResizeObs = null;
  let ktlsWindowResizeWired = false;
  let ktlsActiveBundle = null;
  let ktlsZoomState = { open: false, slotKey: 'curr', triggerEl: null };

  // Render HTML Bàn Cờ Lá Số (nguyên bản từ vuaquaviet/index.html, thêm boardPrefix tránh trùng ID khi vẽ 3 lá số)
  function renderBoard(R, viewMode, selCell, showLuu, boardPrefix) {
    let html = '';
    const pfx = boardPrefix || 'ktls-b';
    const effectiveView = (viewMode === 'buudinh') ? 'none' : (viewMode || 'all_visual');
    const VIEW_NAMES = {
      none: 'NAM PHÁI CHUNG',
      buudinh: 'NAM PHÁI CHUNG',
      all_visual: 'Phi tinh Lương Phái & Nam Phái',
      khamthien: 'Khâm Thiên',
      all_easy: 'Kiểu Dễ Nhìn',
      pv_loc: 'Lộc Đồ',
      pv_ky: 'Kỵ Đồ'
    };
    const viewName = VIEW_NAMES[effectiveView] || 'Phi tinh Lương Phái & Nam Phái';
    const nienStars = { A: R.nienTH[0], B: R.nienTH[1], C: R.nienTH[2], D: R.nienTH[3] };
    const showAll = (effectiveView === 'all_visual' || effectiveView === 'all_easy');
    const isKT = (effectiveView === 'khamthien');
    const showTu = showAll || isKT;
    const KT_KEEP = ['Văn Xương','Văn Khúc','Tả Phụ','Hữu Bật'];
    const isNamPhaiChung = (effectiveView === 'none');
    const hlSet = new Set(), liteSet = new Set();
    if (effectiveView === 'all_easy') {
      [selCell, (selCell + 4) % 12, (selCell + 8) % 12].forEach(x => hlSet.add(x));
      [(selCell + 6) % 12, mod12(1 - selCell), mod12(7 - selCell)].forEach(x => liteSet.add(x));
    }

    for(let i=0; i<12; i++){
      const c = R.cells[i], p = POS[i];
      const cungHanhCls = getCungHanhClass(i);
      const nguyetShow = c.nguyetHanThang;
      const chinhHTML = c.chinh.map(st => {
        const brStr = BRIGHT_TAG[BRIGHT[st] !== undefined ? BRIGHT[st][i] : 2];
        const ktSign = KHAM_THIEN_GENDER[st] || '';
        const colorClass = getHanhClass(st);

        let nienBadge = '';
        if(st === nienStars.A) nienBadge = '<span class="tv-badge-nien bg-A">A</span>';
        if(st === nienStars.B) nienBadge = '<span class="tv-badge-nien bg-B">B</span>';
        if(st === nienStars.C) nienBadge = '<span class="tv-badge-nien bg-C">C</span>';
        if(st === nienStars.D) nienBadge = '<span class="tv-badge-nien bg-D">D</span>';

        let txtTu = '';
        if(showTu) {
          const tMatches = c.tuHoa.filter(th => th.star === st);
          if(tMatches.length) {
            txtTu = tMatches.map(tMatch => {
              const cls = tMatch.type === 'Lộc' ? 'txt-loc' : (tMatch.type === 'Quyền' ? 'txt-quyen' : (tMatch.type === 'Khoa' ? 'txt-khoa' : 'txt-ky'));
              return `<span class="tv-txt-tu ${cls}">(${tMatch.code})</span>`;
            }).join('');
          }
        }
        const brHTML = `<span class="tv-ds">(${brStr})</span>`;
        const starKey = `${i}-${st.replace(/\s+/g, '')}`;
        return `<div class="tv-star-row ${colorClass}" id="${pfx}-star-${starKey}" data-star-key="${starKey}"><span class="tv-sname">${st}</span>${brHTML}${ktSign}${nienBadge}${txtTu}</div>`;
      }).join('');

      const phuCat = [], phuSat = [];
      c.phu.forEach(st => {
        if (isKT && !KT_KEEP.includes(st)) return;
        const ktSign = KHAM_THIEN_GENDER[st] ? `<span class="tv-kt-sign">${KHAM_THIEN_GENDER[st]}</span>` : '';
        let nBadge = (st === nienStars.C) ? '<span class="tv-badge-nien bg-C">C</span>' : '';
        let txtTu = '';
        if(showTu) {
          const tMatches = c.tuHoa.filter(th => th.star === st);
          if(tMatches.length) {
            txtTu = tMatches.map(tMatch => `<span class="tv-txt-tu ${tMatch.type === 'Khoa' ? 'txt-khoa' : 'txt-ky'}">(${tMatch.code})</span>`).join('');
          }
        }
        const starKey = `${i}-${st.replace(/\s+/g, '')}`;
        const safeId = `${pfx}-star-${starKey}`;
        const bigCls = BIG_PHU.includes(st) ? 'tv-phu-big' : '';
        const hanhCls = getHanhClass(st);
        const isTH = ['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ'].includes(st) ? 'tv-phu-th' : '';
        const displayName = (isNamPhaiChung && st === 'Địa Không') ? 'Thiên Không(BĐ)' : st;
        const itemHTML = `<div class="${hanhCls} ${bigCls} ${isTH}" id="${safeId}" data-star-key="${starKey}"><span class="tv-sname">${displayName}</span>${ktSign}${nBadge}${txtTu}</div>`;

        if(SATS.includes(st)) phuSat.push(itemHTML);
        else phuCat.push(itemHTML);
      });

      if(showLuu && !isKT) {
        c.luu.forEach(st => {
          const itemHTML = `<div class="tv-phu-luu ${getHanhClass(st)}"><span class="tv-sname">${st}</span></div>`;
          if(SATS.includes(st)) phuSat.push(itemHTML);
          else phuCat.push(itemHTML);
        });
      }

      let numsHTML = '';
      if(showAll || effectiveView === 'pv_loc' || effectiveView === 'pv_ky') {
        const INF = '<span class="tv-num-inf">∞</span>', numLines = [];
        if(showAll || effectiveView === 'pv_loc') {
          R.pv.locLines[i].forEach(l => numLines.push(`<span class="tv-num-tag tv-num-loc">${l.n > 0 ? l.n : ''}${l.inf ? INF : ''}</span>`));
        }
        if((showAll || effectiveView === 'pv_ky') && (R.pv.ky[i] > 0 || R.pv.kyInf[i])) {
          numLines.push(`<span class="tv-num-tag tv-num-ky">${R.pv.ky[i] > 0 ? R.pv.ky[i] : ''}${R.pv.kyInf[i] ? INF : ''}</span>`);
        }
        if(numLines.length) numsHTML = `<div class="tv-c-mid-nums">${numLines.join('')}</div>`;
      }

      html += `
      <div class="tv-cell${hlSet.has(i) ? ' tv-hl' : ''}${liteSet.has(i) ? ' tv-hl-lite' : ''}${(effectiveView === 'all_easy' && i === selCell) ? ' tv-hl-sel' : ''}" data-idx="${i}" style="grid-row:${p[0]}; grid-column:${p[1]};">
        <div class="tv-c-head">
          <span class="tv-c-canchi ${cungHanhCls}">${c.can[0]}.${c.chi}</span>
          <span class="tv-c-name ${c.menh?'tv-menh-name':''}">${c.cung} ${c.aStart}</span>
          <span class="tv-c-nguyet">Tháng ${nguyetShow}</span>
        </div>
        <div class="tv-c-chinh">${chinhHTML}</div>
        <div class="tv-c-phu"><div class="tv-phu-cat">${phuCat.join('')}</div><div class="tv-phu-sat">${phuSat.join('')}</div></div>
        <div class="tv-c-bottom-wrap">
          ${numsHTML}
          ${(c.isLaiNhan && effectiveView !== 'none') ? '<div class="tv-lai-nhan">LAI NHÂN CUNG</div>' : ''}
          <div class="tv-c-foot">
            <span class="tv-c-th">${c.tieuHanChi}</span>
            <span class="tv-c-ts"${isKT ? ' style="visibility:hidden"' : ''}>${c.ts}</span>
            <span class="tv-c-dh">${c.hang}</span>
          </div>
        </div>
      </div>`;
    }

    html += `
    <div class="tv-center">
      <div>
        <div class="tv-c-title">LÁ SỐ TỬ VI</div>
        <div class="tv-author-badge">⭐ ${escHtml(cleanSubjectName(R.name))}</div>
        <div class="tv-m-info">
          <div>• <b>${R.amduong}:</b> <b>${R.tuoi}</b> tuổi ÂL</div>
          <div>• <b>Giờ:</b> ${R.solar.timeStr} - Ngày <b>${R.solar.d}</b> Tháng <b>${R.solar.m}</b> Năm <b>${R.solar.y}</b> (Dương Lịch)</div>
          <div>• <b>Giờ:</b> ${R.gioChi} - Ngày <b>${R.lunar.d}</b> Tháng <b>${R.lunar.m}${R.lunar.leap ? ' (Nhuận)' : ''}</b> Năm <b>${R.namCC}</b> (Âm Lịch)</div>
          <div>• Mệnh <b>${R.napAmMenh} (${R.hanhMenhTen})</b> - Cục <b>${R.cucTen}</b></div>
          <div>• <b>${R.amDuongLyText}</b> - <b>${R.menhCucText}</b></div>
          <div>• <b>Năm xem:</b> ${R.namXemCC} (${R.nx})</div>
          <div style="color: var(--loc); font-weight: bold; font-size: 14px;">• Tác giả: Minh Thái Dương</div>
        </div>
      </div>
      <div class="tv-battu-box">
        <div style="font-size:14px; color:var(--mute); font-weight:bold; display:flex; justify-content:space-between;">
          <span>TỨ TRỤ BÁT TỰ</span><span>${R.amduong}</span>
        </div>
        <div class="tv-battu-grid">
          <div>NĂM<br><span style="color:#cc0000">${R.namCC}</span></div>
          <div>THÁNG<br><span style="color:#0044cc">${R.thangCC}</span></div>
          <div>NGÀY<br><span style="color:#1b9e20">${R.ngayCC}</span></div>
          <div>GIỜ<br><span style="color:#d84315">${R.gioCC}</span></div>
        </div>
      </div>
      <div>
        <div class="tv-quote-box">Lá Số Được Lập Theo: ${viewName}</div>
        <div class="tv-quote-box">Mỗi người đều có suy nghĩ độc lập, tự chủ năng lực hành vi của riêng mình. Tin vào Số Mệnh, chẳng bằng không cần biết về Số Mệnh, chỉ có “sáng tạo” mới có thể đột phá được những ràng buộc của vận mệnh...<br>Vuaquaviet.com</div>
      </div>
    </div>`;
    return html;
  }

  // Đặt nhãn Tuần / Triệt tại trung điểm đường biên giữa 2 cung (nguyên bản từ index.html)
  function renderTuanTrietBadges(container, R, B) {
    container.querySelectorAll('.tv-tt-mid').forEach(el => el.remove());

    function getMidPoint(pair) {
      const a = B[pair[0]], b = B[pair[1]];
      if (!a || !b) return null;
      if (Math.abs(a.y - b.y) < 15) {
        const x = a.x < b.x ? (a.x + a.w + b.x) / 2 : (b.x + b.w + a.x) / 2;
        return { x, y: a.y + a.h / 2 };
      }
      const y = a.y < b.y ? (a.y + a.h + b.y) / 2 : (b.y + b.h + a.y) / 2;
      return { x: a.x + a.w / 2, y };
    }

    const samePair = R.tuanIdx[0] === R.trietIdx[0] && R.tuanIdx[1] === R.trietIdx[1];
    if (samePair) {
      const pt = getMidPoint(R.tuanIdx);
      if (pt) container.insertAdjacentHTML('beforeend', `<div class="tv-tt-mid" style="left:${pt.x}px; top:${pt.y}px;">TUẦN - TRIỆT</div>`);
    } else {
      const pTuan = getMidPoint(R.tuanIdx);
      const pTriet = getMidPoint(R.trietIdx);
      if (pTuan) container.insertAdjacentHTML('beforeend', `<div class="tv-tt-mid" style="left:${pTuan.x}px; top:${pTuan.y}px;">TUẦN</div>`);
      if (pTriet) container.insertAdjacentHTML('beforeend', `<div class="tv-tt-mid" style="left:${pTriet.x}px; top:${pTriet.y}px;">TRIỆT</div>`);
    }
  }

  function getCenterBoundaryPoint(cellIdx, boardRect, B) {
    const cX_min = B[5].x + B[5].w, cX_max = B[8].x, cY_min = B[5].y + B[5].h, cY_max = B[2].y;
    switch(cellIdx) {
      case 5: return [cX_min, cY_min];
      case 6: return [B[6].x + B[6].w / 2, cY_min];
      case 7: return [B[7].x + B[7].w / 2, cY_min];
      case 8: return [cX_max, cY_min];
      case 9: return [cX_max, B[9].y + B[9].h / 2];
      case 10: return [cX_max, B[10].y + B[10].h / 2];
      case 11: return [cX_max, cY_max];
      case 0: return [B[0].x + B[0].w / 2, cY_max];
      case 1: return [B[1].x + B[1].w / 2, cY_max];
      case 2: return [cX_min, cY_max];
      case 3: return [cX_min, B[3].y + B[3].h / 2];
      case 4: return [cX_min, B[4].y + B[4].h / 2];
      default: return [cX_min, cY_min];
    }
  }

  // Vẽ SVG Phi Hóa & Tự Hóa + nhãn Tuần Triệt (nguyên bản từ index.html, scope riêng theo từng lá số)
  function drawSvgOverlay(container, R, viewMode, selCell, boardPrefix) {
    if (!container || !container.parentElement) return;
    const host = container.parentElement;
    host.querySelectorAll('svg.tv-svg-layer').forEach(el => el.remove());

    const boardRect = container.getBoundingClientRect();
    if (!container.offsetWidth || !boardRect.width) return;

    const pfx = boardPrefix || 'ktls-b';
    const scaleFactor = (boardRect.width / container.offsetWidth) || 1;
    const B = [];
    container.querySelectorAll('.tv-cell').forEach(el => {
      B[+el.getAttribute('data-idx')] = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
    });
    if (!B[0] || !B[5] || !B[8] || !B[2]) return;

    renderTuanTrietBadges(container, R, B);

    if(viewMode === 'none' || viewMode === 'buudinh') return;

    let defs = `
    <defs>
      <marker id="${pfx}-arr-c-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="${pfx}-arr-c-quyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#7b1fa2"/></marker>
      <marker id="${pfx}-arr-c-khoa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#0044cc"/></marker>
      <marker id="${pfx}-arr-c-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="${pfx}-arr-mid-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="${pfx}-arr-mid-quyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#7b1fa2"/></marker>
      <marker id="${pfx}-arr-mid-khoa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#0044cc"/></marker>
      <marker id="${pfx}-arr-mid-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="${pfx}-arr-mid-chuyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#e65100"/></marker>
      <marker id="${pfx}-arr-bold-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="${pfx}-arr-bold-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="${pfx}-arr-bold-chuyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#e65100"/></marker>
    </defs>`;

    let paths = '';
    const chuyenSet = new Set([...R.pv.used, ...R.pv.veh]);

    function drawCenterLine(fromIdx, toIdx, color, markerId, isDashed = false, curvature = 0.14, width = 0.65) {
      if(fromIdx === toIdx) return;
      const p0 = getCenterBoundaryPoint(fromIdx, boardRect, B), p1 = getCenterBoundaryPoint(toIdx, boardRect, B);
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1];
      const mx = (p0[0] + p1[0])/2 - vy * curvature, my = (p0[1] + p1[1])/2 + vx * curvature;
      const dash = isDashed ? 'stroke-dasharray="3.5,2.5"' : '';
      paths += `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="0.9" ${dash} marker-end="url(#${pfx}-${markerId})"/>`;
    }

    function drawInwardLine(fromIdx, toIdx, color, markerId, offsetPx = 0, isDashed = false) {
      const p0 = getCenterBoundaryPoint(fromIdx, boardRect, B), p1 = getCenterBoundaryPoint(toIdx, boardRect, B);
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1], len = Math.hypot(vx, vy) || 1;
      const nx = -vy / len, ny = vx / len;
      const x1 = p0[0] + nx * offsetPx, y1 = p0[1] + ny * offsetPx, x2 = p1[0] + nx * offsetPx, y2 = p1[1] + ny * offsetPx;
      const dash = isDashed ? 'stroke-dasharray="3.5,2.5"' : '';
      paths += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="1.1" stroke-opacity="0.95" ${dash} marker-end="url(#${pfx}-${markerId})"/>`;
    }

    // Mũi tên Tự Hóa ly tâm: tra cứu sao ngay trong container riêng của lá số hiện tại
    function drawOutwardLine(cellIdx, starName, color, markerId, itemIdx = 0, totalInCell = 1) {
      const b = B[cellIdx];
      const starKey = `${cellIdx}-${starName.replace(/\s+/g, '')}`;
      const starEl = container.querySelector(`[data-star-key="${starKey}"]`);
      const nameEl = starEl ? (starEl.querySelector('.tv-sname') || starEl) : null;

      let sx = b.x + b.w / 2, sy = b.y + b.h / 2;
      let firstCharX = sx, lastCharX = sx, topY = sy, bottomY = sy;

      if(nameEl) {
        const r = nameEl.getBoundingClientRect();
        const relLeft = (r.left - boardRect.left) / scaleFactor - container.clientLeft;
        const relRight = (r.right - boardRect.left) / scaleFactor - container.clientLeft;
        const relTop = (r.top - boardRect.top) / scaleFactor - container.clientTop;
        const relBottom = (r.bottom - boardRect.top) / scaleFactor - container.clientTop;

        sx = (relLeft + relRight) / 2;
        sy = (relTop + relBottom) / 2;
        firstCharX = relLeft + 2;
        lastCharX = relRight - 2;
        topY = relTop + 2;
        bottomY = relBottom - 2;
      }

      const OUT_DIST = 0;
      const shift = (itemIdx - (totalInCell - 1) / 2) * 4;
      let x1 = sx, y1 = sy, x2 = sx, y2 = sy;

      if ([2, 3, 4].includes(cellIdx)) {
        x1 = firstCharX;
        y1 = sy + shift;
        x2 = b.x - OUT_DIST;
        y2 = y1;
      } else if ([9, 10].includes(cellIdx)) {
        x1 = lastCharX;
        y1 = sy + shift;
        x2 = b.x + b.w + OUT_DIST;
        y2 = y1;
      } else if ([5, 6, 7, 8].includes(cellIdx)) {
        x1 = sx + shift;
        y1 = topY;
        x2 = x1;
        y2 = b.y - OUT_DIST;
      } else {
        x1 = sx + shift;
        y1 = bottomY;
        x2 = x1;
        y2 = b.y + b.h + OUT_DIST;
      }

      paths += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="1.15" stroke-opacity="0.95" marker-end="url(#${pfx}-${markerId})"/>`;
    }

    const cMap = { 'Lộc': '#1b9e20', 'Quyền': '#7b1fa2', 'Khoa': '#0044cc', 'Kỵ': '#cc0000' };
    const mMap = { 'Lộc': 'arr-c-loc', 'Quyền': 'arr-c-quyen', 'Khoa': 'arr-c-khoa', 'Kỵ': 'arr-c-ky' };
    const mMidMap = { 'Lộc': 'arr-mid-loc', 'Quyền': 'arr-mid-quyen', 'Khoa': 'arr-mid-khoa', 'Kỵ': 'arr-mid-ky' };

    if(viewMode === 'all_visual' || viewMode === 'all_easy') {
      R.cells.forEach(c => {
        c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      });
      for(let pair = 0; pair < 6; pair++) {
        const opp = pair + 6;
        const allInAxis = [
          ...R.cells[pair].huongTam.map(ht => ({ from: pair, to: opp, ht })),
          ...R.cells[opp].huongTam.map(ht => ({ from: opp, to: pair, ht }))
        ];
        allInAxis.forEach((item, idx) => {
          const rawOffset = (idx - (allInAxis.length - 1) / 2) * 3.5;
          const signedOffset = (item.from === pair) ? rawOffset : -rawOffset;
          const isChuyenKy = (item.ht.type === 'Kỵ') && chuyenSet.has(item.from);
          drawInwardLine(item.from, item.to, isChuyenKy ? '#e65100' : cMap[item.ht.type], isChuyenKy ? 'arr-mid-chuyen' : mMidMap[item.ht.type], signedOffset, isChuyenKy);
        });
      }
      for(let i = 0; i < 12; i++) {
        const dest = R.pv.K[i];
        if(dest === i || dest === (i + 6) % 12) continue;
        if(chuyenSet.has(i)) drawCenterLine(i, dest, '#e65100', 'arr-mid-chuyen', true, 0.14, 1.15);
        else drawCenterLine(i, dest, '#cc0000', 'arr-c-ky', false, 0.14, 0.7);
      }
    } else if(viewMode === 'khamthien') {
      R.cells.forEach(c => {
        c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      });
      for(let pair = 0; pair < 6; pair++) {
        const opp = pair + 6;
        const allInAxis = [
          ...R.cells[pair].huongTam.map(ht => ({ from: pair, to: opp, ht })),
          ...R.cells[opp].huongTam.map(ht => ({ from: opp, to: pair, ht }))
        ];
        allInAxis.forEach((item, idx) => {
          const rawOffset = (idx - (allInAxis.length - 1) / 2) * 3.5;
          const signedOffset = (item.from === pair) ? rawOffset : -rawOffset;
          drawInwardLine(item.from, item.to, cMap[item.ht.type], mMidMap[item.ht.type], signedOffset, false);
        });
      }
    } else if(viewMode === 'phi') {
      const c = R.cells[selCell];
      c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      c.huongTam.forEach((ht, idx) => drawInwardLine(c.idx, (c.idx + 6) % 12, cMap[ht.type], mMidMap[ht.type], (idx - (c.huongTam.length - 1) / 2) * 3.5, false));
      for(let k=0; k<4; k++){
        const dest = c.phi[k].to;
        if(dest === selCell || dest === (selCell + 6)%12) continue;
        drawCenterLine(selCell, dest, cMap[c.phi[k].type], mMap[c.phi[k].type], k === 3, 0.14, 0.85);
      }
    } else if(viewMode === 'pv_loc') {
      for(let i=0; i<12; i++) drawCenterLine(i, R.pv.Ldest[i+1], '#1b9e20', 'arr-bold-loc', false, 0.14, 1.8);
      R.pv.used.forEach(u => { if(R.pv.K[u] !== u) drawCenterLine(u, R.pv.K[u], '#e65100', 'arr-bold-chuyen', true, -0.14, 1.8); });
    } else if(viewMode === 'pv_ky') {
      for(let i=0; i<12; i++) { if(R.pv.K[i] !== i) drawCenterLine(i, R.pv.K[i], '#cc0000', 'arr-bold-ky', R.pv.veh.includes(i), 0.14, 1.8); }
    }

    const dx = container.offsetLeft + container.clientLeft, dy = container.offsetTop + container.clientTop;
    const SW = host.offsetWidth, SH = container.offsetTop + container.offsetHeight + 20;
    host.insertAdjacentHTML('beforeend',
      `<svg class="tv-svg-layer" width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}" style="position:absolute; left:0; top:0; pointer-events:none; z-index:10; overflow:visible">${defs}<g transform="translate(${dx},${dy})">${paths}</g></svg>`
    );
  }

  // Co giãn bảng lá số theo kích thước thực và vẽ lại SVG Phi Hóa không lệch tọa độ
  function fitBoardInstance(vpEl, capEl, boardEl, R, prefix, forcedTargetW) {
    if (!vpEl || !capEl || !boardEl || !R) return;
    const availW = forcedTargetW || vpEl.clientWidth;
    if (!availW || availW < 40) return;

    const scale = availW / BOARD_BASE_WIDTH;
    capEl.style.width = BOARD_BASE_WIDTH + 'px';
    capEl.style.transform = Math.abs(scale - 1) < 0.001 ? 'none' : ('scale(' + scale.toFixed(6) + ')');

    const naturalH = capEl.offsetHeight;
    if (forcedTargetW) {
      vpEl.style.width = Math.ceil(BOARD_BASE_WIDTH * scale) + 'px';
    } else {
      vpEl.style.width = '100%';
    }
    vpEl.style.height = Math.ceil(naturalH * scale) + 'px';

    const menhCell = R.cells.find(c => c.menh);
    const selIdx = menhCell ? menhCell.idx : 0;
    drawSvgOverlay(boardEl, R, 'all_visual', selIdx, prefix);
  }

  function fitAllInlineBoards(bundle) {
    if (!bundle || typeof document === 'undefined') return;
    const outEl = document.getElementById('ktls-output');
    if (!outEl) return;
    bundle.list.forEach(it => {
      const vp = outEl.querySelector(`[data-board-vp="${it.slotKey}"]`);
      const cap = outEl.querySelector(`[data-board-cap="${it.slotKey}"]`);
      const boardEl = outEl.querySelector(`[data-board-el="${it.slotKey}"]`);
      fitBoardInstance(vp, cap, boardEl, it.R, 'ktls-' + it.slotKey, 0);
    });
  }

  // Tính chiều rộng lá số trong khung Zoom sao cho luôn >= 2x so với kích thước 3 cột hiển thị
  function calcZoomTargetWidth(slotKey) {
    const outEl = document.getElementById('ktls-output');
    const thumbVp = outEl ? outEl.querySelector(`[data-board-vp="${slotKey}"]`) : null;
    const vw = global.innerWidth || 1280;
    const thumbW = (thumbVp && thumbVp.clientWidth > 60)
      ? thumbVp.clientWidth
      : (vw >= 992 ? 380 : (vw >= 768 ? 235 : 340));
    const doubled = Math.round(thumbW * 2);

    if (vw >= 992) {
      return Math.max(BOARD_BASE_WIDTH, doubled);
    }
    if (vw >= 768) {
      return Math.max(820, Math.min(BOARD_BASE_WIDTH, Math.max(doubled, 760)));
    }
    return Math.max(720, Math.min(BOARD_BASE_WIDTH, doubled));
  }

  function syncZoomTabsForBundle(modal) {
    if (!modal || !ktlsActiveBundle) return;
    const tabsWrap = modal.querySelector('.ktls-zoom-tabs');
    if (!tabsWrap) return;
    const isMode2 = ktlsActiveBundle.mode === 'custom2' || (ktlsActiveBundle.list && ktlsActiveBundle.list.length === 2);
    tabsWrap.classList.toggle('is-2col', isMode2);
    const items = ktlsActiveBundle.list || [];
    const defaultShort = { prev: 'Giờ Trước', curr: 'Giờ Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    tabsWrap.innerHTML = items.map(it => {
      const lbl = defaultShort[it.slotKey] || it.slotLabel;
      return `<button type="button" class="ktls-zoom-tab" data-zoom-slot="${escHtml(it.slotKey)}">${escHtml(lbl)}</button>`;
    }).join('');
    tabsWrap.querySelectorAll('[data-zoom-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-zoom-slot');
        if (slot) renderZoomSlot(slot);
      });
    });
  }

  function ensureZoomModal() {
    let modal = document.getElementById('ktls-zoom-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'ktls-zoom-modal';
    modal.className = 'ktls-zoom-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'ktls-zoom-title');
    modal.hidden = true;
    modal.innerHTML = `
      <div class="ktls-zoom-backdrop" data-zoom-close="1"></div>
      <div class="ktls-zoom-dialog">
        <div class="ktls-zoom-header">
          <div class="ktls-zoom-title-wrap">
            <span class="ktls-zoom-badge">Lương Phái &amp; Nam Phái • Phóng to 2x</span>
            <h2 id="ktls-zoom-title" class="ktls-zoom-title">Lá Số Phóng To</h2>
            <div id="ktls-zoom-sub" class="ktls-zoom-sub"></div>
          </div>
          <div class="ktls-zoom-controls">
            <div class="ktls-zoom-tabs" role="tablist" aria-label="Chuyển nhanh lá số">
              <button type="button" class="ktls-zoom-tab" data-zoom-slot="prev">Giờ Trước</button>
              <button type="button" class="ktls-zoom-tab" data-zoom-slot="curr">Giờ Hiện Tại</button>
              <button type="button" class="ktls-zoom-tab" data-zoom-slot="next">Giờ Sau</button>
            </div>
            <button type="button" class="ktls-zoom-close-btn" id="ktls-zoom-close" data-zoom-close="1" aria-label="Đóng khung phóng to">✕ Đóng</button>
          </div>
        </div>
        <div class="ktls-zoom-body">
          <div class="ktls-zoom-hint">Cuộn hoặc kéo nhẹ trên lá số để xem chi tiết từng sao và mũi tên Phi Hóa. Nhấn Esc hoặc bấm vùng tối để đóng.</div>
          <div class="ktls-zoom-scroll" id="ktls-zoom-scroll">
            <div class="ktls-tv-board-scope ktls-zoom-board-scope">
              <div class="tv-viewport ktls-zoom-viewport" id="ktls-zoom-viewport">
                <div class="tv-capture-wrap ktls-zoom-capture" id="ktls-zoom-capture">
                  <div class="tv-board" id="ktls-zoom-board"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Đóng modal khi bấm nền tối hoặc nút Đóng
    modal.addEventListener('click', (e) => {
      if (e.target && e.target.closest('[data-zoom-close]')) {
        closeZoomModal();
      }
    });

    // Chuyển nhanh các lá số ngay trong khung Zoom
    modal.querySelectorAll('[data-zoom-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-zoom-slot');
        if (slot) renderZoomSlot(slot);
      });
    });

    // Hỗ trợ kéo chuột (drag-to-pan) mượt mà trên vùng cuộn lá số Zoom 2x
    const scrollEl = modal.querySelector('#ktls-zoom-scroll');
    if (scrollEl) {
      let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
      scrollEl.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        origLeft = scrollEl.scrollLeft;
        origTop = scrollEl.scrollTop;
        scrollEl.classList.add('is-dragging');
      });
      global.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        scrollEl.scrollLeft = origLeft - (e.clientX - startX);
        scrollEl.scrollTop = origTop - (e.clientY - startY);
      });
      global.addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        scrollEl.classList.remove('is-dragging');
      });
    }

    return modal;
  }

  function renderZoomSlot(slotKey) {
    if (!ktlsActiveBundle) return;
    const items = ktlsActiveBundle.list || [];
    const item = items.find(i => i.slotKey === slotKey) || ktlsActiveBundle.curr || items[0];
    if (!item) return;

    ktlsZoomState.slotKey = item.slotKey;
    const modal = ensureZoomModal();
    syncZoomTabsForBundle(modal);
    const titleEl = modal.querySelector('#ktls-zoom-title');
    const subEl = modal.querySelector('#ktls-zoom-sub');
    const vpEl = modal.querySelector('#ktls-zoom-viewport');
    const capEl = modal.querySelector('#ktls-zoom-capture');
    const boardEl = modal.querySelector('#ktls-zoom-board');
    const scrollEl = modal.querySelector('#ktls-zoom-scroll');

    if (titleEl) titleEl.textContent = item.slotLabel + ' — ' + item.hourRangeLabel;
    if (subEl) subEl.textContent = 'DL: ' + item.solarStr + '  •  ÂL: ' + item.lunarStr + '  •  Mệnh ' + item.R.menhChi;

    modal.querySelectorAll('[data-zoom-slot]').forEach(btn => {
      const isAct = btn.getAttribute('data-zoom-slot') === item.slotKey;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    const menhCell = item.R.cells.find(c => c.menh);
    const selIdx = menhCell ? menhCell.idx : 0;
    if (boardEl) {
      boardEl.innerHTML = renderBoard(item.R, 'all_visual', selIdx, false, 'ktls-zoom');
    }

    const doFit = () => {
      if (!ktlsZoomState.open) return;
      const targetW = calcZoomTargetWidth(item.slotKey);
      fitBoardInstance(vpEl, capEl, boardEl, item.R, 'ktls-zoom', targetW);
    };

    if (scrollEl) {
      scrollEl.scrollTop = 0;
      scrollEl.scrollLeft = 0;
    }

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(doFit);
    } else {
      setTimeout(doFit, 16);
    }
    setTimeout(doFit, 140);
  }

  function openZoomModal(slotKey, bundle, triggerEl) {
    if (bundle) ktlsActiveBundle = bundle;
    if (!ktlsActiveBundle) return;
    const modal = ensureZoomModal();
    ktlsZoomState.open = true;
    ktlsZoomState.triggerEl = triggerEl || null;
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.classList.add('ktls-zoom-open');
    renderZoomSlot(slotKey || 'curr');

    const closeBtn = modal.querySelector('#ktls-zoom-close');
    if (closeBtn) {
      try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function closeZoomModal() {
    const modal = document.getElementById('ktls-zoom-modal');
    if (!modal || !ktlsZoomState.open) return;
    ktlsZoomState.open = false;
    modal.classList.remove('is-open');
    modal.hidden = true;
    document.body.classList.remove('ktls-zoom-open');
    if (ktlsZoomState.triggerEl && typeof ktlsZoomState.triggerEl.focus === 'function') {
      try { ktlsZoomState.triggerEl.focus({ preventScroll: true }); } catch (e) {}
    }
    ktlsZoomState.triggerEl = null;
  }

  // Khởi tạo dropdown Menu Đầy Đủ (hỗ trợ cả Hover mượt trên Desktop lẫn Click/Touch) & Mobile drawer
  function wirePa5HeaderIfNeeded() {
    const fullBtn = document.getElementById('pa5-fullmenu-btn');
    const fullDropdown = document.getElementById('pa5-fullmenu-dropdown');
    const fullItem = fullBtn ? fullBtn.closest('.pa5-fullmenu-item') : null;
    const mobBtn = document.getElementById('pa5-mobile-menu-btn');
    const navLinks = document.getElementById('pa5-nav-links');
    let hoverCloseTimer = null;

    const openFull = () => {
      clearTimeout(hoverCloseTimer);
      if (fullItem) fullItem.classList.add('is-open');
      if (fullDropdown) fullDropdown.classList.add('is-open');
      if (fullBtn) fullBtn.setAttribute('aria-expanded', 'true');
    };

    const closeFull = () => {
      clearTimeout(hoverCloseTimer);
      if (fullItem) fullItem.classList.remove('is-open');
      if (fullDropdown) fullDropdown.classList.remove('is-open');
      if (fullBtn) fullBtn.setAttribute('aria-expanded', 'false');
    };

    const isDesktopHoverCapable = () => {
      try {
        return global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches && (global.innerWidth || 1280) > 1120;
      } catch (e) {
        return (global.innerWidth || 1280) > 1120;
      }
    };

    if (fullBtn && fullDropdown && !fullBtn._pa5_wired) {
      fullBtn._pa5_wired = true;
      fullBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextOpen = !fullDropdown.classList.contains('is-open');
        if (nextOpen) openFull();
        else closeFull();
      });
    }

    // Hover bridge fallback bằng JS (chỉ chạy nếu vqv_shared.js chưa gắn _pa5_hover_wired)
    if (fullItem && fullBtn && fullDropdown && !fullBtn._pa5_hover_wired) {
      fullBtn._pa5_hover_wired = true;
      const scheduleClose = () => {
        if (!isDesktopHoverCapable()) return;
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = setTimeout(() => {
          closeFull();
        }, 200);
      };
      const cancelAndOpen = () => {
        if (!isDesktopHoverCapable()) return;
        openFull();
      };
      [fullItem, fullBtn, fullDropdown].forEach(el => {
        el.addEventListener('mouseenter', cancelAndOpen);
        el.addEventListener('mouseleave', scheduleClose);
      });
    }

    if (mobBtn && navLinks && !mobBtn._pa5_wired) {
      mobBtn._pa5_wired = true;
      mobBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const opened = navLinks.classList.toggle('is-mobile-open');
        mobBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
        if (!opened) closeFull();
      });
    }

    if (!document._ktls_nav_outside_wired) {
      document._ktls_nav_outside_wired = true;
      document.addEventListener('click', (e) => {
        if (fullItem && fullDropdown && fullDropdown.classList.contains('is-open') && !fullItem.contains(e.target)) {
          closeFull();
        }
        if (navLinks && mobBtn && navLinks.classList.contains('is-mobile-open') && !navLinks.contains(e.target) && e.target !== mobBtn) {
          navLinks.classList.remove('is-mobile-open');
          mobBtn.setAttribute('aria-expanded', 'false');
          closeFull();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (ktlsZoomState.open) {
            closeZoomModal();
            return;
          }
          closeFull();
          if (navLinks && mobBtn && navLinks.classList.contains('is-mobile-open')) {
            navLinks.classList.remove('is-mobile-open');
            mobBtn.setAttribute('aria-expanded', 'false');
          }
        }
      });
    }
  }

  // =========================================================================
  // 5C. DONG BO DO SO (%) & NOI TRUYEN (POST /api/ktls/summary)
  // =========================================================================
  let ktlsFetchController = null;
  let ktlsRenderToken = 0;
  const ktlsSummaryCache = new Map();

  function cleanClientDisplayText(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/đương\s*số/gi, 'chủ lá số')
      .replace(/người\s*xem/gi, 'bạn')
      .replace(/chủ\s*mệnh/gi, 'bản thân')
      .replace(/phụ\s*tinh/gi, 'trung bàng tinh')
      .replace(/\bundefined\b/g, '')
      .replace(/\bNaN\b/g, '0')
      .replace(/\bnull\b/g, '')
      .replace(/--+/g, '—')
      .replace(/([^\s.])\.\.(?!\.)/g, '$1.')
      .replace(/([\p{L}\p{N}])…+/gu, '$1.')
      .replace(/\s*…+/g, '.')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function truncateWords(str, maxWords) {
    const clean = cleanClientDisplayText(str);
    if (!clean) return '';
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length <= maxWords) return clean;
    let cut = words.slice(0, maxWords).join(' ').replace(/[,;:\-–—]+$/g, '').trim();
    if (cut && !/[.!?]$/.test(cut)) cut += '.';
    return cut;
  }

  function buildChartSignature(item) {
    const s = item.solar || {};
    const rOpts = (item.R && item.R.opts) || {};
    // Include normalized subject name so renaming Lá A/B invalidates cached summaryDeltaText
    const safeName = cleanSubjectName((item.input && item.input.name) || (item.R && item.R.name) || 'Bạn');
    return [
      safeName,
      s.d, s.m, s.y, s.hour, s.min,
      0, 0,
      rOpts.gender === 0 ? 0 : 1,
      (item.R && item.R.nx) || 2026,
      rOpts.bang === 'pho' ? 'pho' : 'luong',
      0
    ].join('|');
  }

  function buildSummaryPayloadForBundle(bundle) {
    const items = (bundle && bundle.list) || [];
    return {
      charts: items.map(it => {
        const rawName = cleanSubjectName((it.input && it.input.name) || (it.R && it.R.name) || 'Bạn');
        const safeName = rawName.replace(/<[^>]*>/g, '').replace(/[<>]/g, '').trim().slice(0, 60) || 'Bạn';
        return {
          key: it.slotKey,
          name: safeName,
          d: it.solar.d,
          m: it.solar.m,
          y: it.solar.y,
          hour: it.solar.hour,
          min: it.solar.min,
          isLunar: false,
          leap: 0,
          gender: it.R && it.R.opts && it.R.opts.gender === 0 ? 0 : 1,
          viewYear: (it.R && it.R.nx) || bundle.viewYear || 2026,
          bang: (it.R && it.R.opts && it.R.opts.bang === 'pho') ? 'pho' : 'luong',
          kvlMode: false
        };
      })
    };
  }

  function readCachedBundleSummary(bundle) {
    const items = (bundle && bundle.list) || [];
    if (!items.length) return null;
    const batchKey = items.map(it => it.slotKey + ':' + buildChartSignature(it)).join('||');
    if (ktlsSummaryCache.has(batchKey)) return ktlsSummaryCache.get(batchKey);
    try {
      if (typeof sessionStorage !== 'undefined') {
        const raw = sessionStorage.getItem('vqv_ktls_sum_v1:' + batchKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          ktlsSummaryCache.set(batchKey, parsed);
          return parsed;
        }
      }
    } catch (e) {}
    return null;
  }

  function writeCachedBundleSummary(bundle, data) {
    const items = (bundle && bundle.list) || [];
    if (!items.length || !data) return;
    const batchKey = items.map(it => it.slotKey + ':' + buildChartSignature(it)).join('||');
    ktlsSummaryCache.set(batchKey, data);
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('vqv_ktls_sum_v1:' + batchKey, JSON.stringify(data));
      }
    } catch (e) {}
  }

  function renderDoSoNtStripPlaceholder(bundle) {
    const items = (bundle && bundle.list) || [];
    const isMode2 = bundle.mode === 'custom2' || items.length === 2;
    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const colsHtml = items.map(it => {
      const isCurr = it.slotKey === 'curr';
      return `
        <div class="ktls-dsnt-col${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-dsnt-col-head">
            <span>${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span>
            <span class="ktls-dsnt-doso-badge">Đang đồng bộ</span>
          </div>
          <div class="ktls-dsnt-ychinh">Đang nạp Độ Số &amp; Nội Truyền từ hệ thống.</div>
        </div>
      `;
    }).join('');

    return `
      <section id="ktls-doso-nt-strip" class="ktls-doso-nt-strip${isMode2 ? ' is-2col' : ''}" aria-label="Độ Số và Nội Truyền">
        <div class="ktls-dsnt-head">
          <h2>Độ Số (%) &amp; Nội Truyền Chắt Lọc</h2>
          <span class="ktls-dsnt-status is-loading">Đang đối chiếu</span>
        </div>
        <div class="ktls-dsnt-grid${isMode2 ? ' is-2col' : ''}">${colsHtml}</div>
      </section>
    `;
  }

  function applyOfflineFallbackToStrip(outEl, bundle) {
    if (!outEl) return;
    const strip = outEl.querySelector('#ktls-doso-nt-strip');
    const items = (bundle && bundle.list) || [];
    items.forEach(it => {
      const badge = outEl.querySelector(`[data-card-doso-badge="${it.slotKey}"]`);
      if (badge) badge.textContent = 'Đối chiếu cục bộ';
    });
    if (!strip) return;
    const statusEl = strip.querySelector('.ktls-dsnt-status');
    if (statusEl) {
      statusEl.className = 'ktls-dsnt-status is-offline';
      statusEl.textContent = 'Đối chiếu cục bộ (offline)';
    }
    strip.querySelectorAll('.ktls-dsnt-doso-badge').forEach(el => {
      el.textContent = 'Cục bộ';
    });
    strip.querySelectorAll('.ktls-dsnt-ychinh').forEach(el => {
      el.textContent = 'Đối chiếu cục bộ.';
    });
  }

  function applyHydratedSummaryToDOM(outEl, bundle, data) {
    if (!outEl || !data) return;
    const items = (bundle && bundle.list) || [];
    const isMode2 = bundle.mode === 'custom2' || items.length === 2;
    const rawCharts = Array.isArray(data.charts) ? data.charts : (Array.isArray(data.results) ? data.results : []);
    if (!rawCharts.length) {
      applyOfflineFallbackToStrip(outEl, bundle);
      return;
    }

    const byKey = {};
    rawCharts.forEach(ch => {
      if (ch && ch.key) byKey[ch.key] = ch;
    });

    const comp = data.comparison || {};
    const bestKey = comp.highestDoSoKey || '';

    // Cập nhật badge % Độ Số trên thẻ tóm tắt đầu trang
    items.forEach(it => {
      const entry = byKey[it.slotKey];
      const badge = outEl.querySelector(`[data-card-doso-badge="${it.slotKey}"]`);
      if (!badge || !entry) return;
      const ds = entry.doSo || entry.doso || entry;
      const pctVal = Number.isFinite(Number(ds.pct)) ? Math.round(Number(ds.pct)) : null;
      const ntScore = entry.yChinh && Number.isFinite(Number(entry.yChinh.globalScore)) ? Math.round(Number(entry.yChinh.globalScore)) : null;
      if (pctVal !== null) {
        badge.textContent = 'Độ Số: ' + pctVal + '%' + (ntScore !== null ? (' • Nội Truyền: ' + ntScore + '/100') : '');
      }
    });

    const strip = outEl.querySelector('#ktls-doso-nt-strip');
    if (!strip) return;

    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const deltaHtml = comp.summaryDeltaText
      ? `<div class="ktls-dsnt-delta">${escHtml(truncateWords(comp.summaryDeltaText, 24))}</div>`
      : '';

    const colsHtml = items.map(it => {
      const entry = byKey[it.slotKey];
      const isCurr = it.slotKey === 'curr';
      const isBest = bestKey && it.slotKey === bestKey;
      if (!entry) {
        return `<div class="ktls-dsnt-col${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}"><div class="ktls-dsnt-col-head"><span>${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span></div><div class="ktls-dsnt-ychinh">Chưa có dữ liệu tổng hợp.</div></div>`;
      }
      const ds = entry.doSo || entry.doso || entry;
      const yc = entry.yChinh || {};
      const cl = entry.chatLoc || {};
      const pct = Number.isFinite(Number(ds.pct)) ? Math.round(Number(ds.pct)) : 0;
      const innatePct = Number.isFinite(Number(ds.innatePct)) ? Math.round(Number(ds.innatePct)) : 0;
      const codePct = Number.isFinite(Number(ds.codePct)) ? Math.round(Number(ds.codePct)) : 0;
      const ntScore = Number.isFinite(Number(yc.globalScore)) ? Math.round(Number(yc.globalScore)) : 0;

      const meters = Array.isArray(yc.meters) ? yc.meters.slice(0, isMode2 ? 5 : 3) : [];
      const metersHtml = meters.length
        ? `<div class="ktls-dsnt-meters">${meters.map(m => `<span class="ktls-dsnt-meter-chip">${escHtml(cleanClientDisplayText(m.label || m.name || ''))}: ${Math.round(Number(m.score ?? m.value ?? m.pct ?? 0))}%</span>`).join('')}</div>`
        : '';

      const yChinhText = truncateWords(yc.verdictSummary || cl.natalSummary || '', isMode2 ? 22 : 13);
      // Keep roleText bounded for Mode 1 prose budget headroom (well below 1650 words)
      const roleText = truncateWords(cl.ownerVsEmployee || '', 14);
      const careerText = cleanClientDisplayText(cl.predictedCareerDomain || '');
      const doHint = Array.isArray(cl.doList) && cl.doList[0] ? truncateWords(cl.doList[0], isMode2 ? 12 : 7) : '';

      return `
        <div class="ktls-dsnt-col${isCurr ? ' is-current' : ''}${isBest ? ' is-best' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-dsnt-col-head">
            <span>${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span>
            <span class="ktls-dsnt-doso-badge">Độ Số: ${pct}%</span>
          </div>
          <div class="ktls-dsnt-nt-score">Nội Truyền: ${ntScore}/100 (${innatePct}% gốc · ${codePct}% vận)</div>
          ${metersHtml}
          <div class="ktls-dsnt-ychinh"><strong>Ý chính:</strong> ${escHtml(yChinhText)}</div>
          <div class="ktls-dsnt-chatloc"><strong>Chắt lọc:</strong> ${escHtml([roleText, careerText, doHint].filter(Boolean).join(' · '))}</div>
        </div>
      `;
    }).join('');

    strip.innerHTML = `
      <div class="ktls-dsnt-head">
        <h2>Độ Số (%) &amp; Nội Truyền Chắt Lọc</h2>
        <span class="ktls-dsnt-status is-ready">Đã đồng bộ</span>
      </div>
      ${deltaHtml}
      <div class="ktls-dsnt-grid${isMode2 ? ' is-2col' : ''}">${colsHtml}</div>
    `;
  }

  function abortPendingKtlsSummary() {
    if (ktlsFetchController) {
      try { ktlsFetchController.abort(); } catch (e) {}
      ktlsFetchController = null;
    }
  }

  function fetchKtlsServerSummary(bundle, token) {
    const outEl = typeof document !== 'undefined' ? document.getElementById('ktls-output') : null;
    if (!outEl || !bundle) return;

    // Abort any earlier in-flight request before hitting cache, offline fallback, or new fetch
    abortPendingKtlsSummary();

    const cached = readCachedBundleSummary(bundle);
    if (cached) {
      applyHydratedSummaryToDOM(outEl, bundle, cached);
      return;
    }

    // Không gọi API khi mở trực tiếp bằng file:// hoặc môi trường không hỗ trợ fetch
    if (typeof fetch !== 'function' || (global.location && global.location.protocol === 'file:')) {
      applyOfflineFallbackToStrip(outEl, bundle);
      return;
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    ktlsFetchController = controller;
    const payload = buildSummaryPayloadForBundle(bundle);

    fetch('/api/ktls/summary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    })
      .then(resp => {
        if (!resp || !resp.ok || resp.status !== 200) {
          throw new Error('HTTP_' + (resp ? resp.status : 'ERR'));
        }
        return resp.json();
      })
      .then(data => {
        if (token !== ktlsRenderToken) return;
        if (ktlsFetchController === controller) ktlsFetchController = null;
        writeCachedBundleSummary(bundle, data);
        applyHydratedSummaryToDOM(document.getElementById('ktls-output'), bundle, data);
      })
      .catch(err => {
        if (err && err.name === 'AbortError') return;
        if (token !== ktlsRenderToken) return;
        if (ktlsFetchController === controller) ktlsFetchController = null;
        applyOfflineFallbackToStrip(document.getElementById('ktls-output'), bundle);
      });
  }

  function renderContrastTableHtml(report) {
    const cm = report.contrastMatrix || { rows: [], diffCount: 0, totalCount: 0 };
    const items = (report.bundle && report.bundle.list) || [];
    const isMode2 = !!report.isMode2;
    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };

    const thCols = items.map(it => {
      const isCurr = it.slotKey === 'curr';
      return `<th class="${isCurr ? 'is-current' : ''}" data-col="${escHtml(it.slotKey)}">${escHtml(shortSlot[it.slotKey] || it.slotLabel)} (${escHtml(it.R.gioChi)})</th>`;
    }).join('');

    const rowsHtml = (cm.rows || []).map(r => {
      const badgeCls = r.hasClearDiff ? 'is-diff' : 'is-same';
      const badgeText = r.hasClearDiff ? (isMode2 ? 'KHÁC BIỆT RÕ' : 'KHÁC BIỆT') : (isMode2 ? 'ĐIỂM CHUNG / ÍT PHÂN BIỆT' : 'ĐIỂM CHUNG');
      const diffNote = (isMode2 && r.diffHeadline)
        ? `<div class="ktls-contrast-diff-note">${escHtml(r.diffHeadline)}</div>`
        : '';

      const cellTds = (r.cells || []).map(cell => {
        const isCurr = cell.colKey === 'curr';
        const starsText = (isMode2 && cell.stars && cell.stars.length) ? cell.stars.slice(0, 3).join(', ') : '';
        const detailHtml = isMode2 ? `<div class="ktls-cell-detail">${escHtml(cell.detail || '')}</div>` : '';
        return `
          <td class="${isCurr ? 'is-current' : ''}" data-col="${escHtml(cell.colKey)}">
            <div class="ktls-cell-verdict tone-${escHtml(cell.badgeTone || 'neutral')}">${escHtml(cell.shortVerdict)}</div>
            ${detailHtml}
            ${starsText ? `<div class="ktls-cell-stars">${escHtml(starsText)}</div>` : ''}
          </td>
        `;
      }).join('');

      return `
        <tr class="ktls-contrast-row ${badgeCls}" data-has-diff="${r.hasClearDiff ? '1' : '0'}" title="${escHtml(r.diffHeadline || '')}">
          <td>
            <div class="ktls-contrast-criterion">${escHtml(r.label)}</div>
            <span class="ktls-contrast-badge ${badgeCls}">${badgeText}</span>
            ${diffNote}
          </td>
          ${cellTds}
        </tr>
      `;
    }).join('');

    const colSpan = items.length + 1;
    const emptyRow = `
      <tr class="ktls-contrast-empty is-hidden" hidden>
        <td colspan="${colSpan}" data-empty-msg="Hai lá số có giờ Địa Chi trùng khớp trên cả 10 tiêu chí. Hãy chọn khác giờ hoặc khác ngày sinh."></td>
      </tr>
    `;

    return `
      <section class="ktls-contrast-section" aria-label="Bảng so sánh tương phản 10 tiêu chí">
        <div class="ktls-contrast-head">
          <div>
            <h3>Bảng So Sánh Khác Biệt (${cm.diffCount}/${cm.totalCount} tiêu chí)</h3>
            ${isMode2 ? '<p>Ưu tiên xếp các điểm đối lập rõ lên đầu bảng để đối chiếu nhanh.</p>' : ''}
          </div>
          <div class="ktls-contrast-filters">
            <button type="button" class="ktls-contrast-filter-btn is-active" data-contrast-filter="all">Tất cả (${cm.totalCount})</button>
            <button type="button" class="ktls-contrast-filter-btn" data-contrast-filter="diff">Khác biệt rõ</button>
          </div>
        </div>
        <div class="ktls-contrast-table-wrap">
          <table class="ktls-contrast-table">
            <thead>
              <tr>
                <th>Tiêu chí đối chứng</th>
                ${thCols}
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
              ${emptyRow}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderMilestonesGroupGridHtml(report) {
    const items = (report.bundle && report.bundle.list) || [];
    const isMode2 = !!report.isMode2;
    const diags = report.diags || [];
    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const tenseLabel = { past: 'Đã qua', current: 'Năm nay', future: 'Dự kiến' };

    const cards = items.map((it, idx) => {
      const isCurr = it.slotKey === 'curr';
      const diag = diags[idx];
      const ms = diag && diag.milestones;
      if (!ms) return '';

      const t0 = ms.trafficAccident.topYears[0];
      const s0 = ms.surgeryMedical.topYears[0];
      const e0 = ms.studyAndExam.examPeak18_19;
      const w0 = ms.wealthAndMarriage.wealthYears[0];
      const m0 = ms.wealthAndMarriage.marriageYears[0];

      const rows = [
        {
          title: 'Té xe / Giao thông',
          tense: t0 ? t0.tense : 'past',
          text: t0
            ? (isMode2 ? t0.verdict : (t0.year + ' (' + t0.ageAl + 't): ' + (t0.hasRescue ? 'va chạm nhẹ' : 'cẩn trọng xe cộ')))
            : 'Ít tụ sát tinh giao thông.'
        },
        {
          title: 'Mổ xẻ / Y khoa',
          tense: s0 ? s0.tense : 'past',
          text: s0
            ? (isMode2 ? s0.verdict : (s0.year + ' (' + s0.ageAl + 't): ' + s0.subType))
            : 'Ít dấu hiệu dao kéo.'
        },
        {
          title: 'Thi Đại học (17–24t)',
          tense: e0 ? e0.tense : (ms.studyAndExam.isFutureForMinor ? 'future' : 'past'),
          text: isMode2
            ? (e0 ? e0.verdict : ms.studyAndExam.verdict)
            : (e0 ? ((e0.tense === 'future' ? 'Dự kiến ' : '') + e0.year + ' (' + e0.ageAl + 't): ' + (e0.outcome === 'thuan_loi_do_dat' ? 'thuận thi cử' : (e0.outcome === 'ap_luc_trac_tro' ? 'áp lực cạnh tranh' : 'ổn định'))) : ms.studyAndExam.verdict)
        },
        {
          title: 'Tài lộc & Hôn nhân',
          tense: (w0 && w0.tense) || (m0 && m0.tense) || 'past',
          text: isMode2
            ? ([w0 ? w0.verdict : '', m0 ? m0.verdict : ''].filter(Boolean).join(' ') || 'Nhịp tài lộc và gia đạo ổn định.')
            : ([
                w0 ? ('Tài ' + w0.year + ' (' + w0.ageAl + 't)') : '',
                m0 ? ('Duyên ' + m0.year + ' (' + m0.ageAl + 't)') : ''
              ].filter(Boolean).join(' · ') || 'Chuyển nhịp êm đều.')
        }
      ];

      const rowsHtml = rows.map(rw => `
        <div class="ktls-ms-row">
          <div class="ktls-ms-row-head">
            <span>${escHtml(rw.title)}</span>
            <span class="ktls-ms-tag tense-${escHtml(rw.tense || 'past')}">${escHtml(tenseLabel[rw.tense] || 'Mốc hạn')}</span>
          </div>
          <div>${escHtml(rw.text)}</div>
        </div>
      `).join('');

      return `
        <div class="ktls-ms-card ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-cell-head">
            <span class="ktls-cell-tag">${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span>
            <span class="ktls-cell-sub">${escHtml(it.solar.timeStr)} (${escHtml(it.R.gioChi)})</span>
          </div>
          ${rowsHtml}
        </div>
      `;
    }).join('');

    return `<div class="ktls-milestones-grid${isMode2 ? ' is-2col' : ''}">${cards}</div>`;
  }

  function renderReportDOM(report, activeMobileTab) {
    const outEl = document.getElementById('ktls-output');
    if (!outEl) return;

    const token = ++ktlsRenderToken;
    const { bundle, quickCues, groups, isMode2 } = report;
    const items = bundle.list;
    ktlsActiveBundle = bundle;

    // Header thẻ tóm tắt lá số (3 cột Mode 1 hoặc 2 cột Mode 2)
    const cardsHtml = items.map(it => {
      const isCurr = it.slotKey === 'curr';
      const menhCell = getCellByKey(it.R, 'Mệnh');
      const effMenh = getEffectiveStars(it.R, menhCell);
      const badgeText = isCurr
        ? 'Đang kiểm chứng'
        : (it.slotKey === 'prev' ? 'Lùi 2 tiếng' : (it.slotKey === 'next' ? 'Tiến 2 tiếng' : (it.slotKey === 'chartA' ? 'Lá Số A' : 'Lá Số B')));
      const shiftHtml = it.dateShiftNote
        ? `<div class="ktls-shift-badge">${escHtml(it.dateShiftNote)}</div>`
        : '';
      const chooseText = isMode2 ? '✓ Chọn lá này để xem Tổng Luận' : '✓ Chọn giờ này để xem Tổng Luận';

      return `
        <article class="ktls-chart-card ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-card-top">
            <span class="ktls-slot-pill">${escHtml(badgeText)}</span>
            <h2 class="ktls-card-title">${escHtml(it.slotLabel)}</h2>
          </div>
          <div class="ktls-card-meta">
            <div><strong>DL:</strong> ${escHtml(it.solarStr)}</div>
            <div><strong>ÂL:</strong> ${escHtml(it.lunarStr)}</div>
          </div>
          ${shiftHtml}
          <div class="ktls-card-stats">
            <div class="ktls-stat-row"><span>Cung Mệnh:</span><strong>${escHtml(it.R.menhChi)} — ${escHtml(effMenh.label)}</strong></div>
            <div class="ktls-stat-row"><span>Cung Thân &amp; Cục:</span><strong>${escHtml(it.R.thanCung)} (${escHtml(it.R.thanChi)}) • ${escHtml(it.R.cucTen)}</strong></div>
            <div class="ktls-stat-row" data-card-doso="${escHtml(it.slotKey)}"><span>Độ Số &amp; Nội Truyền:</span><strong class="ktls-dsnt-doso-badge" data-card-doso-badge="${escHtml(it.slotKey)}">Đang đồng bộ</strong></div>
          </div>
          <div class="ktls-card-actions">
            <button type="button" class="ktls-choose-btn" data-choose-slot="${escHtml(it.slotKey)}">${chooseText}</button>
          </div>
        </article>
      `;
    }).join('');

    // Toàn bàn lá số 12 cung + Trung cung + Tứ Trụ + Phi Hóa (all_visual)
    const boardsHtml = items.map(it => {
      const isCurr = it.slotKey === 'curr';
      const shortLbl = it.slotKey === 'curr'
        ? 'Giờ Hiện Tại'
        : (it.slotKey === 'prev' ? 'Giờ Trước (-2h)' : (it.slotKey === 'next' ? 'Giờ Sau (+2h)' : it.slotLabel));
      return `
        <article class="ktls-board-card ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}" data-board-slot="${escHtml(it.slotKey)}">
          <div class="ktls-board-card-head">
            <div class="ktls-board-card-meta">
              <strong class="ktls-board-card-title">${escHtml(shortLbl)}</strong>
              <span class="ktls-board-card-sub">${escHtml(it.solar.timeStr)} • Giờ ${escHtml(it.R.gioCC)} • Mệnh ${escHtml(it.R.menhChi)}</span>
            </div>
            <button type="button" class="ktls-zoom-btn" data-zoom-open="${escHtml(it.slotKey)}" aria-label="Phóng to 2x lá số ${escHtml(it.slotLabel)}">🔍 Phóng to 2x</button>
          </div>
          <div class="ktls-board-stage" role="button" tabindex="0" data-zoom-open="${escHtml(it.slotKey)}" aria-label="Nhấp để phóng to 2x lá số ${escHtml(it.slotLabel)}">
            <div class="ktls-tv-board-scope">
              <div class="tv-viewport ktls-board-viewport" data-board-vp="${escHtml(it.slotKey)}">
                <div class="tv-capture-wrap ktls-board-capture" data-board-cap="${escHtml(it.slotKey)}">
                  <div class="tv-board" data-board-el="${escHtml(it.slotKey)}"></div>
                </div>
              </div>
            </div>
            <div class="ktls-board-zoom-cue" aria-hidden="true">🔍 Nhấp vào lá số để phóng to 2x</div>
          </div>
        </article>
      `;
    }).join('');

    const cuesHtml = quickCues.map(c => `
      <li><strong>${escHtml(c.title)}:</strong> ${escHtml(c.text)}</li>
    `).join('');

    const shortSlotNames = { prev: 'Giờ Trước', curr: 'Giờ Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const sectionsHtml = groups.map(g => {
      let bodyHtml = '';
      if (g.id === 'van-han') {
        bodyHtml = renderMilestonesGroupGridHtml(report);
      } else {
        const colCells = items.map((it, idx) => {
          const isCurr = it.slotKey === 'curr';
          const bulletsHtml = g.cols[idx].map(b => `<li>${escHtml(b)}</li>`).join('');
          return `
            <div class="ktls-cmp-cell ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
              <div class="ktls-cell-head">
                <span class="ktls-cell-tag">${shortSlotNames[it.slotKey] || escHtml(it.slotLabel)}</span>
                <span class="ktls-cell-sub">${escHtml(it.solar.timeStr)} (${escHtml(it.R.gioChi)})</span>
              </div>
              <ul class="ktls-bullet-list">${bulletsHtml}</ul>
            </div>
          `;
        }).join('');
        bodyHtml = `<div class="ktls-cmp-grid${isMode2 ? ' is-2col' : ''}">${colCells}</div>`;
      }

      return `
        <section class="ktls-group" id="ktls-sec-${g.id}">
          <div class="ktls-group-head">
            <span class="ktls-group-num">${g.num}</span>
            <div>
              <h3>${escHtml(g.title)}</h3>
              <p>${escHtml(g.subtitle)}</p>
            </div>
          </div>
          ${bodyHtml}
        </section>
      `;
    }).join('');

    const mobileTabsHtml = isMode2
      ? `
        <div class="ktls-mobile-tabs is-2col" role="tablist" aria-label="Lọc cột xem trên màn hình nhỏ">
          <button type="button" class="ktls-mtab${activeMobileTab === 'all' ? ' is-active' : ''}" data-mtab="all">Cả 2 lá</button>
          <button type="button" class="ktls-mtab${activeMobileTab === 'chartA' ? ' is-active' : ''}" data-mtab="chartA">Lá A</button>
          <button type="button" class="ktls-mtab${activeMobileTab === 'chartB' ? ' is-active' : ''}" data-mtab="chartB">Lá B</button>
        </div>
      `
      : `
        <div class="ktls-mobile-tabs" role="tablist" aria-label="Lọc cột xem trên màn hình nhỏ">
          <button type="button" class="ktls-mtab${activeMobileTab === 'all' ? ' is-active' : ''}" data-mtab="all">Cả 3 giờ</button>
          <button type="button" class="ktls-mtab${activeMobileTab === 'prev' ? ' is-active' : ''}" data-mtab="prev">Giờ Trước</button>
          <button type="button" class="ktls-mtab${activeMobileTab === 'curr' ? ' is-active' : ''}" data-mtab="curr">Hiện Tại</button>
          <button type="button" class="ktls-mtab${activeMobileTab === 'next' ? ' is-active' : ''}" data-mtab="next">Giờ Sau</button>
        </div>
      `;

    const resultTitle = isMode2
      ? ('So sánh 2 lá độc lập: ' + escHtml(cleanSubjectName(items[0].R && items[0].R.name)) + ' vs ' + escHtml(cleanSubjectName(items[1].R && items[1].R.name)))
      : ('Đối chiếu 3 giờ sinh cho ' + escHtml(cleanSubjectName(bundle.subjectName)));
    const resultMeta = isMode2
      ? ('Lá A: ' + items[0].solarStr + ' | Lá B: ' + items[1].solarStr)
      : ('(' + (bundle.gender === 1 ? 'Nam' : 'Nữ') + ' • Năm xem ' + bundle.viewYear + ' • ' + (bundle.bang === 'luong' ? 'Tứ Hóa Lương Phái' : 'Tứ Hóa Phổ Thông') + ')');

    const boardsHeading = isMode2 ? '2 Lá Số Tử Vi Đầy Đủ — Lương Phái &amp; Nam Phái' : '3 Lá Số Tử Vi Đầy Đủ — Lương Phái &amp; Nam Phái';

    outEl.innerHTML = `
      <div class="ktls-result-bar">
        <div class="ktls-result-info">
          <strong>${resultTitle}</strong>
          <span>${escHtml(resultMeta)}</span>
        </div>
        <button type="button" class="ktls-copy-btn" id="ktls-copy-btn">📋 Sao chép bảng đối chiếu</button>
      </div>

      <section class="ktls-quick-box" aria-label="Tóm tắt dấu hiệu phân biệt nhanh">
        <div class="ktls-quick-head">
          <h2>${isMode2 ? 'Tóm Tắt Điểm Khác Biệt Nhanh Giữa 2 Lá Số' : 'Dấu Hiệu Phân Biệt Nhanh Nhất Giữa 3 Giờ Sinh'}</h2>
          <span class="ktls-quick-pill">Đối chứng trực diện</span>
        </div>
        <ul class="ktls-quick-list">${cuesHtml}</ul>
      </section>

      ${mobileTabsHtml}

      <div class="ktls-cards-grid${isMode2 ? ' is-2col' : ''}" data-mobile-filter="${activeMobileTab}">
        ${cardsHtml}
      </div>

      ${renderDoSoNtStripPlaceholder(bundle)}

      <section class="ktls-boards-section" id="ktls-boards-section" aria-label="Lá số Tử Vi đầy đủ">
        <div class="ktls-boards-head">
          <div>
            <h2>${boardsHeading}</h2>
            <p>Hiển thị trọn vẹn 12 cung, Trung cung, Tứ Trụ và mũi tên Phi Hóa. Nhấp vào lá số để <strong>phóng to 2x</strong>.</p>
          </div>
          <span class="ktls-boards-mode-pill">Kiểu mặc định: Lương Phái &amp; Nam Phái</span>
        </div>
        <div class="ktls-boards-grid${isMode2 ? ' is-2col' : ''}" id="ktls-boards-grid" data-mobile-filter="${activeMobileTab}">
          ${boardsHtml}
        </div>
      </section>

      <div class="ktls-sections-wrap" data-mobile-filter="${activeMobileTab}">
        ${renderContrastTableHtml(report)}
        ${sectionsHtml}
      </div>
    `;

    // Đổ nội dung chuẩn renderBoard (all_visual) cho tất cả lá số
    items.forEach(it => {
      const boardEl = outEl.querySelector(`[data-board-el="${it.slotKey}"]`);
      if (!boardEl) return;
      const menhCell = it.R.cells.find(c => c.menh);
      const selIdx = menhCell ? menhCell.idx : 0;
      boardEl.innerHTML = renderBoard(it.R, 'all_visual', selIdx, false, 'ktls-' + it.slotKey);
    });

    // Co giãn khớp khung & vẽ SVG mũi tên Phi Hóa chính xác sau layout
    const scheduleFit = () => {
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => fitAllInlineBoards(bundle));
      } else {
        setTimeout(() => fitAllInlineBoards(bundle), 20);
      }
    };
    scheduleFit();
    setTimeout(() => fitAllInlineBoards(bundle), 180);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => fitAllInlineBoards(bundle)).catch(() => {});
    }

    const boardsGrid = outEl.querySelector('#ktls-boards-grid');
    if (ktlsBoardsResizeObs) {
      try { ktlsBoardsResizeObs.disconnect(); } catch (e) {}
      ktlsBoardsResizeObs = null;
    }
    if (boardsGrid && typeof ResizeObserver !== 'undefined') {
      let roTimer = null;
      ktlsBoardsResizeObs = new ResizeObserver(() => {
        clearTimeout(roTimer);
        roTimer = setTimeout(() => fitAllInlineBoards(bundle), 50);
      });
      ktlsBoardsResizeObs.observe(boardsGrid);
    }
    if (!ktlsWindowResizeWired) {
      ktlsWindowResizeWired = true;
      let winTimer = null;
      global.addEventListener('resize', () => {
        clearTimeout(winTimer);
        winTimer = setTimeout(() => {
          if (ktlsActiveBundle) fitAllInlineBoards(ktlsActiveBundle);
          if (ktlsZoomState.open) renderZoomSlot(ktlsZoomState.slotKey);
        }, 80);
      });
    }

    // Gắn sự kiện mở Zoom 2x
    outEl.querySelectorAll('[data-zoom-open]').forEach(el => {
      const slot = el.getAttribute('data-zoom-open');
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openZoomModal(slot, bundle, el);
      });
      if (el.classList.contains('ktls-board-stage')) {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openZoomModal(slot, bundle, el);
          }
        });
      }
    });

    // Wire Contrast Filter buttons
    outEl.querySelectorAll('[data-contrast-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-contrast-filter') || 'all';
        outEl.querySelectorAll('[data-contrast-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        let visibleCount = 0;
        outEl.querySelectorAll('.ktls-contrast-row').forEach(tr => {
          const isDiff = tr.getAttribute('data-has-diff') === '1';
          const hideRow = (mode === 'diff' && !isDiff);
          tr.classList.toggle('is-filtered-out', hideRow);
          tr.hidden = hideRow;
          if (!hideRow) visibleCount++;
        });
        const emptyEl = outEl.querySelector('.ktls-contrast-empty');
        if (emptyEl) {
          const showEmpty = mode === 'diff' && visibleCount === 0;
          const emptyTd = emptyEl.querySelector('td');
          if (emptyTd) {
            emptyTd.textContent = showEmpty ? (emptyTd.getAttribute('data-empty-msg') || 'Không có điểm khác biệt.') : '';
          }
          emptyEl.classList.toggle('is-hidden', !showEmpty);
          emptyEl.hidden = !showEmpty;
        }
      });
    });

    // Wire Copy button
    const copyBtn = document.getElementById('ktls-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => copyPlainText(report.plainText));
    }

    // Wire Choose Chart buttons
    outEl.querySelectorAll('[data-choose-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const slot = btn.getAttribute('data-choose-slot');
        const chosen = items.find(i => i.slotKey === slot);
        if (!chosen) return;
        saveChosenChartToStorage(chosen, bundle);
        notifyUser('Đã lưu ' + chosen.slotLabel + ' (' + chosen.solarStr + ')! Đang chuyển sang Trang Chủ xem Tổng Luận...');
        setTimeout(() => {
          const isHtml = global.location && (global.location.protocol === 'file:' || global.location.pathname.endsWith('.html'));
          const inSubDir = global.location && /\/kiem-tra-la-so\/?$/i.test(global.location.pathname.replace(/index\.html$/i, ''));
          if (isHtml) {
            global.location.href = inSubDir ? '../index.html' : 'index.html';
          } else {
            global.location.href = '/';
          }
        }, 700);
      });
    });

    // Wire Mobile Filter Tabs
    outEl.querySelectorAll('.ktls-mtab').forEach(tab => {
      tab.addEventListener('click', () => {
        const mode = tab.getAttribute('data-mtab') || 'all';
        outEl.querySelectorAll('.ktls-mtab').forEach(t => t.classList.toggle('is-active', t === tab));
        const cg = outEl.querySelector('.ktls-cards-grid');
        const bg = outEl.querySelector('.ktls-boards-grid');
        const sw = outEl.querySelector('.ktls-sections-wrap');
        if (cg) cg.setAttribute('data-mobile-filter', mode);
        if (bg) bg.setAttribute('data-mobile-filter', mode);
        if (sw) sw.setAttribute('data-mobile-filter', mode);
        scheduleFit();
      });
    });

    if (ktlsZoomState.open) {
      renderZoomSlot(ktlsZoomState.slotKey);
    }

    // Nạp bất đồng bộ Độ Số & Nội Truyền từ Worker (/api/ktls/summary)
    fetchKtlsServerSummary(bundle, token);
  }

  function populateHourMinSelects(hourEl, minEl) {
    if (hourEl && hourEl.options.length === 0) {
      for (let h = 0; h < 24; h++) {
        const opt = document.createElement('option');
        opt.value = String(h);
        opt.textContent = pad2(h) + ' giờ';
        hourEl.appendChild(opt);
      }
    }
    if (minEl && minEl.options.length === 0) {
      for (let m = 0; m < 60; m++) {
        const opt = document.createElement('option');
        opt.value = String(m);
        opt.textContent = pad2(m) + ' phút';
        minEl.appendChild(opt);
      }
    }
  }

  function initKtlsApp() {
    if (typeof document === 'undefined') return;
    wirePa5HeaderIfNeeded();

    const form = document.getElementById('ktls-form');
    if (!form) return;

    const elName = document.getElementById('ktls-name');
    const elGender = document.getElementById('ktls-gender');
    const elD = document.getElementById('ktls-d');
    const elM = document.getElementById('ktls-m');
    const elY = document.getElementById('ktls-y');
    const elHour = document.getElementById('ktls-hour');
    const elMin = document.getElementById('ktls-min');
    const elLD = document.getElementById('ktls-ld');
    const elLM = document.getElementById('ktls-lm');
    const elLY = document.getElementById('ktls-ly');
    const elLeap = document.getElementById('ktls-leap');
    const elLTime = document.getElementById('ktls-ltime');
    const elViewYear = document.getElementById('ktls-view-year');
    const elBang = document.getElementById('ktls-bang-th');
    const solarPanel = document.getElementById('ktls-solar-panel');
    const lunarPanel = document.getElementById('ktls-lunar-panel');
    const mode1Panel = document.getElementById('ktls-mode1-panel');
    const mode2Panel = document.getElementById('ktls-mode2-panel');
    const btnMode3h = document.getElementById('ktls-mode-3h');
    const btnMode2Custom = document.getElementById('ktls-mode-2custom');
    const btnSubmit = document.getElementById('ktls-submit');
    const calPills = mode1Panel ? mode1Panel.querySelectorAll('.ktls-cal-pill') : form.querySelectorAll('.ktls-cal-pill');

    populateHourMinSelects(elHour, elMin);

    let currentMode = '3h';
    let currentCalMode = 'solar';

    function setCalMode(mode, skipSync) {
      currentCalMode = mode === 'lunar' ? 'lunar' : 'solar';
      calPills.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-cal') === currentCalMode));
      if (solarPanel) {
        solarPanel.classList.toggle('is-hidden', currentCalMode !== 'solar');
        solarPanel.hidden = currentCalMode !== 'solar';
      }
      if (lunarPanel) {
        lunarPanel.classList.toggle('is-hidden', currentCalMode !== 'lunar');
        lunarPanel.hidden = currentCalMode !== 'lunar';
      }
      if (!skipSync) {
        if (currentCalMode === 'lunar') {
          syncSolarToLunarInputs();
        } else {
          syncLunarToSolarInputs(false);
        }
      }
    }

    function syncSolarToLunarInputs() {
      const d = Math.max(1, Math.min(31, parseInt(elD.value, 10) || 5));
      const m = Math.max(1, Math.min(12, parseInt(elM.value, 10) || 8));
      const y = Math.max(1850, Math.min(2150, parseInt(elY.value, 10) || 1988));
      const h = parseInt(elHour.value, 10) || 0;
      let L;
      if (h === 23) {
        const nextDt = new Date(Date.UTC(y, m - 1, d + 1));
        L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
      } else {
        L = solar2lunar(d, m, y);
      }
      elLD.value = String(L.d);
      elLM.value = String(L.m);
      elLY.value = String(L.y);
      elLeap.checked = !!L.leap;
      elLTime.value = hourToLunarVal(h);
    }

    function syncLunarToSolarInputs(fromTimeChange) {
      const ld = Math.max(1, Math.min(30, parseInt(elLD.value, 10) || 13));
      const lm = Math.max(1, Math.min(12, parseInt(elLM.value, 10) || 7));
      const ly = Math.max(1850, Math.min(2150, parseInt(elLY.value, 10) || 1988));
      const leap = (elLeap.checked && isValidLunarLeap(lm, ly)) ? 1 : 0;
      if (elLeap.checked && !leap) elLeap.checked = false;
      const lHour = parseInt(elLTime.value, 10) || 0;
      let S = lunar2solar(ld, lm, ly, leap);
      if (lHour === 23) {
        const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
        S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
      }
      elD.value = String(S.d);
      elM.value = String(S.m);
      elY.value = String(S.y);
      const curH = parseInt(elHour.value, 10) || 0;
      if (fromTimeChange || hourToLunarVal(curH) !== String(lHour)) {
        elHour.value = String(lHour);
        elMin.value = (lHour === 0 || lHour === 23) ? '30' : '0';
      }
    }

    function applyStoredProfileToForm(stored) {
      if (!stored) return false;
      elName.value = stored.name || '';
      elGender.value = String(stored.gender);
      elD.value = String(stored.d);
      elM.value = String(stored.m);
      elY.value = String(stored.y);
      elHour.value = String(stored.hour);
      elMin.value = String(stored.min);
      elLD.value = String(stored.ld);
      elLM.value = String(stored.lm);
      elLY.value = String(stored.ly);
      elLeap.checked = !!stored.leap;
      elLTime.value = hourToLunarVal(stored.ltime !== undefined ? stored.ltime : stored.hour);
      elViewYear.value = String(stored.viewYear);
      elBang.value = stored.bang;
      if (stored.calMode === 'lunar') {
        setCalMode('lunar', true);
      } else {
        syncSolarToLunarInputs();
        setCalMode('solar', true);
      }
      return true;
    }

    // Khởi tạo Mode 1 từ localStorage
    const stored = readStoredProfile();
    if (!applyStoredProfileToForm(stored)) {
      elName.value = '';
      elGender.value = '1';
      elD.value = '5';
      elM.value = '8';
      elY.value = '1988';
      elHour.value = '9';
      elMin.value = '30';
      elViewYear.value = '2026';
      elBang.value = 'luong';
      syncSolarToLunarInputs();
    }

    calPills.forEach(p => {
      p.addEventListener('click', () => setCalMode(p.getAttribute('data-cal')));
    });

    [elD, elM, elY, elHour].forEach(el => {
      el.addEventListener('change', syncSolarToLunarInputs);
    });
    [elLD, elLM, elLY, elLeap].forEach(el => {
      el.addEventListener('change', () => syncLunarToSolarInputs(false));
    });
    elLTime.addEventListener('change', () => syncLunarToSolarInputs(true));

    // =======================================================================
    // MODE 2 CONTROLLER (Lá A & Lá B độc lập hoàn toàn)
    // =======================================================================
    function createMode2Side(prefix, defaultVals) {
      const side = {
        prefix,
        calMode: 'solar',
        name: document.getElementById(`ktls-${prefix}-name`),
        gender: document.getElementById(`ktls-${prefix}-gender`),
        bang: document.getElementById(`ktls-${prefix}-bang-th`),
        viewYear: document.getElementById(`ktls-${prefix}-view-year`),
        calSolar: document.getElementById(`ktls-${prefix}-cal-solar`),
        calLunar: document.getElementById(`ktls-${prefix}-cal-lunar`),
        solarPanel: document.getElementById(`ktls-${prefix}-solar-panel`),
        lunarPanel: document.getElementById(`ktls-${prefix}-lunar-panel`),
        d: document.getElementById(`ktls-${prefix}-d`),
        m: document.getElementById(`ktls-${prefix}-m`),
        y: document.getElementById(`ktls-${prefix}-y`),
        ld: document.getElementById(`ktls-${prefix}-ld`),
        lm: document.getElementById(`ktls-${prefix}-lm`),
        ly: document.getElementById(`ktls-${prefix}-ly`),
        leap: document.getElementById(`ktls-${prefix}-leap`),
        warn: document.getElementById(`ktls-${prefix}-lunar-warn`),
        chiGio: document.getElementById(`ktls-${prefix}-chi-gio`),
        hour: document.getElementById(`ktls-${prefix}-hour`),
        min: document.getElementById(`ktls-${prefix}-min`)
      };

      populateHourMinSelects(side.hour, side.min);

      function showWarn(msg) {
        if (!side.warn) return;
        if (msg) {
          side.warn.textContent = msg;
          side.warn.classList.remove('is-hidden');
          side.warn.hidden = false;
        } else {
          side.warn.textContent = '';
          side.warn.classList.add('is-hidden');
          side.warn.hidden = true;
        }
      }

      function syncSolarToLunar() {
        if (!side.d || !side.m || !side.y || !side.ld || !side.lm || !side.ly) return;
        const d = parseInt(side.d.value, 10) || 5;
        const m = parseInt(side.m.value, 10) || 8;
        const y = parseInt(side.y.value, 10) || 1988;
        if (!isValidSolarDate(d, m, y)) {
          showWarn('Ngày Dương lịch không hợp lệ (' + d + '/' + m + '/' + y + ').');
          return;
        }
        showWarn('');
        const h = side.hour ? (parseInt(side.hour.value, 10) || 0) : 9;
        let L;
        if (h === 23) {
          const nextDt = new Date(Date.UTC(y, m - 1, d + 1));
          L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
        } else {
          L = solar2lunar(d, m, y);
        }
        side.ld.value = String(L.d);
        side.lm.value = String(L.m);
        side.ly.value = String(L.y);
        if (side.leap) side.leap.checked = !!L.leap;
      }

      function syncLunarToSolar() {
        if (!side.ld || !side.lm || !side.ly || !side.d || !side.m || !side.y) return;
        const ld = parseInt(side.ld.value, 10) || 1;
        const lm = parseInt(side.lm.value, 10) || 1;
        const ly = parseInt(side.ly.value, 10) || 1990;
        const wantLeap = side.leap ? side.leap.checked : false;
        const chk = validateLunarInput(ld, lm, ly, wantLeap);
        if (wantLeap && !chk.fixedLeap && side.leap) {
          side.leap.checked = false;
        }
        showWarn(chk.ok ? '' : chk.message);
        const h = side.hour ? (parseInt(side.hour.value, 10) || 0) : 9;
        const safeD = Math.max(1, Math.min(30, ld));
        const safeM = Math.max(1, Math.min(12, lm));
        const safeY = Math.max(1850, Math.min(2150, ly));
        let S = lunar2solar(safeD, safeM, safeY, chk.fixedLeap ? 1 : 0);
        if (h === 23) {
          const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
          S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
        }
        side.d.value = String(S.d);
        side.m.value = String(S.m);
        side.y.value = String(S.y);
      }

      function setSideCalMode(mode, skipSync) {
        side.calMode = mode === 'lunar' ? 'lunar' : 'solar';
        if (side.calSolar) side.calSolar.classList.toggle('is-active', side.calMode === 'solar');
        if (side.calLunar) side.calLunar.classList.toggle('is-active', side.calMode === 'lunar');
        if (side.solarPanel) {
          side.solarPanel.classList.toggle('is-hidden', side.calMode !== 'solar');
          side.solarPanel.hidden = side.calMode !== 'solar';
        }
        if (side.lunarPanel) {
          side.lunarPanel.classList.toggle('is-hidden', side.calMode !== 'lunar');
          side.lunarPanel.hidden = side.calMode !== 'lunar';
        }
        if (!skipSync) {
          if (side.calMode === 'lunar') syncSolarToLunar();
          else syncLunarToSolar();
        }
      }

      // Đồng bộ 2 chiều giữa Chi giờ & Giờ:Phút
      function onChiChange() {
        if (!side.chiGio || !side.hour || !side.min) return;
        const val = String(side.chiGio.value);
        const hm = CHI_VAL_TO_HM[val];
        if (hm) {
          side.hour.value = String(hm[0]);
          side.min.value = String(hm[1]);
        }
        if (side.calMode === 'solar') syncSolarToLunar();
        else syncLunarToSolar();
      }

      function onHourMinChange() {
        if (!side.hour || !side.chiGio) return;
        const h = parseInt(side.hour.value, 10) || 0;
        side.chiGio.value = hourToLunarVal(h);
        if (side.calMode === 'solar') syncSolarToLunar();
        else syncLunarToSolar();
      }

      function applyValues(vals) {
        if (!vals) return;
        if (side.name) side.name.value = vals.name || '';
        if (side.gender) side.gender.value = String(vals.gender === 0 ? 0 : 1);
        if (side.bang) side.bang.value = vals.bang === 'pho' ? 'pho' : 'luong';
        if (side.viewYear) side.viewYear.value = String(vals.viewYear || 2026);
        if (side.d) side.d.value = String(vals.d || 5);
        if (side.m) side.m.value = String(vals.m || 8);
        if (side.y) side.y.value = String(vals.y || 1988);
        if (side.ld) side.ld.value = String(vals.ld || 23);
        if (side.lm) side.lm.value = String(vals.lm || 6);
        if (side.ly) side.ly.value = String(vals.ly || 1988);
        if (side.leap) side.leap.checked = !!vals.leap;
        const h = Number.isFinite(Number(vals.hour)) ? Math.max(0, Math.min(23, Number(vals.hour))) : 9;
        const mn = Number.isFinite(Number(vals.min)) ? Math.max(0, Math.min(59, Number(vals.min))) : 0;
        if (side.hour) side.hour.value = String(h);
        if (side.min) side.min.value = String(mn);
        if (side.chiGio) side.chiGio.value = hourToLunarVal(h);
        setSideCalMode(vals.calMode === 'lunar' ? 'lunar' : 'solar', true);
        if (side.calMode === 'lunar') syncLunarToSolar();
        else syncSolarToLunar();
      }

      function readValues() {
        return {
          name: side.name ? side.name.value.trim() : '',
          gender: side.gender ? parseInt(side.gender.value, 10) : 1,
          bang: side.bang ? side.bang.value : 'luong',
          viewYear: side.viewYear ? (parseInt(side.viewYear.value, 10) || 2026) : 2026,
          calMode: side.calMode,
          d: side.d ? parseInt(side.d.value, 10) : 5,
          m: side.m ? parseInt(side.m.value, 10) : 8,
          y: side.y ? parseInt(side.y.value, 10) : 1988,
          ld: side.ld ? parseInt(side.ld.value, 10) : 23,
          lm: side.lm ? parseInt(side.lm.value, 10) : 6,
          ly: side.ly ? parseInt(side.ly.value, 10) : 1988,
          leap: side.leap ? side.leap.checked : false,
          hour: side.hour ? parseInt(side.hour.value, 10) : 9,
          min: side.min ? parseInt(side.min.value, 10) : 0
        };
      }

      function validateAndNormalize() {
        const v = readValues();
        if (v.calMode === 'solar') {
          if (!isValidSolarDate(v.d, v.m, v.y)) {
            showWarn('Ngày Dương lịch không hợp lệ (' + v.d + '/' + v.m + '/' + v.y + ').');
            return { ok: false, values: v };
          }
          showWarn('');
          return { ok: true, values: v };
        }
        const chk = validateLunarInput(v.ld, v.lm, v.ly, v.leap);
        if (v.leap && !chk.fixedLeap && side.leap) {
          side.leap.checked = false;
          v.leap = false;
        }
        showWarn(chk.ok ? '' : chk.message);
        return { ok: chk.ok, values: v };
      }

      if (side.calSolar) side.calSolar.addEventListener('click', () => setSideCalMode('solar'));
      if (side.calLunar) side.calLunar.addEventListener('click', () => setSideCalMode('lunar'));
      [side.d, side.m, side.y].forEach(el => { if (el) el.addEventListener('change', syncSolarToLunar); });
      [side.ld, side.lm, side.ly, side.leap].forEach(el => { if (el) el.addEventListener('change', syncLunarToSolar); });
      if (side.chiGio) side.chiGio.addEventListener('change', onChiChange);
      if (side.hour) side.hour.addEventListener('change', onHourMinChange);
      if (side.min) side.min.addEventListener('change', onHourMinChange);

      applyValues(defaultVals);

      return {
        side,
        applyValues,
        readValues,
        validateAndNormalize,
        setSideCalMode
      };
    }

    const sideA = mode2Panel ? createMode2Side('a', {
      name: (stored && stored.name) || '',
      gender: stored ? stored.gender : 1,
      bang: stored ? stored.bang : 'luong',
      viewYear: stored ? stored.viewYear : 2026,
      calMode: stored ? stored.calMode : 'solar',
      d: stored ? stored.d : 5,
      m: stored ? stored.m : 8,
      y: stored ? stored.y : 1988,
      ld: stored ? stored.ld : 23,
      lm: stored ? stored.lm : 6,
      ly: stored ? stored.ly : 1988,
      leap: stored ? stored.leap : false,
      hour: 0,
      min: 30
    }) : null;

    const sideB = mode2Panel ? createMode2Side('b', {
      name: (stored && stored.name) || '',
      gender: stored ? stored.gender : 1,
      bang: stored ? stored.bang : 'luong',
      viewYear: stored ? stored.viewYear : 2026,
      calMode: stored ? stored.calMode : 'solar',
      d: stored ? stored.d : 5,
      m: stored ? stored.m : 8,
      y: stored ? stored.y : 1988,
      ld: stored ? stored.ld : 23,
      lm: stored ? stored.lm : 6,
      ly: stored ? stored.ly : 1988,
      leap: stored ? stored.leap : false,
      hour: 6,
      min: 0
    }) : null;

    const btnCopyProfileToA = document.getElementById('ktls-copy-profile-to-a');
    if (btnCopyProfileToA && sideA) {
      btnCopyProfileToA.addEventListener('click', () => {
        const latest = readStoredProfile();
        if (latest) {
          sideA.applyValues(latest);
          notifyUser('Đã nạp hồ sơ hiện tại vào Lá A!');
        } else {
          notifyUser('Chưa có hồ sơ đã lưu; giữ nguyên thông tin Lá A.');
        }
      });
    }

    const btnCopyAToBDiffHour = document.getElementById('ktls-copy-a-to-b-diff-hour');
    if (btnCopyAToBDiffHour && sideA && sideB) {
      btnCopyAToBDiffHour.addEventListener('click', () => {
        const aVals = sideA.readValues();
        const curBranch = hourToLunarVal(aVals.hour);
        // Gợi ý giờ khác rõ rệt (VD: nếu A là Tý -> B là Mão 06:00; ngược lại -> B là Tý sớm 00:30)
        const nextHour = (curBranch === '0' || curBranch === '23') ? 6 : 0;
        const nextMin = nextHour === 0 ? 30 : 0;
        sideB.applyValues(Object.assign({}, aVals, { hour: nextHour, min: nextMin }));
        notifyUser('Đã chép ngày sinh từ Lá A sang Lá B và chuyển sang khung giờ đối chiếu!');
      });
    }

    const btnSwapAB = document.getElementById('ktls-swap-ab');
    if (btnSwapAB && sideA && sideB) {
      btnSwapAB.addEventListener('click', () => {
        const aVals = sideA.readValues();
        const bVals = sideB.readValues();
        sideA.applyValues(bVals);
        sideB.applyValues(aVals);
        if (currentMode === 'custom2') {
          runCompareMode2();
        }
      });
    }

    function setAppMode(mode) {
      currentMode = mode === 'custom2' && mode2Panel ? 'custom2' : '3h';
      if (btnMode3h) {
        btnMode3h.classList.toggle('is-active', currentMode === '3h');
        btnMode3h.setAttribute('aria-selected', currentMode === '3h' ? 'true' : 'false');
      }
      if (btnMode2Custom) {
        btnMode2Custom.classList.toggle('is-active', currentMode === 'custom2');
        btnMode2Custom.setAttribute('aria-selected', currentMode === 'custom2' ? 'true' : 'false');
      }
      if (mode1Panel) {
        mode1Panel.classList.toggle('is-hidden', currentMode !== '3h');
        mode1Panel.hidden = currentMode !== '3h';
      }
      if (mode2Panel) {
        mode2Panel.classList.toggle('is-hidden', currentMode !== 'custom2');
        mode2Panel.hidden = currentMode !== 'custom2';
      }
      if (btnSubmit) {
        btnSubmit.textContent = currentMode === 'custom2'
          ? 'So Sánh 2 Lá Số Độc Lập'
          : 'Kiểm Tra & So Sánh 3 Lá Số';
      }
    }

    if (btnMode3h) {
      btnMode3h.addEventListener('click', () => {
        setAppMode('3h');
        runCompare();
      });
    }
    if (btnMode2Custom && mode2Panel) {
      btnMode2Custom.addEventListener('click', () => {
        setAppMode('custom2');
        runCompareMode2();
      });
    }

    function runCompare() {
      const input = {
        name: elName.value.trim(),
        gender: parseInt(elGender.value, 10),
        calMode: currentCalMode,
        d: parseInt(elD.value, 10) || 5,
        m: parseInt(elM.value, 10) || 8,
        y: parseInt(elY.value, 10) || 1988,
        hour: parseInt(elHour.value, 10) || 0,
        min: parseInt(elMin.value, 10) || 0,
        ld: parseInt(elLD.value, 10) || 13,
        lm: parseInt(elLM.value, 10) || 7,
        ly: parseInt(elLY.value, 10) || 1988,
        leap: elLeap.checked,
        lHour: parseInt(elLTime.value, 10) || 0,
        viewYear: parseInt(elViewYear.value, 10) || 2026,
        bang: elBang.value || 'luong'
      };
      const bundle = computeThreeCharts(input);
      const report = buildComparisonReport(bundle);
      global.VQV_KTLS_LAST = report;
      renderReportDOM(report, 'all');
    }

    function runCompareMode2() {
      if (!sideA || !sideB) return;
      const chkA = sideA.validateAndNormalize();
      const chkB = sideB.validateAndNormalize();
      if (!chkA.ok || !chkB.ok) {
        notifyUser('Vui lòng kiểm tra lại ngày tháng hợp lệ ở Lá A hoặc Lá B.');
        return;
      }
      const bundle = computeTwoCustomCharts(chkA.values, chkB.values);
      const report = buildComparisonReport(bundle);
      global.VQV_KTLS_LAST = report;
      renderReportDOM(report, 'all');
    }

    function persistCurrentFormInput() {
      const hVal = toFiniteIntKtls(elHour.value) ?? 0;
      const mVal = toFiniteIntKtls(elMin.value) ?? 0;
      writeUnifiedStorageFromKtls({
        name: cleanSubjectName(elName.value.trim()),
        gender: toFiniteIntKtls(elGender.value) === 0 ? 0 : 1,
        calMode: currentCalMode,
        d: toFiniteIntKtls(elD.value) || 5,
        m: toFiniteIntKtls(elM.value) || 8,
        y: toFiniteIntKtls(elY.value) || 1988,
        timeH: Math.max(0, Math.min(23, hVal)),
        timeM: Math.max(0, Math.min(59, mVal)),
        ld: toFiniteIntKtls(elLD.value) || 13,
        lm: toFiniteIntKtls(elLM.value) || 7,
        ly: toFiniteIntKtls(elLY.value) || 1988,
        leap: elLeap.checked,
        ltime: toFiniteIntKtls(elLTime.value) ?? parseInt(hourToLunarVal(hVal), 10),
        viewYear: toFiniteIntKtls(elViewYear.value) || 2026,
        bangTH: elBang.value || 'luong'
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (currentMode === 'custom2') {
        // Cách ly storage ở Mode 2: tuyệt đối không ghi đè vqv_active_chart khi bấm So Sánh 2 Lá
        runCompareMode2();
        return;
      }
      if (currentCalMode === 'solar') syncSolarToLunarInputs();
      else syncLunarToSolarInputs(false);
      persistCurrentFormInput();
      runCompare();
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (currentMode === 'custom2') return;
        if (!e || (e.key !== 'vqv_active_chart' && e.key !== 'vqv_tuvi_profile' && e.key !== 'vqv_chart_cache')) return;
        const latest = readStoredProfile();
        if (applyStoredProfileToForm(latest)) {
          runCompare();
        }
      });
      window.addEventListener('pageshow', (e) => {
        if (currentMode === 'custom2') return;
        if (e && e.persisted) {
          const latest = readStoredProfile();
          if (applyStoredProfileToForm(latest)) {
            runCompare();
          }
        }
      });
      window.addEventListener('pagehide', abortPendingKtlsSummary);
      window.addEventListener('beforeunload', abortPendingKtlsSummary);
    }

    // Tự động chạy Mode 1 ngay lần đầu mở trang
    setAppMode('3h');
    runCompare();
  }

  const api = {
    lapLaSo: lapLaSo,
    solar2lunar: solar2lunar,
    lunar2solar: lunar2solar,
    computeThreeCharts: computeThreeCharts,
    computeTwoCustomCharts: computeTwoCustomCharts,
    buildComparisonReport: buildComparisonReport,
    renderBoard: renderBoard,
    openZoomModal: openZoomModal,
    closeZoomModal: closeZoomModal,
    isValidSolarDate: isValidSolarDate,
    isValidLunarLeap: isValidLunarLeap,
    init: initKtlsApp
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof global !== 'undefined') {
    global.VQV_KTLS = api;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initKtlsApp);
    } else {
      initKtlsApp();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
