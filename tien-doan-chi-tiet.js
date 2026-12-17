/**
 * TỬ VI ĐỜI SỐNG - MODULE 10: TIEN DOAN CHI TIET (tien-doan-chi-tiet.js)
 * - Doc truc tiep window.TV_R (lang nghe 'tv:render' & hook luc boot), khong phu thuoc #tv-show-luu.
 * - Ho tro 2 che do: Xem Theo Nam Phai vs Xem Theo Buu Dinh.
 * - Tinh Sao Luu theo Can Chi Nam xem (~30+ sao bao gom Luu Tu Hoa, Luu Tuan/Triet).
 * - 5 bac Tam phuong tu huong: Toa thu, Xung chieu, Tam hop, Nhi hop, Luc hoi (bo Tiep giap).
 * - UI chi hien 1 cap (Y | M | D | H), menu luoi 12 thang / 29-30 ngay AL kem (... DL) / 12 gio.
 * - Tu chen CSS (.tdct-*), tu mount vao <div id="tdct-wrap"></div>, responsive 375px / 768px / 1280px.
 */
(function () {
  'use strict';

  if (typeof window !== 'undefined' && window.__TDCT_LOADED) return;
  if (typeof window !== 'undefined') window.__TDCT_LOADED = true;

  // ===== 1. HANG SO CO BAN & BANG SAO =====
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const GIO_RANGE = [
    '23:00-00:59', '01:00-02:59', '03:00-04:59', '05:00-06:59',
    '07:00-08:59', '09:00-10:59', '11:00-12:59', '13:00-14:59',
    '15:00-16:59', '17:00-18:59', '19:00-20:59', '21:00-22:59'
  ];
  const BT = ['Hãm', 'Bình', 'Đắc', 'Vượng', 'Miếu'];
  // 5 bac Tam phuong tu huong moi (bo Tiep giap)
  const LN = ['', 'Tọa thủ', 'Xung chiếu', 'Tam hợp', 'Nhị hợp', 'Lục hội (Lục hại)'];
  const TIER_WEIGHT = [0, 5, 4, 3, 2, 1];
  const A6 = ['Mệnh', 'Thiên Di', 'Tài Bạch', 'Quan Lộc', 'Tật Ách', 'Phúc Đức'];

  const CY = {
    'Mệnh': 'bản thân, tính cách, suy nghĩ',
    'Phụ Mẫu': 'cha mẹ, cấp trên, giấy tờ',
    'Phúc Đức': 'phúc phần, họ hàng, đời sống tinh thần',
    'Điền Trạch': 'nhà đất, cửa hàng, tài sản, chỗ ở',
    'Quan Lộc': 'công việc, sự nghiệp, học vấn',
    'Nô Bộc': 'bạn bè, nhân viên, khách hàng, người yêu',
    'Thiên Di': 'việc đi ra ngoài, xuất hành, xã hội',
    'Tật Ách': 'sức khỏe, cơ thể, bệnh tật',
    'Tài Bạch': 'tiền bạc, thu chi, chuyện kiếm tiền',
    'Tử Tức': 'con cái, học trò, thú cưng',
    'Phu Thê': 'vợ/chồng, người bạn đời',
    'Huynh Đệ': 'anh chị em, bạn thân'
  };

  // Do sang 14 Chinh tinh theo 12 cung (Ty=0 .. Hoi=11)
  const BR = {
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

  // Diem cat / hung goc (ke thua TKT) & bo sung diem phu tinh cho Sao Luu
  const GOOD = {
    'Hóa Lộc': 3, 'Hóa Quyền': 2, 'Hóa Khoa': 2, 'Lộc Tồn': 2,
    'Thiên Khôi': 2, 'Thiên Việt': 2, 'Tả Phụ': 1, 'Hữu Bật': 1,
    'Văn Xương': 1, 'Văn Khúc': 1, 'Ân Quang': 1, 'Thiên Quý': 1,
    'Tam Thai': 1, 'Bát Tọa': 1, 'Tràng Sinh': 1, 'Đế Vượng': 1,
    'Thanh Long': 1, 'Thiên Quan': 1, 'Thiên Phúc': 1, 'Quốc Ấn': 1,
    'Tướng Quân': 1, 'Thiên Đức': 1, 'Nguyệt Đức': 1, 'Phúc Đức': 1,
    'Long Đức': 1
  };
  const BAD = {
    'Hóa Kỵ': -3, 'Kình Dương': -3, 'Đà La': -3, 'Hỏa Tinh': -2, 'Linh Tinh': -2,
    'Địa Không': -3, 'Địa Kiếp': -3, 'Thiên Hình': -2, 'Đại Hao': -1, 'Tiểu Hao': -1,
    'Tang Môn': -2, 'Bạch Hổ': -2, 'Thiên Khốc': -1, 'Thiên Hư': -1,
    'Phục Binh': -1, 'Cô Thần': -1, 'Quả Tú': -1, 'Thiên Không': -2,
    'Kiếp Sát': -2, 'Tuế Phá': -1, 'Thiên Thương': -1, 'Thiên Sứ': -1
  };
  const LUU_EXTRA = {
    'Thiên Mã': 1.2, 'Đào Hoa': 0.8, 'Hồng Loan': 1, 'Thiên Hỷ': 1,
    'Hỷ Thần': 0.8, 'Tấu Thư': 0.8, 'Long Trì': 0.8, 'Phượng Các': 0.8,
    'Đường Phù': 0.5, 'Lưu Hà': -1, 'Bệnh Phù': -1, 'Quan Phủ': -0.8,
    'Quan Phù': -0.8, 'Tử Phù': -0.6, 'Điếu Khách': -0.8, 'Tuần': -0.6, 'Triệt': -0.6
  };

  // Bang Tu Hoa Pho Thong & Luong Phai (cho an Luu Tu Hoa)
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

  // ===== 2. BO QUY TAC GHEP SAO (KE THUA TKT + QUY TAC SAO LUU CHUYEN SAU) =====
  const RL = [
    ['Song Hao', 'Đại Hao+Tiểu Hao', 'Sự vận động tiền bạc: có người chuyển khoản cho mình hoặc mình chuyển khoản đi, ra ngân hàng rút/nộp tiền, mua sắm thu chi.', 'n'],
    ['Hao Lộc', 'Đại Hao|Tiểu Hao+Hóa Lộc', 'Có lộc buôn bán, nhận chuyển khoản hoặc chi tiêu mua sắm món đồ giá trị, đóng tiền, giao dịch tài chính.', 'n'],
    ['Hao Quyền Lộc', 'Đại Hao|Tiểu Hao+Hóa Quyền+Hóa Lộc', 'Được quyền chủ động chi tiền lớn, mở tiệm/mở việc làm ăn, làm chủ tài chính.', 'g'],
    ['Hao Khoa (Mua sách vở, học tập)', 'Đại Hao|Tiểu Hao+Hóa Khoa', 'Tốn tiền mua sách vở, đóng học phí, mua khóa học hoặc nghiên cứu một ngành nghề/công thức mới.', 'g'],
    ['Hao Quang Quý', 'Đại Hao|Tiểu Hao+Ân Quang+Thiên Quý', 'Làm từ thiện, bố thí, mua quà biếu tặng người thân bạn bè (cho đi sẽ nhận lại nhiều hơn).', 'g'],
    ['Hao Lộc Quang Quý', 'Đại Hao|Tiểu Hao+Hóa Lộc+Ân Quang|Thiên Quý', 'Đi xem tử vi, xem bói, lễ chùa, mua đồ thờ cúng, tượng Phật, nhang đèn hoặc làm việc thiện.', 'g'],
    ['Hao Lộc Tấu', 'Đại Hao|Tiểu Hao+Hóa Lộc+Tấu Thư', 'Đi ăn đám cưới, dự tiệc, liên hoan, sinh nhật, ca hát.', 'g'],
    ['Hao Kỵ (Hóa chất, mỹ phẩm, cafe)', 'Đại Hao|Tiểu Hao+Hóa Kỵ', 'Chi tiền mua cafe, nước hoa, sáp tóc, mỹ phẩm, dầu gội, kem đánh răng, thuốc y tế, nhớt xe, xà bông hoặc phân bón, hóa chất, đi siêu thị/tạp hóa.', 'n'],
    ['Hao Trù (Ăn uống, ẩm thực)', 'Đại Hao|Tiểu Hao+Thiên Trù', 'Tốn tiền đi ăn sáng, ăn nhậu, thưởng thức đồ ăn thức uống ngon.', 'n'],
    ['Hao Phục Trù', 'Đại Hao|Tiểu Hao+Phục Binh+Thiên Trù', 'Đi ăn uống dễ bị gài trả tiền hoặc bất ngờ phải bao người khác ăn nhậu.', 'b'],
    ['Hao Không', 'Đại Hao|Tiểu Hao+Thiên Không', 'Bán đi một món đồ/tài sản hoặc tiêu khoản tiền lớn để lại khoảng trống, dễ hao tài vô cớ.', 'b'],
    ['Hao Không Lộc', 'Đại Hao|Tiểu Hao+Thiên Không+Hóa Lộc', 'Cách hao tài mạnh: tiền vừa vào tay đã dễ trôi đi, chi tiêu lớn.', 'b'],
    ['Hao Không Kiếp', 'Đại Hao+Tiểu Hao+Địa Không+Địa Kiếp', 'Không Kiếp hội Song Hao: nếu tụ thêm Lục sát (Kình/Đà/Hỏa/Linh) thì mới xấu (biến động hao tán); thêm Hóa Kỵ/Thiên Hình là xấu nhất, tuyệt đối tránh làm ăn liều lĩnh, lách luật.', 'b'],
    ['Hao Khốc Hư (Sửa xe, sửa đồ)', 'Đại Hao|Tiểu Hao+Thiên Khốc|Thiên Hư', 'Tốn tiền sửa xe, vá xe, thay lốp, hoặc sửa điện, ống nước, đồ đạc trong nhà bị hư hỏng.', 'b'],
    ['Hao Lộc Khốc Hư', 'Đại Hao|Tiểu Hao+Hóa Lộc+Thiên Khốc|Thiên Hư', 'Hao tiền cho việc sửa chữa xe cộ (thủng lốp, hư xe) hoặc sửa chữa thiết bị, nhà cửa.', 'b'],
    ['Hao Lộc Xương Khúc (Mua đồ công nghệ/Tạp hóa)', 'Đại Hao|Tiểu Hao+Hóa Lộc+Văn Xương|Văn Khúc', 'Tốn tiền mua điện thoại, máy tính bảng, laptop, đồ công nghệ hoặc kinh doanh tạp hóa, mỹ nghệ.', 'n'],
    ['Hao Văn Tinh', 'Đại Hao|Tiểu Hao+Văn Tinh|Lưu Niên Văn Tinh', 'Mua bán sách vở, giấy tờ, in ấn, photocopy.', 'n'],
    ['Hao Lộc Phong Cáo', 'Đại Hao|Tiểu Hao+Hóa Lộc+Phong Cáo', 'Đóng tiền học phí, lệ phí thi bằng lái, chứng chỉ hoặc làm giấy tờ, in thiệp.', 'n'],
    ['Hao Đào Hồng (Shipper giao hàng, mua sắm)', 'Đại Hao|Tiểu Hao+Đào Hoa|Hồng Loan', 'Mua sắm quần áo đẹp, giày dép, túi xách, ví da; dễ có Shipper gọi điện giao hàng đặt trên mạng.', 'g'],
    ['Hao Tướng Đào', 'Đại Hao|Tiểu Hao+Thiên Tướng+Đào Hoa', 'Mua sắm quần áo đẹp, trang phục, chăm chút ngoại hình.', 'g'],
    ['Hao Mã (Di chuyển, chuyển nhà, du lịch)', 'Đại Hao|Tiểu Hao+Thiên Mã', 'Đi lại nhiều, du lịch, công tác; khi kích hoạt trục Điền Trạch hoặc vận chuyển dịch thường ứng vào việc chuyển nhà, đổi chỗ ở hay xuất ngoại.', 'n'],
    ['Hao Mã Quyền', 'Đại Hao|Tiểu Hao+Thiên Mã+Hóa Quyền', 'Có quyền thay đổi công việc, chuyển chỗ ở, mua xe hoặc làm chủ phương tiện đi lại.', 'g'],
    ['Hao Lộc Mã Sinh', 'Đại Hao|Tiểu Hao+Hóa Lộc+Thiên Mã+Tràng Sinh', 'Bộ sao kinh doanh đắt khách: đi lại giao thương nhiều, nhiều cơ hội hợp tác kiếm tiền.', 'g'],
    ['Hao Tham Trù', 'Đại Hao|Tiểu Hao+Tham Lang+Thiên Trù', 'Nổi hứng đi ăn hàng quán, mở tiệc hoặc hùn vốn mở quán ăn, quán cafe.', 'n'],
    ['Lục Bại Tinh', 'Đại Hao|Tiểu Hao+Tang Môn+Bạch Hổ', 'Gặp chuyện hao hụt, trục trặc trong làm ăn kinh doanh hoặc sức khỏe; nên cẩn trọng tiền bạc.', 'b'],
    ['Tam Hóa Liên Châu', 'Hóa Lộc+Hóa Quyền+Hóa Khoa', 'Ba sao tốt Lộc - Quyền - Khoa cùng hội chiếu: công việc, tài lộc và danh tiếng đều hanh thông.', 'g'],
    ['Song Lộc', 'Lộc Tồn+Hóa Lộc', 'Tiền tài nhân đôi, thu nhập dồi dào, thuận lợi về tài chính.', 'g'],
    ['Vượng Lộc', 'Đế Vượng+Hóa Lộc', 'Đế Vượng kích Hóa Lộc bùng phát: tài lộc vượng mạnh, buôn bán đắt hàng.', 'g'],
    ['Khoa Khôi Việt', 'Hóa Khoa+Thiên Khôi|Thiên Việt', 'Thông minh, học hành sáng suốt, nghiên cứu Tử Vi - học thuật rất nhanh ngộ.', 'g'],
    ['Khôi Việt Quang Quý', 'Thiên Khôi|Thiên Việt+Ân Quang|Thiên Quý', 'Đi đâu cũng dễ gặp quý nhân chỉ đường và giúp đỡ.', 'g'],
    ['Quyền Khôi Dương', 'Thái Dương+Hóa Quyền+Thiên Khôi|Thiên Việt', 'Công danh sáng sủa, có quyền học thêm ngoại ngữ, kỹ năng mới hoặc đứng lớp giảng dạy.', 'g'],
    ['Khôi Việt Hao Mã', 'Thiên Khôi|Thiên Việt+Đại Hao|Tiểu Hao+Thiên Mã', 'Có cơ hội đi xa, xuất ngoại hoặc giao dịch với phương xa.', 'g'],
    ['Cơ Lương (Gặp Thầy tốt, Quý nhân)', 'Thiên Cơ+Thiên Lương', 'Gặp thầy giáo giỏi, bậc trí thức hoặc quý nhân chỉ dẫn; thuận lợi học hỏi.', 'g'],
    ['Cơ Lương Khoa', 'Thiên Cơ+Thiên Lương+Hóa Khoa', 'Ham thích học hỏi, nghiên cứu sâu, học đâu hiểu đó, gặp thầy giỏi.', 'g'],
    ['Dương Cự (Đọc sách, lời hay ý đẹp)', 'Thái Dương+Cự Môn', 'Được nghe lời hay ý đẹp, thuyết trình tốt, hoặc ra nhà sách/thư viện mua sách, tra cứu tài liệu trên mạng.', 'g'],
    ['Hao Lộc Dương Cự', 'Đại Hao|Tiểu Hao+Hóa Lộc+Thái Dương+Cự Môn', 'Tốn tiền mua sách vở, tài liệu kiến thức hoặc nhận sách đặt mua qua mạng.', 'g'],
    ['Tướng Ấn', 'Tướng Quân+Quốc Ấn', 'Công việc thuận lợi, có quyết định thăng cấp, cầm con dấu hoặc ký kết giấy tờ quan trọng.', 'g'],
    ['Phong Tấu Quyền', 'Phong Cáo+Tấu Thư+Hóa Quyền', 'Ký kết giấy tờ, viết thiệp, nhận bằng cấp hoặc công bố quyết định.', 'g'],
    ['Quyền Tấu', 'Hóa Quyền+Tấu Thư', 'Có quyền nói ra điều ấp ủ, thuyết trình, phát biểu có trọng lượng.', 'g'],
    ['Mã Tràng Sinh (Thanh Vân Đắc Lộ)', 'Thiên Mã+Tràng Sinh', 'Ngựa chạy ra bãi cỏ lớn: buôn bán đắt khách, cơ hội làm ăn phát tài mở rộng.', 'g'],
    ['Tấu Hỷ', 'Tấu Thư+Thiên Hỷ', 'Có tin vui, dự tiệc mừng, đám cưới, ca hát văn nghệ.', 'g'],
    ['Song Hỷ Lâm Môn', 'Tấu Thư+Thiên Hỷ+Hỷ Thần', 'Niềm vui nhân đôi, hỷ sự, tiệc tùng, cưới hỏi.', 'g'],
    ['Tứ Đức', 'Phúc Đức+Thiên Đức+Nguyệt Đức+Long Đức', 'Tâm tính hiền hòa, được phúc đức che chở, gặp dữ hóa lành.', 'g'],
    ['Vũ Tham Hao Lộc', 'Vũ Khúc+Tham Lang+Tiểu Hao|Đại Hao+Hóa Lộc', 'Đầu óc nhạy bén kinh doanh, giao dịch ngân hàng, buôn bán tài chính.', 'g'],
    ['Lộc Kình', 'Hóa Lộc+Kình Dương', 'Kiếm được tiền nhưng phải bỏ công sức vất vả, bươn chải.', 'n'],
    ['Kình Tử', 'Kình Dương+Tử', 'Làm việc vất vả, nhọc sức, cần giữ gìn sức khỏe.', 'b'],
    ['Phục Lộc (Mượn tiền / Mất tiền bất ngờ)', 'Phục Binh+Hóa Lộc', 'Cẩn thận có người hỏi mượn tiền khó đòi, hoặc chi khoản tiền bất ngờ ngoài dự tính.', 'b'],
    ['Phục Đào Hồng', 'Phục Binh+Đào Hoa|Hồng Loan', 'Có người để ý, tương tư hoặc phát sinh chuyện tình cảm bất ngờ.', 'n'],
    ['Thai Đào Hồng Phục', 'Thai+Đào Hoa|Hồng Loan+Phục Binh', 'Cẩn thận chuyện tình cảm nam nữ vượt giới hạn, dễ vướng rắc rối.', 'b'],
    ['Hồng Không Cô Quả', 'Hồng Loan+Thiên Không+Cô Thần+Quả Tú', 'Tâm trạng dễ trầm lắng, thích yên tĩnh một mình, ngộ đạo hoặc suy tư nội tâm.', 'n'],
    ['Đào Hồng', 'Hồng Loan+Đào Hoa', 'Chưng diện đẹp đẽ, có duyên ăn nói, thu hút người đối diện.', 'g'],
    ['Đào Không (Lên đồi núi, Đà Lạt)', 'Đào Hoa+Thiên Không', 'Thích hợp đi những nơi cao ráo, đồi núi mây trắng (như Đà Lạt) hoặc không gian tĩnh lặng.', 'g'],
    ['Dương Không', 'Thái Dương+Thiên Không', 'Đầu óc sáng suốt, dễ giác ngộ sâu sắc về triết lý, tâm linh, học thuật.', 'g'],
    ['Tả Hữu', 'Tả Phụ+Hữu Bật', 'Có thêm bạn bè, đồng nghiệp, người đồng hành phụ giúp trong công việc.', 'g'],
    ['Hình Phi (Đi cắt tóc)', 'Thiên Hình+Phi Liêm', 'Thiên Hình là kéo, Phi Liêm là tóc: thời điểm này rất hay đi cắt tóc, làm tóc, tỉa tót.', 'n'],
    ['Y Diêu (Tâm linh, thuốc men)', 'Thiên Y+Thiên Diêu', 'Hay lui tới nơi tâm linh, xem bói, hoặc mua thuốc men chăm sóc sức khỏe.', 'n'],
    ['Bác Sĩ Lộc Khoa (Khám sức khỏe)', 'Bác Sĩ+Lộc Tồn+Hóa Khoa|Thái Dương', 'Đi khám sức khỏe, gặp bác sĩ tư vấn hoặc mua thuốc bổ.', 'n'],
    ['Kình Khoa', 'Kình Dương+Hóa Khoa', 'Có việc gặp bác sĩ chuyên khoa, tiểu phẫu hoặc xử lý kỹ thuật.', 'n'],
    ['Âm Không', 'Thái Âm+Địa Không', 'Chú ý giữ gìn sức khỏe (nhất là gan, mắt) hoặc tránh làm việc quá sức, tránh thiếu sót kế hoạch.', 'b'],
    ['Kình Đà', 'Kình Dương+Đà La', 'Công việc dễ gặp cản trở, nóng nảy, đi lại chú ý va quẹt xe cộ, dao kéo kim loại.', 'b'],
    ['Hình Không (Cẩn thận xe cộ)', 'Thiên Hình+Địa Không', 'Ra đường cần chạy xe chậm rãi, cẩn thận té ngã, va chạm hoặc phạt giao thông.', 'b'],
    ['Tuế Phục Quyền (Chú ý pháp luật/giao thông)', 'Thái Tuế+Phục Binh+Hóa Quyền', 'Ra đường chú ý chấp hành luật giao thông (dễ gặp CSGT) hoặc làm việc với người có chức quyền.', 'b'],
    ['Linh Không', 'Linh Tinh+Địa Không', 'Nhiều việc vụn vặt, ồn ào, thị phi dồn dập làm phiền lòng.', 'b'],
    ['Linh Tấu (Hàng xóm ồn ào, karaoke)', 'Linh Tinh+Tấu Thư', 'Xung quanh hoặc hàng xóm dễ có tiếng hát karaoke, nhạc lớn hoặc sửa chữa gây ồn ào.', 'n'],
    ['Linh Kiếp Phục', 'Linh Tinh+Địa Kiếp+Phục Binh', 'Bộ sao cảnh báo rủi ro bất ngờ: không nên đi xa hoặc làm việc mạo hiểm.', 'b'],
    ['Cự Không (Thị phi, tranh luận)', 'Cự Môn+Địa Không', 'Dễ xảy ra tranh cãi, bất đồng quan điểm; nên giữ lời ăn tiếng nói hòa nhã.', 'b'],
    ['Cự Không Phù', 'Cự Môn+Địa Không+Quan Phù', 'Tránh tranh chấp giấy tờ, hợp đồng kẻo dẫn tới kiện tụng phiền phức.', 'b'],
    ['Liêm Kình Hổ Kỵ', 'Liêm Trinh+Kình Dương+Bạch Hổ+Hóa Kỵ', 'Tứ đại lão tà: tuyệt đối tránh tranh chấp tiền bạc, kiện tụng pháp luật.', 'b'],
    ['Cơ Tang Quả', 'Thiên Cơ+Tang Môn+Quả Tú', 'Tâm trạng dễ buồn phiền, lo âu chuyện gia đạo hoặc có tin buồn từ xa.', 'b'],
    ['Tuế Khốc Hư (Đồ đạc trục trặc, nhầm giấy tờ)', 'Tuế Phá+Thiên Khốc+Thiên Hư', 'Làm việc dễ hư bột hư đường (nấu ăn/làm bánh dễ hỏng, đồ đạc trục trặc, giấy tờ dễ nhầm lẫn).', 'b'],
    ['Tuế Khốc Hư Linh (Sửa nhà, đục đẽo)', 'Tuế Phá+Thiên Khốc|Thiên Hư+Linh Tinh', 'Khi ứng vào trục Điền Trạch là đập phá, sửa chữa, đục đẽo nâng cấp nhà cửa; tại trục Tử Tức là trẻ nhỏ dễ quấy khóc, rôm sảy.', 'n'],
    ['Mã gặp Tuần/Triệt', 'Thiên Mã+Tuần|Triệt', 'Đi lại dễ mệt mỏi, cảm thấy bồn chồn mất phương hướng hoặc muốn thay đổi công việc.', 'b'],
    ['Mã Tuần Đà Kỵ', 'Thiên Mã+Tuần|Triệt+Đà La+Hóa Kỵ', 'Công việc dễ trì trệ, chán nản; nên kiên nhẫn chờ qua hạn.', 'b'],
    ['Tang Đà Mã Kỵ', 'Tang Môn+Đà La+Thiên Mã+Hóa Kỵ', 'Nhiều việc lo nghĩ, đi lại vất vả; nên tĩnh tâm và hạn chế xuất hành xa.', 'b'],
    ['Đà Quang Quý (Nhạy cảm tâm linh, mộng mị)', 'Đà La+Ân Quang+Thiên Quý', 'Trực giác tâm linh mạnh, ban đêm dễ nằm mơ, mộng mị.', 'n'],
    ['Hồng Quả Kiếp', 'Hồng Loan+Quả Tú+Địa Kiếp', 'Hạn chế đi khuya một mình nơi vắng vẻ; đêm ngủ dễ mộng mị.', 'b'],
    ['Hà Kỵ (Cẩn thận sông nước)', 'Lưu Hà+Hóa Kỵ', 'Cẩn thận khi đi gần sông nước, mưa ngập hoặc nguồn nước ô nhiễm.', 'b'],
    ['Tham Kỵ Riêu', 'Tham Lang+Hóa Kỵ+Thiên Diêu|Thiên Y', 'Tham Kỵ phùng Riêu: hạn chế bơi lội, đi sông suối ao hồ.', 'b'],
    ['Cơ Hỏa Phá Mộ', 'Thiên Cơ+Hỏa Tinh+Tuế Phá+Mộ', 'Chú ý an toàn điện lửa, chống sét trong nhà cửa.', 'b'],
    ['Khốc Hư', 'Thiên Khốc+Thiên Hư', 'Đồ đạc dễ hỏng vặt; cơ thể dễ nhạy cảm, viêm mũi, dị ứng thời tiết/thức ăn.', 'b'],
    ['Hình Quyền', 'Thiên Hình+Hóa Quyền', 'Tính cách thẳng thắn, nguyên tắc, cái tôi cao, quyết đoán.', 'n']
  ].map(a => ({ n: a[0], s: a[1].split('+'), m: a[2], t: a[3], isLuuRule: false }));

  // Quy tac ghep Sao Luu chuyen sau (chi kich hoat o C, D, E, F)
  const LUU_RL = [
    ['Lưu Thái Tuế trùng Thái Tuế gốc (Tuế Hạn Trùng Phùng)', 'L.Thái Tuế+Thái Tuế', 'Lưu Thái Tuế gặp Thái Tuế gốc: năm/vận bản lề mang tính bước ngoặt, đứng ra gánh vác việc lớn, làm việc chính danh.', 'n'],
    ['Lưu Thái Tuế gặp Tuế Phá / Kình Đà (Xung khắc quan điểm)', 'L.Thái Tuế+Tuế Phá|Kình Dương|Đà La|L.Kình Dương|L.Đà La', 'Lưu Thái Tuế hội Tuế Phá hoặc Kình Đà: dễ nảy sinh bất đồng, tranh luận gay gắt, cần chú ý tuân thủ quy định và pháp lý.', 'b'],
    ['Song Tang Hổ hội (Lưu Tang / Lưu Bạch Hổ gặp Tang Hổ gốc)', 'L.Tang Môn|L.Bạch Hổ+Tang Môn|Bạch Hổ', 'Tang Môn / Bạch Hổ lưu niên kích hoạt Tang Hổ gốc: dễ có chuyện lo buồn gia đạo, sức khỏe suy giảm hoặc áp lực tinh thần nặng.', 'b'],
    ['Lưu Tang Hổ hội Khốc Hư', 'L.Tang Môn|L.Bạch Hổ+Thiên Khốc|Thiên Hư|L.Thiên Khốc|L.Thiên Hư', 'Lưu Tang Hổ đi cùng Khốc Hư: dễ gặp chuyện phiền muộn, tin buồn, trục trặc xe cộ hoặc đồ đạc.', 'b'],
    ['Song Lộc Lưu Hội (Lưu Hóa Lộc + Lộc gốc / Lưu Lộc Tồn)', 'L.Hóa Lộc+Hóa Lộc|Lộc Tồn|L.Lộc Tồn', 'Lưu Hóa Lộc kích hoạt Lộc gốc hoặc Lưu Lộc Tồn: tài lộc bùng phát, có nguồn thu tăng thêm, ký kết hoặc buôn bán hanh thông.', 'g'],
    ['Lưu Lộc Mã Giao Trì (Lưu Lộc + Lưu Mã)', 'L.Lộc Tồn|L.Hóa Lộc+L.Thiên Mã|Thiên Mã', 'Lộc và Mã lưu niên hội chiếu: càng đi lại, giao dịch, mở rộng đối tác thì càng sinh tài lộc.', 'g'],
    ['Lưu Hóa Quyền hội Quyền / Tướng Ấn', 'L.Hóa Quyền+Hóa Quyền|Hóa Lộc|L.Hóa Lộc|Quốc Ấn|L.Quốc Ấn|Tướng Quân', 'Lưu Hóa Quyền tiếp sức: tăng uy tín cá nhân, được trao quyền chủ động, thuận lợi thăng tiến hoặc quyết định việc lớn.', 'g'],
    ['Lưu Hóa Khoa hội Khoa / Khôi Việt', 'L.Hóa Khoa+Hóa Khoa|Thiên Khôi|Thiên Việt|L.Thiên Khôi|L.Thiên Việt', 'Lưu Hóa Khoa hội quý tinh: sáng suốt trong học tập, thi cử, nghiên cứu; gặp hung có người nâng đỡ và cứu giải.', 'g'],
    ['Lưu Hóa Kỵ phá Lộc (L.Hóa Kỵ + Lộc Tồn / Hóa Lộc)', 'L.Hóa Kỵ+Hóa Lộc|Lộc Tồn|L.Lộc Tồn|L.Hóa Lộc', 'Lưu Hóa Kỵ xung phá tài tinh: tiền vào dễ kéo theo chi phí phát sinh, đề phòng hợp đồng mập mờ hoặc cho vay khó thu hồi.', 'b'],
    ['Song Kỵ Trùng Phùng (Lưu Hóa Kỵ + Hóa Kỵ gốc)', 'L.Hóa Kỵ+Hóa Kỵ', 'Hai Hóa Kỵ giao hội: dễ vướng thị phi lời nói, hiểu lầm, áp lực tâm lý hoặc sự cố giấy tờ; nên làm kỹ và giữ bình tĩnh.', 'b'],
    ['Lưu Hóa Kỵ hội Sát tinh (Kình / Đà / Hình / Không Kiếp)', 'L.Hóa Kỵ+Kình Dương|Đà La|Thiên Hình|Địa Không|Địa Kiếp|L.Kình Dương|L.Đà La', 'Lưu Kỵ gặp Sát tinh: cảnh báo va chạm giao thông, can thiệp dao kéo y khoa, tranh chấp hợp đồng hoặc tiểu nhân phá ngang.', 'b'],
    ['Lưu Kình Đà kích Sát (L.Kình / L.Đà + Kình Đà Hình Hỏa Linh)', 'L.Kình Dương|L.Đà La+Kình Dương|Đà La|Thiên Hình|Hỏa Tinh|Linh Tinh', 'Kình Đà lưu niên kích sát tinh gốc: dễ nóng vội, trở ngại tiến độ; đi lại và thao tác kim loại, máy móc cần thận trọng.', 'b'],
    ['Lưu Thiên Mã đắc thế (L.Thiên Mã + Tràng Sinh / Lộc)', 'L.Thiên Mã+Tràng Sinh|Hóa Lộc|L.Hóa Lộc', 'Lưu Thiên Mã gặp Tràng Sinh hoặc Hóa Lộc: xuất hành thuận lợi, mở rộng công việc, dễ có cơ hội thay đổi theo chiều hướng tốt.', 'g'],
    ['Lưu Thiên Mã gặp Tuần / Triệt (Mã Què Lưu Niên)', 'L.Thiên Mã+Tuần|Triệt|L.Tuần|L.Triệt', 'Lưu Thiên Mã bị Tuần hoặc Triệt án ngữ: kế hoạch di chuyển, chuyển việc dễ bị trì hoãn hoặc đổi hướng giữa chừng.', 'b'],
    ['Lưu Đào Hồng Hỷ sự (L.Đào / L.Hồng / L.Hỷ hội Đào Hồng Hỷ)', 'L.Đào Hoa|L.Hồng Loan|L.Thiên Hỷ+Đào Hoa|Hồng Loan|Thiên Hỷ|Hỷ Thần|L.Hỷ Thần', 'Sao hỷ lưu niên hội chiếu: nhân duyên nở rộ, dễ có tin vui cưới hỏi, tiệc tùng, giao tiếp thu hút hoặc mua sắm làm đẹp.', 'g'],
    ['Lưu Đào Hồng gặp Không Kiếp / Cô Quả / Kỵ', 'L.Đào Hoa|L.Hồng Loan+Địa Không|Địa Kiếp|Hóa Kỵ|L.Hóa Kỵ|Cô Thần|Quả Tú', 'Lưu Đào Hồng gặp hung/cô tinh: chuyện tình cảm dễ phát sinh hiểu lầm, trắc trở hoặc cảm giác cô đơn.', 'b'],
    ['Song Khôi Việt Lưu Niên (L.Khôi / L.Việt hội Quý nhân)', 'L.Thiên Khôi|L.Thiên Việt+Thiên Khôi|Thiên Việt|Ân Quang|Thiên Quý|Hóa Khoa', 'Quý nhân Khôi Việt lưu niên chiếu: đi đâu cũng dễ gặp người có vị thế nâng đỡ, mở lối lúc bế tắc.', 'g'],
    ['Lưu Tướng Ấn hội Khoa Quyền (L.Quốc Ấn / L.Tướng Quân)', 'L.Quốc Ấn|L.Tướng Quân+Quốc Ấn|Tướng Quân|Hóa Quyền|L.Hóa Quyền|Hóa Khoa', 'Lưu Tướng Ấn kích hoạt: thuận lợi ký kết văn bản, chứng chỉ, bổ nhiệm hoặc xử lý thủ tục hành chính.', 'g'],
    ['Lưu Song Hao vận động tài chính', 'L.Đại Hao|L.Tiểu Hao+Đại Hao|Tiểu Hao|Hóa Lộc|L.Hóa Lộc', 'Song Hao lưu niên hội tụ: dòng tiền luân chuyển nhanh, dễ có khoản chi mua sắm hoặc đầu tư lớn.', 'n'],
    ['Lưu Hà hội Kỵ / Kiếp Sát (Phòng sông nước)', 'L.Lưu Hà+Hóa Kỵ|L.Hóa Kỵ|Kiếp Sát|Thiên Hình', 'Lưu Hà gặp Kỵ Sát: lưu ý an toàn khi đi đường thủy, vùng mưa ngập hoặc giữ vệ sinh ăn uống.', 'b'],
    ['Song Khốc Hư Lưu Niên', 'L.Thiên Khốc|L.Thiên Hư+Thiên Khốc|Thiên Hư', 'Lưu Khốc Hư gặp Khốc Hư gốc: dễ hỏng hóc đồ gia dụng/xe cộ, nhầm lẫn giấy tờ hoặc nhạy cảm đường hô hấp.', 'b'],
    ['Lưu Tứ Đức / Long Phượng giải ách', 'L.Long Trì|L.Phượng Các|L.Thiên Đức|L.Nguyệt Đức+Long Trì|Phượng Các|Thiên Đức|Nguyệt Đức|Hóa Khoa|Hóa Lộc', 'Phúc tinh lưu niên hội tụ: giảm nhẹ hung họa, tâm tính an hòa, thuận lợi cho nhà cửa và danh tiếng.', 'g'],
    ['Lưu Cô Quả hội Cô Thần / Quả Tú', 'L.Cô Thần|L.Quả Tú+Cô Thần|Quả Tú|Thiên Không|Hồng Loan', 'Lưu Cô Quả: có xu hướng giữ tiền chặt, sống khép kín, suy tư sâu sắc nhưng dễ thấy cô độc.', 'n']
  ].map(a => ({ n: a[0], s: a[1].split('+'), m: a[2], t: a[3], isLuuRule: true }));

  const ALL_RULES = [...LUU_RL, ...RL];

  // Sao don le kich hoat o Ngay (E) & Gio (F)
  const SINGLE_TKT = [
    ['Thiên Mã', 'Di chuyển, lên xe, đón xe, chạy xe ra ngoài hoặc giao dịch đi lại.', 'n'],
    ['Thiên Đồng', 'Thay đổi, chỉnh sửa văn bản/nội dung, đổi kế hoạch hoặc ăn uống thư giãn.', 'n'],
    ['Hỏa Tinh', 'Tiếp xúc lửa nóng, nấu nướng, ăn đồ cay nóng hoặc thời tiết oi bức.', 'n'],
    ['Thiên Trù', 'Ăn sáng, ăn trưa, thưởng thức món ngon hoặc nấu ăn.', 'g'],
    ['Hóa Khoa', 'Đọc sách, tra cứu tài liệu, học hỏi kiến thức mới.', 'g'],
    ['Thái Dương', 'Lên mạng internet, YouTube nghiên cứu, làm việc trí óc hoặc giao tiếp rộng.', 'g'],
    ['Hóa Lộc', 'Có lộc ăn uống, nhận tiền hoặc chi tiêu mua sắm vui vẻ.', 'g'],
    ['Hóa Quyền', 'Tự quyết định công việc, điều hành hoặc thể hiện chính kiến riêng.', 'g'],
    ['Kình Dương', 'Dễ nóng vội, bực dọc; chú ý cẩn thận khi dùng dao kéo, đồ kim loại, xe cộ.', 'b'],
    ['Hóa Kỵ', 'Dễ có chút hiểu lầm, thị phi lời nói hoặc mua các mặt hàng hóa phẩm, cafe.', 'b'],
    ['Linh Tinh', 'Phát sinh những việc lặt vặt, linh tinh cần xử lý hoặc xung quanh hơi ồn ào.', 'n']
  ];

  // Ghi chu dac biet theo cung toa thu
  const CR = [
    ['Mệnh', 'Thiên Không', 'Mệnh có Thiên Không (sao năm): ưa thích học đạo, tĩnh tâm, giàu sự giác ngộ nhưng tiền bạc dễ tụ tán. (Lưu ý: trong Bửu Đình, sao giờ Địa Không được gọi là Thiên Không BĐ).', 'n'],
    ['Mệnh', 'Địa Kiếp', 'Mệnh có Địa Kiếp: thuở ban đầu lập thân vất vả, đổ mồ hôi mới bền; chỉ thực sự xấu khi tụ thêm Lục sát + Hao Bại và xấu nhất nếu thêm Kỵ/Hình.', 'n'],
    ['Tài Bạch', 'Địa Không', 'Tài Bạch có Địa Không (Bửu Đình gọi là Thiên Không BĐ): nếu đơn thuần (không Lục sát + Hao Bại và không Kỵ/Hình) thì ban đầu vất vả, tiền kiếm ra đổ mồ hôi mới bền; biết "Dụng" và quản lý dòng vốn tốt thì dễ vay ngân hàng / vay đầu tư — chưa hẳn là xấu.', 'n'],
    ['Tài Bạch', 'Địa Kiếp', 'Tài Bạch có Địa Kiếp: nếu đơn thuần (Tầng 1) là cách tự bươn chải và dễ vay vốn đầu tư, đổ mồ hôi mới bền; chỉ xấu khi hội Sát+Hao và xấu nhất khi thêm Kỵ/Hình.', 'n'],
    ['Điền Trạch', 'Địa Không', 'Điền Trạch có Địa Không (Bửu Đình gọi là Thiên Không BĐ): nếu đơn thuần (Tầng 1) biết "Dụng" sẽ dễ vay tiền ngân hàng mua nhà, mua đất (đòn bẩy BĐS); chỉ xấu khi hội thêm Lục sát + Hao Bại hay Kỵ/Hình.', 'n'],
    ['Điền Trạch', 'Địa Kiếp', 'Điền Trạch có Địa Kiếp: nếu đơn thuần (Tầng 1) thuở đầu gây dựng nhà đất vất vả nhưng biết Dụng đòn bẩy ngân hàng dễ vay mua nhà đất; tránh làm liều khi tụ Sát+Hao+Kỵ/Hình.', 'n'],
    ['Mệnh', 'Đà La', 'Mệnh có Đà La: thuở nhỏ (2–11 tuổi) nhạy cảm tâm linh, đôi khi hay giật mình hoặc nằm mơ.', 'n'],
    ['Mệnh', 'Thiên Quan', 'Mệnh có Thiên Quan: thích làm phúc, hiền lành, lương thiện.', 'g'],
    ['Mệnh', 'Hóa Kỵ', 'Mệnh có Hóa Kỵ: thẳng tính nên dễ dính thị phi, ghen ghét.', 'b'],
    ['Mệnh', 'Thiên Đồng', 'Mệnh có Thiên Đồng: tính tình hồn nhiên, trẻ trung, thích sự đổi mới.', 'n'],
    ['Mệnh', 'Thiên Mã', 'Thiên Mã nhập Mệnh: mẫn tiệp đa năng, nhanh nhẹn tháo vát, không chịu ngồi yên.', 'g'],
    ['Mệnh', 'Tràng Sinh', 'Mệnh có Tràng Sinh: có hậu về sau (tiền bần hậu phú).', 'g'],
    ['Mệnh', 'Hóa Khoa+Thiên Khôi', 'Mệnh có Khoa + Khôi: thông minh, học gì cũng nhanh hiểu.', 'g'],
    ['Mệnh', 'Thiên Hình+Hóa Quyền', 'Mệnh có Hình + Quyền: tính nguyên tắc, khắt khe, cái tôi và tự trọng cao.', 'n'],
    ['Mệnh', 'Thất Sát+Hoa Cái', 'Mệnh Thất Sát hội Hoa Cái: trầm tĩnh, sang trọng, giác quan thứ 6 nhạy bén.', 'g'],
    ['Thiên Di', 'Thiên Mã', 'Thiên Di có Thiên Mã: ra ngoài năng động, thích di chuyển, không thích ngồi yên một chỗ.', 'n'],
    ['Thiên Di', 'Địa Không', 'Địa Không ở Thiên Di: ra ngoài lập nghiệp giai đoạn đầu vất vả, đổ mồ hôi mới bền; nếu không tụ Lục sát + Hao Bại hay Kỵ/Hình thì chưa hẳn là xấu.', 'n'],
    ['Thiên Di', 'Tràng Sinh', 'Thiên Di có Tràng Sinh: ra ngoài có hậu về sau, không lo rơi vào bước đường cùng.', 'g'],
    ['Tật Ách', 'Hóa Khoa', 'Hóa Khoa ở Tật Ách: có sao giải bệnh, khi đau ốm dễ gặp thầy gặp thuốc tốt.', 'g'],
    ['Tật Ách', 'Phong Cáo', 'Phong Cáo ở Tật Ách: thích trưng bày bằng cấp, hình ảnh đẹp trong nhà.', 'n'],
    ['Tài Bạch', 'Tam Thai+Bát Tọa', 'Tài Bạch có Tam Thai + Bát Tọa: công việc và nguồn thu ổn định, xin việc dễ dàng.', 'g'],
    ['Phúc Đức', 'Thiên Lương', 'Phúc Đức có Thiên Lương: phúc ấm lớn, về già an nhàn thọ trường.', 'g'],
    ['Phúc Đức', 'Thiên Cơ+Hóa Khoa', 'Phúc Đức có Cơ + Khoa: ham học hỏi, có duyên gặp thầy giỏi.', 'g'],
    ['Điền Trạch', 'Tử Vi+Tràng Sinh', 'Điền Trạch có Tử Vi + Tràng Sinh: nhà cao cửa rộng, đất đai có hậu.', 'g'],
    ['Điền Trạch', 'Mộc Dục', 'Điền Trạch có Mộc Dục: xung quanh nhà thường có nhiều cây cối xanh mát.', 'g']
  ];

  // ===== 3. THUAT TOAN LICH AM - DUONG 2 CHIEU (JDN / S2L / L2S) =====
  const mod10 = n => ((n % 10) + 10) % 10;
  const m12 = n => ((n % 12) + 12) % 12;

  function jdn(d, m, y) {
    const a = Math.floor((14 - m) / 12), y2 = y + 4800 - a, m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  function jdn2date(jd) {
    const a = jd + 32044;
    const b = Math.floor((4 * a + 3) / 146097);
    const c = a - Math.floor((b * 146097) / 4);
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    return {
      d: e - Math.floor((153 * m + 2) / 5) + 1,
      m: m + 3 - 12 * Math.floor(m / 10),
      y: b * 100 + d - 4800 + Math.floor(m / 10)
    };
  }

  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180, S = Math.sin;
    let J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    J += 0.00033 * S((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const P = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    const C = (0.1734 - 0.000393 * T) * S(M * dr) + 0.0021 * S(2 * dr * M) - 0.4068 * S(P * dr) +
      0.0161 * S(dr * 2 * P) - 0.0004 * S(dr * 3 * P) + 0.0104 * S(dr * 2 * F) -
      0.0051 * S(dr * (M + P)) - 0.0074 * S(dr * (M - P)) + 0.0004 * S(dr * (2 * F + M)) -
      0.0004 * S(dr * (2 * F - M)) - 0.0006 * S(dr * (2 * F + P)) + 0.001 * S(dr * (2 * F - P)) +
      0.0005 * S(dr * (2 * P + M));
    const dt = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return J + C - dt;
  }

  function sunLong(j) {
    const T = (j - 2451545) / 36525, T2 = T * T, dr = Math.PI / 180;
    const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    const DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) +
      (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.029 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    L -= Math.PI * 2 * Math.floor(L / (Math.PI * 2));
    return Math.floor((L / Math.PI) * 6);
  }

  const TZ = 7;
  const nmd = k => Math.floor(newMoon(k) + 0.5 + TZ / 24);
  const sl = j => sunLong(j - 0.5 - TZ / 24);

  function lm11(y) {
    const k = Math.floor((jdn(31, 12, y) - 2415021) / 29.530588853);
    let n = nmd(k);
    if (sl(n) >= 9) n = nmd(k - 1);
    return n;
  }

  function leapOff(a) {
    const k = Math.floor((a - 2415021.076998695) / 29.530588853 + 0.5);
    let last, i = 1, arc = sl(nmd(k + i));
    do {
      last = arc;
      i++;
      arc = sl(nmd(k + i));
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function s2l(dd, mm, yy) {
    const dn = jdn(dd, mm, yy);
    const k = Math.floor((dn - 2415021.076998695) / 29.530588853);
    let ms = nmd(k + 1);
    if (ms > dn) ms = nmd(k);
    let a = lm11(yy), b = a, ly;
    if (a >= ms) { ly = yy; a = lm11(yy - 1); }
    else { ly = yy + 1; b = lm11(yy + 1); }
    const ld = dn - ms + 1;
    const diff = Math.floor((ms - a) / 29);
    let lmo = diff + 11, leap = 0;
    if (b - a > 365) {
      const lo = leapOff(a);
      if (diff >= lo) {
        lmo = diff + 10;
        if (diff === lo) leap = 1;
      }
    }
    if (lmo > 12) lmo -= 12;
    if (lmo >= 11 && diff < 4) ly -= 1;
    return { d: ld, m: lmo, y: ly, leap };
  }

  function l2s(ld, lm, ly, leap) {
    let a11, b11;
    if (lm < 11) { a11 = lm11(ly - 1); b11 = lm11(ly); }
    else { a11 = lm11(ly); b11 = lm11(ly + 1); }
    const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    let off = lm - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      const lo = leapOff(a11);
      const lM = lo <= 2 ? lo + 10 : lo - 2;
      if (leap && lm !== lM) return { d: 1, m: 1, y: ly };
      if (leap || off >= lo) off += 1;
    }
    const ms = nmd(k + off);
    return jdn2date(ms + ld - 1);
  }

  // Can Chi ngay theo Lich Van Nien chuan (01/01/2000 = Mau Ngo, 16/11/2026 = Giap Ngo)
  function getCanChiNgay(jd) {
    return { canIdx: mod10(jd + 9), chiIdx: m12(jd + 1) };
  }

  // Tinh danh sach ngay trong thang Am lich kem ngay Duong lich tuong ung (29 hoac 30 ngay)
  function getLunarMonthDays(lm, ly, leap) {
    const sd1 = l2s(1, lm, ly, leap ? 1 : 0);
    const j1 = jdn(sd1.d, sd1.m, sd1.y);
    const sd30 = jdn2date(j1 + 29);
    const L30 = s2l(sd30.d, sd30.m, sd30.y);
    const count = (L30.d === 30 && L30.m === lm && !!L30.leap === !!leap) ? 30 : 29;
    const days = [];
    for (let d = 1; d <= count; d++) {
      const jd = j1 + (d - 1);
      const sd = jdn2date(jd);
      const cc = getCanChiNgay(jd);
      days.push({
        ld: d,
        sd,
        jDay: jd,
        canNgayIdx: cc.canIdx,
        chiNgayIdx: cc.chiIdx
      });
    }
    return days;
  }

  // ===== 4. AN SAO LUU NAM XEM (KHONG PHU THUOC #tv-show-luu) =====
  const luuCache = {};
  function getLuuYear(R, lunarY) {
    const bang = (R.opts && R.opts.bang === 'pho') ? 'pho' : 'luong';
    const kvl = (R.opts && R.opts.kvlMode) ? 1 : 0;
    const nam = (R.opts && R.opts.gender !== undefined) ? R.opts.gender : (/Nữ/.test(R.amduong || '') ? 0 : 1);
    const sig = `${lunarY}|${nam}|${bang}|${kvl}|${R.menhChi || ''}`;
    if (luuCache[sig]) return luuCache[sig];

    const lyc = mod10(lunarY - 4), lyz = m12(lunarY - 4);
    const dir = ((lyc % 2 === 0) === (nam === 1)) ? 1 : -1;
    const LT = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
    const KV_DEF = [[1, 7], [0, 8], [11, 9], [9, 11], [1, 7], [0, 8], [1, 7], [6, 2], [3, 5], [3, 5]];
    const KV_TVVN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [5, 3], [5, 3]];
    const LH_DEF = [9, 10, 7, 8, 5, 6, 3, 4, 11, 2];
    const LH_TVVN = [9, 10, 7, 8, 5, 6, 8, 3, 11, 2];

    const kv = (kvl ? KV_TVVN : KV_DEF)[lyc];
    const lh = (kvl ? LH_TVVN : LH_DEF)[lyc];
    const llt = LT[lyc], grp = lyz % 4;
    const map = Array.from({ length: 12 }, () => []);
    const add = (i, n) => map[m12(i)].push(n);

    // Loc Ton, Kinh, Da, Quoc An, Duong Phu, Khoi, Viet, Luu Ha
    add(llt, 'Lộc Tồn'); add(llt + 1, 'Kình Dương'); add(llt - 1, 'Đà La');
    add(llt + 8, 'Quốc Ấn'); add(llt + 5, 'Đường Phù');
    add(kv[0], 'Thiên Khôi'); add(kv[1], 'Thiên Việt'); add(lh, 'Lưu Hà');

    // Vong 12 sao Luu Bac Si
    ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư',
      'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phù']
      .forEach((s, k) => add(llt + dir * k, s));

    // Vong 12 sao Luu Thai Tue
    ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phủ', 'Tử Phù',
      'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù']
      .forEach((s, k) => add(lyz + k, s));

    // Cac sao luu theo Chi & Tam hop
    add([2, 11, 8, 5][grp], 'Thiên Mã');
    add([9, 6, 3, 0][grp], 'Đào Hoa');
    add(3 - lyz, 'Hồng Loan'); add(9 - lyz, 'Thiên Hỷ');
    add(6 - lyz, 'Thiên Khốc'); add(6 + lyz, 'Thiên Hư');
    add(4 + lyz, 'Long Trì'); add(10 - lyz, 'Phượng Các');
    add(9 + lyz, 'Thiên Đức'); add(5 + lyz, 'Nguyệt Đức');
    add([2, 5, 8, 11][Math.floor(((lyz + 1) % 12) / 3)], 'Cô Thần');
    add([10, 1, 4, 7][Math.floor(((lyz + 1) % 12) / 3)], 'Quả Tú');

    // Luu Tu Hoa (dua theo chinh/phu tinh cua la so goc)
    const TB = bang === 'luong' ? TUHOA_LUONG : TUHOA_PHO;
    const thNames = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
    TB[lyc].forEach((st, k) => {
      const c = R.cells.find(x => (x.chinh || []).includes(st) || (x.phu || []).includes(st));
      if (c) add(c.idx, thNames[k]);
    });

    // Luu Tuan & Luu Triet
    const t0 = m12(lyz - lyc);
    [m12(t0 - 2), m12(t0 - 1)].forEach(i => add(i, 'Tuần'));
    [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]][lyc % 5].forEach(i => add(i, 'Triệt'));

    return (luuCache[sig] = {
      year: lunarY,
      canChi: `${CAN[lyc]} ${CHI[lyz]}`,
      lyc,
      lyz,
      map
    });
  }

  // ===== 5. TIEN ICH TINH TOAN SAO, 5 BAC TAM PHUONG & PHAN TRAM =====
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const br = (s, i) => (BR[s] ? BR[s][i] : -1);
  const valBase = (s, j) => {
    if (GOOD[s] !== undefined) return GOOD[s];
    if (BAD[s] !== undefined) return BAD[s];
    const b = br(s, j);
    return b < 0 ? 0 : (b >= 2 ? 2 : (b === 0 ? -2 : 0));
  };
  const valLuu = s => {
    if (GOOD[s] !== undefined) return GOOD[s] * 0.75;
    if (BAD[s] !== undefined) return BAD[s] * 0.75;
    if (LUU_EXTRA[s] !== undefined) return LUU_EXTRA[s];
    return 0;
  };

  function natalStars(c) {
    const a = [...(c.chinh || []), ...(c.phu || [])];
    if (c.ts) a.push(c.ts === 'Trường Sinh' ? 'Tràng Sinh' : c.ts);
    if (c.tuan) a.push('Tuần');
    if (c.triet) a.push('Triệt');
    return a;
  }

  // 5 bac Tam phuong tu huong moi (BO Tiep giap): Toa thu (1), Xung chieu (2), Tam hop (3), Nhi hop (4), Luc hoi (5)
  function reach5(i) {
    const seen = {}, r = [];
    [[i, 1], [i + 6, 2], [i + 4, 3], [i + 8, 3], [1 - i, 4], [7 - i, 5]].forEach(([jRaw, l]) => {
      const j = m12(jRaw);
      if (!(j in seen)) {
        seen[j] = 1;
        r.push({ j, l });
      }
    });
    return r;
  }

  const RESCUE_STARS = new Set(['Hóa Khoa', 'Thiên Lương', 'Ân Quang', 'Thiên Quý', 'Thiên Giải', 'Địa Giải', 'Giải Thần']);

  // Phân tầng 3 mức độ Không Kiếp cho một cung (xét trong TPTC l<=3 nếu có R, hoặc ngay tại cung c)
  // Tầng 1 (đơn thuần): chưa hẳn xấu (-0.8); Tầng 2 (+ Lục sát + Hao Bại): mới xấu (-3); Tầng 3 (+ Kỵ/Hình): xấu nhất (-4.2).
  function getCellKKTier(R, c, luuInfo, luuMap) {
    const ownLuu = luuMap || (luuInfo && c ? (luuInfo.map[c.idx] || []) : []);
    const ownAll = c ? natalStars(c).concat(ownLuu) : [];
    const pool = new Set(ownAll);
    if (R && c && R.cells) {
      reach5(c.idx).filter(x => x.l <= 3).forEach(x => {
        const xc = R.cells[x.j];
        if (!xc) return;
        natalStars(xc).forEach(s => pool.add(s));
        if (luuInfo && luuInfo.map[x.j]) luuInfo.map[x.j].forEach(s => pool.add(s));
      });
    }
    const hasKK = pool.has('Địa Không') || pool.has('Địa Kiếp');
    if (!hasKK) return 0;
    const otherSats = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    const otherSatCount = otherSats.filter(s => pool.has(s)).length;
    const ownOtherSat = otherSats.some(s => ownAll.includes(s));
    const hasSongHao = pool.has('Đại Hao') || pool.has('Tiểu Hao');
    const haoBaiCount = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'].filter(s => pool.has(s)).length;
    const hasKy = pool.has('Hóa Kỵ');
    const hasHinh = pool.has('Thiên Hình');
    const hasSatHao = (otherSatCount > 0 && hasSongHao) || (otherSatCount >= 2 && haoBaiCount >= 2) || (ownOtherSat && haoBaiCount > 0);
    if ((hasSatHao && (hasKy || hasHinh)) || (otherSatCount > 0 && hasKy && hasHinh)) return 3;
    if (hasSatHao || (hasKy && hasHinh)) return 2;
    return 1;
  }

  function hasRescueBlock(c, luuMap, R, luuInfo) {
    if (!c) return false;
    const all = natalStars(c).concat(luuMap || []);
    const hasTuan = !!c.tuan || all.includes('Tuần');
    const hasTriet = !!c.triet || all.includes('Triệt');
    const hasKK = all.includes('Địa Không') || all.includes('Địa Kiếp');
    if (hasTuan && hasTriet) return true;
    if (hasTriet && hasKK) {
      // Không Kiếp Tầng 1 đơn thuần không tự động khóa cứu giải như Tầng 2/3
      const tier = getCellKKTier(R, c, luuInfo, luuMap);
      return tier >= 2;
    }
    return false;
  }

  function scoreCell(R, idx, luuInfo) {
    const sum = reach5(idx).reduce((acc, x) => {
      const c = R.cells[x.j];
      const lMap = luuInfo ? (luuInfo.map[x.j] || []) : [];
      const blocked = hasRescueBlock(c, lMap, R, luuInfo);
      const kkTier = getCellKKTier(R, c, luuInfo, lMap);
      const kkVal = (s) => {
        if (s !== 'Địa Không' && s !== 'Địa Kiếp') return null;
        if (kkTier === 1) return -0.8;
        if (kkTier === 3) return -4.2;
        return -3;
      };
      const basePts = natalStars(c).reduce((b, s) => {
        if (blocked && RESCUE_STARS.has(s)) return b;
        const kv = kkVal(s);
        return b + (kv !== null ? kv : valBase(s, x.j));
      }, 0);
      const luuPts = lMap.reduce((b, s) => {
        if (blocked && RESCUE_STARS.has(s)) return b;
        const kv = kkVal(s);
        return b + (kv !== null ? kv * 0.75 : valLuu(s));
      }, 0);
      return acc + TIER_WEIGHT[x.l] * (basePts + luuPts);
    }, 0);
    return sum / 18;
  }

  function addOcc(occ, src, R, j, l, luuInfo) {
    const c = R.cells[j];
    const push = (key, disp, isLuu) => {
      (occ[key] = occ[key] || []).push({ src, l, chi: c.chi, cung: c.cungKey, disp, isLuu });
    };
    natalStars(c).forEach(s => push(s, s, false));
    if (luuInfo && luuInfo.map[j]) {
      luuInfo.map[j].forEach(s => {
        push('L.' + s, 'L.' + s, true);
        push(s, 'L.' + s, true);
      });
    }
  }

  function occReach(occ, src, R, i, luuInfo) {
    reach5(i).forEach(x => addOcc(occ, src, R, x.j, x.l, luuInfo));
  }

  // Gop cac lop A->B->C->D->E->F va match voi maxL = 5
  function buildChainMatches(R, steps, luuInfo, maxL) {
    const occ = {};
    steps.forEach(st => {
      if (st.k === 'A') {
        A6.forEach(name => {
          const ac = R.cells.find(x => x.cungKey === name);
          if (ac) addOcc(occ, 'A', R, ac.idx, 1, null);
        });
      } else if (st.c) {
        occReach(occ, st.k, R, st.c.idx, st.useLuu ? luuInfo : null);
      }
    });
    const target = steps[steps.length - 1].k;
    return matchRules(occ, target, maxL || 5);
  }

  function matchRules(occ, target, maxL) {
    const out = [];
    const seenName = new Set();
    ALL_RULES.forEach(r => {
      let ok = true, hasT = !target;
      const used = [];
      for (const spec of r.s) {
        let best = null;
        spec.split('|').forEach(alt => {
          const isExplicitLuu = alt.indexOf('L.') === 0;
          (occ[alt] || []).forEach(o => {
            if (o.l > maxL) return;
            // Quy tac chuyen sau Sao Luu: L.* bat buoc isLuu=true, sao goc bat buoc isLuu=false
            if (r.isLuuRule) {
              if (isExplicitLuu && !o.isLuu) return;
              if (!isExplicitLuu && o.isLuu) return;
            }
            // Uu tien tang muc tieu (target), sau do bac gan (l nho), sau do sao goc truoc neu dong hang
            const k = (target && o.src === target ? 0 : 10) + o.l + (o.isLuu ? 0.1 : 0);
            if (!best || k < best.k) {
              best = { k, st: o.disp, rawAlt: alt, src: o.src, l: o.l, chi: o.chi, cung: o.cung, isLuu: o.isLuu };
            }
          });
        });
        if (!best) { ok = false; break; }
        used.push(best);
        if (best.src === target) hasT = true;
      }
      if (ok && hasT && !seenName.has(r.n)) {
        seenName.add(r.n);
        const hasAnyLuu = used.some(u => u.isLuu);
        out.push({
          r,
          used,
          l: Math.max(...used.map(u => u.l)),
          hasAnyLuu
        });
      }
    });
    return out.sort((a, b) => {
      if (a.l !== b.l) return a.l - b.l;
      if (a.r.isLuuRule !== b.r.isLuuRule) return a.r.isLuuRule ? -1 : 1;
      if (a.hasAnyLuu !== b.hasAnyLuu) return a.hasAnyLuu ? -1 : 1;
      return 0;
    });
  }

  function calcPercent(R, c, matchedRules, prevCell, luuInfo, prevLuuInfo) {
    let raw = scoreCell(R, c.idx, luuInfo) * 8;
    if (prevCell) raw += scoreCell(R, prevCell.idx, prevLuuInfo) * 2.5;
    if (matchedRules && matchedRules.length) {
      matchedRules.forEach(x => {
        const w = x.l <= 2 ? 4.5 : (x.l === 3 ? 3 : (x.l === 4 ? 1.8 : 1.2));
        if (x.r.t === 'g') raw += w;
        else if (x.r.t === 'b') raw -= w;
      });
    }
    // Dong bo xung dot Tieu Han - Dai Van & Tam Khong/Triet
    if (prevCell && c) {
      const isSame = c.idx === prevCell.idx;
      const isOpp = c.idx === m12(prevCell.idx + 6);
      if (isSame || isOpp) {
        const blocked = hasRescueBlock(c, luuInfo ? luuInfo.map[c.idx] : [], R, luuInfo) ||
          hasRescueBlock(prevCell, prevLuuInfo ? prevLuuInfo.map[prevCell.idx] : [], R, prevLuuInfo);
        const colW = isSame ? 4.5 : 3.0;
        if (raw < 0 || blocked) raw -= colW;
        else if (raw > 2) raw += colW * 0.7;
      }
    }
    const goodPct = Math.round(Math.max(12, Math.min(95, 50 + raw * 1.45)));
    const badPct = 100 - goodPct;
    const cls = goodPct >= 60 ? 'pct-good' : (goodPct <= 42 ? 'pct-bad' : 'pct-mid');
    const label = goodPct >= 68 ? 'Cát lợi'
      : (goodPct >= 56 ? 'Khá tốt'
        : (goodPct >= 44 ? 'Bình hòa'
          : (goodPct >= 32 ? 'Nhiều cản trở' : 'Hung / Cẩn trọng')));
    return { goodPct, badPct, cls, label };
  }

  // ===== 6. TINH TOAN CUNG B -> C -> D -> E -> F THEO 2 CHE DO =====
  function getBirthMeta(R) {
    const birthY = (R.lunar && R.lunar.y) ? R.lunar.y : ((R.nx && R.tuoi) ? (R.nx - R.tuoi + 1) : 1990);
    const birthLM = (R.lunar && R.lunar.m) ? R.lunar.m : 1;
    let birthHi = 0;
    if (R.gioChi) {
      const idx = CHI.indexOf(R.gioChi);
      if (idx >= 0) birthHi = idx;
    } else if (R.opts && typeof R.opts.gio === 'number') {
      birthHi = Math.floor(((R.opts.gio + 1) % 24) / 2);
    }
    return { birthY, birthLM, birthHi };
  }

  function calcCellsForTime(R, mode, lunarY, lunarM, lunarD, chiNgayIdx, hiIdx) {
    const { birthY, birthLM, birthHi } = getBirthMeta(R);
    const tuoi = lunarY - birthY + 1;
    const sortedDH = R.cells.slice().sort((a, b) => a.aStart - b.aStart);
    const B = R.cells.find(c => tuoi >= c.aStart && tuoi <= c.aStart + 9) || sortedDH[0] || R.cells[0];

    const lyz = m12(lunarY - 4);
    const chiYear = CHI[lyz].toUpperCase();
    const C = R.cells.find(c => c.tieuHanChi === chiYear) || R.cells[0];

    // Nguyet van D: Nam Phai vs Buu Dinh
    const cungThang1 = mode === 'buudinh'
      ? 2 // Buu Dinh: Thang 1 luon tai Dan (idx = 2)
      : m12(C.idx - (birthLM - 1) + birthHi);
    const D = R.cells[m12(cungThang1 + (lunarM - 1))];

    // Nhat van E: Nam Phai vs Buu Dinh
    const E = mode === 'buudinh'
      ? R.cells[m12(chiNgayIdx)] // Buu Dinh: Ngay theo Chi cua Can Chi ngay
      : R.cells[m12(D.idx + (lunarD - 1))]; // Nam Phai: dem thuan tu D theo ngay AL

    // Canh van F: Ca 2 che do deu khoi gio Ty tai E va dem thuan
    const F = R.cells[m12(E.idx + hiIdx)];

    return { tuoi, B, C, D, E, F, cungThang1 };
  }

  // ===== 7. TRANG THAI MODULE & CSS (.tdct-*) =====
  const now = new Date();
  const state = {
    mode: 'namphai', // 'namphai' | 'buudinh'
    activeLevel: 'Y', // 'Y' | 'M' | 'D' | 'H'
    showLuuDetails: false, // Mac dinh an phan Sao Luu, chi hien khi bam "Hien Sao Luu"
    pY: now.getFullYear(),
    pM: now.getMonth() + 1,
    pD: now.getDate(),
    pH: now.getHours(),
    lastChartSig: '',
    lastChartNx: null
  };

  function injectStyles() {
    if (document.getElementById('tdct-style')) return;
    const st = document.createElement('style');
    st.id = 'tdct-style';
    st.textContent = `
#tdct-wrap{
  --tdct-bg:#FFFDF5;
  --tdct-card:#FFFFFF;
  --tdct-soft:#FFF8E7;
  --tdct-border:#E5B84D;
  --tdct-border-soft:#cbd5e1;
  --tdct-gold:#C9922E;
  --tdct-gold-dark:#A67520;
  --tdct-ink:#111111;
  --tdct-muted:#475569;
  --tdct-kl:#1565C0;
  --tdct-luu-bg:#FEF3C7;
  --tdct-luu-ink:#92400E;
  --tdct-luu-border:#F59E0B;
  width:100%;max-width:950px;margin:10px auto 16px;box-sizing:border-box;
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  color:var(--tdct-ink);line-height:1.6;-webkit-text-size-adjust:100%;
}
#tdct-wrap *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#tdct-wrap .tdct-panel{
  background:var(--tdct-bg);border:1px solid var(--tdct-border);border-top:3px solid var(--tdct-gold);
  border-radius:8px;padding:12px;box-shadow:0 2px 6px rgba(0,0,0,.05);
}
#tdct-wrap .tdct-standalone-head{
  margin:0 0 12px;padding:10px 14px;border-radius:6px;
  background:linear-gradient(135deg,#FFF8E7 0%,#FFEFC2 100%);
  border:1px solid var(--tdct-border);border-left:5px solid var(--tdct-gold);
  color:#5D3800;font-size:18px;font-weight:800;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;
}
#acc-root #tdct-wrap .tdct-standalone-head{display:none!important}
#tdct-wrap .tdct-mode-bar{
  display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px;
}
#tdct-wrap .tdct-mode-btn{
  min-height:42px;padding:8px 12px;border-radius:9px;cursor:pointer;text-align:center;
  background:#FFF8E7;color:#064E3B;border:1.5px solid #D9C382;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  font:700 13.5px/1.3 inherit;transition:all .15s ease;
}
#tdct-wrap .tdct-mode-btn:hover{
  background:#FEF3C7;color:#064E3B;border-color:#C9922E;
  box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8);
}
#tdct-wrap .tdct-mode-btn.on{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;
  box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18);
}
#tdct-wrap .tdct-mode-btn small{display:block;font-weight:600;font-size:12px;opacity:.92;margin-top:2px;color:#064E3B}
#tdct-wrap .tdct-mode-btn.on small{color:#FDE68A}
#tdct-wrap .tdct-box{
  background:var(--tdct-card);border:1px solid var(--tdct-border-soft);border-radius:7px;padding:10px;margin-bottom:10px;
}
#tdct-wrap .tdct-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(125px,100%),1fr));gap:8px;align-items:end;margin-bottom:8px}
#tdct-wrap .tdct-ctl label{display:flex;flex-direction:column;font-size:12.5px;font-weight:700;color:var(--tdct-muted);gap:3px;min-width:0;max-width:100%}
#tdct-wrap .tdct-ctl select,#tdct-wrap .tdct-ctl input{
  width:100%;min-width:0;max-width:100%;min-height:40px;padding:5px 8px;border:1.5px solid #cbd5e1;border-radius:5px;
  background:#fff;color:#111;font-size:14.5px;font-weight:600;
}
#tdct-wrap .tdct-ctl select:focus,#tdct-wrap .tdct-ctl input:focus{outline:none;border-color:var(--tdct-gold)}
#tdct-wrap .tdct-today-btn{
  min-height:42px;padding:8px 12px;border-radius:9px;cursor:pointer;
  background:#FFF8E7;color:#064E3B;border:1.5px solid #D9C382;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  font:700 13.5px/1.3 inherit;white-space:nowrap;transition:all .15s ease;
}
#tdct-wrap .tdct-today-btn:hover{
  background:#FEF3C7;color:#064E3B;border-color:#C9922E;
  box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8);
}
#tdct-wrap .tdct-lunar-bar{
  background:var(--tdct-soft);border:1px solid var(--tdct-border);border-radius:6px;
  padding:8px 10px;font-size:14px;display:flex;flex-direction:column;gap:4px;
}
#tdct-wrap .tdct-chain-strip{
  margin-top:8px;padding:7px 10px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:6px;
  font-size:13.5px;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;
}
#tdct-wrap .tdct-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px}
#tdct-wrap .tdct-tab{
  min-height:42px;padding:8px 12px;border-radius:9px;cursor:pointer;text-align:center;
  background:#FFF8E7;color:#064E3B;border:1.5px solid #D9C382;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  font:700 13.5px/1.3 inherit;transition:all .15s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
}
#tdct-wrap .tdct-tab:hover{
  background:#FEF3C7;border-color:#C9922E;color:#064E3B;
  box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8);
}
#tdct-wrap .tdct-tab.on{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;
  box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18);
}
#tdct-wrap .tdct-tab .tdct-tab-sub{font-size:12px;font-weight:600;opacity:.95;color:#064E3B}
#tdct-wrap .tdct-tab.on .tdct-tab-sub{color:#FDE68A}
#tdct-wrap .tdct-tab.on .tdct-pct-pill{background:rgba(255,255,255,.94)}
#tdct-wrap .tdct-sec-head{
  background:linear-gradient(90deg,#C9922E 0%,#A67520 100%);color:#FFFFFF;
  padding:9px 12px;border-radius:6px;font-size:15px;font-weight:800;margin-bottom:10px;
  display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;
}
#tdct-wrap .tdct-sec-head .tdct-head-pill{
  background:#FFF8E7;color:#5D3800;padding:2px 9px;border-radius:12px;font-size:12.5px;font-weight:800;
}
#tdct-wrap .tdct-sub-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:0 0 12px}
#tdct-wrap .tdct-day-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:0 0 12px}
#tdct-wrap .tdct-chip{
  padding:6px 5px;border-radius:7px;border:1.5px solid #D9C382;background:#FFF8E7;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  color:#064E3B;cursor:pointer;text-align:center;font:700 13px/1.25 inherit;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:60px;transition:all .14s;
}
#tdct-wrap .tdct-chip:hover{
  background:#FEF3C7;border-color:#C9922E;color:#064E3B;
  box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8);
}
#tdct-wrap .tdct-chip.on{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;
  box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18);
}
#tdct-wrap .tdct-chip .dl-note{font-size:11px;font-weight:600;opacity:.9;color:#064E3B}
#tdct-wrap .tdct-chip .cung-note{font-size:12px;font-weight:700;color:#064E3B}
#tdct-wrap .tdct-chip.on .dl-note,#tdct-wrap .tdct-chip.on .cung-note{color:#FDE68A}
#tdct-wrap .tdct-chip .cpct{font-size:11px;font-weight:800;padding:1px 6px;border-radius:10px;margin-top:1px}
#tdct-wrap .tdct-chip.on .cpct{background:rgba(254,243,199,.2)!important;color:#FEF3C7!important;border-color:rgba(253,230,138,.45)!important}
#tdct-wrap .tdct-pct-pill{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:12px;font:700 12.5px/1.3 inherit;white-space:nowrap}
#tdct-wrap .pct-good{background:#dcfce7;color:#15803d;border:1px solid #86efac}
#tdct-wrap .pct-bad{background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5}
#tdct-wrap .pct-mid{background:#fef3c7;color:#b45309;border:1px solid #fde68a}
#tdct-wrap .tdct-meter-wrap{margin:6px 0 10px;background:#f8fafc;border:1px solid var(--tdct-border-soft);border-radius:6px;padding:8px 10px}
#tdct-wrap .tdct-meter-top{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;font-weight:700;margin-bottom:5px;flex-wrap:wrap;gap:4px}
#tdct-wrap .tdct-meter-bar{width:100%;height:11px;background:#fee2e2;border-radius:6px;overflow:hidden;display:flex;border:1px solid #cbd5e1}
#tdct-wrap .tdct-meter-g{background:linear-gradient(90deg,#16a34a,#22c55e);height:100%}
#tdct-wrap .tdct-meter-b{background:linear-gradient(90deg,#ef4444,#dc2626);height:100%}
#tdct-wrap .tdct-g-txt{color:#15803d}
#tdct-wrap .tdct-b-txt{color:#b91c1c}
#tdct-wrap .tdct-kb{display:inline-block;padding:1px 9px;border-radius:12px;border:1.5px solid var(--tdct-kl);background:#eff6ff;color:var(--tdct-kl);font:700 12.5px inherit}
#tdct-wrap .tdct-kl{color:var(--tdct-kl)!important;font-weight:600}
#tdct-wrap .tdct-mu{font-size:13.5px;color:var(--tdct-muted)}
#tdct-wrap h4{margin:14px 0 6px;font-size:15.5px;font-weight:800;color:#5D3800;border-bottom:2px solid var(--tdct-border);padding-bottom:3px}
#tdct-wrap .tdct-card{
  background:var(--tdct-card);border:1px solid var(--tdct-border-soft);border-left:5px solid #94a3b8;
  border-radius:5px;padding:8px 10px;margin:7px 0;overflow-wrap:anywhere;
}
#tdct-wrap .tdct-card.tg{border-left-color:#16a34a}
#tdct-wrap .tdct-card.tb{border-left-color:#dc2626}
#tdct-wrap .tdct-card.tn{border-left-color:#d97706}
#tdct-wrap .tdct-tier-grid,
#tdct-wrap .tdct-rule-grid,
#tdct-wrap .tdct-card-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(430px,100%),1fr));gap:8px;margin:6px 0 10px}
#tdct-wrap .tdct-tier-grid .tdct-card,
#tdct-wrap .tdct-rule-grid .tdct-card,
#tdct-wrap .tdct-card-list .tdct-card{margin:0}
#tdct-wrap .tdct-card-lead{display:block;width:auto;max-width:none;margin:6px 0 8px}
#tdct-wrap .tdct-card-lead > .tdct-card{margin:0 0 8px 0}
#tdct-wrap .tdct-card-lead > .tdct-card:last-child{margin-bottom:0}
#tdct-wrap .tdct-badge-luu{
  display:inline-block;background:var(--tdct-luu-bg);color:var(--tdct-luu-ink);border:1px solid var(--tdct-luu-border);
  border-radius:4px;padding:0 6px;font-size:12px;font-weight:700;margin:2px 4px 2px 0;
}
#tdct-wrap .tdct-badge-luu.bad{background:#fee2e2;color:#b91c1c;border-color:#fca5a5}
#tdct-wrap .tdct-badge-luu.good{background:#dcfce7;color:#15803d;border-color:#86efac}
#tdct-wrap .tdct-star-ch{
  display:inline-block;margin:2px 4px 2px 0;padding:0 6px;border:1px solid #cbd5e1;
  border-radius:4px;font-size:12.5px;background:#f8fafc;color:#111;
}
#tdct-wrap .tdct-luu-box{
  background:#FFFBEB;border:1px solid #FCD34D;border-left:4px solid #F59E0B;
  border-radius:6px;padding:8px 10px;margin:8px 0;
}
#tdct-wrap .tdct-empty{padding:12px;text-align:center;color:var(--tdct-kl);font-weight:700}

@media (max-width:768px){
  #tdct-wrap .tdct-panel{padding:9px}
  #tdct-wrap .tdct-ctl{grid-template-columns:repeat(2,minmax(0,1fr))}
  #tdct-wrap .tdct-ctl .tdct-ctl-today{grid-column:span 2}
  #tdct-wrap .tdct-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
  #tdct-wrap .tdct-sub-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  #tdct-wrap .tdct-day-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  #tdct-wrap .tdct-tier-grid,
  #tdct-wrap .tdct-rule-grid,
  #tdct-wrap .tdct-card-list{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:480px){
  #tdct-wrap .tdct-mode-bar{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  #tdct-wrap .tdct-mode-btn{font-size:13.5px;padding:8px 10px;min-height:42px}
  #tdct-wrap .tdct-tabs{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  #tdct-wrap .tdct-tab{padding:8px 10px;font-size:13.5px;min-height:42px}
  #tdct-wrap .tdct-pct-pill{font-size:11px;padding:2px 6px}
  #tdct-wrap .tdct-sub-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
  #tdct-wrap .tdct-day-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
  #tdct-wrap .tdct-chip{padding:5px 3px;font-size:12px;min-height:58px}
  #tdct-wrap .tdct-chip .dl-note{font-size:10.5px}
  #tdct-wrap .tdct-chip .cung-note{font-size:11px}
}
@media (max-width:340px){
  #tdct-wrap .tdct-mode-bar{grid-template-columns:minmax(0,1fr)}
  #tdct-wrap .tdct-tabs{grid-template-columns:minmax(0,1fr)}
  #tdct-wrap .tdct-day-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* Dark mode support khi site hoac parent bat lop dark */
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap{
  --tdct-bg:#141923;--tdct-card:#1c2331;--tdct-soft:#262116;--tdct-border:#b48327;
  --tdct-border-soft:#334155;--tdct-ink:#f1f5f9;--tdct-muted:#cbd5e1;--tdct-kl:#7dd3fc;
  --tdct-luu-bg:#422006;--tdct-luu-ink:#fde68a;--tdct-luu-border:#d97706;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap p{
  color:var(--tdct-ink)!important;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-standalone-head{
  background:linear-gradient(135deg,#272116 0%,#1e293b 100%);
  border-color:#b48327;color:#fde68a;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-ctl select,
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-ctl input{
  background:#0f172a;color:#f1f5f9;border-color:#475569;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-chain-strip,
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-meter-wrap{
  background:#1e293b;border-color:#334155;color:#e2e8f0;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-meter-bar{
  background:#450a0a;border-color:#475569;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-g-txt{color:#4ade80}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-b-txt{color:#f87171}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-kb{
  background:#0f2942;border-color:#38bdf8;color:#7dd3fc;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .pct-good,
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-badge-luu.good{
  background:#14532d;color:#bbf7d0;border-color:#22c55e;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .pct-bad,
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-badge-luu.bad{
  background:#7f1d1d;color:#fecaca;border-color:#ef4444;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .pct-mid{
  background:#78350f;color:#fde68a;border-color:#f59e0b;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-tab.on .pct-good{
  background:rgba(255,255,255,.94);color:#15803d;border-color:#86efac;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-tab.on .pct-bad{
  background:rgba(255,255,255,.94);color:#b91c1c;border-color:#fca5a5;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-tab.on .pct-mid{
  background:rgba(255,255,255,.94);color:#92400e;border-color:#fde68a;
}
#tdct-wrap .tdct-luu-toggle-row{margin:10px 0 6px}
#tdct-wrap .tdct-luu-toggle{
  width:100%;min-height:42px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;
  padding:8px 12px;border-radius:9px;cursor:pointer;text-align:left;
  background:#FFF8E7;color:#064E3B;border:1.5px solid #D9C382;
  box-shadow:0 2px 4px rgba(6,78,59,.08),inset 0 1px 0 rgba(255,255,255,.7);
  font:700 13.5px/1.35 inherit;transition:all .15s;
}
#tdct-wrap .tdct-luu-toggle:hover{
  background:#FEF3C7;border-color:#C9922E;color:#064E3B;
  box-shadow:0 3px 7px rgba(6,78,59,.14),inset 0 1px 0 rgba(255,255,255,.8);
}
#tdct-wrap .tdct-luu-toggle.open{
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;
  box-shadow:0 2px 6px rgba(6,78,59,.28),inset 0 1px 0 rgba(254,243,199,.18);
}
#tdct-wrap .tdct-luu-toggle small{font-size:12.5px;font-weight:600;opacity:.92;color:#064E3B}
#tdct-wrap .tdct-luu-toggle.open small{color:#FDE68A}
#tdct-wrap .tdct-luu-panel[hidden]{display:none!important}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-luu-box{
  background:#281f0f;border-color:#b45309;color:#f1f5f9;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-star-ch{
  background:#0f172a;color:#e2e8f0;border-color:#475569;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap h4{color:#fbbf24}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap :is(.tdct-mode-btn,.tdct-today-btn,.tdct-tab,.tdct-chip,.tdct-luu-toggle){
  background:#FFF8E7;color:#064E3B;border-color:#D9C382;
  box-shadow:0 2px 5px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.7);
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap :is(.tdct-mode-btn small,.tdct-tab .tdct-tab-sub,.tdct-chip .dl-note,.tdct-chip .cung-note,.tdct-luu-toggle small){
  color:#064E3B;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap :is(.tdct-mode-btn,.tdct-today-btn,.tdct-tab,.tdct-chip,.tdct-luu-toggle):hover{
  background:#FEF3C7;color:#064E3B;border-color:#C9922E;
  box-shadow:0 3px 8px rgba(0,0,0,.4);
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap :is(.tdct-mode-btn.on,.tdct-tab.on,.tdct-chip.on,.tdct-luu-toggle.open){
  background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;
  box-shadow:0 2px 8px rgba(6,78,59,.45);
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap :is(.tdct-mode-btn.on small,.tdct-tab.on .tdct-tab-sub,.tdct-chip.on .dl-note,.tdct-chip.on .cung-note,.tdct-luu-toggle.open small){
  color:#FDE68A;
}
:is(html.dark,body.dark,[data-theme="dark"],.dark-mode) #tdct-wrap .tdct-chip.on .cpct{
  background:rgba(254,243,199,.2)!important;color:#FEF3C7!important;border-color:rgba(253,230,138,.45)!important;
}
    `;
    document.head.appendChild(st);
  }

  // ===== 8. HELPERS HIEN THI HTML =====
  const ic = t => (t === 'g' ? '✔ ' : (t === 'b' ? '✖ ' : '• '));
  const chinhStr = c => (c.chinh && c.chinh.length)
    ? c.chinh.map(s => `<b>${esc(s)}</b> (${BT[br(s, c.idx)]})`).join(', ')
    : '<b>Vô chính diệu</b>';

  function renderPctPill(p) {
    return `<span class="tdct-pct-pill ${p.cls}">👍 Tốt ${p.goodPct}% · ⚠️ Xấu ${p.badPct}% (${p.label})</span>`;
  }

  function renderMeterBar(p, titleText) {
    return `<div class="tdct-meter-wrap">
      <div class="tdct-meter-top">
        <span>📊 <b>Tỷ lệ Cát / Hung (${esc(titleText)}):</b> <span class="tdct-g-txt">Tốt ${p.goodPct}%</span> — <span class="tdct-b-txt">Xấu ${p.badPct}%</span></span>
        <span class="tdct-kb">${esc(p.label.toUpperCase())}</span>
      </div>
      <div class="tdct-meter-bar">
        <div class="tdct-meter-g" style="width:${p.goodPct}%"></div>
        <div class="tdct-meter-b" style="width:${p.badPct}%"></div>
      </div>
    </div>`;
  }

  function renderRuleList(matches, lunarY) {
    if (!matches || !matches.length) {
      return '<p class="tdct-mu">Chưa có bộ sao đặc biệt nào hội tụ trong 5 bậc Tam phương tứ hướng.</p>';
    }
    const cards = matches.map(x => {
      const tierDesc = x.l === 1 ? 'Tọa thủ (rất mạnh)'
        : (x.l === 2 ? 'Xung chiếu (mạnh)'
          : (x.l === 3 ? 'Tam hợp (mạnh)'
            : (x.l === 4 ? 'Nhị hợp (bổ trợ)' : 'Lục hội / Lục hại (tác động ngầm)')));
      const parts = x.used.map(u => {
        const luuTag = u.isLuu ? ` <span class="tdct-badge-luu">[Sao lưu ${lunarY}]</span>` : '';
        return `${esc(u.st)}${luuTag} (${esc(u.chi)}, lớp ${esc(u.src)} · ${LN[u.l]})`;
      }).join(' · ');
      return `<div class="tdct-card t${x.r.t}">
        <div><b>${esc(x.r.n)}</b>${x.r.isLuuRule ? ` <span class="tdct-badge-luu">[Sao lưu ${lunarY}]</span>` : ''}<br>
        <span class="tdct-mu">Gồm: ${parts} — <i>${tierDesc}</i></span></div>
        <div class="tdct-kl">${ic(x.r.t)}${esc(x.r.m)}</div>
      </div>`;
    }).join('');
    return `<div class="tdct-card-list tdct-rule-grid">${cards}</div>`;
  }

  function renderCRList(c) {
    const st = natalStars(c);
    const hasAll = (arr, spec) => spec.split('+').every(p => p.split('|').some(a => arr.includes(a)));
    const cards = CR.filter(r => r[0] === c.cungKey && hasAll(st, r[1]))
      .map(r => `<div class="tdct-card t${r[3]}"><div class="tdct-kl">${ic(r[3])}${esc(r[2])}</div></div>`)
      .join('');
    return cards ? `<div class="tdct-card-list tdct-rule-grid">${cards}</div>` : '';
  }

  function renderSingleEvents(R, c, label, luuInfo) {
    const st = new Set(natalStars(c));
    const opp = R.cells[m12(c.idx + 6)];
    const stOpp = new Set(natalStars(opp));
    const luuHere = new Set((luuInfo && luuInfo.map[c.idx]) || []);
    const luuOpp = new Set((luuInfo && luuInfo.map[opp.idx]) || []);
    const out = [];
    SINGLE_TKT.forEach(([s, m, t]) => {
      if (st.has(s) || luuHere.has(s)) {
        const tag = (!st.has(s) && luuHere.has(s)) ? ` <span class="tdct-badge-luu">[Sao lưu ${luuInfo.year}]</span>` : '';
        out.push(`<div class="tdct-card t${t}"><div><b>${esc(s)}${tag} (Tọa thủ tại ${esc(c.cungKey)} - ${esc(c.chi)})</b></div><div class="tdct-kl">${ic(t)}[${esc(label)}] ${esc(m)}</div></div>`);
      } else if (stOpp.has(s) || luuOpp.has(s)) {
        const tag = (!stOpp.has(s) && luuOpp.has(s)) ? ` <span class="tdct-badge-luu">[Sao lưu ${luuInfo.year}]</span>` : '';
        out.push(`<div class="tdct-card t${t}"><div><b>${esc(s)}${tag} (Xung chiếu về ${esc(c.cungKey)} - ${esc(c.chi)})</b></div><div class="tdct-kl">${ic(t)}[${esc(label)}] ${esc(m)}</div></div>`);
      }
    });
    return out.length ? `<div class="tdct-card-list tdct-rule-grid">${out.join('')}</div>` : '';
  }

  // Hien thi 5 bac Tam phuong tu huong + danh sach Sao Luu tac dong kem [Sao luu YYYY]
  function render5TiersAndLuu(R, targetCell, luuInfo) {
    const tiers = reach5(targetCell.idx);
    const luuCollected = [];
    const tierCards = tiers.map(t => {
      const c = R.cells[t.j];
      const nat = natalStars(c).map(s => `<span class="tdct-star-ch">${esc(s)}</span>`).join('');
      const ls = (luuInfo && luuInfo.map[t.j]) ? luuInfo.map[t.j] : [];
      const luuSpans = ls.map(s => {
        const cls = GOOD[s] ? 'good' : (BAD[s] ? 'bad' : '');
        luuCollected.push({ s, tier: LN[t.l], cung: c.cungKey, chi: c.chi, cls });
        return `<span class="tdct-badge-luu ${cls}">L.${esc(s)}</span>`;
      }).join('');
      return `<div class="tdct-card">
        <div><b>${t.l}. ${LN[t.l]}</b> · ${esc(c.cungKey)} (${esc(c.can || '')} ${esc(c.chi)})</div>
        <div style="margin:3px 0">${chinhStr(c)}</div>
        <div>${nat}</div>
        ${luuSpans ? `<div style="margin-top:4px"><small><b>[Sao lưu ${luuInfo.year}]:</b></small> ${luuSpans}</div>` : ''}
      </div>`;
    }).join('');

    const luuSummary = luuCollected.length
      ? `<div class="tdct-luu-box">
          <div><b>🌟 Sao Lưu năm ${luuInfo.year} (${esc(luuInfo.canChi)}) đang tác động vào cung ${esc(targetCell.cungKey)} (${esc(targetCell.chi)}) qua 5 bậc:</b></div>
          <div style="margin-top:5px">${luuCollected.map(x => `<span class="tdct-badge-luu ${x.cls}">L.${esc(x.s)} [Sao lưu ${luuInfo.year}] (${x.tier} · ${esc(x.chi)})</span>`).join('')}</div>
        </div>`
      : '';

    const isOpen = !!state.showLuuDetails;
    return `<div class="tdct-luu-toggle-row no-copy">
        <button type="button" class="tdct-luu-toggle${isOpen ? ' open' : ''}" data-tdct-luu-toggle="1" aria-expanded="${isOpen ? 'true' : 'false'}">
          <span>${isOpen ? '▴ Ẩn Sao Lưu' : '▾ Hiện Sao Lưu'}</span>
          <small>${luuCollected.length} sao lưu ${luuInfo.year} &amp; 5 bậc Tam phương tứ hướng</small>
        </button>
      </div>
      <div class="tdct-luu-panel"${isOpen ? '' : ' hidden'}>
        <h4>5 bậc Tam phương tứ hướng &amp; Sao Lưu ${luuInfo.year}</h4>
        ${luuSummary}
        <div class="tdct-tier-grid">${tierCards}</div>
      </div>`;
  }

  // ===== 8. RENDER GIAO DIEN CHINH =====
  function render() {
    const wrap = document.getElementById('tdct-wrap');
    if (!wrap) return;

    const R = (typeof window !== 'undefined') ? window.TV_R : null;
    if (!R || !Array.isArray(R.cells) || R.cells.length < 12) {
      // Dong bo tieu de trang doc lap "Tiên Đoán Đến Từng Giờ" (/tien-doan-chi-tiet)
      wrap.innerHTML = `<div class="tdct-panel">
        <div class="tdct-standalone-head">🔮 Tiên Đoán Đến Từng Giờ</div>
        <div class="tdct-empty">Đang chờ dữ liệu lá số (window.TV_R)… Vui lòng bấm Lập Lá Số để xem Tiên Đoán Đến Từng Giờ.</div>
      </div>`;
      return;
    }

    // Quy doi Duong lich -> Am lich (xu ly Da Ty 23h cong 1 ngay DL truoc khi tinh jdn & s2l)
    let dd = state.pD, mm = state.pM, yy = state.pY;
    if (state.pH === 23) {
      const dt = new Date(state.pY, state.pM - 1, state.pD + 1);
      dd = dt.getDate();
      mm = dt.getMonth() + 1;
      yy = dt.getFullYear();
    }
    const L = s2l(dd, mm, yy);
    const jDay = jdn(dd, mm, yy);
    const ngayCC = getCanChiNgay(jDay);
    const canNgayIdx = ngayCC.canIdx;
    const chiNgayIdx = ngayCC.chiIdx;
    const hiIdx = Math.floor(((state.pH + 1) % 24) / 2);
    const canGioIdx = (canNgayIdx % 5 * 2 + hiIdx) % 10;
    const lyc = mod10(L.y - 4);
    const canDan = (lyc % 5 * 2 + 2) % 10;
    const canThangIdx = (canDan + (L.m - 1)) % 10;
    const chiThangIdx = (L.m + 1) % 12;

    const luuInfo = getLuuYear(R, L.y);
    const { tuoi, B, C, D, E, F, cungThang1 } = calcCellsForTime(R, state.mode, L.y, L.m, L.d, chiNgayIdx, hiIdx);
    const modeLabel = state.mode === 'buudinh' ? 'Bửu Đình' : 'Nam Phái';

    // Tinh chuoi hop sao A->B->C->D->E->F & % cho 4 cap (luon tinh voi Sao Luu o C,D,E,F)
    const chainY = buildChainMatches(R, [{ k: 'A' }, { k: 'B', c: B, useLuu: false }, { k: 'C', c: C, useLuu: true }], luuInfo, 5);
    const chainM = buildChainMatches(R, [{ k: 'B', c: B, useLuu: false }, { k: 'C', c: C, useLuu: true }, { k: 'D', c: D, useLuu: true }], luuInfo, 5);
    const chainD = buildChainMatches(R, [{ k: 'C', c: C, useLuu: true }, { k: 'D', c: D, useLuu: true }, { k: 'E', c: E, useLuu: true }], luuInfo, 5);
    const chainH = buildChainMatches(R, [{ k: 'D', c: D, useLuu: true }, { k: 'E', c: E, useLuu: true }, { k: 'F', c: F, useLuu: true }], luuInfo, 5);

    const pctY = calcPercent(R, C, chainY, B, luuInfo, null);
    const pctM = calcPercent(R, D, chainM, C, luuInfo, luuInfo);
    const pctD = calcPercent(R, E, chainD, D, luuInfo, luuInfo);
    const pctH = calcPercent(R, F, chainH, E, luuInfo, luuInfo);

    const oppC = R.cells[m12(C.idx + 6)];
    const oppD = R.cells[m12(D.idx + 6)];
    const oppE = R.cells[m12(E.idx + 6)];
    const oppF = R.cells[m12(F.idx + 6)];

    // Noi dung chi tiet cua DUNG 1 cap dang chon (3 cap con lai an hoan toan)
    let detailHTML = '';
    if (state.activeLevel === 'Y') {
      detailHTML = `
        <div class="tdct-sec-head">
          <span>1. NĂM ${L.y} (${esc(luuInfo.canChi)}) · Tiểu vận (C): ${esc(C.cungKey)} (${esc(C.chi)})</span>
          <span class="tdct-head-pill">Tốt ${pctY.goodPct}% · ${esc(pctY.label)}</span>
        </div>
        ${renderMeterBar(pctY, `Năm ${L.y} (${modeLabel})`)}
        <p><b>Nền móng (A):</b> 6 cung Mệnh, Thiên Di, Tài Bạch, Quan Lộc, Tật Ách, Phúc Đức (không tính Sao Lưu).<br>
        <b>Đại vận 10 năm (B):</b> Cung <b>${esc(B.cungKey)} (${esc(B.chi)})</b> · ${esc(B.hang)} tuổi (không tính Sao Lưu).<br>
        <b>Tiểu vận năm ${L.y} (C):</b> Cung <b>${esc(C.cungKey)} (${esc(C.can || '')} ${esc(C.chi)})</b> — Chủ về: <b>${esc(CY[C.cungKey] || '')}</b>.<br>
        <b>Thiên Di tạm thời của năm (xung chiếu):</b> <b>${esc(oppC.cungKey)} (${esc(oppC.chi)})</b> — Mọi ứng xử bên ngoài xoay quanh chuyện <b>${esc(CY[oppC.cungKey] || '')}</b>.</p>
        ${render5TiersAndLuu(R, C, luuInfo)}
        <h4>Tổ hợp sao ứng nghiệm trong năm ${L.y} (A → B → C + Sao lưu ${L.y})</h4>
        ${renderCRList(C)}
        ${renderRuleList(chainY.slice(0, 14), L.y)}
        ${renderSingleEvents(R, C, 'Cả năm ' + L.y, luuInfo)}
      `;
    } else if (state.activeLevel === 'M') {
      const monthChips = Array.from({ length: 12 }, (_, idx) => {
        const mNum = idx + 1;
        const mc = R.cells[m12(cungThang1 + idx)];
        const mmMatch = buildChainMatches(R, [{ k: 'B', c: B, useLuu: false }, { k: 'C', c: C, useLuu: true }, { k: 'D', c: mc, useLuu: true }], luuInfo, 5);
        const mp = calcPercent(R, mc, mmMatch, C, luuInfo, luuInfo);
        const isOn = mNum === L.m;
        return `<button type="button" class="tdct-chip${isOn ? ' on' : ''}" data-tdct-m="${mNum}">
          <span>Tháng ${mNum}</span>
          <span class="cung-note">${esc(mc.cungKey)} (${esc(mc.chi)})</span>
          <span class="cpct ${mp.cls}">Tốt ${mp.goodPct}%</span>
        </button>`;
      }).join('');

      detailHTML = `
        <div class="tdct-sec-head">
          <span>2. THÁNG ${L.m}${L.leap ? ' (Nhuận)' : ''} ÂL · Nguyệt vận (D): ${esc(D.cungKey)} (${esc(D.chi)})</span>
          <span class="tdct-head-pill">${modeLabel} · Tốt ${pctM.goodPct}%</span>
        </div>
        <p class="tdct-mu" style="margin:0 0 6px">Chọn nhanh 12 tháng Âm lịch năm ${L.y} (${state.mode === 'buudinh' ? 'Bửu Đình: Tháng 1 cố định tại Dần' : 'Nam Phái: khởi từ Tiểu vận C'}):</p>
        <div class="tdct-sub-grid no-copy">${monthChips}</div>
        ${renderMeterBar(pctM, `Tháng ${L.m} ÂL (${modeLabel})`)}
        <p><b>Cung Nguyệt vận (D - Tháng ${L.m} ÂL):</b> <b>${esc(D.cungKey)} (${esc(D.can || '')} ${esc(D.chi)})</b> — Trọng tâm tháng: <b>${esc(CY[D.cungKey] || '')}</b>.<br>
        <b>Thiên Di tạm thời của tháng:</b> <b>${esc(oppD.cungKey)} (${esc(oppD.chi)})</b> — Ra ngoài hay đụng chạm việc <b>${esc(CY[oppD.cungKey] || '')}</b>.</p>
        ${render5TiersAndLuu(R, D, luuInfo)}
        <h4>Tổ hợp sao ứng nghiệm Tháng ${L.m} ÂL (B → C → D + Sao lưu ${L.y})</h4>
        ${renderCRList(D)}
        ${renderRuleList(chainM.slice(0, 12), L.y)}
        ${renderSingleEvents(R, D, 'Tháng ' + L.m + ' ÂL', luuInfo)}
      `;
    } else if (state.activeLevel === 'D') {
      const monthDays = getLunarMonthDays(L.m, L.y, L.leap);
      const dayChips = monthDays.map(item => {
        const ec = state.mode === 'buudinh'
          ? R.cells[m12(item.chiNgayIdx)]
          : R.cells[m12(D.idx + (item.ld - 1))];
        const dmMatch = buildChainMatches(R, [{ k: 'C', c: C, useLuu: true }, { k: 'D', c: D, useLuu: true }, { k: 'E', c: ec, useLuu: true }], luuInfo, 5);
        const dp = calcPercent(R, ec, dmMatch, D, luuInfo, luuInfo);
        const isOn = item.ld === L.d;
        const chiNgayStr = CHI[item.chiNgayIdx];
        return `<button type="button" class="tdct-chip${isOn ? ' on' : ''}" data-tdct-d="${item.ld}" data-sd="${item.sd.d}" data-sm="${item.sd.m}" data-sy="${item.sd.y}">
          <span>Ngày ${item.ld} <small class="dl-note">(${item.sd.d}/${item.sd.m} DL)</small></span>
          <span class="cung-note">${esc(ec.cungKey)} (${esc(ec.chi)})${state.mode === 'namphai' ? ' · ' + chiNgayStr : ''}</span>
          <span class="cpct ${dp.cls}">Tốt ${dp.goodPct}%</span>
        </button>`;
      }).join('');

      detailHTML = `
        <div class="tdct-sec-head">
          <span>3. NGÀY ${dd}/${mm}/${yy} DL — tức ${L.d}/${L.m}${L.leap ? ' (Nhuận)' : ''} ÂL · Nhật vận (E): ${esc(E.cungKey)} (${esc(E.chi)})</span>
          <span class="tdct-head-pill">${modeLabel} · Ngày ${CAN[canNgayIdx]} ${CHI[chiNgayIdx]}</span>
        </div>
        <p class="tdct-mu" style="margin:0 0 6px">Menu phụ ${monthDays.length} ngày Âm lịch Tháng ${L.m}${L.leap ? ' (Nhuận)' : ''}/${L.y} (kèm ngày Dương lịch <b>DL</b> &amp; cung theo ${modeLabel}):</p>
        <div class="tdct-day-grid no-copy">${dayChips}</div>
        ${renderMeterBar(pctD, `Ngày ${L.d}/${L.m} ÂL (${modeLabel})`)}
        <p><b>Cung Nhật vận (E - Ngày ${L.d} ÂL, ${CAN[canNgayIdx]} ${CHI[chiNgayIdx]}):</b> <b>${esc(E.cungKey)} (${esc(E.can || '')} ${esc(E.chi)})</b> — Việc trong ngày liên quan: <b>${esc(CY[E.cungKey] || '')}</b>.<br>
        <b>Thiên Di tạm thời của ngày:</b> <b>${esc(oppE.cungKey)} (${esc(oppE.chi)})</b> — Ra ngoài giao tiếp, gặp gỡ liên quan đến <b>${esc(CY[oppE.cungKey] || '')}</b>.</p>
        ${render5TiersAndLuu(R, E, luuInfo)}
        <h4>Tổ hợp sao &amp; Sự việc trong Ngày ${L.d}/${L.m} ÂL (C → D → E + Sao lưu ${L.y})</h4>
        ${renderCRList(E)}
        ${renderRuleList(chainD.slice(0, 12), L.y)}
        ${renderSingleEvents(R, E, 'Trong ngày ' + L.d + '/' + L.m + ' ÂL', luuInfo)}
      `;
    } else {
      const hourChips = CHI.map((ch, idx) => {
        const hc = R.cells[m12(E.idx + idx)];
        const hmMatch = buildChainMatches(R, [{ k: 'D', c: D, useLuu: true }, { k: 'E', c: E, useLuu: true }, { k: 'F', c: hc, useLuu: true }], luuInfo, 5);
        const hp = calcPercent(R, hc, hmMatch, E, luuInfo, luuInfo);
        const isOn = idx === hiIdx;
        const pickH = idx === 0 ? 0 : idx * 2 - 1;
        return `<button type="button" class="tdct-chip${isOn ? ' on' : ''}" data-tdct-h="${pickH}">
          <span>Giờ ${ch}</span>
          <span class="dl-note">${GIO_RANGE[idx]}</span>
          <span class="cung-note">${esc(hc.cungKey)} (${esc(hc.chi)})</span>
          <span class="cpct ${hp.cls}">Tốt ${hp.goodPct}%</span>
        </button>`;
      }).join('');

      detailHTML = `
        <div class="tdct-sec-head">
          <span>4. GIỜ ${CHI[hiIdx].toUpperCase()} (${GIO_RANGE[hiIdx]}) · Canh vận (F): ${esc(F.cungKey)} (${esc(F.chi)})</span>
          <span class="tdct-head-pill">${modeLabel} · Tốt ${pctH.goodPct}%</span>
        </div>
        <p class="tdct-mu" style="margin:0 0 6px">Lưới 12 khung giờ khởi Tý tại cung Nhật vận E (${esc(E.cungKey)} - ${esc(E.chi)}):</p>
        <div class="tdct-sub-grid no-copy">${hourChips}</div>
        ${renderMeterBar(pctH, `Giờ ${CHI[hiIdx]} (${GIO_RANGE[hiIdx]})`)}
        <p><b>Cung Canh vận (F - Giờ ${CAN[canGioIdx]} ${CHI[hiIdx]}):</b> <b>${esc(F.cungKey)} (${esc(F.can || '')} ${esc(F.chi)})</b> — Tác động trực tiếp: <b>${esc(CY[F.cungKey] || '')}</b>.<br>
        <b>Thiên Di tạm thời của giờ:</b> <b>${esc(oppF.cungKey)} (${esc(oppF.chi)})</b> — <b>${esc(CY[oppF.cungKey] || '')}</b>.</p>
        ${render5TiersAndLuu(R, F, luuInfo)}
        <h4>Sự việc dễ ứng nghiệm trong Giờ ${CHI[hiIdx]} (D → E → F + Sao lưu ${L.y})</h4>
        ${renderCRList(F)}
        ${renderRuleList(chainH.slice(0, 12), L.y)}
        ${renderSingleEvents(R, F, 'Giờ ' + CHI[hiIdx], luuInfo)}
      `;
    }

    const hourOpts = Array.from({ length: 24 }, (_, i) => {
      const hChi = CHI[Math.floor(((i + 1) % 24) / 2)];
      return `<option value="${i}"${i === state.pH ? ' selected' : ''}>${String(i).padStart(2, '0')}:00 (Giờ ${hChi}${i === 23 ? ' · Dạ Tý' : ''})</option>`;
    }).join('');

    const levelTabs = [
      { k: 'Y', title: '1. Năm (Tiểu vận C)', sub: `${C.cungKey} (${C.chi})`, p: pctY },
      { k: 'M', title: '2. Tháng (Nguyệt vận D)', sub: `${D.cungKey} (${D.chi})`, p: pctM },
      { k: 'D', title: '3. Ngày (Nhật vận E)', sub: `${E.cungKey} (${E.chi})`, p: pctD },
      { k: 'H', title: '4. Giờ (Canh vận F)', sub: `${F.cungKey} (${F.chi})`, p: pctH }
    ];

    const daTyNote = state.pH === 23
      ? ` <span class="tdct-mu">(Dạ Tý 23h → tính sang ngày ${dd}/${mm}/${yy} DL)</span>`
      : '';

    // Chuẩn hóa tên chủ lá số qua VQV.getSubjectName nếu có, kèm fallback inline
    const subjName = (typeof window !== 'undefined' && window.VQV && typeof window.VQV.getSubjectName === 'function')
      ? window.VQV.getSubjectName(R)
      : ((!R || !R.name || /^(đương số|nguyễn văn a|bạn|nhật vượng)$/i.test(String(R.name).trim())) ? 'Bạn' : String(R.name).trim());

    // Tieu de trang doc lap "Tiên Đoán Đến Từng Giờ"
    wrap.innerHTML = `<div class="tdct-panel">
      <div class="tdct-standalone-head">
        <span>🔮 Tiên Đoán Đến Từng Giờ</span>
        <span style="font-size:12.5px;font-weight:700">${esc(subjName)} · Sao Lưu ${L.y}</span>
      </div>

      <div class="tdct-mode-bar no-copy">
        <button type="button" class="tdct-mode-btn${state.mode === 'namphai' ? ' on' : ''}" data-tdct-mode="namphai">
          Xem Theo Nam Phái
          <small>Tháng 1 từ Tiểu vận C · Ngày đếm thuận từ D</small>
        </button>
        <button type="button" class="tdct-mode-btn${state.mode === 'buudinh' ? ' on' : ''}" data-tdct-mode="buudinh">
          Xem Theo Bửu Đình
          <small>Tháng 1 tại Dần · Ngày theo Chi Can Chi ngày</small>
        </button>
      </div>

      <div class="tdct-box">
        <div class="tdct-ctl no-copy">
          <label>Giờ Dương lịch (0-23h)
            <select data-tdct-in="pH">${hourOpts}</select>
          </label>
          <label>Ngày Dương lịch
            <input type="number" min="1" max="31" value="${state.pD}" data-tdct-in="pD">
          </label>
          <label>Tháng Dương lịch
            <input type="number" min="1" max="12" value="${state.pM}" data-tdct-in="pM">
          </label>
          <label>Năm Dương lịch
            <input type="number" min="1900" max="2100" value="${state.pY}" data-tdct-in="pY">
          </label>
          <div class="tdct-ctl-today">
            <button type="button" class="tdct-today-btn" data-tdct-today="1" style="width:100%">📅 Hôm nay</button>
          </div>
        </div>

        <div class="tdct-lunar-bar">
          <div>📅 <b>Dương lịch:</b> ${String(state.pH).padStart(2, '0')}h00 ngày <b>${state.pD}/${state.pM}/${state.pY}</b>${daTyNote}</div>
          <div class="tdct-kl">🌙 <b>Quy đổi Âm lịch:</b> Giờ <b>${CAN[canGioIdx]} ${CHI[hiIdx]}</b> (${GIO_RANGE[hiIdx]}), Ngày <b>${L.d}</b> (${CAN[canNgayIdx]} ${CHI[chiNgayIdx]}) Tháng <b>${L.m}${L.leap ? ' (Nhuận)' : ''}</b> (${CAN[canThangIdx]} ${CHI[chiThangIdx]}) Năm <b>${L.y} (${esc(luuInfo.canChi)})</b> — <b>${tuoi} tuổi ÂL</b></div>
        </div>

        <div class="tdct-chain-strip">
          <span><b>Chuỗi A→F (${modeLabel}):</b></span>
          <span><b>A:</b> 6 cung Gốc</span>
          <span>→ <b>B (Đại vận):</b> ${esc(B.cungKey)} (${esc(B.hang)})</span>
          <span>→ <b>C (Năm):</b> ${esc(C.cungKey)} (${esc(C.chi)})</span>
          <span>→ <b>D (Tháng ${L.m}):</b> ${esc(D.cungKey)} (${esc(D.chi)})</span>
          <span>→ <b>E (Ngày ${L.d}):</b> ${esc(E.cungKey)} (${esc(E.chi)})</span>
          <span>→ <b>F (Giờ ${CHI[hiIdx]}):</b> ${esc(F.cungKey)} (${esc(F.chi)})</span>
        </div>
      </div>

      <div class="tdct-tabs no-copy">
        ${levelTabs.map(t => `<button type="button" class="tdct-tab${state.activeLevel === t.k ? ' on' : ''}" data-tdct-lvl="${t.k}">
          <span>${t.title}</span>
          <span class="tdct-tab-sub">${esc(t.sub)}</span>
          <span class="tdct-pct-pill ${t.p.cls}">Tốt ${t.p.goodPct}%</span>
        </button>`).join('')}
      </div>

      <div class="tdct-body">${detailHTML}</div>

      <div class="vqv-luan-footer-menu no-copy">
        <span class="vqv-footer-label">📖 Chuyển nhanh cấp Tiên Đoán:</span>
        <div class="vqv-footer-tabs">
          ${levelTabs.map(t => `<button type="button" class="vqv-footer-tab-btn${state.activeLevel === t.k ? ' active' : ''}" data-tdct-lvl="${t.k}" data-tdct-foot="1">${t.title}</button>`).join('')}
        </div>
      </div>

      <p class="tdct-mu" style="margin:8px 0 0">Áp dụng 5 bậc Tam phương tứ hướng (Tọa thủ → Xung chiếu → Tam hợp → Nhị hợp → Lục hội) &amp; tích hợp tự động ~30+ Sao Lưu năm ${L.y} (${esc(luuInfo.canChi)}) không phụ thuộc bộ lọc hiển thị trên lá số.</p>
    </div>`;
    reflowSplitGrids(wrap);
  }

  // ===== 8B. MOUNT VAO #vqv-split-stage & TACH LUOI 2 COT KHI VUOT DAY LA SO =====
  function ensureMount() {
    if (typeof document === 'undefined') return null;
    let wrap = document.getElementById('tdct-wrap');
    // Khong di chuyen #tdct-wrap neu dang nam trong accordion cua Tong Luan
    if (wrap && wrap.closest('#acc-root, #pa5-tl-reading')) return wrap;

    const stage = document.getElementById('vqv-split-stage');
    const chart = document.getElementById('vqv-split-chart');
    // Chi mount vao #vqv-split-stage neu stage khong chua panel truong phai khac (tranh de tu-vi-nam-phai)
    const hasOtherPrimary = stage && !!stage.querySelector(
      '#tkt-lg, #tv-luong-panel, #tv-khamthien-panel, #tv-tvud-panel, #tv-tvhd-panel, #tv-luan, #m48-wrap, #tv-phu'
    );

    if (stage && !hasOtherPrimary) {
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.id = 'tdct-wrap';
      }
      if (chart && chart.parentNode === stage) {
        if (wrap.parentNode !== stage || chart.nextElementSibling !== wrap) {
          stage.insertBefore(wrap, chart.nextSibling);
        }
      } else if (wrap.parentNode !== stage) {
        stage.appendChild(wrap);
      }
      return wrap;
    }

    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'tdct-wrap';
      const fallbackHost = document.getElementById('tv-app') || document.body;
      if (fallbackHost) fallbackHost.appendChild(wrap);
    }
    return wrap;
  }

  // Tach the nam canh cot trai #vqv-split-chart ra .tdct-card-lead (non-BFC) de luoi ben duoi day la so bung du 2 cot (~1128px)
  function reflowSplitGrids(wrap) {
    if (!wrap || typeof window === 'undefined') return;

    // Khoi phuc cac the da tach truoc khi do lai kich thuoc
    wrap.querySelectorAll('.tdct-card-lead').forEach(lead => {
      const nextGrid = lead.nextElementSibling;
      if (nextGrid && (nextGrid.classList.contains('tdct-rule-grid') || nextGrid.classList.contains('tdct-tier-grid'))) {
        while (lead.lastElementChild) {
          nextGrid.insertBefore(lead.lastElementChild, nextGrid.firstElementChild);
        }
        nextGrid.style.display = '';
      }
      lead.remove();
    });

    const stage = document.getElementById('vqv-split-stage');
    const chart = document.getElementById('vqv-split-chart');
    if (!stage || !chart || wrap.parentNode !== stage || window.innerWidth < 981) return;
    if (window.getComputedStyle(chart).float !== 'left') return;

    const chartBottom = chart.getBoundingClientRect().bottom;
    wrap.querySelectorAll('.tdct-rule-grid, .tdct-tier-grid').forEach(grid => {
      if (grid.offsetParent === null || grid.children.length < 2) return;
      const gRect = grid.getBoundingClientRect();
      if (gRect.top < chartBottom - 2 && gRect.bottom > chartBottom + 16) {
        const lead = document.createElement('div');
        lead.className = 'tdct-card-lead';
        grid.parentNode.insertBefore(lead, grid);
        while (grid.children.length > 0 && grid.getBoundingClientRect().top < chartBottom - 2) {
          lead.appendChild(grid.firstElementChild);
        }
        if (!lead.children.length) {
          lead.remove();
        } else if (!grid.children.length) {
          grid.style.display = 'none';
        }
      }
    });
  }

  // ===== 9. XU LY SU KIEN NGUOI DUNG & HOOK WINDOW.TV_R =====
  function setSolarFromLunarDate(sd) {
    if (state.pH === 23) {
      // Da Ty 23h tinh sang ngay hom sau nen lui lai 1 ngay DL de giu dung ngay AL dich
      const prev = new Date(sd.y, sd.m - 1, sd.d - 1);
      state.pY = prev.getFullYear();
      state.pM = prev.getMonth() + 1;
      state.pD = prev.getDate();
    } else {
      state.pY = sd.y;
      state.pM = sd.m;
      state.pD = sd.d;
    }
  }

  function wireWrapEvents(wrap) {
    if (!wrap || wrap._tdctWired) return;
    wrap._tdctWired = true;

    wrap.addEventListener('click', function (e) {
      const luuToggleBtn = e.target.closest('[data-tdct-luu-toggle]');
      if (luuToggleBtn) {
        state.showLuuDetails = !state.showLuuDetails;
        render();
        return;
      }

      const modeBtn = e.target.closest('[data-tdct-mode]');
      if (modeBtn) {
        const m = modeBtn.getAttribute('data-tdct-mode');
        if (m === 'namphai' || m === 'buudinh') {
          state.mode = m;
          render();
        }
        return;
      }

      const lvlBtn = e.target.closest('[data-tdct-lvl]');
      if (lvlBtn) {
        state.activeLevel = lvlBtn.getAttribute('data-tdct-lvl');
        render();
        if (lvlBtn.getAttribute('data-tdct-foot') === '1') {
          const tabBar = wrap.querySelector('.tdct-tabs');
          if (tabBar && tabBar.scrollIntoView) {
            try { tabBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (err) {}
          }
        }
        return;
      }

      const todayBtn = e.target.closest('[data-tdct-today]');
      if (todayBtn) {
        const d = new Date();
        state.pY = d.getFullYear();
        state.pM = d.getMonth() + 1;
        state.pD = d.getDate();
        state.pH = d.getHours();
        render();
        return;
      }

      const mBtn = e.target.closest('[data-tdct-m]');
      if (mBtn) {
        const targetM = +mBtn.getAttribute('data-tdct-m');
        let dd = state.pD, mm = state.pM, yy = state.pY;
        if (state.pH === 23) {
          const dt = new Date(state.pY, state.pM - 1, state.pD + 1);
          dd = dt.getDate(); mm = dt.getMonth() + 1; yy = dt.getFullYear();
        }
        const curL = s2l(dd, mm, yy);
        const days = getLunarMonthDays(targetM, curL.y, 0);
        const pick = days[Math.min(curL.d, days.length) - 1];
        if (pick) setSolarFromLunarDate(pick.sd);
        state.activeLevel = 'M';
        render();
        return;
      }

      const dBtn = e.target.closest('[data-tdct-d]');
      if (dBtn) {
        const sd = {
          d: +dBtn.getAttribute('data-sd'),
          m: +dBtn.getAttribute('data-sm'),
          y: +dBtn.getAttribute('data-sy')
        };
        setSolarFromLunarDate(sd);
        state.activeLevel = 'D';
        render();
        return;
      }

      const hBtn = e.target.closest('[data-tdct-h]');
      if (hBtn) {
        state.pH = +hBtn.getAttribute('data-tdct-h');
        state.activeLevel = 'H';
        render();
      }
    });

    wrap.addEventListener('change', function (e) {
      const key = e.target.getAttribute('data-tdct-in');
      if (!key) return;
      const v = parseInt(e.target.value, 10);
      if (key === 'pY') state.pY = Math.min(2100, Math.max(1900, isNaN(v) ? now.getFullYear() : v));
      else if (key === 'pM') state.pM = Math.min(12, Math.max(1, isNaN(v) ? 1 : v));
      else if (key === 'pD') state.pD = Math.min(31, Math.max(1, isNaN(v) ? 1 : v));
      else if (key === 'pH') state.pH = Math.min(23, Math.max(0, isNaN(v) ? 0 : v));
      // Gioi han ngay Duong lich hop le theo thang/nam (tranh tran 30/2, 31/4...)
      const maxSolarD = new Date(state.pY, state.pM, 0).getDate();
      if (state.pD > maxSolarD) state.pD = maxSolarD;
      render();
    });
  }

  function syncFromChart(force, fromOpen) {
    const wrap = ensureMount();
    if (!wrap) return false;
    injectStyles();
    wireWrapEvents(wrap);

    // Lazy-render tren trang co accordion: chi dung DOM khi muc dang mo
    if (!fromOpen && typeof window !== 'undefined' && window.__VQV_isPanelClosed && window.__VQV_isPanelClosed('tdct-wrap')) {
      state.lastChartSig = '';
      return true;
    }

    const R = (typeof window !== 'undefined') ? window.TV_R : null;
    if (!R || !Array.isArray(R.cells)) {
      if (force) render();
      return false;
    }

    const sig = [
      R.name, R.nx, R.menhChi, R.gioChi,
      R.solar ? `${R.solar.d}/${R.solar.m}/${R.solar.y}/${R.solar.timeStr}` : '',
      R.opts ? `${R.opts.gender}|${R.opts.bang}|${R.opts.kvlMode}` : ''
    ].join('|');

    if (R.nx && state.lastChartNx !== R.nx) {
      state.lastChartNx = R.nx;
      state.pY = R.nx;
    }

    if (force || sig !== state.lastChartSig) {
      state.lastChartSig = sig;
      render();
    }
    return true;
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
    ensureMount();
    injectStyles();
    if (typeof window !== 'undefined') {
      window.__VQV_PANEL_RENDERERS = window.__VQV_PANEL_RENDERERS || {};
      window.__VQV_PANEL_RENDERERS['tdct-wrap'] = function () {
        syncFromChart(true, true);
      };
    }
    syncFromChart(true, false);

    document.addEventListener('tv:render', function () {
      syncFromChart(true, false);
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => reflowSplitGrids(document.getElementById('tdct-wrap')));
      }
    });

    if (typeof window !== 'undefined') {
      let reflowRaf = 0;
      const scheduleReflow = function () {
        if (reflowRaf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(reflowRaf);
        const runReflow = () => reflowSplitGrids(document.getElementById('tdct-wrap'));
        if (typeof requestAnimationFrame === 'function') reflowRaf = requestAnimationFrame(runReflow);
        else setTimeout(runReflow, 30);
      };
      window.addEventListener('resize', scheduleReflow);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleReflow);
      }
      const chart = document.getElementById('vqv-split-chart');
      if (chart && typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(scheduleReflow).observe(chart);
      }
    }

    // Du phong truong hop window.TV_R duoc gan muon luc khoi tao hoac khoi phuc tu cache
    let tries = 0;
    const timer = setInterval(function () {
      tries++;
      const ok = syncFromChart(false, false);
      if (ok || tries >= 40) clearInterval(timer);
    }, 150);

    const board = document.getElementById('tv-board');
    if (board && typeof MutationObserver !== 'undefined') {
      let mutTimer = null;
      new MutationObserver(function (muts) {
        if (isOverlayOnlyMutation(muts)) return;
        clearTimeout(mutTimer);
        mutTimer = setTimeout(function () { syncFromChart(false, false); }, 80);
      }).observe(board, { childList: true });
    }
  }

  // API noi bo ho tro kiem thu / goi lai neu can
  if (typeof window !== 'undefined') {
    window.__TDCT = {
      render,
      syncFromChart,
      ensureMount,
      reflowSplitGrids,
      s2l,
      l2s,
      getLunarMonthDays,
      getLuuYear,
      reach5,
      calcCellsForTime,
      state
    };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})();
