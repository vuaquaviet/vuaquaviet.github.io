/**
 * ============================================================================
 * TỬ VI ĐỜI SỐNG - XEM QUẺ DỊCH V2 ENGINE
 * Bốc Số Tâm Linh & Lập Quẻ Theo Thời Gian · Mặc Định + 30 Sự Việc · 3 Phương Pháp:
 *   1. Khổng Minh Thần Toán (384 Quẻ Cổ Truyền từ window.KHONG_MINH_384)
 *   2. Lục Hào Cao Cấp (Chuẩn Thầy Sơn & Bốc Dịch Bỏ Túi 1–2)
 *   3. Chu Dịch Nguyên Bản (64 Quẻ × 384 Hào Từ từ window.IChingData)
 *
 * Hỗ trợ chạy trên Browser (IIFE bind #xq-app) và Node.js (kiểm thử logic).
 * ============================================================================
 */
(function (global) {
  'use strict';

  const F = Math.floor;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const byId = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ================= 1. HẰNG SỐ DỊCH HỌC CHUẨN =================
  // Bát quái Tiên thiên: 0:Càn, 1:Đoài, 2:Ly, 3:Chấn, 4:Tốn, 5:Khảm, 6:Cấn, 7:Khôn
  const T = ['Càn', 'Đoài', 'Ly', 'Chấn', 'Tốn', 'Khảm', 'Cấn', 'Khôn'];
  const T_THIEN = ['Thiên', 'Trạch', 'Hỏa', 'Lôi', 'Phong', 'Thủy', 'Sơn', 'Địa'];
  const tri = [
    [1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0],
    [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0]
  ];
  // Ngũ hành: 0:Mộc, 1:Hỏa, 2:Thổ, 3:Kim, 4:Thủy
  const tE = [3, 3, 1, 0, 0, 4, 2, 2];
  const E = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
  const CH = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CA = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const cE = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  const naj = [
    [[0, 2, 4], [6, 8, 10]],
    [[5, 3, 1], [11, 9, 7]],
    [[3, 1, 11], [9, 7, 5]],
    [[0, 2, 4], [6, 8, 10]],
    [[1, 11, 9], [7, 5, 3]],
    [[2, 4, 6], [8, 10, 0]],
    [[4, 6, 8], [10, 0, 2]],
    [[7, 5, 3], [1, 11, 9]]
  ];
  const najCan = [
    ['Giáp', 'Nhâm'], ['Đinh', 'Đinh'], ['Kỷ', 'Kỷ'], ['Canh', 'Canh'],
    ['Tân', 'Tân'], ['Mậu', 'Mậu'], ['Bính', 'Bính'], ['Ất', 'Quý']
  ];
  const TH = ['Thanh Long', 'Chu Tước', 'Câu Trần', 'Đằng Xà', 'Bạch Hổ', 'Huyền Vũ'];
  const N = (
    'Thuần Càn|Thiên Trạch Lý|Thiên Hỏa Đồng Nhân|Thiên Lôi Vô Vọng|Thiên Phong Cấu|Thiên Thủy Tụng|Thiên Sơn Độn|Thiên Địa Bĩ|' +
    'Trạch Thiên Quải|Thuần Đoài|Trạch Hỏa Cách|Trạch Lôi Tùy|Trạch Phong Đại Quá|Trạch Thủy Khốn|Trạch Sơn Hàm|Trạch Địa Tụy|' +
    'Hỏa Thiên Đại Hữu|Hỏa Trạch Khuê|Thuần Ly|Hỏa Lôi Phệ Hạp|Hỏa Phong Đỉnh|Hỏa Thủy Vị Tế|Hỏa Sơn Lữ|Hỏa Địa Tấn|' +
    'Lôi Thiên Đại Tráng|Lôi Trạch Quy Muội|Lôi Hỏa Phong|Thuần Chấn|Lôi Phong Hằng|Lôi Thủy Giải|Lôi Sơn Tiểu Quá|Lôi Địa Dự|' +
    'Phong Thiên Tiểu Súc|Phong Trạch Trung Phu|Phong Hỏa Gia Nhân|Phong Lôi Ích|Thuần Tốn|Phong Thủy Hoán|Phong Sơn Tiệm|Phong Địa Quan|' +
    'Thủy Thiên Nhu|Thủy Trạch Tiết|Thủy Hỏa Ký Tế|Thủy Lôi Truân|Thủy Phong Tỉnh|Thuần Khảm|Thủy Sơn Kiển|Thủy Địa Tỷ|' +
    'Sơn Thiên Đại Súc|Sơn Trạch Tổn|Sơn Hỏa Bí|Sơn Lôi Di|Sơn Phong Cổ|Sơn Thủy Mông|Thuần Cấn|Sơn Địa Bác|' +
    'Địa Thiên Thái|Địa Trạch Lâm|Địa Hỏa Minh Di|Địa Lôi Phục|Địa Phong Thăng|Địa Thủy Sư|Địa Sơn Khiêm|Thuần Khôn'
  ).split('|');

  // Tượng vạn vật Bát Quái & bệnh lý
  const BAGUA_INFO = [
    { v: 'Trời, cha, bậc quân vương, người già, quan quý, vàng ngọc, châu báu, vật tròn, xe cộ lớn, máy móc, cơ quan công quyền', d: 'Tây Bắc', num: '1, 4, 9', b: 'Đầu, phổi, xương cốt, đại tràng, khí quản hô hấp' },
    { v: 'Đầm, thiếu nữ, ca kỹ, nhân viên ngân hàng/ăn uống, miệng lưỡi, lời nói, nhạc khí, kim loại sắc, vật có miệng khuyết', d: 'Chính Tây', num: '2, 4, 9', b: 'Miệng, lưỡi, răng, cổ họng, phổi, khí quản, ngoại thương' },
    { v: 'Lửa, mặt trời, trung nữ, văn nhân, giấy tờ, văn thư, bằng cấp, sách vở, điện tử, TV, vật rỗng giữa, vẻ đẹp bề ngoài', d: 'Chính Nam', num: '3, 2, 7', b: 'Mắt, tim mạch, huyết dịch, ruột non, sốt nhiệt' },
    { v: 'Sấm, trưởng nam, gỗ tre, xe cộ di chuyển, đường lớn, phố xá ồn ào, âm thanh, điện thoại, sự khởi động nhanh', d: 'Chính Đông', num: '4, 3, 8', b: 'Gan, mật, bàn chân, hệ thần kinh, hoảng sợ, đau nhức' },
    { v: 'Gió, trưởng nữ, người buôn bán/giao dịch, cây cỏ, gỗ dài, dây thừng, văn thư, quạt/điều hòa, phi trường, bến cảng', d: 'Đông Nam', num: '5, 3, 8', b: 'Đùi, cánh tay, gan mật, trúng gió, cảm hàn, khí quản' },
    { v: 'Nước, mưa, trung nam, sông hồ, thuyền bè, quán rượu, chất lỏng, xăng dầu, vận tải thủy, sự hiểm trở hoặc mưu tính ngầm', d: 'Chính Bắc', num: '1, 6', b: 'Thận, bàng quang, tai, máu huyết, lưng, tiết niệu' },
    { v: 'Núi, thiếu nam, đất đá, nhà cửa, đình miếu, kho tàng, ngân hàng, đường núi, sự ngăn giữ dừng lại, bất động sản', d: 'Đông Bắc', num: '5, 7, 10', b: 'Tỳ vị (dạ dày), mũi, lưng, ngón tay, khớp xương, u cục' },
    { v: 'Đất, mẹ già, nông dân, quần chúng đông người, ruộng vườn, đất đai, vải vóc, ngũ cốc, đồ gốm, vật hình vuông mềm', d: 'Tây Nam', num: '8, 5, 10', b: 'Bụng, tỳ vị, tiêu hóa, da thịt, bệnh phụ khoa' }
  ];

  // Lục Thú lâm 12 Địa Chi
  const LT_CHI = {
    0: {
      0: 'Rồng cưỡi thuyền trên nước: May mắn về tiền tài, vui vẻ đi xa, nhà có tin vui thai nghén hoặc phụ nữ được lộc.',
      1: 'Rồng sa đầm lầy đất bùn: Mưu tính dễ bị chậm trễ, chưa được toại ý ngay, không nên mưu đồ việc quá sức.',
      2: 'Rồng cưỡi mây (Bản gia): Vận tốt đang mở, ước nguyện từ lâu nay được thành, có quý nhân mời mọc trọng dụng.',
      3: 'Rồng giỡn nước/đuổi sấm: Thời vận hưng khởi, trùng trùng tài lợi, nhiều người muốn giao hảo hợp tác.',
      4: 'Rồng nằm tu trong mộ khố: Tiền tài hoặc công việc tạm thời gặp trở ngại, chậm trễ, cần kiên nhẫn.',
      5: 'Rồng bay trên trời làm mưa: Khởi tiến mạnh mẽ, rất hợp việc cầu danh, yết kiến cấp trên hoặc xuất hành.',
      6: 'Rồng nhắm mắt nơi lửa vượng: Dễ hao tổn tiền bạc hoặc mệt mỏi vì công việc, cần giữ gìn sức khỏe.',
      7: 'Rồng nhập mộ (gãy sừng): Chưa tới thời vận, cần giữ yên việc cũ, không nên vọng động.',
      8: 'Rồng mài sừng (bị Kim khắc): Nên thủ tĩnh, cẩn trọng lời ăn tiếng nói và tránh tranh chấp kiện tụng.',
      9: 'Rồng nằm trên cạn: Cần kiềm chế bản thân, giữ thế an tĩnh, tránh đầu tư mạo hiểm.',
      10: 'Rồng gặp đất La Võng: Đề phòng tiểu nhân tranh chấp tiền bạc, đi lại vất vả mệt nhọc.',
      11: 'Rồng lội sông lớn (Trường sinh): Được lợi lộc dồi dào, đi xa thuận lợi, việc đang làm có thêm tin mừng.'
    },
    1: {
      0: 'Chim tước sa nước: Công văn giấy tờ dễ bị chậm trễ, mưu sự cần cẩn trọng kẻo nửa chừng gián đoạn.',
      1: 'Chim tước nhắm mắt: Chỉ nên thủ cựu, cẩn thận tránh sai sót giấy tờ hoặc tranh chấp điền sản.',
      2: 'Chim tước làm tổ (Trường sinh): Khởi đầu tốt cho ấn tín, văn thư, hợp đồng; có tin tức từ xa đưa tới.',
      3: 'Mộc sinh Hỏa vượng: Có cơ hội thể hiện năng lực nhưng cần kiềm chế tính nóng nảy để tránh cãi vã.',
      4: 'Chim tước vào Thiên La: Cẩn thận sai sót văn tự, hồ sơ; tuy nhiên vẫn có tin tức báo về.',
      5: 'Chim tước bay cao nơi lửa sáng: Thi cử, văn thư, xin việc đều đạt kết quả tốt, tin vui sắp tới.',
      6: 'Chim ngậm thẻ lệnh (Bản gia): Uy quyền về công văn sắc lệnh, nhưng cần tránh tranh tụng gay gắt.',
      7: 'Chu tước lâm Mùi: Thuận lợi về ẩm thực, tiệc tùng, cầu tài có lộc nhưng tránh buồn phiền chuyện cũ.',
      8: 'Chim mài mỏ: Có giao dịch văn thư hoặc tin tức đưa tới tận nơi, nhưng cần kiểm chứng kỹ tin đồn.',
      9: 'Hỏa khắc Kim: Đề phòng khẩu thiệt thị phi, giữ gìn uy tín trong giao tiếp và lời nói.',
      10: 'Chu tước nhập mộ: Tránh tranh cãi vô ích, cần chuẩn bị kỹ năng lực trước khi hành sự.',
      11: 'Chu tước lâm Hợi: Nên giữ yên bổn phận, tránh đầu tư mạo hiểm gây hao tổn tiền bạc.'
    },
    2: {
      0: 'Câu trần lâm Tý: Chuyện tiền bạc cần minh bạch rõ ràng để tránh vướng mắc kéo dài.',
      1: 'Câu trần lâm Sửu: Hành động dễ bị vướng mắc trì trệ, cần làm việc đúng quy tắc.',
      2: 'Câu trần lâm Dần: Chỉ thuận cho việc nộp đơn, hiến kế, xin việc nơi công quyền; tránh tranh chấp.',
      3: 'Câu trần lâm Mão: Có sự dịch chuyển, thay đổi chỗ ở, sửa sang nhà cửa hoặc bận rộn công việc.',
      4: 'Câu trần giao hội (Bản gia): Sự việc dễ dây dưa kéo dài lâu ngày, cần kiên nhẫn tháo gỡ.',
      5: 'Tướng quân thụ ấn lệnh: Hỏa sinh Thổ, rất tốt cho công danh, chức vị và hưởng lộc lâu dài.',
      6: 'Câu trần được sinh dưỡng: Công việc hoặc lợi lộc duy trì lâu dài, nhưng tiến độ hơi chậm.',
      7: 'Câu trần vào quán: Có lộc ăn uống và thuận lợi về đất đai, điền sản, nhà cửa.',
      8: 'Câu trần đeo gươm (Trường sinh): Có sự thay đổi theo hướng tốt lành, cầu tiền tài được lợi.',
      9: 'Câu trần lâm Dậu: Đề phòng mâu thuẫn bất hòa, làm việc cần từng bước chắc chắn.',
      10: 'Câu trần lâm Tuất: Sự việc dễ bị bó buộc hoặc chậm trễ, không nên kiện tụng.',
      11: 'Câu trần lâm Hợi: Đề phòng sự việc thay đổi bất ngờ, giữ tâm kiên định.'
    },
    3: {
      0: 'Rắn sa xuống nước: Tâm tư dễ bồn chồn lo lắng, nhưng cứ giữ lòng ngay thẳng chân thật sẽ bình an.',
      1: 'Rắn vào hang: Mọi lo ngại tự nhiên tiêu tan, trong cái khó ló cái may.',
      2: 'Rắn hóa Rồng (khi vượng): Thời vận đang lên thì nên tiến thủ; nếu đang suy thì nên giữ mình.',
      3: 'Đằng xà lâm Mão: Tránh lo lắng kinh sợ vu vơ, giữ hòa khí trong gia đình.',
      4: 'Rắn đội lốt Rồng: Thi cử khoa giáp có điểm tốt, nhưng trong giao tiếp cần đề phòng người ngoài mặt nhân nghĩa.',
      5: 'Rắn về hang ổ (Bản gia): Không có sự hại, công việc cứ âm thầm tiến hành theo nguyện vọng sẽ thuận.',
      6: 'Rắn lướt không trung: Cầu tài cầu quan có cơ hội vượt lên, chỉ cần bỏ bớt nỗi lo hão huyền.',
      7: 'Đằng xà lâm Mùi: Cẩn trọng lời ăn tiếng nói và giấy tờ để tránh thị phi khuất tất.',
      8: 'Hình hợp khắc chiến: Không nên tranh giành gay gắt, hành sự cần ôn hòa để tránh tổn thất.',
      9: 'Đằng xà cư Dậu: Có Đức hợp nên trong họa có phúc, nhưng chớ tin lời hứa suông.',
      10: 'Rắn vào gò mộ lột xác: Thoát khỏi nguy hiểm, lo buồn tự nhiên tiêu tan.',
      11: 'Đằng xà tuyệt tại Hợi: Không có tai vạ lớn, chỉ cần quản lý tốt tiền bạc và nhân sự.'
    },
    4: {
      0: 'Hổ sa xuống nước: Tin tức hoặc xe cộ đi lại dễ bị chậm trễ, cần kiên nhẫn chờ đợi.',
      1: 'Hổ ẩn đồng ruộng: Cần đề phòng tiểu nhân ngầm gây rắc rối hoặc hao tốn tiền của.',
      2: 'Hổ lên núi mặc giáp: Thêm uy quyền, rất có lợi cho thi cử, khoa giáp và nắm quyền điều hành.',
      3: 'Hổ ngồi xe: Có việc phải đi lại bằng xe cộ nhiều hoặc có người từ phương xa tới.',
      4: 'Bạch hổ lâm Thìn: Nên giữ mình cẩn trọng, tránh va chạm pháp lý hoặc tranh đấu.',
      5: 'Hổ bị khắc chế: Phản họa thành phúc, thoát khỏi rắc rối, xong nợ nhẹ người.',
      6: 'Hỏa khắc Kim: Giảm bớt tính hung hiểm, nhưng cần chú ý giữ gìn sức khỏe và kiềm chế nóng giận.',
      7: 'Hổ lên gò núi: Việc đang chậm hóa nhanh, có thể thu được tài lộc nhỏ.',
      8: 'Bạch hổ bản gia: Tin tức lưu thông nhanh chóng, có cơ hội bất ngờ đưa tới.',
      9: 'Hổ nắm quyền sinh sát: Có uy phong và quyền quyết đoán mạnh mẽ, nhưng tránh cậy thế làm càn.',
      10: 'Hổ sa hang sâu: Hại hóa ra phúc, tuy có chút lo lắng ban đầu nhưng sau đều êm xuôi.',
      11: 'Hổ chìm suối: Công việc dễ bị chậm trễ đầu voi đuôi chuột, cần kiên trì theo sát đến cùng.'
    },
    5: {
      0: 'Huyền vũ lâm Tý: Công việc đi lại có phần vất vả, cần giữ sự minh bạch trong tiền bạc.',
      1: 'Huyền vũ lâm Sửu: Có người đến cầu cạnh hợp tác, nhưng cần xét kỹ tính chân thực.',
      2: 'Đạo tặc vào rừng (Nhị hợp): Mọi việc được hài hòa hóa giải, không có tổn hại.',
      3: 'Huyền vũ lâm Mão: Cần chú ý khóa cửa cẩn thận, bảo quản tài sản và xe cộ.',
      4: 'Thìn thổ khắc Thủy: Tránh tự gây ra sự ràng buộc hoặc nhầm lẫn trong giấy tờ.',
      5: 'Huyền vũ lâm Tỵ: Có sự cân nhắc kiểm tra lại công việc, thấy kinh sợ nhưng không có hại.',
      6: 'Mặt trời chiếu sáng: Mọi sự khuất tất đều lộ rõ, có dấu hiệu chuyển đổi công việc hoặc vị trí.',
      7: 'Huyền vũ lâm Mùi: Quan nhân cầu danh thì được tiến cử, nhưng thường dân nên tránh sa đà tiệc tùng.',
      8: 'Kim sinh Thủy (Trường sinh): Công việc cần làm đường hoàng chính trực, chú ý giữ gìn đôi chân.',
      9: 'Huyền vũ lâm Dậu: Tính cách quyết liệt dứt khoát, nhưng cần tránh va chạm gây sứt mẻ tình cảm.',
      10: 'Tướng quân cầm ấn: Có quyền chỉ huy sai khiến, nhưng cần giữ gìn uy tín với bạn bè đối tác.',
      11: 'Huyền vũ bản gia: Sự việc còn ẩn tàng kín đáo, tìm người hoặc tìm vật sẽ hơi khó gặp.'
    }
  };

  const name = (u, l) => N[u * 8 + l];
  const hx = (u, l) => [...tri[l], ...tri[u]];
  const ti = (b) => tri.findIndex((t) => t.join() === b.join());

  // Bảng tra Bát Cung 64 quẻ (Thế, Ứng, thứ tự Thế)
  const pal = {};
  tri.forEach((t, p) => {
    const b = [...t, ...t];
    let h = b.slice();
    const add = (s, ord) => { pal[h.join('')] = { p, s, ord, base: b.slice() }; };
    add(6, 0);
    for (let i = 0; i < 5; i++) {
      h[i] ^= 1;
      add(i + 1, i + 1);
    }
    h[3] ^= 1;
    add(4, 6);
    for (let i = 0; i < 3; i++) h[i] = b[i];
    add(3, 7);
  });

  // ================= 2. HÀNG MẶC ĐỊNH & 30 SỰ VIỆC THIẾT YẾU =================
  const G_CD = 'Công Danh & Học Tập';
  const G_TL = 'Tài Lộc & Giao Dịch';
  const G_TD = 'Tình Duyên & Gia Đạo';
  const G_SK = 'Sức Khỏe & Người Thân';
  const G_PL = 'Pháp Lý, Di Chuyển & Khác';

  const EV_GROUPS = [G_CD, G_TL, G_TD, G_SK, G_PL];
  const GENDER_EVENT_IDS = new Set(['tinh_duyen', 'ket_hon', 'han_gan']);

  function evItem(id, icon, nameText, group, tone, sampleQ, primary, secondary, ichingPillar, interpretHint, optLabels) {
    return Object.assign({
      id,
      icon,
      name: nameText,
      group,
      tone,
      sampleQ,
      dungThan: { primary, secondary },
      ichingPillar,
      interpretHint,
      scope: 'event',
      isLongTerm: false
    }, optLabels || {});
  }

  // Hàng 1 cố định mặc định khi tải trang
  const DEFAULT_EVENT = evItem(
    'chung_thanh_cong', '🌟', 'Sự việc có thành công thuận lợi không?',
    'Tổng quát', 'good',
    'Sự việc tôi đang dự định thực hiện có thành công thuận lợi không?',
    'Thế', 'Ứng', 'tong_quat',
    'Lục Hào lấy Hào Thế làm chủ thể kết hợp Hào Ứng (mục tiêu) và Hào Động chủ đạo; Thế Vượng được sinh hợp, không Chân Không/Nhật Phá/Hồi đầu khắc là thành công thuận lợi.',
    {
      scope: 'event',
      evalPattern: 'general',
      isLongTerm: false,
      successLabel: 'Thành Công / Thuận Lợi',
      failLabel: 'Trắc Trở / Bất Lợi'
    }
  );

  // 30 sự việc thiết yếu (mỗi sự việc chỉ định duy nhất 1 primaryDungThan theo 002.md p.2)
  const EVENTS_30 = [
    // Nhóm 1: Công Danh & Học Tập (1..6)
    evItem('hoc_tap', '📚', 'Học tập, ôn luyện & nâng cao trình độ', G_CD, 'good',
      'Quá trình học tập, ôn luyện hoặc nghiên cứu sắp tới của tôi có tiến bộ tốt không?',
      'Phụ Mẫu', 'Thế', 'su_nghiep',
      'Học tập lấy Phụ Mẫu làm tri thức và người dạy; Phụ Mẫu và Thế đều Vượng, không bị Thê Tài động khắc Phụ là tiếp thu nhanh và vững kiến thức.',
      { scope: 'event', evalPattern: 'study_progress', isLongTerm: true, successLabel: 'Học Tập Tiến Bộ', failLabel: 'Khó Tập Trung / Chậm Tiến' }),
    evItem('thi_cu', '🎓', 'Thi cử, xét tuyển & lấy chứng chỉ', G_CD, 'good',
      'Kỳ thi, xét tuyển hoặc sát hạch chứng chỉ sắp tới tôi có đỗ đạt như mong muốn không?',
      'Phụ Mẫu', 'Quan Quỷ', 'su_nghiep',
      'Thi cử lấy Phụ Mẫu làm bài thi/bằng cấp (theo quy tắc Phụ Mẫu buộc CẢ Thế & Dụng đồng Vượng), Quan Quỷ là danh vị; kỵ Thê Tài động khắc Phụ.',
      { scope: 'event', evalPattern: 'exam', isLongTerm: false, successLabel: 'Thi Đỗ / Kết Quả Cao', failLabel: 'Cạnh Tranh Cao / Dễ Trượt' }),
    evItem('xin_viec', '🤝', 'Xin việc làm, phỏng vấn & thử việc', G_CD, 'good',
      'Tôi nộp hồ sơ xin việc, phỏng vấn hoặc thử việc đợt này có được nhận thuận lợi không?',
      'Phụ Mẫu', 'Thế', 'su_nghiep',
      'Xin việc doanh nghiệp lấy Phụ Mẫu (hồ sơ, phỏng vấn) làm Dụng, cần Thế & Phụ đồng Vượng (riêng công an/quân đội trọng Quan, bán thời gian/sale trọng Tài).',
      { scope: 'event', evalPattern: 'job_seek', isLongTerm: false, successLabel: 'Trúng Tuyển Thuận Lợi', failLabel: 'Chưa Phù Hợp / Cần Tìm Thêm' }),
    evItem('thang_chuc', '🎖️', 'Công việc hiện tại, thăng tiến & giữ chức', G_CD, 'good',
      'Công việc hiện tại của tôi có giữ vững ổn định và có cơ hội được đề bạt thăng tiến không?',
      'Quan Quỷ', 'Phụ Mẫu', 'su_nghiep',
      'Thăng tiến và giữ chức lấy Quan Quỷ làm Dụng Thần; Quan Vượng sinh hợp Thế, không bị Tử Tôn động khắc Quan hay Hồi đầu khắc là thuận lợi.',
      { scope: 'event', evalPattern: 'career_rank', isLongTerm: true, successLabel: 'Thăng Tiến / Vững Vị Trí', failLabel: 'Áp Lực / Chưa Tới Thời' }),
    evItem('doi_viec', '🔄', 'Đổi việc, chuyển ngành & tìm môi trường mới', G_CD, 'good',
      'Tôi có nên đổi việc hoặc chuyển sang môi trường làm việc mới vào lúc này không?',
      'Quan Quỷ', 'Ứng', 'su_nghiep',
      'Chuyển việc xét Quan Quỷ (cơ hội công việc) cùng Thế (sức khỏe/tâm lý mình) và Ứng (nơi mới); Thế Dụng đều Vượng và Quẻ Biến cát là nên chuyển.',
      { scope: 'external', evalPattern: 'job_change', isLongTerm: true, successLabel: 'Đổi Việc Có Lợi', failLabel: 'Nên Giữ Chỗ Hiện Tại' }),
    evItem('thi_dau', '🏆', 'Thi đấu, cạnh tranh, đấu thầu & giải thưởng', G_CD, 'good',
      'Cuộc thi đấu, cạnh tranh hoặc đợt đấu thầu này bên ta có cơ hội thắng lợi không?',
      'Ứng', 'Thế', 'su_nghiep',
      'Thi đấu và đấu thầu xét Thế (mình) với Ứng (đối thủ/mục tiêu); Thế Vượng khắc Ứng hoặc Ứng sinh Thế không Không/Phá là nắm ưu thế.',
      { scope: 'external', evalPattern: 'competition', isLongTerm: false, successLabel: 'Ưu Thế Thắng Lợi', failLabel: 'Đối Thủ Mạnh / Bất Lợi' }),

    // Nhóm 2: Tài Lộc & Giao Dịch (7..14)
    evItem('tai_loc', '💰', 'Tài chính, thu nhập & tiền vào sắp tới', G_TL, 'good',
      'Tài chính, thu nhập hoặc khoản tiền tôi đang mong đợi sắp tới có về thuận lợi không?',
      'Thê Tài', 'Tử Tôn', 'tai_chinh',
      'Cầu tài lấy Thê Tài làm gốc, Tử Tôn làm Nguyên Thần; Tài Vượng không bị Huynh Đệ kiếp đoạt, Không, Phá hay Mộ là tiền vào ổn định.',
      { scope: 'event', evalPattern: 'wealth', isLongTerm: false, successLabel: 'Có Tài Lộc / Tiền Về', failLabel: 'Chậm Tiền / Dễ Hao Chi' }),
    evItem('kinh_doanh', '🏪', 'Khai trương, buôn bán & doanh thu cửa hàng', G_TL, 'good',
      'Việc khai trương, buôn bán và doanh thu kinh doanh sắp tới có hanh thông đắt khách không?',
      'Thê Tài', 'Ứng', 'tai_chinh',
      'Kinh doanh xem Thê Tài (doanh thu), Tử Tôn (nguồn khách) và Ứng (khách hàng); Tài Vượng, Ứng sinh hợp Thế là buôn bán phát đạt.',
      { scope: 'external', evalPattern: 'business', isLongTerm: true, successLabel: 'Buôn Bán Phát Đạt', failLabel: 'Khách Chậm / Cạnh Tranh' }),
    evItem('dau_tu', '📈', 'Đầu tư, góp vốn & sinh lời tài sản', G_TL, 'good',
      'Kế hoạch đầu tư hoặc góp vốn lần này có sinh lời an toàn và bền vững không?',
      'Thê Tài', 'Tử Tôn', 'tai_chinh',
      'Đầu tư cần Thê Tài Vượng có Tử Tôn sinh trợ hoặc Hóa Tiến; tuyệt đối kỵ Dụng động hóa Kỵ, Huynh Đệ động kiếp tài hoặc Chân Không.',
      { scope: 'event', evalPattern: 'invest', isLongTerm: true, successLabel: 'Đầu Tư Sinh Lời', failLabel: 'Rủi Ro Cao / Nên Giữ Vốn' }),
    evItem('hop_tac', '✍️', 'Hợp tác làm ăn & ký kết hợp đồng', G_TL, 'good',
      'Tôi hợp tác làm ăn hoặc ký kết hợp đồng với đối tác lần này có thuận lợi và bền lâu không?',
      'Ứng', 'Thế', 'tai_chinh',
      'Hợp tác là việc nhân sự song phương: CẢ Thế (mình) và Ứng (đối tác) phải Vượng, không Tuần Không, không Tiết động và có Tài hỗ trợ.',
      { scope: 'human', evalPattern: 'human_partner', isLongTerm: true, successLabel: 'Hợp Tác Thắng Lợi', failLabel: 'Thiếu Đồng Thuận / Khó Bền' }),
    evItem('doi_no', '🧾', 'Đòi nợ, thu hồi vốn & cho vay tiền', G_TL, 'good',
      'Khoản tiền cho vay, công nợ hoặc vốn tồn đọng này có đòi lại được thuận lợi không?',
      'Thê Tài', 'Ứng', 'tai_chinh',
      'Đòi nợ lấy Thê Tài làm tiền, Thế làm khả năng đòi, Ứng làm người mượn; Tài Vượng và Thế không Không/Phá, Ứng sinh hợp Thế là thu hồi được.',
      { scope: 'external', evalPattern: 'debt', isLongTerm: false, successLabel: 'Thu Hồi Được Tiền', failLabel: 'Khó Đòi / Dễ Kéo Dài' }),
    evItem('mua_ban_bds', '🏠', 'Mua bán nhà đất & giao dịch bất động sản', G_TL, 'good',
      'Giao dịch mua bán nhà đất, bất động sản đợt này có thuận lợi và được giá không?',
      'Phụ Mẫu', 'Thê Tài', 'tai_chinh',
      'Nhà đất lấy Phụ Mẫu làm tài sản, Thê Tài làm vốn/giá bán; Phụ Mẫu Vượng (cả Thế cùng Vượng nếu mua), không Không/Phá là giao dịch thành công.',
      { scope: 'event', evalPattern: 'real_estate', isLongTerm: true, successLabel: 'Giao Dịch BĐS Thuận Lợi', failLabel: 'Trở Ngại Hồ Sơ / Giá' }),
    evItem('xay_sua_nha', '🧱', 'Xây sửa, chuyển nhà & an cư chỗ ở mới', G_TL, 'good',
      'Việc xây dựng, sửa chữa hoặc dọn sang chỗ ở mới sắp tới có bình an, thuận lợi không?',
      'Phụ Mẫu', 'Thế', 'thoi_van',
      'Nhà ở là Phụ Mẫu, bản thân là Thế; Phụ Mẫu và Thế đều Vượng, không Quan Quỷ/Bạch Hổ hình khắc Thế là thi công và an cư cát lợi.',
      { scope: 'event', evalPattern: 'home_build', isLongTerm: true, successLabel: 'An Cư / Thi Công Thuận', failLabel: 'Phát Sinh Chi Phí / Chậm' }),
    evItem('mua_xe_thiet_bi', '🚗', 'Mua sắm, sửa xe cộ, máy móc & thiết bị', G_TL, 'good',
      'Việc mua sắm hoặc sửa chữa xe cộ, máy móc, thiết bị lần này có bền tốt và thuận lợi không?',
      'Phụ Mẫu', 'Thê Tài', 'tai_chinh',
      'Xe cộ, máy móc thuộc Phụ Mẫu (đồ điện tử nhỏ tham chiếu thêm Thê Tài); Phụ Mẫu Vượng, không Nhập Mộ hay Hồi đầu khắc là bền tốt, ít hư hỏng.',
      { scope: 'event', evalPattern: 'equipment', isLongTerm: false, successLabel: 'Đồ Bền Tốt / Sửa Êm', failLabel: 'Dễ Hỏng Vặt / Tốn Kém' }),

    // Nhóm 3: Tình Duyên & Gia Đạo (15..20)
    evItem('tinh_duyen', '💕', 'Tình duyên, tìm người yêu & hẹn hò', G_TD, 'good',
      'Chuyện tình duyên, tìm người yêu hoặc tiến triển hẹn hò sắp tới có tốt đẹp không?',
      'Ứng', 'Thế', 'tinh_cam',
      'Tình duyên (Nam lấy Thê Tài, Nữ lấy Quan Quỷ, Chung lấy Ứng): luật Nhân Sự buộc CẢ Thế và Dụng đều Vượng, không Tuần Không, không Mộ, không Tiết động.',
      { scope: 'human', evalPattern: 'romance', isLongTerm: true, successLabel: 'Duyên Lành Nảy Nở', failLabel: 'Duyên Chưa Tới / Trắc Trở' }),
    evItem('ket_hon', '💍', 'Cưới hỏi, bàn chuyện hôn nhân lâu dài', G_TD, 'good',
      'Chuyện cưới hỏi và tiến tới hôn nhân lâu dài của chúng tôi có viên mãn thuận lợi không?',
      'Ứng', 'Thế', 'tinh_cam',
      'Hôn nhân (Nam Tài, Nữ Quan, Chung Ứng) cần Thế & Dụng đồng Vượng, không Lục Xung/Tuần Không/Tiết động/Dụng Mộ, Hào Ứng (gia đình kia) hòa thuận.',
      { scope: 'human', evalPattern: 'marriage', isLongTerm: true, successLabel: 'Hỷ Sự Viên Mãn', failLabel: 'Còn Trở Ngại / Chưa Chín' }),
    evItem('han_gan', '💔', 'Rạn nứt, hiểu lầm & khả năng hàn gắn', G_TD, 'bad',
      'Mối quan hệ đang rạn nứt hoặc hiểu lầm này có khả năng hàn gắn, giữ được tình cảm không?',
      'Ứng', 'Thế', 'tinh_cam',
      'Hàn gắn (Nam Tài, Nữ Quan, Chung Ứng): Thế & Dụng đều Vượng, không Lục Xung/Dụng Mộ/Tiết động/Không là còn cơ hội nối lại; nếu Không/Mộ/Xung dễ chia xa.',
      { scope: 'human', evalPattern: 'reconcile', isLongTerm: true, successLabel: 'Có Thể Hàn Gắn', failLabel: 'Nguy Cơ Tan Vỡ Cao' }),
    evItem('sinh_con', '👶', 'Cầu con, thai kỳ & sinh nở mẹ tròn con vuông', G_TD, 'good',
      'Chuyện cầu con, giữ thai kỳ và sinh nở sắp tới có bình an, mẹ tròn con vuông không?',
      'Tử Tôn', 'Thế', 'tinh_cam',
      'Cầu con và sinh nở lấy Tử Tôn làm gốc; Tử Tôn Vượng không bị Phụ Mẫu động khắc, không Tuần Không/Nguyệt Phá/Hóa Tuyệt là cát an.',
      { scope: 'event', evalPattern: 'childbirth', isLongTerm: true, successLabel: 'Thai Kỳ An Lành / Có Tin Vui', failLabel: 'Cần Dưỡng Thai & Thăm Khám' }),
    evItem('con_cai', '🧒', 'Nuôi dạy, học hành & sức khỏe của con cái', G_TD, 'good',
      'Tình hình sức khỏe, học hành và nếp sinh hoạt của con cái sắp tới có ổn định tốt không?',
      'Tử Tôn', 'Phụ Mẫu', 'tinh_cam',
      'Xem cho con lấy Tử Tôn làm Dụng Thần; Tử Tôn Vượng không bị Phụ Mẫu hay Quan Quỷ hình khắc là bé khỏe mạnh, ngoan ngoãn tiến bộ.',
      { scope: 'event', evalPattern: 'children', isLongTerm: true, successLabel: 'Con Khỏe Ngoan Tiến Bộ', failLabel: 'Cần Quan Tâm Chăm Sóc Kỹ' }),
    evItem('gia_dao', '🏡', 'Gia đạo hòa thuận, quan hệ cha mẹ & anh em', G_TD, 'good',
      'Gia đạo, tình cảm giữa cha mẹ, con cái và anh em trong nhà sắp tới có hòa thuận êm ấm không?',
      'Thế', 'Phụ Mẫu', 'tinh_cam',
      'Gia đạo thuộc quan hệ Nhân Sự: Thế, Phụ Mẫu, Huynh Đệ hòa hợp (tốt nhất quẻ Lục Hợp, không Lục Xung/Chu Tước/Tuần Không) là trong ấm ngoài êm.',
      { scope: 'human', evalPattern: 'family', isLongTerm: true, successLabel: 'Gia Đạo Hòa Thuận', failLabel: 'Dễ Bất Đồng Quan Điểm' }),

    // Nhóm 4: Sức Khỏe & Người Thân (21..23)
    evItem('suc_khoe', '🩺', 'Sức khỏe bản thân, khám bệnh & hồi phục', G_SK, 'bad',
      'Sức khỏe bản thân hoặc tình trạng bệnh lý hiện tại có mau hồi phục và bình an không?',
      'Thế', 'Tử Tôn', 'thoi_van',
      'Xem sức khỏe bản thân lấy Hào Thế làm gốc, Tử Tôn làm Dược Thần, Quan Quỷ làm bệnh: Thế Vượng hoặc Tử Tôn động chế Quỷ là chóng khỏe; kỵ Lục Xung với bệnh lâu.',
      { scope: 'health', evalPattern: 'self_health', isLongTerm: false, successLabel: 'Bình An / Mau Hồi Phục', failLabel: 'Cần Thăm Khám & Dưỡng Sức' }),
    evItem('suc_khoe_cha_me', '👴', 'Sức khỏe cha mẹ, ông bà & người cao tuổi', G_SK, 'bad',
      'Sức khỏe của cha mẹ, ông bà hoặc trưởng bối lớn tuổi sắp tới có ổn định bình an không?',
      'Phụ Mẫu', 'Tử Tôn', 'thoi_van',
      'Sức khỏe cha mẹ, ông bà lấy Phụ Mẫu làm Dụng Thần; Phụ Mẫu Vượng, không bị Thê Tài động khắc hay Bạch Hổ/Quan Quỷ/Cừu động xâm hại là bình an.',
      { scope: 'health', evalPattern: 'elder_health', isLongTerm: false, successLabel: 'Trưởng Bối Bình An', failLabel: 'Cần Theo Sát Sức Khỏe' }),
    evItem('tam_ly_ngu', '🌿', 'Giải tỏa căng thẳng, lo âu & cải thiện giấc ngủ', G_SK, 'bad',
      'Tình trạng căng thẳng tinh thần, lo âu và giấc ngủ hiện tại có sớm được cải thiện không?',
      'Tử Tôn', 'Thế', 'thoi_van',
      'Tử Tôn là Phúc Thần giải ưu phiền, Quan Quỷ/Đằng Xà chủ lo âu mất ngủ; Tử Tôn Vượng chế Quỷ Xà là tâm trí thư thái, ngủ ngon trở lại.',
      { scope: 'health', evalPattern: 'mental_rest', isLongTerm: false, successLabel: 'Tâm An / Ngủ Ngon Trở Lại', failLabel: 'Áp Lực Kéo Dài / Cần Nghỉ Ngơi' }),

    // Nhóm 5: Pháp Lý, Di Chuyển & Khác (24..30)
    evItem('quy_nhan', '🌟', 'Quý nhân nâng đỡ & phòng ngừa tiểu nhân', G_PL, 'good',
      'Trong công việc và cuộc sống lúc này tôi có gặp quý nhân nâng đỡ hay cần phòng tiểu nhân không?',
      'Ứng', 'Thế', 'su_nghiep',
      'Ứng sinh hợp Thế và Nguyên Thần Vượng động (không Kỵ/Huyền Vũ động khắc Thế) là có quý nhân trợ giúp; ngược lại cần đề phòng tiểu nhân gây cản trở.',
      { scope: 'external', evalPattern: 'patron', isLongTerm: false, successLabel: 'Có Quý Nhân Trợ Giúp', failLabel: 'Cần Đề Phòng Tiểu Nhân' }),
    evItem('giay_to', '📄', 'Giấy tờ, hồ sơ, visa & thủ tục hành chính', G_PL, 'good',
      'Giấy tờ, hồ sơ, visa hoặc thủ tục hành chính tôi đang làm có được duyệt nhanh thuận lợi không?',
      'Phụ Mẫu', 'Thế', 'su_nghiep',
      'Giấy tờ thủ tục lấy Phụ Mẫu làm Dụng Thần (theo quy tắc Phụ Mẫu buộc Thế & Dụng đồng Vượng), không bị Thê Tài khắc hay Tuần Không/Nguyệt Phá là thông suốt.',
      { scope: 'event', evalPattern: 'documents', isLongTerm: false, successLabel: 'Hồ Sơ Thông Suốt', failLabel: 'Chậm Trễ / Dễ Bổ Sung' }),
    evItem('kien_tung', '⚖️', 'Tranh chấp, thị phi & kiện tụng pháp lý', G_PL, 'bad',
      'Vụ tranh chấp, thị phi hoặc vướng mắc pháp lý hiện tại có giải quyết ổn thỏa, tránh được thiệt hại không?',
      'Thế', 'Ứng', 'su_nghiep',
      'Kiện tụng lấy Thế làm mình, Ứng làm đối phương, Quan Quỷ làm pháp lý: Thế Vượng không bị Hình/Quỷ khắc là thắng thế hoặc hóa giải êm đẹp; Lục Hợp dễ dây dưa.',
      { scope: 'external', evalPattern: 'litigation', isLongTerm: false, successLabel: 'Hóa Giải / Nắm Phần Thắng', failLabel: 'Bất Lợi / Dễ Vướng Rắc Rối' }),
    evItem('xuat_hanh', '✈️', 'Xuất hành, đi xa, công tác & giao thông bình an', G_PL, 'good',
      'Chuyến đi xa, công tác hoặc xuất hành sắp tới có thượng lộ bình an và đạt kết quả tốt không?',
      'Thế', 'Tử Tôn', 'thoi_van',
      'Đi xa lấy Hào Thế làm người đi, Ứng làm nơi đến, Tử Tôn làm bình an: Thế Vượng, không bị Quan Quỷ/Bạch Hổ hình khắc và Ứng sinh hợp là chuyến đi cát lợi.',
      { scope: 'external', evalPattern: 'travel', isLongTerm: false, successLabel: 'Thượng Lộ Bình An', failLabel: 'Cẩn Trọng Xe Cộ / Trì Hoãn' }),
    evItem('du_hoc_dinh_cu', '🌍', 'Du học, xuất khẩu lao động & định cư nước ngoài', G_PL, 'good',
      'Kế hoạch đi du học, xuất khẩu lao động hoặc định cư nước ngoài của tôi có thành công không?',
      'Phụ Mẫu', 'Ứng', 'su_nghiep',
      'Du học và xuất ngoại cần Phụ Mẫu (visa, hồ sơ, trường/nơi nhận) và Thế đều Vượng, Hào Ứng (đất khách) sinh hợp không Không/Phá là thuận buồm xuôi gió.',
      { scope: 'external', evalPattern: 'abroad', isLongTerm: true, successLabel: 'Xuất Ngoại Thuận Lợi', failLabel: 'Hồ Sơ Chậm / Nhiều Lực Cản' }),
    evItem('mat_do', '🔍', 'Tìm đồ thất lạc, tài sản hoặc giấy tờ bị mất', G_PL, 'bad',
      'Đồ đạc, tài sản hoặc giấy tờ bị thất lạc có tìm lại được nguyên vẹn không?',
      'Thê Tài', 'Tử Tôn', 'tai_chinh',
      'Tìm tài sản lấy Thê Tài (giấy tờ lấy Phụ Mẫu): Dụng Thần tĩnh Vượng ở Nội quái hoặc gặp Phản Ngâm quay đầu, không Hóa Tuyệt/Không/Phá là dễ tìm lại.',
      { scope: 'event', evalPattern: 'lost_item', isLongTerm: false, successLabel: 'Có Cơ Hội Tìm Lại', failLabel: 'Khó Tìm / Dễ Thất Thoát' }),
    evItem('tam_linh', '🕯️', 'Tâm linh, mồ mả, phong thủy & tang lễ gia tiên', G_PL, 'good',
      'Việc thờ cúng, tâm linh, phong thủy hoặc tu sửa phần mộ gia tiên hiện tại có được yên ổn cát lành không?',
      'Thế', 'Phụ Mẫu', 'thoi_van',
      'Phong thủy, tâm linh lấy Thế làm gia chủ kết hợp Phụ Mẫu (phần mộ, từ đường) và Quan Quỷ (linh khí): Thế & Phụ thanh tĩnh Vượng, không hình xung khắc là bình an.',
      { scope: 'event', evalPattern: 'spiritual', isLongTerm: true, successLabel: 'Yên Ổn / Gia Tiên Phù Hộ', failLabel: 'Cần Chỉnh Trang Chu Đáo' })
  ];

  const EVENTS_BY_ID = Object.create(null);
  EVENTS_BY_ID[DEFAULT_EVENT.id] = DEFAULT_EVENT;
  EVENTS_30.forEach((ev) => { EVENTS_BY_ID[ev.id] = ev; });

  // ================= 3. ÂM LỊCH & CAN CHI TỨ TRỤ =================
  function jdn(d, m, y) {
    const a = F((14 - m) / 12);
    const Y = y + 4800 - a;
    const M = m + 12 * a - 3;
    return d + F((153 * M + 2) / 5) + 365 * Y + F(Y / 4) - F(Y / 100) + F(Y / 400) - 32045;
  }

  function nm(k) {
    const P = Math.PI / 180, t = k / 1236.85, t2 = t * t, t3 = t2 * t, s = Math.sin;
    const j = 2415020.75933 + 29.53058868 * k + 0.0001178 * t2 - 0.000000155 * t3 + 0.00033 * s((166.56 + 132.87 * t - 0.009173 * t2) * P);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3;
    const Mp = 306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3;
    const f = 21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3;
    const C = (0.1734 - 0.000393 * t) * s(M * P) + 0.0021 * s(2 * P * M) - 0.4068 * s(Mp * P) + 0.0161 * s(P * 2 * Mp) - 0.0004 * s(P * 3 * Mp) +
      0.0104 * s(P * 2 * f) - 0.0051 * s(P * (M + Mp)) - 0.0074 * s(P * (M - Mp)) + 0.0004 * s(P * (2 * f + M)) -
      0.0004 * s(P * (2 * f - M)) - 0.0006 * s(P * (2 * f + Mp)) + 0.001 * s(P * (2 * f - Mp)) + 0.0005 * s(P * (2 * Mp + M));
    const dt = t < -11 ? 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3 : -0.000278 + 0.000265 * t + 0.000262 * t2;
    return F(j + C - dt + 0.5 + 7 / 24);
  }

  function sl(j) {
    const P = Math.PI / 180, t = (j - 2451545.5 - 7 / 24) / 36525, t2 = t * t;
    const M = 357.5291 + 35999.0503 * t - 0.0001559 * t2 - 0.00000048 * t * t2;
    const L0 = 280.46645 + 36000.76983 * t + 0.0003032 * t2;
    let L = (L0 + (1.9146 - 0.004817 * t - 0.000014 * t2) * Math.sin(P * M) + (0.019993 - 0.000101 * t) * Math.sin(P * 2 * M) + 0.00029 * Math.sin(P * 3 * M)) * P;
    L -= Math.PI * 2 * F(L / (Math.PI * 2));
    return F(L / Math.PI * 6);
  }

  function m11(y) {
    const k = F((jdn(31, 12, y) - 2415021) / 29.530588853);
    let n = nm(k);
    if (sl(n) >= 9) n = nm(k - 1);
    return n;
  }

  function leap(a) {
    const k = F((a - 2415021.076998695) / 29.530588853 + 0.5);
    let l = 0, i = 1, r = sl(nm(k + i));
    do { l = r; i++; r = sl(nm(k + i)); } while (r !== l && i < 14);
    return i - 1;
  }

  function lunar(d, m, y) {
    const dn = jdn(d, m, y), k = F((dn - 2415021.076998695) / 29.530588853);
    let ms = nm(k + 1);
    if (ms > dn) ms = nm(k);
    let a = m11(y), b = a, ly;
    if (a >= ms) { ly = y; a = m11(y - 1); }
    else { ly = y + 1; b = m11(y + 1); }
    const df = F((ms - a) / 29);
    let lm = df + 11;
    if (b - a > 365 && df >= leap(a)) lm = df + 10;
    if (lm > 12) lm -= 12;
    if (lm >= 11 && df < 4) ly--;
    return [dn - ms + 1, lm, ly];
  }

  // Kinh độ hoàng đạo biểu kiến của Mặt Trời (độ 0..360) tại thời điểm jdLocal (UTC+7: jd + h/24)
  function sunLonDeg(jdLocal) {
    const P = Math.PI / 180;
    const t = (jdLocal - 2451545.5 - 7 / 24) / 36525;
    const t2 = t * t;
    const M = 357.5291 + 35999.0503 * t - 0.0001559 * t2 - 0.00000048 * t * t2;
    const L0 = 280.46645 + 36000.76983 * t + 0.0003032 * t2;
    const omega = 125.04 - 1934.136 * t;
    const L = L0
      + (1.9146 - 0.004817 * t - 0.000014 * t2) * Math.sin(P * M)
      + (0.019993 - 0.000101 * t) * Math.sin(P * 2 * M)
      + 0.00029 * Math.sin(P * 3 * M)
      - 0.00569 - 0.00478 * Math.sin(P * omega);
    return ((L % 360) + 360) % 360;
  }

  function calcTimeContext(d, m, y, h) {
    const jd = jdn(d, m, y);
    const lu = lunar(d, m, y);
    const lunarYcan = (lu[2] + 6) % 10;
    const lunarYc = (lu[2] + 8) % 12;

    // Can Chi Năm & Nguyệt Kiến Tứ Trụ tính theo Tiết Khí (Lập Xuân 315° = khởi tháng Dần)
    const lon = sunLonDeg(jd + h / 24);
    const tietIdx = F((((lon - 315) % 360) + 360) % 360 / 30);
    const solarYear = (m < 2 || (m === 2 && lon < 315)) ? (y - 1) : y;
    const ycan = (solarYear + 6) % 10;
    const yc = (solarYear + 8) % 12;
    const mc = (tietIdx + 2) % 12;
    const mcan = (ycan * 2 + 2 + tietIdx) % 10;

    const dcan = (jd + 9) % 10;
    const dc = (jd + 1) % 12;
    const isDaTy = h === 23;
    const hc = F((h + 1) / 2) % 12;
    const hcan = isDaTy ? (((dcan + 1) % 10) * 2) % 10 : (dcan * 2 + hc) % 10;
    return {
      d, m, y, h, jd, lu,
      solarYear, tietIdx,
      lunarYcan, lunarYc,
      ycan, yc, mcan, mc, dcan, dc, hcan, hc,
      isDaTy
    };
  }

  // ================= 4. HÀM PHỤ TRỢ DỊCH HỌC LỤC HÀO =================
  const eff = (a, b) => (a === b || (a + 1) % 5 === b ? 1 : (a + 2) % 5 === b ? -1 : 0);
  const ls = (p, l) => (
    p === l ? 'Huynh Đệ'
      : (p + 1) % 5 === l ? 'Tử Tôn'
        : (p + 2) % 5 === l ? 'Thê Tài'
          : (l + 1) % 5 === p ? 'Phụ Mẫu'
            : 'Quan Quỷ'
  );
  const xung = (c1, c2) => Math.abs(c1 - c2) === 6;
  const LUC_HOP_PAIRS = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  const hop = (c1, c2) => LUC_HOP_PAIRS.some((p) => (p[0] === c1 && p[1] === c2) || (p[0] === c2 && p[1] === c1));
  const hopPartner = (c) => {
    const pair = LUC_HOP_PAIRS.find((p) => p[0] === c || p[1] === c);
    return pair ? (pair[0] === c ? pair[1] : pair[0]) : c;
  };
  const tienThan = (c1, c2) => [[11, 0], [1, 4], [2, 3], [4, 7], [5, 6], [7, 10], [8, 9], [10, 1]].some((p) => p[0] === c1 && p[1] === c2);
  const thoaiThan = (c1, c2) => [[0, 11], [10, 7], [9, 8], [7, 4], [6, 5], [4, 1], [3, 2], [1, 10]].some((p) => p[0] === c1 && p[1] === c2);

  // Tam Hợp Cục (4 cục)
  const TAM_HOP_CUCS = [
    { chis: [8, 0, 4], e: 4, label: 'Thân–Tý–Thìn Thủy Cục' },
    { chis: [11, 3, 7], e: 0, label: 'Hợi–Mão–Mùi Mộc Cục' },
    { chis: [2, 6, 10], e: 1, label: 'Dần–Ngọ–Tuất Hỏa Cục' },
    { chis: [5, 9, 1], e: 3, label: 'Tỵ–Dậu–Sửu Kim Cục' }
  ];

  // Chi Nhập Mộ (CHỈ 4 hành; Hành Thổ = null theo 020.md)
  // Mộc(0)->Mùi(7), Hỏa(1)->Tuất(10), Thổ(2)->null, Kim(3)->Sửu(1), Thủy(4)->Thìn(4)
  const MO_CHI_BY_E = [7, 10, null, 1, 4];

  // Vòng Trường Sinh: Trường Sinh, Đế Vượng, Tuyệt theo hành (Thổ đi chung Thủy)
  const TRUONG_SINH_BY_E = [11, 2, 8, 5, 8];
  const DE_VUONG_BY_E = [3, 6, 0, 9, 0];
  const TUYET_CHI_BY_E = [8, 11, 5, 2, 5];

  // Đúng 8 cặp Tam Hình hai chiều (031.md):
  // Tý↔Mão, Tỵ↔Thân, Dần↔Tỵ, Dần↔Thân, Sửu↔Thìn, Thìn↔Mùi, Mùi↔Tuất, Tuất↔Sửu
  const TAM_HINH_PAIRS = [
    [0, 3], [3, 0],
    [5, 8], [8, 5],
    [2, 5], [5, 2],
    [2, 8], [8, 2],
    [1, 4], [4, 1],
    [4, 7], [7, 4],
    [7, 10], [10, 7],
    [10, 1], [1, 10]
  ];
  const isHinhPair = (c1, c2) => TAM_HINH_PAIRS.some((p) => p[0] === c1 && p[1] === c2);

  // Xung Mộ của 4 chi Mộ (Thìn↔Tuất, Sửu↔Mùi)
  const xungChi = (c) => (c + 6) % 12;

  const TIER_LABEL = {
    QUA_VUONG: 'Quá Vượng',
    VUONG: 'Vượng',
    HUU: 'Hưu Tù',
    SUY: 'Suy',
    VO_CAN: 'Vô Căn'
  };
  const TIER_RANK = { VO_CAN: 0, SUY: 1, HUU: 2, VUONG: 3, QUA_VUONG: 4 };

  function getTuanKhong(dcan, dc) {
    const k1 = (dc - dcan + 10) % 12;
    return [k1, (k1 + 1) % 12];
  }

  function getThanSat(dcan, dc) {
    const loc = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][dcan];
    const qn = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]][dcan];
    const tamHop = [2, 6, 10].includes(dc) ? 0 : [5, 9, 1].includes(dc) ? 1 : [8, 0, 4].includes(dc) ? 2 : 3;
    return { loc, qn, ma: [8, 11, 2, 5][tamHop], dao: [3, 6, 9, 0][tamHop], hoa: [10, 1, 4, 7][tamHop] };
  }

  // Kiểm tra 10 quẻ Lục Xung & 8 quẻ Lục Hợp theo 3 cặp hào (1-4, 2-5, 3-6)
  function checkHexXungHop(up, lo) {
    const chis = [
      naj[lo][0][0], naj[lo][0][1], naj[lo][0][2],
      naj[up][1][0], naj[up][1][1], naj[up][1][2]
    ];
    let xungCnt = 0, hopCnt = 0;
    for (let i = 0; i < 3; i++) {
      if (xung(chis[i], chis[i + 3])) xungCnt++;
      if (hop(chis[i], chis[i + 3])) hopCnt++;
    }
    if (xungCnt === 3) return 'Lục Xung';
    if (hopCnt === 3) return 'Lục Hợp';
    return null;
  }

  function barHtml(v, mv) {
    return `<span class="xq-bar ${v ? '' : 'n'}"></span>${mv ? ` <b class="xq-t">${v ? '○' : '✕'}</b>` : ''}`;
  }

  // ================= 5. CHUẨN HÓA ĐIỂM SỐ & NHÃN KẾT LUẬN =================
  function toPercentPair(score10) {
    const s = clamp(Math.round(score10 * 10) / 10, 0.5, 9.5);
    const pctSuccess = clamp(Math.round(s * 10), 5, 95);
    const pctFail = 100 - pctSuccess;
    return { score: s, pctSuccess, pctFail };
  }

  function getVerdictMeta(pctSuccess, ev) {
    const isBadTone = Boolean(ev && ev.tone === 'bad');
    const sLbl = (ev && ev.successLabel) || (isBadTone ? 'An Toàn / Vượt Qua' : 'Thành Công / Thuận Lợi');
    const fLbl = (ev && ev.failLabel) || (isBadTone ? 'Nguy Cơ Rủi Ro' : 'Thất Bại / Trở Ngại');
    const cls = pctSuccess >= 70 ? 'xq-ok' : pctSuccess >= 50 ? 'xq-wn' : 'xq-ng';
    const bgCls = pctSuccess >= 70 ? 'xq-bg-ok' : pctSuccess >= 50 ? 'xq-bg-wn' : 'xq-bg-ng';

    let levelText;
    if (isBadTone) {
      levelText = pctSuccess >= 75
        ? 'CÁT AN (Khả năng hóa giải / vượt qua rất cao, rủi ro thấp)'
        : pctSuccess >= 55
          ? 'KHẢ QUAN (Có cơ hội ổn định / vượt qua nhưng vẫn cần thận trọng)'
          : pctSuccess >= 42
            ? 'CẢNH BÁO TRUNG BÌNH (50/50 — Cần theo dõi sát và chủ động phòng bị)'
            : 'NGUY CƠ CAO (Quẻ báo nhiều lực cản / rủi ro dễ phát sinh, cần xử lý sớm)';
    } else {
      levelText = pctSuccess >= 80
        ? 'ĐẠI CÁT (Rất thuận lợi — Tỷ lệ thành công rất cao)'
        : pctSuccess >= 65
          ? 'CÁT LỢI (Khá thuận lợi — Nên chủ động triển khai)'
          : pctSuccess >= 50
            ? 'TRUNG BÌNH (Cân bằng — Cần nỗ lực và chờ đúng ứng kỳ)'
            : pctSuccess >= 35
              ? 'BẤT LỢI (Nhiều trở ngại — Chưa nên mạo hiểm)'
              : 'HUNG HIỂM (Rất bất lợi — Nên tạm dừng bảo toàn thực lực)';
    }
    return { sLbl, fLbl, cls, bgCls, levelText, isBadTone };
  }

  function renderMethodVerdictBox(methodTitle, score10, q, ev, summaryHtml, adviceHtml) {
    const { score, pctSuccess, pctFail } = toPercentPair(score10);
    const meta = getVerdictMeta(pctSuccess, ev);
    const topicLabel = ev ? ev.name : 'Luận Tổng Quát (Câu hỏi tự nhập)';
    const qText = q ? escHtml(q) : 'Xem tổng quát vận thế';

    return `<div class="xq-verdict">
      <div class="xq-verdict-hd">
        <div><b class="xq-verdict-title">🎯 KẾT LUẬN ${escHtml(methodTitle.toUpperCase())}</b></div>
        <div><span class="xq-score-pill ${meta.bgCls}">Điểm ${score}/10 · ${pctSuccess}% ${escHtml(meta.sLbl)}</span></div>
      </div>
      <div class="xq-pbar-split" aria-label="Tỷ lệ thành công và thất bại">
        <div class="xq-pbar-ok" style="width:${pctSuccess}%">${pctSuccess}%</div>
        <div class="xq-pbar-ng" style="width:${pctFail}%">${pctFail}%</div>
      </div>
      <div class="xq-pbar-legend">
        <span class="xq-ok">✅ % Thành công (${escHtml(meta.sLbl)}): <b>${pctSuccess}%</b></span>
        <span class="xq-ng">⚠️ % Thất bại (${escHtml(meta.fLbl)}): <b>${pctFail}%</b></span>
      </div>
      <p><b>Đánh giá mức độ:</b> <span class="${meta.cls}">${meta.levelText}</span></p>
      <p><b>Nội dung xem:</b> <i>"${qText}"</i> · <b>Phạm vi:</b> ${escHtml(topicLabel)}</p>
      <p>${summaryHtml}</p>
      <p><b>💡 Lời khuyên hành động:</b> ${adviceHtml}</p>
    </div>`;
  }

  // Suy luận bối cảnh cho câu hỏi tự nhập ngoài danh mục 30 sự việc
  function inferQuestionContext(q) {
    const text = String(q || '').toLowerCase();
    const res = { primaryDungThan: 'Thế', scope: 'event', polarity: 'good', isLongTerm: false };
    if (!text) return res;
    if (/(tình duyên|người yêu|yêu đương|hẹn hò|cưới|kết hôn|ly hôn|chia tay|hàn gắn|vợ chồng)/.test(text)) {
      res.scope = 'human';
      res.isLongTerm = true;
      res.primaryDungThan = 'Ứng';
      if (/(chia tay|ly hôn|rạn nứt|hàn gắn|ngoại tình)/.test(text)) res.polarity = 'bad';
    } else if (/(hợp tác|đối tác|hùn vốn)/.test(text)) {
      res.scope = 'human';
      res.isLongTerm = true;
      res.primaryDungThan = 'Ứng';
    } else if (/(bệnh|sức khỏe|ốm|khám|phẫu thuật|stress|mất ngủ)/.test(text)) {
      res.scope = 'health';
      res.polarity = 'bad';
    } else if (/(kiện|tranh chấp|thị phi|mất đồ|trộm)/.test(text)) {
      res.scope = /(kiện|tranh chấp)/.test(text) ? 'external' : 'event';
      res.polarity = 'bad';
    }
    return res;
  }

  function resolveEffectiveDungThan(ev, gender, customQ) {
    if (!ev) {
      return inferQuestionContext(customQ);
    }
    let primary = ev.dungThan.primary;
    if (GENDER_EVENT_IDS.has(ev.id)) {
      if (gender === 'nam') primary = 'Thê Tài';
      else if (gender === 'nu') primary = 'Quan Quỷ';
      else primary = 'Ứng';
    }
    return {
      primaryDungThan: primary,
      scope: ev.scope || 'event',
      polarity: ev.tone === 'bad' ? 'bad' : 'good',
      isLongTerm: Boolean(ev.isLongTerm)
    };
  }

  // ================= 6. XÂY DỰNG DỮ LIỆU QUẺ LỤC HÀO =================
  function buildHexData(L, C, up, lo, mvInput, bu, bl, tc, ev, gender) {
    const k = L.join('');
    const palEntry = pal[k];
    const { p, s, ord } = palEntry;
    const pe = tE[p];
    const ying = ((s + 2) % 6) + 1;
    const bPal = pal[C.join('')];
    const tk = getTuanKhong(tc.dcan, tc.dc);
    const nguyetPha = (tc.mc + 6) % 12;

    const mvArr = Array.isArray(mvInput)
      ? Array.from(new Set(mvInput.map(Number).filter((n) => n >= 1 && n <= 6))).sort((a, b) => a - b)
      : (typeof mvInput === 'number' && mvInput >= 1 && mvInput <= 6 ? [mvInput] : []);
    const mvSet = new Set(mvArr);

    const chFn = (i, u, l) => naj[i < 3 ? l : u][i < 3 ? 0 : 1][i % 3];
    const canFn = (i, u, l) => najCan[i < 3 ? l : u][i < 3 ? 0 : 1];
    const st = [0, 0, 1, 1, 2, 3, 4, 4, 5, 5][tc.dcan];

    const presentRoles = new Set();
    const ln = [];
    for (let i = 0; i < 6; i++) {
      const c = chFn(i, up, lo);
      const r = ls(pe, cE[c]);
      presentRoles.add(r);
      const bc = chFn(i, bu, bl);
      const br = ls(pe, cE[bc]);
      const baseC = chFn(i, p, p);
      const baseR = ls(pe, cE[baseC]);
      ln[i] = {
        hao: i + 1,
        val: L[i],
        bVal: C[i],
        isMv: mvSet.has(i + 1),
        c,
        can: canFn(i, up, lo),
        e: cE[c],
        r,
        bc,
        bCan: canFn(i, bu, bl),
        be: cE[bc],
        br,
        thu: TH[(st + i) % 6],
        thuIdx: (st + i) % 6,
        isThe: i + 1 === s,
        isUng: i + 1 === ying,
        isTK: tk.includes(c),
        isBTK: tk.includes(bc),
        isCalendarNP: c === nguyetPha,
        isCalendarBNP: bc === nguyetPha,
        isNP: c === nguyetPha,
        isBNP: bc === nguyetPha,
        baseC,
        baseR
      };
    }

    ln.forEach((x) => {
      if (!presentRoles.has(x.baseR)) {
        x.phuc = {
          hao: x.hao,
          c: x.baseC,
          e: cE[x.baseC],
          r: x.baseR,
          isTK: tk.includes(x.baseC),
          isNP: x.baseC === nguyetPha
        };
      }
    });

    const theIsYang = L[s - 1] === 1;
    const quaiThanChi = ((theIsYang ? 0 : 6) + (s - 1)) % 12;
    const quaiThanHao = ln.filter((x) => x.c === quaiThanChi).map((x) => x.hao);
    const theChi = ln[s - 1].c;
    const theThanHao = (theChi % 6) + 1;

    const effCtx = resolveEffectiveDungThan(ev, gender || 'chung', '');
    const dung = effCtx.primaryDungThan;
    const dungSub = ev ? ev.dungThan.secondary : 'Hào Động';

    let dungList = [];
    if (dung === 'Thế') dungList = [ln[s - 1]];
    else if (dung === 'Ứng') dungList = [ln[ying - 1]];
    else dungList = ln.filter((x) => x.r === dung);

    return {
      p, pe, s, ying, ord, ln, mvArr, mvSet,
      quaiThanChi, quaiThanHao, theThanHao,
      dung, dungSub, isSelectedEv: Boolean(ev),
      dungList, bPal, tk, nguyetPha
    };
  }

  // ================= 7. ENGINE LỤC HÀO CHUẨN THẦY SƠN (6 BƯỚC) =================

  // Bước 2: Đánh giá Bản Chất 5 bậc từ Nhật + Nguyệt (Thái Tuế & Giờ KHÔNG tác động)
  function evalBaseStrength(chi, elem, dc, mc, isMv, isNP) {
    const nRel = (cE[dc] === elem || (cE[dc] + 1) % 5 === elem) ? 1 : ((cE[dc] + 2) % 5 === elem ? -1 : 0);
    const mRel = (cE[mc] === elem || (cE[mc] + 1) % 5 === elem) ? 1 : ((cE[mc] + 2) % 5 === elem ? -1 : 0);
    const helps = (nRel > 0 ? 1 : 0) + (mRel > 0 ? 1 : 0);
    const harms = (nRel < 0 ? 1 : 0) + (mRel < 0 ? 1 : 0);

    const hasNhiHop = hop(dc, chi) || hop(mc, chi);
    const hasNhatHop = hop(dc, chi);
    const hasNhatLam = dc === chi;
    const hasNguyetHop = hop(mc, chi);

    let tier = 'HUU';
    let isConflicted = false;
    let isMildVuong = false;
    let hasNhatRescueNP = false;

    if (helps >= 1) {
      // Nhật hoặc Nguyệt sinh/lâm -> Vượng (kể cả khi bên kia khắc - 013.md)
      tier = 'VUONG';
      isConflicted = harms > 0;
    } else if (harms === 0) {
      tier = 'HUU';
    } else if (harms === 1) {
      tier = 'SUY';
    } else {
      tier = 'VO_CAN';
    }

    // Nhị Hợp Nhật/Nguyệt nâng nửa bậc (002.md p.52): Suy -> Hưu; Hưu -> Vượng nhẹ
    if (hasNhiHop) {
      if (tier === 'SUY') {
        tier = 'HUU';
      } else if (tier === 'HUU') {
        tier = 'VUONG';
        isMildVuong = true;
      }
    }

    // Nguyệt Phá trên hào tĩnh: CHỈ cứu bởi Nhật Lâm chi hoặc Nhật Nhị Hợp (không cứu chỉ bằng Nhật sinh - 003.md p.60)
    if (isNP && !isMv) {
      if (hasNhatLam || hasNhatHop) {
        if (TIER_RANK[tier] === 0) tier = 'SUY';
        hasNhatRescueNP = true;
      } else {
        tier = 'VO_CAN';
      }
    }

    return {
      nRel, mRel, helps, harms,
      hasNhiHop, hasNhatHop, hasNhatLam, hasNguyetHop,
      tier,
      rank: TIER_RANK[tier],
      isConflicted,
      isMildVuong,
      hasNhatRescueNP
    };
  }

  // Hàm phân tích cấu trúc thuần túy (không cần DOM) — trả về object đầy đủ cho Node test & UI render
  function analyzeLucHao(ctx) {
    const {
      up, lo, L, C, bu, bl, hd, tc, ev,
      gender = 'chung',
      q = '',
      primaryDungThanOverride = null,
      scopeOverride = null,
      polarityOverride = null,
      isLongTermOverride = null
    } = ctx;

    const { p, pe, s, ying, ord, ln, mvArr, mvSet, bPal, tk, nguyetPha } = hd;
    const theHao = ln[s - 1];
    const ungHao = ln[ying - 1];

    // Xác định Dụng Thần, Scope, Polarity, Ngắn/Dài hạn
    const resolved = resolveEffectiveDungThan(ev, gender, q);
    const primaryDungThan = primaryDungThanOverride || resolved.primaryDungThan;
    const scope = scopeOverride || resolved.scope;
    const polarity = polarityOverride || resolved.polarity;
    const isLongTerm = typeof isLongTermOverride === 'boolean' ? isLongTermOverride : resolved.isLongTerm;
    const useUng = scope === 'external' || scope === 'human' || primaryDungThan === 'Ứng';

    // Bước 2: Bản chất sơ bộ cho 6 hào và Phục Thần
    ln.forEach((x) => {
      const base = evalBaseStrength(x.c, x.e, tc.dc, tc.mc, x.isMv, x.isCalendarNP);
      // Nếu hào tĩnh Nguyệt Phá được Nhật Lâm hoặc Nhật Nhị Hợp cứu -> giải cờ isNP (vẫn giữ isCalendarNP)
      const staticRescuedNP = !x.isMv && x.isCalendarNP && base.hasNhatRescueNP;
      Object.assign(x, {
        baseStrength: base,
        strengthTier: base.tier,
        strengthRank: base.rank,
        isNP: staticRescuedNP ? false : x.isCalendarNP,
        rescuedNPByHop: staticRescuedNP && base.hasNhatHop,
        isAmDong: false,
        isNhatPha: false,
        isGiaKhong: false,
        isChanKhong: false,
        nhapNhatMo: false,
        nhapDongMo: false,
        nhapBienMo: false,
        isNhapMo: false,
        moChi: MO_CHI_BY_E[x.e],
        tamHinhBy: [],
        tamHinhEliminated: false,
        tamHinhSevere: false,
        selfDestructed: false,
        selfDestructReasons: [],
        boundByHop: false,
        boundReasons: [],
        hoiDauSinh: false,
        hoiDauKhac: false,
        hoaTien: false,
        hoaThoai: false,
        hoaMo: false,
        hoaTuyet: false,
        hoaPhanNgam: false,
        hoaPhucNgam: false,
        hasDongHelper: false
      });

      if (x.phuc) {
        const pBase = evalBaseStrength(x.phuc.c, x.phuc.e, tc.dc, tc.mc, false, x.phuc.isNP);
        x.phuc.baseStrength = pBase;
        x.phuc.strengthTier = pBase.tier;
        x.phuc.strengthRank = pBase.rank;
        x.phuc.moChi = MO_CHI_BY_E[x.phuc.e];
      }
    });

    // Bước 5a: Kiểm tra Biến Hào & Tự Hủy của các Hào Minh Động (Hào Biến mặc định Vượng, chỉ tác động lên chính Hào Động)
    const minhDongList = ln.filter((x) => x.isMv);
    minhDongList.forEach((x) => {
      x.hoiDauSinh = (x.be + 1) % 5 === x.e;
      x.hoiDauKhac = (x.be + 2) % 5 === x.e;
      x.hoaTien = tienThan(x.c, x.bc);
      x.hoaThoai = thoaiThan(x.c, x.bc);
      x.hoaMo = x.moChi !== null && x.bc === x.moChi;
      x.hoaTuyet = TUYET_CHI_BY_E[x.e] === x.bc;
      x.hoaPhanNgam = xung(x.c, x.bc);
      x.hoaPhucNgam = x.c === x.bc;
      x.bienHopBound = false;

      // Trường Sinh / Đế Vượng tại Hào Biến (không lâm Nguyệt Phá) cứu Suy / Vô Căn (019.md)
      if (!x.isBNP && x.strengthRank <= 1 && (x.bc === TRUONG_SINH_BY_E[x.e] || x.bc === DE_VUONG_BY_E[x.e])) {
        x.strengthTier = 'VUONG';
        x.strengthRank = TIER_RANK.VUONG;
        x.rescuedByBienTSDV = true;
      }

      // Nhị hợp với Nhật/Nguyệt/Biến (Tham hợp vong sinh/khắc)
      // Ngoại lệ 003.md p.53: Hào Phá động được Nhật hợp -> giải Phá thành bình thường (không Hợp trói)
      if (hop(tc.dc, x.c)) {
        if (x.isCalendarNP) {
          x.rescuedNPByHop = true;
          x.isNP = false;
          x.boundByHop = false;
        } else {
          x.boundByHop = true;
          x.boundReasons.push(`Nhật ${CH[tc.dc]} hợp trói`);
        }
      }
      if (hop(tc.mc, x.c) && !x.isCalendarNP) {
        x.boundByHop = true;
        x.boundReasons.push(`Nguyệt ${CH[tc.mc]} hợp trói`);
      }
      if (hop(x.c, x.bc)) {
        // Đặc biệt Tý(4)-Sửu(2): Tý Vượng hóa Sửu -> Hợp trói (không Hồi Đầu Khắc); Tý Hưu/Suy/Vô Căn -> Hóa Khắc (003.md p.53)
        if (x.c === 0 && x.bc === 1) {
          if (x.strengthRank <= 2) {
            x.hoiDauKhac = true;
          } else {
            x.hoiDauKhac = false;
            x.boundByHop = true;
            x.bienHopBound = true;
            x.boundReasons.push(`Biến ${CH[x.bc]} hợp trói`);
          }
        } else if (x.rescuedByBienTSDV && x.c === 1 && x.bc === 0) {
          // Sửu Thổ Vô Căn/Suy hóa Tý Đế Vượng được cứu (vẫn ghi nhận bienHopBound cho việc ngắn hạn - 025.md)
          x.bienHopBound = true;
          x.boundReasons.push(`Biến ${CH[x.bc]} hợp trói (trước điểm Xung Hợp)`);
        } else {
          x.boundByHop = true;
          x.bienHopBound = true;
          x.boundReasons.push(`Biến ${CH[x.bc]} hợp trói`);
        }
      }

      // Trường hợp Hồi Đầu Sinh từ Hào Biến không lâm Không/Phá -> cứu Suy/Hưu lên Vượng
      if (x.hoiDauSinh && !x.isBTK && !x.isBNP) {
        if (x.strengthRank < TIER_RANK.VUONG) {
          x.strengthTier = 'VUONG';
          x.strengthRank = TIER_RANK.VUONG;
          x.rescuedByBien = true;
        }
      }

      // Kiểm tra tự hủy của Hào Động
      if (x.hoiDauKhac) {
        x.selfDestructed = true;
        x.selfDestructReasons.push('Hóa Hồi Đầu Khắc');
      }
      if (x.strengthRank === 0 && !x.hoiDauSinh) {
        x.selfDestructed = true;
        x.selfDestructReasons.push('Vô Căn không được hồi sinh');
      }
      if (x.strengthRank === 1 && !x.hoaTien && (x.hoaTuyet || x.hoaMo || x.isBTK || x.isBNP)) {
        // Suy Hóa Tiến vẫn chờ xuất Không/Phá tiến tới (037.md)
        x.selfDestructed = true;
        x.selfDestructReasons.push('Suy hóa Tuyệt/Mộ/Không/Phá');
      }
      if (x.strengthRank === 2 && (x.hoaTuyet || x.hoaMo || (x.e + 1) % 5 === x.be || x.isBTK || x.isBNP)) {
        // Hưu hóa Tuyệt/Mộ/Tiết/Không/Phá -> mất lực (045.md)
        if (!x.hoiDauSinh && !x.hoaTien) {
          x.selfDestructed = true;
          x.selfDestructReasons.push('Hưu hóa Tuyệt/Mộ/Tiết/Không/Phá');
        }
      }
      if (x.isNP && x.hoaTuyet && x.e !== 2) {
        x.selfDestructed = true;
        x.selfDestructReasons.push('Nguyệt Phá động hóa Tuyệt');
      }
      if (x.isTK && x.moChi !== null && x.bc === x.moChi) {
        x.selfDestructed = true;
        x.selfDestructReasons.push('Động Không hóa Nhập Mộ');
      }
    });

    // Các hào động hữu hiệu có thể trợ lực sinh cứu cho hào tĩnh trước khi xét Ám Động / Nhật Phá
    const validMinhMovers = minhDongList.filter((x) => !x.selfDestructed && !x.boundByHop && x.strengthRank >= 2);
    ln.forEach((x) => {
      if (!x.isMv) {
        const helpers = validMinhMovers.filter((m) => (m.e + 1) % 5 === x.e || m.e === x.e);
        if (helpers.length > 0) {
          x.hasDongHelper = true;
          // Hào Hưu/Suy được Hào Động Vượng sinh thành Vượng (003.md p.58)
          const hasVuongHelper = helpers.some((m) => m.strengthRank >= TIER_RANK.VUONG && (m.e + 1) % 5 === x.e);
          if (hasVuongHelper && !x.isNP && x.strengthRank >= 1 && x.strengthRank < TIER_RANK.VUONG) {
            x.strengthTier = 'VUONG';
            x.strengthRank = TIER_RANK.VUONG;
            x.rescuedToVuongByDong = true;
          } else if (x.isNP && hasVuongHelper) {
            // Hào tĩnh Nguyệt Phá được Động Vượng sinh -> giữ Suy yếu thay vì Vô Căn
            if (x.strengthRank === 0) {
              x.strengthTier = 'SUY';
              x.strengthRank = TIER_RANK.SUY;
            }
          }
        }
      }
    });

    // Bước 5b: Ám Động vs Nhật Phá (trên hào tĩnh bị Nhật Xung) — tính TRƯỚC kiểm tra Dần–Tỵ–Thân
    ln.forEach((x) => {
      if (!x.isMv && xung(tc.dc, x.c)) {
        if (x.strengthRank >= TIER_RANK.VUONG) {
          x.isAmDong = true;
        } else {
          // Hưu Tù / Suy / Vô Căn bị Nhật Xung không cứu -> Nhật Phá tụt về Vô Căn
          x.isNhatPha = true;
          x.strengthTier = 'VO_CAN';
          x.strengthRank = TIER_RANK.VO_CAN;
        }
      }
    });

    // Kiểm tra hội đủ 3 chi Dần-Tỵ-Thân (2+ hào Động/Ám Động kể cả Vô Căn + Nhật hoặc Nguyệt là chi thứ 3 -> biến mất, 032.md, 033.md)
    const DAN_TY_THAN = [2, 5, 8];
    const danTyThanCandidates = minhDongList
      .concat(ln.filter((x) => x.isAmDong))
      .filter((x) => DAN_TY_THAN.includes(x.c));
    const distinctMoverChis = Array.from(new Set(danTyThanCandidates.map((x) => x.c)));
    let tamHinhTriadEliminated = false;
    if (distinctMoverChis.length >= 2) {
      const missing = DAN_TY_THAN.filter((c) => !distinctMoverChis.includes(c));
      const completedByTime = missing.length === 0 || missing.some((c) => c === tc.dc || c === tc.mc);
      if (completedByTime) {
        tamHinhTriadEliminated = true;
        danTyThanCandidates.forEach((x) => {
          x.tamHinhEliminated = true;
          x.selfDestructed = true;
          // Giữ nguyên cờ x.isAmDong để bảo toàn dấu vết hào đã Ám Động trước khi bị Tam Hình triệt tiêu
          x.selfDestructReasons.push('Hội đủ Tam Hình Dần–Tỵ–Thân biến mất');
        });
      }
    }

    // Quá Vượng check (3 nguồn trợ lực hoặc 2 sinh/lâm Nhật Nguyệt + Nhị Hợp / Hóa Tiến)
    const activeAll = ln.filter((x) => (x.isMv && !x.selfDestructed && !x.boundByHop) || (x.isAmDong && !x.selfDestructed && !x.tamHinhEliminated));
    ln.forEach((x) => {
      if (x.selfDestructed || x.isNhatPha) return;
      const b = x.baseStrength;
      const dongHelpers = activeAll.filter((m) => m.hao !== x.hao && ((m.e + 1) % 5 === x.e || m.e === x.e) && m.strengthRank >= 2).length;
      if (
        (b.helps === 2 && (b.hasNhiHop || x.hoaTien || x.hoiDauSinh || dongHelpers >= 1)) ||
        (b.helps + dongHelpers >= 3 && b.harms === 0)
      ) {
        x.strengthTier = 'QUA_VUONG';
        x.strengthRank = TIER_RANK.QUA_VUONG;
      }
    });

    // Tuần Không: Chân Không vs Giả Không
    ln.forEach((x) => {
      if (x.isTK) {
        x.isGiaKhong = x.strengthRank >= TIER_RANK.VUONG || x.isMv || x.isAmDong || x.hasDongHelper;
        x.isChanKhong = !x.isGiaKhong;
      }
    });

    // Tam Mộ (Nhật, Động khác, Biến của chính mình; KHÔNG tính Thổ Nhập Mộ)
    ln.forEach((x) => {
      if (x.moChi !== null) {
        x.nhapNhatMo = tc.dc === x.moChi;
        x.nhapDongMo = activeAll.some((m) => m.hao !== x.hao && m.c === x.moChi && !m.isNP);
        x.nhapBienMo = x.hoaMo;
        x.isNhapMo = x.nhapNhatMo || x.nhapDongMo || x.nhapBienMo;
      }
    });

    // Tam Hình (8 cặp hai chiều, quy tắc hướng: Tĩnh không hình Tĩnh; Biến chỉ hình Động hóa ra nó; 2 chi giống nhau ở Động+Biến không hình 1 chi)
    ln.forEach((target) => {
      const hitters = [];
      if (isHinhPair(tc.dc, target.c)) hitters.push({ src: `Nhật ${CH[tc.dc]}`, type: 'time', chi: tc.dc });
      if (isHinhPair(tc.mc, target.c)) hitters.push({ src: `Nguyệt ${CH[tc.mc]}`, type: 'time', chi: tc.mc });

      // Biến của chính target hình target (1 chiều)
      let bienHitsSelf = false;
      if (target.isMv && isHinhPair(target.bc, target.c)) {
        bienHitsSelf = true;
      }

      // Hào Động / Ám Động khác hình target
      const moverHitters = activeAll.filter((m) => m.hao !== target.hao && isHinhPair(m.c, target.c));

      // Quy tắc 031.md: nếu cả Biến và 1 hào Động có cùng Chi hình target -> hủy hình của Động/Biến đó
      if (bienHitsSelf && moverHitters.some((m) => m.c === target.bc)) {
        // Bỏ qua cặp triệt tiêu nội quẻ
      } else {
        if (bienHitsSelf) hitters.push({ src: `Hào Biến ${CH[target.bc]}`, type: 'bien', chi: target.bc });
        moverHitters.forEach((m) => hitters.push({ src: `Hào ${m.hao} ${CH[m.c]}`, type: 'mover', chi: m.c }));
      }
      target.tamHinhBy = hitters;

      // Hội đủ 3 chi Dần-Tỵ-Thân tác động lên target (kể cả target tĩnh)
      if (DAN_TY_THAN.includes(target.c)) {
        const distinctHitChis = new Set(hitters.map((h) => h.chi));
        if (distinctHitChis.size >= 2) {
          target.tamHinhSevere = true;
        }
      }
    });

    // Bước 3: Định Dụng Thần (Lưỡng Hiện vs Hào 7/8 vs Phục Thần – Phi Thần)
    let dungCandidates = [];
    if (primaryDungThan === 'Thế') dungCandidates = [theHao];
    else if (primaryDungThan === 'Ứng') dungCandidates = [ungHao];
    else dungCandidates = ln.filter((x) => x.r === primaryDungThan);

    let dtSource = 'MAIN'; // 'MAIN' | 'HAO_7_8' | 'PHUC_THAN'
    let dtHao = null;
    let hao78List = [];
    let phucInfo = null;
    let secondaryDungList = [];

    if (dungCandidates.length > 0) {
      // Sắp xếp Lưỡng Hiện chuẩn Thầy Sơn
      const ranked = dungCandidates.slice().sort((a, b) => {
        const mvDiff = (b.isMv && !b.selfDestructed ? 2 : b.isAmDong ? 1 : 0) - (a.isMv && !a.selfDestructed ? 2 : a.isAmDong ? 1 : 0);
        if (mvDiff !== 0) return mvDiff;
        const theDiff = (b.isThe ? 1 : 0) - (a.isThe ? 1 : 0);
        if (theDiff !== 0) return theDiff;
        const intactA = (!a.isTK && !a.isNP && !a.isNhatPha && a.strengthRank > 0) ? 1 : 0;
        const intactB = (!b.isTK && !b.isNP && !b.isNhatPha && b.strengthRank > 0) ? 1 : 0;
        if (intactB !== intactA) return intactB - intactA;
        const wantOuter = scope === 'external';
        const posA = wantOuter ? (a.hao >= 4 ? 1 : 0) : (a.hao <= 3 ? 1 : 0);
        const posB = wantOuter ? (b.hao >= 4 ? 1 : 0) : (b.hao <= 3 ? 1 : 0);
        if (posB !== posA) return posB - posA;
        return b.strengthRank - a.strengthRank;
      });
      dtHao = ranked[0];
      secondaryDungList = ranked.slice(1);
    } else {
      // Dụng Thần khuyết -> Bước 3a: Kiểm tra Hào 7/8 (Nhật/Nguyệt trùng hành Dụng Thần) TRƯỚC Phục Thần!
      const nhatMatch = ls(pe, cE[tc.dc]) === primaryDungThan;
      const nguyetMatch = ls(pe, cE[tc.mc]) === primaryDungThan;
      if (nhatMatch || nguyetMatch) {
        dtSource = 'HAO_7_8';
        if (nhatMatch) {
          const isAm7 = xung(tc.dc, tc.mc); // Nhật/Nguyệt xung nhau
          const tk7 = tk.includes(tc.dc);
          hao78List.push({
            hao: 7,
            label: 'Hào 7 (Nhật Thần)',
            c: tc.dc,
            e: cE[tc.dc],
            r: primaryDungThan,
            isTK: tk7,
            isGiaKhong: tk7,
            isChanKhong: false,
            isNP: false,
            isMv: false,
            isAmDong: isAm7,
            isThe: false,
            isUng: false,
            strengthTier: 'VUONG',
            strengthRank: TIER_RANK.VUONG,
            isNhapMo: false,
            tamHinhBy: [],
            tamHinhSevere: false
          });
        }
        if (nguyetMatch && (!nhatMatch || tc.mc !== tc.dc)) {
          const tk8 = tk.includes(tc.mc);
          hao78List.push({
            hao: hao78List.length ? 8 : 7,
            label: `Hào ${hao78List.length ? 8 : 7} (Nguyệt Kiến)`,
            c: tc.mc,
            e: cE[tc.mc],
            r: primaryDungThan,
            isTK: tk8,
            isGiaKhong: tk8,
            isChanKhong: false,
            isNP: false,
            isMv: false,
            isAmDong: xung(tc.dc, tc.mc),
            isThe: false,
            isUng: false,
            strengthTier: 'VUONG',
            strengthRank: TIER_RANK.VUONG,
            isNhapMo: false,
            tamHinhBy: [],
            tamHinhSevere: false
          });
        }
        dtHao = hao78List[0];
      } else {
        // Bước 3b: Phục Thần dưới Phi Thần
        dtSource = 'PHUC_THAN';
        const phiHost = ln.find((x) => x.phuc && x.phuc.r === primaryDungThan);
        if (phiHost) {
          const ph = phiHost.phuc;
          const phMoChi = ph.moChi;
          ph.nhapNhatMo = phMoChi !== null && tc.dc === phMoChi;
          ph.nhapDongMo = phMoChi !== null && activeAll.some((m) => m.c === phMoChi && !m.isNP);
          ph.isNhapMo = ph.nhapNhatMo || ph.nhapDongMo;
          ph.isAmDong = ph.strengthRank >= TIER_RANK.VUONG && xung(tc.dc, ph.c);
          ph.isNhatPha = ph.strengthRank < TIER_RANK.VUONG && xung(tc.dc, ph.c);
          if (ph.isNhatPha) {
            ph.strengthTier = 'VO_CAN';
            ph.strengthRank = TIER_RANK.VO_CAN;
          }
          ph.isGiaKhong = ph.isTK && (ph.strengthRank >= TIER_RANK.VUONG || ph.isAmDong);
          ph.isChanKhong = ph.isTK && !ph.isGiaKhong;

          // 7 điều kiện Phi Thần vô hiệu (045.md)
          const phiXungByMover = activeAll.some((m) => m.hao !== phiHost.hao && xung(m.c, phiHost.c));
          const phiHuuBadBien = phiHost.isMv && phiHost.strengthRank <= 2 &&
            (phiHost.hoaTuyet || phiHost.hoaMo || (phiHost.e + 1) % 5 === phiHost.be || phiHost.isBTK || phiHost.isBNP);
          const phiNullReasons = [];
          if (phiHost.strengthRank <= 1) phiNullReasons.push('Phi Thần Suy/Vô Căn');
          if (xung(tc.dc, phiHost.c)) phiNullReasons.push('Phi Thần bị Nhật Xung');
          if (phiHost.isNP) phiNullReasons.push('Phi Thần Nguyệt Phá');
          if (phiXungByMover) phiNullReasons.push('Phi Thần bị Hào Động Xung');
          if (phiHost.isMv && phiHost.hoaPhanNgam) phiNullReasons.push('Phi Thần động hóa Xung');
          if (phiHost.isTK) phiNullReasons.push('Phi Thần Tuần Không');
          if (phiHost.isMv && phiHost.hoiDauKhac) phiNullReasons.push('Phi Thần động hóa Khắc');
          if (phiHuuBadBien) phiNullReasons.push('Phi Thần Hưu hóa Tuyệt/Mộ/Tiết/Không/Phá');
          if (phiHost.tamHinhEliminated) phiNullReasons.push('Phi Thần mất do Tam Hình');
          const phucXungKhai = ph.strengthRank >= 3 && (xung(tc.dc, ph.c) || xung(tc.mc, ph.c) || activeAll.some((m) => xung(m.c, ph.c)));
          if (phucXungKhai) phiNullReasons.push('Phục Thần Vượng được xung khai');

          const phiNullified = phiNullReasons.length > 0;
          let phiPhucRel = 'PHI_CHU_TRO';
          if (phiNullified) {
            phiPhucRel = 'PHUC_XUAT_HIEN';
          } else if ((phiHost.e + 1) % 5 === ph.e) {
            phiPhucRel = 'PHI_SINH_PHUC';
          } else if ((phiHost.e + 2) % 5 === ph.e) {
            phiPhucRel = ph.strengthRank >= TIER_RANK.VUONG ? 'PHI_KHAC_PHUC_VUONG' : 'PHI_KHAC_PHUC_SUY';
          } else if ((ph.e + 1) % 5 === phiHost.e) {
            phiPhucRel = ph.strengthRank >= TIER_RANK.VUONG ? 'PHI_TIET_PHUC_VUONG' : 'PHI_TIET_PHUC_SUY';
          } else if (phiHost.e === ph.e) {
            phiPhucRel = 'PHI_TY_HOA';
          }

          phucInfo = {
            phiHost,
            phuc: ph,
            phiNullified,
            phiNullReasons,
            phiPhucRel
          };
          dtHao = ph;
        } else {
          dtHao = theHao;
        }
      }
    }

    const dtE = dtHao.e;
    const nguyenE = (dtE + 4) % 5;
    const kyE = (dtE + 3) % 5;
    const cuuE = (dtE + 2) % 5;
    const tietE = (dtE + 1) % 5;

    // Bước 5c: Tam Hợp Cục (đủ 3 chi cần >=2 Động/Biến; Bán hợp cần 2 Động hoặc 1 Động+1 Biến, CẤM 1 Động + Nhật/Nguyệt)
    const activeChiSources = [];
    minhDongList.forEach((x) => {
      if (!x.selfDestructed) {
        activeChiSources.push({ chi: x.c, hao: x.hao, kind: 'dong' });
        activeChiSources.push({ chi: x.bc, hao: x.hao, kind: 'bien' });
      }
    });
    ln.forEach((x) => {
      if (x.isAmDong && !x.selfDestructed && !x.tamHinhEliminated) activeChiSources.push({ chi: x.c, hao: x.hao, kind: 'amdong' });
    });

    const tamHopResults = [];
    const tamHopUsedHaos = new Set();
    const isSourceDefective = (src) => {
      const line = ln[src.hao - 1];
      if (!line) return true;
      if (src.kind === 'bien') {
        return Boolean(line.isBTK || line.isBNP || line.hoiDauKhac || line.selfDestructed || line.boundByHop);
      }
      return Boolean(line.isTK || line.isNP || line.isNhatPha || line.boundByHop || line.selfDestructed || line.strengthRank === 0);
    };
    TAM_HOP_CUCS.forEach((cuc) => {
      const sourcesInCuc = activeChiSources.filter((a) => cuc.chis.includes(a.chi));
      const moverChisInCuc = new Set(sourcesInCuc.map((a) => a.chi));
      if (moverChisInCuc.size < 2) return; // Tối thiểu 2 chi Động/Biến/Ám Động!

      const allPool = new Set([...moverChisInCuc, tc.dc, tc.mc]);
      const fullHit = cuc.chis.every((c) => allPool.has(c));

      // Đếm số khiếm khuyết trên 3 chi của Cục: Khuyết (không có Động/Biến/Ám) hoặc Không/Phá/Hợp trói/Vô Căn
      // Quy tắc 002.md p.29, p.55: FULL cho phép tối đa 1 khiếm khuyết; PARTIAL (đã khuyết 1) không cho thêm khiếm khuyết!
      let defectCount = 0;
      cuc.chis.forEach((c) => {
        const srcsForChi = sourcesInCuc.filter((a) => a.chi === c);
        if (srcsForChi.length === 0) {
          defectCount += 1; // Khuyết vị trí trong quẻ
        } else if (srcsForChi.every((sItem) => isSourceDefective(sItem))) {
          defectCount += 1;
        }
      });
      if (defectCount > 1) return;

      const involvedHaos = sourcesInCuc.map((a) => a.hao);
      if (fullHit) {
        involvedHaos.forEach((hNum) => tamHopUsedHaos.add(hNum));
        tamHopResults.push({
          type: 'FULL',
          isFull: true,
          valid: true,
          element: cuc.e,
          cuc,
          chis: cuc.chis.slice(),
          relToDung: eff(cuc.e, dtE),
          relToThe: eff(cuc.e, theHao.e),
          involvedHaos: Array.from(new Set(involvedHaos))
        });
      } else if (moverChisInCuc.size === 2 && sourcesInCuc.length >= 2) {
        involvedHaos.forEach((hNum) => tamHopUsedHaos.add(hNum));
        tamHopResults.push({
          type: 'PARTIAL',
          isFull: false,
          valid: true,
          element: cuc.e,
          cuc,
          chis: Array.from(moverChisInCuc),
          hasCenter: moverChisInCuc.has(cuc.chis[1]),
          relToDung: eff(cuc.e, dtE),
          relToThe: eff(cuc.e, theHao.e),
          involvedHaos: Array.from(new Set(involvedHaos))
        });
      }
    });

    // Bước 5d: Quy tắc Đa Động (062.md) từ Hào 6 -> Hào 1
    let daDongResult = null;
    const activeNodesRaw = ln
      .filter((x) => ((x.isMv && !x.selfDestructed && !x.boundByHop) || (x.isAmDong && !x.selfDestructed && !x.tamHinhEliminated)) && !tamHopUsedHaos.has(x.hao))
      .map((x) => ({ hao: x.hao, c: x.c, e: x.e, rank: x.strengthRank, r: x.r, isAmDong: x.isAmDong }));

    // Thêm Tam Hợp Cục như hào ảo Vượng
    tamHopResults.forEach((th, idx) => {
      activeNodesRaw.push({
        hao: 7 + idx,
        c: th.cuc.chis[1],
        e: th.cuc.e,
        rank: TIER_RANK.VUONG,
        r: ls(pe, th.cuc.e),
        isCuc: true,
        label: th.cuc.label
      });
    });

    if (activeNodesRaw.length >= 2) {
      // Gom các hào cùng hành thành 1 (giữ vị trí cao nhất và rank mạnh nhất)
      const byElem = Object.create(null);
      activeNodesRaw.forEach((nd) => {
        if (!byElem[nd.e]) {
          byElem[nd.e] = Object.assign({}, nd);
        } else {
          if (nd.rank > byElem[nd.e].rank) byElem[nd.e].rank = nd.rank;
          if (nd.hao > byElem[nd.e].hao) {
            byElem[nd.e].hao = nd.hao;
            byElem[nd.e].c = nd.c;
          }
        }
      });
      const grouped = Object.values(byElem).sort((a, b) => b.hao - a.hao); // Từ Hào 6 xuống Hào 1
      let chainAcc = grouped[0] || null;
      const chainSteps = [];
      let neutralizedAll = false;

      for (let idx = 1; idx < grouped.length; idx++) {
        const cur = grouped[idx];
        if (!chainAcc) {
          chainAcc = cur;
          continue;
        }
        if (xung(chainAcc.c, cur.c)) {
          chainSteps.push(`Hào ${chainAcc.hao}(${CH[chainAcc.c]}) xung Hào ${cur.hao}(${CH[cur.c]}) → tạm triệt tiêu`);
          chainAcc = null;
          if (idx === grouped.length - 1) neutralizedAll = true;
          continue;
        }
        if (hop(chainAcc.c, cur.c)) {
          chainSteps.push(`Hào ${chainAcc.hao}(${CH[chainAcc.c]}) hợp Hào ${cur.hao}(${CH[cur.c]}) → hợp trói`);
          chainAcc = null;
          if (idx === grouped.length - 1) neutralizedAll = true;
          continue;
        }
        if ((chainAcc.e + 1) % 5 === cur.e) {
          // chainAcc sinh cur -> giữ cur nếu cur không Vô Căn
          if (cur.rank > 0) {
            chainSteps.push(`${E[chainAcc.e]} sinh ${E[cur.e]} → tụ lực về ${E[cur.e]}`);
            chainAcc = cur;
          }
        } else if ((cur.e + 1) % 5 === chainAcc.e) {
          chainSteps.push(`${E[cur.e]} sinh ${E[chainAcc.e]} → tăng lực cho ${E[chainAcc.e]}`);
        } else if ((chainAcc.e + 2) % 5 === cur.e || (cur.e + 2) % 5 === chainAcc.e) {
          // Nguyên tắc hào mạnh
          if (chainAcc.rank > cur.rank) {
            chainSteps.push(`${E[chainAcc.e]} mạnh hơn ${E[cur.e]} → giữ ${E[chainAcc.e]}`);
          } else if (cur.rank > chainAcc.rank) {
            chainSteps.push(`${E[cur.e]} mạnh hơn ${E[chainAcc.e]} → giữ ${E[cur.e]}`);
            chainAcc = cur;
          } else {
            const attacker = (chainAcc.e + 2) % 5 === cur.e ? chainAcc : cur;
            chainSteps.push(`${E[chainAcc.e]} khắc chiến ${E[cur.e]} ngang sức → giữ ${E[attacker.e]}`);
            chainAcc = attacker;
          }
        }
      }
      daDongResult = {
        groupedCount: grouped.length,
        finalNode: chainAcc,
        neutralizedAll,
        steps: chainSteps
      };
    }

    // Bước 4: 5 Quan hệ Thế – Dụng & Kiểm tra Nhân Sự
    let theDungRel = 'DUNG_TRI_THE';
    if (dtSource === 'MAIN' && dtHao.hao === s) {
      theDungRel = 'DUNG_TRI_THE';
    } else if ((dtE + 1) % 5 === theHao.e) {
      theDungRel = 'DUNG_SINH_THE';
    } else if ((theHao.e + 1) % 5 === dtE) {
      theDungRel = 'THE_SINH_DUNG';
    } else if ((dtE + 2) % 5 === theHao.e) {
      theDungRel = 'DUNG_KHAC_THE';
    } else if ((theHao.e + 2) % 5 === dtE) {
      theDungRel = 'THE_KHAC_DUNG';
    } else {
      // Cùng hành nhưng không Trì Thế (ví dụ Hào 7/8 hoặc Phục hoặc Lưỡng Hiện khác hào)
      theDungRel = 'DUNG_TY_HOA_THE';
    }

    // Kiểm tra 3 ngoại lệ của Thế Khắc Dụng (Kỵ trì Thế)
    let kyTriTheException = null;
    if (theDungRel === 'THE_KHAC_DUNG') {
      // Ngoại lệ 064.md & 002.md p.8: Xin việc ngắn hạn mà Phụ Mẫu gốc bị Không/Mộ/Yếu thì Tài trì Thế hóa Phụ chỉ là thử việc, KHÔNG tính KY_HOA_DUNG
      const isTaiTriTheXinViecFail = Boolean(
        ev && ev.id === 'xin_viec' && !isLongTerm && theHao.r === 'Thê Tài' &&
        dtSource === 'MAIN' && (dtHao.isTK || dtHao.isNhapMo || dtHao.strengthRank <= 2)
      );
      if (!isTaiTriTheXinViecFail && theHao.isMv && (theHao.br === primaryDungThan || theHao.be === dtE) && !theHao.selfDestructed) {
        kyTriTheException = 'KY_HOA_DUNG';
      } else if (dtHao.strengthRank >= TIER_RANK.VUONG && (theHao.isTK || (theHao.isNhapMo && !theHao.isNP))) {
        kyTriTheException = 'THE_KHONG_MO';
      } else if (dtHao.strengthRank >= TIER_RANK.VUONG && (xung(dtHao.c, theHao.c) || hop(dtHao.c, theHao.c))) {
        kyTriTheException = 'DUNG_XUNG_HOP_THE';
      }
    }

    // Kiểm tra quẻ Lục Xung / Lục Hợp & Phản Ngâm / Phục Ngâm (chỉ xét Phản/Phục Ngâm khi có Hào Động)
    const chuXH = checkHexXungHop(up, lo);
    const bienXH = mvArr.length > 0 ? checkHexXungHop(bu, bl) : null;
    const quaiPhanNgam = mvArr.length > 0 && ln.every((x) => xung(x.c, x.bc));
    const quaiPhucNgam = mvArr.length > 0 && ln.every((x) => x.c === x.bc);

    // ================= TÍNH ĐIỂM CHUẨN HÓA lhScore ([-4.5 .. +4.5]) =================
    let lhScore = 0;
    const scoreBreakdown = [];
    const addScore = (delta, reason) => {
      lhScore += delta;
      if (reason) scoreBreakdown.push({ delta, reason });
    };

    // 1. Bản chất Dụng Thần (Nhật + Nguyệt)
    const dtTier = dtHao.strengthTier;
    const dtRank = dtHao.strengthRank;
    const isProxyQuery = Boolean(ev && (ev.id === 'suc_khoe_cha_me' || ev.id === 'con_cai'));
    const isAcuteHealthTK = Boolean(scope === 'health' && !isLongTerm && dtHao.isTK && !dtHao.tamHinhEliminated);
    const isAcuteHealthBienXung = Boolean(
      scope === 'health' && !isLongTerm && bienXH === 'Lục Xung' &&
      dtRank >= TIER_RANK.VUONG && !dtHao.hoiDauKhac && !dtHao.tamHinhEliminated
    );
    // Dụng Thần hiện ở Hào Biến trong việc dài hạn khi Phục hoặc Dụng chính yếu/bị khắc (002.md p.60)
    const dtAtBien = (isLongTerm && !isProxyQuery && (dtSource === 'PHUC_THAN' || dtRank <= 2))
      ? (minhDongList.find((x) => !x.selfDestructed && !x.isBNP && !x.hoiDauKhac && x.br === primaryDungThan) || null)
      : null;

    if (dtSource === 'HAO_7_8') {
      addScore(1.65, `Dụng Thần khuyết nhưng ${dtHao.label} trùng hành (Vượng)`);
    } else if (dtAtBien) {
      addScore(1.65, `Việc dài hạn: Dụng Thần xuất hiện tại Hào Biến (Hào ${dtAtBien.hao} ${dtAtBien.r} hóa ${dtAtBien.br} - 002.md p.60)`);
    } else if (dtSource === 'PHUC_THAN' && phucInfo) {
      if (!phucInfo.phiNullified) {
        if (phucInfo.phiPhucRel === 'PHI_SINH_PHUC') {
          addScore(dtRank >= 2 ? 0.9 : -0.6, 'Phi Thần sinh Phục Thần');
        } else if (phucInfo.phiPhucRel === 'PHI_KHAC_PHUC_SUY' || phucInfo.phiPhucRel === 'PHI_TIET_PHUC_SUY') {
          addScore(-2.4, 'Phi Thần đè khắc/tiết Phục Thần Hưu Suy');
        } else if (phucInfo.phiPhucRel === 'PHI_KHAC_PHUC_VUONG') {
          addScore(-0.5, 'Phục Thần Vượng nhưng tạm bị Phi Thần ức chế');
        } else {
          addScore(dtRank >= 3 ? 0.35 : -1.2, 'Phục Thần ẩn dưới Phi Thần');
        }
      } else {
        addScore(dtRank >= 3 ? 1.2 : dtRank === 2 ? (isLongTerm ? 0.2 : -1.0) : -1.9, 'Phi Thần vô hiệu, Phục Thần xuất hiện');
      }
    } else {
      if (dtTier === 'VUONG') {
        addScore(dtHao.baseStrength && dtHao.baseStrength.isConflicted ? 1.25 : 1.8, 'Dụng Thần Vượng');
      } else if (dtTier === 'QUA_VUONG') {
        if (dtHao.isNhapMo) {
          addScore(1.3, 'Dụng Quá Vượng gặp Mộ ổn định');
        } else if (isLongTerm) {
          addScore(0.75, 'Dụng Quá Vượng (việc dài hạn, chờ Nhập Mộ thành)');
        } else {
          addScore(-0.85, 'Dụng Quá Vượng không Mộ (việc gần quá tải, dễ hỏng)');
        }
      } else if (dtTier === 'HUU') {
        if (scope === 'human' || (!isLongTerm && !(ev && ev.id === 'chung_thanh_cong' && scope === 'event'))) {
          addScore(-1.15, 'Dụng Hưu Tù (việc gần/nhân sự = bất thành)');
        } else if (!isLongTerm) {
          addScore(-0.35, 'Dụng Hưu Tù (tạm bình hòa, cần nỗ lực và chờ đúng thời điểm)');
        } else {
          addScore(0.45, 'Dụng Hưu Tù (việc dài hạn có khả năng thành về sau)');
        }
      } else if (dtTier === 'SUY') {
        addScore(-1.45, 'Dụng Thần Suy');
      } else {
        addScore(-2.7, 'Dụng Thần Vô Căn / Nhật Phá / Nguyệt Phá');
      }
    }

    // 2. Ngoại lệ Hào Động/Biến trực tiếp trên Dụng Thần
    if (dtHao.isMv) {
      if (dtHao.hoiDauKhac && !isAcuteHealthTK) {
        addScore(-2.2, 'Dụng Thần động hóa Kỵ/Hồi Đầu Khắc');
      } else if (dtHao.hoiDauSinh && !dtHao.isBTK && !dtHao.isBNP) {
        addScore(1.15, 'Dụng Thần động hóa Hồi Đầu Sinh');
      }
      if (dtHao.hoaTien && !dtHao.hoiDauKhac) {
        addScore(0.55, 'Dụng Thần hóa Tiến Thần');
        if (dtRank === 1 && isLongTerm && !dtHao.hoaTuyet && !dtHao.hoaMo && !dtHao.isNP) {
          addScore(1.2, 'Dụng Thần Suy nhưng Hóa Tiến (việc dài hạn tiến tới thành - 037.md)');
        }
      }
      if (dtHao.hoaThoai) addScore(polarity === 'bad' && (ev && ev.id === 'suc_khoe') ? 0.2 : -0.85, 'Dụng Thần hóa Thoái Thần');
      if (dtHao.hoaTuyet && !dtHao.hoiDauSinh && !isAcuteHealthTK) addScore(dtRank >= 3 ? -0.35 : -1.2, 'Dụng Thần hóa Tuyệt');
      if (dtHao.bienHopBound && !isLongTerm && polarity !== 'bad') {
        addScore(-2.4, 'Dụng Thần động bị Hào Biến Nhị Hợp trói (việc ngắn hạn bế tắc trước điểm Xung Hợp - 025.md)');
      } else if (dtHao.boundByHop) {
        addScore(-0.55, 'Dụng Thần động bị Hợp trói (chờ Xung Hợp)');
      }
      if (dtHao.tamHinhEliminated) addScore(-2.3, 'Dụng Thần biến mất do hội đủ Tam Hình');
    } else if (dtHao.isAmDong) {
      addScore(0.55, 'Dụng Thần Ám Động phát lực');
    }

    // 3. Quan hệ 5 Thế – Dụng & Bản chất Hào Thế (bỏ qua nếu là câu hỏi hỏi hộ sức khỏe cha mẹ / con cái)
    if (!isProxyQuery) {
      const taiQuaVuongLongTerm = Boolean(
        scope === 'event' && primaryDungThan === 'Thê Tài' &&
        dtTier === 'QUA_VUONG' && dtHao.hoiDauSinh && isLongTerm
      );
      if (theHao.strengthRank <= 1 && dtHao.hao !== s && !taiQuaVuongLongTerm) {
        addScore(-0.55, 'Hào Thế Suy/Vô Căn');
      }
      if (theDungRel === 'DUNG_TRI_THE') {
        addScore(0.75, 'Dụng Trì Thế (chủ việc hợp nhất)');
      } else if (theDungRel === 'DUNG_SINH_THE') {
        addScore(0.65, 'Dụng Sinh Thế (việc tìm đến mình)');
      } else if (theDungRel === 'THE_SINH_DUNG') {
        if (primaryDungThan === 'Phụ Mẫu') {
          if (theHao.strengthRank >= TIER_RANK.VUONG && dtRank >= TIER_RANK.VUONG) {
            addScore(0.35, 'Thế sinh Dụng Phụ Mẫu: cả Thế và Dụng đồng Vượng');
          } else {
            addScore(-1.35, 'Thế sinh Dụng Phụ Mẫu nhưng Thế hoặc Dụng không Vượng');
          }
        } else {
          addScore(theHao.strengthRank >= 3 ? 0.25 : -0.4, 'Thế sinh Dụng (chủ động chạy theo việc)');
        }
      } else if (theDungRel === 'DUNG_KHAC_THE') {
        if (taiQuaVuongLongTerm && theHao.strengthRank < TIER_RANK.VUONG) {
          addScore(-0.35, 'Tài Quá Vượng Hồi Đầu Sinh khắc Thế Suy (dài hạn vẫn thu được tiền, bản thân vất vả - 003.md p.52)');
        } else {
          addScore(theHao.strengthRank >= TIER_RANK.VUONG ? 0.05 : -1.25, theHao.strengthRank >= 3 ? 'Dụng Khắc Thế (thành nhưng áp lực)' : 'Dụng Khắc Thế suy nhược');
        }
      } else if (theDungRel === 'THE_KHAC_DUNG') {
        if (kyTriTheException === 'KY_HOA_DUNG') {
          addScore(1.5, 'Kỵ trì Thế động hóa Dụng Thần (chuyển bại thành thắng)');
        } else if (kyTriTheException === 'THE_KHONG_MO' || kyTriTheException === 'DUNG_XUNG_HOP_THE') {
          addScore(0.25, 'Thế khắc Dụng có ngoại lệ hóa giải');
        } else if (!dtAtBien) {
          addScore(-1.6, 'Thế Khắc Dụng (Kỵ trì Thế — đi sai hướng)');
        }
      }

      // Quy tắc phụ cho việc Phụ Mẫu (thi cử, giấy tờ, nhà đất, xin việc) bắt buộc Thế cũng phải đủ lực
      if (primaryDungThan === 'Phụ Mẫu' && theDungRel !== 'THE_SINH_DUNG' && dtHao.hao !== s && !dtAtBien) {
        if (theHao.strengthRank < TIER_RANK.VUONG) {
          addScore(isLongTerm && theHao.strengthRank === 2 ? -0.3 : -0.9, 'Việc Phụ Mẫu nhưng Hào Thế chưa Vượng');
        }
      }

      // Kiểm tra Thế tự Hồi Đầu Khắc / Tam Hình biến mất
      // Ngoại lệ 003.md p.48-49: Trong cầu tài dài hạn, Kỵ trì Thế động tự hủy để Phục Tài vượng xuất hiện thì không trừ điểm Thế
      const kyTuHuyGiupPhucTai = Boolean(
        scope !== 'health' && scope !== 'human' && primaryDungThan === 'Thê Tài' &&
        dtSource === 'PHUC_THAN' && phucInfo && phucInfo.phiNullified &&
        dtRank >= TIER_RANK.VUONG && theDungRel === 'THE_KHAC_DUNG'
      );
      if (theHao.isMv && theHao.hoiDauKhac && kyTriTheException !== 'KY_HOA_DUNG' && !kyTuHuyGiupPhucTai) {
        addScore(-1.5, 'Hào Thế động hóa Hồi Đầu Khắc');
      }
      if (theHao.tamHinhEliminated) {
        addScore(-1.8, 'Hào Thế biến mất do hội đủ Tam Hình Dần–Tỵ–Thân');
      }
    }

    // 4. Quy tắc Nhân Sự (`human`: tình duyên, hôn nhân, hàn gắn, hợp tác, gia đạo)
    let humanTietDong = false;
    let humanDungMo = false;
    let humanTuanKhongFail = false;
    if (scope === 'human') {
      if (theHao.strengthRank < TIER_RANK.VUONG) {
        addScore(-1.45, 'Nhân sự: Hào Thế chưa đạt Vượng (bản thân thiếu lực/lệch nhịp)');
      }
      if (dtRank < TIER_RANK.VUONG && dtHao.hao !== s) {
        addScore(-1.2, 'Nhân sự: Đối phương/Dụng Thần chưa đạt Vượng');
      }
      if (theHao.isTK || dtHao.isTK) {
        humanTuanKhongFail = true;
        addScore(-1.8, 'Nhân sự: Thế hoặc Dụng lâm Tuần Không (không thật -> bất thành kể cả Vượng)');
      }
      if (dtHao.isNhapMo) {
        humanDungMo = true;
        addScore(-1.4, 'Nhân sự: Dụng Thần Nhập Mộ (duyên hiện tại đóng lại)');
      }
      if ((theHao.isMv && theHao.hoaThoai) || (dtHao.isMv && dtHao.hoaThoai)) {
        addScore(-1.1, 'Nhân sự: Hóa Thoái Thần (nản chí rút lui)');
      }
      // Tiết Thần động (hào do Thế hoặc Dụng sinh ra đang động hữu hiệu)
      const tietTheE = (theHao.e + 1) % 5;
      const tietDungE = (dtE + 1) % 5;
      humanTietDong = activeAll.some((m) =>
        m.hao !== s && m.hao !== dtHao.hao && (m.e === tietTheE || m.e === tietDungE)
      );
      if (humanTietDong) {
        addScore(-1.6, 'Nhân sự: Tiết Thần phát động (dấu hiệu đổi lòng / người thứ 3)');
      }
    }

    // 5. Không / Phá / Mộ (ngoài Nhân Sự)
    if (scope !== 'human') {
      if (isAcuteHealthTK) {
        addScore(1.65, 'Bệnh mới phát gặp Dụng Thần Tuần Không (thoát bệnh - 029.md)');
      } else {
        if (dtHao.isChanKhong) addScore(-1.55, 'Dụng Thần lâm Chân Không');
        else if (dtHao.isTK && dtHao.isGiaKhong) addScore(-0.2, 'Dụng Thần Giả Không (chờ Xuất/Xung Không)');
        if (!isProxyQuery && theHao.isChanKhong && dtHao.hao !== s) addScore(-0.7, 'Hào Thế lâm Chân Không');

        if (dtHao.isNhapMo && !dtAtBien) {
          if (dtTier === 'QUA_VUONG') addScore(0.45, 'Quá Vượng gặp Nhập Mộ ổn định');
          else if (dtRank >= TIER_RANK.VUONG) addScore(-0.35, 'Dụng Thần Vượng Nhập Mộ (tạm khóa trước Xung Mộ)');
          else addScore(-1.15, 'Dụng Thần Hưu/Suy Nhập Mộ');
        }
      }
    }

    // 6. Nguyên Thần, Kỵ Thần, Cừu Thần, Tiết Thần (từ các hào động / Ám Động khác)
    const activeOthers = activeAll.filter((m) => m.hao !== dtHao.hao && !tamHopUsedHaos.has(m.hao));
    const nguyenMovers = activeOthers.filter((m) => m.e === nguyenE);
    const kyMovers = activeOthers.filter((m) => m.e === kyE);
    const cuuMovers = activeOthers.filter((m) => m.e === cuuE);
    const tietMovers = activeOthers.filter((m) => m.e === tietE);

    // Kiểm tra Nguyên Thần động tự hủy (hóa Hồi Đầu Khắc / Tuyệt / Mộ / Phá / Vô Căn - 003.md p.43, 040.md)
    const allNonHopNguyenMovers = ln.filter((m) => m.isMv && m.hao !== dtHao.hao && !tamHopUsedHaos.has(m.hao) && m.e === nguyenE);
    const nguyenSelfDestructed = nguyenMovers.length === 0 && allNonHopNguyenMovers.some(
      (nm) => nm.hoiDauKhac || (nm.strengthRank <= 2 && (nm.hoaTuyet || nm.hoaMo || nm.isBNP)) || nm.strengthRank === 0
    );
    const nguyenBoundOnly = !nguyenSelfDestructed && nguyenMovers.length === 0 && allNonHopNguyenMovers.some((nm) => nm.boundByHop);

    const maxNguyenRank = nguyenMovers.length ? Math.max(...nguyenMovers.map((n) => n.strengthRank)) : 0;
    const cuuBlocked = nguyenMovers.length > 0 && cuuMovers.some((cM) => cM.strengthRank >= TIER_RANK.VUONG || cM.strengthRank >= maxNguyenRank);
    const vuongCuuMover = cuuMovers.some((cM) => cM.strengthRank >= TIER_RANK.VUONG && !cM.boundByHop && !cM.selfDestructed);
    const hasVuongNguyen = nguyenMovers.some((nM) => nM.strengthRank >= TIER_RANK.VUONG);

    // Thông quan: Kỵ trì Thế (Thế khắc Dụng) gặp Nguyên Thần động hữu hiệu -> Thế sinh Nguyên sinh Dụng (003.md p.48-49)
    if (!isProxyQuery && theDungRel === 'THE_KHAC_DUNG' && !kyTriTheException && nguyenMovers.length > 0 && !cuuBlocked) {
      kyTriTheException = 'NGUYEN_THONG_QUAN';
      addScore(1.9, 'Nguyên Thần phát động thông quan cho Kỵ trì Thế (Thế sinh Nguyên sinh Dụng)');
    }

    if (nguyenSelfDestructed && !isAcuteHealthTK && !isAcuteHealthBienXung) {
      addScore(-1.65, 'Nguyên Thần động tự hủy (Hồi Đầu Khắc / Tuyệt / Phá — đứt nguồn sinh)');
    } else if (nguyenBoundOnly) {
      addScore(-0.55, 'Nguyên Thần động bị Hợp trói (tạm không sinh Dụng)');
    } else if (nguyenMovers.length > 0) {
      if (cuuBlocked) {
        addScore(scope === 'health' && vuongCuuMover ? -1.95 : -0.65, 'Cừu Thần Vượng/ngang sức phát động khắc Nguyên Thần (đứt nguồn sinh)');
      } else {
        addScore(kyMovers.length > 0 ? 0.55 : 0.9, 'Nguyên Thần động hữu hiệu sinh trợ Dụng Thần');
      }
    } else if (cuuMovers.length > 0) {
      if (scope === 'health' && vuongCuuMover && !hasVuongNguyen) {
        addScore(-1.95, 'Sức khỏe: Cừu Thần Vượng phát động cắt đứt nguồn sinh Nguyên Thần (002.md p.26)');
      } else {
        addScore(-0.5, 'Cừu Thần phát động gây bất lợi gián tiếp');
      }
    }

    const kyDefeatedInDaDong = Boolean(daDongResult && (daDongResult.neutralizedAll || (daDongResult.finalNode && daDongResult.finalNode.e !== kyE)));
    const kyCanAttack = !kyDefeatedInDaDong && kyMovers.some((kMover) => kMover.strengthRank >= 2);
    if (kyCanAttack) {
      const kyBlockedByTuan = kyMovers.every((km) => ln.some((z) => ((z.isMv && !z.selfDestructed && !z.boundByHop) || (z.isAmDong && !z.selfDestructed && !z.tamHinhEliminated)) && (z.e + 2) % 5 === km.e && z.strengthRank >= 3));
      if (kyBlockedByTuan) {
        addScore(0.2, 'Kỵ Thần động nhưng bị hào Vượng khác chế ngự');
      } else {
        addScore(-1.35, 'Kỵ Thần phát động khắc Dụng Thần');
      }
    }

    if (scope !== 'human' && tietMovers.length > 0 && primaryDungThan === 'Thê Tài') {
      addScore(-0.4, 'Tiết Thần động làm hao tán tài chính');
    }

    // Tác động của Tam Hợp Cục
    tamHopResults.forEach((th) => {
      const weight = th.type === 'FULL' ? 1.15 : 0.65;
      addScore(th.relToDung * weight, `${th.type === 'FULL' ? 'Tam Hợp' : 'Bán Hợp'} ${th.cuc.label}`);
    });

    // Tác động của Đa Động (nếu kết quả chuỗi cuối cùng khắc/sinh Dụng hoặc Thế)
    if (daDongResult && daDongResult.finalNode) {
      const fn = daDongResult.finalNode;
      if ((fn.e + 1) % 5 === dtE) addScore(0.45, `Chuỗi Đa Động quy tụ ${E[fn.e]} sinh Dụng`);
      else if ((fn.e + 2) % 5 === dtE) addScore(-0.55, `Chuỗi Đa Động quy tụ ${E[fn.e]} khắc Dụng`);
    }

    // 7. Hào Ứng (CHỈ tính điểm khi useUng === true)
    let theUngTxt = 'Không bắt buộc xét Hào Ứng (việc nội bộ cá nhân, trọng tâm Thế – Dụng).';
    if (useUng) {
      if ((ungHao.e + 1) % 5 === theHao.e) {
        if (primaryDungThan !== 'Ứng') addScore(0.5, 'Ứng sinh Thế (đối phương hỗ trợ)');
        theUngTxt = 'Ứng sinh Thế: Đối phương / hoàn cảnh mang lại lợi ích và hỗ trợ bản thân.';
      } else if ((theHao.e + 1) % 5 === ungHao.e) {
        if (primaryDungThan !== 'Ứng') addScore(-0.2, 'Thế sinh Ứng (tốn tâm sức vì đối phương)');
        theUngTxt = 'Thế sinh Ứng: Bản thân phải chủ động bỏ công sức vì đối phương/nơi đến.';
      } else if ((ungHao.e + 2) % 5 === theHao.e) {
        if (primaryDungThan !== 'Ứng') addScore(-0.6, 'Ứng khắc Thế (đối phương gây áp lực)');
        theUngTxt = 'Ứng khắc Thế: Đối phương hoặc ngoại cảnh gây áp lực, cản trở bản thân.';
      } else if ((theHao.e + 2) % 5 === ungHao.e) {
        if (primaryDungThan !== 'Ứng') addScore(0.3, 'Thế khắc Ứng (chủ động kiểm soát)');
        theUngTxt = 'Thế khắc Ứng: Bản thân ở thế chủ động kiểm soát tình hình.';
      } else {
        if (primaryDungThan !== 'Ứng') addScore(0.25, 'Thế Ứng tỷ hòa');
        theUngTxt = 'Thế Ứng tỷ hòa: Đôi bên ngang sức, dễ thấu hiểu tương đồng.';
      }
      if (hop(theHao.c, ungHao.c)) addScore(0.35, 'Thế – Ứng Nhị Hợp');
      else if (xung(theHao.c, ungHao.c)) addScore(-0.4, 'Thế – Ứng Tương Xung');
      if (scope === 'external' && ungHao.strengthRank === 0 && primaryDungThan !== 'Ứng') {
        addScore(-1.15, 'Ngoại cảnh/Kinh doanh: Hào Ứng (khách hàng/đối tác) Vô Căn (032.md)');
      }
    }

    // 8. Tam Hình trên Dụng Thần & Hào Thế (xét đúng hào bị Hình)
    const dtHit = Boolean(dtHao.tamHinhBy && dtHao.tamHinhBy.length);
    const theHit = Boolean(!isProxyQuery && theHao.tamHinhBy && theHao.tamHinhBy.length && dtHao.hao !== s);
    if (dtHao.tamHinhSevere || (!isProxyQuery && theHao.tamHinhSevere)) {
      addScore(-1.6, 'Hội đủ Tam Hình Dần–Tỵ–Thân trên Dụng/Thế (vướng quy định/pháp luật lớn)');
    } else if (dtHit || theHit) {
      const onlyBienHinhOnHoaTien = Boolean(
        dtHit && !theHit && dtHao.hoaTien && isLongTerm &&
        dtHao.tamHinhBy.every((h) => h.type === 'bien')
      );
      if (onlyBienHinhOnHoaTien) {
        addScore(-0.25, 'Dụng Hóa Tiến chạm Hình Biến (chỉ vướng thủ tục nhẹ, không cản Hóa Tiến dài hạn - 037.md)');
      } else {
        const hitRanks = [];
        if (dtHit) hitRanks.push(dtRank);
        if (theHit) hitRanks.push(theHao.strengthRank);
        const targetRank = Math.min.apply(null, hitRanks);
        if (targetRank >= TIER_RANK.VUONG) {
          addScore(-0.35, 'Dụng/Thế Vượng bị Hình (thành nhưng trục trặc quy định/giấy tờ)');
        } else {
          addScore(-1.1, 'Dụng/Thế Hưu-Suy bị Hình (hỏng & dây dưa pháp lý/kỷ luật)');
        }
      }
    }

    // 9. Quẻ Lục Xung (10 quẻ) & Lục Hợp (8 quẻ) + Quẻ Biến Xung/Hợp/Thuần + Phản Ngâm / Phục Ngâm
    if (chuXH === 'Lục Xung') {
      if (scope === 'human') addScore(-0.7, 'Quẻ Lục Xung (nhân sự dễ chia tách)');
      else if (scope === 'health') addScore(isLongTerm ? -1.4 : 0.55, isLongTerm ? 'Quẻ Lục Xung bệnh lâu ngày (nguy hiểm)' : 'Quẻ Lục Xung bệnh mới phát (mau hết)');
      else if (ev && ev.id === 'kien_tung') addScore(0.45, 'Quẻ Lục Xung (dễ tách dứt tranh chấp)');
      else if (scope === 'event' && !isLongTerm && dtRank >= 2) addScore(0, 'Quẻ Lục Xung (việc ngắn hạn hành động nhanh, không bất lợi - 002.md p.5)');
      else addScore(-0.35, 'Quẻ Lục Xung (sóng gió, khó bền lâu)');
    } else if (chuXH === 'Lục Hợp') {
      if (scope === 'human') addScore(0.45, 'Quẻ Lục Hợp (gắn kết hòa hợp)');
      else if (ev && ev.id === 'kien_tung') addScore(-0.45, 'Quẻ Lục Hợp (kiện tụng dây dưa kéo dài)');
      else if (scope === 'health') addScore(-0.35, 'Quẻ Lục Hợp (bệnh dễ kéo dài)');
      else addScore(0.3, 'Quẻ Lục Hợp (thuận lợi kết nối)');
    }

    if (isAcuteHealthBienXung) {
      addScore(3.6, 'Bệnh mới phát gặp quẻ Biến Lục Xung (xung tán bệnh mau khỏi - 002.md p.39)');
    }
    if (chuXH === 'Lục Xung' && bienXH === 'Lục Hợp') {
      if (isLongTerm && !dtHao.hoiDauKhac && !dtHao.tamHinhEliminated && !(scope === 'human' && humanTuanKhongFail)) {
        addScore(2.85, 'Quẻ Lục Xung hóa Lục Hợp dài hạn (trước khó sau thành - 034.md)');
        if (dtRank === 0) addScore(1.5, 'Vô Căn gặp Lục Xung hóa Lục Hợp dài hạn (đợi vượng thành - 034.md)');
      } else {
        addScore(1.35, 'Quẻ Lục Xung hóa Lục Hợp (trước khó sau thành - 034.md)');
      }
    } else if (chuXH === 'Lục Hợp' && bienXH === 'Lục Xung') {
      if (scope === 'external' || scope === 'human' || isLongTerm || dtHao.isNhapMo || dtHao.isTK) {
        addScore(-3.2, 'Quẻ Lục Hợp hóa Lục Xung (hiện tại thuận, về sau tan vỡ - 021.md/034.md)');
      } else {
        addScore(-1.85, 'Quẻ Lục Hợp hóa Lục Xung (trước hợp sau tan - 034.md)');
      }
    }
    if (ord === 0 && mvArr.length > 0 && bPal && bPal.ord === 0) {
      if ((tE[bPal.p] + 1) % 5 === tE[p]) {
        addScore(1.5, 'Thuần hóa Thuần: Biến cung sinh Chủ cung (đại cát - 034.md)');
      } else if ((tE[bPal.p] + 2) % 5 === tE[p]) {
        addScore(-1.6, 'Thuần hóa Thuần: Biến cung khắc Chủ cung (bất lợi lớn - 034.md)');
      }
    }

    const hasPhanNgam = quaiPhanNgam || minhDongList.some((x) => x.hoaPhanNgam);
    const hasPhucNgam = quaiPhucNgam || minhDongList.some((x) => x.hoaPhucNgam);
    if (hasPhanNgam) {
      if (ev && (ev.id === 'mat_do' || ev.id === 'han_gan')) {
        addScore(0.4, 'Phản Ngâm quay đầu (thuận cho tìm đồ/quay lại)');
      } else {
        addScore(-0.45, 'Phản Ngâm (hay thay đổi, lặp đi lặp lại)');
      }
    }
    if (hasPhucNgam) {
      addScore(-0.35, 'Phục Ngâm (trì trệ, rên rỉ chậm tiến)');
    }

    // 10. Điều chỉnh chuyên biệt theo sự việc `bad` (Sức khỏe, Mất đồ, Kiện tụng)
    const extraNotes = [];
    if (ev && ev.id === 'mat_do') {
      // Tìm đồ: Dụng tĩnh Vượng ở Nội quái dễ tìm
      if (!dtHao.isMv && dtHao.hao <= 3 && dtRank >= 3) {
        addScore(0.95, 'Tìm đồ: Dụng Thần tĩnh Vượng ở Nội quái (đồ ở gần, dễ tìm)');
        extraNotes.push('Dụng Thần tĩnh Vượng ở Nội quái → đồ vẫn quanh quẩn trong nhà/phạm vi gần.');
      } else if (dtHao.isMv && dtHao.hao >= 4 && !hasPhanNgam) {
        addScore(-0.6, 'Tìm đồ: Dụng Thần động ở Ngoại quái (đã đi xa)');
      }
    }
    if (scope === 'health') {
      const tuTon = ln.filter((x) => x.r === 'Tử Tôn');
      const quanQuy = ln.filter((x) => x.r === 'Quan Quỷ');
      // Dược Thần Tử Tôn chỉ phát huy khi Động/Ám Động và không hỏi Phụ Mẫu (vì Tử Tôn là Cừu Thần của Phụ Mẫu)
      const ttActive = primaryDungThan !== 'Phụ Mẫu' && tuTon.some((x) => (x.isMv && !x.selfDestructed && !x.boundByHop) || (x.isAmDong && !x.selfDestructed && !x.tamHinhEliminated));
      const qqAttackThe = quanQuy.some((x) => ((x.isMv && !x.selfDestructed && !x.boundByHop) || (x.isAmDong && !x.selfDestructed && !x.tamHinhEliminated)) && (x.e + 2) % 5 === dtE);
      if (ttActive) {
        addScore(0.65, 'Dược Thần Tử Tôn phát động/Ám Động chế ngự mầm bệnh');
        extraNotes.push('Phúc thần <b>Tử Tôn</b> phát động chế Quỷ → gặp đúng thầy thuốc, mau bình phục.');
      }
      if (qqAttackThe) {
        addScore(-0.75, 'Quan Quỷ phát động khắc Dụng/Thế');
        extraNotes.push('<b>Quan Quỷ</b> phát động trực tiếp xâm hại → cần thăm khám sớm và giữ sức.');
      }
    }

    // Hiệu chuẩn cuối lhScore [-4.5 .. +4.5] -> pctSuccess [5 .. 95]
    const clampedLh = clamp(lhScore, -4.5, 4.5);
    let pctSuccess = clamp(Math.round(5 + 90 / (1 + Math.exp(-clampedLh * 0.95))), 5, 95);
    // Các ngưỡng bất thành tuyệt đối theo Lục Hào Thầy Sơn
    if (scope === 'human' && humanTuanKhongFail) pctSuccess = Math.min(pctSuccess, 35);
    if (dtHao.isMv && dtHao.hoiDauKhac && !isAcuteHealthTK) pctSuccess = Math.min(pctSuccess, 38);
    if (dtHao.tamHinhEliminated || (!isProxyQuery && theHao.tamHinhEliminated)) pctSuccess = Math.min(pctSuccess, 38);
    if (nguyenSelfDestructed && !isAcuteHealthTK && !isAcuteHealthBienXung) pctSuccess = Math.min(pctSuccess, 40);

    const pctFail = 100 - pctSuccess;
    const score = clamp(Math.round((pctSuccess / 10) * 10) / 10, 0.5, 9.5);
    const verdict = pctSuccess >= 55 ? 'CAT' : pctSuccess <= 45 ? 'HUNG' : 'BINH';

    // Bước 6b: Ước Lượng Ứng Kỳ (Timing Estimation)
    const ungKyReasons = [];
    if (dtAtBien) {
      ungKyReasons.push(`Dụng Thần xuất hiện ở Hào Biến → ứng vào ngày/tháng <b>${CH[dtAtBien.bc]}</b> hoặc Hợp <b>${CH[hopPartner(dtAtBien.bc)]}</b>`);
    }
    if (dtHao.isTK) {
      ungKyReasons.push(`Dụng lâm Tuần Không → ứng vào ngày/tháng <b>Xuất Không</b> hoặc <b>Xung Không (${CH[xungChi(dtHao.c)]})</b>`);
    }
    if (dtHao.isNhapMo && dtHao.moChi !== null) {
      ungKyReasons.push(`Dụng Nhập Mộ tại ${CH[dtHao.moChi]} → mở ra vào ngày/tháng <b>Xung Mộ (${CH[xungChi(dtHao.moChi)]})</b>`);
    }
    if (dtTier === 'QUA_VUONG' && dtHao.moChi !== null) {
      ungKyReasons.push(`Dụng Quá Vượng → ổn định và thành tại chi <b>Nhập Mộ (${CH[dtHao.moChi]})</b>`);
    }
    if (dtHao.isNP || dtHao.isNhatPha) {
      ungKyReasons.push(`Dụng lâm Phá → ứng vào ngày/tháng <b>Trực (${CH[dtHao.c]})</b> hoặc <b>Hợp (${CH[hopPartner(dtHao.c)]})</b>`);
    }
    if (dtHao.boundByHop || chuXH === 'Lục Hợp') {
      ungKyReasons.push(`Gặp Hợp trói/Lục Hợp → ứng vào ngày/tháng <b>Xung Hợp (${CH[xungChi(dtHao.c)]})</b>`);
    }
    if (dtTier === 'HUU' && isLongTerm && scope !== 'human') {
      ungKyReasons.push(`Dụng Hưu Tù (việc dài hạn) → khởi ở <b>Trường Sinh (${CH[TRUONG_SINH_BY_E[dtE]]})</b>, thành ở <b>Đế Vượng (${CH[DE_VUONG_BY_E[dtE]]})</b> hoặc Trị Nhật/Nguyệt <b>${CH[dtHao.c]}</b>`);
    }
    if (dtHao.isMv && (dtHao.hoaTien || dtHao.hoaThoai)) {
      ungKyReasons.push(`Dụng hóa Tiến/Thoái → ứng vào chi Biến <b>${CH[dtHao.bc]}</b> hoặc Hợp Biến <b>${CH[hopPartner(dtHao.bc)]}</b>`);
    }
    if (dtSource === 'PHUC_THAN' && phucInfo && !phucInfo.phiNullified) {
      ungKyReasons.push(`Phục Thần ẩn dưới Phi → xuất lộ vào ngày/tháng <b>${CH[dtHao.c]}</b> hoặc <b>Xung Phi (${CH[xungChi(phucInfo.phiHost.c)]})</b>`);
    }
    if (!ungKyReasons.length) {
      ungKyReasons.push(`Ứng vào ngày/tháng <b>${CH[dtHao.c]}</b> (Trị Dụng) hoặc <b>${CH[hopPartner(dtHao.c)]} / ${CH[xungChi(dtHao.c)]}</b>`);
    }

    return {
      up, lo, bu, bl, L, C,
      p, pe, s, ying, ord, ln, mvArr, bPal, tk, nguyetPha,
      primaryDungThan, scope, polarity, isLongTerm, useUng,
      dtSource, dtHao, dtE, hao78List, phucInfo, secondaryDungList,
      nguyenE, kyE, cuuE, tietE,
      theHao, ungHao, theDungRel, kyTriTheException, theUngTxt,
      humanTietDong, humanDungMo, humanTuanKhongFail,
      tamHopResults, tamHinhTriadEliminated, daDongResult,
      chuXH, bienXH, hasPhanNgam, hasPhucNgam,
      extraNotes, ungKyReasons, scoreBreakdown,
      lhScore: Math.round(clampedLh * 100) / 100,
      score,
      pctSuccess,
      pctFail,
      isSuccess: pctSuccess >= 50,
      verdict
    };
  }

  // Hàm kiểm thử Node trực tiếp không cần DOM
  function _evaluateLucHao(input) {
    const opts = input || {};
    let L;
    let up = opts.up;
    let lo = opts.lo;
    if (Array.isArray(opts.L) && opts.L.length === 6) {
      L = opts.L.slice();
      up = ti(L.slice(3));
      lo = ti(L.slice(0, 3));
    } else {
      up = Number(up) || 0;
      lo = Number(lo) || 0;
      L = hx(up, lo);
    }

    const mvInput = opts.mvLines != null ? opts.mvLines : (opts.mv != null ? opts.mv : []);
    const mvArr = Array.isArray(mvInput)
      ? Array.from(new Set(mvInput.map(Number).filter((n) => n >= 1 && n <= 6))).sort((a, b) => a - b)
      : (typeof mvInput === 'number' && mvInput >= 1 && mvInput <= 6 ? [mvInput] : []);
    const C = L.slice();
    mvArr.forEach((m) => { C[m - 1] ^= 1; });
    const bu = ti(C.slice(3));
    const bl = ti(C.slice(0, 3));

    const dc = Number(opts.dc != null ? opts.dc : 0);
    const dcan = Number(opts.dcan != null ? opts.dcan : 0);
    const mc = Number(opts.mc != null ? opts.mc : 2);
    const tc = { dc, dcan, mc, hc: 0, hcan: 0, yc: 0, ycan: 0, mcan: 0 };

    const ev = opts.eventId ? (EVENTS_BY_ID[opts.eventId] || null) : null;
    const gender = opts.gender || 'chung';
    const hd = buildHexData(L, C, up, lo, mvArr, bu, bl, tc, ev, gender);

    return analyzeLucHao({
      up, lo, L, C, bu, bl, hd, tc, ev,
      gender,
      q: opts.question || '',
      primaryDungThanOverride: opts.primaryDungThan || null,
      scopeOverride: opts.scope || null,
      polarityOverride: opts.polarity || null,
      isLongTermOverride: typeof opts.isLongTerm === 'boolean' ? opts.isLongTerm : null
    });
  }

  function renderLucHaoHtml(a, tc, q, ev) {
    const {
      up, lo, bu, bl, p, pe, s, ying, ord, ln, bPal,
      primaryDungThan, scope, useUng,
      dtSource, dtHao, dtE, hao78List, phucInfo, secondaryDungList,
      nguyenE, kyE, cuuE, tietE,
      theHao, ungHao, theDungRel, kyTriTheException, theUngTxt,
      humanTietDong, humanDungMo, humanTuanKhongFail,
      tamHopResults, tamHinhTriadEliminated, daDongResult,
      chuXH, bienXH, hasPhanNgam, hasPhucNgam,
      extraNotes, ungKyReasons, score, lhScore
    } = a;

    const ordName = ['Bát Thuần (Lục Xung)', 'Nhất Thế', 'Nhị Thế', 'Tam Thế', 'Tứ Thế', 'Ngũ Thế', 'Du Hồn', 'Quy Hồn'][ord];
    const bOrdName = ['Bát Thuần (Lục Xung)', 'Nhất Thế', 'Nhị Thế', 'Tam Thế', 'Tứ Thế', 'Ngũ Thế', 'Du Hồn', 'Quy Hồn'][bPal.ord];

    // Bảng Nạp Giáp 6 hào
    let rows = '';
    for (let i = 5; i >= 0; i--) {
      const x = ln[i];
      const phucTxt = x.phuc
        ? `<small class="xq-wn">[Phục: ${x.phuc.r} ${CH[x.phuc.c]} ${E[x.phuc.e]} (${TIER_LABEL[x.phuc.strengthTier]})]</small>`
        : '';
      const tierCls = x.strengthRank >= 3 ? 'xq-ok' : x.strengthRank === 2 ? 'xq-wn' : 'xq-ng';
      const statusBadges = [
        `<span class="xq-badge ${tierCls}">${TIER_LABEL[x.strengthTier]}</span>`,
        x.isTK ? `<span class="xq-badge ${x.isGiaKhong ? 'xq-wn' : 'xq-ng'}">${x.isGiaKhong ? 'Giả Không' : 'Chân Không'}</span>` : '',
        x.isNP ? '<span class="xq-badge xq-ng">Nguyệt Phá</span>' : '',
        x.isNhatPha ? '<span class="xq-badge xq-ng">Nhật Phá</span>' : '',
        x.isAmDong ? '<span class="xq-badge xq-ok">Ám Động</span>' : '',
        x.isNhapMo ? '<span class="xq-badge xq-wn">Mộ</span>' : '',
        (x.tamHinhBy && x.tamHinhBy.length) ? '<span class="xq-badge xq-ng">Hình</span>' : ''
      ].join('');
      const bTkTxt = (x.isBTK ? '<span class="xq-badge xq-ng">Không</span>' : '') +
        (x.isBNP ? '<span class="xq-badge xq-ng">Phá</span>' : '');
      const bTxt = x.isMv
        ? `<b>${x.br} ${x.bCan} ${CH[x.bc]} (${E[x.be]})</b> ${bTkTxt}`
        : `<small>${x.br} ${CH[x.bc]} (${E[x.be]})</small>`;
      const roleTag = x.isThe
        ? '<b class="xq-t">Thế</b>'
        : x.isUng
          ? '<b>Ứng</b>'
          : (x.hao > Math.min(s, ying) && x.hao < Math.max(s, ying)) ? '<small>Gián</small>' : '';

      rows += `<tr class="${x.isMv ? 'xq-row-mv' : ''}">
        <td>Hào ${x.hao}</td>
        <td>${roleTag}</td>
        <td><b>${x.r}</b>${phucTxt ? '<br>' + phucTxt : ''}</td>
        <td>${x.can} ${CH[x.c]} (${E[x.e]}) ${statusBadges}</td>
        <td>${barHtml(x.val, x.isMv)}</td>
        <td>${bTxt}</td>
        <td>${x.thu}</td>
      </tr>`;
    }

    const relLabelMap = {
      DUNG_TRI_THE: 'Dụng Trì Thế (chủ việc hợp nhất)',
      DUNG_SINH_THE: 'Dụng Sinh Thế (việc chủ động tìm đến mình)',
      THE_SINH_DUNG: 'Thế Sinh Dụng (mình chạy theo việc, tốn công sức)',
      DUNG_KHAC_THE: 'Dụng Khắc Thế (việc gây áp lực lên bản thân)',
      THE_KHAC_DUNG: 'Thế Khắc Dụng (Kỵ trì Thế — đi ngược hướng)',
      DUNG_TY_HOA_THE: 'Dụng và Thế tỷ hòa cùng hành'
    };

    const fmtHaoList = (eIdx) => {
      const arr = ln.filter((x) => x.e === eIdx);
      return arr.length
        ? arr.map((x) => `Hào ${x.hao} (${x.r} ${CH[x.c]} · ${TIER_LABEL[x.strengthTier]}${x.isMv ? ', Động' : x.isAmDong ? ', Ám Động' : ''}${x.isTK ? ', Không' : ''})`).join('; ')
        : 'Không hiện trên quẻ';
    };

    // Chi tiết Dụng Thần (Chính / Hào 7-8 / Phục Thần)
    let dungDetailHtml = '';
    if (dtSource === 'HAO_7_8') {
      dungDetailHtml = `<li><b>Dụng Thần Hào 7/8 (Quy tắc Thầy Sơn):</b> Quẻ chính khuyết <b>${primaryDungThan}</b>, nhưng ${hao78List.map((h) => `<b>${h.label} (${CH[h.c]} ${E[h.e]})</b>`).join(' &amp; ')} trùng hành → Lấy trực tiếp làm Dụng Thần (mặc định <b>Vượng</b>), <b>không</b> dùng Phục Thần dưới Phi Thần.</li>`;
    } else if (dtSource === 'PHUC_THAN' && phucInfo) {
      const { phiHost, phuc, phiNullified, phiNullReasons, phiPhucRel } = phucInfo;
      const relMap = {
        PHUC_XUAT_HIEN: `<span class="xq-ok">Phi Thần vô hiệu (${escHtml(phiNullReasons.join(', '))}) → Phục Thần xuất hiện tác dụng như hào thường.</span>`,
        PHI_SINH_PHUC: '<span class="xq-ok">Phi sinh Phục: Hào Phi nuôi dưỡng trợ giúp Phục Thần.</span>',
        PHI_KHAC_PHUC_VUONG: '<span class="xq-wn">Phi khắc Phục Vượng: Tạm bị ức chế cho đến ngày xung Phi.</span>',
        PHI_KHAC_PHUC_SUY: '<span class="xq-ng">Phi khắc Phục Hưu/Suy: Phục Thần bị đè hỏng.</span>',
        PHI_TIET_PHUC_VUONG: '<span class="xq-wn">Phi tiết khí Phục Vượng: Bị hao lực nhẹ.</span>',
        PHI_TIET_PHUC_SUY: '<span class="xq-ng">Phi tiết Phục Hưu/Suy: Bị rút kiệt lực.</span>',
        PHI_TY_HOA: 'Phi Phục tỷ hòa: Đợi ngày xung Phi hoặc trị Phục để xuất lộ.',
        PHI_CHU_TRO: 'Phi Thần đè trên: Đợi ngày xung Phi để xuất lộ.'
      };
      dungDetailHtml = `<li><b>Phi Thần – Phục Thần:</b> Khuyết <b>${primaryDungThan}</b>, tra Bát Thuần cung ${T[p]} được Phục Thần <b>${phuc.r} ${CH[phuc.c]} (${E[phuc.e]} · ${TIER_LABEL[phuc.strengthTier]})</b> ẩn dưới Hào ${phiHost.hao} <b>${phiHost.r} ${CH[phiHost.c]} (${TIER_LABEL[phiHost.strengthTier]})</b> → ${relMap[phiPhucRel] || ''}</li>`;
    } else {
      dungDetailHtml = `<li><b>Dụng Thần Chính (Hào ${dtHao.hao} – ${dtHao.r} ${CH[dtHao.c]} ${E[dtHao.e]}):</b> Bản chất Nhật/Nguyệt: <b>${TIER_LABEL[dtHao.strengthTier]}</b>${dtHao.isTK ? ` (${dtHao.isGiaKhong ? 'Giả Không' : 'Chân Không'})` : ''}${dtHao.isNP ? ' · Nguyệt Phá' : ''}${dtHao.isNhatPha ? ' · Nhật Phá' : ''}${dtHao.isNhapMo ? ' · Nhập Mộ' : ''}${secondaryDungList.length ? `<br><small>Lưỡng hiện: còn có ${secondaryDungList.map((z) => `Hào ${z.hao} (${CH[z.c]} · ${TIER_LABEL[z.strengthTier]})`).join(', ')} làm tham chiếu phụ.</small>` : ''}</li>`;
    }

    // Chi tiết Động lực Hào Động, Biến Hào, Tam Hợp, Tam Hình, Đa Động
    const dynamicBullets = [];
    ln.filter((x) => x.isMv).forEach((x) => {
      const tags = [];
      if (x.hoiDauSinh) tags.push('<span class="xq-ok">Hồi Đầu Sinh</span>');
      if (x.hoiDauKhac) tags.push('<span class="xq-ng">Hồi Đầu Khắc (tự hủy)</span>');
      if (x.hoaTien) tags.push('<span class="xq-ok">Hóa Tiến Thần</span>');
      if (x.hoaThoai) tags.push('<span class="xq-wn">Hóa Thoái Thần</span>');
      if (x.hoaMo) tags.push('<span class="xq-wn">Hóa Mộ</span>');
      if (x.hoaTuyet) tags.push('<span class="xq-wn">Hóa Tuyệt</span>');
      if (x.hoaPhanNgam) tags.push('<span class="xq-ng">Hào Phản Ngâm</span>');
      if (x.hoaPhucNgam) tags.push('<span class="xq-wn">Hào Phục Ngâm</span>');
      if (x.boundByHop) tags.push(`<span class="xq-wn">Tham hợp vong sinh/khắc (${x.boundReasons.join(', ')})</span>`);
      if (x.tamHinhEliminated) tags.push('<span class="xq-ng">Biến mất do Tam Hình Dần–Tỵ–Thân</span>');
      dynamicBullets.push(`<li><b>Hào ${x.hao} Động (${x.r} ${CH[x.c]} → ${x.br} ${CH[x.bc]}):</b> ${tags.length ? tags.join(' · ') : `Chuyển từ ${E[x.e]} sang ${E[x.be]}.`}</li>`);
    });
    ln.filter((x) => x.isAmDong || x.isNhatPha).forEach((x) => {
      dynamicBullets.push(`<li><b>Nhật Xung Hào ${x.hao} (${x.r} ${CH[x.c]}):</b> ${x.isAmDong ? '<span class="xq-ok">Ám Động (Vượng gặp Nhật Xung, lực ngang Hào Động)</span>' : '<span class="xq-ng">Nhật Phá (Hưu/Suy không cứu bị Nhật Xung → Vô Căn)</span>'}.</li>`);
    });
    tamHopResults.forEach((th) => {
      const cls = th.relToDung > 0 ? 'xq-ok' : th.relToDung < 0 ? 'xq-ng' : 'xq-wn';
      dynamicBullets.push(`<li><b>${th.type === 'FULL' ? 'Tam Hợp Cục' : 'Bán Hợp Cục'} ${th.cuc.label}:</b> (${th.chis.map((c) => CH[c]).join('–')}) → <span class="${cls}">${th.relToDung > 0 ? 'Sinh trợ Dụng Thần' : th.relToDung < 0 ? 'Khắc chế Dụng Thần' : 'Bình hòa'}</span>.</li>`);
    });
    if (daDongResult) {
      const stepsTxt = daDongResult.steps.length
        ? daDongResult.steps.join('; ')
        : 'Các hào động cùng hành hợp nhất lực';
      dynamicBullets.push(`<li><b>Quy Tắc Đa Động (Hào 6 → Hào 1):</b> ${stepsTxt}${daDongResult.finalNode ? ` → Kết quả chuỗi quy tụ hành <b>${E[daDongResult.finalNode.e]}</b>.` : ' → Các hào động triệt tiêu lẫn nhau.'}</li>`);
    }
    if (dtHao.tamHinhBy && dtHao.tamHinhBy.length) {
      dynamicBullets.push(`<li><b>Tam Hình tại Dụng Thần:</b> Bị ${dtHao.tamHinhBy.map((h) => h.src).join(', ')} hình → ${dtHao.strengthRank >= 3 && !dtHao.tamHinhSevere ? 'Thành nhưng trục trặc quy định/giấy tờ' : '<span class="xq-ng">Dây dưa quy định/pháp lý hoặc ám tật</span>'}.</li>`);
    }
    if (tamHinhTriadEliminated) {
      dynamicBullets.push('<li><b>Cảnh báo Tam Hình 3 chi Dần–Tỵ–Thân:</b> 2 hào động phối Nhật/Nguyệt đủ bộ 3 chi → cả 2 hào động đều biến mất.</li>');
    }
    if (scope === 'human' && (humanTietDong || humanDungMo || humanTuanKhongFail)) {
      const flags = [];
      if (humanTuanKhongFail) flags.push('Thế/Dụng lâm Tuần Không (không thật)');
      if (humanDungMo) flags.push('Dụng Thần Nhập Mộ (đóng lại mối hiện tại)');
      if (humanTietDong) flags.push('Tiết Thần phát động (dấu hiệu đổi lòng / người thứ 3)');
      dynamicBullets.push(`<li><b>Luận Chuyên Biệt Nhân Sự:</b> <span class="xq-ng">${flags.join(' · ')}</span>.</li>`);
    }

    // Phú Quyết Hoàng Kim Sách & Lục Thú
    const triTheMap = {
      'Phụ Mẫu': '<i>“Phụ mẫu trì Thế chủ thân lao...”</i>: Cần lo toan nhiều việc; lợi cho thi cử, văn thư, nhà đất, hợp đồng.',
      'Tử Tôn': '<i>“Tử tôn trì Thế sự vô ưu...”</i>: Phúc thần giữ mình, giải trừ lo âu tai ách, lợi cầu tài/chữa bệnh; bất lợi cầu quan chức.',
      'Quan Quỷ': '<i>“Quỷ hào trì Thế sự nan an...”</i>: Lợi cho cầu công danh chức vị; việc thường hoặc sức khỏe dễ mang áp lực lo âu.',
      'Thê Tài': '<i>“Tài hào trì Thế ích tài vinh...”</i>: Lợi cầu tài, kinh doanh, hôn nhân; kỵ gặp Huynh Đệ trùng điệp hoặc hỏi thi cử giấy tờ.',
      'Huynh Đệ': '<i>“Huynh đệ trì Thế mạc cầu tài...”</i>: Dễ hao tán tiền bạc và cạnh tranh; hợp việc kết giao bạn bè.'
    };
    const ltTheTxt = LT_CHI[theHao.thuIdx][theHao.c];
    const duocThanE = (pe + 1) % 5;

    const specBlock = ev
      ? `<div class="xq-subcard">
          <h4>🎯 Luận Chuyên Sâu Theo Sự Việc: ${ev.icon} ${escHtml(ev.name)}</h4>
          <p><b>Dụng Thần áp dụng:</b> <b>${escHtml(primaryDungThan)}</b> · <b>Phân loại:</b> ${scope === 'human' ? 'Nhân Sự (buộc Thế &amp; Dụng đồng Vượng)' : scope === 'external' ? 'Đối Phương / Ngoại Cảnh (xét thêm Hào Ứng)' : scope === 'health' ? 'Sức Khỏe / An Nguy' : 'Sự Kiện'}.</p>
          <p><b>Nguyên tắc giải đoán:</b> ${escHtml(ev.interpretHint)}</p>
          ${extraNotes.length ? `<p><b>Tín hiệu đặc thù:</b> ${extraNotes.join(' ')}</p>` : ''}
        </div>`
      : `<div class="xq-subcard">
          <h4>🧭 Chế Độ Luận Tổng Quát (Câu Hỏi Tự Nhập)</h4>
          <p>Lấy <b>Hào Thế (Hào ${s} – ${theHao.r} ${CH[theHao.c]})</b> làm chủ thể kết hợp <b>Hào Ứng</b>, <b>Hào Động</b> và <b>Nhật/Nguyệt</b> để đánh giá xu hướng Cát/Hung tổng quát.</p>
        </div>`;

    const summary = `Quẻ <b>${name(up, lo)}</b> (${chuXH ? chuXH + ' · ' : ''}${ordName}) biến <b>${name(bu, bl)}</b>${bienXH ? ' (' + bienXH + ')' : ''}. Dụng thần <b>${escHtml(primaryDungThan)}</b> (${dtSource === 'HAO_7_8' ? dtHao.label : dtSource === 'PHUC_THAN' ? 'Phục Thần ' + CH[dtHao.c] : `Hào ${dtHao.hao} ${CH[dtHao.c]}`} · <b>${TIER_LABEL[dtHao.strengthTier]}</b>); quan hệ <b>${relLabelMap[theDungRel]}</b>${kyTriTheException ? ' (có ngoại lệ hóa giải)' : ''}.`;
    const advice = score >= 7
      ? `Cục diện Lục Hào tạo thế vượng thuận (hệ số ${lhScore}), chủ động triển khai và kích hoạt hành <b>${E[nguyenE]}</b> (Nguyên Thần). Lưu ý ứng kỳ: ${ungKyReasons[0]}.`
      : score >= 5
        ? `Cục diện có điểm giằng co (hệ số ${lhScore}), nên bổ trợ hành <b>${E[nguyenE]}</b> (Nguyên Thần/Thông Quan), giữ nhịp chắc chắn và chờ ứng kỳ: ${ungKyReasons[0]}.`
        : `Dụng Thần hoặc Thế đang suy/bị khắc chế (hệ số ${lhScore}), nên phòng thủ thận trọng, dùng hành <b>${E[nguyenE]}</b> để thông quan hóa giải và theo dõi mốc: ${ungKyReasons[0]}.`;

    return `<div class="xq-card">
      <h2>2. Luận Đoán Theo Lục Hào Cao Cấp (Chuẩn Thầy Sơn &amp; Bốc Dịch Bỏ Túi)</h2>
      <p><b>Thuộc Cung:</b> <b>Cung ${T[p]} (${E[pe]})</b> – Thứ tự: <b>${ordName}</b>${chuXH ? ` (<span class="xq-badge">${chuXH}</span>)` : ''} → Quẻ Biến: <b>${bOrdName}</b>${bienXH ? ` (<span class="xq-badge">${bienXH}</span>)` : ''}${hasPhanNgam ? ' · <span class="xq-badge xq-wn">Phản Ngâm</span>' : ''}${hasPhucNgam ? ' · <span class="xq-badge xq-wn">Phục Ngâm</span>' : ''}<br>
      <b>Dụng Thần:</b> <b class="xq-t">${escHtml(primaryDungThan)}</b> · <b>Nhật:</b> ${CA[tc.dcan]} ${CH[tc.dc]} (${E[cE[tc.dc]]}) · <b>Nguyệt:</b> ${CA[tc.mcan]} ${CH[tc.mc]} (${E[cE[tc.mc]]})</p>

      ${specBlock}

      <div class="xq-tbl-wrap">
        <table class="xq-hx-table">
          <thead>
            <tr><th>Hào</th><th>Thế/Ứng</th><th>Lục Thân &amp; Phục Thần</th><th>Can Chi &amp; Bản Chất</th><th>Hào Tượng</th><th>Biến Quái</th><th>Lục Thú</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      <h3>⚖️ 1. Kết Luận Dụng Thần, Thế – Dụng &amp; Ngũ Thần</h3>
      <ul class="xq-lu">
        ${dungDetailHtml}
        <li><b>Quan Hệ Thế – Dụng:</b> Thế tại Hào ${s} (${theHao.r} ${CH[theHao.c]} · <b>${TIER_LABEL[theHao.strengthTier]}</b>) vs Dụng (${E[dtE]} · <b>${TIER_LABEL[dtHao.strengthTier]}</b>) → <b>${relLabelMap[theDungRel]}</b>${kyTriTheException ? ' <span class="xq-ok">(Ngoại lệ hóa giải có hiệu lực)</span>' : ''}.</li>
        <li><b>Hào Ứng:</b> Hào ${ying} (${ungHao.r} ${CH[ungHao.c]} · ${TIER_LABEL[ungHao.strengthTier]}) — ${theUngTxt}</li>
        <li><b>Hệ Ngũ Thần Quanh Dụng (${E[dtE]}):</b>
          <br>• <span class="xq-ok"><b>Nguyên Thần (${E[nguyenE]} – sinh Dụng):</b></span> ${fmtHaoList(nguyenE)}
          <br>• <span class="xq-ng"><b>Kỵ Thần (${E[kyE]} – khắc Dụng):</b></span> ${fmtHaoList(kyE)}
          <br>• <span class="xq-wn"><b>Cừu Thần (${E[cuuE]} – khắc Nguyên):</b></span> ${fmtHaoList(cuuE)}
          <br>• <b>Tiết Thần (${E[tietE]} – Dụng sinh ra):</b> ${fmtHaoList(tietE)}
        </li>
      </ul>

      <h3>🔄 2. Hào Động, Biến Hào, Tam Hợp, Tam Hình &amp; Cách Cục</h3>
      <ul class="xq-lu">
        ${dynamicBullets.length ? dynamicBullets.join('') : '<li>Quẻ Tĩnh (không có hào minh động hay ám động, luận trực tiếp qua bản chất Nhật/Nguyệt trên Thế và Dụng).</li>'}
      </ul>

      <h3>📜 3. Phú Quyết, Lục Thú &amp; Sức Khỏe</h3>
      <ul class="xq-lu">
        <li><b>Quyết Hào Trì Thế (${theHao.r}):</b> ${triTheMap[theHao.r]}</li>
        <li><b>Lục Thú tại Hào Thế (${theHao.thu} lâm ${CH[theHao.c]}):</b> ${ltTheTxt}</li>
        <li><b>Tượng Quái Cung (${T[p]}) &amp; Dược Thần:</b> Cơ quan liên quan: <b>${BAGUA_INFO[p].b}</b> · Dược thần Tử Tôn: <b>${E[duocThanE]}</b> · Hành Thông Quan: <b>${E[nguyenE]}</b>.</li>
      </ul>

      <h3>⏳ 4. Ứng Kỳ Dự Kiến</h3>
      <ul class="xq-lu">
        ${ungKyReasons.map((u) => `<li>${u}</li>`).join('')}
      </ul>

      ${renderMethodVerdictBox('Lục Hào Cao Cấp', score, q, ev, summary, advice)}
    </div>`;
  }

  function renderLucHao(hd, up, lo, mv, bu, bl, tc, q, ev, gender) {
    const L = hx(up, lo);
    const C = L.slice();
    (hd.mvArr || [mv]).forEach((m) => { C[m - 1] ^= 1; });
    const analysis = analyzeLucHao({ up, lo, L, C, bu, bl, hd, tc, ev, gender: gender || 'chung', q });
    const html = renderLucHaoHtml(analysis, tc, q, ev);
    return { html, score: analysis.score, analysis };
  }

  // ================= 8. PHƯƠNG PHÁP 3: CHU DỊCH NGUYÊN BẢN =================
  function mapChuDichHexScore(h) {
    const ch = String((h && h.cat_hung) || '').toLowerCase();
    const raw = Number((h && (h.hexagram_score || h.score)) || 6.0);
    if (ch.includes('đại cát') || ch.includes('thượng cát')) return clamp(7.8 + (raw - 9.0) * 1.2, 7.6, 9.2);
    if (ch.includes('cát')) return clamp(5.5 + (raw - 7.5) * 1.1, 5.4, 7.5);
    if (ch.includes('đại hung')) return 1.8;
    if (ch.includes('hung')) return clamp(2.4 + (raw - 2.8) * 0.9, 2.2, 4.2);
    return clamp(4.7 + (raw - 6.0) * 0.6, 4.6, 5.3);
  }

  function mapChuDichLineScore(catStr) {
    const s = String(catStr || '').toLowerCase();
    if (s.includes('đại cát')) return 8.8;
    if (s.includes('thượng cát')) return 8.4;
    if (s.includes('cát')) return 6.9;
    if (s.includes('đại hung')) return 1.8;
    if (s.includes('hung')) return 3.0;
    if (s.includes('lận')) return 4.0;
    if (s.includes('hối')) return 4.3;
    return 5.0;
  }

  function catHungClass(catHungStr) {
    const s = String(catHungStr || '').toLowerCase();
    if (s.includes('cát')) return 'xq-ok';
    if (s.includes('hung') || s.includes('lận') || s.includes('hối')) return 'xq-ng';
    return 'xq-wn';
  }

  function renderChuDich(L, up, lo, mv, hu, hl, bu, bl, q, ev) {
    const repo = global.IChingData || global.IChingRepository;
    if (!repo || typeof repo.findByTrigrams !== 'function') {
      return {
        score: 5.5,
        html: `<div class="xq-card"><h2>3. Luận Đoán Theo Chu Dịch Nguyên Bản (64 Quẻ × 384 Hào Từ)</h2><p class="xq-ng">Chưa nạp dữ liệu <code>window.IChingData</code> từ <code>/js/iching_data.js</code>.</p></div>`,
        hexChu: null,
        hexHo: null,
        hexBien: null,
        haoDong: null,
        pillar: ev ? ev.ichingPillar : 'tong_quat',
        adviceChuPillar: '',
        adviceBienPillar: ''
      };
    }

    const hexChu = repo.findByTrigrams(T[up], T[lo]) || repo.findByCode(L.join(''));
    const hexHo = repo.findByTrigrams(T[hu], T[hl]);
    const hexBien = repo.findByTrigrams(T[bu], T[bl]);
    const haoDong = repo.getLine(hexChu.id, mv) || (hexChu.lines && hexChu.lines[mv - 1]) || {};

    const hexChuScore = mapChuDichHexScore(hexChu);
    const hexHoScore = mapChuDichHexScore(hexHo);
    const hexBienScore = mapChuDichHexScore(hexBien);
    const lineScore = mapChuDichLineScore(haoDong.cat_hung);
    const sChu = Math.round(hexChuScore * 10) / 10;
    const sBien = Math.round(hexBienScore * 10) / 10;

    // Chuẩn Chu Hi (1 hào động lấy Hào Từ làm chủ 45% + Quẻ Chủ 25% + Quẻ Hỗ 10% + Quẻ Biến 20%)
    const rawScore = (lineScore * 0.45) + (hexChuScore * 0.25) + (hexHoScore * 0.10) + (hexBienScore * 0.20);
    const score = clamp(Math.round(rawScore * 10) / 10, 1.5, 9.5);

    const pillar = ev ? ev.ichingPillar : 'tong_quat';
    const pillarLabels = {
      su_nghiep: 'Sự Nghiệp & Công Danh',
      tai_chinh: 'Tài Chính & Giao Dịch',
      tinh_cam: 'Tình Cảm & Gia Đạo',
      thoi_van: 'Thời Vận & Sức Khỏe',
      tong_quat: 'Tổng Quát Thời Thế'
    };
    const adviceChuPillar = (hexChu.ung_dung && hexChu.ung_dung[pillar]) || repo.getAdvice(hexChu.id, pillar);
    const adviceBienPillar = (hexBien.ung_dung && hexBien.ung_dung[pillar]) || repo.getAdvice(hexBien.id, pillar);
    const adviceThoiVan = !ev && hexChu.ung_dung && hexChu.ung_dung.thoi_van ? hexChu.ung_dung.thoi_van : '';

    const specialYong = hexChu.dung_cuu
      ? { title: 'Dụng Cửu (Quẻ 1 Thuần Càn — tham khảo đặc biệt khi 6 hào đều động)', data: hexChu.dung_cuu }
      : hexChu.dung_luc
        ? { title: 'Dụng Lục (Quẻ 2 Thuần Khôn — tham khảo đặc biệt khi 6 hào đều động)', data: hexChu.dung_luc }
        : null;

    const specialHtml = specialYong
      ? `<div class="xq-poem">
          <b>✨ ${specialYong.title}:</b><br>
          <b>${escHtml(specialYong.data.han)}</b><br>
          <i>${escHtml(specialYong.data.am_han_viet)}</i><br>
          <span>${escHtml(specialYong.data.dich_nghia)}</span><br>
          <small>${escHtml(specialYong.data.luan_giai)} · <b>Khuyên:</b> ${escHtml(specialYong.data.loi_khuyen)}</small>
        </div>`
      : '';

    const thoan = hexChu.thoan_tu || {};
    const thoanBien = hexBien.thoan_tu || {};

    const summary = `Quẻ Chủ <b>#${hexChu.id} ${escHtml(hexChu.name)}</b> (${escHtml(hexChu.cat_hung)}) động <b>Hào ${mv} – ${escHtml(haoDong.line_name || '')}</b> (${escHtml(haoDong.cat_hung || 'Bình')}) biến sang Quẻ <b>#${hexBien.id} ${escHtml(hexBien.name)}</b> (${escHtml(hexBien.cat_hung)}).`;
    const advice = `${escHtml(haoDong.loi_khuyen || '')} ${ev ? `(${escHtml(ev.interpretHint)})` : ''}`;

    const html = `<div class="xq-card">
      <h2>3. Luận Đoán Theo Chu Dịch Nguyên Bản (64 Quẻ × 384 Hào Từ)</h2>

      <h3>📖 1. Quẻ Chủ: #${hexChu.id} ${escHtml(hexChu.name)} (${escHtml(hexChu.chinese)} · ${escHtml(hexChu.pinyin)})</h3>
      <p><b>Tên khác:</b> ${escHtml(hexChu.alias)} · <b>Cát Hung:</b> <span class="${catHungClass(hexChu.cat_hung)}">${escHtml(hexChu.cat_hung)}</span> (${sChu}/10) · <b>Ý nghĩa cốt lõi:</b> ${escHtml(hexChu.short_meaning)}</p>
      <details class="xq-details-thoan">
        <summary class="xq-details-summary">📜 Xem Thoán Từ (Kinh Văn) &amp; Thoán Truyện <i>(Nhấp để mở)</i></summary>
        <div class="xq-poem">
          <b>Thoán Từ (Kinh Văn):</b> ${escHtml(thoan.han || '')}<br>
          <i>${escHtml(thoan.am_han_viet || '')}</i><br>
          <b>Dịch nghĩa:</b> ${escHtml(thoan.dich_nghia || hexChu.thuan_tu || '')}
          ${thoan.thoan_truyen ? `<br><small><b>Thoán Truyện:</b> ${escHtml(thoan.thoan_truyen)}</small>` : ''}
        </div>
      </details>
      <p><b>Đại Tượng Truyện:</b> ${escHtml(hexChu.dai_tuong || '')}</p>

      <h3>🔎 2. Quẻ Hỗ (Diễn Biến Trung Gian): #${hexHo.id} ${escHtml(hexHo.name)} (${escHtml(hexHo.chinese)})</h3>
      <p><b>Cát Hung:</b> <span class="${catHungClass(hexHo.cat_hung)}">${escHtml(hexHo.cat_hung)}</span> · <b>Nội dung chuyển tiếp:</b> ${escHtml(hexHo.short_meaning)}. ${escHtml((hexHo.ung_dung && hexHo.ung_dung[pillar]) || '')}</p>

      <h3>⚡ 3. Hào Động Trọng Tâm: Hào ${mv} – ${escHtml(haoDong.line_name || '')} (<span class="${catHungClass(haoDong.cat_hung)}">${escHtml(haoDong.cat_hung || 'Bình')}</span>)</h3>
      <div class="xq-poem">
        <b>Hào Từ:</b> ${escHtml(haoDong.han || '')}<br>
        <i>${escHtml(haoDong.am_han_viet || '')}</i><br>
        <b>Dịch nghĩa:</b> ${escHtml(haoDong.dich_nghia || '')}<br>
        ${haoDong.tieu_tuong ? `<small><b>Tiểu Tượng:</b> ${escHtml(haoDong.tieu_tuong)}</small>` : ''}
      </div>
      <ul class="xq-lu">
        <li><b>Luận giải Hào ${mv}:</b> ${escHtml(haoDong.luan_giai || '')}</li>
        <li><b>Lời khuyên Hào Từ:</b> <b>${escHtml(haoDong.loi_khuyen || '')}</b></li>
      </ul>
      ${specialHtml}

      <h3>🔄 4. Quẻ Biến (Xu Hướng Kết Cục): #${hexBien.id} ${escHtml(hexBien.name)} (${escHtml(hexBien.chinese)} · ${escHtml(hexBien.pinyin)})</h3>
      <p><b>Cát Hung:</b> <span class="${catHungClass(hexBien.cat_hung)}">${escHtml(hexBien.cat_hung)}</span> (${sBien}/10) · <b>Ý nghĩa:</b> ${escHtml(hexBien.short_meaning)}</p>
      <details class="xq-details-thoan">
        <summary class="xq-details-summary">📜 Xem Thoán Từ Quẻ Biến <i>(Nhấp để mở)</i></summary>
        <div class="xq-poem">
          <b>Thoán Từ Quẻ Biến:</b> <i>${escHtml(thoanBien.am_han_viet || '')}</i> — ${escHtml(thoanBien.dich_nghia || hexBien.thuan_tu || '')}
        </div>
      </details>
      <p><b>Đại Tượng Quẻ Biến:</b> ${escHtml(hexBien.dai_tuong || '')}</p>

      <h3>🧭 5. Ứng Dụng Thực Tế (${escHtml(pillarLabels[pillar] || 'Tổng Quát')})</h3>
      <ul class="xq-lu">
        <li><b>Theo Quẻ Chủ (${escHtml(hexChu.name)}):</b> ${escHtml(adviceChuPillar)}</li>
        <li><b>Theo Quẻ Biến (${escHtml(hexBien.name)}):</b> ${escHtml(adviceBienPillar)}</li>
        ${adviceThoiVan ? `<li><b>Thời Vận &amp; Sức Khỏe bổ trợ:</b> ${escHtml(adviceThoiVan)}</li>` : ''}
      </ul>

      ${renderMethodVerdictBox('Chu Dịch Nguyên Bản', score, q, ev, summary, advice)}
    </div>`;

    return {
      html,
      score,
      hexChu,
      hexHo,
      hexBien,
      haoDong,
      pillar,
      adviceChuPillar,
      adviceBienPillar
    };
  }

  // ================= 9. PHƯƠNG PHÁP 3: KHỔNG MINH THẦN TOÁN (384 QUẺ) =================
  function normTrig(s) {
    const str = String(s == null ? '' : s).normalize('NFC').trim();
    if (!str) return '';
    if (/^kiền$/i.test(str) || /^càn$/i.test(str)) return 'Càn';
    const matched = T.find((t) => t.toLowerCase() === str.toLowerCase());
    return matched || str;
  }

  function getKhongMinhData() {
    return (typeof window !== 'undefined' && window.KHONG_MINH_384) ||
           (typeof global !== 'undefined' && global.KHONG_MINH_384) ||
           (typeof globalThis !== 'undefined' && globalThis.KHONG_MINH_384) ||
           null;
  }

  function getIChingRepo() {
    return (typeof window !== 'undefined' && (window.IChingData || window.IChingRepository)) ||
           (typeof global !== 'undefined' && (global.IChingData || global.IChingRepository)) ||
           (typeof globalThis !== 'undefined' && (globalThis.IChingData || globalThis.IChingRepository)) ||
           null;
  }

  function getIChingRawData() {
    const repo = getIChingRepo();
    return (typeof window !== 'undefined' && window.ICHING_DATA) ||
           (typeof global !== 'undefined' && global.ICHING_DATA) ||
           (typeof globalThis !== 'undefined' && globalThis.ICHING_DATA) ||
           (repo && repo.data) ||
           null;
  }

  let KM_BY_KEY = Object.create(null);
  let KM_INDEXED_SOURCE = null;

  function getKhongMinhIndex() {
    const kmCards = getKhongMinhData();
    if (!kmCards) return KM_BY_KEY;
    if (KM_INDEXED_SOURCE === kmCards) return KM_BY_KEY;
    const nextMap = Object.create(null);
    Object.keys(kmCards).forEach((k) => {
      const entry = kmCards[k];
      if (!entry) return;
      const key = `${normTrig(entry.upper_trigram)}|${normTrig(entry.lower_trigram)}|${Number(entry.line_num)}`;
      if (!nextMap[key]) nextMap[key] = entry;
    });
    KM_BY_KEY = nextMap;
    KM_INDEXED_SOURCE = kmCards;
    return KM_BY_KEY;
  }

  function resolveHexId(L) {
    if (typeof L === 'number') return L;
    if (typeof L === 'string' && /^\d+$/.test(L)) return parseInt(L, 10);
    if (Array.isArray(L)) {
      const repo = getIChingRepo();
      if (repo && typeof repo.findByCode === 'function') {
        const found = repo.findByCode(L.join(''));
        if (found && found.id) return found.id;
      }
    }
    return 1;
  }

  function pickKhongMinhLine(L, mv) {
    const haoThe = (Array.isArray(L) && pal[L.join('')] && pal[L.join('')].s) ? pal[L.join('')].s : 1;
    let movingLines = [];
    if (Array.isArray(mv)) {
      movingLines = Array.from(new Set(mv.map(Number).filter((n) => n >= 1 && n <= 6))).sort((a, b) => a - b);
    } else if (typeof mv === 'number' && mv >= 1 && mv <= 6) {
      movingLines = [mv];
    }

    if (movingLines.length === 0) {
      return {
        primaryLine: haoThe,
        extraLines: [],
        note: `Quẻ Tĩnh (0 hào động) — xét Hào Thế (Hào ${haoThe}) làm trọng tâm tra quẻ Khổng Minh.`
      };
    }
    if (movingLines.length === 1) {
      return { primaryLine: movingLines[0], extraLines: [], note: '' };
    }

    const staticLines = [1, 2, 3, 4, 5, 6].filter((n) => !movingLines.includes(n));
    let primaryLine = movingLines[0];
    let ruleDesc = '';
    if (movingLines.length === 2) {
      primaryLine = movingLines[1];
      ruleDesc = `2 hào động (${movingLines.join(', ')}) — theo Chu Hi lấy hào động trên (Hào ${primaryLine})`;
    } else if (movingLines.length === 3) {
      primaryLine = movingLines[1];
      ruleDesc = `3 hào động (${movingLines.join(', ')}) — theo Chu Hi lấy hào động giữa (Hào ${primaryLine})`;
    } else if (movingLines.length === 4) {
      primaryLine = staticLines[0] || haoThe;
      ruleDesc = `4 hào động (${movingLines.join(', ')}) — theo Chu Hi lấy hào tĩnh dưới (Hào ${primaryLine})`;
    } else if (movingLines.length === 5) {
      primaryLine = staticLines[0] || haoThe;
      ruleDesc = `5 hào động (${movingLines.join(', ')}) — theo Chu Hi lấy hào tĩnh duy nhất (Hào ${primaryLine})`;
    } else {
      primaryLine = haoThe;
      ruleDesc = `6 hào đều động — xét Hào Thế (Hào ${primaryLine}) làm chủ quẻ`;
    }

    const extraLines = movingLines.filter((ln) => ln !== primaryLine);
    return {
      primaryLine,
      extraLines,
      note: `${ruleDesc}; bên dưới có kèm thêm thẻ các hào động còn lại để bạn đối chiếu.`
    };
  }

  function extractKmCoreSummary(giaiStr, loiBanStr) {
    const raw = String(giaiStr || loiBanStr || '')
      .replace(/^\*?Giải\s*[:：]\s*/i, '')
      .replace(/^Lời bàn của Thông Huyền Lão Nhân\s*[:：]?\s*/i, '')
      .replace(/\r?\n+/g, ' ')
      .trim();
    if (!raw) return 'Quẻ khuyên giữ tâm chính trực, quan sát thời thế trước khi hành động.';
    const parts = raw.split(/(?<=[.!?])\s+/).filter(Boolean);
    return parts.slice(0, 2).join(' ');
  }

  function renderKhongMinh(L, mv, q, ev) {
    const kmIndex = getKhongMinhIndex();
    const ichingRepo = getIChingRepo();
    const ichingRaw = getIChingRawData();
    const hexId = resolveHexId(L);
    const hex = (ichingRepo && typeof ichingRepo.get === 'function' && ichingRepo.get(hexId)) ||
                (ichingRaw && (ichingRaw[String(hexId)] || ichingRaw[hexId])) ||
                { name: 'Quẻ ' + hexId, lines: [] };

    let upName = '';
    let loName = '';
    const lineBits = Array.isArray(L) && L.length === 6
      ? L
      : (typeof hex.code === 'string' && /^[01]{6}$/.test(hex.code) ? hex.code.split('').map(Number) : null);
    if (lineBits) {
      const upIdx = ti(lineBits.slice(3));
      const loIdx = ti(lineBits.slice(0, 3));
      if (upIdx >= 0 && loIdx >= 0) {
        upName = T[upIdx];
        loName = T[loIdx];
      }
    }
    if (!upName || !loName) {
      upName = (hex.upper_trigram && hex.upper_trigram.name) || (typeof hex.upper_trigram === 'string' ? hex.upper_trigram : '') || '';
      loName = (hex.lower_trigram && hex.lower_trigram.name) || (typeof hex.lower_trigram === 'string' ? hex.lower_trigram : '') || '';
    }

    const linePick = pickKhongMinhLine(lineBits || L, mv);
    const lineNum = linePick.primaryLine;
    const lookupKey = `${normTrig(upName)}|${normTrig(loName)}|${Number(lineNum)}`;
    const card = kmIndex[lookupKey] || null;
    const kmId = (card && card.id) || (((hexId - 1) * 6) + lineNum);
    const lineObj = (hex.lines && hex.lines[lineNum - 1]) || {};

    const header = (card && card.header) || `QUẺ ${kmId}`;
    const queDich = (card && card.que_dich) || `${hex.name} Động Hào ${lineNum}`;
    const ngoaiQuai = (card && (card.ngoai_quai || card.upper_trigram)) || upName || '';
    const noiQuai = (card && (card.noi_quai || card.lower_trigram)) || loName || '';
    const catHung = (card && card.cat_hung) || lineObj.cat_hung || 'Bình';
    const score = (card && card.score != null) ? Number(card.score) : (lineObj.score != null ? Number(lineObj.score) : 5.0);

    // Giữ nguyên văn 100% nội dung quẻ Khổng Minh
    let fullText = (card && card.full_text) ? card.full_text.trim() : '';
    if (!fullText) {
      const thoHan = (card && (card.tho_han || card.han)) || lineObj.han || '';
      const thoDich = (card && (card.tho_dich || card.dich_nghia)) || lineObj.dich_nghia || '';
      const loiBan = (card && (card.loi_ban || card.luan_giai)) || lineObj.luan_giai || '';
      const giai = (card && (card.giai || card.loi_khuyen)) || lineObj.loi_khuyen || '';
      fullText = `${header}\n\n${queDich}\nNgoại Quái: ${ngoaiQuai}\nNội Quái: ${noiQuai}\n\n${thoHan}\n\n${thoDich}\n\nLỜI BÀN\n${loiBan}\n\n${giai}`.trim();
    }

    let extraLinesHtml = '';
    if (linePick.extraLines && linePick.extraLines.length > 0) {
      const extraCards = linePick.extraLines.map((ln) => {
        const eKey = `${normTrig(upName)}|${normTrig(loName)}|${Number(ln)}`;
        const eCard = kmIndex[eKey];
        if (!eCard) return '';
        return `<div class="xq-subcard">
          <h4>📌 Đối chiếu Hào ${ln}: ${escHtml(eCard.header || ('Quẻ #' + eCard.id))} — ${escHtml(eCard.que_dich || '')} (${escHtml(eCard.cat_hung || 'Bình')})</h4>
          <p class="xq-poem">${escHtml((eCard.tho_dich || '').trim())}</p>
          <p><small>${escHtml((eCard.giai || eCard.loi_khuyen || '').trim())}</small></p>
        </div>`;
      }).filter(Boolean).join('');
      if (extraCards) {
        extraLinesHtml = `<details class="xq-details-thoan xq-km-multi-ref">
          <summary class="xq-details-summary">📚 Xem thêm ${linePick.extraLines.length} hào động còn lại để đối chiếu</summary>
          ${extraCards}
        </details>`;
      }
    }

    // Hợp nhất thành 1 khối Kết luận Khổng Minh thống nhất (xq-km-conclusion)
    const { score: s10, pctSuccess, pctFail } = toPercentPair(score);
    const meta = getVerdictMeta(pctSuccess, ev);
    const isDaiCat = /đại cát|thượng cát/i.test(catHung) || pctSuccess >= 80;
    const isCat = !isDaiCat && (/cát/i.test(catHung) || pctSuccess >= 62);
    const isHung = /hung|hạ/i.test(catHung) || pctSuccess < 45;
    const signalLabel = isDaiCat ? 'Đại Cát' : isCat ? 'Cát' : isHung ? 'Hung' : 'Bình Hòa';

    const coreMeaning = extractKmCoreSummary(card && card.giai, card && card.loi_ban);
    const topicLabel = ev ? ev.name : 'Câu hỏi tự nhập (Tổng quát)';
    const qText = q ? escHtml(q) : 'Xem tổng quát vận thế';

    const actionGuidance = isDaiCat || isCat
      ? (ev && ev.tone === 'bad'
        ? `Quẻ <b>${escHtml(signalLabel)}</b> báo hiệu quý nhân phù trợ và khả năng vượt qua / hóa giải trắc trở thuận lợi đối với việc <b>"${escHtml(topicLabel)}"</b>. Nên giữ tâm vững vàng và chủ động xử lý sớm.`
        : `Quẻ <b>${escHtml(signalLabel)}</b> mang năng lượng hanh thông, quý nhân trợ lực. Đối với việc <b>"${escHtml(topicLabel)}"</b>, bạn nên tự tin nắm bắt thời cơ và triển khai đúng kế hoạch.`)
      : isHung
        ? (ev && ev.tone === 'bad'
          ? `Quẻ <b>Hung (${escHtml(catHung)})</b> cảnh báo rủi ro tiềm ẩn đối với việc <b>"${escHtml(topicLabel)}"</b>. Cần thận trọng tối đa, kiểm tra kỹ từng chi tiết và chủ động phòng ngừa trước.`
          : `Quẻ <b>Hung (${escHtml(catHung)})</b> báo nhiều lực cản, thời vận chưa thông. Với việc <b>"${escHtml(topicLabel)}"</b>, nên tạm giữ thế phòng thủ, kiên nhẫn chờ thời chứ chớ vội mạo hiểm.`)
        : `Quẻ <b>Bình Hòa (${escHtml(catHung)})</b> ở thế quân bình, thành bại phụ thuộc vào sự chuẩn bị và khéo léo xử thế. Với việc <b>"${escHtml(topicLabel)}"</b>, hãy tiến từng bước chắc chắn.`;

    const conclusionHtml = `<div class="xq-verdict xq-km-conclusion" id="xq-km-conclusion">
      <div class="xq-verdict-hd">
        <div><b class="xq-verdict-title">🎯 Kết luận Khổng Minh (#${kmId} · ${escHtml(queDich)})</b></div>
        <div><span class="xq-score-pill ${meta.bgCls}">${escHtml(signalLabel)} · ${s10}/10 (${pctSuccess}%)</span></div>
      </div>
      <div class="xq-pbar-split" aria-label="Tỷ lệ thành công và thất bại Khổng Minh">
        <div class="xq-pbar-ok" style="width:${pctSuccess}%">${pctSuccess}%</div>
        <div class="xq-pbar-ng" style="width:${pctFail}%">${pctFail}%</div>
      </div>
      <div class="xq-pbar-legend">
        <span class="xq-ok">✅ % Thành công (${escHtml(meta.sLbl)}): <b>${pctSuccess}%</b></span>
        <span class="xq-ng">⚠️ % Thất bại (${escHtml(meta.fLbl)}): <b>${pctFail}%</b></span>
      </div>
      <p><b>Tín hiệu quẻ:</b> <span class="${meta.cls}">${escHtml(signalLabel)} (${escHtml(catHung)})</span> — ${meta.levelText}</p>
      <p><b>Ý nghĩa cốt lõi:</b> ${escHtml(coreMeaning)}</p>
      <p><b>Nội dung đang xem:</b> <i>"${qText}"</i> · <b>Sự việc:</b> ${escHtml(topicLabel)}</p>
      <p><b>💡 Kết luận &amp; Lời khuyên hành động:</b> ${actionGuidance}${ev && ev.interpretHint ? ` <small class="xq-ev-advice-hint">(${escHtml(ev.interpretHint)})</small>` : ''}</p>
    </div>`;

    const html = `<div class="xq-card">
      <h2>1. Luận Đoán Theo Khổng Minh Thần Toán (384 Quẻ Cổ Truyền)</h2>
      ${linePick.note ? `<div class="xq-km-note">ℹ️ ${escHtml(linePick.note)}</div>` : ''}
      <div class="xq-km-fulltext">${escHtml(fullText)}</div>
      ${extraLinesHtml}
      ${conclusionHtml}
    </div>`;

    return {
      html,
      score: s10,
      kmId,
      lookupKey,
      signalLabel,
      catHung,
      queDich,
      coreMeaning,
      card
    };
  }

  // ================= 10. LOGIC LẬP QUẺ CHỦ ĐẠO =================
  const BOC_SO_EMPTY_MSG = 'Vui lòng nhắm mắt tĩnh tâm ít nhất 30 giây suy nghĩ về sự việc cần hỏi, rồi nhập dãy số khởi tâm hiện lên trong đầu (lớn hơn 0).';

  // Lập quẻ Bốc Số Tâm Linh bằng thuật toán tách đôi dãy số khởi tâm (BigInt an toàn cho mọi độ dài & chữ số 0 đầu nửa sau)
  function calcBocSoHex(hc, inputOrLegacyMode, maybeRawInputs) {
    let rawVal = '';
    if (maybeRawInputs !== undefined && maybeRawInputs !== null) {
      rawVal = (typeof maybeRawInputs === 'object')
        ? (maybeRawInputs.n1 == null ? '' : maybeRawInputs.n1)
        : maybeRawInputs;
    } else if (inputOrLegacyMode !== undefined && inputOrLegacyMode !== null) {
      rawVal = (typeof inputOrLegacyMode === 'object')
        ? (inputOrLegacyMode.n1 == null ? '' : inputOrLegacyMode.n1)
        : inputOrLegacyMode;
    }

    const rawStr = String(rawVal == null ? '' : rawVal).replace(/\s+/g, '');
    if (!rawStr || !/^\d+$/.test(rawStr) || BigInt(rawStr) <= 0n) {
      return { error: BOC_SO_EMPTY_MSG };
    }

    let uRem, lRem, uNum, lNum, mvRem, mv, up, lo, formulaText;
    let sLeft = rawStr;
    let sRight = '';

    if (rawStr.length >= 2) {
      // Tách đôi dãy số: chẵn -> 2 nửa bằng nhau; lẻ -> nửa đầu mid chữ số, nửa sau (len - mid) chữ số
      const mid = Math.floor(rawStr.length / 2);
      sLeft = rawStr.slice(0, mid);
      sRight = rawStr.slice(mid);

      const p1Big = BigInt(sLeft);
      const p2Big = BigInt(sRight);

      uRem = Number(p1Big % 8n);
      uNum = uRem || 8;
      up = uNum - 1;

      lRem = Number(p2Big % 8n);
      lNum = lRem || 8;
      lo = lNum - 1;

      const sumBig = p1Big + p2Big;
      mvRem = Number(sumBig % 6n);
      mv = mvRem || 6;

      formulaText = `Dãy số khởi tâm <b>${rawStr}</b> tách đôi: Thượng <b>${sLeft}</b> (÷ 8 dư ${uRem} ⇒ <b>${uNum} - ${T[up]}</b>) · Hạ <b>${sRight}</b> (÷ 8 dư ${lRem} ⇒ <b>${lNum} - ${T[lo]}</b>) · Hào động: (${sLeft} + ${sRight}) ÷ 6 dư ${mvRem} ⇒ <b>Hào ${mv}</b>`;
    } else {
      // Trường hợp chỉ nhập 1 chữ số đơn lẻ (1..9): phối với Chi Giờ hiện tại (Tý=1..Hợi=12)
      const p1Big = BigInt(rawStr);
      const hChi = hc + 1;

      uRem = Number(p1Big % 8n);
      uNum = uRem || 8;
      up = uNum - 1;

      lRem = hChi % 8;
      lNum = lRem || 8;
      lo = lNum - 1;

      mvRem = Number((p1Big + BigInt(hChi)) % 6n);
      mv = mvRem || 6;

      formulaText = `Số khởi tâm đơn <b>${rawStr}</b> phối Chi giờ <b>${CH[hc]} (${hChi})</b> → Thượng: ${rawStr} ÷ 8 dư ${uRem} ⇒ <b>${uNum} - ${T[up]}</b> · Hạ: ${hChi} ÷ 8 dư ${lRem} ⇒ <b>${lNum} - ${T[lo]}</b> · Hào động: (${rawStr} + ${hChi}) ÷ 6 dư ${mvRem} ⇒ <b>Hào ${mv}</b>`;
    }

    return {
      n1: rawStr,
      sLeft,
      sRight,
      rawNumbers: rawStr,
      formulaText,
      uRem,
      lRem,
      uNum,
      lNum,
      mvRem,
      up,
      lo,
      mv
    };
  }

  function calcTimeHex(tc) {
    const lyc = tc.lunarYc != null ? tc.lunarYc : tc.yc;
    const sum = lyc + 1 + tc.lu[1] + tc.lu[0];
    const up = (sum % 8 || 8) - 1;
    const lo = ((sum + tc.hc + 1) % 8 || 8) - 1;
    const mv = (sum + tc.hc + 1) % 6 || 6;
    return {
      up,
      lo,
      mv,
      formulaText: `Thượng = (Năm Chi ÂL ${lyc + 1} + Tháng ÂL ${tc.lu[1]} + Ngày ÂL ${tc.lu[0]}) % 8 ⇒ <b>${T[up]}</b> · Hạ = (Tổng + Giờ Chi ${tc.hc + 1}) % 8 ⇒ <b>${T[lo]}</b> · Động: <b>Hào ${mv}</b>`
    };
  }

  // Tỷ trọng thực nghiệm từ 360 sự kiện thế giới:
  // 0.45 Khổng Minh (chủ lực) + 0.30 Lục Hào + 0.25 Chu Dịch + cơ chế đồng thuận Cát/Hung
  function calcCombinedSuccessPct(kmPct, lhPct, cdPct) {
    let pct = (kmPct * 0.45) + (lhPct * 0.30) + (cdPct * 0.25);
    const catVotes = (kmPct >= 65 ? 1 : 0) + (lhPct >= 62 ? 1 : 0) + (cdPct >= 65 ? 1 : 0);
    const hungVotes = (kmPct <= 40 ? 1 : 0) + (lhPct <= 40 ? 1 : 0) + (cdPct <= 42 ? 1 : 0);
    if (catVotes === 3) pct += 5;
    else if (catVotes === 2) pct += 3;
    if (hungVotes === 3) pct -= 5;
    else if (hungVotes === 2) pct -= 3;
    return clamp(Math.round(pct), 5, 95);
  }

  function computeFullReading(opts) {
    const method = opts.method === 'time' ? 'time' : 'bs';
    const tc = calcTimeContext(opts.d, opts.m, opts.y, opts.h);
    let up, lo, mv, bsInfo = null, timeFormula = '';

    if (method === 'bs') {
      const nums = opts.bsNums && typeof opts.bsNums === 'object' ? opts.bsNums : null;
      const hasDirectFixtureTuple = Boolean(
        opts.bsMode === '3' &&
        nums &&
        nums.n1 != null && String(nums.n1).trim() !== '' &&
        nums.n2 != null && String(nums.n2).trim() !== '' &&
        nums.n3 != null && String(nums.n3).trim() !== ''
      );
      if (hasDirectFixtureTuple) {
        // Hỗ trợ fixture kiểm thử đơn vị quét không gian 384 trạng thái (up, lo, mv)
        const fn1 = parseInt(nums.n1, 10);
        const fn2 = parseInt(nums.n2, 10);
        const fn3 = parseInt(nums.n3, 10);
        if (isNaN(fn1) || fn1 < 1 || isNaN(fn2) || fn2 < 1 || isNaN(fn3) || fn3 < 1) {
          return { error: BOC_SO_EMPTY_MSG };
        }
        const uNum = (fn1 % 8) || 8;
        const lNum = (fn2 % 8) || 8;
        up = uNum - 1;
        lo = lNum - 1;
        mv = ((fn1 + fn2 + fn3) % 6) || 6;
        bsInfo = {
          n1: String(fn1),
          rawNumbers: `${fn1}-${fn2}-${fn3}`,
          formulaText: `Thượng <b>${uNum} - ${T[up]}</b> · Hạ <b>${lNum} - ${T[lo]}</b> · Động <b>Hào ${mv}</b>`,
          uNum,
          lNum,
          up,
          lo,
          mv
        };
      } else {
        bsInfo = calcBocSoHex(tc.hc, opts.bsNum != null ? opts.bsNum : (nums || ''));
        if (bsInfo.error) return bsInfo;
        up = bsInfo.up;
        lo = bsInfo.lo;
        mv = bsInfo.mv;
      }
    } else {
      const th = calcTimeHex(tc);
      up = th.up;
      lo = th.lo;
      mv = th.mv;
      timeFormula = th.formulaText;
    }

    const L = hx(up, lo);
    const C = L.slice();
    C[mv - 1] ^= 1;
    const bu = ti(C.slice(3));
    const bl = ti(C.slice(0, 3));
    const hl = ti(L.slice(1, 4));
    const hu = ti(L.slice(2, 5));

    const ev = opts.eventId ? (EVENTS_BY_ID[opts.eventId] || null) : null;
    const gender = opts.gender || state.gender || 'chung';
    const q = String(opts.q || '').trim();
    const ts = getThanSat(tc.dcan, tc.dc);
    const hd = buildHexData(L, C, up, lo, mv, bu, bl, tc, ev, gender);

    const resLH = renderLucHao(hd, up, lo, mv, bu, bl, tc, q, ev, gender);
    const resCD = renderChuDich(L, up, lo, mv, hu, hl, bu, bl, q, ev);
    const resKM = renderKhongMinh(L, mv, q, ev);

    const pctLH = toPercentPair(resLH.score);
    const pctCD = toPercentPair(resCD.score);
    const pctKM = toPercentPair(resKM.score);

    // Tỷ trọng thực nghiệm 360 sự kiện thế giới: 0.45 Khổng Minh + 0.30 Lục Hào + 0.25 Chu Dịch + Đồng thuận
    const pctBlend = calcCombinedSuccessPct(pctKM.pctSuccess, pctLH.pctSuccess, pctCD.pctSuccess);
    const avgScore = Math.round((pctBlend / 10) * 10) / 10;
    const pctTotal = { score: avgScore, pctSuccess: pctBlend, pctFail: 100 - pctBlend };
    const metaTotal = getVerdictMeta(pctTotal.pctSuccess, ev);

    const summaryConclusionHtml = buildSummaryConclusion({
      up, lo, mv, hu, hl, bu, bl,
      ev, gender, q,
      pctTotal, metaTotal, pctKM, pctLH, pctCD,
      resKM, resLH, resCD
    });

    return {
      method,
      tc,
      up, lo, mv, hu, hl, bu, bl,
      L, C,
      bsInfo,
      timeFormula,
      ts,
      hd,
      ev,
      gender,
      q,
      tabs: [resKM, resLH, resCD],
      resKM,
      resLH,
      resCD,
      pctKM,
      pctLH,
      pctCD,
      pctTotal,
      metaTotal,
      summaryConclusionHtml
    };
  }

  // ================= 10B. KẾT LUẬN TỔNG HỢP ĐỜI THƯỜNG THEO QUẺ & SỰ VIỆC =================
  const BANNED_SUMMARY_JARGON_RE = /Lục\s*Hào\s*lấy\s*Hào\s*Thế[^.!?]*[.!?]?|Dụng\s*Thần\s*[:：]?|Chân\s*Không|Giả\s*Không|Tuần\s*Không|Nhật\s*Phá|Nguyệt\s*Phá|Hồi\s*đầu\s*khắc|Hồi\s*đầu\s*sinh|Phi\s*Thần|Phục\s*Thần|Nguyệt\s*Lệnh|Nhật\s*Thần|Nạp\s*Giáp|Hào\s*Thế|Hào\s*Ứng|Nguyên\s*Thần|Kỵ\s*Thần|Cừu\s*Thần|Tiết\s*Thần|Tam\s*Hình|Phản\s*Ngâm|Phục\s*Ngâm/gi;

  function sanitizePlainSummaryText(raw) {
    return String(raw == null ? '' : raw)
      .replace(BANNED_SUMMARY_JARGON_RE, '')
      .replace(/、/g, ', ')
      .replace(/\s+([,.;!?])/g, '$1')
      .replace(/([,;:]){2,}/g, '$1')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function ensurePeriod(str) {
    const s = String(str || '').trim().replace(/[,;:\-–—]+$/, '').trim();
    if (!s) return '';
    return /[.!?”"]$/.test(s) ? s : (s + '.');
  }

  function lowerFirstChar(str) {
    const s = String(str || '').trim();
    if (!s) return '';
    return s.charAt(0).toLowerCase() + s.slice(1);
  }

  function pickCleanSentence(raw, maxChars) {
    const cleaned = sanitizePlainSummaryText(
      String(raw || '')
        .replace(/^\*?Giải\s*[:：\-–—]*\s*/i, '')
        .replace(/^LỜI\s*BÀN\s*[:：\-–—]*\s*/i, '')
        .replace(/^Quẻ\s*dạy\s*[:：\-–—]*\s*/i, '')
        .replace(/^[-–—•*]+\s*/, '')
        .replace(/\b(Số\s*hên|Đánh\s*số|Nếu\s*muốn\s*đánh\s*số)[^.!?]*[.!?]?/gi, '')
        .replace(/\bBiểu\s*tượng\s*chim\s*:[^.!?]*[.!?]?/gi, '')
        .replace(/\r?\n+/g, ' ')
    );
    if (!cleaned) return '';
    const parts = cleaned.split(/(?<=[.!?])\s+/).map((p) => p.trim()).filter(Boolean);
    if (!parts.length) return '';
    let acc = parts[0];
    if (acc.length < 48 && parts.length > 1 && (acc.length + 1 + parts[1].length) <= (maxChars || 190)) {
      acc += ' ' + parts[1];
    }
    if (maxChars && acc.length > maxChars) {
      const cut = acc.slice(0, maxChars).replace(/\s+\S*$/, '');
      return ensurePeriod(cut || acc.slice(0, maxChars));
    }
    return ensurePeriod(acc);
  }

  function extractKmPoemCouple(card) {
    const poem = String((card && (card.tho_dich || card.dich_nghia)) || '').trim();
    if (!poem) return '';
    const lines = poem
      .split(/\r?\n/)
      .map((l) => sanitizePlainSummaryText(l).replace(/[.,;]+$/, '').trim())
      .filter(Boolean);
    if (!lines.length) return '';
    return lines.slice(0, 2).join(' / ');
  }

  function extractKmPlainMessage(card) {
    if (!card) return '';
    const fromGiai = pickCleanSentence(card.giai || card.loi_khuyen || '', 165);
    if (fromGiai && fromGiai.length >= 42) return fromGiai;
    const banRaw = String(card.loi_ban || card.luan_giai || '')
      .replace(/^LỜI\s*BÀN\s*[:：\-–—]*\s*/i, '')
      .replace(/\b(Số\s*hên|Đánh\s*số|Nếu\s*muốn\s*đánh\s*số)[^.!?]*[.!?]?/gi, '')
      .replace(/\r?\n+/g, ' ')
      .trim();
    const banSentences = banRaw
      .split(/(?<=[.!?])\s+/)
      .map((s) => sanitizePlainSummaryText(s))
      .filter((s) => s.length >= 25 && !/^(Bởi vì|Hơn nữa|Câu thứ)/i.test(s));
    const bestBan = banSentences.find((s) => /(Ý quẻ|Quẻ này|Người cầu|Quẻ cho biết|Quẻ khuyên)/i.test(s)) || banSentences[0] || '';
    const combined = [fromGiai, pickCleanSentence(bestBan, 150)].filter(Boolean).join(' ');
    return pickCleanSentence(combined, 195);
  }

  function buildDomainActionClause(ev, q, pct, isBadTone) {
    const grp = ev ? ev.group : '';
    const favorable = pct >= 65;
    const moderate = pct >= 50 && pct < 65;

    if (grp === G_CD) {
      return favorable
        ? 'hãy chuẩn bị chỉn chu hồ sơ hoặc chuyên môn và chủ động nắm bắt cơ hội thể hiện năng lực.'
        : moderate
          ? 'cần rà soát kỹ kiến thức, hồ sơ và giữ thái độ cầu thị khi làm việc với cấp trên hoặc hội đồng đánh giá.'
          : 'chưa nên vội thay đổi lớn, hãy dành thêm thời gian củng cố chuyên môn và phương án dự phòng.';
    }
    if (grp === G_TL) {
      return favorable
        ? 'có thể tự tin xúc tiến giao dịch theo kế hoạch nhưng cần minh bạch giấy tờ, giá cả và tiến độ thanh toán.'
        : moderate
          ? 'nên chia nhỏ bước đi tài chính, thẩm định kỹ pháp lý và dòng tiền trước khi xuống vốn.'
          : 'nên ưu tiên giữ an toàn dòng vốn, kiểm soát chi phí và tạm hoãn các giao dịch mạo hiểm.';
    }
    if (grp === G_TD) {
      return favorable
        ? 'hãy mở lòng sẻ chia chân thành và chủ động vun đắp sự thấu hiểu để tình cảm thêm bền chặt.'
        : moderate
          ? 'đôi bên cần kiên nhẫn lắng nghe, hạ bớt cái tôi và hóa giải khúc mắc bằng sự nhẹ nhàng.'
          : 'nên giữ bình tĩnh trong lời nói, tránh thúc ép khi cảm xúc căng thẳng để giữ gìn hòa khí.';
    }
    if (grp === G_SK) {
      return favorable
        ? 'hãy duy trì chế độ chăm sóc, ăn ngủ điều độ và giữ tinh thần thư thái để cơ thể hồi phục tốt.'
        : moderate
          ? 'nên theo dõi sát sức khỏe, thăm khám đúng chuyên khoa và cân bằng lại nhịp làm việc – nghỉ ngơi.'
          : 'cần ưu tiên thăm khám sớm tại cơ sở uy tín, tuân thủ chỉ dẫn chuyên môn và nghỉ ngơi đầy đủ.';
    }
    if (grp === G_PL) {
      if (isBadTone) {
        return favorable
          ? 'nên chuẩn bị đủ chứng từ xác thực và ưu tiên thương lượng ôn hòa đúng quy định để sớm khép lại êm đẹp.'
          : 'cần kiểm tra chặt chẽ giấy tờ, tham vấn người có chuyên môn và hành xử điềm tĩnh để tránh rắc rối kéo dài.';
      }
      return favorable
        ? 'hãy chuẩn bị chu đáo giấy tờ, lịch trình từ sớm và kết nối người uy tín để mọi việc hanh thông.'
        : moderate
          ? 'nên kiểm tra kỹ từng thủ tục, mốc thời gian và làm đúng quy trình từng bước.'
          : 'cần rà soát lại toàn bộ thủ tục và dự trù thêm thời gian chờ đợi, tránh gấp gáp.';
    }

    const qLower = String(q || '').toLowerCase();
    if (/(tiền|mua|bán|đầu tư|kinh doanh|vốn|nợ)/.test(qLower)) {
      return favorable
        ? 'có thể chủ động triển khai nhưng vẫn cần giữ kỷ luật tài chính và thỏa thuận rõ ràng.'
        : 'nên tính toán thận trọng dòng tiền, kiểm chứng kỹ đối tác và ưu tiên bảo toàn vốn.';
    }
    if (/(yêu|cưới|hôn nhân|vợ|chồng|gia đình|tình cảm)/.test(qLower)) {
      return favorable
        ? 'hãy dùng sự chân thành và nhất quán giữa lời nói với hành động để vun đắp niềm tin.'
        : 'nên bình tĩnh lắng nghe, tránh nóng vội phán xét để đôi bên thấu hiểu nhau hơn.';
    }

    return favorable
      ? 'hãy chủ động triển khai theo kế hoạch, giữ chữ tín và phối hợp hài hòa với người đồng hành.'
      : moderate
        ? 'hãy tiến hành từng bước chắc chắn, chuẩn bị kỹ phương án và tháo gỡ dần từng nút thắt nhỏ.'
        : 'nên tạm chậm lại rà soát điều kiện thực tế, củng cố nội lực và chờ thời điểm thuận lợi hơn.';
  }

  function buildSummaryConclusion(ctx) {
    const {
      up, lo, mv, hu, hl, bu, bl,
      ev, gender, q,
      pctTotal, metaTotal, pctKM, pctLH,
      resKM, resCD
    } = ctx;

    const pct = pctTotal.pctSuccess;
    const isBad = Boolean(ev && ev.tone === 'bad');
    const chuName = name(up, lo);
    const hoName = name(hu, hl);
    const bienName = name(bu, bl);

    const qClean = sanitizePlainSummaryText(q);
    const isCustomDiffFromSample = Boolean(qClean && (!ev || qClean !== ev.sampleQ));

    // 1. Mở đầu trực diện gắn chặt với sự việc / câu hỏi đang xem
    let topicIntro = '';
    let topicShort = 'dự định này';
    if (ev && ev.id === DEFAULT_EVENT.id) {
      topicIntro = isCustomDiffFromSample
        ? `Về dự định bạn đang hỏi (<i>“${escHtml(qClean)}”</i>)`
        : `Về dự định bạn đang hỏi (<b>${escHtml(ev.name)}</b>)`;
      topicShort = 'dự định đang hướng tới';
    } else if (ev) {
      const gNote = GENDER_EVENT_IDS.has(ev.id)
        ? (gender === 'nam' ? ' (Nam hỏi)' : gender === 'nu' ? ' (Nữ hỏi)' : '')
        : '';
      const qNote = isCustomDiffFromSample ? ` — <i>“${escHtml(qClean)}”</i>` : '';
      topicIntro = `Về việc <b>${escHtml(ev.name)}</b>${gNote}${qNote}`;
      topicShort = `việc ${ev.name.toLowerCase()}`;
    } else if (qClean) {
      topicIntro = `Về câu hỏi bạn đang xem (<i>“${escHtml(qClean)}”</i>)`;
      topicShort = 'vấn đề bạn đang hỏi';
    } else {
      topicIntro = 'Về công việc và dự định bạn đang xem';
      topicShort = 'công việc đang dự định';
    }

    let verdictPhrase = '';
    if (isBad) {
      if (pct >= 75) {
        verdictPhrase = `đạt mức <span class="${metaTotal.cls}"><b>CÁT AN — RẤT KHẢ QUAN (${pct}% thuận lợi)</b></span>, khả năng tháo gỡ vướng mắc và giữ được sự bình an là rất cao.`;
      } else if (pct >= 55) {
        verdictPhrase = `đạt mức <span class="${metaTotal.cls}"><b>KHẢ QUAN — CÓ HƯỚNG HÓA GIẢI (${pct}% thuận lợi)</b></span>, có cơ hội ổn định êm xuôi nhưng vẫn cần xử lý điềm tĩnh.`;
      } else if (pct >= 42) {
        verdictPhrase = `ở mức <span class="${metaTotal.cls}"><b>TRUNG BÌNH — CẦN THẬN TRỌNG (${pct}% thuận lợi)</b></span>, cục diện đang giằng co nên cần theo dõi sát và chủ động phòng bị.`;
      } else {
        verdictPhrase = `ở mức <span class="${metaTotal.cls}"><b>NHIỀU TRẮC TRỞ — CẦN PHÒNG NGỪA KỸ (${pct}% thuận lợi)</b></span>, trước mắt còn lực cản nên tránh chủ quan nóng vội.`;
      }
    } else {
      if (pct >= 80) {
        verdictPhrase = `đạt mức <span class="${metaTotal.cls}"><b>ĐẠI CÁT — RẤT THUẬN LỢI (${pct}% thành công)</b></span>, thời cơ và điều kiện trợ lực đều đang mở rộng để tự tin tiến hành.`;
      } else if (pct >= 65) {
        verdictPhrase = `đạt mức <span class="${metaTotal.cls}"><b>KHÁ THUẬN LỢI (${pct}% thành công)</b></span>, nền tảng sáng sủa và có nhiều tín hiệu tích cực ủng hộ mục tiêu của bạn.`;
      } else if (pct >= 50) {
        verdictPhrase = `ở mức <span class="${metaTotal.cls}"><b>TRUNG BÌNH KHÁ — CẦN NỖ LỰC VÀ ĐÚNG NHỊP (${pct}% thành công)</b></span>, cơ hội thành công hoàn toàn mở ra nhưng cần chuẩn bị kỹ và kiên trì.`;
      } else if (pct >= 35) {
        verdictPhrase = `ở mức <span class="${metaTotal.cls}"><b>NHIỀU TRỞ NGẠI — CHƯA NÊN MẠO HIỂM (${pct}% thành công)</b></span>, điều kiện thực tế chưa chín muồi nên dễ vấp sức ì ở bước đầu.`;
      } else {
        verdictPhrase = `ở mức <span class="${metaTotal.cls}"><b>BẤT LỢI — NÊN GIỮ THẾ AN TOÀN (${pct}% thành công)</b></span>, hiện có nhiều lực cản nên cần ưu tiên bảo toàn nguồn lực.`;
      }
    }

    // 2. Luận giải cụ thể dựa trực tiếp vào Quẻ Chủ, Quẻ Hỗ, Hào Động, Quẻ Biến & Quẻ Khổng Minh
    const hexChu = resCD && resCD.hexChu;
    const hexHo = resCD && resCD.hexHo;
    const hexBien = resCD && resCD.hexBien;
    const haoDong = (resCD && resCD.haoDong) || {};
    const kmCard = resKM && resKM.card;
    const kmId = (resKM && resKM.kmId) || (((up * 8 + lo) * 6) + mv);

    const chuShort = sanitizePlainSummaryText((hexChu && hexChu.short_meaning) || `tượng ${T_THIEN[up]} trên ${T_THIEN[lo]}`);
    const hoShort = sanitizePlainSummaryText((hexHo && hexHo.short_meaning) || 'cần giữ sự ổn định bên trong');
    const bienShort = sanitizePlainSummaryText((hexBien && hexBien.short_meaning) || `chuyển sang thế ${T_THIEN[bu]} trên ${T_THIEN[bl]}`);

    const haoExplain = pickCleanSentence(haoDong.luan_giai || haoDong.dich_nghia || '', 155) ||
      `Chuyển động tại hào ${mv} nhắc bạn cần quan sát kỹ tình thế và ứng biến linh hoạt.`;
    const haoAdvice = pickCleanSentence(haoDong.loi_khuyen || '', 145) ||
      'Hãy giữ tâm thế điềm tĩnh, làm việc có kế hoạch rõ ràng.';

    const poemCouple = extractKmPoemCouple(kmCard);
    const kmMsg = pickCleanSentence(extractKmPlainMessage(kmCard) || (resKM && resKM.coreMeaning) || '', 145);

    let timingHarmonyNote = '';
    if (pctKM && pctLH && pctKM.pctSuccess >= 65 && pctLH.pctSuccess < 50) {
      timingHarmonyNote = ' Tuy ý quẻ mở ra triển vọng tốt nhưng thời điểm hiện tại còn vài vướng mắc thực tế, nên việc dễ chậm nhịp lúc đầu rồi mới thuận dần về sau.';
    } else if (pctKM && pctLH && pctKM.pctSuccess < 50 && pctLH.pctSuccess >= 60) {
      timingHarmonyNote = ' Dù trước mắt có điểm tựa xoay xở, lời quẻ vẫn nhắc bạn không chủ quan ở chặng cuối.';
    }

    // 3. Lời khuyên hành động thiết thực gắn với sự việc
    const actionClause = buildDomainActionClause(ev, qClean, pct, isBad);

    const p1 = `<p class="xq-sum-p"><b>Kết luận tổng hợp:</b> ${topicIntro} ${verdictPhrase}</p>`;
    const p2 = `<p class="xq-sum-p"><b>Luận giải theo quẻ:</b> Quẻ <b>${escHtml(chuName)}</b> động <b>Hào ${mv}</b> biến <b>${escHtml(bienName)}</b> ứng với <b>Quẻ Khổng Minh số ${kmId}</b>${poemCouple ? ` (<i>“${escHtml(poemCouple)}”</i>)` : ''}${kmMsg ? `: ${escHtml(lowerFirstChar(kmMsg))}` : '.'} Khởi điểm quẻ <b>${escHtml(chuName)}</b> mang tượng “${escHtml(lowerFirstChar(chuShort))}”; qua chặng giữa (quẻ <b>${escHtml(hoName)}</b> — ${escHtml(lowerFirstChar(hoShort))}), hào động cho thấy ${escHtml(lowerFirstChar(haoExplain))} Về sau, cục diện chuyển sang quẻ <b>${escHtml(bienName)}</b> (“${escHtml(lowerFirstChar(bienShort))}”).${timingHarmonyNote}</p>`;
    const p3 = `<p class="xq-sum-p"><b>Lời khuyên hành động:</b> ${escHtml(haoAdvice)} Với ${escHtml(topicShort)}, bạn ${escHtml(actionClause)}</p>`;

    return p1 + p2 + p3;
  }

  // ================= 11. HỖ TRỢ SVG 6 HÀO & SAO CHÉP BÀI LUẬN =================
  function renderHexSvg(lines, movingLine, theHao, ungHao) {
    const rows = [];
    for (let i = 5; i >= 0; i--) {
      const haoNum = i + 1;
      const y = 10 + (5 - i) * 16;
      const isYang = lines[i] === 1;
      const isMv = movingLine === haoNum;
      const strokeColor = isMv ? 'var(--xq-mv-color, #dc2626)' : 'var(--xq-line-ink, #0f172a)';
      const roleTag = haoNum === theHao ? 'T' : (haoNum === ungHao ? 'Ư' : '');
      const mvMark = isMv ? (isYang ? '○' : '✕') : '';

      rows.push(`<text x="4" y="${y + 7}" font-size="9.5" font-weight="700" fill="${strokeColor}">${haoNum}</text>`);
      if (isYang) {
        rows.push(`<rect x="20" y="${y}" width="84" height="8" rx="2" fill="${strokeColor}" />`);
      } else {
        rows.push(`<rect x="20" y="${y}" width="36" height="8" rx="2" fill="${strokeColor}" />`);
        rows.push(`<rect x="68" y="${y}" width="36" height="8" rx="2" fill="${strokeColor}" />`);
      }
      if (mvMark) {
        rows.push(`<text x="108" y="${y + 7.5}" font-size="10" font-weight="800" fill="${strokeColor}">${mvMark}</text>`);
      } else if (roleTag) {
        rows.push(`<text x="108" y="${y + 7}" font-size="9" font-weight="700" fill="var(--xq-muted, #4b5563)">${roleTag}</text>`);
      }
    }
    return `<svg class="xq-hex-svg" viewBox="0 0 124 106" role="img" aria-label="Quẻ 6 hào">${rows.join('')}</svg>`;
  }

  function stripHtmlToPlain(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h2|h3|h4|tr)>/gi, '\n')
      .replace(/<td[^>]*>/gi, ' | ')
      .replace(/<th[^>]*>/gi, ' | ')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function buildPlainTextReport(res) {
    const { method, tc, up, lo, mv, hu, hl, bu, bl, bsInfo, ev, q, pctLH, pctCD, pctKM, pctTotal, metaTotal, resLH, resCD, resKM, summaryConclusionHtml } = res;
    const methodLabel = method === 'bs'
      ? `Bốc Số Tâm Linh${bsInfo && bsInfo.rawNumbers ? ' (Số khởi tâm: ' + bsInfo.rawNumbers + ')' : ''}`
      : 'Theo Thời Gian';
    const lines = [
      '=== TỬ VI ĐỜI SỐNG · BÀI LUẬN QUẺ KINH DỊCH ===',
      `Phương pháp lập quẻ: ${methodLabel}`,
      `Thời gian: ${tc.h}h00 ngày ${tc.d}/${tc.m}/${tc.y} DL (ÂL: ${tc.lu[0]}/${tc.lu[1]} năm ${CA[tc.lunarYcan]} ${CH[tc.lunarYc]})`,
      `Tứ Trụ: Giờ ${CA[tc.hcan]} ${CH[tc.hc]} · Ngày ${CA[tc.dcan]} ${CH[tc.dc]} · Tháng ${CA[tc.mcan]} ${CH[tc.mc]} · Năm ${CA[tc.ycan]} ${CH[tc.yc]}`,
      `Sự việc / Câu hỏi: ${ev ? ev.name + (q ? ' — ' + q : '') : (q || 'Tổng quát vận thế')}`,
      `Quẻ Chủ: ${name(up, lo)} -> Quẻ Hỗ: ${name(hu, hl)} -> Quẻ Biến: ${name(bu, bl)} (Động Hào ${mv})`,
      '',
      `TỔNG HỢP 3 PHƯƠNG PHÁP: ${pctTotal.score}/10 (${pctTotal.pctSuccess}% Thành công / ${pctTotal.pctFail}% Thất bại)`,
      `- Đánh giá: ${metaTotal.levelText}`,
      `- 1. Khổng Minh Thần Toán: ${pctKM.score}/10 (${pctKM.pctSuccess}%)`,
      `- 2. Lục Hào Cao Cấp: ${pctLH.score}/10 (${pctLH.pctSuccess}%)`,
      `- 3. Chu Dịch Nguyên Bản: ${pctCD.score}/10 (${pctCD.pctSuccess}%)`,
      '',
      stripHtmlToPlain(summaryConclusionHtml || ''),
      '',
      '--- CHI TIẾT 3 PHƯƠNG PHÁP ---',
      stripHtmlToPlain(resKM.html),
      '',
      stripHtmlToPlain(resLH.html),
      '',
      stripHtmlToPlain(resCD.html)
    ];
    return lines.join('\n');
  }

  function copyReadingToClipboard(btn, res) {
    if (typeof document === 'undefined' || !res) return;
    const text = buildPlainTextReport(res);
    const done = () => {
      if (!btn) return;
      const orig = btn.getAttribute('data-orig-label') || btn.textContent;
      btn.setAttribute('data-orig-label', orig);
      btn.classList.add('copied');
      btn.textContent = '✅ Đã sao chép bài luận!';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.textContent = orig;
      }, 2400);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onDone) {
    if (typeof document === 'undefined') return;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
    if (typeof onDone === 'function') onDone();
  }

  // ================= 12. ĐIỀU KHIỂN GIAO DIỆN & TRẠNG THÁI #xq-app =================
  const state = {
    method: 'bs',
    qMode: 'ev30', // 'ev30' | 'custom'
    selectedEventId: DEFAULT_EVENT.id,
    lastDropdownEventId: DEFAULT_EVENT.id,
    gender: 'chung',
    activeResultTab: 'km',
    lastSampleQ: '',
    lastReading: null
  };

  function setNow() {
    const n = new Date();
    if (byId('h')) byId('h').value = String(n.getHours());
    if (byId('d')) byId('d').value = String(n.getDate());
    if (byId('m')) byId('m').value = String(n.getMonth() + 1);
    if (byId('y')) byId('y').value = String(n.getFullYear());
    updateTimePreview();
  }

  function readTimeInputs() {
    const n = new Date();
    const hRaw = byId('h') ? byId('h').value : '';
    const dRaw = byId('d') ? byId('d').value : '';
    const mRaw = byId('m') ? byId('m').value : '';
    const yRaw = byId('y') ? byId('y').value : '';

    const h = hRaw === '' ? n.getHours() : parseInt(hRaw, 10);
    const d = dRaw === '' ? n.getDate() : parseInt(dRaw, 10);
    const m = mRaw === '' ? n.getMonth() + 1 : parseInt(mRaw, 10);
    const y = yRaw === '' ? n.getFullYear() : parseInt(yRaw, 10);
    return { h, d, m, y };
  }

  function isValidTimeInputs(t) {
    if (isNaN(t.h) || t.h < 0 || t.h > 23) return false;
    if (isNaN(t.d) || t.d < 1 || t.d > 31) return false;
    if (isNaN(t.m) || t.m < 1 || t.m > 12) return false;
    if (isNaN(t.y) || t.y < 1900 || t.y > 2100) return false;
    const dt = new Date(t.y, t.m - 1, t.d);
    return dt.getFullYear() === t.y && dt.getMonth() === t.m - 1 && dt.getDate() === t.d;
  }

  function updateTimePreview() {
    const preview = byId('xq-time-preview');
    if (!preview) return;
    const t = readTimeInputs();
    if (!isValidTimeInputs(t)) {
      preview.innerHTML = '<span class="xq-ng">Thời gian Dương lịch chưa hợp lệ (Giờ 0–23, Ngày/Tháng/Năm đúng lịch).</span>';
      return;
    }
    const tc = calcTimeContext(t.d, t.m, t.y, t.h);
    const daTyNote = tc.isDaTy ? ' <small>(Dạ Tý 23h–24h: giữ Can Chi ngày hiện tại, Can giờ chuyển sang ngày kế)</small>' : '';
    preview.innerHTML = `<b>Âm lịch:</b> Ngày ${tc.lu[0]} tháng ${tc.lu[1]} năm ${CA[tc.lunarYcan]} ${CH[tc.lunarYc]} · ` +
      `<b>Tứ Trụ (Tiết Khí):</b> Giờ <b>${CA[tc.hcan]} ${CH[tc.hc]}</b> · Ngày <b>${CA[tc.dcan]} ${CH[tc.dc]}</b> (${E[cE[tc.dc]]}) · Tháng <b>${CA[tc.mcan]} ${CH[tc.mc]}</b> · Năm <b>${CA[tc.ycan]} ${CH[tc.yc]}</b>${daTyNote}`;
  }

  function setMethod(method) {
    state.method = method === 'time' ? 'time' : 'bs';
    if (typeof document === 'undefined') return;
    const btns = document.querySelectorAll('[data-xq-method]');
    btns.forEach((b) => {
      const active = b.getAttribute('data-xq-method') === state.method;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (b.getAttribute('role') === 'tab' || b.hasAttribute('aria-selected')) {
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      }
    });
    const bsPanel = byId('bs-panel');
    const timePanel = byId('xq-time-panel');
    if (bsPanel) {
      bsPanel.hidden = state.method !== 'bs';
      bsPanel.style.display = state.method === 'bs' ? 'block' : 'none';
    }
    if (timePanel) {
      timePanel.hidden = state.method !== 'time';
      timePanel.style.display = state.method === 'time' ? 'block' : 'none';
    }
  }

  function updateGenderBarUI() {
    if (typeof document === 'undefined') return;
    const bar = byId('xq-gender-bar');
    const show = Boolean(state.selectedEventId && GENDER_EVENT_IDS.has(state.selectedEventId));
    if (bar) {
      bar.hidden = !show;
      bar.style.display = show ? 'flex' : 'none';
      bar.querySelectorAll('.xq-gender-btn').forEach((btn) => {
        const g = btn.getAttribute('data-gender') || 'chung';
        const isAct = g === state.gender;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    }
  }

  function updateSelectedEvUI() {
    const ev = state.selectedEventId ? EVENTS_BY_ID[state.selectedEventId] : null;
    const effCtx = resolveEffectiveDungThan(ev, state.gender, '');

    if (typeof document !== 'undefined') {
      const sel = byId('xq-ev-select');
      if (sel && ev && sel.value !== ev.id) {
        sel.value = ev.id;
      }

      const hintEl = byId('xq-ev-hint');
      if (hintEl && ev) {
        hintEl.innerHTML = ev.id === DEFAULT_EVENT.id
          ? 'Mặc định hỏi tổng quát <b>“🌟 Sự việc có thành công thuận lợi không?”</b> ở đầu danh sách, hoặc bấm sổ xuống để chọn 1 trong 30 sự việc cụ thể theo 5 nhóm.'
          : `<b>Câu hỏi tương ứng:</b> <i>“${escHtml(ev.sampleQ)}”</i>`;
      }

      // Giữ tương thích an toàn nếu DOM cũ còn tồn tại
      const badge = byId('xq-selected-ev');
      const textEl = byId('xq-selected-ev-text');
      const dtEl = byId('xq-selected-ev-dt');
      if (textEl && dtEl) {
        if (ev) {
          textEl.innerHTML = `<span class="xq-ok">✅ Đang chọn:</span> <b>${ev.icon} ${escHtml(ev.name)}</b>`;
          dtEl.innerHTML = `(Dụng Thần: <b>${escHtml(effCtx.primaryDungThan)}</b>)`;
        } else {
          textEl.innerHTML = '<span class="xq-wn">🧭 Tự nhập câu hỏi:</span> Luận Tổng Quát theo câu hỏi riêng';
          dtEl.innerHTML = '';
        }
      } else if (badge) {
        if (ev) {
          badge.innerHTML = `<span class="xq-ok">✅ Đang chọn:</span> <b>${ev.icon} ${escHtml(ev.name)}</b>`;
        } else {
          badge.innerHTML = '<span class="xq-wn">🧭 Tự nhập câu hỏi:</span> Luận Tổng Quát theo câu hỏi riêng.';
        }
      }
    }
    updateGenderBarUI();
  }

  // Nạp danh sách sự việc vào <select id="xq-ev-select">:
  // Option đầu tiên (index 0, mặc định selected) = DEFAULT_EVENT ("🌟 Sự việc có thành công thuận lợi không?"),
  // tiếp theo là 5 <optgroup> chứa đủ 30 sự việc tiêu biểu.
  function renderEventDropdown() {
    const sel = byId('xq-ev-select');
    if (!sel) return;
    const groupIcons = {
      [G_CD]: '💼',
      [G_TL]: '💰',
      [G_TD]: '❤️',
      [G_SK]: '🏥',
      [G_PL]: '⚖️'
    };
    const defaultSelected = (!state.selectedEventId || state.selectedEventId === DEFAULT_EVENT.id) ? ' selected' : '';
    const parts = [
      `<option value="${escHtml(DEFAULT_EVENT.id)}"${defaultSelected}>${DEFAULT_EVENT.icon} ${escHtml(DEFAULT_EVENT.name)}</option>`
    ];

    EV_GROUPS.forEach((grp) => {
      const items = EVENTS_30.filter((ev) => ev.group === grp);
      if (!items.length) return;
      const grpLabel = `${groupIcons[grp] || ''} ${grp}`;
      const optsHtml = items.map((ev) => {
        const isSel = state.selectedEventId === ev.id ? ' selected' : '';
        return `<option value="${escHtml(ev.id)}"${isSel}>${ev.icon} ${escHtml(ev.name)}</option>`;
      }).join('');
      parts.push(`<optgroup label="${escHtml(grpLabel)}">${optsHtml}</optgroup>`);
    });

    sel.innerHTML = parts.join('');
    const targetVal = (state.selectedEventId && EVENTS_BY_ID[state.selectedEventId])
      ? state.selectedEventId
      : DEFAULT_EVENT.id;
    sel.value = targetVal;
  }

  function setQuestionMode(mode) {
    const normMode = mode === 'custom' ? 'custom' : 'ev30';
    state.qMode = normMode;
    if (typeof document === 'undefined') return;
    const dropdownWrap = byId('xq-ev-dropdown-wrap');
    const sel = byId('xq-ev-select');
    const customQWrap = byId('xq-custom-q-wrap');
    const defaultRow = byId('xq-default-ev-row');
    const drawer = byId('xq-ev30-drawer') || byId('xq-ev48-drawer');
    const qEl = byId('q');

    document.querySelectorAll('[data-xq-qmode]').forEach((btn) => {
      const m = btn.getAttribute('data-xq-qmode');
      const active = (m === 'ev30' || m === 'ev48') ? normMode === 'ev30' : m === normMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (state.qMode === 'custom') {
      if (state.selectedEventId) {
        state.lastDropdownEventId = state.selectedEventId;
      }
      if (dropdownWrap) { dropdownWrap.hidden = true; dropdownWrap.style.display = 'none'; }
      if (defaultRow) { defaultRow.hidden = true; defaultRow.style.display = 'none'; }
      if (drawer) { drawer.hidden = true; drawer.style.display = 'none'; }
      if (customQWrap) { customQWrap.hidden = false; customQWrap.style.display = 'block'; }
      clearEvent();
      if (qEl) qEl.focus();
    } else {
      if (customQWrap) { customQWrap.hidden = true; customQWrap.style.display = 'none'; }
      if (dropdownWrap) { dropdownWrap.hidden = false; dropdownWrap.style.display = ''; }
      if (defaultRow) { defaultRow.hidden = false; defaultRow.style.display = 'block'; }
      if (drawer) { drawer.hidden = false; drawer.style.display = 'flex'; }
      const restoreId = (sel && sel.value && EVENTS_BY_ID[sel.value])
        ? sel.value
        : (state.lastDropdownEventId && EVENTS_BY_ID[state.lastDropdownEventId] ? state.lastDropdownEventId : DEFAULT_EVENT.id);
      if (!state.selectedEventId) {
        selectEvent(restoreId);
      } else {
        updateSelectedEvUI();
      }
    }
  }

  function selectEvent(id) {
    const ev = EVENTS_BY_ID[id];
    if (!ev) return false;
    state.selectedEventId = ev.id;
    state.lastDropdownEventId = ev.id;
    state.lastSampleQ = ev.sampleQ;
    updateSelectedEvUI();
    return true;
  }

  function clearEvent() {
    state.selectedEventId = null;
    state.lastSampleQ = '';
    updateSelectedEvUI();
  }

  function setGender(gender) {
    state.gender = ['nam', 'nu', 'chung'].includes(gender) ? gender : 'chung';
    updateSelectedEvUI();
  }

  function openResultTab(tabKey, shouldScroll) {
    const valid = ['km', 'lh', 'cd'].includes(tabKey) ? tabKey : 'km';
    state.activeResultTab = valid;
    if (typeof document === 'undefined') return;
    const out = byId('o');
    if (!out) return;
    out.querySelectorAll('.xq-method-tab').forEach((btn) => {
      const isAct = btn.getAttribute('data-xq-tab') === valid;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    out.querySelectorAll('.xq-method-pane').forEach((pane) => {
      const isAct = pane.getAttribute('data-xq-pane') === valid;
      pane.hidden = !isAct;
      pane.style.display = isAct ? 'block' : 'none';
    });
    if (shouldScroll) {
      const tabBar = out.querySelector('.xq-method-tabs');
      if (tabBar && typeof tabBar.scrollIntoView === 'function') {
        tabBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function renderOutput(res) {
    const out = byId('o');
    if (!out) return;
    const {
      method, tc, up, lo, mv, hu, hl, bu, bl, L, C,
      bsInfo, timeFormula, ts, hd, ev, q,
      resLH, resCD, resKM, pctLH, pctCD, pctKM, pctTotal, metaTotal,
      summaryConclusionHtml
    } = res;
    state.lastReading = res;

    const H = hx(hu, hl);
    const chuSvg = renderHexSvg(L, mv, hd.s, hd.ying);
    const hoSvg = renderHexSvg(H, 0, 0, 0);
    const bienSvg = renderHexSvg(C, mv, hd.bPal.s, ((hd.bPal.s + 2) % 6) + 1);

    const bsBlock = bsInfo
      ? `<div class="xq-formula-box">
          <b>🎲 Số Khởi Tâm (Bốc Số Tâm Linh):</b>
          <span class="xq-t">${escHtml(bsInfo.rawNumbers)}</span><br>
          <small>${bsInfo.formulaText}</small>
        </div>`
      : `<div class="xq-formula-box">
          <b>⏱ Lập Quẻ Theo Thời Gian:</b><br>
          <small>${timeFormula}</small>
        </div>`;

    const modeNotice = ev
      ? `<div class="xq-mode-notice"><b>🎯 Sự việc đang xem:</b> ${ev.icon} <b>${escHtml(ev.name)}</b> — Dụng Thần Lục Hào: <b>${escHtml(hd.dung)}</b> · Trụ cột Chu Dịch: <b>${escHtml(ev.ichingPillar)}</b>.</div>`
      : `<div class="xq-mode-notice"><b>🧭 Chế độ câu hỏi tự do:</b> Hệ thống áp dụng <b>Luận Tổng Quát</b> (Lục Hào xét Hào Thế + Hào Động + Nhật/Nguyệt; Chu Dịch xét <i>tong_quat &amp; thoi_van</i>; Khổng Minh xét Quẻ Động).</div>`;

    const daTyBadge = tc.isDaTy ? '<span class="xq-badge xq-wn"><b>Dạ Tý (23h):</b> Giữ Can Chi ngày hiện tại, Can giờ chuyển sang ngày kế</span>' : '';

    const summaryCard = `<div class="xq-card">
      <h2>${method === 'bs' ? '🎲 Kết Quả Quẻ Bốc Số Tâm Linh &amp; Đối Chiếu 3 Phương Pháp' : '⏱ Kết Quả Quẻ Theo Thời Gian &amp; Đối Chiếu 3 Phương Pháp'}</h2>
      <div class="xq-result-topbar">
        <button type="button" id="xq-toggle-setup" class="xq-btn-toggle-setup" aria-expanded="false" aria-controls="xq-setup-detail">▾ Hiện cách lập quẻ</button>
        <button type="button" id="xq-btn-copy" class="xq-btn-copy">📋 Sao chép bài luận</button>
      </div>
      <div id="xq-setup-detail" class="xq-setup-detail" hidden style="display:none">
        ${bsBlock}
        ${modeNotice}
        <p><b>Câu hỏi / Thắc mắc:</b> <span class="xq-t">${q ? escHtml(q) : '(Xem tổng quát vận thế hiện tại)'}</span><br>
        <b>Dương lịch:</b> ${tc.h}h00 ngày ${tc.d}/${tc.m}/${tc.y} &nbsp;|&nbsp; <b>Âm lịch:</b> Ngày ${tc.lu[0]} tháng ${tc.lu[1]} năm ${CA[tc.lunarYcan]} ${CH[tc.lunarYc]}<br>
        <b>Tứ Trụ (Tiết Khí):</b> Giờ <b>${CA[tc.hcan]} ${CH[tc.hc]}</b> · Ngày <b>${CA[tc.dcan]} ${CH[tc.dc]}</b> (${E[cE[tc.dc]]}) · Tháng <b>${CA[tc.mcan]} ${CH[tc.mc]}</b> (${E[cE[tc.mc]]}) · Năm <b>${CA[tc.ycan]} ${CH[tc.yc]}</b></p>
        <div>
          ${daTyBadge}
          <span class="xq-badge"><b>Tuần Không:</b> ${CH[hd.tk[0]]}, ${CH[hd.tk[1]]}</span>
          <span class="xq-badge"><b>Nguyệt Phá:</b> ${CH[hd.nguyetPha]}</span>
          <span class="xq-badge"><b>Quý Nhân:</b> ${CH[ts.qn[0]]}, ${CH[ts.qn[1]]}</span>
          <span class="xq-badge"><b>Lộc Tồn:</b> ${CH[ts.loc]}</span>
          <span class="xq-badge"><b>Dịch Mã:</b> ${CH[ts.ma]}</span>
          <span class="xq-badge"><b>Đào Hoa:</b> ${CH[ts.dao]}</span>
          <span class="xq-badge"><b>Hoa Cái:</b> ${CH[ts.hoa]}</span>
        </div>
      </div>

      <div class="xq-hex-hero-grid" aria-label="Biểu đồ 3 quẻ Chủ Hỗ Biến">
        <div class="xq-hex-card is-main">
          <div class="xq-hex-role">Quẻ Chủ (Khởi Điểm)</div>
          <div class="xq-hex-name">${escHtml(name(up, lo))}</div>
          ${chuSvg}
          <div class="xq-hex-meta">Thượng ${T[up]} · Hạ ${T[lo]} · Động Hào ${mv}</div>
        </div>
        <div class="xq-hex-card">
          <div class="xq-hex-role">Quẻ Hỗ (Trung Gian)</div>
          <div class="xq-hex-name">${escHtml(name(hu, hl))}</div>
          ${hoSvg}
          <div class="xq-hex-meta">Thượng ${T[hu]} · Hạ ${T[hl]}</div>
        </div>
        <div class="xq-hex-card">
          <div class="xq-hex-role">Quẻ Biến (Kết Cục)</div>
          <div class="xq-hex-name">${escHtml(name(bu, bl))}</div>
          ${bienSvg}
          <div class="xq-hex-meta">Thượng ${T[bu]} · Hạ ${T[bl]}</div>
        </div>
      </div>

      <div class="xq-verdict">
        <div class="xq-verdict-hd">
          <div><b class="xq-verdict-title">🏆 TỔNG HỢP 3 PHƯƠNG PHÁP · TỶ LỆ % THÀNH CÔNG / % THẤT BẠI</b></div>
          <div><span class="xq-score-pill ${metaTotal.bgCls}">Điểm Tổng: ${pctTotal.score}/10 · ${pctTotal.pctSuccess}%</span></div>
        </div>
        <div class="xq-pbar-split">
          <div class="xq-pbar-ok" style="width:${pctTotal.pctSuccess}%">${pctTotal.pctSuccess}% Thành Công</div>
          <div class="xq-pbar-ng" style="width:${pctTotal.pctFail}%">${pctTotal.pctFail}% Thất Bại</div>
        </div>
        <div class="xq-pbar-legend">
          <span class="xq-ok">✅ % Thành Công (${escHtml(metaTotal.sLbl)}): <b>${pctTotal.pctSuccess}%</b></span>
          <span class="xq-ng">⚠️ % Thất Bại (${escHtml(metaTotal.fLbl)}): <b>${pctTotal.pctFail}%</b></span>
        </div>
        <div class="xq-sum-grid">
          <div class="xq-sum-card is-primary">
            <small>1. Khổng Minh Thần Toán</small><br>
            <b class="${pctKM.pctSuccess >= 70 ? 'xq-ok' : pctKM.pctSuccess >= 50 ? 'xq-wn' : 'xq-ng'}">${pctKM.score}/10 (${pctKM.pctSuccess}%)</b>
          </div>
          <div class="xq-sum-card">
            <small>2. Lục Hào Cao Cấp</small><br>
            <b class="${pctLH.pctSuccess >= 70 ? 'xq-ok' : pctLH.pctSuccess >= 50 ? 'xq-wn' : 'xq-ng'}">${pctLH.score}/10 (${pctLH.pctSuccess}%)</b>
          </div>
          <div class="xq-sum-card">
            <small>3. Chu Dịch Nguyên Bản</small><br>
            <b class="${pctCD.pctSuccess >= 70 ? 'xq-ok' : pctCD.pctSuccess >= 50 ? 'xq-wn' : 'xq-ng'}">${pctCD.score}/10 (${pctCD.pctSuccess}%)</b>
          </div>
        </div>
        <div id="xq-summary-conclusion" class="xq-summary-conclusion xq-verdict-summary">
          ${summaryConclusionHtml || ''}
        </div>
      </div>
    </div>`;

    const tabsHtml = `<div class="xq-method-tabs" role="tablist" aria-label="Chọn phương pháp luận giải">
      <button type="button" id="xq-tab-btn-km" class="xq-method-tab active" role="tab" aria-selected="true" data-xq-tab="km">1. Khổng Minh Thần Toán (${pctKM.pctSuccess}%)</button>
      <button type="button" id="xq-tab-btn-lh" class="xq-method-tab" role="tab" aria-selected="false" data-xq-tab="lh">2. Lục Hào Cao Cấp (${pctLH.pctSuccess}%)</button>
      <button type="button" id="xq-tab-btn-cd" class="xq-method-tab" role="tab" aria-selected="false" data-xq-tab="cd">3. Chu Dịch Nguyên Bản (${pctCD.pctSuccess}%)</button>
    </div>
    <div class="xq-method-pane" data-xq-pane="km" style="display:block">${resKM.html}</div>
    <div class="xq-method-pane" data-xq-pane="lh" hidden style="display:none">${resLH.html}</div>
    <div class="xq-method-pane" data-xq-pane="cd" hidden style="display:none">${resCD.html}</div>`;

    out.innerHTML = summaryCard + tabsHtml;
    const setupToggleBtn = out.querySelector('#xq-toggle-setup');
    const setupDetailEl = out.querySelector('#xq-setup-detail');
    if (setupToggleBtn && setupDetailEl) {
      setupToggleBtn.addEventListener('click', () => {
        const isOpen = setupDetailEl.hidden || setupDetailEl.style.display === 'none';
        setupDetailEl.hidden = !isOpen;
        setupDetailEl.style.display = isOpen ? 'block' : 'none';
        setupToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        setupToggleBtn.textContent = isOpen ? '▴ Ẩn cách lập quẻ' : '▾ Hiện cách lập quẻ';
      });
    }
    const copyBtn = out.querySelector('#xq-btn-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => copyReadingToClipboard(copyBtn, res));
    }
    out.querySelectorAll('.xq-method-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        openResultTab(btn.getAttribute('data-xq-tab'), true);
      });
    });
    openResultTab('km', false);
  }

  function go() {
    const t = readTimeInputs();
    if (!isValidTimeInputs(t)) {
      if (typeof alert === 'function') alert('Vui lòng nhập đầy đủ Giờ (0–23), Ngày, Tháng, Năm Dương lịch hợp lệ.');
      return null;
    }

    const n1El = byId('bs-n1');
    const qEl = byId('q');

    // Chế độ Bốc Số Tâm Linh bắt buộc người dùng tĩnh tâm tự nhập dãy số khởi tâm > 0 (không tự sinh số)
    if (state.method === 'bs') {
      const rawN1 = String(n1El ? n1El.value : '').replace(/\s+/g, '');
      if (!rawN1 || !/^\d+$/.test(rawN1) || BigInt(rawN1) <= 0n) {
        if (n1El && typeof n1El.focus === 'function') n1El.focus();
        if (typeof alert === 'function') alert(BOC_SO_EMPTY_MSG);
        if (n1El && typeof n1El.focus === 'function') n1El.focus();
        return null;
      }
    }

    const activeEvId = state.qMode === 'custom' ? null : (state.selectedEventId || DEFAULT_EVENT.id);
    const activeEv = activeEvId ? EVENTS_BY_ID[activeEvId] : null;
    const effectiveQ = state.qMode === 'custom' ? (qEl ? qEl.value : '') : (activeEv ? activeEv.sampleQ : '');

    const res = computeFullReading({
      method: state.method,
      h: t.h,
      d: t.d,
      m: t.m,
      y: t.y,
      bsNums: {
        n1: n1El ? n1El.value : ''
      },
      eventId: activeEvId,
      gender: state.gender,
      q: effectiveQ
    });

    if (res.error) {
      if (state.method === 'bs' && n1El && typeof n1El.focus === 'function') n1El.focus();
      if (typeof alert === 'function') alert(res.error);
      if (state.method === 'bs' && n1El && typeof n1El.focus === 'function') n1El.focus();
      return null;
    }

    renderOutput(res);
    const out = byId('o');
    if (out && typeof out.scrollIntoView === 'function') {
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return res;
  }

  function bocSoTamLinh() {
    setMethod('bs');
    return go();
  }

  // ================= 13. KHỞI TẠO & BIND DOM #xq-app =================
  function initApp() {
    if (typeof document === 'undefined') return;
    if (!byId('xq-app')) return;

    getKhongMinhIndex();
    setNow();
    setMethod('bs');
    state.selectedEventId = DEFAULT_EVENT.id;
    state.lastDropdownEventId = DEFAULT_EVENT.id;
    renderEventDropdown();

    document.querySelectorAll('[data-xq-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMethod(btn.getAttribute('data-xq-method'));
      });
    });

    // Lọc gọn ký tự không phải chữ số và hỗ trợ nhấn Enter lập quẻ ngay trong ô #bs-n1
    const bsN1El = byId('bs-n1');
    if (bsN1El) {
      bsN1El.addEventListener('input', () => {
        const cleaned = bsN1El.value.replace(/\D+/g, '');
        if (bsN1El.value !== cleaned) {
          bsN1El.value = cleaned;
        }
      });
      bsN1El.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          go();
        }
      });
    }

    const nowBtn = byId('xq-btn-now');
    if (nowBtn) nowBtn.addEventListener('click', setNow);

    ['h', 'd', 'm', 'y'].forEach((id) => {
      const el = byId(id);
      if (el) el.addEventListener('input', updateTimePreview);
    });

    const evSelect = byId('xq-ev-select');
    if (evSelect) {
      evSelect.addEventListener('change', () => {
        selectEvent(evSelect.value || DEFAULT_EVENT.id);
      });
    }

    const genderBar = byId('xq-gender-bar');
    if (genderBar) {
      genderBar.querySelectorAll('.xq-gender-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          setGender(btn.getAttribute('data-gender') || 'chung');
        });
      });
    }

    document.querySelectorAll('[data-xq-qmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setQuestionMode(btn.getAttribute('data-xq-qmode'));
      });
    });
    // Mặc định vào trang là Tab ev30 với sự việc đầu tiên trên cùng (chung_thanh_cong)
    setQuestionMode('ev30');

    const goBtn = byId('xq-btn-go');
    if (goBtn) goBtn.addEventListener('click', () => go());
  }

  const api = {
    setMethod,
    setQuestionMode,
    selectEvent,
    clearEvent,
    setGender,
    // Alias tương thích ngược
    selectEvent48: selectEvent,
    clearEvent48: clearEvent,
    openResultTab,
    go,
    bocSoTamLinh,
    setNow,
    DEFAULT_EVENT,
    EVENTS_30,
    EVENTS_48: EVENTS_30,
    // Helper nội bộ phục vụ kiểm thử đơn vị
    _computeFullReading: computeFullReading,
    _calcCombinedSuccessPct: calcCombinedSuccessPct,
    _evaluateLucHao: _evaluateLucHao,
    _analyzeLucHao: analyzeLucHao,
    _renderKhongMinh: renderKhongMinh,
    _getKhongMinhIndex: getKhongMinhIndex,
    _normTrig: normTrig,
    _calcTimeContext: calcTimeContext,
    _calcBocSoHex: calcBocSoHex,
    _calcTimeHex: calcTimeHex,
    _checkHexXungHop: checkHexXungHop,
    _lunar: lunar,
    _jdn: jdn
  };

  if (typeof window !== 'undefined') {
    window.__XQ = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
      } else {
        initApp();
      }
    }
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
