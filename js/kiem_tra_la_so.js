/* ==========================================================================
 * TỬ VI ĐỜI SỐNG - KIEM TRA LA SO (kiem_tra_la_so.js)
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
      const ld = Math.max(1, Math.min(30, parseInt(input.ld, 10) || 23));
      const lm = Math.max(1, Math.min(12, parseInt(input.lm, 10) || 6));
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
        ld: parseInt(input.ld, 10) || 23,
        lm: parseInt(input.lm, 10) || 6,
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

  // Làm sạch thuật ngữ R5 & chống lỗi dấu câu trước khi hiển thị ra DOM hoặc plainText
  function sanitizeKtlsProse(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/đương\s*số/gi, 'chủ lá số')
      .replace(/người\s*xem/gi, 'bạn')
      .replace(/chủ\s*mệnh/gi, 'bản thân')
      .replace(/phụ\s*tinh/gi, 'trung bàng tinh')
      .replace(/thực\s*dụng/gi, 'thực tế')
      .replace(/minh\s*quân/gi, 'lãnh đạo sáng suốt')
      .replace(/\bundefined\b/g, '')
      .replace(/\bNaN\b/g, '0')
      .replace(/\bnull\b/g, '')
      .replace(/\((?:Ngã|Tha)\)/g, '')
      .replace(/(?<![\p{L}\p{N}])Ngã\s+cung(?![\p{L}\p{N}])/gu, 'nhóm cung nội tại')
      .replace(/(?<![\p{L}\p{N}])Tha\s+cung(?![\p{L}\p{N}])/gu, 'nhóm cung đối ngoại')
      .replace(/(?<![\p{L}\p{N}])([ABCD])\s+(Lộc|Quyền|Khoa|Kỵ)(?![\p{L}\p{N}])/gu, 'Hóa $2')
      .replace(/--+/g, '—')
      .replace(/([^\s.])\.\.(?!\.)/g, '$1.')
      .replace(/([\p{L}\p{N}])…+/gu, '$1.')
      .replace(/\s*…+/g, '.')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  }

  // =========================================================================
  // 4B. BO PHAN TICH CHUYEN SAU 8 KHIA CANH (NAM PHAI + BAC PHAI + DOI THUC)
  // =========================================================================
  const LUC_CAT_LIST = ['Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt'];
  const LUC_SAT_LIST = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
  const KTLS_NHI_HOP_IDX = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  const KTLS_PVK_PALACES = new Set(['Điền Trạch', 'Tài Bạch', 'Mệnh', 'Quan Lộc']);
  const KTLS_NGA_KEYS = new Set(['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Phúc Đức', 'Tật Ách']);

  function detectKtlsSongLocWithNhiHop(R, idx) {
    if (!R || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { hasSongLoc: false, mode: 'none', clean: false, ltCung: '', hlCung: '', nhCung: '' };
    }
    const i = mod12(idx);
    const cell = R.cells[i];
    const tptc = [R.cells[i], R.cells[mod12(i + 4)], R.cells[mod12(i + 8)], R.cells[mod12(i + 6)]];
    const nh = R.cells[KTLS_NHI_HOP_IDX[i]];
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
      hasRaw &&
      cell && !(cell.tuan && cell.triet) &&
      (!viaNhiHop || (nh && !(nh.tuan && nh.triet))) &&
      ltCell && !hasS(ltCell, 'Hóa Kỵ') && !(ltCell.tuan && ltCell.triet) &&
      hlCell && !hasS(hlCell, 'Hóa Kỵ') && !(hlCell.tuan && hlCell.triet)
    );
    return {
      hasSongLoc: !!(hasRaw && clean),
      mode: bothTptc ? 'tptc' : (viaNhiHop ? 'nhi_hop' : 'none'),
      clean,
      ltCung: ltCell ? ltCell.cungKey : '',
      hlCung: hlCell ? hlCell.cungKey : '',
      nhCung: nh ? nh.cungKey : ''
    };
  }

  function detectKtlsPhanViKy(R, cell) {
    if (!R || !cell || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { isPhanViKy: false, isStrongest: false, songLocInfo: detectKtlsSongLocWithNhiHop(R, 0), hasKhoaSelf: false, hasKhoaTptc: false, brightAvg: 0 };
    }
    const idx = mod12(cell.idx);
    const tptc = [R.cells[idx], R.cells[mod12(idx + 4)], R.cells[mod12(idx + 8)], R.cells[mod12(idx + 6)]];
    const nh = R.cells[KTLS_NHI_HOP_IDX[idx]];
    const hasS = (cl, st) => !!(cl && getCellStarSet(cl).has(st));
    const hasAnyS = (cl, arr) => !!(cl && arr.some(s => getCellStarSet(cl).has(s)));
    const hasTuanTptc = tptc.some(c => !!(c && c.tuan));
    const hasTrietTptc = tptc.some(c => !!(c && c.triet));
    const hasKKTptc = tptc.some(c => hasAnyS(c, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']));
    const hasSelfKhong = !!(cell.tuan || cell.triet || hasAnyS(cell, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']));
    const songLocInfo = detectKtlsSongLocWithNhiHop(R, idx);
    const hasKhoaSelf = hasS(cell, 'Hóa Khoa');
    const hasKhoaTptc = tptc.some(c => hasS(c, 'Hóa Khoa')) || hasS(nh, 'Hóa Khoa');
    const chinh = Array.isArray(cell.chinh) ? cell.chinh : [];
    const brightAvg = chinh.length
      ? chinh.reduce((acc, st) => acc + (BRIGHT[st] ? BRIGHT[st][idx] : 1), 0) / (4 * chinh.length)
      : 0.30;
    const hasMainBright = !!(chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
    const hasSupport = tptc.some(c => hasAnyS(c, ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc']));
    const notBroken = !(cell.tuan && cell.triet) && !(cell.tuHoa || []).some(t => t.type === 'Kỵ' || t.code === 'D');
    const isAllowed = KTLS_PVK_PALACES.has(cell.cungKey);
    const isPhanViKy = !!(isAllowed && hasTuanTptc && hasTrietTptc && hasKKTptc && hasSelfKhong && songLocInfo.hasSongLoc && hasKhoaTptc && hasMainBright && hasSupport && notBroken);
    return {
      isPhanViKy,
      isStrongest: !!(isPhanViKy && hasKhoaSelf),
      songLocInfo,
      hasKhoaSelf,
      hasKhoaTptc,
      brightAvg
    };
  }

  function traceKtlsPhiNgaCung(R, startIdx) {
    if (!R || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { hasTuLoc: false, isMultiHopNgaFlow: false, noXungKy: false, noNienKyXung: false, ky1Cung: '', ky2Cung: '' };
    }
    const idx = mod12(startIdx);
    const startCell = R.cells[idx];
    const oppIdx = mod12(idx + 6);
    const hasTuLoc = !!(startCell && (startCell.tuHoa || []).some(t => t.type === 'Lộc' || t.code === 'A'));
    const startHasTuKy = !!(startCell && (startCell.tuHoa || []).some(t => t.type === 'Kỵ' || t.code === 'D'));
    const phiXungCount = R.cells.filter(c => c && c.phi?.[3]?.to === oppIdx).length;
    const nienKyIdx = R.cells.findIndex(c => c && getCellStarSet(c).has('Hóa Kỵ'));
    const noNienKyXung = (nienKyIdx !== oppIdx);
    const ky1Idx = startCell?.phi?.[3]?.to;
    const ky1Cell = (typeof ky1Idx === 'number') ? R.cells[ky1Idx] : null;
    const ky1HasTuKy = !!(ky1Cell && (ky1Cell.tuHoa || []).some(t => t.type === 'Kỵ' || t.code === 'D'));
    const ky1IsNga = !!(ky1Cell && ky1Idx !== idx && ky1Idx !== oppIdx && KTLS_NGA_KEYS.has(ky1Cell.cungKey));
    const ky2Idx = ky1Cell?.phi?.[3]?.to;
    const ky2Cell = (typeof ky2Idx === 'number') ? R.cells[ky2Idx] : null;
    const ky1OppIdx = (typeof ky1Idx === 'number') ? mod12(ky1Idx + 6) : -1;
    const ky2IsNga = !!(ky2Cell && ky2Idx !== ky1Idx && ky2Idx !== ky1OppIdx && ky2Idx !== oppIdx && KTLS_NGA_KEYS.has(ky2Cell.cungKey));
    return {
      hasTuLoc,
      noXungKy: phiXungCount === 0,
      noNienKyXung,
      ky1Cung: ky1Cell ? ky1Cell.cungKey : '',
      ky2Cung: ky2Cell ? ky2Cell.cungKey : '',
      isMultiHopNgaFlow: !!(hasTuLoc && !startHasTuKy && ky1IsNga && !ky1HasTuKy && ky2IsNga && phiXungCount === 0 && noNienKyXung)
    };
  }
  const BRIGHT_FULL_VN = ['Hãm', 'Bình', 'Đắc', 'Vượng', 'Miếu'];
  const KT_BODY_CHI = ['Mật', 'Gan', 'Phổi', 'Đại tràng', 'Dạ dày (Vị)', 'Tỳ (Lá lách)', 'Tim', 'Tiểu tràng', 'Bàng quang', 'Thận', 'Tâm bào', 'Tam tiêu'];

  const CHINH_APPEARANCE_MAP = {
    'Tử Vi': 'Vóc dáng đẫy đà cân đối, lưng dày vai rộng, gương mặt đầy đặn phúc hậu, bước đi chững chạc có uy thế tự nhiên.',
    'Thiên Phủ': 'Người tròn đầy chắc khỏe, da thịt mịn đầy, mặt tròn hoặc vuông vức phúc hậu, phong thái điềm đạm đáng tin cậy.',
    'Thái Dương': 'Gương mặt tròn hoặc hơi vuông sáng sủa; miếu vượng thì khí sắc hồng hào rạng rỡ, ánh mắt có thần; hãm địa thì dáng vừa hoặc mảnh hơn, mắt dễ mỏi hoặc cận.',
    'Thái Âm': 'Làn da sáng mịn, đường nét thanh tú, ánh mắt dịu hiền; miếu vượng thì dáng đầy đặn mềm mại, hãm địa thì người mảnh hơn và dễ có quầng mệt ở mắt.',
    'Vũ Khúc': 'Dáng người vừa phải hoặc hơi thấp đậm, khung xương chắc, vai và gò má rõ nét, ánh mắt cương nghị, tác phong nhanh gọn dứt khoát.',
    'Thiên Cơ': 'Người dong dỏng cao hoặc mảnh khảnh, mặt dài gọn, trán cao, cử chỉ tay chân lanh lẹ, ánh mắt hay quan sát suy tư.',
    'Thiên Đồng': 'Dáng người tròn trịa có da có thịt, dễ tăng cân từ trung niên, nét mặt hiền hòa trẻ lâu, nụ cười thân thiện, giọng nói nhẹ nhàng.',
    'Liêm Trinh': 'Dáng cao vừa, xương cốt lộ rõ, gò má và quai hàm góc cạnh, ánh mắt sắc bén có lực, phong thái nghiêm túc và tự trọng.',
    'Thiên Tướng': 'Khuôn mặt cân đối chữ điền hoặc trái xoan hài hòa, dáng đứng thẳng chỉn chu, ăn mặc gọn gàng có gu, thần thái đàng hoàng lịch thiệp.',
    'Thiên Lương': 'Dáng cao thanh, người gầy vừa phải, khuôn mặt hơi dài sáng sủa, vẻ ngoài chín chắn điềm tĩnh trước tuổi, giọng nói ôn tồn thuyết phục.',
    'Thất Sát': 'Dáng cao gầy xương chắc hoặc vạm vỡ góc cạnh, ánh mắt sắc lạnh có uy lực, lông mày đậm, bước đi nhanh mạnh dứt khoát.',
    'Phá Quân': 'Vai rộng hoặc dáng đậm chắc, nét mặt cương trực hơi ngang tàng, ánh mắt thẳng và mạnh, cử chỉ dứt khoát không thích rườm rà.',
    'Tham Lang': 'Thân hình cân đối săn chắc (đóng Tứ Mộ hoặc Hợi dễ đậm người hơn), ánh mắt linh hoạt có sức hút, điệu bộ tự tin lanh lợi.',
    'Cự Môn': 'Dáng người vừa hoặc hơi thấp, khuôn mặt hơi vuông gọn, ánh mắt dò xét tinh anh, khẩu hình rõ nét và giọng nói vang có lực.'
  };

  const CHINH_TRAIT_MAP = {
    'Tử Vi': 'có khí chất tự trọng cao, thích nắm quyền chủ động, biết bao quát đại cục nhưng kỵ bị ép buộc hoặc xem thường',
    'Thiên Phủ': 'điềm đạm, chắc chắn, coi trọng an toàn và tích lũy bền vững, biết giữ uy tín nhưng đôi lúc hơi thận trọng quá mức',
    'Vũ Khúc': 'cương nghị, thẳng thắn, trọng kết quả thực tế hơn lời nói hoa mỹ, có ý chí tự lập mạnh nhưng dễ khô khan cứng rắn',
    'Liêm Trinh': 'giàu nguyên tắc, phân minh đúng sai, tự tôn cao và làm việc bền bỉ, nhưng khi căng thẳng dễ giữ định kiến lâu',
    'Thiên Tướng': 'chân thành, trọng tình nghĩa, thích chăm lo và hàn gắn tập thể, nhưng đôi lúc dễ mềm lòng hoặc cả nể người thân quen',
    'Phá Quân': 'dám nghĩ dám làm, sẵn sàng phá lối mòn cũ để mở hướng mới, ưa thực chiến và khó chịu khi bị gò bó khuôn mẫu',
    'Thất Sát': 'độc lập, dũng cảm, quyết đoán trước thử thách, dám gánh trách nhiệm lớn nhưng dễ nóng vội khi gặp cản trở chậm chạp',
    'Tham Lang': 'lanh lợi, đa tài, khéo ngoại giao, nhiều hoài bão và nhạy với cơ hội mới, dễ bị cuốn theo trải nghiệm đa dạng',
    'Thiên Cơ': 'thông minh, linh hoạt, phản xạ phân tích nhanh và giàu ý tưởng, nhưng hay suy nghĩ nhiều chiều khiến tâm trí dễ phân tâm',
    'Thiên Đồng': 'hiền hòa, cởi mở, chuộng hòa khí và cảm xúc nhẹ nhàng, dễ thích nghi nhưng thiếu bền chí nếu áp lực quá gắt',
    'Thiên Lương': 'chín chắn, nhân hậu, sống có nguyên tắc đạo lý và thích che chở người khác, hay tự nhận phần lo lắng về mình',
    'Thái Âm': 'tinh tế, dịu dàng, quan sát sâu sắc và giàu cảm xúc nội tâm, thích tích lũy âm thầm nhưng hay giấu tâm sự',
    'Thái Dương': 'quang minh, hào sảng, nhiệt tình cống hiến và thích sự minh bạch, dễ ôm đồm việc cho người xung quanh',
    'Cự Môn': 'sắc sảo, tư duy phản biện mạnh, ăn nói có trọng lượng và hay xét kỹ ẩn ý, nhưng cần tiết chế sự đa nghi hoặc thẳng lời quá mức'
  };

  const CHINH_SPOUSE_MAP = {
    'Tử Vi': 'Bạn đời có khí chất chững chạc, tự trọng cao, có vị thế hoặc vai trò dẫn dắt rõ trong gia đình.',
    'Thiên Phủ': 'Bạn đời điềm đạm, biết vun vén giữ tài chính và tạo hậu phương ổn định cho mái ấm.',
    'Vũ Khúc': 'Bạn đời thẳng tính, thực tế, chăm làm kinh tế nhưng giao tiếp vợ chồng dễ cứng nhắc nếu thiếu nhường nhịn.',
    'Liêm Trinh': 'Bạn đời nguyên tắc, tự tôn và có cá tính mạnh; tình cảm sâu sắc nhưng hay giữ quan điểm riêng.',
    'Thiên Tướng': 'Bạn đời đoan chính, chu đáo, ngoại hình chỉn chu và biết chăm lo cho gia đình đôi bên.',
    'Phá Quân': 'Bạn đời cá tính mạnh, thẳng thắn, ưa đổi mới; dễ trải qua va chạm quan điểm trước khi hiểu nhau sâu.',
    'Thất Sát': 'Bạn đời quyết đoán, độc lập cao, nóng tính nhưng dám gánh vác; hợp nhường nhau quyền tự chủ công việc.',
    'Tham Lang': 'Bạn đời hoạt bát, khéo giao tiếp, có sức hút xã giao tốt nên cần giữ ranh giới minh bạch với bên ngoài.',
    'Thiên Cơ': 'Bạn đời thông minh, nhanh nhẹn, hay suy tính hoặc thường chênh lệch tuổi tác/trải nghiệm rõ nét.',
    'Thiên Đồng': 'Bạn đời hiền lành, trẻ trung tính cách, thích không khí gia đình vui vẻ nhẹ nhàng.',
    'Thiên Lương': 'Bạn đời chín chắn, biết lo xa, có xu hướng chăm sóc hoặc đóng vai trò người lớn tuổi hơn về tâm tính.',
    'Thái Âm': 'Bạn đời tinh tế, chu đáo nội trợ/tích sản; nếu hãm địa cần tăng chia sẻ để tránh giữ nỗi buồn một mình.',
    'Thái Dương': 'Bạn đời năng động, hướng ngoại, quang minh và có năng lực gánh vác ngoài xã hội.',
    'Cự Môn': 'Bạn đời sắc sảo, ăn nói rõ ràng nhưng dễ tranh luận vặt nếu thiếu lắng nghe lẫn nhau.'
  };

  function getCellStarArray(cell) {
    if (!cell) return [];
    const arr = (cell.chinh || []).concat(cell.phu || []);
    if (cell.tuan) arr.push('Tuần');
    if (cell.triet) arr.push('Triệt');
    return arr;
  }

  function getCellStarSet(cell) {
    return new Set(getCellStarArray(cell));
  }

  function getTptcStarSet(R, idx) {
    const out = new Set();
    [0, 4, 8, 6].forEach(off => {
      const c = R.cells[mod12(idx + off)];
      if (c) getCellStarArray(c).forEach(st => out.add(st));
    });
    return out;
  }

  function getPhiTargetMap(cell, R) {
    const map = {};
    if (!cell || !Array.isArray(cell.phi)) return map;
    cell.phi.forEach(p => {
      const dst = R.cells[p.to];
      if (!dst) return;
      map[p.type] = {
        toIdx: p.to,
        toKey: dst.cungKey,
        toChi: dst.chi,
        star: p.star,
        isSelf: p.to === cell.idx
      };
    });
    return map;
  }

  function formatMainStarsWithBright(R, cell) {
    const eff = getEffectiveStars(R, cell);
    if (eff.isVCD) {
      const oppBr = eff.stars.map(s => s + ' (' + (BRIGHT_TAG[BRIGHT[s] ? BRIGHT[s][eff.brightIdx] : 2]) + ')').join(' – ');
      return 'Vô Chính Diệu (mượn ' + (oppBr || 'đối cung') + ' từ ' + eff.opp.cungKey + ')';
    }
    return eff.stars.map(s => s + ' (' + BRIGHT_TAG[BRIGHT[s] ? BRIGHT[s][cell.idx] : 2] + ')').join(' – ');
  }

  function pickPresentStars(starSet, list, limit) {
    const out = [];
    for (let i = 0; i < list.length; i++) {
      if (starSet.has(list[i]) && out.indexOf(list[i]) === -1) {
        out.push(list[i]);
        if (limit && out.length >= limit) break;
      }
    }
    return out;
  }

  // 1. Hình dáng, Diện mạo, Thần thái & Dấu vết (Sẹo)
  function buildDeepAppearance(R, diag) {
    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const effM = getEffectiveStars(R, menh);
    const mSet = getCellStarSet(menh);
    const tSet = getCellStarSet(than);
    const pmSet = getCellStarSet(pm);
    const combinedSet = new Set([...mSet, ...tSet, ...pmSet]);

    const mainLead = effM.stars[0] || 'Thiên Cơ';
    const baseFace = CHINH_APPEARANCE_MAP[mainLead] || 'Khung xương cân đối, đường nét hài hòa.';
    const phy = diag && diag.axes ? diag.axes.physique : null;
    const sc = diag && diag.axes ? diag.axes.scars : null;

    const auraNotes = [];
    const daoHong = pickPresentStars(combinedSet, ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'], 3);
    if (daoHong.length) {
      auraNotes.push('Có ' + daoHong.join(', ') + ' ở trục Mệnh–Thân–Phụ: nét mặt tươi tắn, ánh mắt có sức hút và nụ cười dễ tạo thiện cảm.');
    }
    const khoiViet = pickPresentStars(combinedSet, ['Thiên Khôi', 'Thiên Việt'], 2);
    if (khoiViet.length) {
      auraNotes.push('Hội ' + khoiViet.join(', ') + ': dáng đứng thẳng, trán sáng, phong thái đĩnh đạc dễ nổi bật trong đám đông.');
    }
    const xuongKhuc = pickPresentStars(combinedSet, ['Văn Xương', 'Văn Khúc'], 2);
    if (xuongKhuc.length) {
      auraNotes.push('Có ' + xuongKhuc.join(', ') + ': đường nét thanh tú có chất thư sinh, giọng nói lưu loát và cử chỉ chừng mực.');
    }
    const taHuuFull = pickPresentStars(new Set([...mSet, ...tSet]), ['Tả Phụ', 'Hữu Bật', 'Tam Thai', 'Bát Tọa', 'Lộc Tồn', 'Hóa Lộc'], 3);
    if (taHuuFull.length) {
      auraNotes.push('Phối ' + taHuuFull.join(', ') + ' tại Mệnh–Thân: thân hình có da có thịt, vai lưng đầy đặn và thần thái ung dung.');
    }
    const sharpMinors = pickPresentStars(new Set([...mSet, ...pmSet]), ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình'], 3);
    if (sharpMinors.length) {
      auraNotes.push('Gặp ' + sharpMinors.join(', ') + ' tại Mệnh/Phụ Mẫu: đường nét khuôn mặt góc cạnh, ánh mắt sắc, vóc người gọn săn hoặc da/tóc có nét đặc trưng dễ nhận.');
    }
    if (mSet.has('Hóa Kỵ') || pmSet.has('Hóa Kỵ')) {
      auraNotes.push('Hóa Kỵ đóng tại trục Mệnh–Phụ: thần thái trầm sâu, khi tập trung hay nhíu mày, ít cười xã giao.');
    }

    const hanhBodyMap = {
      'Kim': 'Mệnh hành Kim thường thiên về da sáng, khung xương gọn rắn rỏi.',
      'Mộc': 'Mệnh hành Mộc thường thiên về dáng cao thanh, tay chân dài.',
      'Thủy': 'Mệnh hành Thủy thường thiên về dáng mềm mại linh hoạt, dễ thay đổi cân nặng.',
      'Hỏa': 'Mệnh hành Hỏa thường thiên về sắc mặt hồng ấm, động tác nhanh nhẹn dứt khoát.',
      'Thổ': 'Mệnh hành Thổ thường thiên về khung người vững chắc, lưng dày và dáng đi đằm.'
    };
    const hanhNote = hanhBodyMap[R.hanhMenhTen] || '';

    const bodyBuild = sanitizeKtlsProse(
      (phy ? phy.summary : '') + ' ' +
      (effM.isVCD ? 'Do Mệnh (' + menh.chi + ') Vô Chính Diệu nên vóc dáng chịu ảnh hưởng trực tiếp từ đối cung Thiên Di (' + effM.stars.join(' – ') + '). ' : 'Chính tinh ' + formatMainStarsWithBright(R, menh) + ' tại Mệnh (' + menh.chi + '). ') +
      hanhNote + ' Thân cư ' + R.thanCung + ' (' + than.chi + ') khiến từ sau tuổi 30 dáng vẻ và khí chất ngả rõ sang sắc thái cung ' + R.thanCung + '.'
    );

    const faceAndAura = sanitizeKtlsProse(
      baseFace + (auraNotes.length ? (' ' + auraNotes.join(' ')) : '')
    );

    const scarsDetail = sanitizeKtlsProse(
      sc ? sc.summary : 'Quan sát vùng mặt/đầu so với tay chân qua trục Mệnh – Phụ Mẫu – Tật Ách.'
    );

    const headline = sanitizeKtlsProse(
      (phy && phy.buildTag === 'gay_xuong' ? 'Dáng mảnh xương rõ' : (phy && phy.buildTag === 'day_tron' ? 'Dáng đầy đặn chắc khỏe' : 'Vóc dáng cân đối')) +
      (sc && sc.locationVerdict === 'mat_dau' ? ' · dễ có sẹo mặt/đầu' : (sc && sc.locationVerdict === 'tay_chan' ? ' · mặt sạch, sẹo tay chân' : ' · ít sẹo rõ')) +
      (daoHong.length ? ' · nét duyên đào hồng' : (sharpMinors.length ? ' · nét góc cạnh sắc' : ''))
    );

    return { headline, bodyBuild, faceAndAura, scarsDetail };
  }

  // 2. Tính cách Nội tâm & Biểu hiện Thực tế (Nam Phái + Bắc Phái)
  function buildDeepCharacter(R, diag) {
    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const di = getCellByKey(R, 'Thiên Di');
    const phuc = getCellByKey(R, 'Phúc Đức');
    const effM = getEffectiveStars(R, menh);
    const effDi = getEffectiveStars(R, di);
    const effPhuc = getEffectiveStars(R, phuc);
    const mSet = getCellStarSet(menh);
    const mTptc = getTptcStarSet(R, menh.idx);
    const pers = diag && diag.axes ? diag.axes.personality : null;
    const life = diag && diag.axes ? diag.axes.lifestyle : null;

    const leadM = effM.stars[0] || 'Thiên Cơ';
    const leadDi = effDi.stars[0] || 'Thiên Đồng';
    const leadPhuc = effPhuc.stars[0] || 'Thiên Lương';

    const mTrait = CHINH_TRAIT_MAP[leadM] || 'cân bằng giữa lý trí và cảm xúc';
    const diOutNote = effDi.stars.some(s => ['Thái Dương', 'Thiên Đồng', 'Tham Lang', 'Đào Hoa', 'Phá Quân'].includes(s)) || di.phu.some(s => ['Đào Hoa', 'Hồng Loan', 'Hóa Lộc'].includes(s))
      ? 'Ra ngoài xã hội (Thiên Di ' + di.chi + ' có ' + (effDi.stars.join('–') || 'chính tinh') + ') dễ tỏ ra cởi mở, hoạt bát và linh hoạt thích nghi.'
      : 'Khi bước ra xã hội (Thiên Di ' + di.chi + ' có ' + (effDi.stars.join('–') || 'chính tinh') + ') giữ chừng mực, quan sát kỹ trước khi mở lòng.';

    const mPhi = getPhiTargetMap(menh, R);
    const phucPhi = getPhiTargetMap(phuc, R);
    const namTinh = getCellStarArray(menh).filter(s => ['Thiên Cơ', 'Thái Dương', 'Thiên Đồng', 'Thiên Phủ', 'Tham Lang', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Văn Xương', 'Tả Phụ'].includes(s));
    const nuTinh = getCellStarArray(menh).filter(s => ['Tử Vi', 'Vũ Khúc', 'Phá Quân', 'Thái Âm', 'Cự Môn', 'Văn Khúc', 'Hữu Bật'].includes(s));

    const innerVsOuter = sanitizeKtlsProse(
      'Cốt lõi tại Mệnh (' + menh.chi + ' — ' + formatMainStarsWithBright(R, menh) + '): ' + mTrait + '. ' +
      diOutNote + ' ' +
      'Ở tầng nội tâm sâu kín tại Phúc Đức (' + phuc.chi + ' — ' + (effPhuc.stars.join('–') || 'Vô Chính Diệu') + '), tâm trí hay hướng niềm vui vào ' + (phucPhi['Lộc'] ? phucPhi['Lộc'].toKey : 'đời sống tinh thần') + ' và thường tự canh cánh nỗi lo về ' + (phucPhi['Kỵ'] ? phucPhi['Kỵ'].toKey : 'gia đạo và sự ổn định') + '. ' +
      (menh.idx === than.idx ? 'Mệnh Thân đồng cung nên từ trẻ tới già tính cách nhất quán, tự chủ rất rõ.' : 'Thân cư ' + R.thanCung + ' (' + than.chi + ') khiến sang trung vận thực tế sẽ dồn tâm sức mạnh vào ' + R.thanCung + '.')
    );

    const pressureReaction = sanitizeKtlsProse(
      (pers ? pers.temperamentVerdict : '') + ' ' +
      (mTptc.has('Hỏa Tinh') || mTptc.has('Linh Tinh') || mTptc.has('Kình Dương')
        ? 'Khi bị dồn áp lực dễ phản ứng bộc phát nhanh, cần hít thở chậm trước khi chốt lời.'
        : (mTptc.has('Đà La') || mTptc.has('Hóa Kỵ')
          ? 'Khi gặp chuyện trái ý thường nén lại suy nghĩ lâu hoặc do dự cân nhắc nhiều vòng.'
          : 'Biết điều tiết cảm xúc để giữ nhịp xử lý ổn định trước tình huống khó.'))
    );

    const namPhaiSummary = sanitizeKtlsProse(
      'Nam Phái: Tam phương Mệnh–Tài–Quan ' +
      (pickPresentStars(mTptc, LUC_CAT_LIST.concat(['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Lộc Tồn']), 4).length
        ? ('có cát tinh ' + pickPresentStars(mTptc, LUC_CAT_LIST.concat(['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Lộc Tồn']), 4).join(', ') + ' nâng đỡ')
        : 'tự lực là chính') +
      (menh.tuan || menh.triet ? (', kèm ' + (menh.tuan ? 'Tuần' : 'Triệt') + ' thủ Mệnh khiến tiền vận rèn luyện chậm chắc, càng lớn tuổi càng mở vận.') : '.')
    );

    const tuHoaMenhTxt = (menh.tuHoa && menh.tuHoa.length)
      ? ('Mệnh có Tự Hóa ' + menh.tuHoa.map(t => t.type + ' (' + t.star + ')').join(', ') + ' nên cảm xúc và quyết định dễ tự bộc phát rồi chuyển biến nhanh.')
      : 'Mệnh không Tự Hóa nên giữ được tính cách ổn định ít thay đổi thất thường.';
    const bacPhaiSummary = sanitizeKtlsProse(
      'Bắc Phái (Khâm Thiên & Lương Phái): ' +
      (namTinh.length && !nuTinh.length ? 'Thuần Nam tinh (' + namTinh.slice(0, 2).join(', ') + ') thiên chủ động, lý trí. ' : (nuTinh.length && !namTinh.length ? 'Thuần Nữ tinh (' + nuTinh.slice(0, 2).join(', ') + ') thiên tinh tế, kín đáo. ' : 'Âm Dương Nam–Nữ tinh phối hợp cân bằng. ')) +
      (mPhi['Lộc'] ? ('Mệnh phi Hóa Lộc sang ' + mPhi['Lộc'].toKey + ' (nơi đặt thiện cảm tự nhiên), ') : '') +
      (mPhi['Kỵ'] ? ('phi Hóa Kỵ sang ' + mPhi['Kỵ'].toKey + ' (nơi dễ lo nghĩ và bận tâm nhất). ') : '') +
      tuHoaMenhTxt
    );

    const lifestyleDetail = sanitizeKtlsProse(life ? life.summary : 'Cân bằng giữa đi lại giao tiếp và không gian riêng.');

    const headline = sanitizeKtlsProse(
      (pers && pers.decisionStyle === 'quyet_liet_nong_voi' ? 'Quyết liệt, nóng vội' : (pers && pers.decisionStyle === 'diem_tinh_mem_deo' ? 'Điềm tĩnh, mềm dẻo' : 'Cương nhu linh hoạt')) +
      ' · ' + (life && life.tag === 'thich_di_choi_xe_dich' ? 'Ưa đi lại, xê dịch' : (life && life.tag === 'thich_o_nha_kin_dao' ? 'Thích ở nhà, kín đáo' : 'Cân bằng trong – ngoài'))
    );

    return { headline, innerVsOuter, pressureReaction, namPhaiSummary, bacPhaiSummary, lifestyleDetail };
  }

  // 3. Học hành, Thi cử, Bằng cấp & Tư duy
  function buildDeepStudy(R, diag) {
    const menh = getCellByKey(R, 'Mệnh');
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const quan = getCellByKey(R, 'Quan Lộc');
    const no = getCellByKey(R, 'Nô Bộc');
    const effM = getEffectiveStars(R, menh);
    const studyAxis = diag && diag.axes ? diag.axes.studyHabit : null;
    const examMs = diag && diag.milestones ? diag.milestones.studyAndExam : null;

    const studyPool = new Set([...getCellStarArray(menh), ...getCellStarArray(pm), ...getCellStarArray(quan)]);
    const goodStudyStars = pickPresentStars(studyPool, ['Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Thiên Khôi', 'Thiên Việt', 'Quốc Ấn', 'Phong Cáo', 'Thai Phụ', 'Tam Thai', 'Bát Tọa'], 5);
    const dragStudyStars = pickPresentStars(studyPool, ['Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Đà La', 'Thiên Diêu', 'Hỏa Tinh', 'Linh Tinh'], 4);

    let thinkingType = 'Tư duy tổng hợp, cân bằng giữa lý thuyết và thực hành';
    if (effM.stars.some(s => ['Thiên Cơ', 'Thiên Lương', 'Cự Môn'].includes(s)) || goodStudyStars.includes('Văn Xương') || goodStudyStars.includes('Hóa Khoa')) {
      thinkingType = 'Tư duy phân tích logic, mạch lạc, có khả năng hệ thống hóa kiến thức và lập luận chặt chẽ';
    } else if (effM.stars.some(s => ['Thất Sát', 'Phá Quân', 'Tham Lang', 'Vũ Khúc'].includes(s))) {
      thinkingType = 'Tư duy thực chiến, nắm bắt nhanh qua trải nghiệm trực tiếp hơn là ngồi học thuộc lý thuyết khô khan';
    } else if (effM.stars.some(s => ['Thái Âm', 'Thiên Đồng'].includes(s)) || goodStudyStars.includes('Văn Khúc')) {
      thinkingType = 'Tư duy cảm thụ tinh tế, giàu trí tưởng tượng, học rất nhanh môn mình yêu thích';
    }

    const pmNote = (pm.tuan || pm.triet)
      ? ('Phụ Mẫu (cung Quang Minh/Văn Thư) gặp ' + (pm.tuan ? 'Tuần' : 'Triệt') + ': việc học thời phổ thông hoặc bằng cấp ban đầu dễ có nhịp gián đoạn, chuyển trường hoặc tự mày mò nhiều hơn.')
      : (goodStudyStars.length
        ? ('Hội văn tinh và khoa bảng (' + goodStudyStars.join(', ') + ') tại trục Mệnh–Phụ Mẫu–Quan Lộc: thuận lợi thi cử, giấy tờ bằng cấp và được thầy cô ghi nhận.')
        : 'Đường học vấn ở mức ổn định, thành tích phụ thuộc vào kỷ luật tự rèn.');

    const quanTrietNote = quan.triet
      ? ' Quan Lộc có Triệt rất dễ học một ngành nhưng ra trường lại làm trái ngành hoặc rẽ hướng chuyên môn mới.'
      : '';

    const dragNote = dragStudyStars.length
      ? (' Lưu ý sự hiện diện của ' + dragStudyStars.join(', ') + ' dễ tạo tâm lý chóng chán môn khô khan, học lệch hoặc áp lực thi cử.')
      : '';

    const examPeakTxt = examMs && examMs.examPeak18_19 ? examMs.examPeak18_19.verdict : (examMs ? examMs.verdict : '');
    const gradPeakTxt = examMs && examMs.gradPeak22_23 ? (' ' + examMs.gradPeak22_23.verdict) : '';
    const competitionNote = (getCellStarSet(no).has('Văn Xương') || getCellStarSet(no).has('Văn Khúc') || getCellStarSet(no).has('Hóa Khoa'))
      ? ' Cung Nô Bộc có văn/khoa tinh hỗ trợ năng lực cạnh tranh thi tuyển.'
      : '';

    const detail = sanitizeKtlsProse(
      thinkingType + '. ' + (studyAxis ? studyAxis.summary + ' ' : '') + pmNote + quanTrietNote + dragNote + competitionNote +
      (examPeakTxt ? (' Mốc kiểm chứng: ' + examPeakTxt + gradPeakTxt) : '')
    );

    const headline = sanitizeKtlsProse(
      (studyAxis && studyAxis.tag === 'ham_hoc_do_dat' ? 'Ham học, thuận bằng cấp' : (studyAxis && studyAxis.tag === 'luoi_hoc_lech' ? 'Học lệch theo hứng, dễ đổi hướng' : 'Học ổn định, bền sức')) +
      (goodStudyStars.length ? (' (' + goodStudyStars.slice(0, 2).join(', ') + ')') : '')
    );

    return { headline, detail };
  }

  // 4. Bệnh tật, Cơ quan yếu & Tai ách đặc trưng
  function buildDeepHealth(R, diag) {
    const tat = getCellByKey(R, 'Tật Ách');
    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const phuc = getCellByKey(R, 'Phúc Đức');
    const tatSet = getCellStarSet(tat);
    const tatTptc = getTptcStarSet(R, tat.idx);
    const effTat = getEffectiveStars(R, tat);
    const hf = diag && diag.axes ? diag.axes.healthFocus : null;
    const ms = diag && diag.milestones ? diag.milestones : null;

    const organNotes = [];
    const checkSet = new Set([...effTat.stars, ...getCellStarArray(tat), ...getCellStarArray(menh)]);
    if (checkSet.has('Thái Dương') || checkSet.has('Liêm Trinh') || tatSet.has('Hỏa Tinh')) {
      organNotes.push('Tim mạch, huyết áp, thị lực (mắt) và chứng nóng trong');
    }
    if (checkSet.has('Thiên Đồng') || checkSet.has('Thiên Phủ') || checkSet.has('Cự Môn')) {
      organNotes.push('Hệ tiêu hóa, dạ dày, đường ruột và vòm họng');
    }
    if (checkSet.has('Vũ Khúc') || checkSet.has('Thất Sát') || tatSet.has('Bạch Hổ') || tatSet.has('Thiên Khốc')) {
      organNotes.push('Hệ hô hấp, phổi, răng miệng và xương khớp');
    }
    if (checkSet.has('Thiên Cơ') || checkSet.has('Thiên Lương') || tatSet.has('Linh Tinh')) {
      organNotes.push('Hệ thần kinh, chất lượng giấc ngủ, gan mật và gân cốt');
    }
    if (checkSet.has('Thái Âm') || checkSet.has('Tham Lang') || checkSet.has('Phá Quân')) {
      organNotes.push('Thận, tiết niệu, nội tiết và chuyển hóa');
    }
    const organChi = KT_BODY_CHI[tat.idx] || '';

    const tatPhi = getPhiTargetMap(tat, R);
    const mPhi = getPhiTargetMap(menh, R);
    const pmPhi = getPhiTargetMap(pm, R);
    const kyFlowNotes = [];
    if (tatSet.has('Hóa Kỵ') || tatSet.has('Thiên Hình') || tatSet.has('Bệnh Phù')) {
      const hitList = pickPresentStars(tatSet, ['Hóa Kỵ', 'Thiên Hình', 'Bệnh Phù', 'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp'], 4);
      kyFlowNotes.push('Tại Tật Ách có ' + hitList.join(', ') + ' báo hiệu vùng cơ địa nhạy cảm cần theo dõi định kỳ.');
    }
    if (tatSet.has('Lộc Tồn')) {
      kyFlowNotes.push('Lộc Tồn đóng Tật Ách: dễ tích bệnh mãn tính nhẹ hoặc tốn chi phí chăm sóc sức khỏe (làm trong ngành y dược sẽ hóa giải tốt).');
    }
    if (pmPhi['Kỵ'] && pmPhi['Kỵ'].toKey === 'Tật Ách') {
      kyFlowNotes.push('Phụ Mẫu phi Hóa Kỵ nhập Tật Ách: cần chú ý yếu tố bệnh lý di truyền từ gia đình.');
    }
    if (mPhi['Kỵ'] && mPhi['Kỵ'].toKey === 'Tật Ách') {
      kyFlowNotes.push('Mệnh phi Hóa Kỵ nhập Tật Ách: hay tự làm việc quá sức dẫn tới mệt mỏi thể chất.');
    }
    if (tatPhi['Kỵ'] && tatPhi['Kỵ'].isSelf) {
      kyFlowNotes.push('Tật Ách Tự Hóa Kỵ: sinh hoạt dễ thất thường, bỏ bữa hoặc thức khuya làm suy giảm đề kháng.');
    }

    // Kiểm tra hội chứng nặng (Linh Xương Đà Vũ, Hình Kỵ, Cự Kỵ Hà Kiếp Sát)
    const syndromeNotes = [];
    const mTptc = getTptcStarSet(R, menh.idx);
    if (mTptc.has('Cự Môn') && mTptc.has('Hóa Kỵ') && mTptc.has('Lưu Hà') && mTptc.has('Kiếp Sát')) {
      syndromeNotes.push('Hội Cự – Kỵ – Lưu Hà – Kiếp Sát: đặc biệt cẩn trọng an toàn sông nước, bơi lội.');
    }
    if ((tatTptc.has('Thiên Hình') && (tatTptc.has('Kình Dương') || tatTptc.has('Hóa Kỵ'))) || (mTptc.has('Thiên Hình') && mTptc.has('Kình Dương'))) {
      syndromeNotes.push('Có tổ hợp Hình – Kình/Kỵ: trong đời dễ từng qua tiểu phẫu, khâu vá hoặc va chạm vật sắc nhọn.');
    }
    if (mTptc.has('Thái Âm') && mTptc.has('Linh Tinh') && mTptc.has('Hóa Kỵ')) {
      syndromeNotes.push('Có Âm – Linh – Kỵ: thần kinh nhạy cảm, dễ mất ngủ hoặc mộng mị khi căng thẳng.');
    }

    const rescueStars = pickPresentStars(new Set([...tatTptc, ...getCellStarArray(phuc)]), ['Hóa Khoa', 'Thiên Lương', 'Thiên Giải', 'Địa Giải', 'Giải Thần', 'Thiên Y', 'Ân Quang', 'Thiên Quý'], 4);
    const tuanTrietTat = tat.tuan
      ? 'Tật Ách có Tuần giúp kìm giữ bớt bệnh cấp tính phát tác đột ngột.'
      : (tat.triet ? 'Tật Ách có Triệt cần chủ động tầm soát sớm khi chuyển đại vận, không chủ quan.' : '');

    const topSurg = ms && ms.surgeryMedical && ms.surgeryMedical.topYears[0];
    const topTraf = ms && ms.trafficAccident && ms.trafficAccident.topYears[0];

    const weakOrgans = sanitizeKtlsProse(
      'Cung Tật Ách tại ' + tat.chi + ' (' + formatMainStarsWithBright(R, tat) + ' · tạng phủ Khâm Thiên: ' + organChi + '). ' +
      'Nhóm cơ quan cần ưu tiên bảo dưỡng: ' + (organNotes.length ? organNotes.slice(0, 2).join('; ') : (hf ? hf.organLabel : 'cân bằng tổng thể')) + '. ' +
      (kyFlowNotes.join(' ') || ('Ngũ hành ' + R.cucTen + ' (' + R.hanhMenhTen + ') giữ nhịp sinh hoạt điều độ.'))
    );

    const hazardsAndRescue = sanitizeKtlsProse(
      (syndromeNotes.length ? syndromeNotes.join(' ') + ' ' : '') +
      (topSurg ? ('Nguy cơ phẫu thuật / y khoa nổi bật quanh năm ' + topSurg.year + ' (' + topSurg.ageAl + 't ÂL — ' + topSurg.subType + '). ') : 'Ít dấu hiệu tụ sát tinh mổ xẻ cấp tính tại Tật Ách. ') +
      (topTraf ? ('Lưu ý va chạm giao thông quanh năm ' + topTraf.year + ' (' + topTraf.ageAl + 't ÂL). ') : '') +
      (rescueStars.length ? ('Lực cứu giải tốt nhờ ' + rescueStars.join(', ') + ' giúp ốm đau gặp thầy hợp thuốc.') : 'Ít sao giải thụ động nên cần khám định kỳ chủ động.') +
      (tuanTrietTat ? (' ' + tuanTrietTat) : '')
    );

    const headline = sanitizeKtlsProse(
      (hf ? hf.organLabel : 'Sức khỏe cân bằng') +
      (topSurg ? (' · Mốc y khoa ' + topSurg.year + ' (' + topSurg.ageAl + 't)') : '')
    );

    return { headline, weakOrgans, hazardsAndRescue };
  }

  // 5. Công việc, Nghề nghiệp, Tài chính & Thăng trầm
  function buildDeepCareerFinance(R, diag) {
    const menh = getCellByKey(R, 'Mệnh');
    const quan = getCellByKey(R, 'Quan Lộc');
    const tai = getCellByKey(R, 'Tài Bạch');
    const dien = getCellByKey(R, 'Điền Trạch');
    const huynh = getCellByKey(R, 'Huynh Đệ');
    const phuc = getCellByKey(R, 'Phúc Đức');
    const effQ = getEffectiveStars(R, quan);
    const effTai = getEffectiveStars(R, tai);
    const wc = diag && diag.axes ? diag.axes.wealthCareer : null;

    const pt = getCellByKey(R, 'Phu Thê');
    const careerPool = new Set([...getTptcStarSet(R, menh.idx), ...getTptcStarSet(R, quan.idx)]);
    const bdsPool = new Set([...careerPool, ...getCellStarSet(dien), ...(pt ? getCellStarSet(pt) : [])]);
    const professions = [];
    if (bdsPool.has('Vũ Khúc') || bdsPool.has('Thiên Phủ') || bdsPool.has('Thái Âm') || (bdsPool.has('Lộc Tồn') && bdsPool.has('Hóa Lộc')) || (bdsPool.has('Đường Phù') && (bdsPool.has('Hóa Lộc') || bdsPool.has('Lộc Tồn')))) {
      professions.push('Đầu tư & môi giới BĐS – tài chính – quản trị tài sản');
    }
    if (careerPool.has('Thiên Cơ') || careerPool.has('Thiên Lương') || careerPool.has('Văn Xương') || careerPool.has('Hóa Khoa')) {
      professions.push('Kỹ thuật – công nghệ – tư vấn chuyên môn – giáo dục/nghiên cứu');
    }
    if (careerPool.has('Tử Vi') || careerPool.has('Thiên Tướng') || careerPool.has('Hóa Quyền') || (careerPool.has('Tướng Quân') && careerPool.has('Quốc Ấn'))) {
      professions.push('Quản trị điều hành – tổ chức nhân sự – pháp chế/nhà nước');
    }
    if (careerPool.has('Cự Môn') || careerPool.has('Thái Dương') || careerPool.has('Đào Hoa') || careerPool.has('Hồng Loan')) {
      professions.push('Truyền thông – ngoại giao – kinh doanh dịch vụ/thương hiệu');
    }
    if (careerPool.has('Thất Sát') || careerPool.has('Phá Quân') || careerPool.has('Tham Lang') || careerPool.has('Thiên Mã')) {
      professions.push('Thương mại mở rộng – xuất nhập khẩu – vận hành/kỹ nghệ thực chiến');
    }
    if (!professions.length) {
      professions.push('Chuyên môn văn phòng – điều phối dịch vụ – quản lý vận hành');
    }

    const ownerBias = wc ? wc.ownerBiasPct : 50;
    const roleLabel = ownerBias >= 60
      ? 'Thiên hướng làm chủ, tự doanh hoặc nắm vị trí quản lý điều hành (' + ownerBias + '%)'
      : (ownerBias <= 42
        ? 'Thiên hướng chuyên gia chuyên môn sâu, cố vấn hoặc công chức/văn phòng ổn định (' + (100 - ownerBias) + '% chuyên môn)'
        : 'Linh hoạt giữa làm chuyên môn lõi và tự mở mảng kinh doanh riêng');

    const quanShiftNote = quan.triet
      ? 'Quan Lộc (' + quan.chi + ') gặp Triệt: cực kỳ dễ làm trái ngành so với bằng cấp ban đầu hoặc có bước ngoặt đổi nghề giữa đời.'
      : (quan.tuan
        ? 'Quan Lộc (' + quan.chi + ') gặp Tuần: bước đầu lập nghiệp chậm chắc, từ sau tuổi 30 sự nghiệp mới thông thoáng.'
        : (getCellStarSet(quan).has('Phá Quân') || getTptcStarSet(R, quan.idx).has('Thiên Mã')
          ? 'Quan Lộc có Phá Quân/Thiên Mã: ít chịu ngồi yên một chỗ cố định, thích đổi mới hoặc dịch chuyển môi trường làm việc.'
          : 'Lộ trình công việc tương đối liền mạch theo chuyên môn đã chọn.'));

    const taiTptc = getTptcStarSet(R, tai.idx);
    const taiSet = getCellStarSet(tai);
    const dienSet = getCellStarSet(dien);
    const huynhSet = getCellStarSet(huynh);
    const taiPhi = getPhiTargetMap(tai, R);
    const dienPhi = getPhiTargetMap(dien, R);

    const classifyKtlsKK = (cell) => {
      const ownS = getCellStarSet(cell);
      const tptcS = getTptcStarSet(R, cell.idx);
      if (!tptcS.has('Địa Không') && !tptcS.has('Địa Kiếp')) return 0;
      const otherSats = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
      const otherCnt = otherSats.filter(s => tptcS.has(s)).length;
      const ownOther = otherSats.some(s => ownS.has(s));
      const hasSongHao = tptcS.has('Đại Hao') || tptcS.has('Tiểu Hao');
      const haoBaiCnt = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'].filter(s => tptcS.has(s)).length;
      const ky = tptcS.has('Hóa Kỵ'), hinh = tptcS.has('Thiên Hình');
      const satHao = (otherCnt > 0 && hasSongHao) || (otherCnt >= 2 && haoBaiCnt >= 2) || (ownOther && haoBaiCnt > 0);
      if ((satHao && (ky || hinh)) || (otherCnt > 0 && ky && hinh)) return 3;
      if (satHao || (ky && hinh)) return 2;
      return 1;
    };
    const taiPVK = detectKtlsPhanViKy(R, tai);
    const dienPVK = detectKtlsPhanViKy(R, dien);
    const taiSongLocInfo = detectKtlsSongLocWithNhiHop(R, tai.idx);
    const dienSongLocInfo = detectKtlsSongLocWithNhiHop(R, dien.idx);
    const dienPhiFlow = traceKtlsPhiNgaCung(R, dien.idx);
    const taiRawTier = classifyKtlsKK(tai);
    const dienRawTier = classifyKtlsKK(dien);
    const taiKKTier = taiPVK.isPhanViKy ? 1 : taiRawTier;
    const dienKKTier = dienPVK.isPhanViKy ? 1 : dienRawTier;
    const hasSongLocTai = taiSongLocInfo.hasSongLoc;
    const hasKKTai = taiSet.has('Địa Không') || taiSet.has('Địa Kiếp');
    const hasHaoTai = taiSet.has('Đại Hao') || taiSet.has('Tiểu Hao');
    const dienGood = pickPresentStars(dienSet, ['Thiên Phủ', 'Thái Âm', 'Vũ Khúc', 'Tử Vi', 'Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'], 3);
    const dienBad = dienPVK.isPhanViKy ? [] : pickPresentStars(dienSet, ['Địa Không', 'Địa Kiếp', 'Phá Quân', 'Hóa Kỵ', 'Đại Hao', 'Triệt'], 3);

    const kkTaiText = hasKKTai
      ? (taiPVK.isPhanViKy
        ? ('Tài Bạch đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): vay vốn đầu tư có tính toán và kiểm soát rủi ro chặt, kết quả có lợi. ')
        : (taiKKTier === 1
          ? ('Có ' + pickPresentStars(taiSet, ['Địa Không', 'Địa Kiếp'], 2).join(', ') + ' Tầng 1 tại Tài (chưa hẳn xấu): thuở đầu vất vả, tiền kiếm ra phải đổ mồ hôi mới bền; biết "Dụng" và quản lý dòng vốn tốt thì dễ vay ngân hàng / vay đầu tư. ')
          : (taiKKTier === 2
            ? ('Có ' + pickPresentStars(taiSet, ['Địa Không', 'Địa Kiếp'], 2).join(', ') + ' Tầng 2 (tụ Lục sát + Hao Bại): mới xấu, tránh đầu cơ vượt dòng tiền. ')
            : ('Có ' + pickPresentStars(taiSet, ['Địa Không', 'Địa Kiếp'], 2).join(', ') + ' Tầng 3 (+ Lục sát + Hao Bại + Kỵ/Hình): xấu nhất, tuyệt đối tránh làm liều hay vi phạm pháp luật. '))))
      : (hasHaoTai ? ('Có ' + pickPresentStars(taiSet, ['Đại Hao', 'Tiểu Hao'], 2).join(', ') + ' tại Tài: tiền vào ra biên độ lớn. ') : '');
    const dienTptc = getTptcStarSet(R, dien.idx);
    const dienPvkDebt = dienPVK.isPhanViKy && (dienTptc.has('Địa Không') || dienTptc.has('Địa Kiếp')) &&
      ['Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Đà La', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình', 'Đại Hao', 'Tiểu Hao'].some(s => dienTptc.has(s));
    const dienPvkTrietMob = Boolean(dienPVK.isPhanViKy && dien.triet);
    const dienPvkLivingFlaw = Boolean(
      dienPVK.isPhanViKy &&
      dienSet.has('Phá Quân') &&
      (dienTptc.has('Địa Không') || dienTptc.has('Địa Kiếp')) &&
      [0, 4, 6, 8].some(off => Boolean(R.cells[mod12(dien.idx + off)] && R.cells[mod12(dien.idx + off)].triet)) &&
      ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => dienTptc.has(s))
    );
    const kkDienText = dienPVK.isPhanViKy
      ? (' (Điền đạt Phản Vi Kỳ Cách' + (dienSongLocInfo.mode === 'nhi_hop' ? ' kèm Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLocInfo.nhCung : '') +
        ': khởi đầu mua nhà' + (dienPvkDebt ? ' vẫn vất vả xoay vốn vay ngân hàng và chịu áp lực trả nợ đáng kể' : ' vất vả, vay vốn ngân hàng') +
        (dienPvkTrietMob ? '; Triệt làm "van giảm nhiệt" chiết giảm hung sát nhưng khiến giai đoạn đầu dễ chuyển trọ, đổi chỗ ở nhiều lần mới yên ổn' : '') +
        (dienPvkLivingFlaw ? '; dù ở nhà tốt vẫn dễ vướng chút bất như ý sinh hoạt như hàng xóm khó ưa/ồn ào hoặc nhà cửa dễ bừa bộn dù chăm dọn' : '') +
        '; nhờ Hóa Khoa tiết chế khoản vay và kiểm soát rủi ro nên kết quả tích lũy có lợi' +
        (dienPhiFlow.isMultiHopNgaFlow ? '; Tự Hóa Lộc chuyển Kỵ qua ' + dienPhiFlow.ky1Cung + ' về ' + dienPhiFlow.ky2Cung + ', không Kỵ xung chiếu' : '') + ').')
      : ((dienSet.has('Địa Không') || dienSet.has('Địa Kiếp'))
        ? (dienKKTier === 1 ? ' (Điền có Không Kiếp Tầng 1: biết "Dụng" dễ vay tiền mua nhà, mua đất).' : (dienKKTier === 3 ? ' (Điền Tầng 3 + Kỵ/Hình: giữ pháp lý chặt, tránh làm liều).' : ''))
        : '');

    const financeMechanism = sanitizeKtlsProse(
      'Tài Bạch (' + tai.chi + ' — ' + formatMainStarsWithBright(R, tai) + '): ' + (wc ? wc.summary : '') + ' ' +
      (hasSongLocTai ? ('Hội Song Lộc' + (taiSongLocInfo.mode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc qua Nhị hợp ' + taiSongLocInfo.nhCung + ')' : '') + ' giúp dòng tiền đa nguồn. ') : '') +
      kkTaiText +
      'Kho tiết kiệm Huynh Đệ (' + huynh.chi + ') ' + (huynhSet.has('Lộc Tồn') || huynhSet.has('Hóa Lộc') || huynhSet.has('Thiên Phủ') ? 'tụ tài tốt' : (huynhSet.has('Đại Hao') || huynhSet.has('Hóa Kỵ') ? 'dễ chi rút cho gia đình/bạn bè' : 'giữ ở mức trung bình')) + '; ' +
      'Kho tài sản Điền Trạch (' + dien.chi + ') ' +
      (dienPVK.isPhanViKy
        ? ('đạt Phản Vi Kỳ Cách (Tam Không hội Song Lộc + Hóa Khoa) nên giàu nhờ bất động sản dù phải mua bán, cải tạo nhiều vòng')
        : ((dienGood.length ? ('có ' + dienGood.join(', ') + ' thuận tích lũy nhà đất') : 'tích sản từng bước') +
          (dienBad.length ? (', lưu ý ' + dienBad.join(', ') + ' (theo ngữ cảnh BĐS).') : '.'))) + kkDienText +
      (taiPhi['Kỵ'] ? (' Tài phi Kỵ sang ' + taiPhi['Kỵ'].toKey + ' cho thấy dòng tiền dễ hao hoặc bận tâm vì mảng ' + taiPhi['Kỵ'].toKey + '.') : '') +
      (dienPhi['Kỵ'] && dienPhi['Kỵ'].isSelf ? ' Điền Tự Hóa Kỵ tránh đứng tên chung hoặc giữ hàng tồn đất lướt sóng.' : '')
    );

    const careerStyle = sanitizeKtlsProse(
      'Quan Lộc (' + quan.chi + ' — ' + formatMainStarsWithBright(R, quan) + '): ' + roleLabel + '. ' +
      'Ngành hợp: ' + professions.slice(0, 2).join('; ') + '. ' + quanShiftNote
    );

    const headline = sanitizeKtlsProse(
      (wc && wc.moneyStyle === 'tu_tai' ? 'Tích sản bền' : (wc && wc.moneyStyle === 'hao_tan_kiem_soat' ? 'Dòng tiền biến động mạnh' : 'Xoay vốn nhanh')) +
      ' · ' + (ownerBias >= 60 ? 'Thiên hướng làm chủ/quản lý' : (ownerBias <= 42 ? 'Thiên hướng chuyên môn' : 'Linh hoạt chủ – chuyên'))
    );

    return { headline, careerStyle, financeMechanism };
  }

  // 6. Bốn Mối Quan Hệ Gia Đạo & Xã Hội tách biệt rõ (Ba Mẹ, Anh Em, Bạn Bè, Hôn Nhân)
  function buildDeepRelationships(R, diag) {
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const hd = getCellByKey(R, 'Huynh Đệ');
    const no = getCellByKey(R, 'Nô Bộc');
    const pt = getCellByKey(R, 'Phu Thê');
    const quan = getCellByKey(R, 'Quan Lộc');
    const menh = getCellByKey(R, 'Mệnh');

    const pmSet = getCellStarSet(pm);
    const hdSet = getCellStarSet(hd);
    const noSet = getCellStarSet(no);
    const ptSet = getCellStarSet(pt);
    const effPM = getEffectiveStars(R, pm);
    const effHD = getEffectiveStars(R, hd);
    const effNo = getEffectiveStars(R, no);
    const effPT = getEffectiveStars(R, pt);

    const pc = diag && diag.axes ? diag.axes.parentalCare : null;
    const lf = diag && diag.axes ? diag.axes.loveFamily : null;

    // 6a. Ba Mẹ (Phụ Mẫu)
    const pmGood = pickPresentStars(pmSet, ['Thiên Phủ', 'Thiên Lương', 'Thiên Đồng', 'Tử Vi', 'Hóa Lộc', 'Lộc Tồn', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Tả Phụ', 'Hữu Bật'], 4);
    const pmBad = pickPresentStars(pmSet, ['Tuần', 'Triệt', 'Cô Thần', 'Quả Tú', 'Thiên Mã', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thất Sát', 'Phá Quân'], 4);
    const pmPhi = getPhiTargetMap(pm, R);
    let sunMoonPm = '';
    if (pmSet.has('Thái Dương')) {
      sunMoonPm = (BRIGHT['Thái Dương'][pm.idx] >= 2 ? ' Thái Dương sáng ở Phụ Mẫu chủ cha có uy tín, nâng đỡ tốt.' : ' Thái Dương hãm ở Phụ Mẫu chủ cha vất vả hoặc hai cha con ít gần gũi.');
    }
    if (pmSet.has('Thái Âm')) {
      sunMoonPm += (BRIGHT['Thái Âm'][pm.idx] >= 2 ? ' Thái Âm sáng chủ mẹ hiền hòa, chu đáo.' : ' Thái Âm hãm chủ mẹ hay lo âu hoặc sức khỏe mẹ cần quan tâm.');
    }
    const parents = sanitizeKtlsProse(
      'Cung Phụ Mẫu (' + pm.chi + ' — ' + formatMainStarsWithBright(R, pm) + '): ' +
      (pc ? pc.summary : '') + sunMoonPm +
      (pmGood.length ? (' Có ' + pmGood.join(', ') + ' hỗ trợ nền tảng gia đình và nề nếp.') : '') +
      (pmBad.length ? (' Gặp ' + pmBad.join(', ') + ' dễ tạo khoảng cách quan điểm thế hệ, sớm tự lập hoặc cha mẹ vất vả.') : '') +
      (pmPhi['Kỵ'] && (pmPhi['Kỵ'].toKey === 'Mệnh' || pmPhi['Kỵ'].toKey === 'Thiên Di') ? ' Phụ Mẫu phi Hóa Kỵ xung/nhập Mệnh dễ khắc khẩu hoặc chịu áp lực kỳ vọng từ gia đình.' : '')
    );

    // 6b. Anh Em (Huynh Đệ)
    const hdGood = pickPresentStars(hdSet, ['Thiên Phủ', 'Thiên Đồng', 'Thái Âm', 'Hóa Lộc', 'Hóa Khoa', 'Tả Phụ', 'Hữu Bật', 'Ân Quang', 'Thiên Quý', 'Tam Thai', 'Bát Tọa'], 3);
    const hdBad = pickPresentStars(hdSet, ['Tuần', 'Triệt', 'Cô Thần', 'Quả Tú', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Thất Sát', 'Phá Quân', 'Phục Binh'], 3);
    const hdPhi = getPhiTargetMap(hd, R);
    let hdSizeTone = 'Anh em vừa phải, tình cảm giữ mức ôn hòa.';
    if (hdSet.has('Cô Thần') || hdSet.has('Quả Tú') || hd.triet || hdSet.has('Thất Sát') || hdSet.has('Phá Quân')) {
      hdSizeTone = 'Số lượng anh em ít hoặc cách tuổi/ít sống gần nhau, mỗi người tự lập một phương.';
    } else if (hdSet.has('Tả Phụ') || hdSet.has('Hữu Bật') || hdSet.has('Thiên Phủ') || hdSet.has('Thiên Đồng')) {
      hdSizeTone = 'Có anh chị em đông hoặc dễ có sự gắn kết, hỗ trợ nhau khi cần.';
    }
    const siblings = sanitizeKtlsProse(
      'Cung Huynh Đệ (' + hd.chi + ' — ' + formatMainStarsWithBright(R, hd) + '): ' + hdSizeTone +
      (hdGood.length ? (' Sao tốt ' + hdGood.join(', ') + ' giúp anh em có thiện chí nâng đỡ.') : '') +
      (hdBad.length ? (' Có ' + hdBad.join(', ') + ' nhắc không nên hùn hạp tiền bạc mập mờ với người nhà dễ sinh hiểu lầm.') : '') +
      (hdPhi['Kỵ'] && (hdPhi['Kỵ'].toKey === 'Mệnh' || hdPhi['Kỵ'].toKey === 'Tài Bạch') ? ' Huynh Đệ phi Kỵ về Mệnh/Tài dễ phải gánh vác hoặc lo cho anh em.' : '')
    );

    // 6c. Bạn Bè & Đồng Nghiệp (Nô Bộc)
    const noGood = pickPresentStars(noSet, ['Tả Phụ', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Hóa Lộc', 'Hóa Khoa', 'Hóa Quyền', 'Ân Quang', 'Thiên Quý', 'Lộc Tồn'], 4);
    const noBad = pickPresentStars(noSet, ['Phục Binh', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Kiếp Sát', 'Tuần', 'Triệt', 'Thiên Hình'], 4);
    const noPhi = getPhiTargetMap(no, R);
    let noVerdict = 'Quan hệ bạn bè, đồng nghiệp ở mức vừa phải, chọn lọc theo sự chân thành.';
    if (noGood.length >= 2 && noBad.length === 0) {
      noVerdict = 'Nhiều bạn bè và cộng sự đắc lực (' + noGood.join(', ') + '), ra ngoài dễ được đồng nghiệp, cấp dưới trợ lực.';
    } else if (noBad.length >= 2 || noSet.has('Hóa Kỵ') || noSet.has('Phục Binh')) {
      noVerdict = 'Cần hết sức chọn lọc bạn bè và đối tác (' + noBad.join(', ') + '); dễ gặp người cạnh tranh ngầm, nói xấu sau lưng hoặc hao tiền vì tin bạn.';
    } else if (no.tuan || no.triet) {
      noVerdict = 'Nô Bộc có ' + (no.tuan ? 'Tuần' : 'Triệt') + ' nên vòng bạn bè thân ít nhưng chất lượng, không thích xã giao hời hợt.';
    }
    const friends = sanitizeKtlsProse(
      'Cung Nô Bộc (' + no.chi + ' — ' + formatMainStarsWithBright(R, no) + '): ' + noVerdict +
      (noPhi['Lộc'] && (noPhi['Lộc'].toKey === 'Mệnh' || noPhi['Lộc'].toKey === 'Tài Bạch') ? ' Bạn bè/khách hàng mang lại cơ hội tài lộc.' : '') +
      (noPhi['Kỵ'] && (noPhi['Kỵ'].toKey === 'Mệnh' || noPhi['Kỵ'].toKey === 'Tài Bạch' || noPhi['Kỵ'].toKey === 'Huynh Đệ') ? ' Tuyệt đối thận trọng khi bảo lãnh hoặc hùn hạp vốn chung vì Nô Bộc phi Kỵ dội áp lực về tài chính.' : '')
    );

    // 6d. Hôn Nhân & Bạn Đời (Phu Thê)
    const leadPT = effPT.stars[0] || '';
    const spousePortrait = CHINH_SPOUSE_MAP[leadPT] || 'Bạn đời có cá tính hài hòa theo hoàn cảnh thực tế.';
    const ptGood = pickPresentStars(ptSet, ['Hóa Lộc', 'Hóa Khoa', 'Hóa Quyền', 'Lộc Tồn', 'Ân Quang', 'Thiên Quý', 'Tả Phụ', 'Hữu Bật', 'Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'], 4);
    const ptBad = pickPresentStars(ptSet, ['Tuần', 'Triệt', 'Cô Thần', 'Quả Tú', 'Hóa Kỵ', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Phi Liêm'], 4);
    const ptPhi = getPhiTargetMap(pt, R);
    const quanPhi = getPhiTargetMap(quan, R);
    let ptExtra = '';
    if (pt.tuan || pt.triet) {
      ptExtra += ' Phu Thê có ' + (pt.tuan ? 'Tuần' : 'Triệt') + ' nên tình duyên đầu đời hay trắc trở hoặc kết hôn muộn sau 27–30 tuổi mới bền vững.';
    }
    if (ptSet.has('Tả Phụ') || ptSet.has('Hữu Bật')) {
      ptExtra += ' Có Tả/Hữu tại Phu Thê dễ thu hút người thứ ba hoặc từng qua một lần dang dở trước khi ổn định, cần giữ ranh giới rõ.';
    }
    if (quanPhi['Kỵ'] && quanPhi['Kỵ'].toKey === 'Phu Thê') {
      ptExtra += ' Quan Lộc phi Kỵ xung/nhập Phu Thê: áp lực công việc dễ làm lạnh nhạt thời gian dành cho vợ chồng.';
    }
    if (ptPhi['Lộc'] && (ptPhi['Lộc'].toKey === 'Mệnh' || ptPhi['Lộc'].toKey === 'Điền Trạch')) {
      ptExtra += ' Phu Thê phi Lộc về Mệnh/Điền: bạn đời mang lại tình cảm ấm áp và vun vén tài sản gia đình.';
    }

    const marriage = sanitizeKtlsProse(
      'Cung Phu Thê (' + pt.chi + ' — ' + formatMainStarsWithBright(R, pt) + '): ' +
      (lf ? lf.stabilityHint + ' ' : '') + spousePortrait + ptExtra +
      (ptGood.length ? (' Điểm sáng: ' + ptGood.join(', ') + '.') : '') +
      (ptBad.length ? (' Thử thách từ: ' + ptBad.join(', ') + '.') : '')
    );

    const headline = sanitizeKtlsProse(
      (pc && pc.tag === 'xa_som_tu_lap' ? 'Xa cha mẹ sớm' : (pc && pc.tag === 'duoc_cham_soc' ? 'Cha mẹ chăm kỹ' : 'Tự lập vừa')) +
      ' · ' + (noBad.length >= 2 ? 'Kỵ hùn hạp bạn bè' : (noGood.length >= 2 ? 'Bạn bè trợ lực' : 'Bạn vừa phải')) +
      ' · ' + (lf && lf.marriagePace === 'som_thuan' ? 'Hôn nhân êm ấm' : (lf && lf.marriagePace === 'muon_vung' ? 'Hôn nhân muộn vững' : 'Hôn nhân cần nhường nhịn'))
    );

    return { headline, parents, siblings, friends, marriage };
  }

  // 7. Phân Tầng Các Bộ Sao Có Độ Nặng TỐT và XẤU (kèm giải thích tác động thực tế)
  function buildStarWeights(R) {
    const menh = getCellByKey(R, 'Mệnh');
    const than = getThanCell(R);
    const tai = getCellByKey(R, 'Tài Bạch');
    const quan = getCellByKey(R, 'Quan Lộc');
    const dien = getCellByKey(R, 'Điền Trạch');
    const phuc = getCellByKey(R, 'Phúc Đức');
    const tat = getCellByKey(R, 'Tật Ách');
    const pt = getCellByKey(R, 'Phu Thê');
    const pm = getCellByKey(R, 'Phụ Mẫu');
    const no = getCellByKey(R, 'Nô Bộc');

    const goodCombos = [];
    const badCombos = [];
    const transformNotes = [];

    const addGood = (tier, weight, name, palace, stars, impact) => {
      goodCombos.push({ tier, weight, name, palace, stars, impact: sanitizeKtlsProse(impact) });
    };
    const addBad = (tier, weight, name, palace, stars, impact) => {
      badCombos.push({ tier, weight, name, palace, stars, impact: sanitizeKtlsProse(impact) });
    };

    // Quét các trục trọng yếu (Mệnh, Thân, Tài, Quan, Điền, Phúc, Tật, Phu Thê, Phụ Mẫu, Nô Bộc)
    const keyPalaces = [
      { cell: menh, label: 'Mệnh' },
      { cell: quan, label: 'Quan Lộc' },
      { cell: tai, label: 'Tài Bạch' },
      { cell: dien, label: 'Điền Trạch' },
      { cell: phuc, label: 'Phúc Đức' },
      { cell: tat, label: 'Tật Ách' },
      { cell: pt, label: 'Phu Thê' },
      { cell: pm, label: 'Phụ Mẫu' },
      { cell: no, label: 'Nô Bộc' }
    ];

    const mTptc = getTptcStarSet(R, menh.idx);
    const mSet = getCellStarSet(menh);
    const tSet = getCellStarSet(than);
    const taiTptc = getTptcStarSet(R, tai.idx);
    const quanTptc = getTptcStarSet(R, quan.idx);

    // --- TẦNG CÁT CÁCH TRỤ CỘT & BỔ TRỢ ---
    const mSongLocInfo = detectKtlsSongLocWithNhiHop(R, menh.idx);
    const taiSongLocInfoW = detectKtlsSongLocWithNhiHop(R, tai.idx);
    const dienSongLocInfoW = detectKtlsSongLocWithNhiHop(R, dien.idx);
    const dienPVKW = detectKtlsPhanViKy(R, dien);
    const taiPVKW = detectKtlsPhanViKy(R, tai);
    const dienPhiW = traceKtlsPhiNgaCung(R, dien.idx);

    if (mTptc.has('Hóa Lộc') && mTptc.has('Hóa Quyền') && mTptc.has('Hóa Khoa')) {
      addGood('Trụ cột (Rất mạnh)', 10, 'Tam Kỳ Gia Hội (Lộc – Quyền – Khoa)', 'Tam phương Mệnh–Tài–Quan', ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'],
        'Hội đủ tài lộc, quyền uy và danh tiếng khoa bảng: càng vào vận lớn càng dễ nắm vị thế vững chắc, gặp hung có quý nhân đỡ.');
    } else {
      if (mSongLocInfo.hasSongLoc) {
        addGood('Trụ cột (Rất mạnh)', 9,
          mSongLocInfo.mode === 'nhi_hop' ? 'Minh Lộc Ám Lộc Hội Mệnh (Hóa Lộc + Lộc Tồn)' : 'Song Lộc Triều Viên (Hóa Lộc + Lộc Tồn)',
          mSongLocInfo.mode === 'nhi_hop' ? ('Tam phương Mệnh + Nhị hợp ' + mSongLocInfo.nhCung) : 'Tam phương Mệnh–Tài–Quan',
          ['Hóa Lộc', 'Lộc Tồn'],
          'Dòng tiền lưu thông mạnh đi kèm kho giữ của bền vững, khả năng tạo nguồn thu và tích lũy tài sản vượt trội.');
      } else if (taiSongLocInfoW.hasSongLoc) {
        addGood('Trụ cột (Rất mạnh)', 9,
          taiSongLocInfoW.mode === 'nhi_hop' ? 'Minh Lộc Ám Lộc Hội Tài Bạch' : 'Song Lộc Hội Tài Bạch',
          taiSongLocInfoW.mode === 'nhi_hop' ? ('Tam phương Tài Bạch + Nhị hợp ' + taiSongLocInfoW.nhCung) : 'Tam phương Tài Bạch',
          ['Hóa Lộc', 'Lộc Tồn'],
          'Tiền bạc có nhiều nguồn bổ trợ, dễ nắm bắt cơ hội sinh lời và gây dựng nền kinh tế ổn định.');
      }
      if (mTptc.has('Hóa Khoa') && (mTptc.has('Hóa Quyền') || mTptc.has('Hóa Lộc'))) {
        const pair = ['Hóa Khoa', mTptc.has('Hóa Quyền') ? 'Hóa Quyền' : 'Hóa Lộc'];
        addGood('Bổ trợ (Mạnh)', 8, 'Song Hóa Cát (' + pair.join(' – ') + ')', 'Tam phương Mệnh', pair,
          'Vừa có tri thức giải ách vừa có năng lực thực thi hoặc tài lộc đi cùng, tăng uy tín chuyên môn rõ rệt.');
      }
    }

    // Truy xuất đúng các sao thực có trên bản cung / TPTC / Nhị hợp cho Phản Vi Kỳ Cách (Zero-Hallucination)
    const collectPhanViKyStars = (cellObj) => {
      const cIdx = mod12(cellObj.idx);
      const tptcPlusNh = new Set();
      [cIdx, mod12(cIdx + 4), mod12(cIdx + 8), mod12(cIdx + 6), KTLS_NHI_HOP_IDX[cIdx]].forEach(pi => {
        const cl = R.cells[pi];
        if (!cl) return;
        getCellStarSet(cl).forEach(st => tptcPlusNh.add(st));
        if (cl.tuan) tptcPlusNh.add('Tuần');
        if (cl.triet) tptcPlusNh.add('Triệt');
      });
      const out = [];
      (Array.isArray(cellObj.chinh) ? cellObj.chinh : []).forEach(st => {
        if (st && out.indexOf(st) < 0) out.push(st);
      });
      ['Hóa Khoa', 'Lộc Tồn', 'Hóa Lộc', 'Triệt', 'Tuần', 'Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'].forEach(st => {
        if (tptcPlusNh.has(st) && out.indexOf(st) < 0) out.push(st);
      });
      return out;
    };

    if (dienPVKW.isPhanViKy) {
      const dienWTptc = getTptcStarSet(R, dien.idx);
      const dienWSet = getCellStarSet(dien);
      const hasDienWLiving = Boolean(
        dienWSet.has('Phá Quân') &&
        (dienWTptc.has('Địa Không') || dienWTptc.has('Địa Kiếp')) &&
        [0, 4, 6, 8].some(off => Boolean(R.cells[mod12(dien.idx + off)] && R.cells[mod12(dien.idx + off)].triet)) &&
        ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => dienWTptc.has(s))
      );
      addGood('Trụ cột (Rất mạnh)', 10, 'Phản Vi Kỳ Cách tại Điền Trạch (Tam Không + Song Lộc + Hóa Khoa)',
        'Điền Trạch (' + dien.chi + ')', collectPhanViKyStars(dien),
        'Tam Không đắc Song Lộc' + (dienSongLocInfoW.mode === 'nhi_hop' ? ' (Minh Lộc Ám Lộc qua Nhị hợp ' + dienSongLocInfoW.nhCung + ')' : '') +
        ' kèm Hóa Khoa chế sát: lập nghiệp từ tay trắng, bước đầu vất vả vay ngân hàng và chịu áp lực trả nợ' +
        (dien.triet ? '; Triệt làm "van giảm nhiệt" kìm hung sát nhưng dễ chuyển trọ/đổi nhà nhiều lần mới yên' : '') +
        (hasDienWLiving ? '; ở nhà khang trang vẫn dễ vướng chút bất tiện hàng xóm ồn ào hoặc nhà hay bừa bộn dù siêng dọn' : '') +
        ', nhờ Hóa Khoa tiết chế nên kết quả có lợi' +
        (dienPhiW.isMultiHopNgaFlow ? '; Tự Hóa Lộc chuyển Kỵ về ' + dienPhiW.ky1Cung + ' rồi hội tiếp về ' + dienPhiW.ky2Cung + ', không Kỵ xung chiếu.' : '.'));
    } else if (dienSongLocInfoW.hasSongLoc && dienSongLocInfoW.mode === 'nhi_hop') {
      addGood('Bổ trợ (Mạnh)', 8, 'Minh Lộc Ám Lộc tại Điền Trạch',
        'Tam hợp Điền + Nhị hợp ' + dienSongLocInfoW.nhCung, ['Lộc Tồn', 'Hóa Lộc'],
        'Lộc Tồn trong Tam hợp Điền kết hợp Hóa Lộc qua Nhị hợp (hoặc ngược lại) hợp thành Song Lộc ngầm trợ lực nhà đất.');
    }
    if (taiPVKW.isPhanViKy) {
      addGood('Trụ cột (Rất mạnh)', 9, 'Phản Vi Kỳ Cách tại Tài Bạch',
        'Tài Bạch (' + tai.chi + ')', collectPhanViKyStars(tai),
        'Tam Không đắc Song Lộc + Hóa Khoa chế sát giúp chuyển áp lực vốn thành đòn bẩy đầu tư có kiểm soát.');
    }

    if ((mSet.has('Tử Vi') && mSet.has('Thiên Phủ')) || (mTptc.has('Tử Vi') && mTptc.has('Thiên Phủ') && mTptc.has('Vũ Khúc'))) {
      const hit = pickPresentStars(mTptc, ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'], 3);
      addGood('Trụ cột (Rất mạnh)', 9, 'Cục diện Tử Phủ Vũ Tướng', 'Trục Mệnh–Quan–Tài', hit,
        'Bản lĩnh quản trị, tư duy tài chính thực tế và sức bền tích sản cao; hợp giữ vị trí điều hành hoặc xây cơ nghiệp lâu dài.');
    }

    if (mTptc.has('Thiên Cơ') && mTptc.has('Thiên Lương') && mTptc.has('Thiên Đồng') && mTptc.has('Thái Âm')) {
      addGood('Trụ cột (Mạnh)', 8, 'Cơ Nguyệt Đồng Lương hội tụ', 'Tam phương Mệnh–Quan–Tài', ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'],
        'Tư duy mưu lược, khéo xử lý chuyên môn, phù hợp công việc ổn định, giáo dục, kỹ thuật, y tế hoặc quản lý hệ thống.');
    }

    if ((mSet.has('Thái Dương') && BRIGHT['Thái Dương'][menh.idx] >= 3) || (mSet.has('Thái Âm') && BRIGHT['Thái Âm'][menh.idx] >= 3)) {
      const sunMoon = mSet.has('Thái Dương') ? 'Thái Dương' : 'Thái Âm';
      addGood('Bổ trợ (Mạnh)', 8, sunMoon + ' Miếu/Vượng Thủ Mệnh', 'Mệnh (' + menh.chi + ')', [sunMoon],
        'Khí chất sáng rõ, thông minh, đầu óc minh mẫn và có phúc khí tự nhiên giúp giảm nhẹ trở ngại đầu đời.');
    }

    const menhLucCat = pickPresentStars(mTptc, LUC_CAT_LIST, 6);
    if (menhLucCat.length >= 3) {
      addGood('Trụ cột (Mạnh)', 8, 'Lục Cát Tinh Hội Tụ (' + menhLucCat.length + ' sao)', 'Tam phương Mệnh', menhLucCat.slice(0, 4),
        'Hội nhiều sao quý nhân, văn chương và trợ lực nên khi làm việc lớn thường có cộng sự, thầy giỏi hoặc người nâng đỡ đúng lúc.');
    } else if (menhLucCat.length >= 2) {
      addGood('Bổ trợ (Khá)', 6, 'Cặp Sao Trợ Lực (' + menhLucCat.join(' – ') + ')', 'Tam phương Mệnh', menhLucCat,
        'Tăng năng lực học hỏi, giao tiếp và khả năng gặp quý nhân hỗ trợ trong công việc.');
    }

    if ((mTptc.has('Lộc Tồn') || mTptc.has('Hóa Lộc')) && mTptc.has('Thiên Mã')) {
      const lmStars = [mTptc.has('Hóa Lộc') ? 'Hóa Lộc' : 'Lộc Tồn', 'Thiên Mã'];
      addGood('Bổ trợ (Mạnh)', 8, 'Lộc Mã Giao Trì', 'Trục Mệnh–Tài–Quan', lmStars,
        'Càng năng động di chuyển, mở rộng giao thương hoặc làm việc liên vùng thì tiền bạc càng lưu thông sinh sôi.');
    }

    if (mTptc.has('Long Trì') && mTptc.has('Phượng Các') && mTptc.has('Hoa Cái')) {
      addGood('Bổ trợ (Khá)', 6, 'Long – Phượng – Cái (Tứ Linh)', 'Tam phương Mệnh', ['Long Trì', 'Phượng Các', 'Hoa Cái'],
        'Tăng phong thái trang nhã, uy tín danh dự và khả năng gặp may mắn thanh cao trong các dịp trọng đại.');
    }

    const rescueAll = pickPresentStars(new Set([...getCellStarArray(menh), ...getCellStarArray(phuc), ...getCellStarArray(tat)]), ['Ân Quang', 'Thiên Quý', 'Thiên Quan', 'Thiên Phúc', 'Thiên Giải', 'Địa Giải', 'Hóa Khoa'], 4);
    if (rescueAll.length >= 2) {
      addGood('Bổ trợ (Khá)', 6, 'Hệ Thống Cứu Giải & Phúc Đức', 'Mệnh–Phúc–Tật', rescueAll,
        'Có sao phúc thiện và giải ách che chở: khi gặp tai nạn, bệnh tật hoặc bế tắc dễ gặp người giúp thoát hiểm nhẹ nhàng.');
    }

    // --- TẦNG HUNG / SÁT CÁCH NẶNG (PHÂN TẦNG 3 CẤP KHÔNG KIẾP) ---
    const getComboKKTier = (cell) => {
      const ownS = getCellStarSet(cell);
      const tptcS = getTptcStarSet(R, cell.idx);
      if (!tptcS.has('Địa Không') && !tptcS.has('Địa Kiếp')) return 0;
      const otherSats = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
      const otherCnt = otherSats.filter(s => tptcS.has(s)).length;
      const ownOther = otherSats.some(s => ownS.has(s));
      const hasSongHao = tptcS.has('Đại Hao') || tptcS.has('Tiểu Hao');
      const haoBaiCnt = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'].filter(s => tptcS.has(s)).length;
      const ky = tptcS.has('Hóa Kỵ'), hinh = tptcS.has('Thiên Hình');
      const satHao = (otherCnt > 0 && hasSongHao) || (otherCnt >= 2 && haoBaiCnt >= 2) || (ownOther && haoBaiCnt > 0);
      if ((satHao && (ky || hinh)) || (otherCnt > 0 && ky && hinh)) return 3;
      if (satHao || (ky && hinh)) return 2;
      return 1;
    };

    keyPalaces.forEach(p => {
      const pSet = getCellStarSet(p.cell);
      const pTptc = getTptcStarSet(R, p.cell.idx);
      const isCore = (p.label === 'Mệnh' || p.label === 'Tài Bạch' || p.label === 'Quan Lộc');
      const isTatLabel = (p.label === 'Tật Ách');
      const pPVK = isTatLabel ? { isPhanViKy: false } : detectKtlsPhanViKy(R, p.cell);
      const pRawKKTier = getComboKKTier(p.cell);
      const pKKTier = pPVK.isPhanViKy ? 1 : pRawKKTier;

      if (pSet.has('Địa Không') && pSet.has('Địa Kiếp')) {
        const kkDesc = pPVK.isPhanViKy
          ? 'Đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): đòn bẩy vốn vay được Hóa Khoa kiểm soát chặt, kết quả có lợi.'
          : (pKKTier === 3
            ? 'Tầng 3 (+ Lục sát + Hao Bại + Kỵ/Hình): xấu nhất — dễ vi phạm pháp luật, bất chấp làm liều, tranh chấp nặng.'
            : (pKKTier === 2
              ? 'Tầng 2 (+ Lục sát + Hao Bại): mới xấu — gây biến động mạnh và hao tán nếu thiếu quản trị vốn.'
              : 'Tầng 1 (đơn thuần — chưa hẳn xấu): thuở ban đầu vất vả, đổ mồ hôi mới bền; biết "Dụng" thì Tài dễ vay đầu tư, Điền dễ vay mua nhà đất.'));
        addBad(pKKTier >= 2 ? (isCore ? 'Hung cách Nặng' : 'Sát cách Đáng lưu ý') : 'Lưu ý', pKKTier === 3 ? 10 : (pKKTier === 2 ? 8 : 4),
          'Không – Kiếp Đồng Cung tại ' + p.label + (pPVK.isPhanViKy ? ' (Phản Vi Kỳ)' : (pKKTier === 1 ? ' (Tầng 1)' : '')), p.label + ' (' + p.cell.chi + ')', ['Địa Không', 'Địa Kiếp'], kkDesc);
      } else if (isCore && (pSet.has('Địa Không') || pSet.has('Địa Kiếp'))) {
        const kk1 = pSet.has('Địa Không') ? 'Địa Không' : 'Địa Kiếp';
        const kk1Desc = pPVK.isPhanViKy
          ? 'Đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): khởi đầu vất vả nhưng biết tiết chế đòn bẩy vốn vay nên tụ tài bền.'
          : (pKKTier === 3
            ? 'Tầng 3 (+ Lục sát + Hao Bại + Kỵ/Hình): xấu nhất — dễ vi phạm pháp luật, bất chấp làm liều.'
            : (pKKTier === 2
              ? 'Tầng 2 (+ Lục sát + Hao Bại): mới xấu — hao hụt bất ngờ, kỵ đầu tư liều.'
              : (p.label === 'Tài Bạch'
                ? 'Tầng 1 (chưa hẳn xấu): ban đầu vất vả, tiền kiếm ra đổ mồ hôi mới bền; biết "Dụng" dễ vay ngân hàng / vay đầu tư.'
                : 'Tầng 1 (chưa hẳn xấu): thuở ban đầu tự lập vất vả, đổ mồ hôi mới bền; biết quản lý vốn sẽ vững.')));
        addBad(pKKTier >= 2 ? 'Sát cách Nặng' : 'Lưu ý', pKKTier === 3 ? 9 : (pKKTier === 2 ? 7 : 3),
          kk1 + ' Thủ Cung ' + p.label + (pPVK.isPhanViKy ? ' (Phản Vi Kỳ)' : (pKKTier === 1 ? ' (Tầng 1)' : '')), p.label + ' (' + p.cell.chi + ')', [kk1], kk1Desc);
      }

      const localSats = pickPresentStars(pSet, LUC_SAT_LIST, 4);
      const localOtherSats = localSats.filter(s => s !== 'Địa Không' && s !== 'Địa Kiếp');
      if (!pPVK.isPhanViKy && localSats.length >= 2 && !(pSet.has('Địa Không') && pSet.has('Địa Kiếp')) && (localOtherSats.length >= 2 || pKKTier >= 2)) {
        addBad(isCore ? 'Hung cách Nặng' : 'Sát cách Đáng lưu ý', isCore ? 9 : 7, 'Tụ ' + localSats.length + ' Sát Tinh tại ' + p.label, p.label + ' (' + p.cell.chi + ')', localSats,
          'Áp lực xung khắc dồn trực diện vào ' + p.label + ': làm tăng tính nóng vội, cạnh tranh gay gắt hoặc nguy cơ va chạm.');
      }

      if (pTptc.has('Thiên Hình') && (pSet.has('Hóa Kỵ') || pSet.has('Kình Dương') || pTptc.has('Hóa Kỵ')) && (p.label === 'Mệnh' || p.label === 'Tật Ách' || p.label === 'Quan Lộc' || p.label === 'Phu Thê')) {
        const hkStars = pickPresentStars(pTptc, ['Thiên Hình', 'Hóa Kỵ', 'Kình Dương'], 3);
        if (hkStars.length >= 2) {
          addBad(p.label === 'Tật Ách' || p.label === 'Mệnh' ? 'Hung cách Nặng' : 'Sát cách Đáng lưu ý', 8, 'Tổ hợp Hình – Kỵ/Kình tại ' + p.label, p.label + ' (' + p.cell.chi + ')', hkStars,
            p.label === 'Tật Ách'
              ? 'Báo hiệu nguy cơ chấn thương, sẹo mổ hoặc can thiệp dao kéo y khoa trong đời.'
              : 'Dễ vướng tranh chấp giấy tờ, thị phi lời nói, kiện tụng hoặc rạn nứt quan hệ nếu nóng nảy.');
        }
      }

      if (pSet.has('Hóa Kỵ')) {
        const hasSelfKy = (p.cell.tuHoa || []).some(t => t.type === 'Kỵ');
        addBad(isCore || p.label === 'Phu Thê' ? 'Sát cách Đáng lưu ý' : 'Lưu ý', (isCore || hasSelfKy) ? 8 : 6,
          (hasSelfKy ? 'Niên Hóa Kỵ + Tự Hóa Kỵ tại ' : 'Sinh Niên Hóa Kỵ Tọa ') + p.label,
          p.label + ' (' + p.cell.chi + ')', ['Hóa Kỵ'],
          'Tạo điểm nghẽn bận tâm, dễ hiểu lầm, mất mát hoặc trắc trở lặp lại ở mảng ' + p.label + (hasSelfKy ? ' (cộng hưởng Tự Kỵ làm dễ buông hoặc hao tán nhanh).' : '.'));
      }

      if (p.cell.triet && !pPVK.isPhanViKy && (pSet.has('Tử Vi') || pSet.has('Thiên Phủ') || pSet.has('Thiên Tướng') || pSet.has('Lộc Tồn'))) {
        const hitTriet = pickPresentStars(pSet, ['Tử Vi', 'Thiên Phủ', 'Thiên Tướng', 'Lộc Tồn'], 2);
        addBad('Sát cách Đáng lưu ý', 7, 'Triệt Án Ngữ ' + hitTriet.join('–') + ' tại ' + p.label, p.label + ' (' + p.cell.chi + ')', hitTriet.concat(['Triệt']),
          'Triệt cắt giảm bớt lực tụ tài/quyền lực hoặc gây đứt gánh, đổi hướng bất ngờ ở tiền vận tại cung ' + p.label + '.');
      }
    });

    if (dienPVKW.isPhanViKy) {
      const dienWTptc2 = getTptcStarSet(R, dien.idx);
      const dienWSet2 = getCellStarSet(dien);
      const hasDienWLiving2 = Boolean(
        dienWSet2.has('Phá Quân') &&
        (dienWTptc2.has('Địa Không') || dienWTptc2.has('Địa Kiếp')) &&
        [0, 4, 6, 8].some(off => Boolean(R.cells[mod12(dien.idx + off)] && R.cells[mod12(dien.idx + off)].triet)) &&
        ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => dienWTptc2.has(s))
      );
      transformNotes.push('Điền Trạch đạt Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa chế sát): hóa giải thế sát/Triệt, dùng đòn bẩy vay ngân hàng hiệu quả dù bước đầu chịu áp lực nợ' +
        (dien.triet ? '; Triệt làm "van giảm nhiệt" giảm sát nhưng khiến giai đoạn đầu chuyển trọ, đổi chỗ ở nhiều lần mới an cư' : '') +
        (hasDienWLiving2 ? '; lưu ý dễ có điểm bất như ý nhỏ trong sinh hoạt (hàng xóm ồn ào hoặc nhà cửa dễ bừa bộn dù chăm dọn).' : '.'));
    }

    const taiComboTier = taiPVKW.isPhanViKy ? 1 : getComboKKTier(tai);
    if ((taiTptc.has('Đại Hao') || taiTptc.has('Tiểu Hao')) && (taiTptc.has('Phá Quân') || (taiComboTier >= 2 && (taiTptc.has('Địa Không') || taiTptc.has('Địa Kiếp'))))) {
      const haoList = pickPresentStars(taiTptc, ['Đại Hao', 'Tiểu Hao', 'Địa Không', 'Địa Kiếp', 'Phá Quân'], 3);
      addBad('Hung cách Nặng', 8, 'Song Hao Hội Không Kiếp/Phá tại Tài', 'Tam phương Tài Bạch', haoList,
        'Tiền vào nhanh nhưng cũng dễ thoát ra những khoản chi lớn bất ngờ; tránh vay nợ đầu tư theo cảm hứng vượt dòng tiền.');
    }

    if (mTptc.has('Linh Tinh') && mTptc.has('Văn Xương') && mTptc.has('Đà La') && mTptc.has('Vũ Khúc')) {
      addBad('Hung cách Nặng', 9, 'Cách Cục Linh – Xương – Đà – Vũ', 'Tam phương Mệnh', ['Linh Tinh', 'Văn Xương', 'Đà La', 'Vũ Khúc'],
        'Cảnh báo nặng về áp lực tinh thần, rủi ro sức khỏe hoặc biến cố tài chính bất ngờ khi nhập hạn xấu.');
    }

    // Kiểm tra Chuyển hóa (Tuần/Triệt chế sát, Phản cách Tham Hỏa/Linh, Không+Sát+Cát)
    if ((menh.tuan || menh.triet) && pickPresentStars(mSet, LUC_SAT_LIST, 2).length >= 1) {
      transformNotes.push((menh.tuan ? 'Tuần' : 'Triệt') + ' thủ Mệnh giúp kìm bớt hung tính của sát tinh tại chỗ.');
    }
    if (mSet.has('Tham Lang') && (mTptc.has('Hỏa Tinh') || mTptc.has('Linh Tinh'))) {
      transformNotes.push('Cách Tham Hỏa/Linh tương phùng: nếu không gặp Tuần/Triệt/Không Kiếp phá có thể bứt phá tài lộc đột biến.');
    }
    if (rescueAll.length >= 2 && badCombos.length >= 1) {
      transformNotes.push('Có ' + rescueAll.slice(0, 3).join(', ') + ' giúp giảm nhẹ mức độ rủi ro khi hung tinh phát tác.');
    }

    goodCombos.sort((a, b) => b.weight - a.weight);
    badCombos.sort((a, b) => b.weight - a.weight);

    const topGood = goodCombos.slice(0, 4);
    const topBad = badCombos.slice(0, 4);
    const goodScore = topGood.reduce((acc, x) => acc + x.weight, 0);
    const badScore = topBad.reduce((acc, x) => acc + x.weight, 0);
    const diff = goodScore - badScore;
    const balanceTag = diff >= 6
      ? 'Cát cách chiếm ưu thế rõ'
      : (diff <= -6 ? 'Hung sát dồn nặng, cần chế hóa' : 'Cát – Hung đan xen song hành');

    return {
      goodCombos: topGood,
      badCombos: topBad,
      transformNotes: transformNotes.map(sanitizeKtlsProse),
      goodScore,
      badScore,
      balanceTag
    };
  }

  // 8. Chuỗi Đại Hạn 10 Năm & Các Năm Lưu Niên / Tiểu Hạn Nhạy Cảm Nhất
  function buildDeepTimeline(R, diag) {
    const birthLunarY = (R && R.lunar && R.lunar.y) ? R.lunar.y : 1990;
    const curYear = (R && R.nx) ? R.nx : 2026;
    const curAge = (R && typeof R.tuoi === 'number') ? R.tuoi : (curYear - birthLunarY + 1);
    const nam = (R && R.opts && R.opts.gender === 0) ? 0 : 1;
    const yz = mod12(birthLunarY - 4);
    const startTH = [10, 7, 4, 1][yz % 4];
    const TB = (R && R.opts && R.opts.bang === 'luong') ? TUHOA_LUONG : TUHOA_PHO;
    const menhCell = getCellByKey(R, 'Mệnh');
    const quanCell = getCellByKey(R, 'Quan Lộc');
    const taiCell = getCellByKey(R, 'Tài Bạch');
    const ptCell = getCellByKey(R, 'Phu Thê');
    const dienCell = getCellByKey(R, 'Điền Trạch');

    // 8a. Quét 12 Đại Hạn -> chọn các Đại Hạn trưởng thành từ ~12t đến ~75t
    const sortedCells = (R.cells || []).slice().sort((a, b) => a.aStart - b.aStart);
    const daiVans = [];
    for (let i = 0; i < sortedCells.length; i++) {
      const c = sortedCells[i];
      const aEnd = c.aStart + 9;
      if (aEnd < 12 || c.aStart > 75) continue;
      const yStart = birthLunarY + c.aStart - 1;
      const yEnd = birthLunarY + aEnd - 1;
      const status = c.isDH || (curAge >= c.aStart && curAge <= aEnd)
        ? 'Đang đi'
        : (curAge > aEnd ? 'Đã qua' : 'Sắp tới');

      const scTptc = getTptcStarSet(R, c.idx);
      const scSelf = getCellStarSet(c);
      const dvPhi = getPhiTargetMap(c, R);
      const cats = pickPresentStars(scTptc, ['Hóa Lộc', 'Lộc Tồn', 'Hóa Quyền', 'Hóa Khoa', 'Tả Phụ', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Đào Hoa', 'Hồng Loan'], 4);
      const sats = pickPresentStars(scSelf, ['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Hóa Kỵ', 'Thiên Hình', 'Đại Hao'], 4);

      let goodPts = cats.length * 2 + (c.tuan && sats.length ? 1 : 0);
      let badPts = sats.length * 2 + (c.triet ? 1.5 : 0);
      if (dvPhi['Lộc'] && (dvPhi['Lộc'].toKey === 'Mệnh' || dvPhi['Lộc'].toKey === 'Tài Bạch' || dvPhi['Lộc'].toKey === 'Quan Lộc' || dvPhi['Lộc'].toKey === 'Điền Trạch')) goodPts += 2;
      if (dvPhi['Kỵ'] && (dvPhi['Kỵ'].toKey === 'Mệnh' || dvPhi['Kỵ'].toKey === 'Tật Ách' || dvPhi['Kỵ'].toKey === 'Tài Bạch')) badPts += 2;

      const tone = goodPts >= badPts + 2 ? 'good' : (badPts >= goodPts + 2 ? 'warn' : 'mixed');
      const themes = [];
      if (c.cungKey === 'Phu Thê' || scSelf.has('Hồng Loan') || scSelf.has('Đào Hoa')) themes.push('nhân duyên/hỉ sự');
      if (c.cungKey === 'Quan Lộc' || scSelf.has('Thiên Mã') || c.triet || scSelf.has('Phá Quân')) themes.push('đổi việc/bước ngoặt nghề');
      if (c.cungKey === 'Tài Bạch' || c.cungKey === 'Điền Trạch' || scTptc.has('Hóa Lộc') || scTptc.has('Lộc Tồn')) themes.push('tài chính/nhà đất');
      if (c.cungKey === 'Tật Ách' || sats.length >= 2) themes.push('áp lực sức khỏe/an toàn');
      if (!themes.length) themes.push('tích lũy nội lực');

      const headline = tone === 'good'
        ? ('Đại hạn hanh thông (' + themes.slice(0, 2).join(', ') + ')')
        : (tone === 'warn'
          ? ('Đại hạn thử thách mạnh (' + themes.slice(0, 2).join(', ') + ')')
          : ('Đại hạn chuyển biến đan xen (' + themes.slice(0, 2).join(', ') + ')'));

      const dvPhiParts = [];
      if (dvPhi['Lộc']) dvPhiParts.push('Đại vận phi Lộc về ' + dvPhi['Lộc'].toKey);
      if (dvPhi['Kỵ']) dvPhiParts.push('phi Kỵ về ' + dvPhi['Kỵ'].toKey);
      const dvMainStr = formatMainStarsWithBright(R, c);
      const detail = sanitizeKtlsProse(
        'Qua ' + c.cungKey + ' (' + c.chi + ' — ' + dvMainStr + '). ' +
        (cats.length ? ('Cát tinh trợ: ' + cats.slice(0, 3).join(', ') + '. ') : '') +
        (sats.length ? ('Sát/kỵ tinh tại chỗ: ' + sats.slice(0, 3).join(', ') + '. ') : '') +
        (c.tuan || c.triet ? ((c.tuan ? 'Tuần' : 'Triệt') + ' làm 5 năm đầu chậm nhịp, nửa sau rõ nét hơn. ') : '') +
        (dvPhiParts.length ? (dvPhiParts.join(', ') + '.') : '')
      );

      daiVans.push({
        order: i + 1,
        hang: c.hang + 't',
        years: yStart + '–' + yEnd,
        cungKey: c.cungKey,
        chi: c.chi,
        status,
        tone,
        headline,
        detail
      });
    }

    // 8b. Quét thêm năm Đổi nghề / Thăng tiến (18..65t ÂL) kết hợp với milestones từ diag
    const starCellMap = {};
    (R.cells || []).forEach(c => {
      (c.chinh || []).forEach(st => { starCellMap[st] = c.idx; });
      (c.phu || []).forEach(st => {
        if (['Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Hữu Bật'].includes(st)) starCellMap[st] = c.idx;
      });
    });

    const careerPeaks = [];
    for (let yr = birthLunarY + 19; yr <= birthLunarY + 62; yr++) {
      const ageAl = yr - birthLunarY + 1;
      const lyc = mod10(yr - 4);
      const lyz = mod12(yr - 4);
      const delta = mod12(lyz - yz);
      const thIdx = (nam === 1) ? mod12(startTH + delta) : mod12(startTH - delta);
      const thCell = R.cells[thIdx];
      const lttCell = R.cells[lyz];
      const thSet = getCellStarSet(thCell);
      const luuTH = TB[lyc];

      let cScore = 0;
      let cType = 'shift';
      const cReasons = [];
      const hitCareerAxis = thIdx === quanCell.idx || thIdx === mod12(quanCell.idx + 6) || thIdx === menhCell.idx || lyz === quanCell.idx;
      if (hitCareerAxis) cScore += 12;
      if (thSet.has('Thiên Mã') || thSet.has('Phá Quân') || thCell.triet) {
        cScore += 10;
        cType = 'change';
        if (thSet.has('Thiên Mã')) cReasons.push('Thiên Mã');
        if (thSet.has('Phá Quân')) cReasons.push('Phá Quân');
        if (thCell.triet) cReasons.push('Triệt');
      }
      if (thSet.has('Hóa Lộc') || thSet.has('Hóa Quyền') || thSet.has('Hóa Khoa') || thSet.has('Quốc Ấn')) {
        cScore += 10;
        if (cType !== 'change') cType = 'promote';
        cReasons.push(pickPresentStars(thSet, ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Quốc Ấn'], 2).join(', '));
      }
      if (starCellMap[luuTH[0]] === thIdx || starCellMap[luuTH[1]] === thIdx || starCellMap[luuTH[0]] === quanCell.idx) {
        cScore += 10;
        if (cType !== 'change') cType = 'promote';
        cReasons.push('Lưu Lộc/Quyền');
      }
      if (starCellMap[luuTH[3]] === thIdx || starCellMap[luuTH[3]] === quanCell.idx) {
        cScore += 9;
        cType = 'change';
        cReasons.push('Lưu Hóa Kỵ');
      }

      if (cScore >= 29) {
        const tense = yr < curYear ? 'past' : (yr === curYear ? 'current' : 'future');
        const msg = cType === 'promote'
          ? 'Bước tiến công danh, tăng vị thế hoặc mở hướng việc thuận lợi'
          : 'Bước ngoặt đổi việc, chuyển hướng hoặc biến động môi trường làm việc';
        careerPeaks.push({
          category: 'Sự nghiệp',
          year: yr,
          ageAl,
          canChi: CAN[lyc] + ' ' + CHI[lyz],
          tense,
          score: cScore,
          text: (tense === 'future' ? 'Dự kiến ' : (tense === 'current' ? 'Năm nay ' : 'Năm ')) + yr + ' (' + ageAl + 't ÂL — Tiểu Hạn ' + thCell.cungKey + '): ' + msg + (cReasons.length ? ' [' + cReasons.filter(Boolean).slice(0, 3).join(', ') + '].' : '.')
        });
      }
    }
    careerPeaks.sort((a, b) => b.score - a.score);
    const pickedCareer = [];
    for (let i = 0; i < careerPeaks.length && pickedCareer.length < 2; i++) {
      if (!pickedCareer.some(p => Math.abs(p.year - careerPeaks[i].year) <= 2)) pickedCareer.push(careerPeaks[i]);
    }

    const ms = diag && diag.milestones ? diag.milestones : null;
    const events = [];
    if (ms) {
      if (ms.studyAndExam.examPeak18_19) {
        const e = ms.studyAndExam.examPeak18_19;
        events.push({ category: 'Học tập / Thi cử', year: e.year, ageAl: e.ageAl, tense: e.tense, text: e.verdict });
      }
      pickedCareer.forEach(c => events.push(c));
      if (ms.wealthAndMarriage.marriageYears[0]) {
        const m = ms.wealthAndMarriage.marriageYears[0];
        events.push({ category: 'Tình cảm / Hôn nhân', year: m.year, ageAl: m.ageAl, tense: m.tense, text: m.verdict + ' (' + m.daiVanText + ').' });
      }
      if (ms.wealthAndMarriage.wealthYears[0]) {
        const w = ms.wealthAndMarriage.wealthYears[0];
        events.push({ category: 'Tài chính / Nhà đất', year: w.year, ageAl: w.ageAl, tense: w.tense, text: w.verdict + ' (' + w.daiVanText + ').' });
      }
      if (ms.trafficAccident.topYears[0]) {
        const t = ms.trafficAccident.topYears[0];
        events.push({ category: 'Giao thông / Va chạm', year: t.year, ageAl: t.ageAl, tense: t.tense, text: t.year + ' (' + t.ageAl + 't ÂL): ' + t.verdict });
      }
      if (ms.surgeryMedical.topYears[0]) {
        const s = ms.surgeryMedical.topYears[0];
        events.push({ category: 'Sức khỏe / Phẫu thuật', year: s.year, ageAl: s.ageAl, tense: s.tense, text: s.year + ' (' + s.ageAl + 't ÂL): ' + s.verdict });
      }
    }
    events.sort((a, b) => a.year - b.year);

    return {
      daiVans: daiVans.slice(0, 6),
      sensitiveYears: events.map(ev => Object.assign({}, ev, { text: sanitizeKtlsProse(ev.text) }))
    };
  }

  function buildDeepProfileForChart(item, diag) {
    const R = item.R;
    return {
      slotKey: item.slotKey,
      slotLabel: item.slotLabel,
      appearance: buildDeepAppearance(R, diag),
      character: buildDeepCharacter(R, diag),
      study: buildDeepStudy(R, diag),
      health: buildDeepHealth(R, diag),
      careerFinance: buildDeepCareerFinance(R, diag),
      relationships: buildDeepRelationships(R, diag),
      starWeights: buildStarWeights(R),
      timeline: buildDeepTimeline(R, diag)
    };
  }

  // Tóm tắt điểm đối lập gay gắt nhất giữa các lá số để người dùng chốt giờ ngay
  function buildCrossDiffHighlights(items, deepProfiles) {
    if (!items || items.length < 2 || !deepProfiles || deepProfiles.length < 2) return [];
    const sigs = items.map(it => it.R.menhChi + '|' + it.R.gioChi + '|' + (it.R.opts ? it.R.opts.gender : 1) + '|' + it.lunar.y + '|' + it.lunar.m + '|' + it.lunar.d);
    if (new Set(sigs).size === 1) {
      return [{
        title: 'Trùng khớp hoàn toàn',
        text: 'Các lá số đang chọn có ngày giờ sinh và giới tính giống nhau; hãy thay đổi giờ sinh để xem sự phân tách rõ nét giữa các giờ.'
      }];
    }

    const slotShort = it => it.slotKey === 'prev' ? 'Giờ Trước' : (it.slotKey === 'curr' ? 'Hiện Tại' : (it.slotKey === 'next' ? 'Giờ Sau' : it.slotLabel));
    const cues = [];

    cues.push({
      title: 'Khác biệt Hình dáng & Sẹo',
      text: items.map((it, idx) => slotShort(it) + ': ' + deepProfiles[idx].appearance.headline).join(' | ') + '.'
    });
    cues.push({
      title: 'Khác biệt Tính cách & Học hành',
      text: items.map((it, idx) => slotShort(it) + ': ' + deepProfiles[idx].character.headline + '; ' + deepProfiles[idx].study.headline).join(' | ') + '.'
    });
    cues.push({
      title: 'Khác biệt Gia đạo & Quan hệ',
      text: items.map((it, idx) => slotShort(it) + ': ' + deepProfiles[idx].relationships.headline).join(' | ') + '.'
    });
    cues.push({
      title: 'Cán cân Bộ Sao Tốt / Xấu',
      text: items.map((it, idx) => {
        const sw = deepProfiles[idx].starWeights;
        const topG = sw.goodCombos[0] ? sw.goodCombos[0].name : 'nền ổn định';
        const topB = sw.badCombos[0] ? sw.badCombos[0].name : 'ít sát nặng';
        return slotShort(it) + ' (' + sw.balanceTag + '): Tốt nổi bật [' + topG + '] vs Xấu nặng [' + topB + ']';
      }).join(' | ') + '.'
    });
    cues.push({
      title: 'Đối chiếu Mốc Hạn Lớn',
      text: items.map((it, idx) => {
        const tl = deepProfiles[idx].timeline;
        const curDv = tl.daiVans.find(d => d.status === 'Đang đi') || tl.daiVans[0];
        const firstEv = tl.sensitiveYears[0];
        return slotShort(it) + ': ' + (curDv ? ('ĐH ' + curDv.hang + ' (' + curDv.cungKey + ' — ' + curDv.headline + ')') : '') + (firstEv ? ('; mốc ' + firstEv.year + ' (' + firstEv.category + ')') : '');
      }).join(' | ') + '.'
    });

    return cues.map(c => ({ title: c.title, text: sanitizeKtlsProse(c.text) }));
  }

  // Xây dựng các gạch đầu dòng đầy đủ cho 5 nhóm (đồng bộ cho cả plainText & fallback render)
  function buildGroupBulletsForChart(item, diag, deepProfile, groupKey) {
    if (!deepProfile) return [];
    if (groupKey === 'hinh-dang') {
      return [
        'Vóc dáng & Ngũ hành: ' + deepProfile.appearance.bodyBuild,
        'Diện mạo, Ánh mắt & Thần thái: ' + deepProfile.appearance.faceAndAura,
        'Dấu vết / Sẹo đặc trưng: ' + deepProfile.appearance.scarsDetail
      ];
    }
    if (groupKey === 'tinh-cach') {
      return [
        'Nội tâm & Biểu hiện thực tế: ' + deepProfile.character.innerVsOuter,
        'Phản ứng áp lực & Thói quen sống: ' + deepProfile.character.pressureReaction + ' ' + deepProfile.character.lifestyleDetail,
        'Góc nhìn Nam Phái & Bắc Phái: ' + deepProfile.character.namPhaiSummary + ' ' + deepProfile.character.bacPhaiSummary,
        'Học hành, Tư duy & Thi cử: ' + deepProfile.study.detail
      ];
    }
    if (groupKey === 'suc-khoe') {
      return [
        'Cơ quan yếu & Tạng phủ (Nam & Bắc Phái): ' + deepProfile.health.weakOrgans,
        'Tai ách đặc trưng & Cứu giải: ' + deepProfile.health.hazardsAndRescue
      ];
    }
    if (groupKey === 'quan-he') {
      return [
        'Công việc & Nghề nghiệp: ' + deepProfile.careerFinance.careerStyle,
        'Tài chính & Tích sản: ' + deepProfile.careerFinance.financeMechanism,
        'Ba Mẹ (Phụ Mẫu): ' + deepProfile.relationships.parents,
        'Anh Em (Huynh Đệ): ' + deepProfile.relationships.siblings,
        'Bạn Bè & Đồng Nghiệp (Nô Bộc): ' + deepProfile.relationships.friends,
        'Hôn Nhân & Bạn Đời (Phu Thê): ' + deepProfile.relationships.marriage
      ];
    }
    // Group 5: Van han, Dai han & Moc thoi gian nhay cam
    const bullets = [];
    deepProfile.timeline.daiVans.forEach(dv => {
      bullets.push('Đại hạn ' + dv.hang + ' (' + dv.years + ', ' + dv.status + '): ' + dv.headline + ' — ' + dv.detail);
    });
    deepProfile.timeline.sensitiveYears.forEach(ev => {
      bullets.push('[' + ev.category + '] ' + ev.text);
    });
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
    });

    const deepProfiles = items.map((it, idx) => buildDeepProfileForChart(it, diags[idx]));

    const validDiags = diags.filter(Boolean);
    const contrastMatrix = (diagEngine && validDiags.length)
      ? diagEngine.buildSharpContrastMatrix(validDiags)
      : { rows: [], diffCount: 0, totalCount: 0 };

    const milestoneComparison = (diagEngine && validDiags.length)
      ? diagEngine.compareLifeMilestones(validDiags)
      : { charts: [], tracks: [] };

    const shortLabelFor = it => {
      if (it.slotKey === 'prev') return 'Trước (' + it.R.gioChi + ')';
      if (it.slotKey === 'curr') return 'Hiện tại (' + it.R.gioChi + ')';
      if (it.slotKey === 'next') return 'Sau (' + it.R.gioChi + ')';
      return it.slotLabel + ' (' + it.R.gioChi + ')';
    };

    // 1. Khối tóm tắt phân biệt nhanh (sắc nét qua 6 mũi nhọn đối chứng)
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
            contrastMatrix.rows.filter(r => r.hasClearDiff).slice(0, 4).map(r => r.label).join(', ') + ').')
          : 'Cấu trúc chính tinh tương đồng.'
      }
    ].concat(buildCrossDiffHighlights(items, deepProfiles));

    const shiftNotes = items.filter(it => it.dateShiftNote).map(it => shortLabelFor(it) + ': ' + it.dateShiftNote);
    if (shiftNotes.length) {
      quickCues.push({
        title: 'Mốc qua 00:00 / 23:00',
        text: shiftNotes.join('; ') + '.'
      });
    }

    // 2. Năm nhóm mục đối chiếu chuyên sâu (giữ đúng 5 groups & từ khóa chuẩn E2E)
    const groups = [
      {
        id: 'hinh-dang',
        num: '1',
        title: 'Hình dáng, Diện mạo, Thần thái & Dấu vết (Sẹo)',
        subtitle: 'Đối chiếu chiều cao – khung xương – ngũ hành, nét mặt – ánh mắt và vị trí sẹo Mệnh – Phụ Mẫu – Tật Ách',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], deepProfiles[idx], 'hinh-dang'))
      },
      {
        id: 'tinh-cach',
        num: '2',
        title: 'Tính cách Nội tâm – Biểu hiện, Học hành – Thi cử & Thói quen sống',
        subtitle: 'So Mệnh (cốt lõi) với Thiên Di (bề ngoài), Phúc Đức, Thân (hậu vận), Nam Phái & Bắc Phái, tư duy – bằng cấp',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], deepProfiles[idx], 'tinh-cach'))
      },
      {
        id: 'suc-khoe',
        num: '3',
        title: 'Bệnh tật, Cơ quan yếu & Tai ách đặc trưng',
        subtitle: 'Khoanh vùng tạng phủ yếu (Nam Phái & Khâm Thiên), Tứ Hóa Kỵ/Ám, hội chứng nặng, lực cứu giải và nguy cơ phẫu thuật',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], deepProfiles[idx], 'suc-khoe'))
      },
      {
        id: 'quan-he',
        num: '4',
        title: 'Công việc – Tài chính & Mối quan hệ Gia đạo (Ba Mẹ, Anh Em, Bạn Bè, Hôn Nhân)',
        subtitle: 'Phân tách sắc nét từng cung Quan – Tài – Điền và 4 cung Lục Thân: Phụ Mẫu, Huynh Đệ, Nô Bộc, Phu Thê',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], deepProfiles[idx], 'quan-he'))
      },
      {
        id: 'van-han',
        num: '5',
        title: 'Vận hạn, Đại Hạn 10 Năm & Năm Nhạy Cảm (Đổi nghề, Kết hôn, Hao tài, Tai nạn)',
        subtitle: 'Quét chuỗi Đại Hạn 10 năm và các năm Lưu Niên / Tiểu Hạn nổi bật để đối chiếu ngay với sự kiện quá khứ',
        cols: items.map((it, idx) => buildGroupBulletsForChart(it, diags[idx], deepProfiles[idx], 'van-han'))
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
    plainLines.push('');
    plainLines.push('PHÂN TẦNG BỘ SAO TỐT & XẤU TRỌNG YẾU:');
    items.forEach((it, idx) => {
      const sw = deepProfiles[idx].starWeights;
      plainLines.push('[' + (shortSlot[it.slotKey] || it.slotLabel) + ' — ' + sw.balanceTag + ']');
      sw.goodCombos.forEach(g => plainLines.push('  + [TỐT - ' + g.tier + '] ' + g.name + ' (' + g.palace + '): ' + g.impact));
      sw.badCombos.forEach(b => plainLines.push('  - [XẤU - ' + b.tier + '] ' + b.name + ' (' + b.palace + '): ' + b.impact));
      if (sw.transformNotes.length) plainLines.push('  * Chuyển hóa: ' + sw.transformNotes.join(' '));
    });

    groups.forEach(g => {
      plainLines.push('');
      plainLines.push(g.num + '. ' + g.title.toUpperCase());
      items.forEach((it, idx) => {
        plainLines.push('[' + (shortSlot[it.slotKey] || it.slotLabel) + ' — ' + it.solarStr + ' (' + it.R.gioChi + ')]');
        g.cols[idx].forEach(b => plainLines.push('  • ' + b));
      });
    });

    const plainText = sanitizeKtlsProse(plainLines.join('\n'));
    const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;

    return {
      bundle: bundle,
      isMode2: isMode2,
      diags: diags,
      deepProfiles: deepProfiles,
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

  // Safely read user input or fall back to sample placeholder without returning NaN
  function readInputOrSample(el, fallback) {
    if (!el) return fallback !== undefined ? String(fallback) : '';
    const raw = (el.value !== undefined && el.value !== null) ? String(el.value).trim() : '';
    if (raw !== '') return raw;
    const sample = (el.dataset && el.dataset.vqvSample) || el.getAttribute('placeholder') || '';
    return sample !== '' ? sample : (fallback !== undefined ? String(fallback) : '');
  }

  function readIntOrSample(el, fallback) {
    const n = parseInt(readInputOrSample(el, fallback), 10);
    return Number.isFinite(n) ? n : fallback;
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
      bang: (data.bangTH === 'pho' || data.bang === 'pho') ? 'pho' : 'luong',
      isUserSubmitted: data.isUserSubmitted !== undefined ? Boolean(data.isUserSubmitted) : true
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
        isUserSubmitted: payload.isUserSubmitted !== undefined ? Boolean(payload.isUserSubmitted) : true,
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
      than: itemR.thanChi,
      isUserSubmitted: true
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
  // Ho tro da ban co (3 la so song song + khung Zoom 1.5x) voi prefix ID rieng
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

  // Tính chiều rộng lá số trong khung Zoom sao cho phóng to vừa mắt (~1.5x so với kích thước hiển thị)
  function calcZoomTargetWidth(slotKey) {
    const outEl = document.getElementById('ktls-output');
    const thumbVp = outEl ? outEl.querySelector(`[data-board-vp="${slotKey}"]`) : null;
    const vw = global.innerWidth || 1280;
    const thumbW = (thumbVp && thumbVp.clientWidth > 60)
      ? thumbVp.clientWidth
      : (vw >= 992 ? 380 : (vw >= 768 ? 235 : 340));
    const zoomed15 = Math.round(thumbW * 1.5);

    if (vw >= 992) {
      return Math.max(540, Math.min(BOARD_BASE_WIDTH, zoomed15));
    }
    if (vw >= 768) {
      return Math.max(520, Math.min(BOARD_BASE_WIDTH, zoomed15));
    }
    return Math.max(480, Math.min(720, zoomed15));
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
            <span class="ktls-zoom-badge">Lương Phái &amp; Nam Phái • Phóng to 1.5x</span>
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

    // Hỗ trợ kéo chuột (drag-to-pan) mượt mà trên vùng cuộn lá số Zoom 1.5x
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
      .replace(/[ \t]{2,}/g, ' ')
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

  function getKtlsPreviewPct() {
    if (global.VQV_SHARED && typeof global.VQV_SHARED.getPreviewState === 'function') {
      const st = global.VQV_SHARED.getPreviewState();
      if (st && st.active && Number(st.freePercent) > 0 && Number(st.freePercent) < 100) {
        return Math.round(Number(st.freePercent));
      }
    }
    if (typeof document !== 'undefined') {
      const meta = document.querySelector('meta[name="vqv-preview-pct"]');
      const n = meta ? parseInt(meta.getAttribute('content') || '', 10) : NaN;
      if (Number.isFinite(n) && n > 0 && n < 100) return n;
    }
    return 0;
  }

  function buildBatchCacheKey(bundle, previewPctOverride) {
    const items = (bundle && bundle.list) || [];
    const pvPct = Number.isFinite(previewPctOverride) ? previewPctOverride : getKtlsPreviewPct();
    const prefix = pvPct > 0 && pvPct < 100 ? ('pv' + pvPct + ':') : 'full:';
    return prefix + items.map(it => it.slotKey + ':' + buildChartSignature(it)).join('||');
  }

  function readCachedBundleSummary(bundle) {
    const items = (bundle && bundle.list) || [];
    if (!items.length) return null;
    const batchKey = buildBatchCacheKey(bundle);
    if (ktlsSummaryCache.has(batchKey)) return ktlsSummaryCache.get(batchKey);
    if (getKtlsPreviewPct() > 0) return null;
    try {
      if (typeof sessionStorage !== 'undefined') {
        const raw = sessionStorage.getItem('vqv_ktls_sum_v1:' + batchKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed._preview && parsed._preview.isPreview) return null;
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
    const isPv = Boolean(data._preview && data._preview.isPreview);
    const pvPct = isPv ? Math.round(Number(data._preview.freePercent) || getKtlsPreviewPct() || 50) : 0;
    const batchKey = buildBatchCacheKey(bundle, pvPct);
    ktlsSummaryCache.set(batchKey, data);
    if (isPv) return;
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
        <div class="ktls-dsnt-col ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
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
        return `<div class="ktls-dsnt-col ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}"><div class="ktls-dsnt-col-head"><span>${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span></div><div class="ktls-dsnt-ychinh">Chưa có dữ liệu tổng hợp.</div></div>`;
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

      const yChinhText = truncateWords(yc.verdictSummary || cl.natalSummary || '', isMode2 ? 26 : 18);
      const roleText = truncateWords(cl.ownerVsEmployee || '', 16);
      const careerText = cleanClientDisplayText(cl.predictedCareerDomain || '');
      const doHint = Array.isArray(cl.doList) && cl.doList[0] ? truncateWords(cl.doList[0], isMode2 ? 14 : 10) : '';
      const dsDeep = entry.deepSummary || {};
      const deepProfs = dsDeep.ngheNghiep && Array.isArray(dsDeep.ngheNghiep.professions) ? dsDeep.ngheNghiep.professions.slice(0, 2).join(', ') : '';
      const deepBds = dsDeep.nhaDat && dsDeep.nhaDat.strategyLabel ? dsDeep.nhaDat.strategyLabel : '';
      const deepLineHtml = (deepProfs || deepBds)
        ? `<div class="ktls-dsnt-deep"><strong>Điểm nhấn hệ thống:</strong> ${escHtml([deepProfs ? ('Hợp ngành ' + deepProfs) : '', deepBds].filter(Boolean).join(' · '))}</div>`
        : '';

      return `
        <div class="ktls-dsnt-col ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}${isBest ? ' is-best' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-dsnt-col-head">
            <span>${escHtml(shortSlot[it.slotKey] || it.slotLabel)}</span>
            <span class="ktls-dsnt-doso-badge">Độ Số: ${pct}%</span>
          </div>
          <div class="ktls-dsnt-nt-score">Nội Truyền: ${ntScore}/100 (${innatePct}% gốc · ${codePct}% vận)</div>
          ${metersHtml}
          <div class="ktls-dsnt-ychinh"><strong>Ý chính:</strong> ${escHtml(yChinhText)}</div>
          <div class="ktls-dsnt-chatloc"><strong>Chắt lọc:</strong> ${escHtml([roleText, careerText, doHint].filter(Boolean).join(' · '))}</div>
          ${deepLineHtml}
        </div>
      `;
    }).join('');

    const isPv = Boolean(data && data._preview && data._preview.isPreview);
    const pvPct = isPv && Number.isFinite(Number(data._preview.freePercent))
      ? Math.round(Number(data._preview.freePercent))
      : getKtlsPreviewPct();

    strip.innerHTML = `
      <div class="ktls-dsnt-head">
        <h2>Độ Số (%) &amp; Nội Truyền Chắt Lọc</h2>
        <span class="ktls-dsnt-status is-ready">${isPv && pvPct > 0 ? ('Xem thử ' + pvPct + '%') : 'Đã đồng bộ'}</span>
      </div>
      ${deltaHtml}
      <div class="ktls-dsnt-grid${isMode2 ? ' is-2col' : ''}">${colsHtml}</div>
    `;

    if (isPv && pvPct > 0 && pvPct < 100) {
      if (global.VQV_SHARED && typeof global.VQV_SHARED.enforceClientPreviewTruncation === 'function') {
        try { global.VQV_SHARED.enforceClientPreviewTruncation(pvPct); } catch (e) {}
      }
      if (!outEl.querySelector('[data-vqv-preview-banner="1"]')) {
        const bannerApi = (global.VQV_SHARED && typeof global.VQV_SHARED.renderPreviewLockBanner === 'function')
          ? global.VQV_SHARED
          : ((global.VQV_AUTH_LOCK && typeof global.VQV_AUTH_LOCK.renderPreviewLockBanner === 'function') ? global.VQV_AUTH_LOCK : null);
        if (bannerApi) {
          const anchorEl = outEl.querySelector('.ktls-sections-wrap') || outEl;
          bannerApi.renderPreviewLockBanner(anchorEl, {
            position: anchorEl === outEl ? 'beforeend' : 'afterend',
            freePercent: pvPct,
            reload: true
          });
        }
      }
    }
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
      credentials: 'same-origin',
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
      // Tránh gắn class chứa chuỗi "col-" lên th/td để không khớp rule Bootstrap 3 `table td[class*="col-"] { display: table-cell }`
      return `<th class="${isCurr ? 'is-current' : ''}" data-col="${escHtml(it.slotKey)}">${escHtml(shortSlot[it.slotKey] || it.slotLabel)} (${escHtml(it.R.gioChi)})</th>`;
    }).join('');

    const rowsHtml = (cm.rows || []).map(r => {
      const badgeCls = r.hasClearDiff ? 'is-diff' : 'is-same';
      const badgeText = r.hasClearDiff ? 'KHÁC BIỆT RÕ' : 'ĐIỂM CHUNG';
      const diffNote = r.diffHeadline
        ? `<div class="ktls-contrast-diff-note">${escHtml(r.diffHeadline)}</div>`
        : '';

      const cellTds = (r.cells || []).map(cell => {
        const isCurr = cell.colKey === 'curr';
        const starsText = (cell.stars && cell.stars.length) ? cell.stars.slice(0, 3).join(', ') : '';
        const detailHtml = cell.detail ? `<div class="ktls-cell-detail">${escHtml(cell.detail)}</div>` : '';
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

  function renderSubBlocksForGroup(dp, groupId) {
    if (!dp) return [];
    if (groupId === 'hinh-dang') {
      return [
        { label: 'Vóc dáng & Ngũ hành', text: dp.appearance.bodyBuild },
        { label: 'Diện mạo, Ánh mắt & Thần thái', text: dp.appearance.faceAndAura },
        { label: 'Dấu vết / Sẹo đặc trưng', text: dp.appearance.scarsDetail }
      ];
    }
    if (groupId === 'tinh-cach') {
      return [
        { label: 'Nội tâm & Biểu hiện thực tế', text: dp.character.innerVsOuter },
        { label: 'Phản ứng áp lực & Thói quen sống', text: dp.character.pressureReaction + ' ' + dp.character.lifestyleDetail },
        { label: 'Góc nhìn Nam Phái & Bắc Phái', text: dp.character.namPhaiSummary + ' ' + dp.character.bacPhaiSummary },
        { label: 'Học hành, Tư duy & Thi cử', text: dp.study.detail }
      ];
    }
    if (groupId === 'suc-khoe') {
      return [
        { label: 'Cơ quan yếu & Tạng phủ', text: dp.health.weakOrgans },
        { label: 'Tai ách đặc trưng & Cứu giải', text: dp.health.hazardsAndRescue }
      ];
    }
    if (groupId === 'quan-he') {
      return [
        { label: 'Công việc & Nghề nghiệp (Quan Lộc)', text: dp.careerFinance.careerStyle },
        { label: 'Tài chính, Dòng tiền & Tích sản', text: dp.careerFinance.financeMechanism },
        { label: 'Ba Mẹ (Cung Phụ Mẫu)', text: dp.relationships.parents },
        { label: 'Anh Em (Cung Huynh Đệ)', text: dp.relationships.siblings },
        { label: 'Bạn Bè & Đồng Nghiệp (Cung Nô Bộc)', text: dp.relationships.friends },
        { label: 'Hôn Nhân & Bạn Đời (Cung Phu Thê)', text: dp.relationships.marriage }
      ];
    }
    return [];
  }

  function renderStarWeightsSectionHtml(report) {
    const items = (report.bundle && report.bundle.list) || [];
    const dps = report.deepProfiles || [];
    if (!dps.length) return '';
    const isMode2 = !!report.isMode2;
    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };

    const colsHtml = items.map((it, idx) => {
      const dp = dps[idx];
      const sw = dp && dp.starWeights;
      if (!sw) return '';
      const isCurr = it.slotKey === 'curr';

      const goodHtml = sw.goodCombos.length
        ? sw.goodCombos.map(g => `
            <div class="ktls-combo-item is-good">
              <div class="ktls-combo-head">
                <span class="ktls-combo-tier is-good">${escHtml(g.tier)}</span>
                <strong>${escHtml(g.name)}</strong>
              </div>
              <div class="ktls-combo-loc">${escHtml(g.palace)}${g.stars && g.stars.length ? (' · ' + escHtml(g.stars.join(', '))) : ''}</div>
              <div class="ktls-combo-desc">${escHtml(g.impact)}</div>
            </div>
          `).join('')
        : '<div class="ktls-combo-empty">Chưa thấy đại cách tụ cát mạnh; phát triển dựa trên thế bình hòa tự lực.</div>';

      const badHtml = sw.badCombos.length
        ? sw.badCombos.map(b => `
            <div class="ktls-combo-item is-bad">
              <div class="ktls-combo-head">
                <span class="ktls-combo-tier is-bad">${escHtml(b.tier)}</span>
                <strong>${escHtml(b.name)}</strong>
              </div>
              <div class="ktls-combo-loc">${escHtml(b.palace)}${b.stars && b.stars.length ? (' · ' + escHtml(b.stars.join(', '))) : ''}</div>
              <div class="ktls-combo-desc">${escHtml(b.impact)}</div>
            </div>
          `).join('')
        : '<div class="ktls-combo-empty">Không có sát tinh tụ nặng đồng cung tại các trục trọng yếu.</div>';

      const transHtml = sw.transformNotes.length
        ? `<div class="ktls-combo-transform"><strong>Chuyển hóa &amp; Cứu giải:</strong> ${escHtml(sw.transformNotes.join(' '))}</div>`
        : '';

      return `
        <div class="ktls-cmp-cell ktls-sw-col ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-cell-head">
            <span class="ktls-cell-tag">${escHtml(shortSlot[it.slotKey] || it.slotLabel)} (${escHtml(it.R.gioChi)})</span>
            <span class="ktls-sw-balance">${escHtml(sw.balanceTag)}</span>
          </div>
          <div class="ktls-sw-group-title is-good">Bộ sao TỐT trọng yếu (Điểm cát: ${sw.goodScore})</div>
          <div class="ktls-combo-list">${goodHtml}</div>
          <div class="ktls-sw-group-title is-bad">Bộ sao XẤU / Sát tinh nặng (Điểm hung: ${sw.badScore})</div>
          <div class="ktls-combo-list">${badHtml}</div>
          ${transHtml}
        </div>
      `;
    }).join('');

    return `
      <section class="ktls-group ktls-starweights-sec" id="ktls-sec-bo-sao" aria-label="Phân tầng bộ sao tốt và xấu">
        <div class="ktls-group-head">
          <span class="ktls-group-num">★</span>
          <div>
            <h3>Phân Tầng Các Bộ Sao Có Độ Nặng TỐT &amp; XẤU Giữa Các Lá Số</h3>
            <p>Đối chiếu trực diện xem giờ sinh nào hội Cát cách trụ cột và giờ nào dồn Hung/Sát cách nặng vào Mệnh – Tài – Quan – Tật – Phối</p>
          </div>
        </div>
        <div class="ktls-cmp-grid${isMode2 ? ' is-2col' : ''}">${colsHtml}</div>
      </section>
    `;
  }

  function renderDeepTimelineHtml(report) {
    const items = (report.bundle && report.bundle.list) || [];
    const dps = report.deepProfiles || [];
    if (!dps.length) return '';
    const isMode2 = !!report.isMode2;
    const shortSlot = { prev: 'Giờ Trước', curr: 'Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const tenseLabel = { past: 'Đã qua', current: 'Năm nay', future: 'Dự kiến' };

    const colsHtml = items.map((it, idx) => {
      const dp = dps[idx];
      const tl = dp && dp.timeline;
      if (!tl) return '';
      const isCurr = it.slotKey === 'curr';

      const dvHtml = tl.daiVans.map(dv => `
        <div class="ktls-dv-item tone-${escHtml(dv.tone)}${dv.status === 'Đang đi' ? ' is-active-dv' : ''}">
          <div class="ktls-dv-top">
            <span class="ktls-dv-age">ĐH ${escHtml(dv.hang)} (${escHtml(dv.years)})</span>
            <span class="ktls-dv-status">${escHtml(dv.status)}</span>
          </div>
          <div class="ktls-dv-headline">${escHtml(dv.headline)}</div>
          <div class="ktls-dv-detail">${escHtml(dv.detail)}</div>
        </div>
      `).join('');

      const evHtml = tl.sensitiveYears.map(ev => `
        <div class="ktls-ev-item">
          <div class="ktls-ev-head">
            <span class="ktls-ev-cat">${escHtml(ev.category)}</span>
            <span class="ktls-ms-tag tense-${escHtml(ev.tense || 'past')}">${escHtml(tenseLabel[ev.tense] || 'Mốc')}</span>
          </div>
          <div class="ktls-ev-text">${escHtml(ev.text)}</div>
        </div>
      `).join('');

      return `
        <div class="ktls-cmp-cell ktls-tl-col ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
          <div class="ktls-cell-head">
            <span class="ktls-cell-tag">${escHtml(shortSlot[it.slotKey] || it.slotLabel)} (${escHtml(it.R.gioChi)})</span>
            <span class="ktls-cell-sub">Đối chiếu Đại Hạn &amp; Lưu Niên</span>
          </div>
          <div class="ktls-tl-subhead">Chuỗi Đại Hạn 10 Năm Trọng Yếu</div>
          <div class="ktls-dv-list">${dvHtml}</div>
          <div class="ktls-tl-subhead">Các Năm Nhạy Cảm Nhất Để Kiểm Chứng Quá Khứ</div>
          <div class="ktls-ev-list">${evHtml}</div>
        </div>
      `;
    }).join('');

    return `<div class="ktls-cmp-grid ktls-timeline-grid${isMode2 ? ' is-2col' : ''}">${colsHtml}</div>`;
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
            <button type="button" class="ktls-zoom-btn" data-zoom-open="${escHtml(it.slotKey)}" aria-label="Phóng to 1.5x lá số ${escHtml(it.slotLabel)}">🔍 Phóng to 1.5x</button>
          </div>
          <div class="ktls-board-stage" role="button" tabindex="0" data-zoom-open="${escHtml(it.slotKey)}" aria-label="Nhấp để phóng to 1.5x lá số ${escHtml(it.slotLabel)}">
            <div class="ktls-tv-board-scope">
              <div class="tv-viewport ktls-board-viewport" data-board-vp="${escHtml(it.slotKey)}">
                <div class="tv-capture-wrap ktls-board-capture" data-board-cap="${escHtml(it.slotKey)}">
                  <div class="tv-board" data-board-el="${escHtml(it.slotKey)}"></div>
                </div>
              </div>
            </div>
            <div class="ktls-board-zoom-cue" aria-hidden="true">🔍 Nhấp vào lá số để phóng to 1.5x</div>
          </div>
        </article>
      `;
    }).join('');

    const cuesHtml = quickCues.map(c => `
      <li><strong>${escHtml(c.title)}:</strong> ${escHtml(c.text)}</li>
    `).join('');

    const shortSlotNames = { prev: 'Giờ Trước', curr: 'Giờ Hiện Tại', next: 'Giờ Sau', chartA: 'Lá A', chartB: 'Lá B' };
    const dps = report.deepProfiles || [];
    const sectionsHtml = groups.map(g => {
      let bodyHtml = '';
      if (g.id === 'van-han') {
        bodyHtml = renderMilestonesGroupGridHtml(report) + renderDeepTimelineHtml(report);
      } else {
        const colCells = items.map((it, idx) => {
          const isCurr = it.slotKey === 'curr';
          const subBlocks = renderSubBlocksForGroup(dps[idx], g.id);
          const innerHtml = subBlocks.length
            ? subBlocks.map(sb => `
                <div class="ktls-sub-block">
                  <div class="ktls-sub-label">${escHtml(sb.label)}</div>
                  <p class="ktls-sub-text">${escHtml(sb.text)}</p>
                </div>
              `).join('')
            : `<ul class="ktls-bullet-list">${g.cols[idx].map(b => `<li>${escHtml(b)}</li>`).join('')}</ul>`;
          return `
            <div class="ktls-cmp-cell ktls-col-${escHtml(it.slotKey)}${isCurr ? ' is-current' : ''}" data-col="${escHtml(it.slotKey)}">
              <div class="ktls-cell-head">
                <span class="ktls-cell-tag">${shortSlotNames[it.slotKey] || escHtml(it.slotLabel)}</span>
                <span class="ktls-cell-sub">${escHtml(it.solar.timeStr)} (${escHtml(it.R.gioChi)})</span>
              </div>
              ${innerHtml}
            </div>
          `;
        }).join('');
        bodyHtml = `<div class="ktls-cmp-grid${isMode2 ? ' is-2col' : ''}">${colCells}</div>`;
      }

      const starWeightsHtml = g.id === 'quan-he' ? renderStarWeightsSectionHtml(report) : '';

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
        ${starWeightsHtml}
      `;
    }).join('');

    // Thanh ghi chú nổi đầu tiên + bộ lọc màu cho điện thoại (sticky trên mobile, ẩn trên desktop)
    const mobileTabsHtml = isMode2
      ? `
        <div class="ktls-mobile-sticky-stack" id="ktls-mobile-sticky-stack">
          <div class="ktls-mobile-color-notice" id="ktls-mobile-color-notice" role="note">
            <span class="ktls-mobile-notice-text">Nếu xem trên ĐT, hãy nhìn màu để phân biệt của lá số nào!</span>
          </div>
          <div class="ktls-mobile-tabs is-2col" role="tablist" aria-label="Lọc cột xem trên màn hình nhỏ">
            <button type="button" class="ktls-mtab${activeMobileTab === 'all' ? ' is-active' : ''}" data-mtab="all">Cả 2 lá</button>
            <button type="button" class="ktls-mtab ktls-mtab-chartA${activeMobileTab === 'chartA' ? ' is-active' : ''}" data-mtab="chartA"><span class="ktls-tab-dot" aria-hidden="true"></span>Lá A</button>
            <button type="button" class="ktls-mtab ktls-mtab-chartB${activeMobileTab === 'chartB' ? ' is-active' : ''}" data-mtab="chartB"><span class="ktls-tab-dot" aria-hidden="true"></span>Lá B</button>
          </div>
        </div>
      `
      : `
        <div class="ktls-mobile-sticky-stack" id="ktls-mobile-sticky-stack">
          <div class="ktls-mobile-color-notice" id="ktls-mobile-color-notice" role="note">
            <span class="ktls-mobile-notice-text">Nếu xem trên ĐT, hãy nhìn màu để phân biệt của lá số nào!</span>
          </div>
          <div class="ktls-mobile-tabs" role="tablist" aria-label="Lọc cột xem trên màn hình nhỏ">
            <button type="button" class="ktls-mtab${activeMobileTab === 'all' ? ' is-active' : ''}" data-mtab="all">Cả 3 giờ</button>
            <button type="button" class="ktls-mtab ktls-mtab-prev${activeMobileTab === 'prev' ? ' is-active' : ''}" data-mtab="prev"><span class="ktls-tab-dot" aria-hidden="true"></span>Giờ Trước</button>
            <button type="button" class="ktls-mtab ktls-mtab-curr${activeMobileTab === 'curr' ? ' is-active' : ''}" data-mtab="curr"><span class="ktls-tab-dot" aria-hidden="true"></span>Hiện Tại</button>
            <button type="button" class="ktls-mtab ktls-mtab-next${activeMobileTab === 'next' ? ' is-active' : ''}" data-mtab="next"><span class="ktls-tab-dot" aria-hidden="true"></span>Giờ Sau</button>
          </div>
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
      ${mobileTabsHtml}

      <div class="ktls-result-bar">
        <div class="ktls-result-info">
          <strong>${resultTitle}</strong>
          <span>${escHtml(resultMeta)}</span>
        </div>
        <button type="button" class="ktls-copy-btn" id="ktls-copy-btn">📋 Sao chép bảng đối chiếu</button>
      </div>

      <section class="ktls-quick-box" id="ktls-quick-box" aria-label="Tóm tắt dấu hiệu phân biệt nhanh">
        <button type="button" class="ktls-quick-toggle" id="ktls-quick-toggle" aria-expanded="false" aria-controls="ktls-quick-list">
          <span class="ktls-quick-head">
            <h2>${isMode2 ? 'Tóm Tắt Điểm Khác Biệt Nhanh Giữa 2 Lá Số' : 'Dấu Hiệu Phân Biệt Nhanh Nhất Giữa 3 Giờ Sinh'}</h2>
          </span>
          <span class="ktls-quick-meta">
            <span class="ktls-quick-pill">Đối chứng trực diện</span>
            <span class="ktls-quick-arrow" aria-hidden="true">▼</span>
          </span>
        </button>
        <ul class="ktls-quick-list" id="ktls-quick-list" hidden>${cuesHtml}</ul>
      </section>

      <div class="ktls-cards-grid${isMode2 ? ' is-2col' : ''}" data-mobile-filter="${activeMobileTab}">
        ${cardsHtml}
      </div>

      ${renderDoSoNtStripPlaceholder(bundle)}

      <section class="ktls-boards-section" id="ktls-boards-section" aria-label="Lá số Tử Vi đầy đủ">
        <div class="ktls-boards-head">
          <div>
            <h2>${boardsHeading}</h2>
            <p>Hiển thị trọn vẹn 12 cung, Trung cung, Tứ Trụ và mũi tên Phi Hóa. Nhấp vào lá số để <strong>phóng to 1.5x</strong>.</p>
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

    // Gắn sự kiện mở Zoom 1.5x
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

    // Wire collapsible toggle cho mục "Dấu Hiệu Phân Biệt Nhanh Nhất Giữa 3 Giờ Sinh" (mặc định ẩn)
    const quickBox = document.getElementById('ktls-quick-box');
    const quickToggle = document.getElementById('ktls-quick-toggle');
    const quickList = document.getElementById('ktls-quick-list');
    if (quickBox && quickToggle && quickList) {
      quickToggle.addEventListener('click', () => {
        const nextOpen = quickToggle.getAttribute('aria-expanded') !== 'true';
        quickToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        quickBox.classList.toggle('is-open', nextOpen);
        quickList.hidden = !nextOpen;
      });
    }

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

    // Sample-hint helpers: keep untouched defaults as muted placeholders that vanish on focus
    function setInputAsSample(el, sampleVal) {
      if (!el) return;
      const s = String(sampleVal !== undefined && sampleVal !== null ? sampleVal : '');
      el.value = '';
      if (el.dataset) el.dataset.vqvSample = s;
      el.placeholder = (typeof document !== 'undefined' && document.activeElement === el) ? '' : s;
    }

    function setSelectSampleState(sel, isSample) {
      if (!sel) return;
      sel.classList.toggle('vqv-sample-dflt', Boolean(isSample));
    }

    function hasAnyInputValue(els) {
      return els.some(el => el && String(el.value || '').trim() !== '');
    }

    // Wire vanish-on-focus & restore-on-blur across Mode 1 and Mode 2 inputs, plus select sample state
    form.addEventListener('focusin', (e) => {
      const t = e.target;
      if (!t || t.tagName !== 'INPUT' || (t.type !== 'text' && t.type !== 'number')) return;
      const sample = (t.dataset && t.dataset.vqvSample) || t.getAttribute('placeholder') || '';
      if (sample && t.dataset && !t.dataset.vqvSample) t.dataset.vqvSample = sample;
      if (t.value === '') t.placeholder = '';
    });

    form.addEventListener('focusout', (e) => {
      const t = e.target;
      if (!t || t.tagName !== 'INPUT' || (t.type !== 'text' && t.type !== 'number')) return;
      if (t.value.trim() === '') {
        t.value = '';
        const sample = (t.dataset && t.dataset.vqvSample) || '';
        if (sample) t.placeholder = sample;
      }
    });

    form.addEventListener('input', (e) => {
      const t = e.target;
      if (!t || t.tagName !== 'INPUT' || (t.type !== 'text' && t.type !== 'number')) return;
      if (t.value !== '' && t.dataset && !t.dataset.vqvSample && t.placeholder) {
        t.dataset.vqvSample = t.placeholder;
      }
    });

    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t && t.tagName === 'SELECT' && t.classList.contains('vqv-sample-dflt')) {
        t.classList.remove('vqv-sample-dflt');
      }
    });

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
      const d = Math.max(1, Math.min(31, readIntOrSample(elD, 5)));
      const m = Math.max(1, Math.min(12, readIntOrSample(elM, 8)));
      const y = Math.max(1850, Math.min(2150, readIntOrSample(elY, 1988)));
      const h = toFiniteIntKtls(elHour.value) ?? 0;
      let L;
      if (h === 23) {
        const nextDt = new Date(Date.UTC(y, m - 1, d + 1));
        L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
      } else {
        L = solar2lunar(d, m, y);
      }
      // Keep lunar boxes as sample placeholders while both solar & lunar date inputs remain empty
      const inSampleMode = !hasAnyInputValue([elD, elM, elY]) && !hasAnyInputValue([elLD, elLM, elLY]);
      if (inSampleMode) {
        setInputAsSample(elLD, L.d);
        setInputAsSample(elLM, L.m);
        setInputAsSample(elLY, L.y);
      } else {
        elLD.value = String(L.d);
        elLM.value = String(L.m);
        elLY.value = String(L.y);
      }
      elLeap.checked = !!L.leap;
      elLTime.value = hourToLunarVal(h);
      setSelectSampleState(elLTime, elHour.classList.contains('vqv-sample-dflt'));
    }

    function syncLunarToSolarInputs(fromTimeChange) {
      const ld = Math.max(1, Math.min(30, readIntOrSample(elLD, 23)));
      const lm = Math.max(1, Math.min(12, readIntOrSample(elLM, 6)));
      const ly = Math.max(1850, Math.min(2150, readIntOrSample(elLY, 1988)));
      const leap = (elLeap.checked && isValidLunarLeap(lm, ly)) ? 1 : 0;
      if (elLeap.checked && !leap) elLeap.checked = false;
      const lHour = toFiniteIntKtls(elLTime.value) ?? 0;
      let S = lunar2solar(ld, lm, ly, leap);
      if (lHour === 23) {
        const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
        S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
      }
      const inSampleMode = !hasAnyInputValue([elLD, elLM, elLY]) && !hasAnyInputValue([elD, elM, elY]);
      if (inSampleMode) {
        setInputAsSample(elD, S.d);
        setInputAsSample(elM, S.m);
        setInputAsSample(elY, S.y);
      } else {
        elD.value = String(S.d);
        elM.value = String(S.m);
        elY.value = String(S.y);
      }
      const curH = toFiniteIntKtls(elHour.value) ?? 0;
      if (fromTimeChange || hourToLunarVal(curH) !== String(lHour)) {
        elHour.value = String(lHour);
        elMin.value = (lHour === 0 || lHour === 23) ? '30' : '0';
        const isLTimeSample = !fromTimeChange && elLTime.classList.contains('vqv-sample-dflt');
        if (fromTimeChange) setSelectSampleState(elLTime, false);
        setSelectSampleState(elHour, isLTimeSample);
        setSelectSampleState(elMin, isLTimeSample);
      }
    }

    function applyMode1SampleDefaults() {
      setInputAsSample(elName, 'Nhập tên của bạn');
      elGender.value = '1';
      setInputAsSample(elViewYear, '2026');
      elBang.value = 'luong';
      setInputAsSample(elD, '5');
      setInputAsSample(elM, '8');
      setInputAsSample(elY, '1988');
      elHour.value = '9';
      elMin.value = '30';
      setInputAsSample(elLD, '23');
      setInputAsSample(elLM, '6');
      setInputAsSample(elLY, '1988');
      elLeap.checked = false;
      elLTime.value = '9';
      [elHour, elMin, elLTime].forEach(sel => setSelectSampleState(sel, true));
      setCalMode('solar', true);
    }

    function applyStoredProfileToForm(stored) {
      if (!stored || !stored.isUserSubmitted) return false;
      elName.value = stored.name || '';
      if (!elName.value) setInputAsSample(elName, 'Nhập tên của bạn');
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
      [elHour, elMin, elLTime].forEach(sel => setSelectSampleState(sel, false));
      if (stored.calMode === 'lunar') {
        setCalMode('lunar', true);
      } else {
        syncSolarToLunarInputs();
        setCalMode('solar', true);
      }
      return true;
    }

    // Khởi tạo Mode 1 từ localStorage (chỉ điền .value khi là hồ sơ người dùng đã nhập)
    const stored = readStoredProfile();
    const hasUserProfile = Boolean(stored && stored.isUserSubmitted);
    if (!applyStoredProfileToForm(stored)) {
      applyMode1SampleDefaults();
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
    function createMode2Side(prefix, defaultVals, initOpts) {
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
        const d = readIntOrSample(side.d, 5);
        const m = readIntOrSample(side.m, 8);
        const y = readIntOrSample(side.y, 1988);
        if (!isValidSolarDate(d, m, y)) {
          showWarn('Ngày Dương lịch không hợp lệ (' + d + '/' + m + '/' + y + ').');
          return;
        }
        showWarn('');
        const h = side.hour ? (toFiniteIntKtls(side.hour.value) ?? 9) : 9;
        let L;
        if (h === 23) {
          const nextDt = new Date(Date.UTC(y, m - 1, d + 1));
          L = solar2lunar(nextDt.getUTCDate(), nextDt.getUTCMonth() + 1, nextDt.getUTCFullYear());
        } else {
          L = solar2lunar(d, m, y);
        }
        const inSampleMode = !hasAnyInputValue([side.d, side.m, side.y]) && !hasAnyInputValue([side.ld, side.lm, side.ly]);
        if (inSampleMode) {
          setInputAsSample(side.ld, L.d);
          setInputAsSample(side.lm, L.m);
          setInputAsSample(side.ly, L.y);
        } else {
          side.ld.value = String(L.d);
          side.lm.value = String(L.m);
          side.ly.value = String(L.y);
        }
        if (side.leap) side.leap.checked = !!L.leap;
      }

      function syncLunarToSolar() {
        if (!side.ld || !side.lm || !side.ly || !side.d || !side.m || !side.y) return;
        const ld = readIntOrSample(side.ld, 23);
        const lm = readIntOrSample(side.lm, 6);
        const ly = readIntOrSample(side.ly, 1988);
        const wantLeap = side.leap ? side.leap.checked : false;
        const chk = validateLunarInput(ld, lm, ly, wantLeap);
        if (wantLeap && !chk.fixedLeap && side.leap) {
          side.leap.checked = false;
        }
        showWarn(chk.ok ? '' : chk.message);
        const h = side.hour ? (toFiniteIntKtls(side.hour.value) ?? 9) : 9;
        const safeD = Math.max(1, Math.min(30, ld));
        const safeM = Math.max(1, Math.min(12, lm));
        const safeY = Math.max(1850, Math.min(2150, ly));
        let S = lunar2solar(safeD, safeM, safeY, chk.fixedLeap ? 1 : 0);
        if (h === 23) {
          const prevDt = new Date(Date.UTC(S.y, S.m - 1, S.d - 1));
          S = { d: prevDt.getUTCDate(), m: prevDt.getUTCMonth() + 1, y: prevDt.getUTCFullYear() };
        }
        const inSampleMode = !hasAnyInputValue([side.ld, side.lm, side.ly]) && !hasAnyInputValue([side.d, side.m, side.y]);
        if (inSampleMode) {
          setInputAsSample(side.d, S.d);
          setInputAsSample(side.m, S.m);
          setInputAsSample(side.y, S.y);
        } else {
          side.d.value = String(S.d);
          side.m.value = String(S.m);
          side.y.value = String(S.y);
        }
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
        [side.chiGio, side.hour, side.min].forEach(sel => setSelectSampleState(sel, false));
        if (side.calMode === 'solar') syncSolarToLunar();
        else syncLunarToSolar();
      }

      function onHourMinChange() {
        if (!side.hour || !side.chiGio) return;
        const h = toFiniteIntKtls(side.hour.value) ?? 0;
        side.chiGio.value = hourToLunarVal(h);
        [side.chiGio, side.hour, side.min].forEach(sel => setSelectSampleState(sel, false));
        if (side.calMode === 'solar') syncSolarToLunar();
        else syncLunarToSolar();
      }

      function applyValues(vals, opts) {
        if (!vals) return;
        const asSample = Boolean(opts && opts.asSample);
        const defaultNameHint = prefix === 'a' ? 'Ví dụ: Lá A' : 'Ví dụ: Lá B';
        if (side.gender) side.gender.value = String(vals.gender === 0 ? 0 : 1);
        if (side.bang) side.bang.value = vals.bang === 'pho' ? 'pho' : 'luong';
        if (side.leap) side.leap.checked = !!vals.leap;
        const h = Number.isFinite(Number(vals.hour)) ? Math.max(0, Math.min(23, Number(vals.hour))) : 9;
        const mn = Number.isFinite(Number(vals.min)) ? Math.max(0, Math.min(59, Number(vals.min))) : 0;
        if (side.hour) side.hour.value = String(h);
        if (side.min) side.min.value = String(mn);
        if (side.chiGio) side.chiGio.value = hourToLunarVal(h);
        [side.chiGio, side.hour, side.min].forEach(sel => setSelectSampleState(sel, asSample));
        if (asSample) {
          setInputAsSample(side.name, defaultNameHint);
          setInputAsSample(side.viewYear, vals.viewYear || 2026);
          setInputAsSample(side.d, vals.d || 5);
          setInputAsSample(side.m, vals.m || 8);
          setInputAsSample(side.y, vals.y || 1988);
          setInputAsSample(side.ld, vals.ld || 23);
          setInputAsSample(side.lm, vals.lm || 6);
          setInputAsSample(side.ly, vals.ly || 1988);
        } else {
          if (side.name) {
            if (vals.name) side.name.value = vals.name;
            else setInputAsSample(side.name, defaultNameHint);
          }
          if (side.viewYear) side.viewYear.value = String(vals.viewYear || 2026);
          if (side.d) side.d.value = String(vals.d || 5);
          if (side.m) side.m.value = String(vals.m || 8);
          if (side.y) side.y.value = String(vals.y || 1988);
          if (side.ld) side.ld.value = String(vals.ld || 23);
          if (side.lm) side.lm.value = String(vals.lm || 6);
          if (side.ly) side.ly.value = String(vals.ly || 1988);
        }
        setSideCalMode(vals.calMode === 'lunar' ? 'lunar' : 'solar', true);
        if (side.calMode === 'lunar') syncLunarToSolar();
        else syncSolarToLunar();
      }

      function readValues() {
        return {
          name: side.name ? side.name.value.trim() : '',
          gender: side.gender ? (toFiniteIntKtls(side.gender.value) === 0 ? 0 : 1) : 1,
          bang: side.bang ? (side.bang.value === 'pho' ? 'pho' : 'luong') : 'luong',
          viewYear: readIntOrSample(side.viewYear, 2026),
          calMode: side.calMode,
          d: readIntOrSample(side.d, 5),
          m: readIntOrSample(side.m, 8),
          y: readIntOrSample(side.y, 1988),
          ld: readIntOrSample(side.ld, 23),
          lm: readIntOrSample(side.lm, 6),
          ly: readIntOrSample(side.ly, 1988),
          leap: side.leap ? side.leap.checked : false,
          hour: side.hour ? (toFiniteIntKtls(side.hour.value) ?? 9) : 9,
          min: side.min ? (toFiniteIntKtls(side.min.value) ?? 0) : 0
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

      applyValues(defaultVals, initOpts);

      return {
        side,
        applyValues,
        readValues,
        validateAndNormalize,
        setSideCalMode
      };
    }

    const mode2InitOpts = { asSample: !hasUserProfile };
    const mode2Seed = hasUserProfile ? stored : null;
    const sideA = mode2Panel ? createMode2Side('a', {
      name: (mode2Seed && mode2Seed.name) || '',
      gender: mode2Seed ? mode2Seed.gender : 1,
      bang: mode2Seed ? mode2Seed.bang : 'luong',
      viewYear: mode2Seed ? mode2Seed.viewYear : 2026,
      calMode: mode2Seed ? mode2Seed.calMode : 'solar',
      d: mode2Seed ? mode2Seed.d : 5,
      m: mode2Seed ? mode2Seed.m : 8,
      y: mode2Seed ? mode2Seed.y : 1988,
      ld: mode2Seed ? mode2Seed.ld : 23,
      lm: mode2Seed ? mode2Seed.lm : 6,
      ly: mode2Seed ? mode2Seed.ly : 1988,
      leap: mode2Seed ? mode2Seed.leap : false,
      hour: 0,
      min: 30
    }, mode2InitOpts) : null;

    const sideB = mode2Panel ? createMode2Side('b', {
      name: (mode2Seed && mode2Seed.name) || '',
      gender: mode2Seed ? mode2Seed.gender : 1,
      bang: mode2Seed ? mode2Seed.bang : 'luong',
      viewYear: mode2Seed ? mode2Seed.viewYear : 2026,
      calMode: mode2Seed ? mode2Seed.calMode : 'solar',
      d: mode2Seed ? mode2Seed.d : 5,
      m: mode2Seed ? mode2Seed.m : 8,
      y: mode2Seed ? mode2Seed.y : 1988,
      ld: mode2Seed ? mode2Seed.ld : 23,
      lm: mode2Seed ? mode2Seed.lm : 6,
      ly: mode2Seed ? mode2Seed.ly : 1988,
      leap: mode2Seed ? mode2Seed.leap : false,
      hour: 6,
      min: 0
    }, mode2InitOpts) : null;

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
        gender: toFiniteIntKtls(elGender.value) === 0 ? 0 : 1,
        calMode: currentCalMode,
        d: readIntOrSample(elD, 5),
        m: readIntOrSample(elM, 8),
        y: readIntOrSample(elY, 1988),
        hour: toFiniteIntKtls(elHour.value) ?? 0,
        min: toFiniteIntKtls(elMin.value) ?? 0,
        ld: readIntOrSample(elLD, 23),
        lm: readIntOrSample(elLM, 6),
        ly: readIntOrSample(elLY, 1988),
        leap: elLeap.checked,
        lHour: toFiniteIntKtls(elLTime.value) ?? 0,
        viewYear: readIntOrSample(elViewYear, 2026),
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
        d: readIntOrSample(elD, 5),
        m: readIntOrSample(elM, 8),
        y: readIntOrSample(elY, 1988),
        timeH: Math.max(0, Math.min(23, hVal)),
        timeM: Math.max(0, Math.min(59, mVal)),
        ld: readIntOrSample(elLD, 23),
        lm: readIntOrSample(elLM, 6),
        ly: readIntOrSample(elLY, 1988),
        leap: elLeap.checked,
        ltime: toFiniteIntKtls(elLTime.value) ?? parseInt(hourToLunarVal(hVal), 10),
        viewYear: readIntOrSample(elViewYear, 2026),
        bangTH: elBang.value || 'luong',
        isUserSubmitted: true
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
      window.addEventListener('vqv:auth-session', () => {
        ktlsSummaryCache.clear();
      });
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
