/* ==========================================================================
 * DoSoBoardUI — Presentation & Calendar Helpers for /do-so-la-so
 * Public static asset: contains ONLY board rendering & solar/lunar converters.
 * Zero empirical datasets, zero scoring rules, zero passwords.
 * ========================================================================== */
(function (global) {
  'use strict';

  const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  const BRIGHT = {
    'Tử Vi':[1,2,3,1,3,1,4,2,3,1,2,1], 'Thiên Cơ':[2,2,3,4,0,3,4,2,3,4,0,3],
    'Thái Dương':[0,0,3,3,3,4,4,2,2,1,0,0], 'Vũ Khúc':[3,4,2,1,4,1,3,4,2,1,4,1],
    'Thiên Đồng':[3,0,2,4,1,1,2,0,1,4,0,3], 'Liêm Trinh':[1,4,2,0,2,3,1,4,2,0,2,3],
    'Thiên Phủ':[4,4,3,1,4,1,3,4,3,1,4,2], 'Thái Âm':[3,2,0,0,0,0,0,1,2,3,4,4],
    'Tham Lang':[0,3,1,0,4,0,0,3,1,0,4,0], 'Cự Môn':[3,0,3,4,0,0,3,0,3,4,1,3],
    'Thiên Tướng':[3,4,3,0,3,1,3,4,3,0,3,1], 'Thiên Lương':[3,3,4,4,3,0,4,3,0,4,0,0],
    'Thất Sát':[3,4,4,0,1,0,3,4,4,0,1,0], 'Phá Quân':[3,3,0,1,4,0,3,3,0,1,4,0]
  };
  const mod12 = n => ((n % 12) + 12) % 12;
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

  const KHAM_THIEN_GENDER = {
    'Thiên Cơ':'+', 'Thái Dương':'+', 'Thiên Đồng':'+', 'Thiên Phủ':'+', 'Tham Lang':'+',
    'Thiên Tướng':'+', 'Thiên Lương':'+', 'Thất Sát':'+', 'Văn Xương':'+', 'Tả Phụ':'+',
    'Tử Vi':'-', 'Vũ Khúc':'-', 'Phá Quân':'-', 'Thái Âm':'-', 'Cự Môn':'-', 'Văn Khúc':'-', 'Hữu Bật':'-', 'Liêm Trinh':'+-'
  };

  // 6. BỘ VẼ LÁ SỐ TỬ VI ĐẦY ĐỦ (PORT NGUYÊN BẢN TỪ TRANG CHỦ)
  //    renderBoard, renderTuanTrietBadges, drawSvgOverlay, generateAICode
  // =========================================================================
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
  const BIG_PHU = ['Lộc Tồn','Thanh Long','Thái Tuế','Tang Môn','Thiên Khôi','Thiên Việt','Địa Không','Địa Kiếp','Thiên Hình'];
  const POS = { 5:[1,1], 6:[1,2], 7:[1,3], 8:[1,4], 4:[2,1], 9:[2,4], 3:[3,1], 10:[3,4], 2:[4,1], 1:[4,2], 0:[4,3], 11:[4,4] };
  const BRIGHT_TAG = ['H','B','Đ','V','M'];
  const SATS = [
    'Hóa Kỵ','Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Địa Không','Địa Kiếp','Thiên Không','Kiếp Sát',
    'Thiên Khốc','Thiên Hư','Tang Môn','Bạch Hổ','Điếu Khách','Tuế Phá','Phá Toái','Đại Hao','Tiểu Hao',
    'Bệnh Phù','Phục Binh','Cô Thần','Quả Tú','Thiên Hình','Thiên Thương','Thiên Sứ','Thiên La','Địa Võng',
    'Âm Sát','Thiên Diêu','Thiên Riêu','Lưu Hà','Đẩu Quân','Quan Phủ','Quan Phù','Tử Phù','Trực Phù',
    'L.Kình Dương','L.Đà La','L.Thiên Khốc','L.Thiên Hư','L.Tang Môn','L.Bạch Hổ'
  ];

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

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderBoard(R, viewMode, selCell, showLuu) {
    let html = '';
    // Hợp nhất chế độ Bửu Đình ('buudinh') làm alias nội bộ về NAM PHÁI CHUNG ('none')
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
    const viewName = VIEW_NAMES[effectiveView] || 'NAM PHÁI CHUNG';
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

    for (let i = 0; i < 12; i++) {
      const c = R.cells[i], p = POS[i];
      const cungHanhCls = getCungHanhClass(i);
      const nguyetShow = c.nguyetHanThang;
      const ngayTag = '';

      const chinhHTML = c.chinh.map(st => {
        const brStr = BRIGHT_TAG[BRIGHT[st] !== undefined ? BRIGHT[st][i] : 2];
        const ktSign = KHAM_THIEN_GENDER[st] || '';
        const colorClass = getHanhClass(st);

        let nienBadge = '';
        if (st === nienStars.A) nienBadge = '<span class="tv-badge-nien bg-A">A</span>';
        if (st === nienStars.B) nienBadge = '<span class="tv-badge-nien bg-B">B</span>';
        if (st === nienStars.C) nienBadge = '<span class="tv-badge-nien bg-C">C</span>';
        if (st === nienStars.D) nienBadge = '<span class="tv-badge-nien bg-D">D</span>';

        let txtTu = '';
        if (showTu) {
          const tMatches = c.tuHoa.filter(th => th.star === st);
          if (tMatches.length) {
            txtTu = tMatches.map(tMatch => {
              const cls = tMatch.type === 'Lộc' ? 'txt-loc' : (tMatch.type === 'Quyền' ? 'txt-quyen' : (tMatch.type === 'Khoa' ? 'txt-khoa' : 'txt-ky'));
              return `<span class="tv-txt-tu ${cls}">(${tMatch.code})</span>`;
            }).join('');
          }
        }
        const brHTML = `<span class="tv-ds">(${brStr})</span>`;
        return `<div class="tv-star-row ${colorClass}" id="star-${i}-${st.replace(/\s+/g, '')}"><span class="tv-sname">${st}</span>${brHTML}${ktSign}${nienBadge}${txtTu}</div>`;
      }).join('');

      const phuCat = [], phuSat = [];
      c.phu.forEach(st => {
        if (isKT && !KT_KEEP.includes(st)) return;
        const ktSign = KHAM_THIEN_GENDER[st] ? `<span class="tv-kt-sign">${KHAM_THIEN_GENDER[st]}</span>` : '';
        const nBadge = (st === nienStars.C) ? '<span class="tv-badge-nien bg-C">C</span>' : '';
        let txtTu = '';
        if (showTu) {
          const tMatches = c.tuHoa.filter(th => th.star === st);
          if (tMatches.length) {
            txtTu = tMatches.map(tMatch => `<span class="tv-txt-tu ${tMatch.type === 'Khoa' ? 'txt-khoa' : 'txt-ky'}">(${tMatch.code})</span>`).join('');
          }
        }
        const safeId = `star-${i}-${st.replace(/\s+/g, '')}`;
        const bigCls = BIG_PHU.includes(st) ? 'tv-phu-big' : '';
        const hanhCls = getHanhClass(st);
        const isTH = ['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ'].includes(st) ? 'tv-phu-th' : '';
        const displayName = (isNamPhaiChung && st === 'Địa Không') ? 'Thiên Không(BĐ)' : st;
        const itemHTML = `<div class="${hanhCls} ${bigCls} ${isTH}" id="${safeId}"><span class="tv-sname">${displayName}</span>${ktSign}${nBadge}${txtTu}</div>`;

        if (SATS.includes(st)) phuSat.push(itemHTML);
        else phuCat.push(itemHTML);
      });

      if (showLuu && !isKT) {
        c.luu.forEach(st => {
          const itemHTML = `<div class="tv-phu-luu ${getHanhClass(st)}"><span class="tv-sname">${st}</span></div>`;
          if (SATS.includes(st)) phuSat.push(itemHTML);
          else phuCat.push(itemHTML);
        });
      }

      let numsHTML = '';
      if (showAll || effectiveView === 'pv_loc' || effectiveView === 'pv_ky') {
        const INF = '<span class="tv-num-inf">∞</span>', numLines = [];
        if (showAll || effectiveView === 'pv_loc') {
          R.pv.locLines[i].forEach(l => numLines.push(`<span class="tv-num-tag tv-num-loc">${l.n > 0 ? l.n : ''}${l.inf ? INF : ''}</span>`));
        }
        if ((showAll || effectiveView === 'pv_ky') && (R.pv.ky[i] > 0 || R.pv.kyInf[i])) {
          numLines.push(`<span class="tv-num-tag tv-num-ky">${R.pv.ky[i] > 0 ? R.pv.ky[i] : ''}${R.pv.kyInf[i] ? INF : ''}</span>`);
        }
        if (numLines.length) numsHTML = `<div class="tv-c-mid-nums">${numLines.join('')}</div>`;
      }

      html += `
      <div class="tv-cell${hlSet.has(i) ? ' tv-hl' : ''}${liteSet.has(i) ? ' tv-hl-lite' : ''}${(effectiveView === 'all_easy' && i === selCell) ? ' tv-hl-sel' : ''}" data-idx="${i}" style="grid-row:${p[0]}; grid-column:${p[1]};">
        <div class="tv-c-head">
          <span class="tv-c-canchi ${cungHanhCls}">${c.can[0]}.${c.chi}</span>
          <span class="tv-c-name ${c.menh ? 'tv-menh-name' : ''}">${c.cung} ${c.aStart}</span>
          <span class="tv-c-nguyet">Tháng ${nguyetShow}</span>
        </div>
        <div class="tv-c-chinh">${chinhHTML}</div>
        <div class="tv-c-phu"><div class="tv-phu-cat">${phuCat.join('')}</div><div class="tv-phu-sat">${phuSat.join('')}</div></div>
        <div class="tv-c-bottom-wrap">
          ${numsHTML}
          ${ngayTag}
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
        <div class="tv-author-badge">⭐ ${escapeHtml(R.name)}</div>
        <div class="tv-m-info">
          <div>• <b>${R.amduong}:</b> <b>${R.tuoi}</b> tuổi ÂL</div>
          <div>• <b>Giờ:</b> ${escapeHtml(R.solar.timeStr)} - Ngày <b>${R.solar.d}</b> Tháng <b>${R.solar.m}</b> Năm <b>${R.solar.y}</b> (Dương Lịch)</div>
          <div>• <b>Giờ:</b> ${R.gioChi} - Ngày <b>${R.lunar.d}</b> Tháng <b>${R.lunar.m}${R.lunar.leap ? ' (Nhuận)' : ''}</b> Năm <b>${R.namCC}</b> (Âm Lịch)</div>
          <div>• Mệnh <b>${R.napAmMenh} (${R.hanhMenhTen})</b> - Cục <b>${R.cucTen}</b></div>
          <div>• <b>${R.amDuongLyText}</b> - <b>${R.menhCucText}</b></div>
          <div>• <b>Năm xem:</b> ${R.namXemCC} (${R.nx})</div>
          <div class="tv-author-line">• Tác giả: Minh Thái Dương</div>
        </div>
      </div>
      <div class="tv-battu-box">
        <div class="tv-battu-head">
          <span>TỨ TRỤ BÁT TỰ</span><span>${R.amduong}</span>
        </div>
        <div class="tv-battu-grid">
          <div>NĂM<br><span class="tv-bt-nam">${R.namCC}</span></div>
          <div>THÁNG<br><span class="tv-bt-thang">${R.thangCC}</span></div>
          <div>NGÀY<br><span class="tv-bt-ngay">${R.ngayCC}</span></div>
          <div>GIỜ<br><span class="tv-bt-gio">${R.gioCC}</span></div>
        </div>
      </div>
      <div>
        <div class="tv-quote-box">Lá Số Được Lập Theo: ${viewName}</div>
        <div class="tv-quote-box">Mỗi người đều có suy nghĩ độc lập, tự chủ năng lực hành vi của riêng mình. Tin vào Số Mệnh, chẳng bằng không cần biết về Số Mệnh, chỉ có “sáng tạo” mới có thể đột phá được những ràng buộc của vận mệnh...<br>Vuaquaviet.com</div>
      </div>
    </div>`;
    return html;
  }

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

  function getCenterBoundaryPoint(cellIdx, B) {
    const cX_min = B[5].x + B[5].w, cX_max = B[8].x, cY_min = B[5].y + B[5].h, cY_max = B[2].y;
    switch (cellIdx) {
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

  function drawSvgOverlay(container, R, viewMode, selCell) {
    if (!container || !container.parentElement) return;
    const host = container.parentElement;
    host.querySelectorAll('svg.tv-svg-layer').forEach(el => el.remove());

    const boardRect = container.getBoundingClientRect();
    const scaleFactor = (boardRect.width / container.offsetWidth) || 1;
    const B = [];
    container.querySelectorAll('.tv-cell').forEach(el => {
      B[+el.getAttribute('data-idx')] = { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
    });
    if (!B[5] || !B[8] || !B[2]) return;

    renderTuanTrietBadges(container, R, B);

    const effectiveView = (viewMode === 'buudinh') ? 'none' : (viewMode || 'all_visual');
    if (effectiveView === 'none') return;

    const defs = `
    <defs>
      <marker id="arr-c-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="arr-c-quyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#7b1fa2"/></marker>
      <marker id="arr-c-khoa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#0044cc"/></marker>
      <marker id="arr-c-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9.5" markerHeight="9.5" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="arr-mid-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="arr-mid-quyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#7b1fa2"/></marker>
      <marker id="arr-mid-khoa" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#0044cc"/></marker>
      <marker id="arr-mid-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="arr-mid-chuyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="12" markerHeight="12" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#e65100"/></marker>
      <marker id="arr-bold-loc" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#1b9e20"/></marker>
      <marker id="arr-bold-ky" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#cc0000"/></marker>
      <marker id="arr-bold-chuyen" markerUnits="userSpaceOnUse" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="14" markerHeight="14" orient="auto"><polygon points="0 1, 9 5, 0 9" fill="#e65100"/></marker>
    </defs>`;

    let paths = '';
    const chuyenSet = new Set([...R.pv.used, ...R.pv.veh]);

    function drawCenterLine(fromIdx, toIdx, color, markerId, isDashed = false, curvature = 0.14, width = 0.65) {
      if (fromIdx === toIdx) return;
      const p0 = getCenterBoundaryPoint(fromIdx, B), p1 = getCenterBoundaryPoint(toIdx, B);
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1];
      const mx = (p0[0] + p1[0]) / 2 - vy * curvature, my = (p0[1] + p1[1]) / 2 + vx * curvature;
      const dash = isDashed ? 'stroke-dasharray="3.5,2.5"' : '';
      paths += `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="0.9" ${dash} marker-end="url(#${markerId})"/>`;
    }

    function drawInwardLine(fromIdx, toIdx, color, markerId, offsetPx = 0, isDashed = false) {
      const p0 = getCenterBoundaryPoint(fromIdx, B), p1 = getCenterBoundaryPoint(toIdx, B);
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1], len = Math.hypot(vx, vy) || 1;
      const nx = -vy / len, ny = vx / len;
      const x1 = p0[0] + nx * offsetPx, y1 = p0[1] + ny * offsetPx, x2 = p1[0] + nx * offsetPx, y2 = p1[1] + ny * offsetPx;
      const dash = isDashed ? 'stroke-dasharray="3.5,2.5"' : '';
      paths += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="1.1" stroke-opacity="0.95" ${dash} marker-end="url(#${markerId})"/>`;
    }

    function drawOutwardLine(cellIdx, starName, color, markerId, itemIdx = 0, totalInCell = 1) {
      const b = B[cellIdx];
      const starEl = container.querySelector(`#star-${cellIdx}-${starName.replace(/\s+/g, '')}`);
      const nameEl = starEl ? (starEl.querySelector('.tv-sname') || starEl) : null;

      let sx = b.x + b.w / 2, sy = b.y + b.h / 2;
      let firstCharX = sx, lastCharX = sx, topY = sy, bottomY = sy;

      if (nameEl) {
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
        x1 = firstCharX; y1 = sy + shift; x2 = b.x - OUT_DIST; y2 = y1;
      } else if ([9, 10].includes(cellIdx)) {
        x1 = lastCharX; y1 = sy + shift; x2 = b.x + b.w + OUT_DIST; y2 = y1;
      } else if ([5, 6, 7, 8].includes(cellIdx)) {
        x1 = sx + shift; y1 = topY; x2 = x1; y2 = b.y - OUT_DIST;
      } else {
        x1 = sx + shift; y1 = bottomY; x2 = x1; y2 = b.y + b.h + OUT_DIST;
      }

      paths += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="1.15" stroke-opacity="0.95" marker-end="url(#${markerId})"/>`;
    }

    const cMap = { 'Lộc': '#1b9e20', 'Quyền': '#7b1fa2', 'Khoa': '#0044cc', 'Kỵ': '#cc0000' };
    const mMap = { 'Lộc': 'arr-c-loc', 'Quyền': 'arr-c-quyen', 'Khoa': 'arr-c-khoa', 'Kỵ': 'arr-c-ky' };
    const mMidMap = { 'Lộc': 'arr-mid-loc', 'Quyền': 'arr-mid-quyen', 'Khoa': 'arr-mid-khoa', 'Kỵ': 'arr-mid-ky' };

    if (effectiveView === 'all_visual' || effectiveView === 'all_easy') {
      R.cells.forEach(c => {
        c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      });
      for (let pair = 0; pair < 6; pair++) {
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
      for (let i = 0; i < 12; i++) {
        const dest = R.pv.K[i];
        if (dest === i || dest === (i + 6) % 12) continue;
        if (chuyenSet.has(i)) drawCenterLine(i, dest, '#e65100', 'arr-mid-chuyen', true, 0.14, 1.15);
        else drawCenterLine(i, dest, '#cc0000', 'arr-c-ky', false, 0.14, 0.7);
      }
    } else if (effectiveView === 'khamthien') {
      R.cells.forEach(c => {
        c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      });
      for (let pair = 0; pair < 6; pair++) {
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
    } else if (effectiveView === 'phi') {
      const c = R.cells[selCell];
      c.tuHoa.forEach((th, idx) => drawOutwardLine(c.idx, th.star, cMap[th.type], mMidMap[th.type], idx, c.tuHoa.length));
      c.huongTam.forEach((ht, idx) => drawInwardLine(c.idx, (c.idx + 6) % 12, cMap[ht.type], mMidMap[ht.type], (idx - (c.huongTam.length - 1) / 2) * 3.5, false));
      for (let k = 0; k < 4; k++) {
        const dest = c.phi[k].to;
        if (dest === selCell || dest === (selCell + 6) % 12) continue;
        drawCenterLine(selCell, dest, cMap[c.phi[k].type], mMap[c.phi[k].type], k === 3, 0.14, 0.85);
      }
    } else if (effectiveView === 'pv_loc') {
      for (let i = 0; i < 12; i++) drawCenterLine(i, R.pv.Ldest[i + 1], '#1b9e20', 'arr-bold-loc', false, 0.14, 1.8);
      R.pv.used.forEach(u => { if (R.pv.K[u] !== u) drawCenterLine(u, R.pv.K[u], '#e65100', 'arr-bold-chuyen', true, -0.14, 1.8); });
    } else if (effectiveView === 'pv_ky') {
      for (let i = 0; i < 12; i++) { if (R.pv.K[i] !== i) drawCenterLine(i, R.pv.K[i], '#cc0000', 'arr-bold-ky', R.pv.veh.includes(i), 0.14, 1.8); }
    }

    const dx = container.offsetLeft + container.clientLeft, dy = container.offsetTop + container.clientTop;
    const SW = host.offsetWidth, SH = container.offsetTop + container.offsetHeight + 20;
    host.insertAdjacentHTML('beforeend',
      `<svg class="tv-svg-layer" width="${SW}" height="${SH}" viewBox="0 0 ${SW} ${SH}" style="position:absolute; left:0; top:0; pointer-events:none; z-index:10; overflow:visible">${defs}<g transform="translate(${dx},${dy})">${paths}</g></svg>`
    );
  }

  const api = {
    renderBoard,
    renderTuanTrietBadges,
    drawSvgOverlay,
    solar2lunar,
    lunar2solar,
    getHanhClass,
    getCungHanhClass,
    escapeHtml
  };

  global.DoSoBoardUI = api;
  if (typeof document !== 'undefined' && typeof Event !== 'undefined') {
    try {
      document.dispatchEvent(new Event('vqv:doso-board-ready'));
    } catch (e) {}
  }
})(typeof window !== 'undefined' ? window : globalThis);
