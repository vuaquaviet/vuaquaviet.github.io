/* ==========================================================================
 * Three-School Decoder & Signal Catalog (Zero-DOM Dual UMD / ESM Module)
 *
 * Shared Single Source of Truth for:
 *   - worker/_lib/four_school_detail_helper.js (Node / Cloudflare Worker ESM)
 *   - vuaquaviet/do-so-12-cung.html (<script src="/js/three_school_decoder.js">)
 *
 * Strictly 3 schools:
 *   1. khamThien     -> Khâm Thiên
 *   2. phiTinh       -> Phi tinh Lương Phái
 *   3. namPhaiChung  -> NAM PHÁI CHUNG (Nam Phái + Hiện Đại + Ứng Dụng Bửu Đình)
 *
 * Non-overflowing 26-bit Signal Mask & 21-bit ĐV Score Mask + Rule U3 Polarity Guard.
 * Zero DOM dependencies, zero external libraries, strict Vietnamese prose hygiene.
 * ========================================================================== */

(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.VQVThreeSchoolDecoder = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  // =========================================================================
  // 1. Canonical 3-School Taxonomy
  // =========================================================================
  var SCHOOL_DEFS = Object.freeze([
    Object.freeze({
      schoolKey: 'khamThien',
      schoolLabel: 'Khâm Thiên',
      shortLabel: 'Khâm Thiên',
      basis: 'Tứ Hóa Năm Sinh, Tự Hóa Hướng Tâm so với Tự Hóa Ly Tâm, Lai Nhân cung, Âm Dương tinh và Nhất Lục Cộng Tông'
    }),
    Object.freeze({
      schoolKey: 'phiTinh',
      schoolLabel: 'Phi tinh Lương Phái',
      shortLabel: 'Phi tinh',
      basis: 'Đường bay Phi Tứ Hóa 4 chiều giữa cung nội tại, đối ngoại, Đại vận và Lưu niên, Song Kỵ / Tam Kỵ xung chiếu'
    }),
    Object.freeze({
      schoolKey: 'namPhaiChung',
      schoolLabel: 'NAM PHÁI CHUNG',
      shortLabel: 'NAM PHÁI CHUNG',
      basis: 'Tổng hợp Tử Vi Nam Phái (Miếu/Hãm, TPTC, Lục Cát/Sát, Cứu Giải), Tử Vi Hiện Đại (Thương Sứ/Bệnh Phù) và Ứng Dụng Bửu Đình (Tuần/Triệt, Can Chi Lưu tinh)'
    })
  ]);

  var SCHOOL_BY_KEY = Object.freeze({
    khamThien: SCHOOL_DEFS[0],
    phiTinh: SCHOOL_DEFS[1],
    namPhaiChung: SCHOOL_DEFS[2]
  });

  function resolveSchoolKey(key) {
    if (key === 'khamThien' || key === 'phiTinh' || key === 'namPhaiChung') return key;
    if (key === 'phiHoa') return 'phiTinh';
    return 'namPhaiChung';
  }

  // =========================================================================
  // 2. Strict Vietnamese Prose Hygiene Sanitizer
  // =========================================================================
  var FAST_CLEAN_CS_RE = /(?:[<>]|\.\.|…|--|\s{2,}|\s[.,;:!?]|\((?:Ngã|Tha)\)|(?:Ngã|Tha)\s+cung|(?:^|[^A-Za-z0-9\u00C0-\u1EF9])[ABCD]\s+(?:Lộc|Quyền|Khoa|Kỵ)|ĐV\s+(?:Lộc|Quyền|Khoa|Kỵ))/;
  var FAST_CLEAN_CI_RE = /(?:đương\s*số|người\s*xem|chủ\s*mệnh|phụ\s*tinh|thực\s*dụng|minh\s*quân|\b(?:undefined|nan|null)\b|\b(?:ty_phu|dai_phu|phu_quy|kha_gia|trung_binh|can_than|kho_khan|tho_cao|y_to|tich_luy|than_trong|lam_chu|dau_tu|chuyen_mon|tu_do_ky_thuat|tu_hanh)\b|owner|employee)/i;

  function cleanThreeSchoolProse(str) {
    if (str === null || str === undefined) return '';
    var s = String(str);
    if (!FAST_CLEAN_CS_RE.test(s) && !FAST_CLEAN_CI_RE.test(s)) return s.trim();
    return s
      .replace(/<\/?[a-z][^>]*>/gi, '')
      .replace(/[<>]/g, '')
      .replace(/đương\s*số/gi, 'chủ lá số')
      .replace(/người\s*xem/gi, 'bạn')
      .replace(/Sao\s+chủ\s+mệnh/gi, 'Sao bản mệnh')
      .replace(/chủ\s*mệnh/gi, 'bản thân')
      .replace(/phụ\s*tinh/gi, 'trung bàng tinh')
      .replace(/thực\s*dụng/gi, 'thực tế')
      .replace(/minh\s*quân/gi, 'lãnh đạo sáng suốt')
      .replace(/\bundefined\b/gi, 'chưa xác định')
      .replace(/\bNaN\b/gi, '0')
      .replace(/\bnull\b/gi, 'chưa ghi nhận')
      .replace(/\((?:Ngã|Tha)\)/g, '')
      .replace(/(?<![\p{L}\p{N}])Ngã\s+cung(?![\p{L}\p{N}])/gu, 'nhóm cung nội tại')
      .replace(/(?<![\p{L}\p{N}])Tha\s+cung(?![\p{L}\p{N}])/gu, 'nhóm cung đối ngoại')
      .replace(/(?<![\p{L}\p{N}])([ABCD])\s+(Lộc|Quyền|Khoa|Kỵ)(?![\p{L}\p{N}])/gu, 'Hóa $2')
      .replace(/ĐV\s+(Lộc|Quyền|Khoa|Kỵ)\s*\([^)]+\)\s*(?:→|->)\s*Đại/gu, 'Đại vận phi Hóa $1 tác động trục lớn')
      .replace(/\b(?:ty_phu|dai_phu|phu_quy|kha_gia|trung_binh|can_than|kho_khan|tho_cao|y_to|tich_luy|than_trong|lam_chu|dau_tu|chuyen_mon|tu_do_ky_thuat|tu_hanh)\b/gi, '')
      .replace(/(?<![\p{L}])(?:owner|employee)(?![\p{L}])/gi, '')
      .replace(/([^\s.!?…])…\)/g, '$1)')
      .replace(/([\p{L}\p{N}])…(?=\s|$|[.,;:!?])/gu, '$1.')
      .replace(/(^|[\s:(])--($|[\s:.)%/,])/g, '$1—$2')
      .replace(/^--$/g, '—')
      .replace(/--+/g, '—')
      .replace(/\s{2,}/g, ' ')
      .replace(/\s+([.,;:!?])/g, '$1')
      .replace(/([^\s.])\.\.(?!\.)/g, '$1.')
      .trim();
  }

  function clamp598(n) {
    var v = Number(n);
    if (!Number.isFinite(v)) return 50;
    return Math.max(5, Math.min(98, Math.round(v)));
  }

  function verdictFromScore(scorePct) {
    var s = clamp598(scorePct);
    if (s >= 64) return { verdict: 'good', verdictText: 'Tốt' };
    if (s >= 46) return { verdict: 'mid', verdictText: 'Hai chiều' };
    return { verdict: 'warn', verdictText: 'Xấu / Lưu ý' };
  }

  function capCompactPhrase(str, maxLen) {
    var limit = maxLen || 48;
    var s = cleanThreeSchoolProse(str);
    if (!s || s.length <= limit) return s;
    var sub = s.slice(0, limit).trim();
    var lastSep = Math.max(sub.lastIndexOf('; '), sub.lastIndexOf(', '), sub.lastIndexOf(' '));
    if (lastSep >= Math.floor(limit * 0.45)) {
      sub = sub.slice(0, lastSep).trim();
    }
    sub = sub.replace(/[,;:\-–/(]+$/g, '').trim();
    var openCount = (sub.match(/\(/g) || []).length;
    var closeCount = (sub.match(/\)/g) || []).length;
    if (openCount > closeCount) {
      sub = sub.replace(/\s*\([^)]*$/, '').replace(/[,;:\-–/(]+$/g, '').trim();
    }
    return sub || s.slice(0, limit).trim();
  }

  function capCompactListText(items, sep, maxLen) {
    var joiner = sep !== undefined ? sep : ', ';
    var limit = maxLen || 48;
    var arr = (Array.isArray(items) ? items : [items])
      .map(function (x) { return cleanThreeSchoolProse(x); })
      .filter(Boolean);
    if (!arr.length) return '';
    var picked = [];
    for (var i = 0; i < arr.length; i++) {
      var candidate = picked.length ? (picked.join(joiner) + joiner + arr[i]) : arr[i];
      if (candidate.length <= limit) {
        picked.push(arr[i]);
      } else {
        break;
      }
    }
    if (!picked.length) return capCompactPhrase(arr[0], limit);
    return picked.join(joiner);
  }

  function fitCompactSentence(eventStr, starsStr, maxLen) {
    var limit = maxLen || 95;
    var ev = cleanThreeSchoolProse(eventStr);
    var st = cleanThreeSchoolProse(starsStr);
    if (!st) return ev + '.';
    var full = ev + ' (' + st + ').';
    if (full.length <= limit) return full;
    var avail = limit - ev.length - 4;
    if (avail >= 12) {
      var shortSt = capCompactListText(st.split(/\s*[;,]\s*/), ', ', avail);
      if (shortSt) return ev + ' (' + shortSt + ').';
    }
    return ev + '.';
  }

  function enforceCompactYearBudget(schoolFindings, goodEvents, badEvents, maxTotalChars) {
    var limit = maxTotalChars || 920;
    function measure() {
      var total = 0;
      for (var i = 0; i < schoolFindings.length; i++) {
        total += (schoolFindings[i].goodText || '').length + (schoolFindings[i].badText || '').length;
      }
      for (var g = 0; g < goodEvents.length; g++) {
        total += (goodEvents[g].event || '').length + (goodEvents[g].stars || '').length;
      }
      for (var b = 0; b < badEvents.length; b++) {
        total += (badEvents[b].event || '').length + (badEvents[b].stars || '').length;
      }
      return total;
    }
    var total = measure();
    if (total <= limit) return;
    var allEvs = goodEvents.slice(1).concat(badEvents.slice(1), goodEvents.slice(0, 1), badEvents.slice(0, 1));
    for (var pass = 0; pass < 2 && total > limit; pass++) {
      var targetStarCap = pass === 0 ? 44 : 26;
      for (var i = 0; i < allEvs.length && total > limit; i++) {
        var evObj = allEvs[i];
        if (!evObj || !evObj.stars || evObj.stars.length <= targetStarCap) continue;
        var nextStars = capCompactListText(evObj.stars.split(/\s*[;,]\s*/), ', ', targetStarCap);
        if (nextStars && nextStars.length < evObj.stars.length) {
          total -= (evObj.stars.length - nextStars.length);
          evObj.stars = nextStars;
        }
      }
    }
    if (total > limit && goodEvents.length > 1) {
      var rmG = goodEvents.pop();
      total -= (rmG.event || '').length + (rmG.stars || '').length;
    }
    if (total > limit && badEvents.length > 1) {
      var rmB = badEvents.pop();
      total -= (rmB.event || '').length + (rmB.stars || '').length;
    }
  }

  // =========================================================================
  // 3. Domain Event Templates (12 Palaces + 6 Topics, Full & Compact)
  // =========================================================================
  var DOMAIN_EVENT_TEMPLATES = Object.freeze({
    'Mệnh': {
      label: 'Bản Mệnh',
      good: {
        songLoc: 'Tinh thần phấn chấn, tài lộc và cơ hội phát triển bản thân cùng mở rộng rõ rệt',
        quyenLuc: 'Nâng cao uy tín cá nhân, tự tin nắm quyền quyết định và khẳng định vị thế',
        khoaRescue: 'Gặp quý nhân nâng đỡ đúng lúc, sáng suốt vượt qua thử thách và giữ bình an',
        lucCat: 'Có bạn đồng hành và cộng sự đắc lực, học hỏi nhanh và triển khai kế hoạch trôi chảy',
        daoHongHy: 'Nhân duyên hài hòa, ngoại giao khéo léo, dễ đón tin vui cá nhân và gia đạo',
        thienMa: 'Năng động bứt phá, thuận lợi di chuyển, đổi mới môi trường hoặc đi công tác xa',
        phiCat: 'Nhận được nguồn lực trợ vận trực tiếp giúp bản mệnh thông suốt và tăng đà tiến thủ',
        tuHoaCat: 'Nội lực bản mệnh được kích hoạt đúng thời điểm, dễ tạo dấu ấn bền vững',
        luuCat: 'Vận khí năm hanh thông, thuận lợi khởi sự kế hoạch mới và củng cố sức khỏe',
        binhHoa: 'Nền tảng bản mệnh giữ nhịp ổn định, phù hợp tích lũy nội lực và hoàn thiện kỹ năng'
      },
      bad: {
        khongKiep: 'Dễ gặp biến động đột ngột ngoài dự tính, hao tâm tổn sức nếu quyết định vội vàng',
        kinhDaHoaLinh: 'Áp lực tinh thần cao, dễ nóng nảy va chạm hoặc gặp trở ngại bất ngờ trong hành động',
        hoaKy: 'Dễ vướng thị phi hiểu lầm, suy nghĩ lo âu nhiều hoặc trắc trở kế hoạch đã định',
        hinhHoQuanPhu: 'Cẩn trọng va chạm pháp lý, tranh chấp giấy tờ hoặc rủi ro chấn thương ngoại cảnh',
        tangKhocHu: 'Tâm trạng dễ nặng nề, thiếu ngủ, lo lắng chuyện gia đình hoặc suy giảm sinh lực',
        daiTieuHao: 'Dễ hao tốn tiền bạc lẫn sức lực cho những việc phát sinh ngoài kế hoạch',
        tuanTriet: 'Giai đoạn đầu dễ chậm mở vận, cần kiên trì tháo gỡ vướng mắc từng bước',
        phiKy: 'Áp lực từ hoàn cảnh bên ngoài dội thẳng về bản mệnh, dễ gặp cản trở hoặc thị phi',
        tuHoaKy: 'Tự tạo áp lực hoặc dễ bỏ lỡ cơ hội do do dự, thiếu nhất quán trong lựa chọn',
        luuHung: 'Nhịp vận năm có lực cản, cần tránh mạo hiểm, giữ gìn sức khỏe và lời ăn tiếng nói',
        thanTrong: 'Không có xung phá quá nặng nhưng cần giữ kỷ luật sinh hoạt và tránh chủ quan'
      }
    },
    'Phụ Mẫu': {
      label: 'Phụ Mẫu',
      good: {
        songLoc: 'Gia đình song thân dồi dào tài lực, dễ nhận hỗ trợ vật chất hoặc lộc từ bậc bề trên',
        quyenLuc: 'Được cấp trên hoặc người lớn tuổi tín nhiệm, nâng đỡ rõ rệt trong học tập và công việc',
        khoaRescue: 'Thuận lợi thi cử, bằng cấp, hồ sơ hành chính và hóa giải hiểu lầm với người lớn',
        lucCat: 'Hòa khí với cha mẹ và tiền bối êm ấm, nhận nhiều chỉ dẫn giá trị từ thầy cô, lãnh đạo',
        daoHongHy: 'Gia đình bề trên đón tin vui, không khí đầm ấm và gắn kết thế hệ',
        thienMa: 'Có dịp đi xa học tập, thuyên chuyển tích cực hoặc gia đình có tin vui nơi phương xa',
        phiCat: 'Nguồn phúc ấm và sự hậu thuẫn từ gia đình, cấp trên chiếu rọi trực tiếp',
        tuHoaCat: 'Mối liên kết gia phong bền chặt, thuận lợi kế thừa uy tín hoặc nghề nghiệp gia đình',
        luuCat: 'Hồ sơ giấy tờ, thủ tục hành chính và quan hệ với người lớn tuổi trong năm thuận lợi',
        binhHoa: 'Tình cảm với cha mẹ và cấp trên giữ mức ôn hòa, ổn định'
      },
      bad: {
        khongKiep: 'Dễ có thay đổi đột ngột liên quan đến sức khỏe người thân bề trên hoặc môi trường học tập',
        kinhDaHoaLinh: 'Dễ bất đồng quan điểm gay gắt với cha mẹ hoặc căng thẳng áp lực từ cấp trên',
        hoaKy: 'Hiểu lầm trong giao tiếp với bề trên hoặc vướng mắc giấy tờ, bằng cấp, thủ tục',
        hinhHoQuanPhu: 'Đề phòng vấn đề sức khỏe xương khớp, mổ xẻ ở bậc lớn tuổi hoặc tranh chấp pháp lý giấy tờ',
        tangKhocHu: 'Dễ lo âu nhiều về sức khỏe, tinh thần của cha mẹ và người lớn tuổi trong nhà',
        daiTieuHao: 'Phát sinh chi phí phụng dưỡng, hỗ trợ gia đình hoặc tốn kém cho hồ sơ, học hành',
        tuanTriet: 'Khoảng cách giao tiếp thế hệ hoặc sự nâng đỡ từ cấp trên chậm phát huy tác dụng',
        phiKy: 'Áp lực từ cấp trên hoặc nỗi lo gia đình dồn về, cần nhẫn nại và minh bạch giấy tờ',
        tuHoaKy: 'Dễ tự thu mình trước góp ý của bề trên, dễ làm gián đoạn cơ hội được nâng đỡ',
        luuHung: 'Năm cần quan tâm khám sức khỏe định kỳ cho cha mẹ và cẩn trọng chữ ký, văn bản',
        thanTrong: 'Giữ lễ nghĩa, lắng nghe nhiều hơn để duy trì hòa khí với gia đình và lãnh đạo'
      }
    },
    'Phúc Đức': {
      label: 'Phúc Đức',
      good: {
        songLoc: 'Phúc ấm dồi dào, tâm lý thư thái, dễ gặp may mắn bất ngờ trong những lúc khó khăn',
        quyenLuc: 'Tinh thần vững vàng, nghị lực cao, biết định hướng giá trị sống rõ ràng và bền bỉ',
        khoaRescue: 'Nhờ phúc đức và cách sống thiện lành mà biến nguy thành an, hóa giải tai ách nhẹ nhàng',
        lucCat: 'Được dòng họ, người thân tinh thần hỗ trợ, đầu óc sáng suốt và hưởng thụ đời sống tốt',
        daoHongHy: 'Đời sống tinh thần phong phú, nhiều niềm vui sum họp họ hàng và bình an nội tâm',
        thienMa: 'Thuận lợi du lịch, hành hương, mở mang tri thức tinh thần hoặc cải thiện mồ mả gia tộc',
        phiCat: 'Phúc phần tổ tiên trợ lực mạnh mẽ, giúp nhiều việc tưởng khó lại hanh thông bất ngờ',
        tuHoaCat: 'Tâm thế an nhiên, biết buông bỏ phiền muộn và thu hút nhân duyên lành về lâu dài',
        luuCat: 'Năm có tinh thần nhẹ nhõm, dễ gặp cơ duyên may mắn giúp gỡ rối việc tồn đọng',
        binhHoa: 'Nội tâm ổn định, ít dao động cực đoan, phù hợp bồi dưỡng tinh thần và làm việc thiện'
      },
      bad: {
        khongKiep: 'Tâm trí dễ bất ổn, hay suy nghĩ quá nhiều hoặc gặp biến động tinh thần bất ngờ',
        kinhDaHoaLinh: 'Nội tâm hay bứt rứt, nóng ruột, khó thả lỏng hoặc dễ bất hòa trong họ hàng',
        hoaKy: 'Dễ vướng ưu tư kéo dài, đa nghi, khó ngủ sâu hoặc trăn trở chuyện gia tộc',
        hinhHoQuanPhu: 'Áp lực tinh thần nặng, cần chú ý chuyện mồ mả, thờ tự và tránh tranh chấp trong họ',
        tangKhocHu: 'Dễ buồn phiền nội tâm, nhạy cảm thái quá hoặc lo lắng tin buồn trong họ hàng',
        daiTieuHao: 'Dễ tiêu hao tâm sức và tài chính cho các việc họ hàng hoặc giải tỏa căng thẳng',
        tuanTriet: 'Phúc phần trợ lực chậm phát huy ngay, cần tự lực rèn luyện bản lĩnh tinh thần',
        phiKy: 'Nỗi lo từ công việc hay tiền bạc tác động ngược làm hao tổn sự bình yên nội tâm',
        tuHoaKy: 'Dễ tự dằn vặt, suy diễn tiêu cực khiến tinh thần mệt mỏi dù sự việc chưa quá lớn',
        luuHung: 'Năm cần ưu tiên nghỉ ngơi, cân bằng cảm xúc, tránh ôm đồm lo toan quá sức',
        thanTrong: 'Nên duy trì thói quen tĩnh tâm và chia sẻ với người thân để giữ vững tinh thần'
      }
    },
    'Điền Trạch': {
      label: 'Điền Trạch',
      good: {
        songLoc: 'Thuận lợi mua bán bất động sản sinh lời, gia tăng cơ ngơi hoặc thu tiền cho thuê nhà đất',
        quyenLuc: 'Nắm quyền sở hữu tài sản giá trị lớn, mở rộng mặt bằng kinh doanh hoặc nâng cấp nhà cửa khang trang',
        khoaRescue: 'Giấy tờ sổ đỏ, pháp lý nhà đất minh bạch, được người am hiểu giúp thẩm định chuẩn xác',
        lucCat: 'Có người thân hoặc đối tác cùng góp vốn mua nhà đất, hàng xóm văn minh và gia đạo yên ấm',
        daoHongHy: 'Không gian sống đẹp đẽ, gia đình có hỷ sự tân gia, sửa sang tổ ấm thêm ấm cúng',
        thienMa: 'Thuận lợi chuyển chỗ ở sang vị trí tốt hơn hoặc đầu tư bất động sản gắn với trục giao thương',
        phiCat: 'Tài sản cố định sinh giá trị tốt, dễ tụ tài lâu dài qua nhà cửa và đất đai',
        tuHoaCat: 'Ý định an cư lạc nghiệp được củng cố vững chắc, dễ giữ chặt tài sản tích lũy',
        luuCat: 'Năm thuận lợi giao dịch, sang tên, sửa chữa nhà ở hoặc tìm được mặt bằng ưng ý',
        binhHoa: 'Môi trường sống và tài sản nhà đất giữ ổn định, phù hợp bảo toàn cơ ngơi hiện có'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần thuận vay ngân hàng mua nhà đất nếu giữ tốt dòng vốn; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới dễ kẹt thanh khoản hoặc phát sinh tranh chấp',
        kinhDaHoaLinh: 'Môi trường quanh nhà dễ ồn ào, va chạm láng giềng hoặc trục trặc thiết bị, điện nước trong nhà',
        hoaKy: 'Vướng mắc thủ tục sang tên, giấy tờ quy hoạch hoặc bất đồng nội bộ về tài sản nhà đất',
        hinhHoQuanPhu: 'Đề phòng tranh chấp ranh giới, hợp đồng thuê mua bất động sản hoặc phạt vi phạm xây dựng',
        tangKhocHu: 'Gia đạo dễ có chuyện lo âu, không khí trong nhà trầm lắng hoặc nhà cửa ẩm thấp xuống cấp',
        daiTieuHao: 'Chi phí cải tạo, sửa chữa hoặc trả lãi vay nhà đất tăng cao gây hụt dòng tiền',
        tuanTriet: 'Giao dịch bất động sản dễ bị kéo dài thời gian chốt kèo, chậm ra hàng hoặc chậm bàn giao',
        phiKy: 'Áp lực tài chính hoặc tranh chấp pháp lý tác động trực tiếp đến bất động sản đang nắm giữ',
        tuHoaKy: 'Dễ bán hớ hoặc vội vàng đổi chỗ ở khi chưa khảo sát kỹ hạ tầng và pháp lý',
        luuHung: 'Năm hạn chế vay mượn quá sức để lướt sóng đất đai; kiểm tra thật kỹ giấy tờ trước khi ký',
        thanTrong: 'Ưu tiên giữ nguyên hiện trạng tài sản, rà soát kỹ bảo trì nhà ở và điều khoản hợp đồng'
      }
    },
    'Quan Lộc': {
      label: 'Quan Lộc',
      good: {
        songLoc: 'Công việc mang lại thu nhập cao, thuận lợi mở rộng dự án, ký kết hợp đồng và đạt doanh số tốt',
        quyenLuc: 'Thăng tiến chức vụ, được trao quyền điều hành, khẳng định uy tín lãnh đạo và chuyên môn',
        khoaRescue: 'Ghi điểm nhờ năng lực chuyên môn, vượt qua kỳ đánh giá, thi tuyển hoặc xử lý khủng hoảng êm đẹp',
        lucCat: 'Có đồng đội và cấp trên hỗ trợ hết mình, thuận lợi xây dựng đội ngũ hoặc mở rộng quy mô nghề nghiệp',
        daoHongHy: 'Môi trường làm việc hài hòa, thuận lợi ngành nghề sáng tạo, dịch vụ và quan hệ đối ngoại',
        thienMa: 'Bứt phá qua công tác xa, chuyển đổi vị trí tốt hơn hoặc mở rộng thị trường mới',
        phiCat: 'Con đường công danh nhận luồng sinh khí mới, dễ được cất nhắc hoặc hợp tác dự án lớn',
        tuHoaCat: 'Tập trung chuyên sâu vào thế mạnh nghề nghiệp giúp tạo dựng vị thế vững chắc dài lâu',
        luuCat: 'Năm thuận lợi ứng tuyển, thăng hạng, ra mắt sản phẩm hoặc mở rộng quy mô công việc',
        binhHoa: 'Nhịp độ công việc ổn định, phù hợp tích lũy kinh nghiệm và hoàn thiện quy trình chuyên môn'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần làm ban đầu vất vả, phải đổ mồ hôi mới bền; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới biến động mạnh hoặc dễ sai quy chế, làm liều',
        kinhDaHoaLinh: 'Áp lực tiến độ nặng nề, cạnh tranh khốc liệt và dễ xung đột quan điểm nơi công sở',
        hoaKy: 'Dễ vướng thị phi nghề nghiệp, bị hiểu lầm công sức hoặc trục trặc khâu báo cáo, giấy tờ',
        hinhHoQuanPhu: 'Cẩn trọng quy định pháp chế, hợp đồng lao động, thanh tra kiểm toán hoặc kỷ luật nội bộ',
        tangKhocHu: 'Dễ nản chí, kiệt sức vì áp lực thành tích hoặc lo âu trước thay đổi cơ cấu',
        daiTieuHao: 'Làm nhiều nhưng thành quả thu về chưa tương xứng, tốn kém chi phí vận hành công việc',
        tuanTriet: 'Giai đoạn chuyển giao nghề nghiệp chậm nhịp, cần kiên trì chờ thời cơ chín muồi',
        phiKy: 'Trách nhiệm nặng hoặc sự cố từ đối tác dội về làm gián đoạn kế hoạch thăng tiến',
        tuHoaKy: 'Dễ tự thay đổi hướng đi quá sớm hoặc bất mãn công việc dẫn đến bỏ lỡ thành quả',
        luuHung: 'Năm nên tập trung làm chắc phần việc hiện tại, tránh nhảy việc cảm tính hoặc đối đầu trực diện',
        thanTrong: 'Giữ kỷ luật hồ sơ, minh bạch quy trình làm việc để phòng ngừa sai sót nhỏ'
      }
    },
    'Nô Bộc': {
      label: 'Nô Bộc',
      good: {
        songLoc: 'Bạn bè, đối tác và tệp khách hàng mang lại nhiều cơ hội làm ăn và nguồn thu thực chất',
        quyenLuc: 'Quy tụ được nhân sự giỏi, đồng nghiệp nể trọng và kết nối mạng lưới quan hệ chất lượng cao',
        khoaRescue: 'Gặp bạn tốt, đồng nghiệp chân thành sẵn sàng chia sẻ kinh nghiệm và cứu giúp lúc cần',
        lucCat: 'Đội ngũ cộng sự đồng lòng, mở rộng được nhiều mối quan hệ xã hội hữu ích cho sự nghiệp',
        daoHongHy: 'Giao tiếp xã giao duyên dáng, được nhiều người yêu mến và dễ kết bạn tâm đầu ý hợp',
        thienMa: 'Kết nối bạn bè, khách hàng đa vùng miền hoặc hợp tác giao thương xuyên khu vực thuận lợi',
        phiCat: 'Các mối quan hệ hợp tác chuyển hóa thành lợi ích cụ thể cho bản thân và công việc',
        tuHoaCat: 'Biết chọn bạn mà chơi, xây dựng được cộng đồng gắn bó trung thành và minh bạch',
        luuCat: 'Năm dễ kết nạp nhân sự tốt, mở rộng tệp khách hàng hoặc tái kết nối quý nhân cũ',
        binhHoa: 'Quan hệ bạn bè, đồng nghiệp giữ mức hòa nhã, ít phát sinh va chạm phức tạp'
      },
      bad: {
        khongKiep: 'Đề phòng bạn bè hoặc đối tác thất hứa, thay đổi bất ngờ khiến bản thân gánh phần thiệt',
        kinhDaHoaLinh: 'Dễ va chạm lợi ích, tranh cãi với đồng nghiệp, nhân viên hoặc gặp khách hàng khó tính',
        hoaKy: 'Dễ vướng thị phi lời nói trong tập thể, bị đố kỵ sau lưng hoặc hiểu lầm với cộng sự',
        hinhHoQuanPhu: 'Cẩn trọng tranh chấp hợp đồng hợp tác, bảo lãnh vay mượn cho bạn bè hoặc sai sót nhân sự',
        tangKhocHu: 'Dễ thất vọng về lòng người, thiếu sự chia sẻ thực lòng từ bạn bè xung quanh',
        daiTieuHao: 'Dễ tốn tiền bạc cho giao tế xã hội vô bổ hoặc bị cộng sự làm hao hụt ngân sách',
        tuanTriet: 'Khó tìm được nhân sự ưng ý ngay từ đầu, mạng lưới quan hệ cần thời gian sàng lọc',
        phiKy: 'Rắc rối từ bạn bè, cấp dưới hoặc khách hàng truyền thẳng áp lực sang cho bản thân',
        tuHoaKy: 'Dễ cả tin hoặc quá khắt khe làm rạn nứt mối quan hệ hợp tác đang tốt',
        luuHung: 'Năm hạn chế hùn hạp góp vốn mạo hiểm, không đứng tên bảo lãnh tài chính cho người khác',
        thanTrong: 'Phân định rạch ròi quyền lợi và trách nhiệm bằng văn bản khi làm việc cùng đối tác'
      }
    },
    'Thiên Di': {
      label: 'Thiên Di',
      good: {
        songLoc: 'Ra ngoài gặp nhiều cơ hội kiếm tiền, xuất ngoại hoặc hợp tác thị trường xa sinh lợi tốt',
        quyenLuc: 'Tạo dựng uy tín nổi bật khi bước ra xã hội, dễ làm chủ tình huống ở môi trường mới',
        khoaRescue: 'Ra ngoài gặp quý nhân chỉ đường, đi xa bình an và xử lý khéo léo mọi tình huống phát sinh',
        lucCat: 'Được bạn bè phương xa và đối tác bên ngoài nâng đỡ, mở rộng tầm nhìn và vị thế',
        daoHongHy: 'Duyên ngoại giao tốt, đi xa dễ gặp nhân duyên đẹp và được nhiều người thiện cảm',
        thienMa: 'Đi lại, công tác, du học hay định cư phương xa đều hanh thông và đạt kết quả rõ nét',
        phiCat: 'Cơ hội bên ngoài xã hội chủ động tìm đến, càng năng động giao lưu càng gặt hái thành quả',
        tuHoaCat: 'Khả năng thích ứng linh hoạt giúp tỏa sáng rõ rệt khi rời khỏi vùng an toàn quen thuộc',
        luuCat: 'Năm thuận lợi di chuyển, mở chi nhánh, đi xa học hỏi hoặc mở rộng giao thương',
        binhHoa: 'Hoạt động đối ngoại và di chuyển trong năm êm đẹp, ít trở ngại bất ngờ'
      },
      bad: {
        khongKiep: 'Đi xa dễ gặp sự cố đột xuất, thay đổi lịch trình hoặc hao tốn ngoài dự kiến nơi đất khách',
        kinhDaHoaLinh: 'Cẩn trọng va chạm giao thông, xích mích với người lạ hoặc áp lực cạnh tranh bên ngoài',
        hoaKy: 'Ra ngoài dễ gặp hiểu lầm, thị phi xã hội hoặc trục trặc thủ tục xuất nhập cảnh, giấy tờ đi lại',
        hinhHoQuanPhu: 'Đề phòng vi phạm luật giao thông, phạt hành chính hoặc tranh chấp khi giao dịch bên ngoài',
        tangKhocHu: 'Đi xa dễ cảm thấy cô đơn, mệt mỏi tinh thần hoặc nhớ nhà, khó thích nghi ngay',
        daiTieuHao: 'Chi phí đi lại, giao lưu xã hội và di chuyển tăng mạnh so với dự toán',
        tuanTriet: 'Kế hoạch xuất ngoại, chuyển chỗ làm hoặc mở thị trường xa dễ bị trì hoãn bước đầu',
        phiKy: 'Áp lực từ môi trường xã hội bên ngoài tác động mạnh về gia đạo và tâm lý',
        tuHoaKy: 'Dễ hành xử thiếu kiềm chế khi giao tiếp bên ngoài, vô tình làm mất cơ hội quý',
        luuHung: 'Năm chú trọng an toàn di chuyển, giữ bình tĩnh khi tham gia giao thông và tránh chỗ phức tạp',
        thanTrong: 'Chuẩn bị kỹ lịch trình, bảo hiểm và phương án dự phòng trước mỗi chuyến đi xa'
      }
    },
    'Tật Ách': {
      label: 'Tật Ách',
      good: {
        songLoc: 'Thể trạng ổn định, ăn uống ngon miệng và tinh thần lạc quan giúp phục hồi năng lượng nhanh',
        quyenLuc: 'Sức đề kháng vững vàng, giữ được kỷ luật rèn luyện thân thể và làm chủ nhịp sinh hoạt',
        khoaRescue: 'Gặp thầy giỏi thuốc hay, phát hiện sớm và hóa giải kịp thời các dấu hiệu bất ổn sức khỏe',
        lucCat: 'Được người thân chăm sóc chu đáo, tâm lý an tâm khi cần kiểm tra hoặc điều trị y tế',
        daoHongHy: 'Khí sắc tươi tắn, tinh thần vui vẻ giúp cân bằng nội tiết và cải thiện giấc ngủ',
        thienMa: 'Thuận lợi vận động thể chất, trị liệu phục hồi chức năng hoặc thay đổi môi trường sống thoáng lành',
        phiCat: 'Cung ách được làm dịu nhẹ, ít gặp bệnh nặng và khả năng tự chữa lành cơ thể tăng cao',
        tuHoaCat: 'Biết lắng nghe cơ thể, chủ động phòng bệnh từ sớm giúp giữ sức bền dài lâu',
        luuCat: 'Năm có lực cứu giải tốt, nếu có mệt mỏi nhẹ cũng nhanh chóng hồi phục ổn định',
        binhHoa: 'Cung Tật Ách yên tĩnh, sức khỏe nền tảng duy trì ở mức ổn định đáng tin cậy'
      },
      bad: {
        khongKiep: 'Đề phòng bệnh lý khởi phát đột ngột, suy nhược thần kinh hoặc tai nạn bất ngờ cần cấp cứu',
        kinhDaHoaLinh: 'Nguy cơ chấn thương, trầy xước, viêm nhiễm cấp tính, huyết áp hoặc bệnh lý do nóng nảy',
        hoaKy: 'Dễ phát sinh bệnh âm ỉ khó chẩn đoán ngay, rối loạn tiêu hóa, mắt mũi hoặc lo âu kéo dài',
        hinhHoQuanPhu: 'Cảnh giác va chạm giao thông, té ngã, phẫu thuật ngoại khoa hoặc thủ tục bảo hiểm y tế',
        tangKhocHu: 'Dễ mất ngủ, stress kéo dài, suy giảm hô hấp hoặc tinh thần xuống dốc ảnh hưởng thể chất',
        daiTieuHao: 'Tiêu tốn sức lực và chi phí thuốc men, điều trị chăm sóc sức khỏe kéo dài',
        tuanTriet: 'Nếu bệnh nhẹ sẽ chậm dứt điểm hoàn toàn, cần kiên trì theo đúng phác đồ điều trị',
        phiKy: 'Áp lực từ công việc hoặc tiền bạc kích phát trực tiếp làm cơ thể suy nhược và dễ đổ bệnh',
        tuHoaKy: 'Thói quen sinh hoạt thiếu điều độ hoặc chủ quan bỏ qua triệu chứng sớm làm bệnh nặng thêm',
        luuHung: 'Năm cần khám sức khỏe định kỳ, lái xe cẩn thận, tránh thức khuya và lao lực quá độ',
        thanTrong: 'Giữ chế độ ăn ngủ đều đặn, tập luyện vừa sức và chủ động tầm soát sức khỏe sớm'
      }
    },
    'Tài Bạch': {
      label: 'Tài Bạch',
      good: {
        songLoc: 'Nguồn thu chính và phụ cùng tăng mạnh, thuận lợi chốt đơn lớn, thu công nợ và tích lũy dòng tiền',
        quyenLuc: 'Nắm quyền điều phối ngân sách, mở rộng quy mô kinh doanh hoặc tăng giá trị hợp đồng tài chính',
        khoaRescue: 'Quản trị tài chính minh bạch, được cố vấn hoặc quý nhân hỗ trợ gỡ nút thắt vốn lưu động',
        lucCat: 'Có cộng sự và khách hàng tin cậy chia sẻ cơ hội làm ăn, doanh thu tăng trưởng đều đặn',
        daoHongHy: 'Thuận lợi các nguồn thu từ dịch vụ, thẩm mỹ, truyền thông và giao tiếp khéo léo',
        thienMa: 'Dòng tiền xoay vòng nhanh qua thương mại, vận tải kho vận, công tác xa hoặc giao dịch liên vùng',
        phiCat: 'Tài khí thông suốt, cơ hội đầu tư và tăng thu nhập chủ động đổ về cung Tài Bạch',
        tuHoaCat: 'Tư duy giữ tiền chắc chắn, biết tái đầu tư đúng chỗ để tạo nguồn thu bền vững',
        luuCat: 'Năm vượng tài lộc, dễ có thưởng nóng, lợi nhuận kinh doanh vượt kế hoạch hoặc thêm nguồn thu mới',
        binhHoa: 'Dòng tiền thu chi cân đối, phù hợp tích lũy an toàn và tối ưu chi phí vận hành'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần làm thuở đầu vất vả nhưng biết quản vốn vẫn hợp vay đầu tư; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới dễ hao tài và rủi ro pháp lý',
        kinhDaHoaLinh: 'Cạnh tranh tài chính gay gắt, dễ nóng vội xuống tiền sai nhịp hoặc bị ép giá hợp đồng',
        hoaKy: 'Dễ trễ thanh toán công nợ, tranh chấp chia lợi nhuận hoặc phát sinh khoản chi ngoài dự tính',
        hinhHoQuanPhu: 'Cẩn trọng phạt hợp đồng, thuế phí, kiểm toán tài chính hoặc kiện tụng liên quan tiền bạc',
        tangKhocHu: 'Áp lực lo toan tài chính kéo dài, dòng tiền chậm luân chuyển gây căng thẳng tâm lý',
        daiTieuHao: 'Tiền vào nhưng dễ thoát ra nhanh cho các khoản chi bắt buộc hoặc mua sắm lớn',
        tuanTriet: 'Nguồn thu chậm mở khóa ở giai đoạn đầu, lợi nhuận đến muộn hơn kế hoạch dự kiến',
        phiKy: 'Rủi ro tài chính từ bên ngoài tác động trực diện làm hụt thanh khoản hoặc lỗ đầu tư',
        tuHoaKy: 'Dễ chi tiêu cảm tính hoặc tự tin thái quá dẫn đến thất thoát dòng tiền tự thân',
        luuHung: 'Năm tuyệt đối tránh vay nợ mạo hiểm, không dồn toàn bộ vốn vào một kênh và luôn giữ quỹ dự phòng tiền mặt',
        thanTrong: 'Kiểm soát chặt dòng tiền ra vào, ưu tiên kênh sinh lời an toàn và minh bạch chứng từ'
      }
    },
    'Tử Tức': {
      label: 'Tử Tức',
      good: {
        songLoc: 'Con cái hiếu thuận, có lộc về đường con cái hoặc đón tin vui sinh nở, thành tích học tập của con',
        quyenLuc: 'Con cái có bản lĩnh tự lập, phát triển tốt; thuận lợi dẫn dắt học trò và đội ngũ kế cận',
        khoaRescue: 'Con cái thông minh sáng dạ, thi cử đỗ đạt và biết lắng nghe sự định hướng của cha mẹ',
        lucCat: 'Gia đình sum vầy, nhiều người hỗ trợ chăm sóc con nhỏ hoặc đào tạo được thế hệ kế thừa giỏi',
        daoHongHy: 'Đón tin vui bầu bí, sinh con hoặc niềm vui gắn kết ấm áp giữa cha mẹ và con cái',
        thienMa: 'Con cái có cơ hội đi xa du học, trưởng thành sớm hoặc mở rộng đội ngũ hợp tác linh hoạt',
        phiCat: 'Nhân duyên con cái và thế hệ sau mang lại niềm vui tinh thần lẫn động lực phát triển',
        tuHoaCat: 'Tình cảm cha mẹ con cái sâu sắc, giáo dục gia đình nền nếp và bền vững',
        luuCat: 'Năm thuận lợi kế hoạch sinh con, đầu tư giáo dục cho con hoặc mở rộng nhân sự trẻ',
        binhHoa: 'Đời sống với con cái bình hòa, nhịp sinh hoạt và học tập của con duy trì ổn định'
      },
      bad: {
        khongKiep: 'Cần lưu tâm sức khỏe sinh sản, thai kỳ hoặc sự thay đổi đột ngột trong tâm tính con cái',
        kinhDaHoaLinh: 'Dễ căng thẳng trong cách dạy con, bất đồng thế hệ hoặc con cái hiếu động dễ va chạm',
        hoaKy: 'Hay lo âu về chuyện học hành, giao tiếp của con hoặc vướng hiểu lầm với thế hệ trẻ',
        hinhHoQuanPhu: 'Lưu ý an toàn vui chơi, đi lại của con nhỏ hoặc thủ tục giấy tờ liên quan con cái',
        tangKhocHu: 'Dễ muộn phiền, lo nghĩ nhiều về sức khỏe hay tương lai của con cái',
        daiTieuHao: 'Chi phí nuôi dạy, học hành hoặc đầu tư cho con cái tăng cao đáng kể',
        tuanTriet: 'Chuyện sinh nở hoặc giao tiếp gắn kết với con cần sự kiên nhẫn, chậm mà chắc',
        phiKy: 'Áp lực từ công việc hoặc tài chính dễ làm giảm thời gian quan tâm, chia sẻ với con cái',
        tuHoaKy: 'Dễ kỳ vọng quá mức hoặc áp đặt khiến con cái thu mình, giảm sự cởi mở',
        luuHung: 'Năm chú trọng sức khỏe của con nhỏ, giữ thái độ kiên nhẫn và lắng nghe con nhiều hơn',
        thanTrong: 'Cân đối thời gian dành cho gia đình, đồng hành nhẹ nhàng cùng sự phát triển của con'
      }
    },
    'Phu Thê': {
      label: 'Phu Thê',
      good: {
        songLoc: 'Vợ chồng đồng lòng gây dựng kinh tế, bạn đời mang lại tài lộc và sự vững vàng cho gia đình',
        quyenLuc: 'Bạn đời có năng lực, vị thế tốt; đôi bên tôn trọng vai trò của nhau trong cuộc sống chung',
        khoaRescue: 'Vợ chồng thấu hiểu, biết đối thoại văn minh để hóa giải mâu thuẫn và giữ gìn hòa khí',
        lucCat: 'Hôn nhân được hai bên gia đình ủng hộ, dễ có quý nhân hàn gắn hoặc bạn đời hỗ trợ sự nghiệp',
        daoHongHy: 'Tình cảm thăng hoa, người độc thân dễ gặp nhân duyên đẹp, người có đôi dễ đón tin vui cưới hỏi',
        thienMa: 'Thuận lợi du lịch chung, cùng nhau chuyển hướng phát triển mới hoặc kết duyên nơi phương xa',
        phiCat: 'Tình cảm gắn bó tự nhiên, bạn đời trở thành chỗ dựa tinh thần và thực tế vững chắc',
        tuHoaCat: 'Cam kết gắn bó dài lâu được củng cố, đôi bên biết trân trọng và vun đắp mái ấm',
        luuCat: 'Năm vượng duyên lành, thuận lợi ra mắt gia đình, kết hôn hoặc hâm nóng tình cảm vợ chồng',
        binhHoa: 'Quan hệ tình cảm và hôn nhân giữ nhịp êm ấm, ít sóng gió đột biến'
      },
      bad: {
        khongKiep: 'Tình cảm dễ trải qua biến cố bất ngờ, xa cách đột ngột hoặc thử thách niềm tin sâu sắc',
        kinhDaHoaLinh: 'Dễ xảy ra tranh cãi nóng nảy, cái tôi cao làm tổn thương lời ăn tiếng nói vợ chồng',
        hoaKy: 'Dễ hiểu lầm, ghen tuông, thiếu chia sẻ thẳng thắn khiến khoảng cách tâm lý ngày càng lớn',
        hinhHoQuanPhu: 'Cảnh giác xung đột căng thẳng kéo theo nguy cơ rạn nứt, ly thân hoặc tranh chấp pháp lý hôn nhân',
        tangKhocHu: 'Tâm trạng dễ tủi thân, cô đơn ngay trong mối quan hệ hoặc lo buồn chuyện gia đạo',
        daiTieuHao: 'Dễ phát sinh tranh luận vì áp lực tiền bạc, chi tiêu gia đình hoặc gánh nặng kinh tế chung',
        tuanTriet: 'Nhân duyên đến chậm hoặc giai đoạn đầu hôn nhân gặp nhiều trở ngại cần kiên trì dung hòa',
        phiKy: 'Áp lực bên ngoài hoặc người thứ ba dễ xen ngang làm xáo trộn sự yên ổn của cung Phu Thê',
        tuHoaKy: 'Dễ tự rút lui cảm xúc hoặc giữ ấm ức trong lòng khiến mối quan hệ nguội lạnh dần',
        luuHung: 'Năm cần hạ cái tôi, tránh quyết định chia tay hay kết hôn vội vàng lúc cảm xúc bất ổn',
        thanTrong: 'Dành thời gian lắng nghe chân thành và minh bạch tài chính chung để giữ hòa khí'
      }
    },
    'Huynh Đệ': {
      label: 'Huynh Đệ',
      good: {
        songLoc: 'Anh chị em hòa thuận và hỗ trợ tài chính lẫn nhau; quỹ tiền mặt dự phòng tăng trưởng tốt',
        quyenLuc: 'Anh chị em có vị thế, năng lực vững vàng giúp nâng đỡ tinh thần và uy tín gia đình',
        khoaRescue: 'Anh chị em thân tình, khi có việc cần luôn sẵn lòng góp ý sáng suốt và cứu giúp kịp thời',
        lucCat: 'Tình cảm ruột thịt gắn bó, có thể cùng hợp tác công việc gia đình hoặc chia sẻ nguồn lực',
        daoHongHy: 'Gia đình anh chị em có nhiều dịp sum họp vui vẻ, đón tin vui cưới hỏi hoặc thành đạt',
        thienMa: 'Anh chị em phát triển tốt ở nhiều nơi, tương trợ nhau linh hoạt qua công việc giao thương',
        phiCat: 'Nguồn lực từ anh chị em và quỹ dự phòng gia đình gia tăng vững chắc',
        tuHoaCat: 'Tình nghĩa anh em bền chặt, giữ được sự sẻ chia và tôn trọng lẫn nhau qua nhiều năm',
        luuCat: 'Năm thuận lợi kết nối lại anh chị em, nhận trợ lực ngang hàng hoặc tăng khoản tiết kiệm',
        binhHoa: 'Quan hệ anh chị em và nguồn quỹ tích lũy giữ mức cân bằng, ổn định'
      },
      bad: {
        khongKiep: 'Dễ xa cách anh chị em hoặc hao hụt đột ngột khoản tiền tiết kiệm dự phòng',
        kinhDaHoaLinh: 'Dễ bất hòa lời nói, tranh luận gay gắt với anh chị em hoặc người thân ngang hàng',
        hoaKy: 'Hiểu lầm tình cảm anh chị em, thiếu đồng thuận trong phân chia trách nhiệm gia đình',
        hinhHoQuanPhu: 'Cảnh giác tranh chấp tài sản chung, giấy tờ thừa kế hoặc xung đột lợi ích gia đình',
        tangKhocHu: 'Dễ lo âu cho hoàn cảnh của anh chị em hoặc cảm thấy thiếu sự đồng cảm từ người ngang hàng',
        daiTieuHao: 'Phải chi tiêu giúp đỡ anh chị em hoặc rút bớt quỹ dự phòng cho việc đột xuất',
        tuanTriet: 'Anh chị em ít ở gần nhau, sự hỗ trợ qua lại bị hạn chế bởi khoảng cách địa lý hay hoàn cảnh',
        phiKy: 'Áp lực tài chính hoặc chuyện gia đình làm ảnh hưởng đến sự gắn kết anh chị em',
        tuHoaKy: 'Dễ tự ái hoặc giữ khoảng cách khiến tình cảm anh chị em ngày càng nhạt dần',
        luuHung: 'Năm hạn chế hùn hạp tiền bạc mạo hiểm với người thân ngang hàng, giữ quỹ dự phòng an toàn',
        thanTrong: 'Giữ thái độ ôn hòa, rõ ràng chuyện tiền bạc để tình cảm anh chị em luôn bền vững'
      }
    },
    finance: {
      label: 'Tài Chính & Dòng Tiền',
      good: {
        songLoc: 'Dòng tiền thu nhập tăng mạnh, thuận lợi ký kết hợp đồng, thu hồi công nợ và mở rộng doanh thu',
        quyenLuc: 'Nắm quyền điều hành tài chính, nâng quy mô giao dịch hoặc tăng tỷ suất lợi nhuận kinh doanh',
        khoaRescue: 'Tài chính minh bạch, được quý nhân hoặc chuyên gia hỗ trợ gỡ nút thắt dòng tiền kịp thời',
        lucCat: 'Có đối tác, cộng sự uy tín đồng hành góp vốn, mở rộng kênh bán hàng và tối ưu hiệu suất vốn',
        daoHongHy: 'Thuận lợi nguồn thu từ thương hiệu cá nhân, dịch vụ khách hàng và hợp tác đối ngoại',
        thienMa: 'Tiền bạc xoay vòng nhanh nhờ giao thương, dịch chuyển thị trường hoặc thương mại đa vùng',
        phiCat: 'Tài khí kích hoạt mạnh, cơ hội đầu tư sinh lời và nguồn thu mới chủ động chảy về',
        tuHoaCat: 'Kỷ luật tích lũy chắc chắn giúp bảo toàn lợi nhuận và gia tăng tài sản ròng bền vững',
        luuCat: 'Năm vượng tài lộc, dễ có khoản thu vượt kỳ vọng, thưởng hiệu suất hoặc chốt thương vụ tốt',
        binhHoa: 'Dòng tiền thu chi cân đối, phù hợp giữ nhịp kinh doanh ổn định và tích lũy an toàn'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần làm ban đầu vất vả nhưng khéo dụng vẫn thuận vay đầu tư; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới dễ mất vốn, đứt dòng tiền hay làm liều',
        kinhDaHoaLinh: 'Cạnh tranh tài chính khốc liệt, dễ nóng vội xuống tiền sai thời điểm hoặc bị ép điều khoản',
        hoaKy: 'Trễ công nợ, vướng tranh chấp hợp đồng chia lợi nhuận hoặc chi phí phát sinh ngoài dự toán',
        hinhHoQuanPhu: 'Cảnh giác rủi ro pháp lý tài chính, phạt hợp đồng, thuế phí hoặc kiện tụng tiền bạc',
        tangKhocHu: 'Áp lực thanh khoản kéo dài gây căng thẳng tinh thần và chậm nhịp quay vòng vốn',
        daiTieuHao: 'Tiền vào nhưng thất thoát nhanh cho các khoản chi bắt buộc hoặc vận hành kém hiệu quả',
        tuanTriet: 'Lợi nhuận bị chậm tiến độ, dòng tiền thu về trễ hơn kế hoạch ban đầu',
        phiKy: 'Sức ép tài chính từ bên ngoài dội về gây thâm hụt ngân sách hoặc lỗ khoản đầu tư',
        tuHoaKy: 'Chi tiêu cảm tính hoặc thiếu kiểm soát dòng tiền làm hao hụt phần tích lũy tự thân',
        luuHung: 'Năm tuyệt đối giữ tiền mặt dự phòng, tránh vay nợ mạo hiểm và không dồn toàn bộ vốn vào một kênh',
        thanTrong: 'Kiểm soát chặt chi phí cố định, rà soát kỹ điều khoản thanh toán trước khi ký kết'
      }
    },
    bds: {
      label: 'Nhà Đất & Bất Động Sản',
      good: {
        songLoc: 'Thuận lợi mua bán bất động sản sinh lời, tăng giá trị tài sản hoặc thu dòng tiền cho thuê ổn định',
        quyenLuc: 'Sở hữu hoặc nâng cấp được nhà đất vị trí đẹp, quy mô lớn và giữ vị thế chủ động giao dịch',
        khoaRescue: 'Pháp lý sổ đỏ, quy hoạch minh bạch, có người am hiểu hỗ trợ định giá và thủ tục sang tên',
        lucCat: 'Thuận lợi góp vốn cùng người thân tin cậy, mua thêm tài sản liền kề hoặc cải tạo cơ ngơi',
        daoHongHy: 'Đón tin vui an cư, tân gia hoặc cải tạo không gian sống khang trang ấm cúng',
        thienMa: 'Cơ hội đầu tư bất động sản gắn với trục giao thông mới hoặc chuyển đổi nơi ở thuận tiện hơn',
        phiCat: 'Tài sản bất động sản có lực tụ khí tốt, dễ chốt giao dịch có lợi nhuận cao',
        tuHoaCat: 'Chiến lược nắm giữ dài hạn phát huy hiệu quả, giá trị điền sản bền vững theo thời gian',
        luuCat: 'Năm thuận lợi tìm mua đất tốt, hoàn tất thủ tục pháp lý hoặc khai thác mặt bằng sinh lời',
        binhHoa: 'Thị trường tài sản cá nhân ổn định, phù hợp bảo toàn nhà đất hiện hữu và giảm nợ vay'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần hợp vay ngân hàng mua nhà đất nếu giữ tốt dòng vốn; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới dễ kẹt thanh khoản hoặc tranh chấp',
        kinhDaHoaLinh: 'Va chạm với hàng xóm, đội thi công hoặc trục trặc kỹ thuật hạ tầng trong nhà đất',
        hoaKy: 'Trục trặc giấy tờ pháp lý, chậm sang tên sổ đỏ, vướng quy hoạch hoặc bất đồng đồng sở hữu',
        hinhHoQuanPhu: 'Cảnh giác tranh chấp ranh giới đất đai, vi phạm hợp đồng cọc hoặc kiện tụng xây dựng',
        tangKhocHu: 'Nhà cửa dễ ẩm thấp xuống cấp hoặc tâm lý nặng nề vì gánh nặng tài sản chậm bán',
        daiTieuHao: 'Chi phí sửa chữa, bảo trì hoặc lãi vay mua nhà đất tăng cao làm hụt ngân sách',
        tuanTriet: 'Giao dịch bất động sản kéo dài thời gian thương lượng, chậm chốt giá như kỳ vọng',
        phiKy: 'Rủi ro quy hoạch hoặc áp lực tài chính buộc phải cắt giảm tài sản bất lợi',
        tuHoaKy: 'Dễ chốt bán vội hoặc xuống cọc thiếu kiểm chứng kỹ pháp lý gây thiệt hại',
        luuHung: 'Năm hạn chế lướt sóng bất động sản bằng vốn vay ngắn hạn; kiểm tra kỹ sổ và quy hoạch',
        thanTrong: 'Ưu tiên tính pháp lý an toàn và dòng tiền trả nợ bền vững trước mọi quyết định mua bán'
      }
    },
    career: {
      label: 'Sự Nghiệp & Công Danh',
      good: {
        songLoc: 'Công việc mang lại thu nhập vượt trội, thuận lợi ký kết dự án lớn và mở rộng cơ hội nghề nghiệp',
        quyenLuc: 'Thăng tiến chức vụ, nắm quyền quản lý điều hành và khẳng định uy tín lãnh đạo rõ nét',
        khoaRescue: 'Đỗ đạt thi cử, đạt chứng chỉ chuyên môn, được cấp trên ghi nhận và hóa giải sự cố êm đẹp',
        lucCat: 'Có cộng sự, đồng nghiệp giỏi đồng hành và quý nhân tiến cử lên vị trí cao hơn',
        daoHongHy: 'Thuận lợi ngành nghề giao tiếp, nghệ thuật, thương hiệu và được tập thể yêu mến',
        thienMa: 'Bứt phá nhờ công tác xa, chuyển sang môi trường chuyên nghiệp hơn hoặc mở rộng thị trường mới',
        phiCat: 'Vận công danh mở rộng, cơ hội thăng hạng và dự án trọng điểm tìm đến đúng lúc',
        tuHoaCat: 'Phát huy đúng sở trường cốt lõi giúp tạo nền tảng sự nghiệp vững chắc dài lâu',
        luuCat: 'Năm thuận lợi thăng chức, mở rộng quy mô chuyên môn hoặc khởi động kế hoạch sự nghiệp mới',
        binhHoa: 'Công việc giữ nhịp ổn định, phù hợp đào sâu kỹ năng và tích lũy uy tín nghề nghiệp'
      },
      bad: {
        khongKiep: 'Không Kiếp đơn thuần khiến ban đầu vất vả nhưng đổ mồ hôi vẫn bền; chỉ khi hội Lục Sát, Hao Bại hay Kỵ Hình mới dễ biến động mạnh hoặc làm liều',
        kinhDaHoaLinh: 'Áp lực chỉ tiêu công việc nặng nề, cạnh tranh nội bộ gay gắt và dễ va chạm với đồng nghiệp, cấp trên',
        hoaKy: 'Dễ vướng thị phi công sở, bị hiểu lầm năng lực hoặc trục trặc khâu văn bản, báo cáo',
        hinhHoQuanPhu: 'Cảnh giác sai phạm quy trình, hợp đồng lao động, thanh tra hoặc kỷ luật chuyên môn',
        tangKhocHu: 'Dễ kiệt sức tinh thần, mất động lực hoặc lo âu trước sự thay đổi môi trường làm việc',
        daiTieuHao: 'Công sức bỏ ra nhiều nhưng kết quả thu về chưa tương xứng, tốn kém chi phí công việc',
        tuanTriet: 'Tiến độ thăng tiến chậm mở ở giai đoạn đầu, cần kiên nhẫn chứng minh năng lực',
        phiKy: 'Áp lực từ cấp trên hoặc sự cố đối tác dội về làm gián đoạn kế hoạch nghề nghiệp',
        tuHoaKy: 'Dễ thay đổi hướng đi thiếu cân nhắc hoặc tự gây rào cản giao tiếp nơi làm việc',
        luuHung: 'Năm nên giữ vững vị trí hiện tại, làm chặt quy trình hồ sơ và tránh đối đầu trực diện',
        thanTrong: 'Giữ kỷ luật chuyên môn, minh bạch trao đổi công việc bằng văn bản để hạn chế sai sót'
      }
    },
    health: {
      label: 'Sức Khỏe & Tai Ách',
      good: {
        songLoc: 'Thể trạng dồi dào sinh lực, hấp thu tốt và tinh thần lạc quan giúp cơ thể khỏe khoắn',
        quyenLuc: 'Sức đề kháng vững vàng, duy trì tốt kỷ luật tập luyện và kiểm soát lối sống lành mạnh',
        khoaRescue: 'Gặp thầy gặp thuốc, phát hiện sớm và hóa giải hiệu quả các vấn đề sức khỏe phát sinh',
        lucCat: 'Được gia đình quan tâm chăm sóc chu đáo, quá trình điều trị và phục hồi diễn ra thuận lợi',
        daoHongHy: 'Khí huyết hài hòa, tinh thần tươi tắn giúp cải thiện giấc ngủ và giảm căng thẳng',
        thienMa: 'Thuận lợi vận động rèn luyện thể lực, vật lý trị liệu hoặc nghỉ dưỡng tái tạo sức khỏe',
        phiCat: 'Lực cứu giải mạnh giúp giảm nhẹ nguy cơ bệnh tật và tăng tốc độ hồi phục thể chất',
        tuHoaCat: 'Chủ động lắng nghe cơ thể và phòng ngừa sớm giúp duy trì nền tảng sức khỏe bền bỉ',
        luuCat: 'Năm có trợ lực bình an, nếu gặp vấn đề nhỏ cũng dễ kiểm soát và sớm ổn định',
        binhHoa: 'Sức khỏe tổng thể duy trì ở mức bình ổn, ít xuất hiện dấu hiệu bất thường nặng'
      },
      bad: {
        khongKiep: 'Cảnh giác bệnh lý khởi phát đột ngột, suy nhược thần kinh hoặc sự cố ngoại cảnh bất ngờ',
        kinhDaHoaLinh: 'Đề phòng chấn thương, chảy máu, viêm nhiễm cấp tính, tim mạch huyết áp hoặc tai nạn va chạm',
        hoaKy: 'Dễ gặp bệnh lý âm ỉ kéo dài, rối loạn tiêu hóa, thị lực hoặc áp lực tâm lý khó giải tỏa',
        hinhHoQuanPhu: 'Cẩn trọng tai nạn giao thông, té ngã, phẫu thuật can thiệp y tế hoặc thủ tục điều trị',
        tangKhocHu: 'Dễ mất ngủ, căng thẳng lo âu kéo dài, suy giảm hô hấp hoặc sa sút tinh thần',
        daiTieuHao: 'Sức bền giảm sút, tốn kém chi phí thăm khám thuốc men và chăm sóc phục hồi',
        tuanTriet: 'Bệnh trạng dễ kéo dài dai dẳng hơn dự kiến, cần kiên trì điều trị đúng lộ trình',
        phiKy: 'Căng thẳng công việc và tài chính kích phát trực tiếp làm suy giảm miễn dịch cơ thể',
        tuHoaKy: 'Sinh hoạt thất thường hoặc chủ quan chậm đi khám dễ khiến triệu chứng nhẹ thành nặng',
        luuHung: 'Năm cần tầm soát sức khỏe định kỳ, tuân thủ an toàn giao thông và nghỉ ngơi đúng giờ',
        thanTrong: 'Tránh làm việc quá sức, hạn chế chất kích thích và giữ tâm lý thư giãn mỗi ngày'
      }
    },
    love: {
      label: 'Tình Cảm & Hôn Nhân',
      good: {
        songLoc: 'Tình cảm gắn bó thiết thực, vợ chồng cùng đồng lòng phát triển kinh tế và chăm lo mái ấm',
        quyenLuc: 'Mối quan hệ có điểm tựa vững vàng, đôi bên tôn trọng trách nhiệm và hỗ trợ nhau tiến bộ',
        khoaRescue: 'Biết đối thoại chân thành và bao dung, hóa giải kịp thời các hiểu lầm trong tình cảm',
        lucCat: 'Được gia đình, bạn bè ủng hộ tác thành; vợ chồng có người thân trợ giúp vun vén tổ ấm',
        daoHongHy: 'Đào hoa vượng sắc, người độc thân dễ gặp ý trung nhân, người có đôi dễ kết hôn đón hỷ sự',
        thienMa: 'Cùng bạn đời du lịch, đổi mới không gian sống hoặc kết nối nhân duyên bền chặt phương xa',
        phiCat: 'Tình cảm nảy nở tự nhiên, gắn kết sâu sắc và mang lại sự bình yên cho cả hai phía',
        tuHoaCat: 'Cam kết hôn nhân bền vững, biết trân trọng và giữ lửa hạnh phúc dài lâu',
        luuCat: 'Năm thuận lợi hẹn hò nghiêm túc, đính ước, cưới hỏi hoặc hàn gắn nâng cấp tình cảm',
        binhHoa: 'Đời sống tình cảm và hôn nhân giữ nhịp hài hòa, êm ấm và ít biến động lớn'
      },
      bad: {
        khongKiep: 'Tình cảm dễ gặp biến động bất ngờ, xa cách đột ngột hoặc thử thách lòng tin sâu sắc',
        kinhDaHoaLinh: 'Dễ tranh cãi gay gắt, nóng nảy lời qua tiếng lại làm tổn thương cảm xúc đôi bên',
        hoaKy: 'Hiểu lầm, nghi kỵ hoặc thiếu lắng nghe khiến khoảng cách tâm lý trong hôn nhân nới rộng',
        hinhHoQuanPhu: 'Cảnh giác xung đột căng thẳng dễ dẫn tới ly thân, rạn nứt sâu hoặc thủ tục pháp lý hôn nhân',
        tangKhocHu: 'Dễ cảm thấy cô đơn, buồn phiền nội tâm hoặc chịu áp lực tinh thần từ chuyện gia đạo',
        daiTieuHao: 'Mâu thuẫn dễ phát sinh từ áp lực chi tiêu, gánh nặng tiền bạc trong đời sống chung',
        tuanTriet: 'Duyên tình chậm kết nối ở bước đầu hoặc đòi hỏi sự kiên nhẫn vượt qua giai đoạn thử thách',
        phiKy: 'Yếu tố bên ngoài hoặc người thứ ba dễ gây xáo trộn niềm tin và hòa khí vợ chồng',
        tuHoaKy: 'Dễ thu mình im lặng hoặc quyết định cảm tính làm lỡ cơ hội hàn gắn mối quan hệ',
        luuHung: 'Năm cần kiểm soát cảm xúc, tránh tranh cãi lúc nóng giận và không quyết định vội về hôn nhân',
        thanTrong: 'Ưu tiên chia sẻ thẳng thắn, tôn trọng ranh giới và giữ sự minh bạch trong đời sống chung'
      }
    },
    longevity: {
      label: 'Vận Trình & Thọ Khảo',
      good: {
        songLoc: 'Sinh khí dồi dào, nền tảng tài chính và sức khỏe hỗ trợ nhau tạo vận trình hanh thông',
        quyenLuc: 'Bản lĩnh tự chủ vững vàng, vượt qua áp lực lớn và giữ thế chủ động trước biến động',
        khoaRescue: 'Có sao Cứu Giải che chở mạnh mẽ, giúp hóa giải hiểm nguy và giảm nhẹ tai ách lớn',
        lucCat: 'Được gia đình, quý nhân và đội ngũ hỗ trợ kịp thời trong những bước ngoặt quan trọng',
        daoHongHy: 'Tinh thần lạc quan, đời sống gia đạo có nhiều niềm vui giúp nâng cao tuổi thọ tinh thần',
        thienMa: 'Khí lực linh hoạt, thuận lợi thay đổi môi trường sống hoặc thích ứng tốt với hoàn cảnh mới',
        phiCat: 'Các tuyến Tứ Hóa trợ sinh mạnh, mở ra chu kỳ phát triển thuận lợi và an toàn cao',
        tuHoaCat: 'Nội lực và phúc ấm cân bằng tốt, giữ được sự bình an lâu bền qua các đại vận',
        luuCat: 'Năm có lực nâng đỡ rõ rệt, hóa giải phần lớn xung kích và thuận lợi triển khai việc lớn',
        binhHoa: 'Vận trình tổng thể giữ thế cân bằng, ít rủi ro đột biến đe dọa sự ổn định cuộc sống'
      },
      bad: {
        khongKiep: 'Cảnh giác biến cố đột ngột về sức khỏe, an toàn cá nhân hoặc hao tổn lớn bất ngờ',
        kinhDaHoaLinh: 'Đề phòng tai nạn ngoại cảnh, va chạm mạnh, xung đột gay gắt hoặc bệnh lý cấp tính',
        hoaKy: 'Dễ tích tụ áp lực tinh thần, trắc trở kéo dài hoặc vướng thị phi ảnh hưởng sức khỏe',
        hinhHoQuanPhu: 'Cảnh giác rủi ro giao thông, phẫu thuật, pháp lý hoặc tranh chấp căng thẳng ở cường độ cao',
        tangKhocHu: 'Dễ suy giảm tinh thần, mất ngủ kéo dài hoặc gặp chuyện buồn làm hao tổn nguyên khí',
        daiTieuHao: 'Tiêu hao đồng thời cả thể lực lẫn nguồn lực dự phòng, cần sớm điều chỉnh nhịp sống',
        tuanTriet: 'Vận trình có lực hãm nhất định, cần thận trọng trong mọi bước chuyển lớn',
        phiKy: 'Song Kỵ hoặc Phi Kỵ xung chiếu làm gia tăng rủi ro kép cả nội tạng lẫn ngoại cảnh',
        tuHoaKy: 'Thiếu phòng bị hoặc chủ quan trước dấu hiệu cảnh báo sớm làm tăng mức độ rủi ro',
        luuHung: 'Năm trọng yếu cần giảm thiểu di chuyển mạo hiểm, khám sức khỏe định kỳ và giữ tâm an',
        thanTrong: 'Duy trì lối sống điều độ, tuân thủ an toàn giao thông và chuẩn bị quỹ dự phòng rủi ro'
      }
    }
  });

  var COMPACT_DOMAIN_EVENT_TEMPLATES = Object.freeze({
    'Mệnh': {
      label: 'Bản Mệnh',
      good: {
        songLoc: 'Tài lộc và cơ hội bản thân mở rộng',
        quyenLuc: 'Uy tín cá nhân và thế chủ động tăng',
        khoaRescue: 'Quý nhân trợ lực, sáng suốt giữ bình an',
        lucCat: 'Có cộng sự đắc lực, triển khai thuận lợi',
        daoHongHy: 'Nhân duyên hài hòa, dễ đón tin vui',
        thienMa: 'Năng động bứt phá, thuận di chuyển',
        phiCat: 'Tứ Hóa trợ lực trực tiếp bản mệnh',
        tuHoaCat: 'Nội lực kích hoạt, tạo dấu ấn bền vững',
        luuCat: 'Vận năm hanh thông, thuận khởi sự mới',
        binhHoa: 'Bản mệnh ổn định, phù hợp tích lũy'
      },
      bad: {
        khongKiep: 'Biến động đột ngột, dễ hao tâm tổn sức',
        kinhDaHoaLinh: 'Áp lực tinh thần, dễ nóng nảy va chạm',
        hoaKy: 'Dễ vướng thị phi hiểu lầm, lo âu',
        hinhHoQuanPhu: 'Phòng va chạm pháp lý, giấy tờ, chấn thương',
        tangKhocHu: 'Tâm trạng nặng nề, thiếu ngủ, giảm sinh lực',
        daiTieuHao: 'Hao tốn tiền bạc lẫn sức lực phát sinh',
        tuanTriet: 'Bước đầu chậm mở, cần kiên trì tháo gỡ',
        phiKy: 'Áp lực bên ngoài dội về gây cản trở',
        tuHoaKy: 'Tự gây áp lực, do dự dễ lỡ cơ hội',
        luuHung: 'Vận năm có lực cản, tránh mạo hiểm',
        thanTrong: 'Giữ kỷ luật sinh hoạt, tránh chủ quan'
      }
    },
    'Phụ Mẫu': {
      label: 'Phụ Mẫu',
      good: {
        songLoc: 'Song thân dồi dào, nhận hỗ trợ bề trên',
        quyenLuc: 'Được cấp trên, người lớn tuổi tín nhiệm',
        khoaRescue: 'Thuận thi cử, bằng cấp và hồ sơ giấy tờ',
        lucCat: 'Hòa khí với cha mẹ, nhận chỉ dẫn quý',
        daoHongHy: 'Gia đình bề trên đón tin vui ấm áp',
        thienMa: 'Thuận đi xa học tập hoặc thuyên chuyển',
        phiCat: 'Phúc ấm gia đình, cấp trên trợ trực tiếp',
        tuHoaCat: 'Gia phong bền chặt, thuận kế thừa uy tín',
        luuCat: 'Giấy tờ, thủ tục và quan hệ bề trên thuận',
        binhHoa: 'Tình cảm với cha mẹ, cấp trên ôn hòa'
      },
      bad: {
        khongKiep: 'Biến động đột ngột sức khỏe bề trên',
        kinhDaHoaLinh: 'Dễ bất đồng gay gắt với cha mẹ, cấp trên',
        hoaKy: 'Hiểu lầm với bề trên hoặc vướng giấy tờ',
        hinhHoQuanPhu: 'Phòng xương khớp người lớn hoặc kiện giấy tờ',
        tangKhocHu: 'Lo âu nhiều cho sức khỏe cha mẹ',
        daiTieuHao: 'Tăng chi phí phụng dưỡng, hồ sơ học hành',
        tuanTriet: 'Nâng đỡ từ bề trên chậm phát huy',
        phiKy: 'Áp lực từ cấp trên hoặc nỗi lo gia đình',
        tuHoaKy: 'Tự thu mình, dễ lỡ cơ hội nâng đỡ',
        luuHung: 'Chú ý sức khỏe cha mẹ và chữ ký văn bản',
        thanTrong: 'Giữ lễ nghĩa, lắng nghe giữ hòa khí'
      }
    },
    'Phúc Đức': {
      label: 'Phúc Đức',
      good: {
        songLoc: 'Phúc ấm dồi dào, tâm lý thư thái',
        quyenLuc: 'Tinh thần vững vàng, định hướng rõ ràng',
        khoaRescue: 'Phúc đức che chở, biến nguy thành an',
        lucCat: 'Dòng họ trợ tinh thần, đầu óc sáng suốt',
        daoHongHy: 'Tinh thần phong phú, nhiều dịp sum họp',
        thienMa: 'Thuận du lịch, hành hương, mở mang tri thức',
        phiCat: 'Phúc phần tổ tiên trợ lực hanh thông',
        tuHoaCat: 'Tâm thế an nhiên, thu hút nhân duyên lành',
        luuCat: 'Tinh thần nhẹ nhõm, dễ gặp cơ duyên may',
        binhHoa: 'Nội tâm ổn định, ít dao động cực đoan'
      },
      bad: {
        khongKiep: 'Tâm trí bất ổn, biến động tinh thần',
        kinhDaHoaLinh: 'Nội tâm bứt rứt, dễ bất hòa họ hàng',
        hoaKy: 'Ưu tư kéo dài, đa nghi, khó ngủ sâu',
        hinhHoQuanPhu: 'Áp lực tinh thần, tránh tranh chấp trong họ',
        tangKhocHu: 'Dễ buồn phiền nội tâm hoặc lo tin buồn',
        daiTieuHao: 'Hao tâm sức, tài chính cho việc họ hàng',
        tuanTriet: 'Phúc trợ chậm phát huy, cần tự rèn luyện',
        phiKy: 'Nỗi lo tiền bạc, công việc làm hao tâm',
        tuHoaKy: 'Tự dằn vặt, suy diễn khiến tinh thần mệt',
        luuHung: 'Ưu tiên nghỉ ngơi, tránh ôm đồm lo toan',
        thanTrong: 'Duy trì tĩnh tâm và chia sẻ với người thân'
      }
    },
    'Điền Trạch': {
      label: 'Điền Trạch',
      good: {
        songLoc: 'Thuận mua bán nhà đất, tăng thu cho thuê',
        quyenLuc: 'Sở hữu tài sản lớn, nâng cấp nhà cửa',
        khoaRescue: 'Pháp lý nhà đất minh bạch, định giá chuẩn',
        lucCat: 'Góp vốn mua đất thuận, gia đạo yên ấm',
        daoHongHy: 'Không gian sống đẹp, có hỷ sự tân gia',
        thienMa: 'Thuận chuyển chỗ ở tốt hoặc đất giao thương',
        phiCat: 'Tài sản cố định tụ tài, sinh giá trị',
        tuHoaCat: 'Củng cố an cư, giữ chặt tài sản tích lũy',
        luuCat: 'Thuận giao dịch, sang tên, sửa chữa nhà ở',
        binhHoa: 'Nhà đất ổn định, phù hợp bảo toàn cơ ngơi'
      },
      bad: {
        khongKiep: 'Hợp vay mua nhà đất nếu giữ vốn; hội Sát Hao mới kẹt',
        kinhDaHoaLinh: 'Va chạm láng giềng hoặc hỏng hóc thiết bị',
        hoaKy: 'Vướng thủ tục sang tên hoặc bất đồng nhà đất',
        hinhHoQuanPhu: 'Phòng tranh chấp ranh giới, hợp đồng nhà đất',
        tangKhocHu: 'Gia đạo lo âu, nhà cửa xuống cấp ẩm thấp',
        daiTieuHao: 'Tăng chi phí sửa chữa hoặc lãi vay nhà đất',
        tuanTriet: 'Giao dịch nhà đất chậm chốt, chậm bàn giao',
        phiKy: 'Áp lực tài chính, pháp lý dội vào nhà đất',
        tuHoaKy: 'Dễ bán hớ hoặc đổi chỗ ở thiếu khảo sát',
        luuHung: 'Hạn chế vay lướt sóng đất; kiểm kỹ sổ',
        thanTrong: 'Giữ nguyên hiện trạng, rà kỹ hợp đồng nhà'
      }
    },
    'Quan Lộc': {
      label: 'Quan Lộc',
      good: {
        songLoc: 'Công việc tăng thu nhập, thuận chốt hợp đồng',
        quyenLuc: 'Thăng tiến chức vụ, nắm quyền điều hành',
        khoaRescue: 'Ghi điểm chuyên môn, vượt đánh giá, xử lý êm',
        lucCat: 'Đồng đội, cấp trên trợ lực mở rộng nghề',
        daoHongHy: 'Môi trường làm việc hài hòa, thuận đối ngoại',
        thienMa: 'Bứt phá qua công tác xa, mở thị trường',
        phiCat: 'Công danh có sinh khí mới, dự án lớn',
        tuHoaCat: 'Phát huy sở trường, tạo vị thế vững chắc',
        luuCat: 'Thuận ứng tuyển, thăng hạng, mở rộng việc',
        binhHoa: 'Công việc ổn định, tích lũy kinh nghiệm'
      },
      bad: {
        khongKiep: 'Ban đầu vất vả mới bền; hội Sát Hao/Kỵ Hình mới rủi ro',
        kinhDaHoaLinh: 'Áp lực tiến độ, cạnh tranh và xung đột chỗ làm',
        hoaKy: 'Dễ vướng thị phi công sở, lỗi báo cáo',
        hinhHoQuanPhu: 'Phòng sai quy chế, hợp đồng lao động, thanh tra',
        tangKhocHu: 'Dễ kiệt sức, nản chí trước thay đổi cơ cấu',
        daiTieuHao: 'Làm nhiều thu ít, tốn chi phí vận hành',
        tuanTriet: 'Chuyển giao nghề chậm nhịp, cần kiên trì',
        phiKy: 'Sự cố đối tác, trách nhiệm nặng cản thăng tiến',
        tuHoaKy: 'Tự đổi hướng sớm hoặc bất mãn lỡ thành quả',
        luuHung: 'Giữ vững vị trí, tránh nhảy việc cảm tính',
        thanTrong: 'Giữ kỷ luật hồ sơ, minh bạch quy trình'
      }
    },
    'Nô Bộc': {
      label: 'Nô Bộc',
      good: {
        songLoc: 'Bạn bè, khách hàng mang cơ hội và nguồn thu',
        quyenLuc: 'Quy tụ nhân sự giỏi, mạng lưới chất lượng',
        khoaRescue: 'Gặp bạn tốt, đồng nghiệp chân thành giúp đỡ',
        lucCat: 'Cộng sự đồng lòng, mở rộng quan hệ hữu ích',
        daoHongHy: 'Giao tiếp duyên dáng, được tập thể quý mến',
        thienMa: 'Kết nối bạn bè, khách hàng đa vùng thuận',
        phiCat: 'Quan hệ hợp tác chuyển thành lợi ích thực',
        tuHoaCat: 'Chọn đúng bạn, xây cộng đồng gắn bó',
        luuCat: 'Dễ kết nạp nhân sự tốt, mở tệp khách',
        binhHoa: 'Bạn bè, đồng nghiệp hòa nhã, ít va chạm'
      },
      bad: {
        khongKiep: 'Phòng bạn bè, đối tác thất hứa, chịu thiệt',
        kinhDaHoaLinh: 'Dễ va chạm lợi ích với đồng nghiệp, nhân viên',
        hoaKy: 'Thị phi lời nói tập thể, đố kỵ sau lưng',
        hinhHoQuanPhu: 'Tránh bảo lãnh vay mượn, tranh chấp hợp tác',
        tangKhocHu: 'Dễ thất vọng lòng người, thiếu sẻ chia',
        daiTieuHao: 'Tốn tiền giao tế hoặc cộng sự làm hao quỹ',
        tuanTriet: 'Nhân sự chưa ưng ý ngay, cần sàng lọc',
        phiKy: 'Rắc rối từ cấp dưới, bạn bè dội áp lực',
        tuHoaKy: 'Cả tin hoặc quá khắt khe làm rạn hợp tác',
        luuHung: 'Hạn chế góp vốn mạo hiểm, không bảo lãnh',
        thanTrong: 'Rạch ròi quyền lợi bằng văn bản với đối tác'
      }
    },
    'Thiên Di': {
      label: 'Thiên Di',
      good: {
        songLoc: 'Ra ngoài gặp lộc, hợp tác xa sinh lợi',
        quyenLuc: 'Tạo uy tín xã hội, làm chủ môi trường mới',
        khoaRescue: 'Ra ngoài gặp quý nhân, đi xa bình an',
        lucCat: 'Bạn phương xa và đối tác ngoài nâng đỡ',
        daoHongHy: 'Ngoại giao tốt, đi xa dễ gặp duyên lành',
        thienMa: 'Đi lại, công tác, du học phương xa hanh thông',
        phiCat: 'Cơ hội bên ngoài chủ động tìm đến',
        tuHoaCat: 'Thích ứng linh hoạt, tỏa sáng khi xuất hành',
        luuCat: 'Thuận di chuyển, mở chi nhánh, giao thương',
        binhHoa: 'Đối ngoại và di chuyển êm đẹp, ít trở ngại'
      },
      bad: {
        khongKiep: 'Đi xa dễ gặp sự cố, đổi lịch bất ngờ',
        kinhDaHoaLinh: 'Phòng va chạm giao thông, xích mích bên ngoài',
        hoaKy: 'Dễ gặp thị phi ngoài xã hội, vướng giấy tờ',
        hinhHoQuanPhu: 'Phòng vi phạm giao thông, phạt hành chính',
        tangKhocHu: 'Đi xa dễ cô đơn, mệt mỏi, khó thích nghi',
        daiTieuHao: 'Chi phí đi lại, giao lưu xã hội tăng mạnh',
        tuanTriet: 'Kế hoạch đi xa, mở thị trường dễ trì hoãn',
        phiKy: 'Áp lực xã hội dội về gia đạo và tâm lý',
        tuHoaKy: 'Hành xử thiếu kiềm chế làm mất cơ hội',
        luuHung: 'Giữ an toàn di chuyển, tránh nơi phức tạp',
        thanTrong: 'Chuẩn bị kỹ lịch trình và phương án dự phòng'
      }
    },
    'Tật Ách': {
      label: 'Tật Ách',
      good: {
        songLoc: 'Thể trạng ổn định, tinh thần lạc quan hồi phục',
        quyenLuc: 'Đề kháng vững vàng, giữ kỷ luật rèn luyện',
        khoaRescue: 'Gặp thầy thuốc giỏi, hóa giải sớm bất ổn',
        lucCat: 'Được gia đình chăm sóc, an tâm điều trị',
        daoHongHy: 'Khí sắc tươi tắn, ngủ ngon, giảm căng thẳng',
        thienMa: 'Thuận vận động thể chất, trị liệu phục hồi',
        phiCat: 'Cung ách dịu nhẹ, tăng khả năng tự chữa lành',
        tuHoaCat: 'Chủ động phòng bệnh sớm, giữ sức bền lâu',
        luuCat: 'Có lực cứu giải tốt, mệt nhẹ sớm hồi phục',
        binhHoa: 'Sức khỏe nền tảng duy trì ổn định'
      },
      bad: {
        khongKiep: 'Phòng bệnh khởi phát đột ngột, sự cố bất ngờ',
        kinhDaHoaLinh: 'Nguy cơ chấn thương, viêm cấp, huyết áp',
        hoaKy: 'Dễ gặp bệnh âm ỉ, tiêu hóa hoặc lo âu',
        hinhHoQuanPhu: 'Cảnh giác giao thông, té ngã, phẫu thuật',
        tangKhocHu: 'Mất ngủ, stress kéo dài, suy giảm hô hấp',
        daiTieuHao: 'Giảm sức bền, tốn chi phí thuốc men điều trị',
        tuanTriet: 'Bệnh nhẹ chậm dứt, cần kiên trì điều trị',
        phiKy: 'Áp lực công việc, tiền bạc làm suy nhược',
        tuHoaKy: 'Sinh hoạt thất thường, chủ quan dễ nặng bệnh',
        luuHung: 'Khám sức khỏe định kỳ, lái xe cẩn thận',
        thanTrong: 'Ăn ngủ điều độ, tầm soát sức khỏe sớm'
      }
    },
    'Tài Bạch': {
      label: 'Tài Bạch',
      good: {
        songLoc: 'Thu chính phụ cùng tăng, thuận chốt đơn lớn',
        quyenLuc: 'Điều phối ngân sách, tăng giá trị hợp đồng',
        khoaRescue: 'Tài chính minh bạch, quý nhân gỡ nút vốn',
        lucCat: 'Cộng sự, khách tin cậy giúp tăng doanh thu',
        daoHongHy: 'Thuận nguồn thu dịch vụ, thẩm mỹ, giao tiếp',
        thienMa: 'Dòng tiền xoay nhanh qua thương mại, giao vận',
        phiCat: 'Tài khí thông suốt, tăng thu nhập chủ động',
        tuHoaCat: 'Giữ tiền chắc chắn, tái đầu tư sinh lời',
        luuCat: 'Vượng tài lộc, dễ có thưởng hoặc nguồn thu mới',
        binhHoa: 'Thu chi cân đối, phù hợp tích lũy an toàn'
      },
      bad: {
        khongKiep: 'Ban đầu vất vả, hợp vay đầu tư; hội Sát Hao mới hao tài',
        kinhDaHoaLinh: 'Cạnh tranh gay gắt, dễ xuống tiền sai nhịp',
        hoaKy: 'Trễ công nợ, tranh chấp lời hoặc chi phát sinh',
        hinhHoQuanPhu: 'Phòng phạt hợp đồng, thuế phí, kiện tiền bạc',
        tangKhocHu: 'Áp lực tài chính kéo dài, chậm quay vòng vốn',
        daiTieuHao: 'Tiền vào dễ thoát nhanh cho chi bắt buộc',
        tuanTriet: 'Nguồn thu chậm mở, lợi nhuận về muộn',
        phiKy: 'Rủi ro bên ngoài gây hụt thanh khoản, lỗ vốn',
        tuHoaKy: 'Chi tiêu cảm tính làm thất thoát tích lũy',
        luuHung: 'Tránh vay mạo hiểm, giữ quỹ dự phòng tiền mặt',
        thanTrong: 'Kiểm soát dòng tiền, ưu tiên kênh an toàn'
      }
    },
    'Tử Tức': {
      label: 'Tử Tức',
      good: {
        songLoc: 'Con cái hiếu thuận, đón tin vui học tập, sinh nở',
        quyenLuc: 'Con cái tự lập tốt, dẫn dắt lớp trẻ thuận',
        khoaRescue: 'Con cái thông minh, thi cử đỗ đạt thuận lợi',
        lucCat: 'Gia đình sum vầy, nhiều người phụ chăm con',
        daoHongHy: 'Đón tin vui bầu bí, sinh con, gắn kết ấm áp',
        thienMa: 'Con cái có dịp đi xa học tập, trưởng thành',
        phiCat: 'Nhân duyên con cái mang niềm vui, động lực',
        tuHoaCat: 'Tình cảm cha mẹ con sâu sắc, nề nếp',
        luuCat: 'Thuận kế hoạch sinh con, đầu tư giáo dục',
        binhHoa: 'Nhịp sinh hoạt, học tập của con ổn định'
      },
      bad: {
        khongKiep: 'Lưu tâm sức khỏe thai kỳ hoặc tâm tính con',
        kinhDaHoaLinh: 'Căng thẳng dạy con, bất đồng thế hệ',
        hoaKy: 'Lo âu chuyện học hành, hiểu lầm thế hệ trẻ',
        hinhHoQuanPhu: 'Lưu ý an toàn vui chơi, giấy tờ con cái',
        tangKhocHu: 'Dễ muộn phiền, lo nghĩ nhiều về con cái',
        daiTieuHao: 'Chi phí nuôi dạy, học hành của con tăng cao',
        tuanTriet: 'Chuyện sinh nở, gắn kết con cần kiên nhẫn',
        phiKy: 'Áp lực bên ngoài làm giảm thời gian bên con',
        tuHoaKy: 'Kỳ vọng quá mức dễ khiến con thu mình',
        luuHung: 'Chú ý sức khỏe con nhỏ, kiên nhẫn lắng nghe',
        thanTrong: 'Cân đối thời gian gia đình, đồng hành cùng con'
      }
    },
    'Phu Thê': {
      label: 'Phu Thê',
      good: {
        songLoc: 'Vợ chồng đồng lòng gây dựng kinh tế vững',
        quyenLuc: 'Bạn đời vững vị thế, tôn trọng lẫn nhau',
        khoaRescue: 'Vợ chồng thấu hiểu, đối thoại hóa giải mâu thuẫn',
        lucCat: 'Hôn nhân được gia đình ủng hộ, bạn đời trợ',
        daoHongHy: 'Tình cảm thăng hoa, dễ gặp duyên hoặc cưới hỏi',
        thienMa: 'Thuận du lịch chung hoặc kết duyên phương xa',
        phiCat: 'Tình cảm gắn bó, bạn đời làm chỗ dựa vững',
        tuHoaCat: 'Cam kết bền lâu, biết vun đắp mái ấm',
        luuCat: 'Vượng duyên lành, thuận ra mắt, hâm nóng tình',
        binhHoa: 'Tình cảm, hôn nhân giữ nhịp êm ấm'
      },
      bad: {
        khongKiep: 'Tình cảm biến cố bất ngờ, thử thách niềm tin',
        kinhDaHoaLinh: 'Dễ tranh cãi nóng nảy làm tổn thương nhau',
        hoaKy: 'Hiểu lầm, ghen tuông làm giãn khoảng cách',
        hinhHoQuanPhu: 'Cảnh giác xung đột rạn nứt, ly thân, pháp lý',
        tangKhocHu: 'Dễ tủi thân, cô đơn hoặc buồn chuyện gia đạo',
        daiTieuHao: 'Tranh luận vì áp lực tiền bạc, chi tiêu chung',
        tuanTriet: 'Nhân duyên đến chậm, cần kiên trì dung hòa',
        phiKy: 'Áp lực ngoài hoặc người thứ ba dễ xen ngang',
        tuHoaKy: 'Tự rút lui cảm xúc khiến quan hệ nguội lạnh',
        luuHung: 'Hạ cái tôi, tránh quyết định vội về hôn nhân',
        thanTrong: 'Lắng nghe chân thành, minh bạch tài chính chung'
      }
    },
    'Huynh Đệ': {
      label: 'Huynh Đệ',
      good: {
        songLoc: 'Anh em hòa thuận, tăng quỹ dự phòng',
        quyenLuc: 'Anh em vững vị thế, trợ uy tín nhà',
        khoaRescue: 'Anh em thân tình, hỗ trợ kịp thời',
        lucCat: 'Ruột thịt gắn bó, chia sẻ nguồn lực',
        daoHongHy: 'Anh em sum họp, đón nhiều tin vui',
        thienMa: 'Anh em nhiều nơi, tương trợ linh hoạt',
        phiCat: 'Nguồn lực anh em, quỹ dự phòng tăng',
        tuHoaCat: 'Tình nghĩa anh em bền chặt dài lâu',
        luuCat: 'Kết nối anh em, tăng khoản tiết kiệm',
        binhHoa: 'Anh em hòa nhã, quỹ dự phòng ổn'
      },
      bad: {
        khongKiep: 'Dễ xa anh em hoặc hụt quỹ dự phòng',
        kinhDaHoaLinh: 'Bất hòa lời nói với người ngang hàng',
        hoaKy: 'Hiểu lầm anh em, thiếu đồng thuận',
        hinhHoQuanPhu: 'Phòng tranh chấp tài sản, thừa kế',
        tangKhocHu: 'Lo âu chuyện anh em, thiếu đồng cảm',
        daiTieuHao: 'Chi giúp anh em, rút quỹ việc gấp',
        tuanTriet: 'Anh em ở xa, hỗ trợ qua lại hạn chế',
        phiKy: 'Áp lực tiền bạc giảm gắn kết anh em',
        tuHoaKy: 'Tự ái giữ khoảng cách, nhạt tình thân',
        luuHung: 'Tránh hùn hạp mạo hiểm với anh em',
        thanTrong: 'Ôn hòa, rõ ràng tiền bạc giữ tình thân'
      }
    },
    finance: {
      label: 'Tài Chính & Dòng Tiền',
      good: {
        songLoc: 'Dòng tiền tăng mạnh, thuận chốt hợp đồng lớn',
        quyenLuc: 'Điều hành tài chính, nâng quy mô và biên lợi',
        khoaRescue: 'Tài chính minh bạch, quý nhân gỡ nút dòng tiền',
        lucCat: 'Đối tác uy tín góp vốn, tăng hiệu suất bán',
        daoHongHy: 'Thuận nguồn thu thương hiệu, dịch vụ, đối ngoại',
        thienMa: 'Tiền xoay vòng nhanh qua giao thương đa vùng',
        phiCat: 'Tài khí kích hoạt, nguồn thu mới chảy về',
        tuHoaCat: 'Tích lũy chắc chắn, tăng tài sản ròng bền',
        luuCat: 'Vượng tài lộc, dễ có thưởng hoặc thương vụ tốt',
        binhHoa: 'Dòng tiền thu chi cân đối, tích lũy an toàn'
      },
      bad: {
        khongKiep: 'Ban đầu vất vả, hợp vay đầu tư; hội Sát Hao mới mất vốn',
        kinhDaHoaLinh: 'Cạnh tranh gay gắt, dễ xuống tiền sai nhịp',
        hoaKy: 'Trễ công nợ, tranh chấp lời hoặc chi phát sinh',
        hinhHoQuanPhu: 'Phòng phạt hợp đồng, thuế phí, kiện tiền bạc',
        tangKhocHu: 'Áp lực thanh khoản, chậm nhịp quay vòng vốn',
        daiTieuHao: 'Tiền vào thoát nhanh cho chi bắt buộc',
        tuanTriet: 'Lợi nhuận chậm tiến độ, dòng tiền về trễ',
        phiKy: 'Sức ép bên ngoài gây thâm hụt hoặc lỗ vốn',
        tuHoaKy: 'Chi tiêu cảm tính làm hao hụt tích lũy',
        luuHung: 'Giữ tiền mặt dự phòng, tránh vay mạo hiểm',
        thanTrong: 'Kiểm soát chi phí, rà kỹ điều khoản thanh toán'
      }
    },
    bds: {
      label: 'Nhà Đất & Bất Động Sản',
      good: {
        songLoc: 'Thuận mua bán nhà đất lời, thu thuê ổn định',
        quyenLuc: 'Sở hữu, nâng cấp nhà đất vị trí đẹp, quy mô',
        khoaRescue: 'Pháp lý sổ đỏ minh bạch, thuận sang tên',
        lucCat: 'Thuận góp vốn người thân mua thêm tài sản',
        daoHongHy: 'Đón tin vui an cư, tân gia, sửa tổ ấm',
        thienMa: 'Cơ hội đất trục giao thương hoặc đổi chỗ ở',
        phiCat: 'Bất động sản tụ khí, dễ chốt giao dịch lời',
        tuHoaCat: 'Nắm giữ dài hạn hiệu quả, điền sản bền giá',
        luuCat: 'Thuận tìm đất tốt, hoàn tất pháp lý mặt bằng',
        binhHoa: 'Tài sản ổn định, bảo toàn nhà đất và giảm nợ'
      },
      bad: {
        khongKiep: 'Hợp vay mua nhà đất nếu giữ vốn; hội Sát Hao mới kẹt',
        kinhDaHoaLinh: 'Va chạm hàng xóm, đội thợ hoặc hỏng hạ tầng',
        hoaKy: 'Trục trặc pháp lý, chậm sang tên, vướng quy hoạch',
        hinhHoQuanPhu: 'Phòng tranh chấp ranh giới, cọc, kiện xây dựng',
        tangKhocHu: 'Nhà cửa xuống cấp, nặng tâm lý vì chậm bán',
        daiTieuHao: 'Chi phí sửa chữa hoặc lãi vay nhà đất tăng',
        tuanTriet: 'Giao dịch kéo dài thương lượng, chậm chốt giá',
        phiKy: 'Rủi ro quy hoạch, áp lực tài chính cắt tài sản',
        tuHoaKy: 'Dễ bán vội hoặc xuống cọc thiếu kiểm chứng',
        luuHung: 'Hạn chế lướt sóng vay ngắn; kiểm kỹ quy hoạch',
        thanTrong: 'Ưu tiên pháp lý an toàn và dòng tiền trả nợ'
      }
    },
    career: {
      label: 'Sự Nghiệp & Công Danh',
      good: {
        songLoc: 'Công việc tăng thu vượt trội, thuận ký dự án',
        quyenLuc: 'Thăng tiến chức vụ, nắm quyền quản lý điều hành',
        khoaRescue: 'Đạt chứng chỉ, ghi điểm cấp trên, xử lý êm',
        lucCat: 'Cộng sự giỏi đồng hành, quý nhân tiến cử',
        daoHongHy: 'Thuận ngành giao tiếp, thương hiệu, được quý mến',
        thienMa: 'Bứt phá nhờ công tác xa, mở thị trường mới',
        phiCat: 'Công danh mở rộng, dự án trọng điểm tìm đến',
        tuHoaCat: 'Phát huy sở trường tạo nền sự nghiệp bền',
        luuCat: 'Thuận thăng chức, mở rộng chuyên môn mới',
        binhHoa: 'Công việc ổn định, tích lũy uy tín nghề'
      },
      bad: {
        khongKiep: 'Ban đầu vất vả mới bền; hội Sát Hao/Kỵ Hình mới rủi ro',
        kinhDaHoaLinh: 'Áp lực chỉ tiêu, cạnh tranh và va chạm công sở',
        hoaKy: 'Dễ vướng thị phi công sở, lỗi văn bản',
        hinhHoQuanPhu: 'Phòng sai quy trình, hợp đồng, thanh tra kỷ luật',
        tangKhocHu: 'Dễ kiệt sức, giảm động lực khi đổi môi trường',
        daiTieuHao: 'Công sức bỏ nhiều nhưng thành quả chưa tương xứng',
        tuanTriet: 'Thăng tiến chậm mở bước đầu, cần kiên nhẫn',
        phiKy: 'Áp lực cấp trên, sự cố đối tác cản tiến độ',
        tuHoaKy: 'Đổi hướng thiếu cân nhắc hoặc tự tạo rào cản',
        luuHung: 'Giữ vững vị trí, làm chặt hồ sơ, tránh đối đầu',
        thanTrong: 'Giữ kỷ luật chuyên môn, minh bạch văn bản'
      }
    },
    health: {
      label: 'Sức Khỏe & Tai Ách',
      good: {
        songLoc: 'Thể trạng dồi dào sinh lực, hấp thu tốt',
        quyenLuc: 'Đề kháng vững vàng, giữ kỷ luật tập luyện',
        khoaRescue: 'Gặp thầy thuốc giỏi, phát hiện và xử lý sớm',
        lucCat: 'Gia đình chăm sóc chu đáo, phục hồi thuận',
        daoHongHy: 'Khí huyết hài hòa, cải thiện giấc ngủ',
        thienMa: 'Thuận rèn luyện thể lực, trị liệu phục hồi',
        phiCat: 'Lực cứu giải mạnh, giảm nguy cơ bệnh tật',
        tuHoaCat: 'Chủ động phòng ngừa sớm, giữ sức bền bỉ',
        luuCat: 'Có trợ lực bình an, vấn đề nhỏ sớm ổn định',
        binhHoa: 'Sức khỏe tổng thể bình ổn, ít bất thường'
      },
      bad: {
        khongKiep: 'Phòng bệnh khởi phát đột ngột, sự cố bất ngờ',
        kinhDaHoaLinh: 'Phòng chấn thương, viêm cấp, tim mạch huyết áp',
        hoaKy: 'Dễ bệnh âm ỉ, tiêu hóa, thị lực, áp lực tâm',
        hinhHoQuanPhu: 'Phòng tai nạn giao thông, té ngã, phẫu thuật',
        tangKhocHu: 'Mất ngủ, lo âu kéo dài, suy giảm hô hấp',
        daiTieuHao: 'Giảm sức bền, tốn chi phí thăm khám điều trị',
        tuanTriet: 'Bệnh trạng kéo dài hơn dự kiến, cần kiên trì',
        phiKy: 'Căng thẳng công việc, tiền bạc làm giảm miễn dịch',
        tuHoaKy: 'Sinh hoạt thất thường, chậm khám dễ nặng thêm',
        luuHung: 'Tầm soát định kỳ, lái xe an toàn, ngủ đúng giờ',
        thanTrong: 'Tránh quá sức, hạn chế kích thích, thư giãn'
      }
    },
    love: {
      label: 'Tình Cảm & Hôn Nhân',
      good: {
        songLoc: 'Tình cảm thiết thực, vợ chồng đồng lòng kinh tế',
        quyenLuc: 'Quan hệ có điểm tựa vững, tôn trọng nhau',
        khoaRescue: 'Đối thoại chân thành, hóa giải kịp hiểu lầm',
        lucCat: 'Gia đình ủng hộ, bạn đời trợ giúp tổ ấm',
        daoHongHy: 'Đào hoa vượng, dễ gặp ý trung nhân, cưới hỏi',
        thienMa: 'Cùng du lịch, đổi mới hoặc kết duyên phương xa',
        phiCat: 'Tình cảm nảy nở tự nhiên, gắn kết bình yên',
        tuHoaCat: 'Cam kết hôn nhân bền vững, giữ lửa lâu dài',
        luuCat: 'Thuận hẹn hò nghiêm túc, đính ước, hàn gắn',
        binhHoa: 'Tình cảm và hôn nhân giữ nhịp êm ấm'
      },
      bad: {
        khongKiep: 'Tình cảm biến cố bất ngờ, thử thách lòng tin',
        kinhDaHoaLinh: 'Dễ tranh cãi gay gắt, lời nói gây tổn thương',
        hoaKy: 'Hiểu lầm, nghi kỵ làm nới rộng khoảng cách',
        hinhHoQuanPhu: 'Phòng xung đột dẫn tới ly thân, pháp lý hôn nhân',
        tangKhocHu: 'Dễ cô đơn, buồn phiền, áp lực chuyện gia đạo',
        daiTieuHao: 'Mâu thuẫn dễ nảy từ áp lực chi tiêu chung',
        tuanTriet: 'Duyên chậm kết nối, cần kiên nhẫn vượt thử thách',
        phiKy: 'Yếu tố ngoài hoặc người thứ ba gây xáo trộn',
        tuHoaKy: 'Im lặng thu mình hoặc cảm tính lỡ hàn gắn',
        luuHung: 'Kiểm soát cảm xúc, tránh quyết định vội hôn nhân',
        thanTrong: 'Chia sẻ thẳng thắn, minh bạch đời sống chung'
      }
    },
    longevity: {
      label: 'Vận Trình & Thọ Khảo',
      good: {
        songLoc: 'Sinh khí dồi dào, tài chính và sức khỏe thuận',
        quyenLuc: 'Bản lĩnh tự chủ vững, vượt áp lực lớn',
        khoaRescue: 'Cứu Giải che chở, giảm tai ách',
        lucCat: 'Gia đình, quý nhân hỗ trợ đúng bước ngoặt',
        daoHongHy: 'Tinh thần lạc quan, gia đạo nhiều niềm vui',
        thienMa: 'Khí lực linh hoạt, thích ứng hoàn cảnh mới',
        phiCat: 'Tứ Hóa trợ sinh, vận thuận an toàn',
        tuHoaCat: 'Nội lực và phúc ấm cân bằng',
        luuCat: 'Nâng đỡ rõ rệt, thuận triển khai',
        binhHoa: 'Vận trình cân bằng, ít rủi ro đột biến'
      },
      bad: {
        khongKiep: 'Phòng biến cố đột ngột sức khỏe, an toàn',
        kinhDaHoaLinh: 'Phòng tai nạn ngoại cảnh, va chạm, bệnh cấp',
        hoaKy: 'Áp lực tinh thần, dễ thị phi sức khỏe',
        hinhHoQuanPhu: 'Phòng giao thông, phẫu thuật, pháp lý căng',
        tangKhocHu: 'Suy giảm tinh thần, mất ngủ, hao nguyên khí',
        daiTieuHao: 'Tiêu hao đồng thời thể lực và dự phòng',
        tuanTriet: 'Vận có lực hãm, thận trọng mọi bước chuyển',
        phiKy: 'Song Kỵ / Phi Kỵ tăng rủi ro kép',
        tuHoaKy: 'Thiếu phòng bị làm tăng rủi ro',
        luuHung: 'Cần giữ an toàn, khám sức khỏe định kỳ',
        thanTrong: 'Sinh hoạt điều độ, giữ quỹ dự phòng rủi ro'
      }
    }
  });

  var DOMAIN_ALIASES = Object.freeze({
    taiChinh: 'finance',
    nhaDatBds: 'bds',
    ngheNghiep: 'career',
    benhTat: 'health',
    tinhCam: 'love'
  });

  function resolveDomainKey(domainKey) {
    if (!domainKey) return 'Mệnh';
    if (DOMAIN_EVENT_TEMPLATES[domainKey]) return domainKey;
    if (DOMAIN_ALIASES[domainKey]) return DOMAIN_ALIASES[domainKey];
    var raw = String(domainKey).replace(/^palace:/i, '').trim();
    if (DOMAIN_EVENT_TEMPLATES[raw]) return raw;
    if (DOMAIN_ALIASES[raw]) return DOMAIN_ALIASES[raw];
    return 'Mệnh';
  }

  // =========================================================================
  // 4. Deduplicated 3-School Signal Code Catalog (26-bit Layout)
  // =========================================================================
  var SIGNAL_CODE_CATALOG = Object.freeze({
    PALACES_ORDER: [
      'Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch',
      'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách',
      'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'
    ],
    TUHOA_STARS: [
      'Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương',
      'Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm',
      'Thiên Đồng', 'Cự Môn', 'Tham Lang', 'Hữu Bật',
      'Văn Xương', 'Văn Khúc', 'Tả Phụ', 'Thiên Khôi'
    ],
    // NAM PHÁI CHUNG Good (0..27 <= 31, 5 bits) — deduplicated Nam Phái + Ứng Dụng + Hiện Đại/Bửu Đình
    NPC_GOOD: [
      { cat: 'binhHoa', stars: 'Bình hòa cung hạn', delta: 0 },
      { cat: 'songLoc', stars: 'Hóa Lộc và Lộc Tồn (Song Lộc)', delta: 12 },
      { cat: 'songLoc', stars: 'Hóa Lộc hoặc Lộc Tồn tụ trục', delta: 7 },
      { cat: 'quyenLuc', stars: 'Chính tinh Miếu Vượng đắc thế', delta: 9 },
      { cat: 'quyenLuc', stars: 'Hóa Quyền hội Tam Phương', delta: 7 },
      { cat: 'khoaRescue', stars: 'Hóa Khoa điều hòa giải ách', delta: 8 },
      { cat: 'khoaRescue', stars: 'Thiên Lương, Ân Quang và Thiên Quý phò trợ', delta: 7 },
      { cat: 'khoaRescue', stars: 'Thiên Giải, Địa Giải và Giải Thần', delta: 6 },
      { cat: 'lucCat', stars: 'Tả Phụ, Hữu Bật trợ lực', delta: 7 },
      { cat: 'lucCat', stars: 'Thiên Khôi, Thiên Việt quý nhân nâng đỡ', delta: 7 },
      { cat: 'lucCat', stars: 'Văn Xương, Văn Khúc khai thông trí tuệ', delta: 6 },
      { cat: 'daoHongHy', stars: 'Đào Hoa, Hồng Loan và Thiên Hỷ', delta: 6 },
      { cat: 'thienMa', stars: 'Thiên Mã kích hoạt bứt phá', delta: 6 },
      { cat: 'songLoc', stars: 'Lộc Mã giao trì sinh vượng khí', delta: 10 },
      { cat: 'quyenLuc', stars: 'Khoa Quyền Lộc hội chiếu Tam Phương', delta: 12 },
      { cat: 'lucCat', stars: 'Lục Cát tinh hội tụ hỗ trợ', delta: 9 },
      // Merged from Ứng Dụng (unique, non-overlapping)
      { cat: 'luuCat', stars: 'Can năm tương sinh hoặc tỷ hòa Bản Mệnh', delta: 5 },
      { cat: 'luuCat', stars: 'Lưu Lộc Tồn tụ trục hỗ trợ thực tế', delta: 7 },
      { cat: 'luuCat', stars: 'Lưu Lộc kết hợp Lưu Khoa thuận triển khai', delta: 9 },
      { cat: 'luuCat', stars: 'Lưu Thiên Mã mở cơ hội dịch chuyển', delta: 6 },
      { cat: 'luuCat', stars: 'Thân cư bản cung định hình hậu vận', delta: 6 },
      { cat: 'luuCat', stars: 'Can năm sinh Bản Mệnh kèm Lưu Lộc Tồn', delta: 10 },
      { cat: 'luuCat', stars: 'Vòng Thái Tuế hòa hợp đúng thời điểm', delta: 6 },
      // Merged from Bửu Đình / Hiện Đại
      { cat: 'khoaRescue', stars: 'Tuần sạch sát kìm giữ tại cung Tật Ách', delta: 8 },
      { cat: 'khoaRescue', stars: 'Tuần Triệt chế sát giữ nền ổn định', delta: 6 },
      // 3-tier Khong Kiep: Dụng Không Kiếp đơn thuần (vay đầu tư / mua nhà đất)
      { cat: 'thienMa', stars: 'Dụng Không Kiếp đơn thuần (vay đầu tư hoặc mua nhà đất)', delta: 4 },
      // Phản Vi Kỳ Cách & Minh Lộc Ám Lộc (giữ nguyên bitmask 5-bit 0..31)
      { cat: 'songLoc', stars: 'Phản Vi Kỳ Cách: Tam Không đắc Song Lộc, Hóa Khoa chế sát; vất vả xoay vốn trước mới tụ bền', delta: 10 },
      { cat: 'songLoc', stars: 'Minh Lộc Ám Lộc / Mạch Lộc chuyển Kỵ về cung nội tại', delta: 11 }
    ],
    // NAM PHÁI CHUNG Bad (0..27 <= 31, 5 bits) — deduplicated Nam Phái + Ứng Dụng + Hiện Đại/Bửu Đình
    NPC_BAD: [
      { cat: 'thanTrong', stars: 'Không gặp sát tinh xung phá nặng', delta: 0 },
      { cat: 'khongKiep', stars: 'Địa Không, Địa Kiếp đồng chiếu', delta: -13 },
      { cat: 'khongKiep', stars: 'Địa Không hoặc Địa Kiếp áp sát', delta: -8 },
      { cat: 'kinhDaHoaLinh', stars: 'Kình Dương, Đà La kẹp trục', delta: -8 },
      { cat: 'kinhDaHoaLinh', stars: 'Hỏa Tinh, Linh Tinh kích xung', delta: -8 },
      { cat: 'kinhDaHoaLinh', stars: 'Lục Sát tinh hội tụ nhiều vị trí', delta: -12 },
      { cat: 'hoaKy', stars: 'Hóa Kỵ gốc tọa hoặc xung cung hạn', delta: -9 },
      { cat: 'hinhHoQuanPhu', stars: 'Thiên Hình, Bạch Hổ và Quan Phù', delta: -9 },
      { cat: 'tangKhocHu', stars: 'Tang Môn, Thiên Khốc và Thiên Hư', delta: -7 },
      { cat: 'tangKhocHu', stars: 'Cô Thần, Quả Tú gây cảm giác đơn độc', delta: -5 },
      { cat: 'daiTieuHao', stars: 'Đại Hao, Tiểu Hao gây hao tán', delta: -7 },
      { cat: 'daiTieuHao', stars: 'Phá Quân hoặc Thất Sát hãm địa', delta: -8 },
      { cat: 'tuanTriet', stars: 'Tuần Triệt án ngữ làm chậm nhịp mở vận', delta: -6 },
      { cat: 'tuanTriet', stars: 'Chính tinh hãm địa thiếu lực nâng đỡ', delta: -7 },
      { cat: 'tuanTriet', stars: 'Tuần hoặc Triệt đóng tại cung hạn', delta: -4 },
      { cat: 'khongKiep', stars: 'Không Kiếp gặp Kình Đà đồng trục', delta: -15 },
      // Merged from Ứng Dụng (unique, non-overlapping)
      { cat: 'luuHung', stars: 'Lưu Kình Dương, Lưu Đà La áp sát trục hạn', delta: -7 },
      { cat: 'luuHung', stars: 'Lưu Tang Môn, Lưu Bạch Hổ gây áp lực', delta: -7 },
      { cat: 'luuHung', stars: 'Địa Chi năm xung Thái Tuế hoặc Tuế Phá', delta: -8 },
      { cat: 'luuHung', stars: 'Ngũ hành Can năm khắc chế Bản Mệnh', delta: -6 },
      { cat: 'luuHung', stars: 'Lưu Kỵ gặp Lưu Kình Đà cần phòng thủ', delta: -12 },
      { cat: 'luuHung', stars: 'Xung Thái Tuế kèm Lưu Tang Hổ biến động', delta: -11 },
      { cat: 'luuHung', stars: 'Lưu Đại Hao tác động trục hạn gây hao', delta: -6 },
      // Merged from Hiện Đại / Bửu Đình mortality & collision rules
      { cat: 'khongKiep', stars: 'Liêm Tham hoặc Liêm Sát gặp sát kỵ nặng', delta: -12 },
      { cat: 'hinhHoQuanPhu', stars: 'Thiên Thương, Thiên Sứ và Bệnh Phù hội sát', delta: -13 },
      { cat: 'tuanTriet', stars: 'Đế Phủ Tướng Liêm ngộ Triệt hoặc Lộc phùng Phá', delta: -12 },
      { cat: 'kinhDaHoaLinh', stars: 'Tiểu hạn trùng hoặc xung trực tiếp Đại vận', delta: -11 },
      { cat: 'tangKhocHu', stars: 'Lưu Thái Tuế, Tuế Phá và Thiên Hư hội Tang Hổ', delta: -11 },
      // 3-tier Khong Kiep: Tầng 2 (+ Lục sát + Hao Bại) và Tầng 3 (+ Kỵ/Hình)
      { cat: 'khongKiep', stars: 'Không Kiếp hội Lục sát tinh và Hao Bại (tầng 2: hao tán rủi ro)', delta: -12 },
      { cat: 'khongKiep', stars: 'Không Kiếp + Sát + Hao Bại + Kỵ/Hình (tầng 3: phạm pháp, làm liều)', delta: -16 }
    ],
    // Phi Tinh Good (0..15, 4 bits)
    PT_GOOD: [
      { cat: 'binhHoa', text: 'Tuyến Phi Hóa chưa có cát hóa kích thẳng', delta: 0 },
      { cat: 'phiCat', text: 'Đại vận phi Hóa Lộc nhập bản cung', delta: 11 },
      { cat: 'phiCat', text: 'Đại vận phi Hóa Quyền nhập bản cung', delta: 9 },
      { cat: 'phiCat', text: 'Đại vận phi Hóa Khoa trợ lực bản cung', delta: 8 },
      { cat: 'phiCat', text: 'Đại vận phi Lộc hoặc Khoa hội Tam Phương', delta: 6 },
      { cat: 'phiCat', text: 'Cung mục tiêu phi Lộc hoặc Khoa hồi ứng Đại vận', delta: 6 },
      { cat: 'phiCat', text: 'Lưu Hóa Lộc nhập thẳng bản cung hoặc đối cung', delta: 12 },
      { cat: 'phiCat', text: 'Lưu Hóa Lộc hội Tam Phương bản cung', delta: 7 },
      { cat: 'phiCat', text: 'Lưu Hóa Quyền nhập hoặc hội bản cung', delta: 6 },
      { cat: 'phiCat', text: 'Lưu Hóa Khoa trợ lực bản cung và Tiểu hạn', delta: 8 },
      { cat: 'phiCat', text: 'Lưu Hóa Lộc và Hóa Quyền cùng chiếu trục', delta: 11 },
      { cat: 'phiCat', text: 'Lưu Hóa Lộc và Hóa Khoa đồng hội Tam Phương', delta: 10 },
      { cat: 'phiCat', text: 'Đại vận và Lưu niên cùng phi Lộc trợ bản cung', delta: 13 },
      { cat: 'phiCat', text: 'Lưu Hóa Lộc nhập Tiểu hạn kích hoạt cơ hội', delta: 7 },
      { cat: 'phiCat', text: 'Lưu Hóa Khoa hóa giải xung lực tại cung hạn', delta: 7 },
      { cat: 'phiCat', text: 'Giao Lộc Quyền Khoa nhiều tầng hỗ trợ', delta: 14 }
    ],
    // Phi Tinh Bad (0..15, 4 bits)
    PT_BAD: [
      { cat: 'thanTrong', text: 'Không ghi nhận Phi Hóa Kỵ xung phá trực tiếp', delta: 0 },
      { cat: 'phiKy', text: 'Đại vận phi Hóa Kỵ xung chiếu trực diện bản cung', delta: -14 },
      { cat: 'phiKy', text: 'Đại vận phi Hóa Kỵ nhập thẳng bản cung', delta: -9 },
      { cat: 'phiKy', text: 'Cung mục tiêu phi Hóa Kỵ xung chiếu Đại vận', delta: -8 },
      { cat: 'phiKy', text: 'Lưu Hóa Kỵ xung chiếu trực diện bản cung', delta: -13 },
      { cat: 'phiKy', text: 'Lưu Hóa Kỵ nhập thẳng bản cung', delta: -9 },
      { cat: 'phiKy', text: 'Lưu Hóa Kỵ hội Tam Phương bản cung', delta: -6 },
      { cat: 'phiKy', text: 'Lưu Hóa Kỵ nhập cung Đại vận hoặc Tiểu hạn', delta: -8 },
      { cat: 'phiKy', text: 'Song Kỵ (Đại vận Kỵ và Lưu Kỵ) cùng xung chiếu', delta: -16 },
      { cat: 'phiKy', text: 'Song Kỵ (Niên Kỵ và Lưu Kỵ) đồng kích áp lực', delta: -15 },
      { cat: 'phiKy', text: 'Lộc Kỵ đồng cung gây được mất đan xen', delta: -7 },
      { cat: 'phiKy', text: 'Phi Kỵ nhập đối cung kéo theo thị phi cản trở', delta: -10 },
      { cat: 'phiKy', text: 'Lưu Kỵ gặp Tuần Triệt làm trắc trở bước tiến', delta: -8 },
      { cat: 'phiKy', text: 'Phi Hóa Kỵ chéo trục giữa cung hạn và bản cung', delta: -7 },
      { cat: 'phiKy', text: 'Tuyến Phi Kỵ hội Sát tinh tạo áp lực kép', delta: -14 },
      { cat: 'phiKy', text: 'Hóa Kỵ xung chiếu đòi hỏi kiểm soát rủi ro chặt', delta: -10 }
    ],
    // Khâm Thiên Good (0..7, 3 bits)
    KT_GOOD: [
      { cat: 'binhHoa', text: 'Niên Hóa và Tự Hóa giữ thế quân bình', delta: 0 },
      { cat: 'tuHoaCat', text: 'Sinh Niên Hóa Lộc hoặc Quyền tọa cung hạn', delta: 8 },
      { cat: 'tuHoaCat', text: 'Sinh Niên Hóa Khoa giữ sáng suốt và bền vững', delta: 7 },
      { cat: 'tuHoaCat', text: 'Tự Hóa Hướng Tâm cát kích hoạt lực tụ khí', delta: 7 },
      { cat: 'tuHoaCat', text: 'Lai Nhân cung trùng hoặc liên kết trục cung hạn', delta: 8 },
      { cat: 'tuHoaCat', text: 'Niên Hóa và Tự Hóa Hướng Tâm đồng thuận', delta: 10 },
      { cat: 'tuHoaCat', text: 'Sinh Niên Lộc hội Tam Phương hỗ trợ bản cung', delta: 6 },
      { cat: 'tuHoaCat', text: 'Thế Âm Dương tinh hài hòa tại trục hạn', delta: 5 }
    ],
    // Khâm Thiên Bad (0..7, 3 bits)
    KT_BAD: [
      { cat: 'thanTrong', text: 'Không phát sinh Tự Hóa Kỵ hay Niên Kỵ xung', delta: 0 },
      { cat: 'tuHoaKy', text: 'Ly tâm Tự Hóa Kỵ phát tán năng lượng cung hạn', delta: -10 },
      { cat: 'tuHoaKy', text: 'Sinh Niên Hóa Kỵ tọa hoặc xung trực tiếp cung hạn', delta: -9 },
      { cat: 'tuHoaKy', text: 'Ly tâm Tự Hóa Kỵ trùng Sinh Niên Hóa Kỵ', delta: -14 },
      { cat: 'tuHoaKy', text: 'Tự Hóa Khoa hay Lộc ly tâm dễ hao tán công sức', delta: -5 },
      { cat: 'tuHoaKy', text: 'Niên Kỵ tại cung mục tiêu gây trăn trở dài hạn', delta: -7 },
      { cat: 'tuHoaKy', text: 'Tự Hóa Kỵ tại Tiểu hạn gây phân tán mục tiêu', delta: -8 },
      { cat: 'tuHoaKy', text: 'Lực Âm Dương mất cân bằng tại cung hạn', delta: -5 }
    ]
  });

  // =========================================================================
  // 5. Non-Overflowing 26-bit Signal Mask & 21-bit ĐV Score Mask
  // =========================================================================
  function clampCode(val, maxVal) {
    var n = Math.trunc(Number(val) || 0);
    if (n < 0) return 0;
    if (n > maxVal) return maxVal;
    return n;
  }

  /**
   * 26-bit mask (<= 30 bits, zero signed-32-bit overflow):
   *   bits  0..3  (4b): ptGood  (0..15)
   *   bits  4..7  (4b): ptBad   (0..15)
   *   bits  8..10 (3b): ktGood  (0..7)
   *   bits 11..13 (3b): ktBad   (0..7)
   *   bits 14..18 (5b): npcGood (0..31)
   *   bits 19..23 (5b): npcBad  (0..31)
   *   bits 24..25 (2b): flags   (0..3)
   */
  function packSignalMask(ctx) {
    var c = ctx || {};
    var ptG = clampCode(c.ptGood, 15);
    var ptB = clampCode(c.ptBad, 15);
    var ktG = clampCode(c.ktGood, 7);
    var ktB = clampCode(c.ktBad, 7);
    var npcG = clampCode(c.npcGood !== undefined ? c.npcGood : c.npGood, 31);
    var npcB = clampCode(c.npcBad !== undefined ? c.npcBad : c.npBad, 31);
    var flg = clampCode(c.flags, 3);
    return (
      (ptG) |
      (ptB << 4) |
      (ktG << 8) |
      (ktB << 11) |
      (npcG << 14) |
      (npcB << 19) |
      (flg << 24)
    ) >>> 0;
  }

  function unpackSignalMask(mask) {
    var m = (Number(mask) || 0) >>> 0;
    return {
      ptGood: m & 0xF,
      ptBad: (m >>> 4) & 0xF,
      ktGood: (m >>> 8) & 0x7,
      ktBad: (m >>> 11) & 0x7,
      npcGood: (m >>> 14) & 0x1F,
      npcBad: (m >>> 19) & 0x1F,
      flags: (m >>> 24) & 0x3
    };
  }

  /**
   * 21-bit ĐV Score Mask:
   *   bits  0..6  (7b): khamThien    [5..98]
   *   bits  7..13 (7b): phiTinh      [5..98]
   *   bits 14..20 (7b): namPhaiChung [5..98]
   */
  function packDvScoreMask(scores) {
    var s = scores || {};
    var sKt = clamp598(s.khamThien !== undefined ? s.khamThien : 50);
    var sPt = clamp598(s.phiTinh !== undefined ? s.phiTinh : 50);
    var npcRaw = s.namPhaiChung !== undefined
      ? s.namPhaiChung
      : (s.namPhai !== undefined ? s.namPhai : 50);
    var sNpc = clamp598(npcRaw);
    return ((sKt) | (sPt << 7) | (sNpc << 14)) >>> 0;
  }

  function unpackDvScoreMask(mask) {
    var m = (Number(mask) || 0) >>> 0;
    return {
      khamThien: clamp598(m & 0x7F),
      phiTinh: clamp598((m >>> 7) & 0x7F),
      namPhaiChung: clamp598((m >>> 14) & 0x7F)
    };
  }

  // =========================================================================
  // 6. Rule U3 Polarity Guard + Deterministic Compact Expander
  // =========================================================================
  function applySchoolPolarityGuard(params) {
    var rawScore = clamp598(params.rawScore);
    var goodDelta = Number(params.goodDelta) || 0;
    var badDelta = Number(params.badDelta) || 0;
    var hasGood = Boolean(params.hasGood);
    var hasBad = Boolean(params.hasBad);
    var baseScore = clamp598(params.baseScore);
    var isOverallWarn = params.overallTier === 'warn' || baseScore <= 45 || (Number(params.riskScore) || 0) >= 65;

    var guarded = rawScore;
    if (hasBad && !hasGood) {
      // School detects bad triggers without overriding good triggers -> NEVER force 'good' (>= 64)
      if (isOverallWarn || badDelta <= -10) {
        guarded = Math.min(guarded, 43);
      } else {
        guarded = Math.min(guarded, 56);
      }
    } else if (hasGood && hasBad) {
      var net = goodDelta + badDelta;
      if (isOverallWarn) {
        guarded = net <= 2 ? Math.min(guarded, 44) : Math.min(guarded, 57);
      } else if (net < 0) {
        guarded = Math.min(guarded, 58);
      }
    } else if (hasGood && !hasBad) {
      if (isOverallWarn && goodDelta < 12) {
        guarded = Math.min(guarded, 57);
      } else if (!isOverallWarn && goodDelta >= 8 && baseScore >= 52) {
        guarded = Math.max(guarded, 64);
      }
    } else if (isOverallWarn) {
      guarded = Math.min(guarded, 45);
    }

    return clamp598(guarded);
  }

  function expandCompact12CungDetail(compactData, palaceKey, sharedYearCtx, isDv, options) {
    var dKey = resolveDomainKey(palaceKey || 'Mệnh');
    var opts = options || {};
    var fullProse = Boolean(opts.fullProse);
    var compactMode = !fullProse;
    var tpl = (compactMode ? COMPACT_DOMAIN_EVENT_TEMPLATES[dKey] : DOMAIN_EVENT_TEMPLATES[dKey]) ||
      (compactMode ? COMPACT_DOMAIN_EVENT_TEMPLATES['Mệnh'] : DOMAIN_EVENT_TEMPLATES['Mệnh']);

    function adaptScopePhrase(txt) {
      var raw = String(txt || '');
      if (!isDv || !compactMode) return raw;
      return raw
        .replace(/\bVận năm\b/g, 'Đại vận')
        .replace(/\bvận năm\b/g, 'đại vận')
        .replace(/\bCan năm\b/g, 'Can Đại vận')
        .replace(/\bĐịa Chi năm\b/g, 'Chi Đại vận')
        .replace(/\bLưu Đại Hao\b/g, 'Đại Hao – Tiểu Hao')
        .replace(/\bLưu Lộc Tồn\b/g, 'Lộc Tồn')
        .replace(/\bLưu Lộc\b/g, 'Lộc Tồn')
        .replace(/\bLưu Khoa\b/g, 'Hóa Khoa')
        .replace(/\bLưu Mã\b/g, 'Thiên Mã')
        .replace(/\bLưu Kình Dương, Lưu Đà La\b/g, 'Kình Dương, Đà La')
        .replace(/\bLưu Tang Môn, Lưu Bạch Hổ\b/g, 'Tang Môn, Bạch Hổ')
        .replace(/\bLưu Tang Hổ\b/g, 'Tang Môn – Bạch Hổ')
        .replace(/\bLưu Kỵ\b/g, 'Hóa Kỵ');
    }

    var row = compactData || {};
    var syr = (sharedYearCtx && Array.isArray(sharedYearCtx.syr)) ? sharedYearCtx.syr : null;
    var sigMask = Array.isArray(row.dt) ? row.dt[0] : row.dt;
    var codes = unpackSignalMask(sigMask);
    var dvScores = (isDv && Array.isArray(row.dt) && row.dt.length >= 2) ? unpackDvScoreMask(row.dt[1]) : null;

    var baseScore = clamp598(
      isDv
        ? (row.score !== undefined ? row.score : 52)
        : (row.scorePct !== undefined ? row.scorePct : (row.score !== undefined ? row.score : 52))
    );
    var riskScore = Number.isFinite(row.riskScore) ? row.riskScore : (100 - baseScore);
    var overallTier = (row.tier === 'warn' || riskScore >= 65 || baseScore <= 45)
      ? 'warn'
      : verdictFromScore(baseScore).verdict;

    var ktG = SIGNAL_CODE_CATALOG.KT_GOOD[codes.ktGood] || SIGNAL_CODE_CATALOG.KT_GOOD[0];
    var ktB = SIGNAL_CODE_CATALOG.KT_BAD[codes.ktBad] || SIGNAL_CODE_CATALOG.KT_BAD[0];
    var ptG = SIGNAL_CODE_CATALOG.PT_GOOD[codes.ptGood] || SIGNAL_CODE_CATALOG.PT_GOOD[0];
    var ptB = SIGNAL_CODE_CATALOG.PT_BAD[codes.ptBad] || SIGNAL_CODE_CATALOG.PT_BAD[0];
    var npcG = SIGNAL_CODE_CATALOG.NPC_GOOD[codes.npcGood] || SIGNAL_CODE_CATALOG.NPC_GOOD[0];
    var npcB = SIGNAL_CODE_CATALOG.NPC_BAD[codes.npcBad] || SIGNAL_CODE_CATALOG.NPC_BAD[0];

    var starsTbl = SIGNAL_CODE_CATALOG.TUHOA_STARS;
    var palTbl = SIGNAL_CODE_CATALOG.PALACES_ORDER;
    var yearStarNoteGood = '';
    var yearStarNoteBad = '';
    if (!isDv && sharedYearCtx && typeof sharedYearCtx === 'object') {
      var lLocCung = sharedYearCtx.luuLocCung || '';
      var lKyCung = sharedYearCtx.luuKyCung || '';
      if (syr && syr.length >= 4) {
        var lLocStar = starsTbl[syr[0]] || '';
        var lQuyenStar = starsTbl[syr[1]] || '';
        var lKhoaStar = starsTbl[syr[2]] || '';
        var lKyStar = starsTbl[syr[3]] || '';
        var lQuyenCung = palTbl[syr[4]] || '';
        var lKhoaCung = palTbl[syr[5]] || '';
        if (codes.ptGood > 0) {
          var parts = [];
          if (lLocStar && lLocCung) parts.push('Lưu Hóa Lộc (' + lLocStar + ') tại ' + lLocCung);
          if (lKhoaStar && lKhoaCung) parts.push('Lưu Hóa Khoa (' + lKhoaStar + ') tại ' + lKhoaCung);
          if (lQuyenStar && lQuyenCung && parts.length < 2) parts.push('Lưu Hóa Quyền (' + lQuyenStar + ') tại ' + lQuyenCung);
          yearStarNoteGood = capCompactListText(parts, ', ', 54);
        }
        if (codes.ptBad > 0 && lKyStar && lKyCung) {
          yearStarNoteBad = (codes.ptBad === 8 || codes.ptBad === 9)
            ? ('Song Kỵ: Lưu Hóa Kỵ (' + lKyStar + ') tại ' + lKyCung)
            : ('Lưu Hóa Kỵ (' + lKyStar + ') tại ' + lKyCung);
        }
      } else {
        if (codes.ptGood > 0 && lLocCung) yearStarNoteGood = 'Lưu Lộc tại ' + lLocCung;
        if (codes.ptBad > 0 && lKyCung) yearStarNoteBad = 'Lưu Kỵ tại ' + lKyCung;
      }
    }

    var hasChinhText = Boolean(isDv && row.chinh && row.chinh !== 'Vô Chính Diệu');
    var maxSentenceLen = compactMode ? 82 : 95;

    // 1. Khâm Thiên
    var ktScoreRaw = dvScores ? dvScores.khamThien : clamp598(baseScore + ktG.delta + ktB.delta);
    var ktScore = applySchoolPolarityGuard({
      rawScore: ktScoreRaw,
      goodDelta: ktG.delta,
      badDelta: ktB.delta,
      hasGood: codes.ktGood > 0,
      hasBad: codes.ktBad > 0,
      baseScore: baseScore,
      riskScore: riskScore,
      overallTier: overallTier
    });
    var ktVer = verdictFromScore(ktScore);
    var ktGoodEvent = adaptScopePhrase(tpl.good[ktG.cat] || tpl.good.binhHoa);
    var ktBadEvent = adaptScopePhrase(tpl.bad[ktB.cat] || tpl.bad.thanTrong);
    var ktGoodText = codes.ktGood > 0
      ? (compactMode ? fitCompactSentence(ktGoodEvent, ktG.text, maxSentenceLen) : (ktGoodEvent + ' nhờ ' + ktG.text + '.'))
      : '';
    var ktBadText = codes.ktBad > 0
      ? (compactMode ? fitCompactSentence(ktBadEvent, ktB.text, maxSentenceLen) : (ktBadEvent + ' do ' + ktB.text + '.'))
      : '';

    // 2. Phi tinh Lương Phái
    var ptScoreRaw = dvScores ? dvScores.phiTinh : clamp598(baseScore + ptG.delta + ptB.delta);
    var ptScore = applySchoolPolarityGuard({
      rawScore: ptScoreRaw,
      goodDelta: ptG.delta,
      badDelta: ptB.delta,
      hasGood: codes.ptGood > 0,
      hasBad: codes.ptBad > 0,
      baseScore: baseScore,
      riskScore: riskScore,
      overallTier: overallTier
    });
    var ptVer = verdictFromScore(ptScore);
    var ptGoodEvent = adaptScopePhrase(tpl.good[ptG.cat] || tpl.good.binhHoa);
    var ptBadEvent = adaptScopePhrase(tpl.bad[ptB.cat] || tpl.bad.thanTrong);
    var ptGoodStarTxt = codes.ptGood > 0
      ? (compactMode ? (yearStarNoteGood || ptG.text) : (yearStarNoteGood ? (ptG.text + ': ' + yearStarNoteGood) : ptG.text))
      : '';
    var ptBadStarTxt = codes.ptBad > 0
      ? (compactMode ? (yearStarNoteBad || ptB.text) : (yearStarNoteBad ? (ptB.text + ': ' + yearStarNoteBad) : ptB.text))
      : '';
    var ptGoodText = codes.ptGood > 0
      ? (compactMode ? fitCompactSentence(ptGoodEvent, ptGoodStarTxt, maxSentenceLen) : (ptGoodEvent + ' nhờ ' + ptGoodStarTxt + '.'))
      : '';
    var ptBadText = codes.ptBad > 0
      ? (compactMode ? fitCompactSentence(ptBadEvent, ptBadStarTxt, maxSentenceLen) : (ptBadEvent + ' do ' + ptBadStarTxt + '.'))
      : '';

    // 3. NAM PHÁI CHUNG
    var npcScoreRaw = dvScores ? dvScores.namPhaiChung : clamp598(baseScore + npcG.delta + npcB.delta);
    var npcScore = applySchoolPolarityGuard({
      rawScore: npcScoreRaw,
      goodDelta: npcG.delta,
      badDelta: npcB.delta,
      hasGood: codes.npcGood > 0,
      hasBad: codes.npcBad > 0,
      baseScore: baseScore,
      riskScore: riskScore,
      overallTier: overallTier
    });
    var npcVer = verdictFromScore(npcScore);
    var npcGoodEvent = adaptScopePhrase(tpl.good[npcG.cat] || tpl.good.binhHoa);
    var npcBadEvent = adaptScopePhrase(tpl.bad[npcB.cat] || tpl.bad.thanTrong);
    var npcGoodStarTxt = codes.npcGood > 0
      ? (hasChinhText
        ? (codes.npcGood === 3 ? (row.chinh + ' Miếu Vượng') : (npcG.stars + ' (' + row.chinh + ')'))
        : npcG.stars)
      : '';
    var npcGoodText = codes.npcGood > 0
      ? (compactMode ? fitCompactSentence(npcGoodEvent, npcGoodStarTxt, maxSentenceLen) : (npcGoodEvent + ' nhờ ' + npcGoodStarTxt + '.'))
      : '';
    var npcBadText = codes.npcBad > 0
      ? (compactMode ? fitCompactSentence(npcBadEvent, npcB.stars, maxSentenceLen) : (npcBadEvent + ' do ' + npcB.stars + '.'))
      : '';

    var schoolFindings = [
      {
        schoolKey: 'khamThien',
        schoolLabel: 'Khâm Thiên',
        shortLabel: 'Khâm Thiên',
        verdict: ktVer.verdict,
        verdictText: ktVer.verdictText,
        scorePct: ktScore,
        goodText: cleanThreeSchoolProse(ktGoodText),
        badText: cleanThreeSchoolProse(ktBadText)
      },
      {
        schoolKey: 'phiTinh',
        schoolLabel: 'Phi tinh Lương Phái',
        shortLabel: 'Phi tinh',
        verdict: ptVer.verdict,
        verdictText: ptVer.verdictText,
        scorePct: ptScore,
        goodText: cleanThreeSchoolProse(ptGoodText),
        badText: cleanThreeSchoolProse(ptBadText)
      },
      {
        schoolKey: 'namPhaiChung',
        schoolLabel: 'NAM PHÁI CHUNG',
        shortLabel: 'NAM PHÁI CHUNG',
        verdict: npcVer.verdict,
        verdictText: npcVer.verdictText,
        scorePct: npcScore,
        goodText: cleanThreeSchoolProse(npcGoodText),
        badText: cleanThreeSchoolProse(npcBadText)
      }
    ];

    var goodEvents = [];
    function pushGood(ev, st, sc) {
      var cleanEv = cleanThreeSchoolProse(ev);
      var cleanSt = compactMode
        ? capCompactListText(cleanThreeSchoolProse(st).split(/\s*[;,]\s*/), ', ', 50)
        : cleanThreeSchoolProse(st);
      if (!cleanEv || !cleanSt) return;
      var found = null;
      for (var i = 0; i < goodEvents.length; i++) {
        if (goodEvents[i].event === cleanEv) { found = goodEvents[i]; break; }
      }
      if (found) {
        if (found.schools.indexOf(sc) === -1) found.schools += ' · ' + sc;
        if (found.stars.indexOf(cleanSt) === -1) {
          if (!compactMode) found.stars += '; ' + cleanSt;
          else if (found.stars.length + 2 + cleanSt.length <= 60) found.stars += '; ' + cleanSt;
        }
      } else {
        goodEvents.push({ event: cleanEv, stars: cleanSt, schools: sc });
      }
    }
    if (codes.ktGood > 0) pushGood(ktGoodEvent, ktG.text, 'Khâm Thiên');
    if (codes.ptGood > 0) pushGood(ptGoodEvent, ptGoodStarTxt, 'Phi tinh');
    if (codes.npcGood > 0) pushGood(npcGoodEvent, npcGoodStarTxt, 'NAM PHÁI CHUNG');

    var badEvents = [];
    function pushBad(ev, st, sc) {
      var cleanEv = cleanThreeSchoolProse(ev);
      var cleanSt = compactMode
        ? capCompactListText(cleanThreeSchoolProse(st).split(/\s*[;,]\s*/), ', ', 50)
        : cleanThreeSchoolProse(st);
      if (!cleanEv || !cleanSt) return;
      var found = null;
      for (var i = 0; i < badEvents.length; i++) {
        if (badEvents[i].event === cleanEv) { found = badEvents[i]; break; }
      }
      if (found) {
        if (found.schools.indexOf(sc) === -1) found.schools += ' · ' + sc;
        if (found.stars.indexOf(cleanSt) === -1) {
          if (!compactMode) found.stars += '; ' + cleanSt;
          else if (found.stars.length + 2 + cleanSt.length <= 60) found.stars += '; ' + cleanSt;
        }
      } else {
        badEvents.push({ event: cleanEv, stars: cleanSt, schools: sc });
      }
    }
    if (codes.ktBad > 0) pushBad(ktBadEvent, ktB.text, 'Khâm Thiên');
    if (codes.ptBad > 0) pushBad(ptBadEvent, ptBadStarTxt, 'Phi tinh');
    if (codes.npcBad > 0) pushBad(npcBadEvent, npcB.stars, 'NAM PHÁI CHUNG');

    var finalGoodEvents = goodEvents.slice(0, 2);
    var finalBadEvents = badEvents.slice(0, 2);
    if (compactMode) {
      enforceCompactYearBudget(schoolFindings, finalGoodEvents, finalBadEvents, 700);
    }

    var headlineParts = [];
    if (finalGoodEvents[0]) {
      headlineParts.push('Tốt: ' + finalGoodEvents[0].event + ' (' + finalGoodEvents[0].stars + ').');
    }
    if (finalBadEvents[0]) {
      headlineParts.push('Lưu ý: ' + finalBadEvents[0].event + ' (' + finalBadEvents[0].stars + ').');
    }
    var headline = cleanThreeSchoolProse(headlineParts.join(' '));

    return {
      schoolFindings: schoolFindings,
      eventStarDetail: {
        overallTier: overallTier,
        goodEvents: finalGoodEvents,
        badEvents: finalBadEvents,
        headline: headline
      }
    };
  }

  return {
    SCHOOL_DEFS: SCHOOL_DEFS,
    SCHOOL_BY_KEY: SCHOOL_BY_KEY,
    resolveSchoolKey: resolveSchoolKey,
    DOMAIN_EVENT_TEMPLATES: DOMAIN_EVENT_TEMPLATES,
    COMPACT_DOMAIN_EVENT_TEMPLATES: COMPACT_DOMAIN_EVENT_TEMPLATES,
    DOMAIN_ALIASES: DOMAIN_ALIASES,
    resolveDomainKey: resolveDomainKey,
    SIGNAL_CODE_CATALOG: SIGNAL_CODE_CATALOG,
    cleanThreeSchoolProse: cleanThreeSchoolProse,
    clamp598: clamp598,
    verdictFromScore: verdictFromScore,
    capCompactPhrase: capCompactPhrase,
    capCompactListText: capCompactListText,
    fitCompactSentence: fitCompactSentence,
    enforceCompactYearBudget: enforceCompactYearBudget,
    applySchoolPolarityGuard: applySchoolPolarityGuard,
    packSignalMask: packSignalMask,
    unpackSignalMask: unpackSignalMask,
    packDvScoreMask: packDvScoreMask,
    unpackDvScoreMask: unpackDvScoreMask,
    expandCompact12CungDetail: expandCompact12CungDetail
  };
});
