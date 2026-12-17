/* ============================================================================
 * VQV_PALACE_PRO — Engine Luận Giải Từng Cung Chuyên Sâu (Trang Chủ)
 * Chắt lọc tinh túy Nam Phái (Tam Phương Tứ Chính, Giáp Cung, Bộ Sao, Đắc Hãm,
 * Tuần/Triệt, Bửu Đình, Hiện Đại) & Bắc Phái (Khâm Thiên Thể–Dụng, Ngã/Tha cung,
 * Lai Nhân Cung, Phi Tinh Lương Phái 18 sao & Xuyến liên Phi Hóa).
 * Hỗ trợ 2 chế độ đọc:
 *   - 'plain' ('📖 Đọc suôn' — mặc định): Mạch lạc, đời thực, hạn chế tên sao & thuật ngữ.
 *   - 'stars' ('🌟 Đọc có giải thích về sao'): Chi tiết bộ sao, chính phụ tinh, Tứ Hóa.
 * ============================================================================ */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.VQV_PALACE_PRO = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this), function () {
  'use strict';

  var M12 = function (n) { return ((n % 12) + 12) % 12; };

  var PALACE_META = {
    'Mệnh':       { plain: 'Bản Mệnh & Tính Cách',       topic: 'bản thân và tính cách',             icon: '💼', dom: 'core',   summaryDesc: 'cốt cách, tâm tính, ý chí và cách ứng xử gốc' },
    'Quan Lộc':   { plain: 'Công Việc & Sự Nghiệp',       topic: 'công việc và sự nghiệp',            icon: '🏆', dom: 'career', summaryDesc: 'hướng nghề nghiệp, phong cách làm việc và uy tín' },
    'Tài Bạch':   { plain: 'Tiền Bạc & Thu Nhập',         topic: 'tiền bạc và thu nhập',              icon: '💰', dom: 'money',  summaryDesc: 'cách kiếm tiền, dòng tiền lưu động và thói quen chi tiêu' },
    'Phu Thê':    { plain: 'Hôn Nhân & Bạn Đời',          topic: 'hôn nhân và người bạn đời',         icon: '❤️', dom: 'love',   summaryDesc: 'duyên vợ chồng, nét bạn đời và cách giữ hòa khí' },
    'Tật Ách':    { plain: 'Sức Khỏe & Áp Lực',           topic: 'sức khỏe và thể chất',              icon: '🩺', dom: 'health', summaryDesc: 'thể trạng, hệ cơ quan cần giữ và sức chịu đựng áp lực' },
    'Phúc Đức':   { plain: 'Phúc Phần & Tinh Thần',       topic: 'đời sống tinh thần và phúc phần',   icon: '🍀', dom: 'lucky',  summaryDesc: 'đời sống nội tâm, căn khí dòng họ và hậu thuẫn vô hình' },
    'Phụ Mẫu':    { plain: 'Cha Mẹ, Cấp Trên & Học Vấn',  topic: 'cha mẹ, cấp trên và học vấn',       icon: '🏡', dom: 'family', summaryDesc: 'duyên với cha mẹ, trưởng bối, bằng cấp và giấy tờ' },
    'Điền Trạch': { plain: 'Nhà Cửa, Đất Đai & Gia Đạo',  topic: 'nhà cửa, đất đai và gia đạo',       icon: '🏠', dom: 'home',   summaryDesc: 'tài sản tích lũy, chỗ ở lâu dài và không khí mái ấm' },
    'Nô Bộc':     { plain: 'Bạn Bè & Cộng Sự',            topic: 'bạn bè, đồng nghiệp và cộng sự',    icon: '🤝', dom: 'social', summaryDesc: 'chất lượng bạn bè, đồng nghiệp, đối tác và cộng sự' },
    'Thiên Di':   { plain: 'Ra Ngoài & Đi Xa',            topic: 'việc ra ngoài và đi xa',            icon: '🧭', dom: 'outer',  summaryDesc: 'diện mạo xã giao, cơ hội đi xa và môi trường bên ngoài' },
    'Tử Tức':     { plain: 'Con Cái & Dự Án Mới',         topic: 'con cái và các dự án mới',          icon: '🌱', dom: 'child',  summaryDesc: 'duyên con cái, lớp kế cận và các dự án mới khởi tạo' },
    'Huynh Đệ':   { plain: 'Anh Em & Quỹ Dự Phòng',       topic: 'anh chị em và quỹ tiền dự phòng',   icon: '👥', dom: 'sib',    summaryDesc: 'tình cảm anh chị em, mẹ đẻ và quỹ tiền mặt dự phòng' }
  };

  var NGA_CUNG = ['Mệnh', 'Tài Bạch', 'Quan Lộc', 'Điền Trạch', 'Tật Ách', 'Phúc Đức'];

  var BRIGHT_NAMES = ['Hãm địa', 'Bình hòa', 'Đắc địa', 'Vượng địa', 'Miếu địa'];
  var BRIGHT_MAP = {
    'Tử Vi':     [1, 2, 3, 1, 3, 1, 4, 2, 3, 1, 2, 1],
    'Thiên Cơ':  [2, 2, 3, 4, 0, 3, 4, 2, 3, 4, 0, 3],
    'Thái Dương':[0, 0, 3, 3, 3, 4, 4, 2, 2, 1, 0, 0],
    'Vũ Khúc':   [3, 4, 2, 1, 4, 1, 3, 4, 2, 1, 4, 1],
    'Thiên Đồng':[3, 0, 2, 4, 1, 1, 2, 0, 1, 4, 0, 3],
    'Liêm Trinh':[1, 4, 2, 0, 2, 3, 1, 4, 2, 0, 2, 3],
    'Thiên Phủ': [4, 4, 3, 1, 4, 1, 3, 4, 3, 1, 4, 2],
    'Thái Âm':   [3, 2, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4],
    'Tham Lang': [0, 3, 1, 0, 4, 0, 0, 3, 1, 0, 4, 0],
    'Cự Môn':    [3, 0, 3, 4, 0, 0, 3, 0, 3, 4, 1, 3],
    'Thiên Tướng':[3, 4, 3, 0, 3, 1, 3, 4, 3, 0, 3, 1],
    'Thiên Lương':[3, 3, 4, 4, 3, 0, 4, 3, 0, 4, 0, 0],
    'Thất Sát':  [3, 4, 4, 0, 1, 0, 3, 4, 4, 0, 1, 0],
    'Phá Quân':  [3, 3, 0, 1, 4, 0, 3, 3, 0, 1, 4, 0]
  };

  var CAT_PRIORITY = [
    'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Lộc Tồn',
    'Tả Phụ', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt',
    'Văn Xương', 'Văn Khúc', 'Thiên Mã', 'Ân Quang',
    'Thiên Quý', 'Phượng Các', 'Long Trì', 'Thanh Long',
    'Quốc Ấn', 'Tướng Quân', 'Hồng Loan', 'Đào Hoa'
  ];

  var SAT_PRIORITY = [
    'Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La',
    'Hỏa Tinh', 'Linh Tinh', 'Thiên Hình', 'Đại Hao', 'Tiểu Hao',
    'Bạch Hổ', 'Tang Môn', 'Cô Thần', 'Quả Tú', 'Thiên Không', 'Phục Binh'
  ];

  /* Quy tắc Giáp Cung (2 cung liền kề hai bên kẹp bản cung) */
  var GIAP_CUNG_RULES = [
    {
      id: 'giap_xuong_khuc', a: 'Văn Xương', b: 'Văn Khúc', polarity: 'good',
      name: 'Giáp Xương – Khúc',
      plain: 'Hoàn cảnh xung quanh mang lại nền tảng tri thức, sự khéo léo trong ăn nói và giấy tờ hỗ trợ',
      stars: 'Hai cung kẹp bên có Văn Xương – Văn Khúc (Giáp Xương Khúc): tăng độ nhạy bén, học thuật và uy tín văn thư'
    },
    {
      id: 'giap_ta_huu', a: 'Tả Phụ', b: 'Hữu Bật', polarity: 'good',
      name: 'Giáp Tả – Hữu',
      plain: 'Luôn có người sẵn sàng đỡ đần, kề vai sát cánh từ hai phía khi cần triển khai việc lớn',
      stars: 'Hai cung kẹp bên có Tả Phụ – Hữu Bật (Giáp Tả Hữu): được trợ lực cộng sự và quý nhân song hành'
    },
    {
      id: 'giap_khoi_viet', a: 'Thiên Khôi', b: 'Thiên Việt', polarity: 'good',
      name: 'Giáp Khôi – Việt',
      plain: 'Dễ gặp người có vị thế nâng đỡ âm thầm lẫn công khai trong những bước ngoặt quan trọng',
      stars: 'Hai cung kẹp bên có Thiên Khôi – Thiên Việt (Giáp Quý): quý nhân bề trên hộ vệ hai đầu'
    },
    {
      id: 'giap_nhat_nguyet', a: 'Thái Dương', b: 'Thái Âm', polarity: 'good',
      name: 'Giáp Nhật – Nguyệt',
      plain: 'Có sự nâng đỡ hài hòa cả về danh tiếng lẫn chiều sâu tích lũy từ hoàn cảnh xung quanh',
      stars: 'Giáp Thái Dương – Thái Âm (Nhật Nguyệt giáp cung): tăng khí chất sáng sủa và điểm tựa âm dương hài hòa'
    },
    {
      id: 'giap_quang_quy', a: 'Ân Quang', b: 'Thiên Quý', polarity: 'good',
      name: 'Giáp Quang – Quý',
      plain: 'Gặp chuyện khó thường có sự bao bọc, nể trọng và nhân duyên tốt giúp gỡ rối nhẹ nhàng',
      stars: 'Giáp Ân Quang – Thiên Quý: tạo lớp ân phúc che chở và thiện duyên xung quanh'
    },
    {
      id: 'giap_thai_toa', a: 'Tam Thai', b: 'Bát Tọa', polarity: 'good',
      name: 'Giáp Thai – Tọa',
      plain: 'Phong thái và vị thế được giữ gìn đàng hoàng, ít bị lấn át bởi môi trường',
      stars: 'Giáp Tam Thai – Bát Tọa: nâng đỡ thể diện, tác phong và nền nếp ổn định'
    },
    {
      id: 'giap_loc_quyen', a: 'Hóa Lộc|Lộc Tồn', b: 'Hóa Quyền|Hóa Lộc', polarity: 'good',
      name: 'Giáp Lộc – Quyền / Song Lộc',
      plain: 'Hoàn cảnh xung quanh tạo sẵn nguồn lực tài chính và quyền chủ động để bạn phát huy',
      stars: 'Giáp Lộc – Quyền / Song Lộc kẹp cung: hai bên hội tụ tài nguyên và thực quyền nâng đỡ'
    },
    {
      id: 'giap_khong_kiep', a: 'Địa Không|Thiên Không (BĐ)|Thiên Không(BĐ)', b: 'Địa Kiếp', polarity: 'bad',
      name: 'Giáp Không – Kiếp',
      plain: 'Thời đầu thường phải tự lực vất vả, thành quả bền đến từ mồ hôi công sức; nếu xung quanh không dồn thêm nhiều bất lợi chi tiêu và tranh chấp pháp lý thì vẫn tận dụng được đòn bẩy vốn vay có kiểm soát, chỉ tuyệt đối tránh làm liều khi tụ thêm rủi ro giấy tờ',
      stars: 'Hai bên kẹp Địa Không/Thiên Không (BĐ) – Địa Kiếp (Giáp Không Kiếp): thuở ban đầu vất vả mới bền; nếu sạch Lục sát + Hao Bại và Kỵ/Hình thì chưa hẳn xấu (dễ Dụng đòn bẩy vay ngân hàng), chỉ xấu nặng khi hội thêm Kình/Đà/Hỏa/Linh + Hao Bại và Kỵ/Hình (dễ làm liều, vướng pháp luật)'
    },
    {
      id: 'giap_kinh_da', a: 'Kình Dương', b: 'Đà La', polarity: 'bad',
      name: 'Giáp Kình – Đà',
      plain: 'Thường có cảm giác bị sức ép cạnh tranh và sự chần chừ, giằng co từ những yếu tố xung quanh',
      stars: 'Hai bên kẹp Kình Dương – Đà La (Giáp Kình Đà — thường đi kèm thế Lộc Tồn): tạo sức ép kẹp trục, đòi hỏi bản lĩnh giữ nguyên tắc'
    },
    {
      id: 'giap_hoa_linh', a: 'Hỏa Tinh', b: 'Linh Tinh', polarity: 'bad',
      name: 'Giáp Hỏa – Linh',
      plain: 'Nhịp độ xung quanh dễ thúc ép gấp gáp, cần giữ cái đầu lạnh để tránh nóng vội',
      stars: 'Hai bên kẹp Hỏa Tinh – Linh Tinh (Giáp Hỏa Linh): tăng áp lực hối thúc và căng thẳng tinh thần'
    },
    {
      id: 'giap_hinh_ky', a: 'Thiên Hình', b: 'Hóa Kỵ', polarity: 'bad',
      name: 'Giáp Hình – Kỵ',
      plain: 'Dễ vướng soi xét nguyên tắc hoặc hiểu lầm về giấy tờ, lời nói nếu làm việc thiếu rạch ròi',
      stars: 'Hai bên kẹp Thiên Hình – Hóa Kỵ (Giáp Hình Kỵ): dễ phát sinh áp lực kỷ luật, giấy tờ và thị phi'
    },
    {
      id: 'giap_co_qua', a: 'Cô Thần', b: 'Quả Tú', polarity: 'bad',
      name: 'Giáp Cô – Quả',
      plain: 'Đôi khi cảm thấy phải tự xoay xở một mình trong mảng này dù bề ngoài vẫn giao tiếp bình thường',
      stars: 'Hai bên kẹp Cô Thần – Quả Tú (Giáp Cô Quả): dễ có khoảng cách tâm lý hoặc xu hướng tự lập kín đáo'
    }
  ];

  /* Tinh túy Khâm Thiên & Sách 672 (Lương Nhược Du): Sinh Niên Tứ Hóa tại 12 cung */
  var SACH672_BY_PALACE = {
    'Mệnh': {
      'Hóa Lộc': { plain: 'tâm tính lạc quan, tùy duyên, ít chấp nhặt nên dễ hòa đồng và ít phải lo cơm áo quá mức', stars: 'Sinh Niên Hóa Lộc tọa Mệnh (Sách 672): lạc quan, nhân duyên tốt, cơm áo đủ đầy và hòa thuận gia đạo' },
      'Hóa Quyền': { plain: 'bản tính tự tin, giàu chủ kiến, thích làm chủ hành vi và dám mở lối tiên phong', stars: 'Sinh Niên Hóa Quyền tọa Mệnh (Sách 672): chủ kiến mạnh, năng động tiên phong, tránh cứng nhắc quá mức' },
      'Hóa Khoa': { plain: 'khí chất ôn hòa, nhã nhặn, trọng danh dự và khi gặp việc khó dễ có quý nhân hoặc tri thức gỡ rối', stars: 'Sinh Niên Hóa Khoa tọa Mệnh (Sách 672): thanh tú văn nhã, trọng danh dự, gặp biến cố dễ có quý nhân hóa giải' },
      'Hóa Kỵ': { plain: 'tâm tính kín đáo, hay giữ tâm sự trong lòng, suy nghĩ sâu và làm việc rất chuyên tâm nhưng dễ tự tạo áp lực', stars: 'Sinh Niên Hóa Kỵ tọa Mệnh (Sách 672): hướng nội, chuyên tâm chịu khó nhưng hay nghĩ sâu và cố chấp' }
    },
    'Phụ Mẫu': {
      'Hóa Lộc': { plain: 'duyên với cha mẹ và cấp trên ôn hòa, dễ được che chở nâng đỡ và thuận lợi học hành, thi cử', stars: 'Sinh Niên Hóa Lộc tại Phụ Mẫu (Văn thư vị): cha mẹ hòa nhã, được cấp trên nâng đỡ, lợi học hành công vụ' },
      'Hóa Quyền': { plain: 'cha mẹ có cá tính mạnh và bản thân có lợi thế học chuyên môn sâu, tuy nhiên nên ăn nói mềm mỏng với người trên', stars: 'Sinh Niên Hóa Quyền tại Phụ Mẫu: cha mẹ chủ kiến mạnh, lợi thi cử chuyên sâu; chú ý nhún nhường với trưởng bối' },
      'Hóa Khoa': { plain: 'cư xử lễ độ, nhã nhặn và giữ được nề nếp tôn trọng giữa các thế hệ', stars: 'Sinh Niên Hóa Khoa tại Phụ Mẫu: khí chất lịch sự, giữ nề nếp lễ giáo tốt với cha mẹ và thầy cô' },
      'Hóa Kỵ': { plain: 'cảm xúc dễ lộ ra nét mặt khiến người trên khó hài lòng, cần nỗ lực thực chất từng bước và giữ minh bạch giấy tờ', stars: 'Sinh Niên Hóa Kỵ tại Phụ Mẫu: dễ có khoảng cách hoặc khác khẩu với trưởng bối; hiếu thuận nhưng học thi cần tự lực chắc' }
    },
    'Phúc Đức': {
      'Hóa Lộc': { plain: 'tinh thần lạc quan, ít so đo, phúc khí hậu thuẫn tốt và có nguồn bồi đắp tài chính tự nhiên', stars: 'Sinh Niên Hóa Lộc tại Phúc Đức (chiếu Tài): tinh thần rộng mở, phúc báo đỡ nạn, hậu vận sung túc' },
      'Hóa Quyền': { plain: 'ý chí cầu tiến cao, coi trọng chất lượng sống và hợp nghề chuyên môn kỹ thuật thu nhập tốt', stars: 'Sinh Niên Hóa Quyền tại Phúc Đức: trọng chất lượng sống, hợp chuyên môn cao; tiết chế sĩ diện và chi tiêu lớn' },
      'Hóa Khoa': { plain: 'tâm tính điềm đạm, biết tu dưỡng chiều sâu nội tâm và hay gặp cơ duyên hóa giải lúc gấp', stars: 'Sinh Niên Hóa Khoa tại Phúc Đức: tâm tĩnh, biết tự điều hòa và dễ gặp quý nhân cứu giải' },
      'Hóa Kỵ': { plain: 'dễ chi tiền cho sở thích cá nhân hoặc suy nghĩ nặng nề, nên làm nghề chuyên sâu nghiên cứu/kỹ thuật và tránh đầu cơ', stars: 'Sinh Niên Hóa Kỵ tại Phúc Đức (xung Tài Bạch): hay suy tư cố chấp, tránh đầu cơ hay ôm hàng tồn kho lớn' }
    },
    'Điền Trạch': {
      'Hóa Lộc': { plain: 'gia đình hòa thuận, có duyên sớm sở hữu nhà đất hoặc kinh doanh ngay tại nhà', stars: 'Sinh Niên Hóa Lộc tại Điền Trạch (Thu Tàng vị): gia đạo ấm êm, có duyên điền sản và kinh doanh tại gia' },
      'Hóa Quyền': { plain: 'có ý chí tự gây dựng cơ ngơi khang trang, thích hợp đầu tư nhà cửa hoặc mở cơ sở riêng', stars: 'Sinh Niên Hóa Quyền tại Điền Trạch: cơ ngơi vững, hợp tự mở cơ sở kinh doanh hoặc bất động sản' },
      'Hóa Khoa': { plain: 'nếp nhà thanh nhã, gia phong nề nếp, đời sống bình dị mà ít tranh chấp', stars: 'Sinh Niên Hóa Khoa tại Điền Trạch: gia phong nề nếp, sinh hoạt thanh nhã, ít xung đột' },
      'Hóa Kỵ': { plain: 'cần chắt chiu giữ gìn tài sản từng bước chắc chắn, sống tiết kiệm sẽ tích tiểu thành đại', stars: 'Sinh Niên Hóa Kỵ tại Điền Trạch (1–6 Tài): hợp lối sống tiết kiệm tích tiểu thành đại, chú ý áp lực sinh hoạt gia đình' }
    },
    'Quan Lộc': {
      'Hóa Lộc': { plain: 'công việc thường trôi chảy, dễ có cơ hội đều đặn và tạo hình ảnh tốt trong mắt bạn đời lẫn đồng nghiệp', stars: 'Sinh Niên Hóa Lộc tại Quan Lộc (Khí số vị): công việc thuận lợi, đơn hàng đều; giữ ranh giới tình cảm công sở' },
      'Hóa Quyền': { plain: 'năng lực làm việc mạnh, ứng biến nhanh, rất hợp vai trò quản lý hoặc chuyên môn kỹ thuật cao', stars: 'Sinh Niên Hóa Quyền tại Quan Lộc: năng lực điều hành mạnh, ứng biến giỏi, hợp lãnh đạo và chuyên môn cao' },
      'Hóa Khoa': { plain: 'công danh có người nâng đỡ đúng lúc, tác phong điềm đạm và hợp việc lập kế hoạch, văn phòng', stars: 'Sinh Niên Hóa Khoa tại Quan Lộc: gặp quý nhân công việc, vững vàng hoạch định (tránh do dự lỡ cơ hội)' },
      'Hóa Kỵ': { plain: 'công việc hay bận rộn và tự tay gánh nhiều khâu, nên tách bạch áp lực việc làm khỏi đời sống vợ chồng', stars: 'Sinh Niên Hóa Kỵ tại Quan Lộc (xung Phu Thê): hay tự ôm việc vào thân, hợp lương ổn định hoặc xoay tiền mặt nhanh' }
    },
    'Nô Bộc': {
      'Hóa Lộc': { plain: 'đối nhân xử thế hài hòa, nhiều bạn bè hỗ trợ nhưng chi tiêu giao tế dễ thoáng tay', stars: 'Sinh Niên Hóa Lộc tại Nô Bộc (1–6 Phu Thê): bạn bè rộng rãi, thi cử thuận; cần kiểm soát chi tiêu xã giao' },
      'Hóa Quyền': { plain: 'dễ kết giao với bạn bè và cộng sự giỏi giang, nhưng cần rạch ròi quyền lợi để tránh cạnh tranh ngầm', stars: 'Sinh Niên Hóa Quyền tại Nô Bộc: bạn bè nhiều người tài giỏi, sức cạnh tranh mạnh; giữ rõ ranh giới hợp tác' },
      'Hóa Khoa': { plain: 'bạn bè đa phần lịch sự, giữ tình nghĩa quân tử lâu dài và ít vướng người xấu', stars: 'Sinh Niên Hóa Khoa tại Nô Bộc: bạn bè nho nhã, giữ tình nghĩa bền và lịch thiệp' },
      'Hóa Kỵ': { plain: 'trọng nghĩa khinh tài nên dễ hao tiền vì bạn bè, vì vậy cần hạn chế hùn vốn hay cho vay lớn', stars: 'Sinh Niên Hóa Kỵ tại Nô Bộc (xung Huynh Đệ): dễ hao tiền vì bạn bè và bất lợi cạnh tranh, giữ chặt quỹ dự phòng' }
    },
    'Thiên Di': {
      'Hóa Lộc': { plain: 'ra ngoài giao tiếp cởi mở, được quý nhân trợ giúp và nhiều cơ hội đi xa phát triển', stars: 'Sinh Niên Hóa Lộc tại Thiên Di (Biểu tượng vị): ra ngoài gặp quý nhân, thuận đi xa/xuất ngoại và hậu vận tốt' },
      'Hóa Quyền': { plain: 'ra ngoài quyết đoán, năng động và dễ khẳng định vị thế trong môi trường rộng lớn', stars: 'Sinh Niên Hóa Quyền tại Thiên Di: ứng biến xã hội giỏi, dễ đạt vị thế; tránh sắc bén nóng nảy khi va chạm' },
      'Hóa Khoa': { plain: 'hình tượng bên ngoài nho nhã, giao tiếp chừng mực và tạo được sự tôn trọng tự nhiên', stars: 'Sinh Niên Hóa Khoa tại Thiên Di: hình ảnh bên ngoài thanh tú, giao tiếp chừng mực' },
      'Hóa Kỵ': { plain: 'tính thẳng thắn chất phác không giỏi lấy lòng, hợp đi làm ổn định chắc chắn và giữ an toàn đi lại', stars: 'Sinh Niên Hóa Kỵ tại Thiên Di (xung Mệnh): thẳng tính ít khéo léo, tuổi trẻ chậm phát, chú ý an toàn giao thông' }
    },
    'Tật Ách': {
      'Hóa Lộc': { plain: 'tâm tình dễ chịu, môi trường làm việc thoải mái và sức khỏe tương đối êm, chỉ cần tránh lười vận động', stars: 'Sinh Niên Hóa Lộc tại Tật Ách (1–6 Mệnh / Điền của Quan): ít đau nhức mãn tính, chỗ làm thoải mái; tránh tăng cân' },
      'Hóa Quyền': { plain: 'thể chất khỏe khoắn, sức đề kháng tốt và ưa vận động, chú ý tránh va chạm do hăng hái quá mức', stars: 'Sinh Niên Hóa Quyền tại Tật Ách: thể lực cường tráng, ưa vận động; đề phòng té ngã chấn thương' },
      'Hóa Khoa': { plain: 'cử chỉ điềm đạm, ít cực đoan và khi ốm đau dễ gặp đúng thầy đúng thuốc', stars: 'Sinh Niên Hóa Khoa tại Tật Ách: ít bệnh cực đoan, khi ốm dễ gặp thầy thuốc giỏi' },
      'Hóa Kỵ': { plain: 'chịu khó làm việc, ít khi chịu ngồi yên nên dễ lao lực âm thầm nếu không nghỉ ngơi đúng giờ', stars: 'Sinh Niên Hóa Kỵ tại Tật Ách: chăm chỉ hay làm thêm giờ, thể hình khó béo; cần tránh lao lực tích tụ' }
    },
    'Tài Bạch': {
      'Hóa Lộc': { plain: 'có duyên tiền bạc, dễ kiếm tiền qua dịch vụ/kinh doanh và giữ được thái độ đối đãi ấm áp trong hôn nhân', stars: 'Sinh Niên Hóa Lộc tại Tài Bạch (Phu Thê của Phu Thê): duyên tài chính tốt, hôn nhân đối đãi êm ấm' },
      'Hóa Quyền': { plain: 'năng lực kiếm tiền mạnh mẽ, hợp nghề phát triển thị trường, hưởng hoa hồng hoặc chuyên môn cao', stars: 'Sinh Niên Hóa Quyền tại Tài Bạch: lực kiếm tiền mạnh, hợp quản lý/hoa hồng/chuyên môn thu nhập cao' },
      'Hóa Khoa': { plain: 'thu nhập ổn định vừa đủ, xoay vòng các khoản nhỏ thuận lợi theo hướng tích tiểu thành đại', stars: 'Sinh Niên Hóa Khoa tại Tài Bạch: dòng tiền bình ổn, hợp tích tiểu thành đại hoặc hưởng lương đều' },
      'Hóa Kỵ': { plain: 'tiền kiếm bằng mồ hôi tính toán kỹ lưỡng, hợp thu tiền mặt chắc chắn thay vì đầu cơ mạo hiểm', stars: 'Sinh Niên Hóa Kỵ tại Tài Bạch: lao tâm tính toán tiền bạc, hợp lương ổn định hoặc bán lẻ thu tiền ngay' }
    },
    'Tử Tức': {
      'Hóa Lộc': { plain: 'có duyên với con cái, dễ hợp tác làm ăn và hậu vận có chỗ dựa tinh thần vững', stars: 'Sinh Niên Hóa Lộc tại Tử Tức (1–6 Phúc Đức): có duyên con cái hiếu thuận, thuận hùn hạp và hậu vận tốt' },
      'Hóa Quyền': { plain: 'con cái cá tính mạnh và dễ thành đạt, việc dạy dỗ đòi hỏi sự kiên nhẫn và tôn trọng tự chủ', stars: 'Sinh Niên Hóa Quyền tại Tử Tức: con cá tính mạnh dễ thành đạt; thuận hợp tác kinh doanh và xuất ngoại' },
      'Hóa Khoa': { plain: 'con cái thông minh, khôn khéo và cư xử văn nhã', stars: 'Sinh Niên Hóa Khoa tại Tử Tức: con cái thông minh, văn nhã, khéo léo' },
      'Hóa Kỵ': { plain: 'dễ bận lòng vì chuyện con cái hoặc hay thay đổi chỗ ở, cần kiên nhẫn đồng hành hơn là áp đặt', stars: 'Sinh Niên Hóa Kỵ tại Tử Tức (xung Điền): con cái có cá tính riêng khó bảo, hay dời chỗ ở hoặc ít đứng tên đất lớn' }
    },
    'Phu Thê': {
      'Hóa Lộc': { plain: 'nhân duyên khác giới thuận lợi, bạn đời hiểu chuyện và sau kết hôn công việc, tài chính khởi sắc hơn', stars: 'Sinh Niên Hóa Lộc tại Phu Thê (chiếu Quan Lộc): phối ngẫu thông tình đạt lý, sau hôn nhân sự nghiệp thuận hơn' },
      'Hóa Quyền': { plain: 'bạn đời cá tính mạnh (đôi lúc hay tranh luận) nhưng lại thúc đẩy công việc và tài chính phát triển mạnh', stars: 'Sinh Niên Hóa Quyền tại Phu Thê (chiếu Quan Lộc): bạn đời mạnh mẽ hay tranh luận nhưng thúc đẩy công danh tốt' },
      'Hóa Khoa': { plain: 'bạn đời nho nhã, gia cảnh bình dị và tình cảm dù có thử thách vẫn dễ gắn bó khó rời', stars: 'Sinh Niên Hóa Khoa tại Phu Thê: bạn đời thanh tú, gia cảnh bình hòa, tình cảm sâu nặng' },
      'Hóa Kỵ': { plain: 'tình cảm dễ vương sự cố chấp hoặc dây dưa, chuyện vợ chồng cần khéo giữ hòa khí để không kéo tụt công việc', stars: 'Sinh Niên Hóa Kỵ tại Phu Thê (xung Quan Lộc): tình cảm hay va chạm cố chấp, dễ ảnh hưởng nhịp công việc' }
    },
    'Huynh Đệ': {
      'Hóa Lộc': { plain: 'anh em hòa thuận tình cảm, quỹ tiền mặt lưu động xoay vòng tốt và sự nghiệp dễ gặt hái thành tựu', stars: 'Sinh Niên Hóa Lộc tại Huynh Đệ (Thành tựu vị 1–6 Quan / Kinh tế vị): anh em tình thâm, xoay vòng tiền mặt tốt' },
      'Hóa Quyền': { plain: 'anh em hoặc mẹ có cá tính vững, bản thân làm ăn tích cực và giữ được thể lực dẻo dai', stars: 'Sinh Niên Hóa Quyền tại Huynh Đệ: anh em có thành tựu, bản thân thăng tiến và thể lực tốt' },
      'Hóa Khoa': { plain: 'anh em học thức nhã nhặn, biết quản lý tiền tiết kiệm tốt dù thu nhập tăng từ tốn', stars: 'Sinh Niên Hóa Khoa tại Huynh Đệ: anh em văn nhã, biết giữ tiền dự phòng ổn định' },
      'Hóa Kỵ': { plain: 'túi tiền tích lũy dễ bị siết chặt nên hợp sống tiết kiệm, tự thân làm nhiều và kết bạn chọn lọc', stars: 'Sinh Niên Hóa Kỵ tại Huynh Đệ (xung Nô Bộc): quỹ dự phòng cần tiết kiệm chặt, tự lực nhiều và ít bạn xã giao' }
    }
  };

  /* Vai trò Lập Cực & Cộng Tông Bắc Phái cho 12 cung */
  var BAC_PHAI_ROLE = {
    'Mệnh':       { nga: true,  note: 'Thái Cực điểm trung tâm của bản thân ("Cái tôi"); 1–6 Cộng Tông với Tật Ách (tinh thần – thể xác) và 1–9 Hợp Thập với Quan Lộc' },
    'Phụ Mẫu':    { nga: false, note: 'Cung tương tác với cha mẹ, cấp trên, bằng cấp – giấy tờ ("Quang minh vị"); là 1–6 của Thiên Di' },
    'Phúc Đức':   { nga: true,  note: 'Cung tinh thần và phúc phần nội tại; là 1–6 của Tật Ách và là chỗ làm việc/sự nghiệp của bạn đời' },
    'Điền Trạch': { nga: true,  note: 'Kho giữ tài sản cố định ("Thu tàng vị"); là 1–6 Cộng Tông với Tài Bạch (Tài là lưu thông, Điền là kho giữ)' },
    'Quan Lộc':   { nga: true,  note: 'Cung Khí Số sự nghiệp (1–9 Hợp Thập với Mệnh) và phản ánh diện mạo năng lực của bạn đời' },
    'Nô Bộc':     { nga: false, note: 'Cung giao tế bạn bè, khách hàng, đồng nghiệp; là 1–6 của Phu Thê và cung cạnh tranh thi cử' },
    'Thiên Di':   { nga: false, note: 'Cung sân khấu xã hội bên ngoài đối xung Mệnh ("Biểu tượng cung"), phản ánh tài chính của bạn đời' },
    'Tật Ách':    { nga: true,  note: 'Cung bản thể sức khỏe (1–6 Cộng Tông với Mệnh) và đồng thời là văn phòng/môi trường làm việc (Điền của Quan Lộc)' },
    'Tài Bạch':   { nga: true,  note: 'Cung tiền mặt lưu động, đồng thời phản ánh cách đối đãi tình cảm trong hôn nhân (Phu Thê của Phu Thê)' },
    'Tử Tức':     { nga: false, note: 'Cung con cái, hợp tác cổ phần và thay đổi chỗ ở; là 1–6 của Phúc Đức' },
    'Phu Thê':    { nga: false, note: 'Cung người bạn đời và đời sống gia đạo, tương tác trực tiếp trên trục công danh – gia đạo' },
    'Huynh Đệ':   { nga: false, note: 'Cung anh em và mẹ đẻ theo Khâm Thiên, đồng thời giữ vai trò "Kinh tế vị" (túi tiền tiết kiệm) và 1–6 thành tựu của Quan Lộc' }
  };

  var LUU_PLAIN_WORDING = {
    'L.Thái Tuế':   'vòng vận năm kích hoạt trực diện chủ đề của mảng này',
    'L.Lộc Tồn':    'cơ hội giữ lộc và tích lũy ổn định trong năm',
    'L.Thiên Mã':   'động lực dịch chuyển, đổi mới hoặc mở rộng địa bàn',
    'L.Kình Dương': 'áp lực cạnh tranh và va chạm đòi hỏi bình tĩnh',
    'L.Đà La':      'sự trì trệ nhỏ cần kiên nhẫn tháo gỡ từng bước',
    'L.Tang Môn':   'nỗi bận tâm lo nghĩ cho gia đình hoặc công việc',
    'L.Bạch Hổ':    'áp lực dồn dập và căng thẳng tinh thần cần giữ hòa khí',
    'L.Thiên Khốc': 'cảm xúc nhạy cảm, dễ lo âu cần chia sẻ cởi mở',
    'L.Thiên Hư':   'nguy cơ hụt kỳ vọng nếu đặt mục tiêu thiếu thực tế'
  };

  /* Bảng phân cực Âm Dương Nam/Nữ tinh theo Khâm Thiên Tứ Hóa */
  var KT_GENDER_MAP = {
    'Thiên Cơ': '+', 'Thái Dương': '+', 'Thiên Đồng': '+', 'Thiên Phủ': '+', 'Tham Lang': '+',
    'Thiên Tướng': '+', 'Thiên Lương': '+', 'Thất Sát': '+', 'Văn Xương': '+', 'Tả Phụ': '+',
    'Tử Vi': '-', 'Vũ Khúc': '-', 'Phá Quân': '-', 'Thái Âm': '-', 'Cự Môn': '-',
    'Văn Khúc': '-', 'Hữu Bật': '-', 'Liêm Trinh': '+-'
  };

  /* Ý nghĩa đời thường của cát tinh / sát tinh nổi bật cho chế độ Đọc suôn */
  var CAT_PLAIN_EFFECTS = {
    'Hóa Lộc':    'có duyên thuận tự nhiên, dễ mở ra cơ hội và tâm thế cởi mở',
    'Hóa Quyền':  'có lực tự chủ, dám quyết đoán làm chủ hành vi khi gặp việc quan trọng',
    'Hóa Khoa':   'có quý nhân và sự điềm đạm giúp tháo gỡ vướng mắc bằng uy tín',
    'Lộc Tồn':    'có nền tảng giữ thành quả và tích lũy ổn định theo thời gian',
    'Tả Phụ':     'có người đồng hành và cộng sự đáng tin cậy hỗ trợ đúng lúc',
    'Hữu Bật':    'có sự phối hợp nhịp nhàng từ mạng lưới xung quanh khi triển khai việc lớn',
    'Thiên Khôi': 'dễ gặp người bề trên hoặc người có vị thế nâng đỡ ở bước ngoặt',
    'Thiên Việt': 'có cơ duyên trợ giúp đúng thời điểm từ những mối quan hệ chất lượng',
    'Văn Xương':  'tư duy rành mạch, khéo léo trong diễn đạt và xử lý giấy tờ',
    'Văn Khúc':   'linh hoạt trong giao tiếp, tinh tế khi nắm bắt tâm lý người đối diện',
    'Thiên Mã':   'giàu động lực dịch chuyển, càng chủ động thay đổi môi trường càng có cơ hội',
    'Ân Quang':   'dễ gặp thiện duyên che chở và cách giải quyết êm đẹp lúc khó',
    'Thiên Quý':  'được người xung quanh nể trọng, hỗ trợ bằng cái tâm chân thành',
    'Hồng Loan':  'tăng sức hút thiện cảm, dễ tạo kết nối hài hòa trong quan hệ',
    'Đào Hoa':    'duyên giao tế tự nhiên, dễ tạo ấn tượng tốt với người xung quanh'
  };

  var SAT_PLAIN_EFFECTS = {
    'Hóa Kỵ':     'dễ bận tâm suy nghĩ sâu hoặc phát sinh hiểu lầm nếu thiếu trao đổi thẳng thắn',
    'Địa Không':  'thuở ban đầu làm việc gì cũng vất vả, tiền kiếm ra phải đổ mồ hôi mới bền, biết quản lý dòng vốn thì dễ vay ngân hàng xoay xở; chỉ xấu nặng khi dồn thêm bất lợi chi tiêu và rủi ro pháp lý',
    'Địa Kiếp':   'giai đoạn đầu phải tự bươn chải vất vả mới vững, biết kỷ luật dòng vốn thì vẫn dùng được đòn bẩy vay ngân hàng để bứt phá; tuyệt đối tránh làm liều nếu phát sinh rủi ro giấy tờ và hao tán lớn',
    'Kình Dương': 'sức ép cạnh tranh và va chạm trực diện khá cao nếu thiếu bình tĩnh',
    'Đà La':      'tình huống dễ kéo dài dây dưa hoặc phải xử lý đi xử lý lại nhiều vòng',
    'Hỏa Tinh':   'nhịp thúc ép gấp gáp dễ khiến bạn quyết định nóng vội khi chưa đủ dữ kiện',
    'Linh Tinh':  'dễ tích tụ căng thẳng âm thầm bên trong khi phải gồng mình quá lâu',
    'Thiên Hình': 'đòi hỏi chuẩn mực kỷ luật, giấy tờ và ranh giới trách nhiệm thật minh bạch',
    'Đại Hao':    'dễ phát sinh khoản chi lớn hoặc xoay vòng nguồn lực nhanh cần kiểm soát chặt',
    'Tiểu Hao':   'dễ hao hụt lặt vặt nếu không theo dõi ngân sách và thời gian đều đặn',
    'Bạch Hổ':    'áp lực tinh thần dễ dồn nặng khi gánh nhiều trách nhiệm cùng lúc',
    'Tang Môn':   'tâm lý hay lo xa và trăn trở nhiều cho người thân hoặc chuyện lâu dài',
    'Cô Thần':    'xu hướng giữ khoảng cách nội tâm, thích tự mình giải quyết hơn là chia sẻ',
    'Quả Tú':     'đôi lúc cảm thấy thiếu sự đồng cảm trọn vẹn dù bề ngoài vẫn ôn hòa',
    'Thiên Không':'tránh kỳ vọng quá cao vào những hứa hẹn bề nổi chưa có bảo chứng thực tế (trong hệ Bửu Đình, Thiên Không (BĐ) đi cùng Địa Kiếp ứng với cơ chế đòn bẩy và thử thách ban đầu như Không Kiếp)',
    'Phục Binh':  'cần đề phòng yếu tố ẩn khuất hoặc cam kết thiếu rõ ràng từ đối tác'
  };

  /* Định hướng hành động trọng tâm theo đúng 12 mảng đời sống */
  var PALACE_ACTION_ORIENTATION = {
    'Mệnh':       'Trọng tâm của bạn là giữ nhất quán giữa lời nói với hành động, chọn mục tiêu dài hạn vừa sức và rèn thói quen kiểm chứng dữ kiện trước mỗi quyết định lớn.',
    'Quan Lộc':   'Để sự nghiệp đi xa, hãy tập trung vào chuyên môn lõi có giá trị bền vững, chuẩn hóa quy trình làm việc và xây uy tín qua từng cam kết hoàn thành đúng hạn.',
    'Tài Bạch':   'Chiến lược tài chính khôn ngoan nhất là tách rạch ròi quỹ xoay vòng hằng ngày với khoản tích sản dài hạn, tránh giải ngân vội theo cảm hứng nhất thời.',
    'Phu Thê':    'Chìa khóa giữ hòa khí hôn nhân nằm ở thói quen trò chuyện thẳng thắn hằng tuần, tôn trọng không gian riêng của nhau và không mang áp lực bên ngoài về nhà.',
    'Tật Ách':    'Để bảo vệ thể chất lâu dài, bạn cần duy trì giờ giấc ngủ nghỉ ổn định, vận động điều độ mỗi ngày và chủ động tầm soát sớm thay vì đợi mệt mới xử lý.',
    'Phúc Đức':   'Hãy nuôi dưỡng sự bình an nội tâm bằng nhịp sống chừng mực, giữ hòa khí trong gia đình dòng họ và ưu tiên những giá trị mang lại lợi ích lâu bền.',
    'Phụ Mẫu':    'Cách ứng xử hiệu quả với gia đình và cấp trên là giữ thái độ điềm tĩnh, lắng nghe trước khi phản hồi và kiểm tra kỹ mọi giấy tờ, thỏa thuận quan trọng.',
    'Điền Trạch': 'Khi tích lũy nhà đất và vun vén gia đạo, hãy ưu tiên pháp lý minh bạch, giữ không gian sống thoáng sáng và thống nhất rõ kế hoạch tài chính trong nhà.',
    'Nô Bộc':     'Trong quan hệ bạn bè và cộng sự, nên mở rộng kết nối dựa trên sự tương đồng giá trị, nhưng luôn tách bạch tiền bạc, hợp đồng và ranh giới trách nhiệm.',
    'Thiên Di':   'Mỗi khi bước ra môi trường mới hoặc đi xa, hãy giữ tác phong khiêm tốn, chuẩn bị kỹ thông tin địa bàn và linh hoạt điều chỉnh cách giao tiếp cho hợp hoàn cảnh.',
    'Tử Tức':     'Với con cái và các dự án mới khởi tạo, phương pháp tốt nhất là đồng hành kiên nhẫn, đặt kỷ luật mềm dẻo và tạo điều kiện để từng bước tự lập vững vàng.',
    'Huynh Đệ':   'Để tình cảm anh em bền chặt và giữ vững quỹ dự phòng, hãy chia sẻ chân thành về tinh thần nhưng minh bạch khi liên quan tới vay mượn hay góp vốn.'
  };

  function countWords(s) {
    return String(s || '').trim().split(/\s+/).filter(Boolean).length;
  }

  /* Đảm bảo văn phong sạch chuẩn R5 và loại bỏ giả định/nhiễu */
  function sanitizeBriefText(s) {
    return cleanSentence(
      String(s || '')
        .replace(/\bđương số\b/gi, 'bạn')
        .replace(/\bngười xem\b/gi, 'bạn')
        .replace(/\bchủ mệnh\b/gi, 'bạn')
        .replace(/\bphụ tinh\b/gi, 'bàng tinh')
        .replace(/\bMinh Quân\b/gi, 'người dẫn dắt')
        .replace(/\bNếu\s+(có|gặp|thiếu|ứng)\b/g, 'Khi $1')
        .replace(/\bnếu\s+(có|gặp|thiếu|ứng)\b/g, 'khi $1')
        .replace(/\bNaN\b/g, '')
        .replace(/\bnull\b/gi, '')
    );
  }

  /* Lọc sâu tên sao và nhãn kỹ thuật khi hiển thị ở chế độ Đọc suôn */
  function plainBriefClean(text) {
    var t = toPlainRealLife(text);
    if (!t) return '';
    t = t
      // Loại bỏ triệt để nhãn (Ngã cung — ...), (Tha cung — ...), (Minh Lộc Ám Lộc...), (Tam Không...) khi ở Đọc suôn
      .replace(/\s*\((?:Ngã\s+cung|Tha\s+cung|Ngã|Tha)(?:\s*[—–:-]\s*[^)]*)?\)/gi, '')
      .replace(/\s*\((?:Minh Lộc Ám Lộc|Song Lộc|Tam Không)[^)]*\)/gi, '')
      .replace(/Tam Không\s+hội\s+Song Lộc(?:\s*\([^)]*\))?\s*(?:và|kèm)\s*Hóa Khoa\s+chế sát(?:\s+trên nền chính tinh sáng)?(?:\s*:\s*|\s+giúp\s+)?/gi, '')
      .replace(/Lộc Tồn trong Tam phương kết hợp Hóa Lộc ở cung Nhị hợp(?:\s*\([^)]*\))?\s*hợp thành thế Song Lộc sạch,?\s*/gi, '')
      .replace(/(?:Hóa Lộc|Lộc Tồn)\s+tại\s+[^\s,;.]+\s+hợp với\s+(?:Lộc Tồn|Hóa Lộc)\s+trong Tam phương tạo thế Minh Lộc Ám Lộc sạch,?\s*/gi, '')
      .replace(/(?:Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ)\s+có\s+Tự Hóa Lộc tạo nguồn lộc tự thân,\s*chuyển Kỵ nhập\s+[^\s,;.]+\s*(?:rồi chuyển tiếp về\s+[^\s,;.]+\s*)?,?\s*đồng thời không bị Kỵ xung chiếu nên\s*/gi, 'nguồn lộc tự thân chuyển hóa qua công sức riêng rồi quy tụ trọn vẹn về kho tiền mà không bị xung phá nên ')
      .replace(/\bnhờ\s+Hóa Khoa\s+nên\b/gi, 'nhờ biết')
      .replace(/\bHóa Khoa\b/gi, 'sự tính toán tỉnh táo')
      .replace(/\bTam Không\b/gi, 'biến động ban đầu')
      .replace(/\bSong Lộc\b/gi, 'nguồn thu và tích lũy')
      .replace(/\bMinh Lộc Ám Lộc\b/gi, 'trợ lực tài lộc ngầm')
      .replace(/\bNgã cung\b/gi, 'phần tự chủ')
      .replace(/\bTha cung\b/gi, 'bên ngoài')
      .replace(/chính tinh\s+.+?\s+đang ở thế\s+hãm địa/gi, 'nền lực tại chỗ đang ở thế nén')
      .replace(/chính tinh\s+.+?\s+đang ở thế\s+(?:đắc|vượng|miếu) địa/gi, 'nền lực tại chỗ đang ở thế sáng vững')
      .replace(/chính tinh\s+.+?\s+ở vị trí sáng tạo trụ cột vững vàng,\s*phát huy rõ ưu thế tại\s+[^.;]+/gi, 'nền lực cốt lõi tại chỗ sáng vững, tạo trụ cột thuận lợi cho mảng này')
      .replace(/Cung Tử Tức nền\s+[^k]+?\s+khá êm/gi, 'Nền tảng đường con cái và dự án mới khá êm')
      .replace(/\bCó\s+(?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân)[^:.;]*:\s*/gi, 'Biểu hiện thường gặp là ')
      .replace(/\bbộ cứu giải hàng đầu trong Tử Vi Hiện Đại:\s*/gi, 'khả năng hóa giải rủi ro rất tốt: ')
      .replace(/như mây che ánh sáng:\s*/gi, '')
      .replace(/\((?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân)[^)]*\)/gi, '')
      .replace(/\s*\((?:Lộc|Quyền|Khoa|Kỵ|Tướng|Ấn|Mã|Hình|Diêu|Không|Kiếp|Hỏa|Linh|Kình|Đà|Cô|Quả|Tang|Hổ|Xương|Khúc|Tả|Hữu|Khôi|Việt|Hãm|Đắc|Vượng|Miếu)\)/gi, '')
      .replace(/\bbộ sao\b/gi, 'nền khí')
      .replace(/\bcát tinh tam phương\b/gi, 'sự trợ lực xung quanh')
      .replace(/Cung có [^:]+:\s*/gi, 'Mảng này có nét ')
      .replace(/Cung không có chính tinh trực tiếp,?\s*mượn khí của [^.]*nên\s*/gi, 'Nền tảng mảng này linh hoạt theo hoàn cảnh đối ứng nên ')
      .replace(/Chính tinh [^.]*?cho thấy\s*/gi, 'Nền tảng mảng này cho thấy ')
      .replace(/Tại cung (?:Mệnh|Quan Lộc|Tài Bạch|Phu Thê|Tật Ách|Phúc Đức|Phụ Mẫu|Điền Trạch|Nô Bộc|Thiên Di|Tử Tức|Huynh Đệ)\s+có [^:]+:\s*/gi, 'Tại mảng này, ')
      .replace(/Trục [^:]+:\s*/gi, 'Tương tác xung quanh cho thấy ')
      .replace(/Điểm sáng là tam phương hội [^:]+:\s*/gi, 'Điểm thuận lợi là ')
      .replace(/Lưu ý bản cung có [^.]*?nên\s*/gi, 'Cần lưu ý ')
      .replace(/Cần phòng [^:]+:\s*/gi, 'Cần đề phòng ')
      .replace(/Khâm Thiên:\s*/gi, '')
      .replace(/\bCó\s+(?:Tả Phụ|Hữu Bật|Thiên Khôi|Thiên Việt|Hóa Lộc|Hóa Quyền|Hóa Khoa|Hóa Kỵ|Lộc Tồn|Văn Xương|Văn Khúc|Ân Quang|Thiên Quý|Thiên Mã|Phượng Các|Thanh Long|Đào Hoa|Hồng Loan)[^.;]*?\s+(hỗ trợ|chiếu|tụ|đóng)/gi, 'Có sự $1')
      .replace(/\b(?:trước|với|gặp|từ)\s+(?:Hóa Kỵ|Kình Dương|Đà La|Địa Không|Địa Kiếp|Hỏa Tinh|Linh Tinh|Thiên Hình|Thiên Không|Phục Binh|Cô Thần|Quả Tú|Bạch Hổ|Tang Môn)[^.;,]*/gi, 'trước yếu tố bất lợi')
      .replace(/\bHội\s+(?:Phượng Các|Thiên Mã|Hóa Khoa|Văn Xương|Văn Khúc|Thiên Khôi|Thiên Việt|Ân Quang|Thiên Quý|Tả Phụ|Hữu Bật)[^:.;]*:\s*/gi, 'Có điểm tựa giúp ')
      .replace(/\b(?:nhưng\s+)?nhờ\s+(?:Tả Phụ|Hữu Bật|Thiên Khôi|Thiên Việt|Ân Quang|Thiên Quý|Hóa Khoa|Hóa Lộc)[^.;]*?\s+nên\b/gi, 'nhưng nhờ có điểm tựa tốt nên')
      .replace(/^(?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân)(?:\s*[–,]\s*(?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân))*\s*(?:gặp\s+Tuần(?:\s*–\s*Triệt)?|gặp\s+Triệt)?\s*(?:đi cùng[^:]+)?:\s*/gi, 'Mảng này mang nét ')
      .replace(/\b(?:Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ)\s*\([^)]+\)/g, function (m) {
        return m.replace(/\s*\([^)]+\)/, '');
      });
    return sanitizeBriefText(t);
  }

  function getLiemTrinhGender(R) {
    if (!R || !Array.isArray(R.cells)) return '+';
    for (var i = 0; i < R.cells.length; i++) {
      var cell = R.cells[i];
      if (!cell) continue;
      var all = (cell.chinh || []).concat(cell.phu || []);
      if (all.indexOf('Liêm Trinh') !== -1 && all.indexOf('Hóa Kỵ') !== -1) return '-';
    }
    return '+';
  }

  function cleanSentence(s) {
    return String(s || '')
      .replace(/\s*\bundefined\b\s*/gi, ' ')
      .replace(/\.\.+/g, '.')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function lcFirst(s) {
    var t = String(s || '').trim();
    return t ? (t.charAt(0).toLowerCase() + t.slice(1)) : '';
  }

  function capFirst(s) {
    var t = String(s || '').trim();
    return t ? (t.charAt(0).toUpperCase() + t.slice(1)) : '';
  }

  function makeBullet(label, text) {
    return { label: String(label || ''), text: String(text || '') };
  }

  function makeRichBullet(label, innerHtml, isFullWidth) {
    return { label: String(label || ''), html: String(innerHtml || ''), isRich: !!isFullWidth };
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function findByKey(R, key) {
    if (!R || !Array.isArray(R.cells)) return null;
    for (var i = 0; i < R.cells.length; i++) {
      if (R.cells[i] && R.cells[i].cungKey === key) return R.cells[i];
    }
    return R.cells[0] || null;
  }

  function getCellStarSet(cell) {
    var set = {};
    if (!cell) return set;
    (cell.chinh || []).concat(cell.phu || []).forEach(function (s) { set[s] = true; });
    if (cell.tuan) set['Tuần'] = true;
    if (cell.triet) set['Triệt'] = true;
    return set;
  }

  function hasAnyToken(setObj, tokenStr) {
    var parts = String(tokenStr || '').split('|');
    for (var i = 0; i < parts.length; i++) {
      if (setObj[parts[i]]) return true;
    }
    return false;
  }

  var NHI_HOP_IDX = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  var PHAN_VI_KY_PALACES = { 'Điền Trạch': true, 'Tài Bạch': true, 'Mệnh': true, 'Quan Lộc': true };

  function detectSongLocWithNhiHopPro(R, idx) {
    var tlApi = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    if (tlApi && typeof tlApi.detectSongLocWithNhiHop === 'function' && R && Array.isArray(R.cells)) {
      return tlApi.detectSongLocWithNhiHop(R, idx);
    }
    if (!R || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { hasSongLoc: false, mode: 'none', clean: false, ltCung: '', hlCung: '', nhCung: '' };
    }
    var i = M12(idx);
    var cell = R.cells[i];
    var tptc = [R.cells[i], R.cells[M12(i + 4)], R.cells[M12(i + 8)], R.cells[M12(i + 6)]];
    var nh = R.cells[NHI_HOP_IDX[i]];
    var hasS = function (cl, st) { var stSet = getCellStarSet(cl); return !!stSet[st]; };
    var ltT = tptc.find(function (x) { return hasS(x, 'Lộc Tồn'); }) || null;
    var hlT = tptc.find(function (x) { return hasS(x, 'Hóa Lộc'); }) || null;
    var ltN = hasS(nh, 'Lộc Tồn') ? nh : null;
    var hlN = hasS(nh, 'Hóa Lộc') ? nh : null;
    var bothTptc = !!(ltT && hlT);
    var viaNhiHop = !bothTptc && !!((ltT && hlN) || (hlT && ltN));
    var ltCell = bothTptc ? ltT : (ltT || ltN || null);
    var hlCell = bothTptc ? hlT : (hlT || hlN || null);
    var hasRaw = bothTptc || viaNhiHop;
    var clean = !!(
      hasRaw &&
      cell && !(cell.tuan && cell.triet) &&
      (!viaNhiHop || (nh && !(nh.tuan && nh.triet))) &&
      ltCell && !hasS(ltCell, 'Hóa Kỵ') && !(ltCell.tuan && ltCell.triet) &&
      hlCell && !hasS(hlCell, 'Hóa Kỵ') && !(hlCell.tuan && hlCell.triet)
    );
    return {
      hasSongLoc: !!(hasRaw && clean),
      mode: bothTptc ? 'tptc' : (viaNhiHop ? 'nhi_hop' : 'none'),
      clean: clean,
      ltCung: ltCell ? ltCell.cungKey : '',
      hlCung: hlCell ? hlCell.cungKey : '',
      nhCung: nh ? nh.cungKey : ''
    };
  }

  function detectPhanViKyPro(R, c) {
    var tlApi = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    if (tlApi && typeof tlApi.detectPhanViKyCach === 'function' && R && c && typeof c.idx === 'number') {
      return tlApi.detectPhanViKyCach(R, c);
    }
    if (!R || !c || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { isPhanViKy: false, isStrongest: false, songLocInfo: detectSongLocWithNhiHopPro(R, 0), hasKhoaSelf: false, hasKhoaTptc: false, brightAvg: 0 };
    }
    var idx = M12(c.idx);
    var tptc = [R.cells[idx], R.cells[M12(idx + 4)], R.cells[M12(idx + 8)], R.cells[M12(idx + 6)]];
    var nh = R.cells[NHI_HOP_IDX[idx]];
    var hasS = function (cl, st) { return !!getCellStarSet(cl)[st]; };
    var hasAnyS = function (cl, arr) { var stSet = getCellStarSet(cl); return arr.some(function (s) { return !!stSet[s]; }); };
    var hasTuanTptc = tptc.some(function (x) { return !!(x && x.tuan); });
    var hasTrietTptc = tptc.some(function (x) { return !!(x && x.triet); });
    var hasKKTptc = tptc.some(function (x) { return hasAnyS(x, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']); });
    var hasSelfKhong = !!(c.tuan || c.triet || hasAnyS(c, ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)']));
    var songLocInfo = detectSongLocWithNhiHopPro(R, idx);
    var hasKhoaSelf = hasS(c, 'Hóa Khoa');
    var hasKhoaTptc = tptc.some(function (x) { return hasS(x, 'Hóa Khoa'); }) || hasS(nh, 'Hóa Khoa');
    var chinh = Array.isArray(c.chinh) ? c.chinh : [];
    var brightAvg = chinh.length
      ? chinh.reduce(function (acc, st) { return acc + ((BRIGHT_MAP[st] && BRIGHT_MAP[st][idx] != null) ? BRIGHT_MAP[st][idx] : 1); }, 0) / (4 * chinh.length)
      : 0.30;
    var hasMainBright = !!(chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
    var hasSupport = tptc.some(function (x) {
      return hasAnyS(x, ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc']);
    });
    var notBroken = !(c.tuan && c.triet) && !(c.tuHoa || []).some(function (t) { return t.type === 'Kỵ' || t.code === 'D'; });
    var isAllowed = !!PHAN_VI_KY_PALACES[c.cungKey];
    var isPhanViKy = !!(isAllowed && hasTuanTptc && hasTrietTptc && hasKKTptc && hasSelfKhong && songLocInfo.hasSongLoc && hasKhoaTptc && hasMainBright && hasSupport && notBroken);
    return {
      isPhanViKy: isPhanViKy,
      isStrongest: !!(isPhanViKy && hasKhoaSelf),
      songLocInfo: songLocInfo,
      hasKhoaSelf: hasKhoaSelf,
      hasKhoaTptc: hasKhoaTptc,
      brightAvg: brightAvg
    };
  }

  var PRO_PVK_KK_STARS = ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];
  var PRO_PVK_OTHER_SAT_STARS = ['Hỏa Tinh', 'Linh Tinh', 'Kình Dương', 'Đà La'];
  var PRO_PVK_BAI_HINH_STARS = ['Thiên Hư', 'Tuế Phá', 'Thiên Hình', 'Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Bệnh Phù'];
  var PRO_PVK_LIVING_FLAW_STARS = ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'];

  /* Đánh giá ma sát tồn dư Phản Vi Kỳ Cách (0 hardcode cá nhân, dùng VQV_TONG_LUAN nếu có) */
  function evalPhanViKyFrictionPro(R, cell, phanViKy) {
    var tlApi = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    if (tlApi && typeof tlApi.evalPhanViKyFriction === 'function' && R && cell && typeof cell.idx === 'number') {
      return tlApi.evalPhanViKyFriction(R, cell, phanViKy);
    }
    if (!R || !cell || !Array.isArray(R.cells) || R.cells.length < 12) {
      return {
        active: false, hasDebtPressure: false, hasTrietMobility: false, hasTrietTptc: false, hasLivingFlaw: false,
        localKKCount: 0, localOtherSatCount: 0, localBaiHinhCount: 0,
        tptcKKCount: 0, tptcOtherSatCount: 0, tptcBaiHinhCount: 0, tptcSatCount: 0,
        residualPenalty: 0, scoreFloor: 5, scoreCap: 98
      };
    }
    var idx = M12(cell.idx);
    var tptcCells = [R.cells[idx], R.cells[M12(idx + 6)], R.cells[M12(idx + 4)], R.cells[M12(idx + 8)]];
    var buildSet = function (arr) {
      var s = {};
      arr.forEach(function (cl) {
        var cs = getCellStarSet(cl);
        Object.keys(cs).forEach(function (k) { s[k] = true; });
      });
      return s;
    };
    var countGroup = function (setObj, list) {
      var n = 0;
      var seenTk = false;
      for (var i = 0; i < list.length; i++) {
        var st = list[i];
        if (!setObj[st]) continue;
        if (st === 'Thiên Không (BĐ)' || st === 'Thiên Không(BĐ)') {
          if (seenTk) continue;
          seenTk = true;
        }
        n++;
      }
      return n;
    };
    var localSet = buildSet([cell]);
    var tptcSet = buildSet(tptcCells);
    var localKKCount = countGroup(localSet, PRO_PVK_KK_STARS);
    var localOtherSatCount = countGroup(localSet, PRO_PVK_OTHER_SAT_STARS);
    var localBaiHinhCount = countGroup(localSet, PRO_PVK_BAI_HINH_STARS);
    var tptcKKCount = countGroup(tptcSet, PRO_PVK_KK_STARS);
    var tptcOtherSatCount = countGroup(tptcSet, PRO_PVK_OTHER_SAT_STARS);
    var tptcBaiHinhCount = countGroup(tptcSet, PRO_PVK_BAI_HINH_STARS);
    var tptcSatCount = tptcKKCount + tptcOtherSatCount + tptcBaiHinhCount;

    var pvk = phanViKy !== undefined ? phanViKy : detectPhanViKyPro(R, cell);
    var active = !!(pvk && pvk.isPhanViKy && PHAN_VI_KY_PALACES[cell.cungKey]);
    var hasTrietTptcRaw = tptcCells.some(function (x) { return !!(x && x.triet); });
    var hasTrietMobility = !!(active && cell.triet === true);
    var hasTrietTptc = !!(active && hasTrietTptcRaw);
    var hasDebtPressure = !!(active && tptcKKCount > 0 && (localOtherSatCount > 0 || tptcOtherSatCount > 0 || localBaiHinhCount > 0 || tptcBaiHinhCount > 0));
    var hasLivingFlaw = !!(
      active &&
      cell.cungKey === 'Điền Trạch' &&
      localSet['Phá Quân'] &&
      (localKKCount > 0 || tptcKKCount > 0) &&
      (!!cell.triet || hasTrietTptcRaw) &&
      tptcCells.some(function (x) {
        var xs = getCellStarSet(x);
        return PRO_PVK_LIVING_FLAW_STARS.some(function (st) { return !!xs[st]; });
      })
    );
    if (!active) {
      return {
        active: false, hasDebtPressure: false, hasTrietMobility: false, hasTrietTptc: false, hasLivingFlaw: false,
        localKKCount: localKKCount, localOtherSatCount: localOtherSatCount, localBaiHinhCount: localBaiHinhCount,
        tptcKKCount: tptcKKCount, tptcOtherSatCount: tptcOtherSatCount, tptcBaiHinhCount: tptcBaiHinhCount, tptcSatCount: tptcSatCount,
        residualPenalty: 0, scoreFloor: 5, scoreCap: 98
      };
    }
    var localComp = localOtherSatCount * 2 + Math.min(3, localBaiHinhCount) * 1.5 + (cell.triet ? 2 : 0);
    var tptcComp = Math.min(3.5, Math.max(1, tptcOtherSatCount * 0.8 + Math.min(3, tptcBaiHinhCount) * 0.5 + (tptcKKCount >= 2 ? 0.8 : 0.4)));
    var residualPenalty = Math.max(4, Math.min(12, Math.round(3 + localComp + tptcComp)));
    var cap = 85
      - (hasTrietMobility ? 1 : 0)
      - (localOtherSatCount >= 1 ? Math.min(2, localOtherSatCount) : (tptcOtherSatCount >= 2 ? 1 : 0))
      - (localBaiHinhCount >= 2 ? 1 : 0);
    return {
      active: true,
      hasDebtPressure: hasDebtPressure,
      hasTrietMobility: hasTrietMobility,
      hasTrietTptc: hasTrietTptc,
      hasLivingFlaw: hasLivingFlaw,
      localKKCount: localKKCount,
      localOtherSatCount: localOtherSatCount,
      localBaiHinhCount: localBaiHinhCount,
      tptcKKCount: tptcKKCount,
      tptcOtherSatCount: tptcOtherSatCount,
      tptcBaiHinhCount: tptcBaiHinhCount,
      tptcSatCount: tptcSatCount,
      residualPenalty: residualPenalty,
      scoreFloor: 75,
      scoreCap: Math.max(80, Math.min(85, cap))
    };
  }

  /* Phân tầng 3 cấp độ Không Kiếp cho pa5_palace_pro (tương thích cả chạy độc lập lẫn chung với VQV_TONG_LUAN) */
  function classifyPalaceKK(R, c, sig) {
    var tlApi = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    if (tlApi && typeof tlApi.classifyKhongKiepTier === 'function' && R && c && typeof c.idx === 'number') {
      return tlApi.classifyKhongKiepTier(R, c.idx);
    }
    var banSet = (sig && sig.banCungSet) ? sig.banCungSet : getCellStarSet(c);
    var tptcSet = {};
    if (sig && sig.tptcSet) {
      tptcSet = sig.tptcSet;
    } else if (R && Array.isArray(R.cells) && c && typeof c.idx === 'number') {
      [c.idx, M12(c.idx + 6), M12(c.idx + 4), M12(c.idx + 8)].forEach(function (pi) {
        var scSet = getCellStarSet(R.cells[pi]);
        Object.keys(scSet).forEach(function (k) { tptcSet[k] = true; });
      });
    } else {
      tptcSet = banSet;
    }
    var isBD = !!(R && (R.isBuuDinh || R.school === 'buudinh' || R.mode === 'buudinh') || tptcSet['Thiên Không (BĐ)'] || tptcSet['Thiên Không(BĐ)']);
    var kkList = isBD
      ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)', 'Thiên Không']
      : ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];
    var kkLocalStars = kkList.filter(function (s) { return !!banSet[s]; });
    var kkStars = kkList.filter(function (s) { return !!tptcSet[s]; });
    var hasKKLocal = kkLocalStars.length > 0;
    var hasKKTptc = kkStars.length > 0;
    if (!hasKKLocal && !hasKKTptc) {
      return {
        tier: 0, effectiveTier: 0, hasKK: false, hasKKLocal: false, hasKKTptc: false, isBuuDinh: isBD,
        kkStars: [], kkLocalStars: [], otherSatStars: [], haoBaiStars: [], kyHinhStars: [],
        phanViKy: null, isMitigatedByPhanViKy: false,
        canDungTai: false, canDungDien: false
      };
    }
    var otherSatList = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    var songHaoList = ['Đại Hao', 'Tiểu Hao'];
    var haoBaiList = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'];
    var otherSatStars = otherSatList.filter(function (s) { return !!tptcSet[s]; });
    var localOtherSatStars = otherSatList.filter(function (s) { return !!banSet[s]; });
    var songHaoStars = songHaoList.filter(function (s) { return !!tptcSet[s]; });
    var haoBaiStars = haoBaiList.filter(function (s) { return !!tptcSet[s]; });
    var localHaoBaiStars = haoBaiList.filter(function (s) { return !!banSet[s]; });
    var kyHinhStars = ['Hóa Kỵ', 'Thiên Hình'].filter(function (s) { return !!tptcSet[s]; });
    var localKyHinhStars = ['Hóa Kỵ', 'Thiên Hình'].filter(function (s) { return !!banSet[s]; });

    var hasSatHaoCombo = (otherSatStars.length >= 1 && songHaoStars.length >= 1) ||
      (otherSatStars.length >= 2 && haoBaiStars.length >= 1) ||
      (localOtherSatStars.length >= 1 && haoBaiStars.length >= 1);
    var hasBothKyHinh = !!(tptcSet['Hóa Kỵ'] && tptcSet['Thiên Hình']);
    var hasKyOrHinh = kyHinhStars.length >= 1;
    var hasLocalKyHinhWithPressure = hasKKLocal && localKyHinhStars.length >= 1 &&
      (otherSatStars.length >= 1 || haoBaiStars.length >= 1 || localHaoBaiStars.length >= 1);

    var tier = 1;
    if ((hasSatHaoCombo && hasKyOrHinh) || hasBothKyHinh || hasLocalKyHinhWithPressure) tier = 3;
    else if (hasSatHaoCombo) tier = 2;

    var key = c ? c.cungKey : '';
    var phanViKy = detectPhanViKyPro(R, c);
    var isMitigatedByPhanViKy = !!(phanViKy.isPhanViKy && PHAN_VI_KY_PALACES[key]);
    var effectiveTier = isMitigatedByPhanViKy ? 1 : tier;
    return {
      tier: tier,
      effectiveTier: effectiveTier,
      hasKK: true,
      hasKKLocal: hasKKLocal,
      hasKKTptc: hasKKTptc,
      isBuuDinh: isBD,
      kkStars: kkStars,
      kkLocalStars: kkLocalStars,
      otherSatStars: otherSatStars,
      haoBaiStars: haoBaiStars,
      kyHinhStars: kyHinhStars,
      phanViKy: phanViKy,
      isMitigatedByPhanViKy: isMitigatedByPhanViKy,
      canDungTai: effectiveTier === 1 && key === 'Tài Bạch' && hasKKLocal,
      canDungDien: effectiveTier === 1 && key === 'Điền Trạch' && hasKKLocal
    };
  }

  /* Diễn giải Không Kiếp 3 tầng cho từng cung (Tài Bạch, Điền Trạch, Quan Lộc, Mệnh...) ở cả 2 chế độ đọc */
  function buildPalaceKKInsight(R, c, sig, isPlain, compact) {
    var kk = classifyPalaceKK(R, c, sig);
    if (!kk.tier) return '';
    var key = c ? c.cungKey : '';
    var isTargetPalace = (key === 'Tài Bạch' || key === 'Điền Trạch' || key === 'Quan Lộc' || key === 'Mệnh');
    if (!kk.hasKKLocal && !isTargetPalace) return '';

    if (kk.isMitigatedByPhanViKy && key !== 'Tật Ách') {
      var fr = evalPhanViKyFrictionPro(R, c, kk.phanViKy);
      if (isPlain) {
        if (key === 'Điền Trạch') {
          if (compact) {
            return 'khởi đầu tạo lập nhà đất vất vả, phải xoay vốn vay và chịu áp lực nợ' +
              (fr.hasTrietMobility ? ', dễ chuyển trọ hoặc đổi chỗ ở nhiều lần mới yên ổn' : '') +
              (fr.hasLivingFlaw ? ', nơi ở đôi lúc vướng hàng xóm khó chịu hoặc dễ bừa bộn dù chăm dọn' : '') +
              '; nhờ biết tính toán kỹ nên vẫn tích lũy có lợi';
          }
          return 'Dù kết cục dựng được nhà đất vững, quá trình đi lên không nhàn hạ mà phải tự bươn chải vất vả, thường phải xoay vốn vay và gánh áp lực trả nợ' +
            (fr.hasTrietMobility ? '; yếu tố cản trở ban đầu đóng vai trò như chiếc van giảm nhiệt — vừa hãm bớt xung đột mạnh vừa khiến giai đoạn đầu dễ phải chuyển trọ hoặc đổi chỗ ở nhiều lần mới yên ổn lâu dài' : '') +
            (fr.hasLivingFlaw ? '; dù ở nhà tốt vẫn dễ vướng chút bất như ý trong sinh hoạt như hàng xóm ồn ào, khó tính hoặc nhà cửa đôi lúc dễ bừa bộn trở lại dù rất siêng dọn dẹp' : '') +
            '; nhờ biết tính toán chặt chẽ và tiết chế khoản vay nên kết quả tích lũy có lợi.';
        }
        if (compact) {
          return 'khởi đầu tự lập vất vả với áp lực xoay vốn vay' +
            (fr.hasTrietMobility ? ' và dễ xoay chuyển hướng làm ăn bước đầu' : '') +
            ', nhưng biết tính toán tiết chế rủi ro nên kết quả có lợi';
        }
        return 'Quá trình gây dựng ban đầu không nhàn nhã mà phải tự bươn chải vất vả, xoay vốn vay và chịu áp lực trả nợ' +
          (fr.hasTrietMobility ? '; yếu tố cản trở ban đầu đóng vai trò như chiếc van giảm nhiệt giúp hãm xung đột mạnh nhưng tạo nhịp xoay chuyển hướng làm ăn hoặc thay đổi môi trường làm việc trước khi ổn định' : '') +
          '; nhờ biết tính toán chặt chẽ và tiết chế rủi ro nên kết quả có lợi.';
      }
      var slNote = (kk.phanViKy && kk.phanViKy.songLocInfo && kk.phanViKy.songLocInfo.mode === 'nhi_hop')
        ? (' (Minh Lộc Ám Lộc qua Nhị hợp ' + kk.phanViKy.songLocInfo.nhCung + ')')
        : '';
      if (key === 'Điền Trạch') {
        if (compact) {
          return 'Phản Vi Kỳ Cách tại Điền Trạch (Tam Không đắc Song Lộc' + slNote + ' + Hóa Khoa chế sát): vất vả vay vốn chịu áp lực nợ' +
            (fr.hasTrietMobility ? ', Triệt làm van giảm nhiệt nhưng dễ chuyển trọ/đổi nhà nhiều lần mới yên' : '') +
            (fr.hasLivingFlaw ? ', dễ vướng hàng xóm ồn/khó ưa hoặc nhà hay bừa bộn' : '') +
            '; Hóa Khoa tiết chế nên kết quả có lợi';
        }
        return 'Đạt Phản Vi Kỳ Cách tại Điền Trạch (Tam Không đắc Song Lộc' + slNote + ' + Hóa Khoa chế sát): kết cục dựng được nhà đất vững nhưng quá trình không nhàn hạ — Không Kiếp cùng sát bại tinh khiến bước đầu vất vả vay vốn và chịu áp lực trả nợ' +
          (fr.hasTrietMobility ? '; Triệt đóng vai trò "van giảm nhiệt" chiết giảm xung sát nhưng làm giai đoạn đầu dễ phải chuyển trọ, đổi chỗ ở nhiều lần mới an cư' : '') +
          (fr.hasLivingFlaw ? '; thế Phá Quân + Không Kiếp + Triệt kèm sát bại tinh khiến dù ở nhà khang trang vẫn dễ vướng tỳ vết sinh hoạt nhỏ như hàng xóm khó ưa/ồn ào hoặc nhà cửa đôi lúc bừa bộn dù chăm dọn' : '') +
          '; nhờ Hóa Khoa tính toán kỹ và tiết chế khoản vay nên kết quả tích lũy có lợi.';
      }
      return compact
        ? 'Phản Vi Kỳ Cách tại ' + key + ' (Tam Không đắc Song Lộc' + slNote + ' + Hóa Khoa chế sát): vất vả xoay vốn vay' +
          (fr.hasTrietMobility ? ', Triệt làm van giảm nhiệt và xoay chuyển hướng làm ăn bước đầu' : '') +
          ', Hóa Khoa tiết chế rủi ro nên kết quả có lợi'
        : 'Đạt Phản Vi Kỳ Cách tại ' + key + ' (Tam Không đắc Song Lộc' + slNote + ' + Hóa Khoa chế sát): bước đầu vất vả xoay vốn vay và chịu áp lực trả nợ' +
          (fr.hasTrietMobility ? '; Triệt đóng vai trò "van giảm nhiệt" kìm hung sát nhưng tạo nhịp xoay chuyển hướng làm ăn hoặc thay đổi môi trường làm việc bước đầu trước khi ổn định' : '') +
          '; nhờ Hóa Khoa tính toán giỏi, tiết chế rủi ro nên kết quả có lợi.';
    }

    var effTier = (key === 'Tật Ách') ? kk.tier : (kk.effectiveTier || kk.tier);
    if (effTier === 1) {
      if (isPlain) {
        if (key === 'Tài Bạch' && kk.hasKKLocal) {
          return compact
            ? 'thuở đầu kiếm tiền khá vất vả, phải đổ mồ hôi mới bền, nhưng quản lý dòng vốn tốt thì dễ vay ngân hàng để vay đầu tư'
            : 'Thuở đầu kiếm tiền khá vất vả, tiền kiếm ra phải đổ mồ hôi mới bền; tuy nhiên vì chưa dồn thêm sát tinh hao tán hay rắc rối pháp lý nên nếu quản lý tốt dòng vốn thì dễ vay ngân hàng để vay đầu tư.';
        }
        if (key === 'Điền Trạch' && kk.hasKKLocal) {
          return compact
            ? 'ban đầu tạo dựng nhà đất vất vả mới bền, nhưng biết quản lý dòng tiền sẽ dễ vay ngân hàng mua nhà, mua đất'
            : 'Ban đầu tạo dựng nhà đất thường vất vả mới bền; nhưng vì không hội thêm hung sát hao tán hay vướng pháp lý nên biết quản lý dòng tiền sẽ dễ vay tiền ngân hàng mua nhà, mua đất.';
        }
        return compact
          ? 'thuở ban đầu tự lập vất vả mới bền, nhưng nếu quản lý dòng vốn chặt vẫn tận dụng tốt đòn bẩy vay ngân hàng'
          : 'Thuở ban đầu làm việc gì cũng vất vả, thành quả phải đổ mồ hôi mới bền; nhờ không tụ thêm hung sát hao tán hay rủi ro pháp lý nên biết quản lý dòng vốn tốt sẽ dễ vay ngân hàng để làm ăn.';
      }
      if (key === 'Tài Bạch' && kk.hasKKLocal) {
        return compact
          ? 'Không Kiếp Tầng 1 tại Tài Bạch (đơn thuần, chưa tụ Lục sát + Hao Bại hay Kỵ/Hình): ban đầu vất vả mới bền, biết Dụng Không Kiếp sẽ dễ vay ngân hàng để vay đầu tư'
          : 'Tài Bạch có Không Kiếp đơn thuần (Tầng 1 — chưa tụ Kình/Đà/Hỏa/Linh + Hao Bại hay Kỵ/Hình): thuở ban đầu vất vả, tiền kiếm phải đổ mồ hôi mới bền; biết Dụng Không Kiếp và quản lý dòng vốn tốt thì dễ vay ngân hàng để vay đầu tư.';
      }
      if (key === 'Điền Trạch' && kk.hasKKLocal) {
        return compact
          ? 'Không Kiếp Tầng 1 tại Điền Trạch (đơn thuần): ban đầu vất vả mới bền, biết Dụng Không Kiếp sẽ dễ vay tiền mua nhà, mua đất'
          : 'Điền Trạch có Không Kiếp đơn thuần (Tầng 1 — chưa tụ Lục sát + Hao Bại hay Kỵ/Hình): ban đầu vất vả tạo lập nhưng biết Dụng Không Kiếp sẽ dễ vay tiền ngân hàng mua nhà, mua đất có kiểm soát.';
      }
      return compact
        ? 'Không Kiếp Tầng 1 đơn thuần (chưa hẳn xấu): ban đầu vất vả, đổ mồ hôi mới bền, biết Dụng Không Kiếp sẽ tận dụng tốt đòn bẩy vay ngân hàng (Tài vay đầu tư, Điền vay mua nhà đất)'
        : 'Không Kiếp ở trục này đang ở Tầng 1 đơn thuần (không tụ Lục sát + Hao Bại và không hội Kỵ/Hình): chưa hẳn xấu — ban đầu vất vả mới bền; biết Dụng Không Kiếp và quản lý dòng vốn tốt thì dễ vay ngân hàng (Tài vay đầu tư, Điền vay mua nhà đất).';
    }

    if (effTier === 2) {
      if (isPlain) {
        return compact
          ? 'biến động và hao tán dòng tiền tăng mạnh do nhiều bất lợi chi tiêu cùng dồn về, tránh đầu cơ nóng'
          : 'Áp lực biến động và hao tán dòng tiền tăng mạnh do nhiều bất lợi chi tiêu cùng tụ hội; cần giữ quỹ dự phòng chặt và tránh đầu cơ mạo hiểm.';
      }
      return compact
        ? 'Không Kiếp Tầng 2 (+ Lục sát ' + kk.otherSatStars.join('/') + ' + Hao Bại): lúc này mới xấu, dễ biến động mạnh và hao tán vốn'
        : 'Cảnh báo Không Kiếp Tầng 2 (+ Lục sát ' + kk.otherSatStars.join(', ') + ' + Hao Bại ' + kk.haoBaiStars.join(', ') + '): lúc này mới xấu thực sự — dễ biến động bất ngờ, hao tán tài sản khi thiếu dự phòng.';
    }

    if (isPlain) {
      return compact
        ? 'rủi ro rất nặng khi dễ phát sinh tranh chấp pháp lý nếu nóng vội làm liều'
        : 'Rủi ro ở mức nặng nhất: tuyệt đối tránh tâm lý bất chấp làm liều, lách luật hay ký kết mập mờ vì rất dễ vướng tranh chấp và vi phạm pháp luật.';
    }
    return compact
      ? 'Cảnh báo Không Kiếp Tầng 3 (+ Lục sát + Hao Bại + ' + kk.kyHinhStars.join('/') + ' — xấu nhất): dễ vi phạm pháp luật, bất chấp làm liều'
      : 'Cảnh báo Không Kiếp Tầng 3 (+ Lục sát + Hao Bại + ' + kk.kyHinhStars.join('/') + ' — xấu nhất): cực kỳ dễ vi phạm pháp luật, bất chấp làm liều hoặc vướng kiện tụng nặng; bắt buộc giữ kỷ luật pháp lý tuyệt đối.';
  }

  /* Quét Giáp cung (prev + next) để phát hiện các cặp Cát/Sát giáp đặc biệt */
  function detectGiapCung(R, idx) {
    var prevCell = R.cells[M12(idx - 1)];
    var nextCell = R.cells[M12(idx + 1)];
    var curCell = R.cells[idx];
    var prevSet = getCellStarSet(prevCell);
    var nextSet = getCellStarSet(nextCell);
    var good = [];
    var bad = [];
    var kkContext = curCell ? classifyPalaceKK(R, curCell, null) : { tier: 0 };

    GIAP_CUNG_RULES.forEach(function (rule) {
      var hitAB = hasAnyToken(prevSet, rule.a) && hasAnyToken(nextSet, rule.b);
      var hitBA = hasAnyToken(prevSet, rule.b) && hasAnyToken(nextSet, rule.a);
      if (hitAB || hitBA) {
        var plainTxt = rule.plain;
        var starsTxt = rule.stars;
        if (rule.id === 'giap_khong_kiep' && curCell) {
          var effCtxTier = kkContext.effectiveTier || kkContext.tier;
          if (kkContext.isMitigatedByPhanViKy) {
            plainTxt = 'Hai bên kẹp biến động nhưng hội đủ bộ giải cứu và tài lộc: biết tính toán vay vốn và sửa chữa đầu tư nhiều lần vẫn tụ tài có lợi';
            starsTxt = 'Giáp Không – Kiếp gặp Phản Vi Kỳ Cách: nhờ Tam Không đắc Song Lộc + Hóa Khoa chế sát nên chuyển hung thành đòn bẩy tài sản có kiểm soát';
          } else if (effCtxTier <= 1) {
            if (curCell.cungKey === 'Điền Trạch') {
              plainTxt = 'Hai bên kẹp thế thử thách ban đầu khiến việc tạo lập nhà đất vất vả mới bền; nhưng nếu sạch trắc trở chi tiêu và pháp lý thì vẫn biết tận dụng vay ngân hàng mua nhà, mua đất';
              starsTxt = 'Giáp Không – Kiếp (Tầng 1 đơn thuần tại Điền Trạch): ban đầu vất vả mới bền, nếu không hội Lục sát + Hao Bại hay Kỵ/Hình thì dễ Dụng đòn bẩy vay tiền ngân hàng mua nhà, mua đất';
            } else if (curCell.cungKey === 'Tài Bạch') {
              plainTxt = 'Hai bên kẹp thế thử thách tài chính ban đầu phải đổ mồ hôi mới bền; nếu chưa hội dồn bất lợi hao tán và pháp lý thì vẫn dễ vay ngân hàng để vay đầu tư có kiểm soát';
              starsTxt = 'Giáp Không – Kiếp (Tầng 1 đơn thuần tại Tài Bạch): tiền kiếm phải đổ mồ hôi mới bền, biết quản lý dòng vốn tốt thì dễ Dụng Không Kiếp để vay ngân hàng đầu tư';
            }
          } else if (effCtxTier === 3) {
            plainTxt = 'Hai bên kẹp biến động mạnh lại dồn thêm trắc trở chi tiêu và rắc rối giấy tờ: tuyệt đối tránh bất chấp làm liều kẻo vướng vi phạm pháp luật';
            starsTxt = 'Giáp Không – Kiếp gặp Tầng 3 (+ Lục sát + Hao Bại + Kỵ/Hình — xấu nhất): rất dễ vi phạm pháp luật, bất chấp làm liều; phải thượng tôn pháp lý';
          }
        }
        var entry = {
          id: rule.id,
          name: rule.name,
          polarity: rule.polarity,
          plain: plainTxt,
          stars: starsTxt,
          prevKey: prevCell.cungKey,
          nextKey: nextCell.cungKey
        };
        if (rule.polarity === 'good') good.push(entry);
        else bad.push(entry);
      }
    });

    return { prevCell: prevCell, nextCell: nextCell, good: good, bad: bad };
  }

  function describeCellCompact(cell) {
    if (!cell) return '';
    var chinhStr = (cell.chinh && cell.chinh.length) ? cell.chinh.join(' – ') : 'Vô Chính Diệu';
    var cats = CAT_PRIORITY.filter(function (s) { return (cell.phu || []).indexOf(s) !== -1; }).slice(0, 3);
    var sats = SAT_PRIORITY.filter(function (s) { return (cell.phu || []).indexOf(s) !== -1; }).slice(0, 3);
    var extras = [];
    if (cats.length) extras.push(cats.join(', '));
    if (sats.length) extras.push(sats.join(', '));
    if (cell.tuan) extras.push('Tuần');
    if (cell.triet) extras.push('Triệt');
    return chinhStr + (extras.length ? (' (' + extras.join(' · ') + ')') : '');
  }

  /* Phân tích đầy đủ Tam Phương Tứ Chính + Giáp cung + Bộ sao Nam Phái */
  function analyzeTptcAndGiap(R, c, ev, rich, sig) {
    var idx = c.idx;
    var th1 = R.cells[M12(idx + 4)];
    var th2 = R.cells[M12(idx + 8)];
    var opp = R.cells[M12(idx + 6)];
    var giap = detectGiapCung(R, idx);

    var brightIdx = ev.isVCD ? opp.idx : idx;
    var brightLevels = (ev.chinh || []).map(function (st) {
      var lvl = BRIGHT_MAP[st] ? BRIGHT_MAP[st][brightIdx] : 1;
      return { star: st, level: lvl, label: BRIGHT_NAMES[lvl] || 'Bình hòa' };
    });
    var minBright = brightLevels.length ? Math.min.apply(null, brightLevels.map(function (x) { return x.level; })) : 1;

    // Lấy danh sách bộ sao từ VQV_TONG_LUAN nếu có, hoặc fallback gọn chuẩn xác
    var tlApi = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    var combos = (tlApi && typeof tlApi.buildMajorCombos === 'function')
      ? tlApi.buildMajorCombos(R, idx)
      : [];
    if (!Array.isArray(combos) || !combos.length) {
      var tptc = (sig && sig.tptcSet) ? sig.tptcSet : {};
      var ban = (sig && sig.banCungSet) ? sig.banCungSet : {};
      var slFb = detectSongLocWithNhiHopPro(R, idx);
      var pvkFb = detectPhanViKyPro(R, c);
      combos = [];
      if (pvkFb.isPhanViKy) {
        combos.push({ name: 'Phản Vi Kỳ Cách (Tam Không đắc Song Lộc + Hóa Khoa)', polarity: 'good', relation: slFb.mode === 'nhi_hop' ? 'Tam hợp + Nhị hợp' : 'Tam hợp', impact: 'Rất mạnh', desc: 'Tay trắng dựng cơ đồ, vay vốn ngân hàng và mua bán sửa chữa nhiều lần mà tụ tài có lợi nhờ Hóa Khoa chế sát.' });
      }
      if (slFb.hasSongLoc) {
        combos.push({
          name: slFb.mode === 'nhi_hop' ? ('Minh Lộc Ám Lộc (Tam hợp + Nhị hợp ' + slFb.nhCung + ')') : 'Song Lộc Triều Viên',
          polarity: 'good',
          relation: slFb.mode === 'nhi_hop' ? 'Tam hợp + Nhị hợp' : 'Tam hợp',
          impact: 'Rất mạnh',
          desc: slFb.mode === 'nhi_hop'
            ? ('Lộc Tồn tại ' + slFb.ltCung + ' kết hợp Hóa Lộc tại ' + slFb.hlCung + ' qua thế Nhị hợp tạo thành Song Lộc sạch trợ lực mạnh.')
            : 'Tài lộc và tích lũy cộng hưởng mạnh.'
        });
      }
      if (tptc['Hóa Lộc'] && tptc['Hóa Quyền'] && tptc['Hóa Khoa']) combos.push({ name: 'Tam Kỳ Gia Hội', polarity: 'good', relation: 'Tam hợp', impact: 'Rất mạnh', desc: 'Hội đủ cơ hội, thực quyền và uy tín.' });
      if (tptc['Tả Phụ'] && tptc['Hữu Bật']) combos.push({ name: 'Tả Phụ – Hữu Bật', polarity: 'good', relation: 'Tam hợp', impact: 'Mạnh', desc: 'Có cộng sự và người nâng đỡ hai phía.' });
      if (tptc['Thiên Khôi'] && tptc['Thiên Việt']) combos.push({ name: 'Khôi – Việt Quý Nhân', polarity: 'good', relation: 'Tam hợp', impact: 'Mạnh', desc: 'Quý nhân bề trên dìu dắt lúc cần.' });
      if (tptc['Văn Xương'] && tptc['Văn Khúc']) combos.push({ name: 'Xương – Khúc Văn Tinh', polarity: 'good', relation: 'Tam hợp', impact: 'Đáng chú ý', desc: 'Sắc sảo tư duy, học thuật và giao tiếp.' });
      if (ban['Địa Không'] || ban['Địa Kiếp'] || ban['Thiên Không (BĐ)'] || ban['Thiên Không(BĐ)']) {
        var kkFallback = classifyPalaceKK(R, c, sig);
        if (kkFallback.isMitigatedByPhanViKy) {
          combos.push({ name: 'Không Kiếp chế hóa Phản Vi Kỳ Cách', polarity: 'good', relation: 'Đồng cung', impact: 'Mạnh', desc: buildPalaceKKInsight(R, c, sig, false, true) + '.' });
        } else if (kkFallback.effectiveTier === 1) {
          combos.push({ name: 'Không Kiếp Tầng 1 (Đơn thuần)', polarity: 'mixed', relation: 'Đồng cung', impact: 'Đáng chú ý', desc: buildPalaceKKInsight(R, c, sig, false, true) + '.' });
        } else {
          combos.push({ name: kkFallback.effectiveTier === 3 ? 'Không Kiếp Tầng 3 (+ Sát + Hao + Kỵ/Hình)' : 'Không Kiếp Tầng 2 (+ Sát + Hao)', polarity: 'bad', relation: 'Đồng cung', impact: 'Rất mạnh', desc: buildPalaceKKInsight(R, c, sig, false, true) + '.' });
        }
      }
      if (ban['Hóa Kỵ']) combos.push({ name: 'Hóa Kỵ bản cung', polarity: 'bad', relation: 'Đồng cung', impact: 'Rất mạnh', desc: 'Dễ bận tâm thị phi, cần minh bạch.' });
      if (ban['Kình Dương'] || ban['Đà La']) combos.push({ name: 'Kình – Đà áp lực', polarity: 'bad', relation: 'Đồng cung', impact: 'Mạnh', desc: 'Sức ép cạnh tranh cao, cần bền bỉ.' });
    }

    var goodCombos = combos.filter(function (x) { return x && x.polarity === 'good'; });
    var badCombos = combos.filter(function (x) { return x && x.polarity === 'bad'; });
    var mixedCombos = combos.filter(function (x) { return x && x.polarity !== 'good' && x.polarity !== 'bad'; });

    var banSetSafe = (sig && sig.banCungSet) ? sig.banCungSet : getCellStarSet(c);
    var doiSetSafe = (sig && sig.doiCungSet) ? sig.doiCungSet : getCellStarSet(opp);
    var thOnlySafe = (sig && sig.tamHopOnlySet) ? sig.tamHopOnlySet : (function () {
      var s = {};
      [th1, th2].forEach(function (tc) {
        var st = getCellStarSet(tc);
        Object.keys(st).forEach(function (k) { s[k] = true; });
      });
      return s;
    })();
    var selfCats = CAT_PRIORITY.filter(function (s) { return banSetSafe[s]; });
    var selfSats = SAT_PRIORITY.filter(function (s) { return banSetSafe[s]; });
    var oppCats = CAT_PRIORITY.filter(function (s) { return !banSetSafe[s] && doiSetSafe[s]; });
    var oppSats = SAT_PRIORITY.filter(function (s) { return !banSetSafe[s] && doiSetSafe[s]; });
    var thCats = CAT_PRIORITY.filter(function (s) { return !banSetSafe[s] && !doiSetSafe[s] && thOnlySafe[s]; });
    var thSats = SAT_PRIORITY.filter(function (s) { return !banSetSafe[s] && !doiSetSafe[s] && thOnlySafe[s]; });

    return {
      th1: th1,
      th2: th2,
      opp: opp,
      giap: giap,
      brightLevels: brightLevels,
      minBright: minBright,
      combos: combos,
      goodCombos: goodCombos,
      badCombos: badCombos,
      mixedCombos: mixedCombos,
      selfCats: selfCats,
      selfSats: selfSats,
      oppCats: oppCats,
      oppSats: oppSats,
      thCats: thCats,
      thSats: thSats
    };
  }

  /* Phân tích tinh túy Bắc Phái (Khâm Thiên Thể–Dụng & Phi Tinh Lương Phái) */
  function analyzeBacPhaiFlows(R, c, sig) {
    var idx = c.idx;
    var opp = R.cells[M12(idx + 6)];
    var role = BAC_PHAI_ROLE[c.cungKey] || { nga: NGA_CUNG.indexOf(c.cungKey) !== -1, note: '' };
    var laiNhanCell = R.cells.find(function (x) { return x && x.isLaiNhan; }) || null;

    var phi = Array.isArray(c.phi) ? c.phi : [];
    var pLoc = phi[0] && phi[0].to != null ? { star: phi[0].star, cell: R.cells[M12(phi[0].to)] } : null;
    var pQuyen = phi[1] && phi[1].to != null ? { star: phi[1].star, cell: R.cells[M12(phi[1].to)] } : null;
    var pKhoa = phi[2] && phi[2].to != null ? { star: phi[2].star, cell: R.cells[M12(phi[2].to)] } : null;
    var pKy = phi[3] && phi[3].to != null ? { star: phi[3].star, cell: R.cells[M12(phi[3].to)] } : null;

    var incomingLoc = [];
    var incomingKhoa = [];
    var incomingKy = [];
    var clashKy = [];
    R.cells.forEach(function (src) {
      if (!src || src.idx === idx || !Array.isArray(src.phi)) return;
      if (src.phi[0] && src.phi[0].to != null && M12(src.phi[0].to) === idx) incomingLoc.push(src.cungKey);
      if (src.phi[2] && src.phi[2].to != null && M12(src.phi[2].to) === idx) incomingKhoa.push(src.cungKey);
      if (src.phi[3] && src.phi[3].to != null) {
        var dst = M12(src.phi[3].to);
        if (dst === idx) incomingKy.push(src.cungKey);
        else if (dst === opp.idx) clashKy.push(src.cungKey);
      }
    });

    // Kiểm tra Xuyến liên 2 chiều (cung nhận Lộc phi Lộc/Khoa hồi ứng)
    var xuyenLien = false;
    if (pLoc && pLoc.cell && pLoc.cell.idx !== idx && Array.isArray(pLoc.cell.phi)) {
      var dstPhi = pLoc.cell.phi;
      if ((dstPhi[0] && M12(dstPhi[0].to) === idx) || (dstPhi[2] && M12(dstPhi[2].to) === idx)) {
        xuyenLien = true;
      }
    }

    // Sinh Niên Tứ Hóa tại bản cung & đối cung (Thể)
    var nienSelf = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].filter(function (h) { return (c.phu || []).indexOf(h) !== -1; });
    var nienOpp = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].filter(function (h) { return (opp.phu || []).indexOf(h) !== -1; });

    // Tự Hóa Ly Tâm & Hướng Tâm (Dụng)
    var tuHoaSelf = Array.isArray(c.tuHoa) ? c.tuHoa : [];
    var huongTam = Array.isArray(c.huongTam) ? c.huongTam : [];

    // 1–6 Cộng Tông check (±5 cung): cả chiều đi và chiều đến
    var fwd6 = M12(idx + 5);
    var bwd6 = M12(idx - 5);
    var nhatLucLinks = [];
    if (pLoc && pLoc.cell && (pLoc.cell.idx === fwd6 || pLoc.cell.idx === bwd6)) {
      nhatLucLinks.push({ dir: 'out', type: 'Lộc', target: pLoc.cell.cungKey });
    }
    if (pKhoa && pKhoa.cell && (pKhoa.cell.idx === fwd6 || pKhoa.cell.idx === bwd6)) {
      nhatLucLinks.push({ dir: 'out', type: 'Khoa', target: pKhoa.cell.cungKey });
    }
    if (pKy && pKy.cell && (pKy.cell.idx === fwd6 || pKy.cell.idx === bwd6)) {
      nhatLucLinks.push({ dir: 'out', type: 'Kỵ', target: pKy.cell.cungKey });
    }
    var nhatLucIncoming = [];
    [R.cells[fwd6], R.cells[bwd6]].forEach(function (partner) {
      if (!partner || !Array.isArray(partner.phi)) return;
      if (partner.phi[0] && partner.phi[0].to != null && M12(partner.phi[0].to) === idx) {
        nhatLucIncoming.push({ dir: 'in', type: 'Lộc', source: partner.cungKey });
      }
      if (partner.phi[2] && partner.phi[2].to != null && M12(partner.phi[2].to) === idx) {
        nhatLucIncoming.push({ dir: 'in', type: 'Khoa', source: partner.cungKey });
      }
      if (partner.phi[3] && partner.phi[3].to != null && M12(partner.phi[3].to) === idx) {
        nhatLucIncoming.push({ dir: 'in', type: 'Kỵ', source: partner.cungKey });
      }
    });

    // Kiểm tra Xuyến liên 2 chiều (cung nhận Lộc phi Lộc/Khoa hồi ứng)
    var xuyenLienMode = '';
    if (xuyenLien && pLoc && pLoc.cell && Array.isArray(pLoc.cell.phi)) {
      var dstPhi2 = pLoc.cell.phi;
      xuyenLienMode = (dstPhi2[0] && M12(dstPhi2[0].to) === idx) ? 'Lộc' : 'Khoa';
    }
    var xuyenLienTarget = (xuyenLien && pLoc && pLoc.cell) ? pLoc.cell.cungKey : '';

    // Kiểm tra Đồng Tổ Khâm Thiên (Lộc–Kỵ hoặc Quyền–Khoa)
    var dongToOpposite = { 'Lộc': 'Kỵ', 'Kỵ': 'Lộc', 'Quyền': 'Khoa', 'Khoa': 'Quyền' };
    var nienToType = { 'Hóa Lộc': 'Lộc', 'Hóa Quyền': 'Quyền', 'Hóa Khoa': 'Khoa', 'Hóa Kỵ': 'Kỵ' };
    var dongTo = [];
    var seenDongTo = {};
    function pushDongTo(pairKey, plainTxt, starTxt) {
      if (seenDongTo[pairKey]) return;
      seenDongTo[pairKey] = true;
      dongTo.push({ pair: pairKey, plain: plainTxt, stars: starTxt });
    }
    var selfTuTypes = tuHoaSelf.map(function (t) { return t.type; });
    if (selfTuTypes.indexOf('Lộc') !== -1 && selfTuTypes.indexOf('Kỵ') !== -1) {
      pushDongTo('Self-Lộc-Kỵ',
        'cơ hội và áp lực tự chuyển hóa ngay tại chỗ nên giữ kỷ luật sẽ không bị thất thoát thành quả',
        'Tự hóa cặp Lộc–Kỵ đồng tổ: năng lượng biến động mạnh, cần khóa giữ kỷ luật');
    }
    if (selfTuTypes.indexOf('Quyền') !== -1 && selfTuTypes.indexOf('Khoa') !== -1) {
      pushDongTo('Self-Quyền-Khoa',
        'tính quyết đoán song hành với khả năng điều chỉnh mềm dẻo giúp hóa giải bớt căng thẳng',
        'Tự hóa cặp Quyền–Khoa đồng tổ: cương nhu bổ trợ lẫn nhau');
    }
    nienSelf.forEach(function (nh) {
      var nt = nienToType[nh];
      var oppT = dongToOpposite[nt];
      if (!oppT) return;
      var pairName = (nt === 'Lộc' || nt === 'Kỵ') ? 'Lộc–Kỵ' : 'Quyền–Khoa';
      var hasTuOpp = selfTuTypes.indexOf(oppT) !== -1;
      var hasHtOpp = huongTam.some(function (t) { return t.type === oppT; });
      if (hasTuOpp || hasHtOpp) {
        pushDongTo('Nien-' + pairName,
          pairName === 'Lộc–Kỵ'
            ? 'thế chuyển pha giữa cơ hội bẩm sinh và sự sàng lọc chặt chẽ giúp việc không mất đi mà đổi hướng chắc hơn'
            : 'thế chuyển pha giữa chủ động làm chủ hành vi và giải pháp ôn hòa giúp giữ được uy tín lâu bền',
          'Đồng tổ ' + pairName + ' (Sinh Niên ' + nt + ' gặp ' + (hasTuOpp ? ('Tự ' + oppT) : ('Hướng tâm ' + oppT)) + '): sự việc không mất đi mà chuyển hướng bản chất');
      }
    });

    // Kiểm tra Âm Dương Nam/Nữ tinh cho Mệnh & Lục Thân
    var genderInfo = null;
    if (['Mệnh', 'Phụ Mẫu', 'Phu Thê', 'Tử Tức', 'Huynh Đệ', 'Nô Bộc'].indexOf(c.cungKey) !== -1) {
      var isFemale = (R && R.opts && R.opts.gender === 0) || /Nữ/i.test((R && R.amduong) || '');
      var liemG = getLiemTrinhGender(R);
      var allCellStars = (c.chinh || []).concat(c.phu || []);
      var namStars = [];
      var nuStars = [];
      allCellStars.forEach(function (st) {
        var g = KT_GENDER_MAP[st];
        if (!g) return;
        if (g === '+-') g = liemG;
        if (g === '+') namStars.push(st);
        else if (g === '-') nuStars.push(st);
      });
      if (namStars.length || nuStars.length) {
        var gPlain = '';
        var gStar = '';
        var starDesc = [
          namStars.length ? ('Nam tinh: ' + namStars.slice(0, 3).join(', ')) : '',
          nuStars.length ? ('Nữ tinh: ' + nuStars.slice(0, 3).join(', ')) : ''
        ].filter(Boolean).join('; ');
        if (c.cungKey === 'Mệnh') {
          if (!isFemale) {
            if (namStars.length && !nuStars.length) {
              gPlain = 'khí chất thiên về tính chủ động, cương trực và quyết đoán tự nhiên';
              gStar = 'Nam mệnh hợp Nam tinh (' + namStars.slice(0, 3).join(', ') + '): khí chất vững vàng, chủ động.';
            } else if (!namStars.length && nuStars.length) {
              gPlain = 'bên ngoài điềm đạm nhưng bên trong tinh tế, khéo léo và linh hoạt ứng xử';
              gStar = 'Nam mệnh có Nữ tinh (' + nuStars.slice(0, 3).join(', ') + '): tinh tế, khéo thu vén và mềm dẻo.';
            } else {
              gPlain = 'kết hợp hài hòa giữa sự quyết đoán mạnh mẽ với nét tinh tế, thấu cảm';
              gStar = 'Mệnh hội cả Nam – Nữ tinh (' + starDesc + '): vừa quyết đoán vừa linh hoạt.';
            }
          } else {
            if (nuStars.length && !namStars.length) {
              gPlain = 'khí chất dịu dàng, tinh tế và khéo giữ nếp hài hòa tự nhiên';
              gStar = 'Nữ mệnh hợp Nữ tinh (' + nuStars.slice(0, 3).join(', ') + '): tinh tế, mềm mại và chu đáo.';
            } else if (!nuStars.length && namStars.length) {
              gPlain = 'bản lĩnh độc lập mạnh mẽ, dám chủ động gánh vác việc lớn không thua kém ai';
              gStar = 'Nữ mệnh có Nam tinh (' + namStars.slice(0, 3).join(', ') + '): cá tính độc lập, tự chủ cao.';
            } else {
              gPlain = 'vừa giữ được nét mềm mại tinh tế vừa có bản lĩnh độc lập khi cần';
              gStar = 'Mệnh hội cả Nam – Nữ tinh (' + starDesc + '): trong nhu có cương, ứng biến khéo.';
            }
          }
        } else if (c.cungKey === 'Phu Thê') {
          var wantPlus = isFemale;
          var matchC = wantPlus ? namStars.length : nuStars.length;
          var misC = wantPlus ? nuStars.length : namStars.length;
          if (matchC && !misC) {
            gPlain = 'vai trò bổ trợ tự nhiên trong hôn nhân khá thuận hòa';
            gStar = 'Âm Dương tinh tại Phu Thê hợp cực (' + starDesc + '): bạn đời bổ trợ đúng vai trò tự nhiên.';
          } else if (misC && !matchC) {
            gPlain = 'xu hướng phân vai linh hoạt trong gia đình, hai bên tôn trọng cá tính độc lập sẽ bền';
            gStar = 'Âm Dương tinh tại Phu Thê nghịch cực (' + starDesc + '): dễ đổi vai linh hoạt, tôn trọng tự chủ sẽ bền.';
          } else {
            gPlain = 'đời sống vợ chồng đa sắc thái, vừa nương tựa vừa có cá tính riêng cần phân vai rõ';
            gStar = 'Phu Thê hội cả Nam – Nữ tinh (' + starDesc + '): vừa bổ trợ vừa cần phân vai rõ.';
          }
        } else {
          if (namStars.length && !nuStars.length) {
            gPlain = 'sắc thái tương tác thiên về nét chủ động, thẳng thắn hoặc gắn kết nhiều với phía nam giới';
            gStar = 'Âm Dương tinh (' + starDesc + '): thiên về tính dương chủ động và duyên với phía nam.';
          } else if (!namStars.length && nuStars.length) {
            gPlain = 'sắc thái tương tác thiên về sự tinh tế, mềm mỏng hoặc gắn kết sâu với phía nữ giới';
            gStar = 'Âm Dương tinh (' + starDesc + '): thiên về tính âm tinh tế và duyên với phía nữ.';
          } else {
            gPlain = 'sự kết nối cân bằng, hài hòa cả hai phía và linh hoạt trong cách đối đãi';
            gStar = 'Hội đủ Nam – Nữ tinh (' + starDesc + '): tương tác Lục Thân cân bằng âm dương.';
          }
        }
        genderInfo = { namStars: namStars, nuStars: nuStars, plain: gPlain, stars: gStar };
      }
    }

    // Song Kỵ xung check + Mạch Phi Tinh 2 bước Ngã cung (Tự Lộc -> Kỵ nhập Ngã 1 -> Kỵ nhập Ngã 2) & 0 Kỵ xung chiếu
    var oppPhiKyToSelf = !!(opp.phi && opp.phi[3] && opp.phi[3].to != null && M12(opp.phi[3].to) === idx);
    var hasSelfTuKy = tuHoaSelf.some(function (t) { return t.type === 'Kỵ' || t.code === 'D'; });
    var hasSelfTuLoc = tuHoaSelf.some(function (t) { return t.type === 'Lộc' || t.code === 'A'; });
    var hasSongKyXung = (clashKy.length >= 2) || (oppPhiKyToSelf && (clashKy.length >= 1 || nienOpp.indexOf('Hóa Kỵ') !== -1 || hasSelfTuKy));

    var noNienKyXung = nienOpp.indexOf('Hóa Kỵ') === -1;
    var ky1Cell = (pKy && pKy.cell) ? pKy.cell : null;
    var ky1Idx = ky1Cell ? ky1Cell.idx : -1;
    var ky1HasTuKy = !!(ky1Cell && Array.isArray(ky1Cell.tuHoa) && ky1Cell.tuHoa.some(function (t) { return t.type === 'Kỵ' || t.code === 'D'; }));
    var ky1IsNga = !!(ky1Cell && ky1Idx !== idx && ky1Idx !== opp.idx && NGA_CUNG.indexOf(ky1Cell.cungKey) !== -1);
    var ky1Phi3 = (ky1Cell && Array.isArray(ky1Cell.phi) && ky1Cell.phi[3] && ky1Cell.phi[3].to != null) ? ky1Cell.phi[3] : null;
    var ky2Idx = ky1Phi3 ? M12(ky1Phi3.to) : -1;
    var ky2Cell = (ky2Idx >= 0) ? R.cells[ky2Idx] : null;
    var ky1OppIdx = (ky1Idx >= 0) ? M12(ky1Idx + 6) : -1;
    // Chống Phản Cung Kỵ ở bước 2 (ky2Idx !== ky1OppIdx và ky2Idx !== opp.idx)
    var ky2IsNga = !!(ky2Cell && ky2Idx !== ky1Idx && ky2Idx !== ky1OppIdx && ky2Idx !== opp.idx && NGA_CUNG.indexOf(ky2Cell.cungKey) !== -1);
    var phiFlow = {
      hasTuLoc: hasSelfTuLoc,
      startHasTuKy: hasSelfTuKy,
      noXungKy: clashKy.length === 0,
      noNienKyXung: noNienKyXung,
      ky1Cung: ky1Cell ? ky1Cell.cungKey : '',
      ky1Star: pKy ? pKy.star : '',
      ky1IsNga: ky1IsNga,
      ky1HasTuKy: ky1HasTuKy,
      ky2Cung: ky2Cell ? ky2Cell.cungKey : '',
      ky2Star: ky1Phi3 ? ky1Phi3.star : '',
      ky2IsNga: ky2IsNga,
      isMultiHopNgaFlow: !!(hasSelfTuLoc && !hasSelfTuKy && ky1IsNga && !ky1HasTuKy && ky2IsNga && clashKy.length === 0 && noNienKyXung)
    };

    // Xây dựng văn bản Đọc suôn (hạn chế thuật ngữ) và Có giải thích sao
    var plainParts = [];
    var starParts = [];

    // 1. Ngã / Tha + Lai Nhân
    plainParts.push(role.nga
      ? 'Đây là mảng bạn có thể chủ động làm chủ hành vi và tự quyết định kết quả bằng hành động của mình'
      : 'Mảng này chịu nhiều tác động qua lại từ người thân, đối tác hoặc hoàn cảnh xung quanh');
    if (c.isLaiNhan) {
      plainParts[0] += '; đồng thời đây là cung gốc tạo nên nhân duyên và bài học lớn nhất của cả đời người';
    }
    plainParts[0] += '.';

    starParts.push(
      (role.nga ? 'Ngã cung' : 'Tha cung') + ' (' + role.note + ')' +
      (c.isLaiNhan ? ' · Lai Nhân Cung tọa tại đây (gốc nhân duyên toàn bàn).' :
        (laiNhanCell && pLoc && pLoc.cell && pLoc.cell.idx === laiNhanCell.idx ? (' · Phi Hóa Lộc hướng về Lai Nhân Cung (' + laiNhanCell.cungKey + ').') : '.'))
    );

    // 2. Thể (Niên Hóa) & Dụng (Tự Hóa / Hướng Tâm)
    var s672Map = SACH672_BY_PALACE[c.cungKey] || {};
    if (nienSelf.length) {
      var nPlain = nienSelf.map(function (h) { return (s672Map[h] && s672Map[h].plain) || h; }).join('; ');
      var nStar = nienSelf.map(function (h) { return (s672Map[h] && s672Map[h].stars) || h; }).join(' ');
      plainParts.push('Nền tảng bẩm sinh tại đây cho thấy ' + nPlain + '.');
      starParts.push('Thể (Sinh Niên Tứ Hóa): ' + nStar + '.');
    } else if (nienOpp.length) {
      plainParts.push('Mảng này nhận ảnh hưởng trực tiếp từ hoàn cảnh đối diện giúp bạn có thêm cơ hội hoặc sức ép điều chỉnh.');
      starParts.push('Thể (Đối cung ' + opp.cungKey + ' chiếu): có ' + nienOpp.join(', ') + ' năm sinh chiếu sang.');
    }

    if (tuHoaSelf.length || huongTam.length) {
      var dungPlain = [];
      var dungStar = [];
      tuHoaSelf.forEach(function (t) {
        if (t.type === 'Lộc') {
          dungPlain.push('bạn dễ tự nảy ra cơ hội và tâm lý thoải mái nhưng cần kỷ luật giữ thành quả kẻo trôi đi');
          dungStar.push('Tự Hóa Lộc ly tâm (' + t.star + '): dễ tự mở cơ hội nhưng có tượng phát tán, cần khóa giữ');
        } else if (t.type === 'Quyền') {
          dungPlain.push('bạn có xu hướng tự thúc ép bản thân làm chủ và cầu toàn hơn mức cần thiết');
          dungStar.push('Tự Hóa Quyền ly tâm (' + t.star + '): chủ động bộc phát nhanh, cần giữ nhịp bền');
        } else if (t.type === 'Khoa') {
          dungPlain.push('bạn biết tự điều chỉnh cảm xúc bình tĩnh và giải quyết vấn đề nhẹ nhàng');
          dungStar.push('Tự Hóa Khoa ly tâm (' + t.star + '): tự hóa giải nhẹ nhàng bằng lý lẽ và chuyên môn');
        } else if (t.type === 'Kỵ') {
          dungPlain.push('bạn hay tự đặt áp lực vào lòng hoặc có lúc muốn buông xuôi nhanh khi chưa vừa ý');
          dungStar.push('Tự Hóa Kỵ ly tâm (' + t.star + '): tự thu áp lực vào trong hoặc dễ tự phá bỏ nhịp đang giữ');
        }
      });
      huongTam.forEach(function (t) {
        if (t.type === 'Kỵ') {
          dungPlain.push('hoàn cảnh đối diện có lúc dồn áp lực ngược về mảng này khi vào vận');
          dungStar.push('Hướng tâm Kỵ từ ' + opp.cungKey + ' (' + t.star + '): dễ dồn áp lực về bản cung khi gặp vận');
        } else {
          dungPlain.push('bạn vẫn có lực kéo hỗ trợ thiết thực từ mảng đối diện');
          dungStar.push('Hướng tâm ' + t.type + ' từ ' + opp.cungKey + ' (' + t.star + '): tiếp lực tụ khí về bản cung');
        }
      });
      if (dungPlain.length) plainParts.push('Trong thực tế, ' + dungPlain.join('; ') + '.');
      if (dungStar.length) starParts.push('Dụng (Tự Hóa / Hướng Tâm): ' + dungStar.join('; ') + '.');
    }

    // 3. Phi Hóa 2 chiều (Đi & Đến + Mạch chuyển Kỵ 2 bước về Ngã cung)
    if (pLoc && pLoc.cell && pKy && pKy.cell) {
      var lTopic = (PALACE_META[pLoc.cell.cungKey] && PALACE_META[pLoc.cell.cungKey].topic) || pLoc.cell.cungKey;
      var kTopic = (PALACE_META[pKy.cell.cungKey] && PALACE_META[pKy.cell.cungKey].topic) || pKy.cell.cungKey;
      if (phiFlow.isMultiHopNgaFlow && c.cungKey !== 'Tật Ách') {
        var k2Topic = (PALACE_META[phiFlow.ky2Cung] && PALACE_META[phiFlow.ky2Cung].topic) || phiFlow.ky2Cung;
        plainParts.push('Mạch tài lộc tự thân tại đây đi đường vòng qua ' + kTopic + ' (nên hơi lao tâm, mệt mỏi khi gây dựng) rồi thu trọn thành quả về ' + k2Topic + ', lại không bị áp lực đối xung nên giữ được trọn vẹn cho bản thân.');
      } else if (pLoc.cell.idx === idx) {
        plainParts.push('Động lực và sự hào hứng ở mảng này tự quay về bồi đắp chính nó.');
      } else {
        var locToNga = NGA_CUNG.indexOf(pLoc.cell.cungKey) !== -1;
        plainParts.push('Tâm huyết và cơ hội từ đây hướng mạnh sang ' + lTopic +
          (locToNga ? ' (bồi đắp trực tiếp cho bản thân)' : ' (mở rộng ra người thân hoặc xã hội)') +
          (pLoc.cell.idx === pKy.cell.idx
            ? ', đồng thời nỗi lo lớn nhất cũng dồn vào chính mảng đó.'
            : ('; còn nỗi bận tâm và trách nhiệm lại hay dồn về ' + kTopic + '.')));
      }
      if (xuyenLien) {
        plainParts.push('Đặc biệt có sự qua lại gắn kết giúp công sức bỏ ra dễ khép vòng thành quả.');
      }

      starParts.push(
        'Phi Hóa từ ' + c.cungKey + ' (' + c.can + '): Phi Lộc (' + pLoc.star + ') → ' + pLoc.cell.cungKey +
        (pLoc.cell.idx === idx ? ' [Tự Lộc]' : (NGA_CUNG.indexOf(pLoc.cell.cungKey) !== -1 ? ' [vào Ngã cung]' : ' [sang Tha cung]')) +
        '; Phi Kỵ (' + pKy.star + ') → ' + pKy.cell.cungKey +
        (phiFlow.isMultiHopNgaFlow
          ? (' [Ngã cung] → chuyển Kỵ (' + phiFlow.ky2Star + ') → ' + phiFlow.ky2Cung + ' [Ngã cung], 0 Kỵ xung chiếu (giữ trọn dòng Lộc tự thân)!')
          : (xuyenLien ? ' · Có Xuyến liên hồi ứng hai chiều!' : '.'))
      );
    }

    if (incomingLoc.length || incomingKhoa.length || clashKy.length || incomingKy.length) {
      var inPlain = [];
      if (incomingLoc.length) inPlain.push('nhận trợ lực thuận lợi từ ' + incomingLoc.map(function (k) { return (PALACE_META[k] && PALACE_META[k].topic) || k; }).slice(0, 2).join(' và '));
      if (hasSongKyXung && clashKy.length) inPlain.push('cần phòng áp lực dội từ ' + clashKy.map(function (k) { return (PALACE_META[k] && PALACE_META[k].topic) || k; }).slice(0, 2).join(', ') + ' kéo sang');
      else if (clashKy.length) inPlain.push('chịu áp lực gián tiếp từ ' + clashKy.map(function (k) { return (PALACE_META[k] && PALACE_META[k].topic) || k; }).slice(0, 2).join(', '));
      if (inPlain.length) plainParts.push('Ở chiều ngược lại, mảng này ' + inPlain.join('; ') + '.');

      var inStar = [];
      if (incomingLoc.length) inStar.push('Nhận Phi Lộc từ: ' + incomingLoc.slice(0, 3).join(', '));
      if (incomingKhoa.length) inStar.push('Nhận Phi Khoa từ: ' + incomingKhoa.slice(0, 3).join(', '));
      if (hasSongKyXung && clashKy.length) inStar.push('Song Kỵ xung qua ' + opp.cungKey + ' từ: ' + clashKy.slice(0, 3).join(', '));
      else if (clashKy.length) inStar.push('Phi Kỵ xung qua ' + opp.cungKey + ' từ: ' + clashKy.slice(0, 3).join(', '));
      else if (incomingKy.length) inStar.push('Nhận Phi Kỵ từ: ' + incomingKy.slice(0, 2).join(', '));
      if (nhatLucLinks.length) inStar.push('Cộng tông 1–6: ' + nhatLucLinks.map(function (x) { return x.type + ' → ' + x.target; }).join(', '));
      if (inStar.length) starParts.push('Tương tác Phi Hóa tới: ' + inStar.join(' · ') + '.');
    }

    var techArrows = [];
    if (pLoc && pLoc.cell) techArrows.push('Phi Lộc (' + pLoc.star + ') → ' + pLoc.cell.cungKey);
    if (pQuyen && pQuyen.cell) techArrows.push('Phi Quyền (' + pQuyen.star + ') → ' + pQuyen.cell.cungKey);
    if (pKhoa && pKhoa.cell) techArrows.push('Phi Khoa (' + pKhoa.star + ') → ' + pKhoa.cell.cungKey);
    if (pKy && pKy.cell) techArrows.push('Phi Kỵ (' + pKy.star + ') → ' + pKy.cell.cungKey);
    var phiTinhTech = 'Can ' + (c.can || '') + ' ' + c.chi + ' (' + c.cungKey + '): ' + techArrows.join(' · ') +
      (tuHoaSelf.length ? (' · Tự hóa: ' + tuHoaSelf.map(function (t) { return t.star + ' (' + t.type + ')'; }).join(', ')) : '') +
      (huongTam.length ? (' · Hướng tâm từ ' + opp.cungKey + ': ' + huongTam.map(function (t) { return t.star + ' (' + t.type + ')'; }).join(', ')) : '');

    return {
      role: role,
      laiNhanCell: laiNhanCell,
      pLoc: pLoc,
      pQuyen: pQuyen,
      pKhoa: pKhoa,
      pKy: pKy,
      incomingLoc: incomingLoc,
      incomingKhoa: incomingKhoa,
      incomingKy: incomingKy,
      clashKy: clashKy,
      hasSongKyXung: hasSongKyXung,
      xuyenLien: xuyenLien,
      xuyenLienMode: xuyenLienMode,
      xuyenLienTarget: xuyenLienTarget,
      nienSelf: nienSelf,
      nienOpp: nienOpp,
      tuHoaSelf: tuHoaSelf,
      huongTam: huongTam,
      nhatLucLinks: nhatLucLinks,
      nhatLucIncoming: nhatLucIncoming,
      dongTo: dongTo,
      genderInfo: genderInfo,
      phiFlow: phiFlow,
      plainSummary: cleanSentence(plainParts.join(' ')),
      starSummary: cleanSentence(starParts.join(' ')),
      phiTinhTech: cleanSentence(phiTinhTech)
    };
  }

  /* Lọc bớt tên sao & thuật ngữ quá dày khi ở chế độ Đọc suôn (vẫn giữ nội dung đời thực sắc nét) */
  function toPlainRealLife(text, fallbackText) {
    var t = String(text || '').trim();
    if (!t) return fallbackText || '';
    // Bỏ cụm ngoặc đơn chỉ toàn tên sao, tên cung hoặc thuật ngữ kỹ thuật (bao gồm Ngã/Tha cung kèm giải thích)
    t = t.replace(/\s*\((?:Ngã\s+cung|Tha\s+cung|Ngã|Tha)(?:\s*[—–:-]\s*[^)]*)?\)/gi, '');
    t = t.replace(/\s*\((?:Minh Lộc Ám Lộc|Song Lộc|Tam Không|Phản Vi Kỳ)[^)]*\)/gi, '');
    t = t.replace(/\s*\((?:Hãm địa|Đắc địa|Miếu địa|Vượng địa|Bình hòa|mượn đối cung|Lương Phái|Khâm Thiên|Bửu Đình|Đa phái|Phi Tứ Hóa[^)]*|chú ý L\.[^)]*|Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ|giao thoa nhiều bộ sao|Sát Phá Tham|Tử Phủ Vũ Tướng|Cơ Nguyệt Đồng Lương|Cự Nhật)\)/gi, '');
    // Làm sạch tên chính tinh đứng đầu trong ngoặc trước ", nền gốc..." hoặc đứng riêng trong ngoặc đơn
    var MAIN_14_RE = '(?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân)';
    t = t.replace(new RegExp('\\(' + MAIN_14_RE + '(?:\\s*[–—-]\\s*' + MAIN_14_RE + ')?\\s*,\\s*', 'g'), '(');
    t = t.replace(new RegExp('\\s*\\(' + MAIN_14_RE + '(?:\\s*[–—-]\\s*' + MAIN_14_RE + ')?\\)', 'g'), '');
    // Làm sạch thuật ngữ combo Phản Vi Kỳ / Tam Không / Minh Lộc Ám Lộc / Phi Tinh khi đọc suôn
    t = t.replace(/Tam Không\s+hội\s+Song Lộc(?:\s*\([^)]*\))?\s*(?:và|kèm)\s*Hóa Khoa\s+chế sát(?:\s+trên nền chính tinh sáng)?(?:\s*:\s*|\s+giúp\s+)?/gi, '');
    t = t.replace(/Lộc Tồn trong Tam phương kết hợp Hóa Lộc ở cung Nhị hợp(?:\s*\([^)]*\))?\s*hợp thành thế Song Lộc sạch,?\s*/gi, '');
    t = t.replace(/(?:Hóa Lộc|Lộc Tồn)\s+tại\s+[^\s,;.]+\s+hợp với\s+(?:Lộc Tồn|Hóa Lộc)\s+trong Tam phương tạo thế Minh Lộc Ám Lộc sạch,?\s*/gi, '');
    t = t.replace(/(?:Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ)\s+có\s+Tự Hóa Lộc tạo nguồn lộc tự thân,\s*chuyển Kỵ nhập\s+[^\s,;.]+\s*(?:rồi chuyển tiếp về\s+[^\s,;.]+\s*)?,?\s*đồng thời không bị Kỵ xung chiếu nên\s*/gi, 'nguồn lộc tự thân chuyển hóa qua công sức riêng rồi quy tụ trọn vẹn về kho tiền mà không bị xung phá nên ');
    t = t.replace(/Mạch[^.]*chuyển\s+Kỵ\s+(?:về|qua|sang)\s+[^.]*?(?:nên|giúp)\s+/gi, 'Dòng tích lũy tự thân chuyển hóa qua nỗ lực riêng nên ');
    t = t.replace(/Phát huy thế Phản Vi Kỳ Cách:\s*/gi, 'Phát huy thế vượt khó tích sản: ');
    t = t.replace(/Tại\s+(?:Điền Trạch|Tài Bạch|Mệnh|Quan Lộc)\s+hình thành Phản Vi Kỳ Cách:\s*/gi, 'Dù bước đầu có nhiều thử thách, ');
    t = t.replace(/Phát huy Phản Vi Kỳ Cách:\s*/gi, 'Để phát huy hiệu quả: ');
    t = t.replace(/Chiến lược:\s*Phản Vi Kỳ Cách:\s*/gi, 'Chiến lược: ');
    t = t.replace(/Khi\s+Điền\/Tài\s+(?:đắc|đạt)\s+Phản Vi Kỳ Cách\s*,?/gi, 'Khi biết tận dụng đòn bẩy có kiểm soát,');
    t = t.replace(/(?:đạt|đắc|gặp)\s+Phản Vi Kỳ Cách(?:\s+tại\s+(?:Điền Trạch|Tài Bạch|Mệnh|Quan Lộc))?/gi, 'có bước chuyển hóa nghịch cảnh thành tích lũy');
    t = t.replace(/Phản Vi Kỳ Cách(?:\s+tại\s+(?:Điền Trạch|Tài Bạch|Mệnh|Quan Lộc))?\s*:\s*/gi, '');
    t = t.replace(/Phản Vi Kỳ Cách/gi, 'thế vượt khó tích lũy');
    t = t.replace(/Điền Trạch tụ Lộc không bị Hao phá/gi, 'Nền tảng nhà đất tụ tài tốt và ít bị hao hụt');
    t = t.replace(/tổ hợp Lộc Tồn/gi, 'nền tảng tích lũy tài chính');
    t = t.replace(/tụ\s+Lộc\s+không\s+bị\s+Hao\s+phá/gi, 'tụ tài tốt và ít bị hao hụt');
    t = t.replace(/Triệt\s+làm\s+["“]?van giảm nhiệt["”]?\s*(?:giảm sát|kìm sát|kìm hung sát)?/gi, 'yếu tố cản trở ban đầu đóng vai trò "van giảm nhiệt" giảm căng thẳng');
    t = t.replace(/của\s+Hóa Khoa/gi, 'nhờ sự tính toán tỉnh táo');
    t = t.replace(/theo nguyên tắc\s+Hóa Khoa/gi, 'theo nguyên tắc tính toán tỉnh táo');
    t = t.replace(/(?<![\p{L}\p{N}])nhờ\s+Hóa Khoa\s+nên(?![\p{L}\p{N}])/giu, 'nhờ biết');
    t = t.replace(/(?<![\p{L}\p{N}])nhờ\s+Hóa Khoa(?![\p{L}\p{N}])/giu, 'nhờ sự tính toán tỉnh táo');
    t = t.replace(/(?<![\p{L}\p{N}])Hóa Khoa(?![\p{L}\p{N}])/giu, 'sự tính toán tỉnh táo');
    t = t.replace(/(?<![\p{L}\p{N}])Hóa Lộc(?![\p{L}\p{N}])/giu, 'nguồn lộc thuận');
    t = t.replace(/(?<![\p{L}\p{N}])Hóa Quyền(?![\p{L}\p{N}])/giu, 'năng lực tự chủ');
    t = t.replace(/(?<![\p{L}\p{N}])Hóa Kỵ(?![\p{L}\p{N}])/giu, 'áp lực tâm lý');
    t = t.replace(/(?<![\p{L}\p{N}])Lộc Tồn(?![\p{L}\p{N}])/giu, 'nền tích lũy');
    t = t.replace(/(?<![\p{L}\p{N}])Tam Không(?![\p{L}\p{N}])/giu, 'biến động ban đầu');
    t = t.replace(/(?<![\p{L}\p{N}])Song Lộc(?![\p{L}\p{N}])/giu, 'nguồn thu và tích lũy');
    t = t.replace(/(?<![\p{L}\p{N}])Minh Lộc Ám Lộc(?![\p{L}\p{N}])/giu, 'trợ lực tài lộc ngầm');
    t = t.replace(/(?<![\p{L}\p{N}])Ngã cung(?![\p{L}\p{N}])/giu, 'phần tự chủ');
    t = t.replace(/(?<![\p{L}\p{N}])Tha cung(?![\p{L}\p{N}])/giu, 'bên ngoài');
    t = t.replace(/(?<![\p{L}\p{N}])(?:Địa Không|Địa Kiếp|Không\s*[–-]?\s*Kiếp|Thiên Không(?:\s*\(BĐ\))?)(?![\p{L}\p{N}])/giu, 'biến động bất ngờ');
    t = t.replace(/(?<![\p{L}\p{N}])(?:Kình Dương|Đà La|Hỏa Tinh|Linh Tinh|Thiên Hình|Thiên Hư|Tuế Phá|Đại Hao|Tiểu Hao|Phá Toái|Bệnh Phù|Tang Môn|Bạch Hổ|Cô Thần|Quả Tú)(?![\p{L}\p{N}])/giu, 'áp lực thử thách');
    t = t.replace(/(?<![\p{L}\p{N}])(?:Tử Vi|Thiên Cơ|Thái Dương|Vũ Khúc|Thiên Đồng|Liêm Trinh|Thiên Phủ|Thái Âm|Tham Lang|Cự Môn|Thiên Tướng|Thiên Lương|Thất Sát|Phá Quân)(?![\p{L}\p{N}])/gu, 'nền lực cốt lõi');
    t = t.replace(/(?<![\p{L}\p{N}])Triệt(?![\p{L}\p{N}])/gu, 'yếu tố chuyển hướng ban đầu');
    t = t.replace(/(?<![\p{L}\p{N}])Tuần(?![\p{L}\p{N}])/gu, 'độ chững ban đầu');
    t = t.replace(/áp lực thử thách(?:\s*[,/]\s*áp lực thử thách)+/gi, 'áp lực thử thách');
    // Chống lặp từ sau khi thay thế thuật ngữ
    t = t.replace(/sự tỉnh táo của sự tính toán tỉnh táo/gi, 'sự tính toán tỉnh táo');
    t = t.replace(/sự tính toán tỉnh táo\s+tính toán kỹ\s+và\s+tiết chế/gi, 'sự tính toán tỉnh táo để tiết chế');
    t = t.replace(/sự tính toán tỉnh táo\s+tính toán kỹ/gi, 'sự tính toán tỉnh táo và kỹ lưỡng');
    t = t.replace(/sự tính toán tỉnh táo\s+(tiết chế|kiểm soát)/gi, 'sự tính toán tỉnh táo để $1');
    t = t.replace(/nhờ\s+nhờ\s+/gi, 'nhờ ');
    t = t.replace(/(\b[a-zA-ZÀ-ỹ]+\s+[a-zA-ZÀ-ỹ]+)\s+\1\b/gi, '$1');
    // Thay một số thuật ngữ sao lưu / chuyên môn quen thuộc bằng ý nghĩa đời thực
    Object.keys(LUU_PLAIN_WORDING).forEach(function (lk) {
      if (t.indexOf(lk) !== -1) {
        t = t.split(lk).join(LUU_PLAIN_WORDING[lk]);
      }
    });
    t = t.replace(/Đế tinh gặp Kho tàng bao bọc:\s*/gi, '');
    t = t.replace(/Tích ngọc đôi kim:\s*/gi, '');
    t = t.replace(/Hóa sát vi quyền:\s*/gi, '');
    t = t.replace(/Văn tinh gặp Khoa tinh:\s*/gi, '');
    t = t.replace(/Đế tinh điều phối Tướng tinh tạo\s*/gi, 'Tạo ');
    t = t.replace(/Tử Phủ đồng cung:\s*/gi, '');
    t = t.replace(/Bản cung (?:Mệnh|Quan Lộc|Tài Bạch|Phu Thê|Tật Ách|Phúc Đức|Phụ Mẫu|Điền Trạch|Nô Bộc|Thiên Di|Tử Tức|Huynh Đệ)\s+có\s+[^:]+:\s*/gi, 'Bản thân mảng này ');
    t = t.replace(/Tại (?:Mệnh|Quan Lộc|Tài Bạch|Phu Thê|Tật Ách|Phúc Đức|Phụ Mẫu|Điền Trạch|Nô Bộc|Thiên Di|Tử Tức|Huynh Đệ)\s+có\s+[^:]+:\s*/gi, 'Ở mảng này ');
    t = t.replace(/\b(Tam phương tứ chính|Tam hợp|Đối cung|Xung chiếu|Nhị hợp)\s+có\s+[^:]+:\s*/gi, 'Hoàn cảnh xung quanh khiến ');
    t = t.replace(/\bTự hóa Kỵ\b/gi, 'tâm lý tự đặt áp lực vào mình');
    t = t.replace(/\bTự hóa Lộc\b/gi, 'tâm lý dễ mở lòng và chi thoáng');
    t = t.replace(/\(\s*,/g, '(').replace(/,\s*\)/g, ')').replace(/\(\s*\)/g, '');
    t = cleanSentence(t);
    return t ? (t.charAt(0).toUpperCase() + t.slice(1)) : '';
  }

  /* Xây dựng nội dung Nam Phái tổng hợp từ Tam Phương Tứ Chính + Giáp cung + Bộ sao */
  function buildNamPhaiSynthesis(R, c, ev, rich, sig, tptc, isPlain) {
    var meta = PALACE_META[c.cungKey] || { plain: c.cungKey, summaryDesc: c.cungKey };
    var opp = tptc.opp;
    var th1 = tptc.th1;
    var th2 = tptc.th2;

    if (isPlain) {
      // Văn phong Đọc suôn: tổng hợp Tam Phương + Giáp cung thành ý nghĩa thực tế mượt mà
      var brightDesc = ev.isVCD
        ? 'nền tảng ở mảng này khá linh hoạt, dễ thay đổi theo môi trường xung quanh và người đồng hành'
        : (tptc.minBright >= 2
          ? 'nội lực gốc ở mảng này khá sáng rõ, dễ tự phát huy sở trường khi gặp đúng môi trường'
          : (tptc.minBright === 1
            ? 'nền tảng ở mức trung hòa, kết quả phụ thuộc nhiều vào cách bạn chọn bạn đồng hành và rèn kỷ luật'
            : 'nội lực ban đầu hơi nén thế hoặc vất vả sớm, càng kiên trì rèn giũa qua trải nghiệm càng vững'));

      var comboPlain = [];
      if (tptc.goodCombos.length) {
        comboPlain.push(tptc.goodCombos.slice(0, 2).map(function (cb) {
          return lcFirst(toPlainRealLife(String(cb.desc || '').replace(/\.$/, '')));
        }).join('; '));
      }
      if (tptc.giap.good.length) {
        comboPlain.push(lcFirst(tptc.giap.good[0].plain));
      }

      var challengePlain = [];
      if (tptc.badCombos.length) {
        challengePlain.push(lcFirst(toPlainRealLife(String(tptc.badCombos[0].desc || '').replace(/\.$/, ''))));
      }
      if (tptc.giap.bad.length) {
        challengePlain.push(lcFirst(tptc.giap.bad[0].plain));
      }

      var tuanTrietPlain = '';
      if (c.tuan && c.triet) {
        tuanTrietPlain = ' Giai đoạn đầu đời dễ có cảm giác chậm nhịp hoặc thử thách để định hình lại hướng đi, nhưng càng về sau càng chắc chắn.';
      } else if (c.tuan) {
        tuanTrietPlain = ' Có sự chững lại nhẹ ở giai đoạn đầu giúp bạn bớt nóng vội và chín chắn dần theo thời gian.';
      } else if (c.triet) {
        tuanTrietPlain = ' Thường có bước chuyển hướng rõ rệt ở chặng đầu trước khi ổn định quỹ đạo lâu dài.';
      }

      return cleanSentence(
        'Xét tổng thể cả nền tảng bên trong lẫn hoàn cảnh hỗ trợ xung quanh, ' + brightDesc + '.' +
        (comboPlain.length ? (' Điểm sáng là ' + comboPlain.join('; ') + '.') : '') +
        (challengePlain.length ? (' Điểm cần lưu tâm là ' + challengePlain.join('; ') + '.') : '') +
        tuanTrietPlain
      );
    }

    // Văn phong Đọc có giải thích về sao: nêu rõ Tam Phương Tứ Chính + Giáp cung + Bộ sao + Đắc hãm + Tuần/Triệt
    var chinhTxt = ev.chinh.length
      ? tptc.brightLevels.map(function (b) { return b.star + ' (' + b.label + ')'; }).join(' – ')
      : ('Vô Chính Diệu (mượn chính tinh từ đối cung ' + opp.cungKey + ': ' + (opp.chinh && opp.chinh.length ? opp.chinh.join(' – ') : '—') + ')');

    var tptcLines = [
      'Bản cung ' + c.cungKey + ' [' + c.chi + ']: ' + chinhTxt +
        (tptc.selfCats.length ? (', Cát tinh: ' + tptc.selfCats.slice(0, 4).join(', ')) : '') +
        (tptc.selfSats.length ? (', Sát/Bại tinh: ' + tptc.selfSats.slice(0, 3).join(', ')) : '') +
        (c.tuan || c.triet ? (', có ' + [c.tuan ? 'Tuần' : '', c.triet ? 'Triệt' : ''].filter(Boolean).join(' – ')) : ''),
      'Tam hợp ' + th1.cungKey + ' [' + th1.chi + '] & ' + th2.cungKey + ' [' + th2.chi + ']: ' +
        describeCellCompact(th1) + ' | ' + describeCellCompact(th2),
      'Xung chiếu ' + opp.cungKey + ' [' + opp.chi + ']: ' + describeCellCompact(opp)
    ];

    var giapTxt = '';
    var allGiap = tptc.giap.good.concat(tptc.giap.bad);
    if (allGiap.length) {
      giapTxt = ' Giáp cung (' + tptc.giap.prevCell.cungKey + ' – ' + tptc.giap.nextCell.cungKey + '): ' +
        allGiap.slice(0, 2).map(function (g) { return g.name + ' (' + lcFirst(g.plain) + ')'; }).join('; ') + '.';
    }

    var comboNames = tptc.combos.slice(0, 4).map(function (cb) {
      return cb.name + ' [' + (cb.relation || 'Tam hợp') + ']';
    });
    var comboTxt = comboNames.length ? (' Bộ sao hình thành: ' + comboNames.join('; ') + '.') : '';

    return cleanSentence(tptcLines.join('. ') + '.' + giapTxt + comboTxt);
  }

  /* Xây dựng nội dung đặc trưng theo từng cung (12 cung chuyên sâu, 2 chế độ) */
  function buildDomainCoreText(R, c, ev, sig, tptc, isPlain) {
    var sp = (sig && sig.special) ? sig.special : {};
    var key = c.cungKey;

    if (key === 'Mệnh') {
      var thanCell = R.cells.find(function (x) { return x && x.cung && x.cung.indexOf('(Thân)') !== -1; });
      var thanPlain = (c.cung && c.cung.indexOf('(Thân)') !== -1)
        ? 'càng trưởng thành bạn càng tự chủ rõ nét, nói và làm nhất quán theo chính kiến riêng'
        : (thanCell
          ? ('từ trung vận trở đi, trọng tâm cuộc sống và hướng phát triển của bạn sẽ gắn rất chặt với ' + ((PALACE_META[thanCell.cungKey] && PALACE_META[thanCell.cungKey].topic) || thanCell.cungKey))
          : '');
      var menhKkTxt = buildPalaceKKInsight(R, c, sig, isPlain, false);
      if (isPlain) {
        var goodsP = (sp.goods && sp.goods.length) ? sp.goods.slice(0, 2).join('; ') : 'biết giữ chữ tín và thích nghi thực tế';
        return cleanSentence(
          'Khí chất tự nhiên toát lên nét ' + (sp.aura || 'điềm đạm, đáng tin') + '; điểm mạnh nổi bật là ' + goodsP + '.' +
          (thanPlain ? (' Về hậu vận, ' + thanPlain + '.') : '') +
          (menhKkTxt ? (' ' + menhKkTxt) : '')
        );
      }
      return cleanSentence(
        'Cách cục ' + (sp.groupName || 'chính tinh') + ' — khí chất ' + (sp.aura || 'điềm đạm') +
        (sp.songTinh ? ('; ' + sp.songTinh) : '') +
        (thanCell ? ('. Thân cư ' + thanCell.cungKey + ' (' + thanCell.chi + '): ' + thanPlain + '.') : '.') +
        (menhKkTxt ? (' ' + menhKkTxt) : '')
      );
    }

    if (key === 'Quan Lộc') {
      var quanKkTxt = buildPalaceKKInsight(R, c, sig, isPlain, false);
      if (isPlain) {
        var topCareer = (sp.topCareers && sp.topCareers.length) ? sp.topCareers[0] : 'chuyên môn độc lập và quản trị thực tế';
        var qlOwnRule = sp.ownershipRule;
        var ownerHint = (qlOwnRule && qlOwnRule.matched && qlOwnRule.verdict)
          ? qlOwnRule.verdict
          : (/Làm Chủ/i.test(sp.ownerVsEmployee || '')
            ? 'có tố chất tự chủ quản lý hoặc đứng ra điều hành riêng'
            : (/Chuyên gia/i.test(sp.ownerVsEmployee || '')
              ? 'rất hợp phát triển thành chuyên gia sâu hoặc vai trò tham mưu trong tổ chức bài bản'
              : 'có thể linh hoạt kết hợp tích lũy kinh nghiệm rồi từng bước tự chủ'));
        return cleanSentence(
          'Hướng công việc thuận nhất nghiêng về ' + lcFirst(topCareer) + '; phong cách phát triển: ' + ownerHint + '.' +
          (/áp lực/i.test(sp.workEnv || '') ? ' Môi trường làm việc đòi hỏi kỷ luật và tiến độ cao nên càng giữ quy trình chuẩn càng dễ thăng tiến.' : '') +
          (quanKkTxt ? (' ' + quanKkTxt) : '')
        );
      }
      return cleanSentence((sp.topCareers ? sp.topCareers[0] : 'Chuyên môn lõi') + '. ' + (sp.ownerVsEmployee || '') + '. ' + (sp.workEnv || '') + (quanKkTxt ? (' ' + quanKkTxt) : '.'));
    }

    if (key === 'Tài Bạch') {
      var taiKkTxt = buildPalaceKKInsight(R, c, sig, isPlain, false);
      if (isPlain) {
        var taiVsQ = /Tài Bạch.*trội hơn/i.test(sp.taiVsQuan || '')
          ? 'thuận lợi mở rộng thêm nguồn thu kinh doanh, thương mại hoặc đa kênh ngoài lương cứng'
          : (/Quan Lộc.*trội hơn/i.test(sp.taiVsQuan || '')
            ? 'tiền bạc đến bền vững nhất từ vị thế chuyên môn và uy tín nghề nghiệp thay vì đầu cơ lướt sóng'
            : 'nên giữ song song nguồn thu chuyên môn ổn định và tích lũy thêm kênh đầu tư an toàn');
        return cleanSentence(
          'Dòng tiền chính đến từ ' + toPlainRealLife(sp.primarySource || 'năng lực chuyên môn thực tế') + '; ' + taiVsQ + '. ' +
          (taiKkTxt ? (taiKkTxt + ' ') : '') +
          'Lưu ý tách biệt rõ tiền xoay vòng hằng ngày với quỹ tích lũy nhà đất dài hạn.'
        );
      }
      return cleanSentence((sp.primarySource || '') + '. ' + (sp.taiVsQuan || '') + '. ' + (sp.threePoles || '') + (taiKkTxt ? (' ' + taiKkTxt) : '.'));
    }

    if (key === 'Phu Thê') {
      if (isPlain) {
        return cleanSentence(
          'Tình trạng gắn bó: ' + lcFirst(sp.statusLabel || 'tương đối ổn định') + '. ' +
          'Người bạn đời dễ có nét ' + toPlainRealLife(sp.spouseProfile || 'chín chắn, có trách nhiệm') + '. ' +
          (sp.reasons && sp.reasons[0] ? toPlainRealLife(sp.reasons[0]) + '.' : '')
        );
      }
      return cleanSentence((sp.statusLabel || '') + '. Bạn đời: ' + (sp.spouseProfile || '') + '. ' + (sp.reasons && sp.reasons[0] ? sp.reasons[0] + '.' : ''));
    }

    if (key === 'Tật Ách') {
      if (isPlain) {
        var organPlain = (sp.chinhRisks && sp.chinhRisks[0])
          ? sp.chinhRisks[0].replace(/^[^:]+:\s*/, '')
          : ('hệ cơ quan nhạy cảm (' + (sp.chiOrgan || 'tiêu hóa, thần kinh') + ')');
        return cleanSentence(
          'Thể trạng cần ưu tiên giữ gìn và tầm soát sớm ở ' + organPlain +
          (sp.hanhTang ? (', kết hợp dưỡng sinh cho ' + sp.hanhTang) : '') + '. ' +
          (sp.hasDaiHongAn ? 'Nền lá số có khả năng hồi phục tốt, khi gặp trục trặc sức khỏe thường dễ tìm được đúng thầy đúng phương pháp.' : 'Giữ giờ giấc ngủ nghỉ đều và vận động nhẹ hằng ngày sẽ giảm rõ áp lực thể chất.')
        );
      }
      var topD = (sp.highProbs && sp.highProbs[0]) ? (sp.highProbs[0].star + ' (~' + sp.highProbs[0].prob + '%: ' + sp.highProbs[0].desc + ')') : (sp.chinhRisks && sp.chinhRisks[0] ? sp.chinhRisks[0] : (sp.chiOrgan || ''));
      return cleanSentence(topD + '. Cơ quan theo chi ' + c.chi + ': ' + (sp.chiOrgan || '') + '. Cứu giải: ' + ((sp.cuuGiai && sp.cuuGiai.length) ? sp.cuuGiai.slice(0, 3).join(', ') : 'sinh hoạt điều độ') + '.');
    }

    if (key === 'Điền Trạch') {
      var dienKkTxt = buildPalaceKKInsight(R, c, sig, isPlain, false);
      var dienCoreKk = classifyPalaceKK(R, c, sig);
      if (isPlain) {
        return cleanSentence(
          'Không gian sống hợp duyên: ' + toPlainRealLife(sp.houseDesc || 'ngôi nhà thoáng sáng, yên ổn') + '. ' +
          'Tình hình gia đạo: ' + (sp.giaDaoLevel || 'nền tảng ổn định') + '. ' +
          (sp.strategy && !dienCoreKk.isMitigatedByPhanViKy ? ('Chiến lược tài sản phù hợp: ' + toPlainRealLife(sp.strategy.split(';')[0]) + '. ') : '') +
          dienKkTxt
        );
      }
      return cleanSentence('Dáng nhà: ' + (sp.houseDesc || '') + '. Gia đạo: ' + (sp.giaDaoLevel || '') + '. Năm Chi thuận: ' + ((sp.goodChis || []).join(', ') || '—') + '; năm kỹ giấy tờ: ' + ((sp.badChis || []).join(', ') || '—') + '.' + (dienKkTxt ? (' ' + dienKkTxt) : ''));
    }

    // 6 cung còn lại (Phúc Đức, Phụ Mẫu, Nô Bộc, Thiên Di, Tử Tức, Huynh Đệ)
    if (isPlain) {
      var hl = (sp.highlights && sp.highlights[0]) ? toPlainRealLife(sp.highlights[0]) : toPlainRealLife(sp.a1 || sp.roleDesc);
      return cleanSentence(hl + (sp.a2 ? (' ' + toPlainRealLife(sp.a2)) : ''));
    }
    return cleanSentence(((sp.highlights && sp.highlights[0]) ? (sp.highlights[0] + '. ') : '') + (sp.a2 || sp.roleDesc || ''));
  }

  /* Sắp xếp bộ sao ưu tiên mức độ tác động mạnh nhất (ưu tiên bộ sao thật trước combo độ sáng/VCD) */
  function pickTopCombo(list) {
    if (!Array.isArray(list) || !list.length) return null;
    var rank = function (cb) {
      var id = String((cb && cb.id) || '');
      var nm = String((cb && cb.name) || '');
      var imp = String((cb && cb.impact) || '');
      var rel = String((cb && cb.relation) || '');
      var s = /rất mạnh/i.test(imp) ? 30 : (/mạnh/i.test(imp) ? 20 : 10);
      if (/đồng cung/i.test(rel)) s += 5;
      else if (/đối cung|xung/i.test(rel)) s += 3;
      // Ưu tiên cao nhất cho Phản Vi Kỳ Cách, Minh Lộc Ám Lộc / Song Lộc, Mạch Phi Tinh Ngã cung
      if (id === 'phan_vi_ky' || /phản vi kỳ/i.test(nm)) s += 15;
      else if (id === 'minh_loc_am_loc' || id === 'nh_loc' || id === 'song_loc' || /minh lộc ám lộc|song lộc/i.test(nm)) s += 12;
      else if (id === 'phi_tinh_nga_cung' || /mạch phi tinh/i.test(nm)) s += 10;
      // Giảm ưu tiên các combo mô tả lại độ sáng hoặc VCD (vì câu 1 đã nêu)
      if (id === 'chinh_bright' || id === 'vcd_struct' || /bộ chính tinh thủ cung|chính tinh.*(?:sáng|hãm|đắc|miếu|vượng|bình)|vô chính diệu/i.test(nm)) s -= 25;
      return s;
    };
    return list.slice().sort(function (a, b) { return rank(b) - rank(a); })[0] || null;
  }

  /* Chắt lọc đặc trưng đúng mảng đời sống cho Đôi dòng khái quát (Đọc suôn) */
  function buildDomainTraitLinePlain(R, c, ev, sig, tptc, subj) {
    var key = c.cungKey;
    var sp = (sig && sig.special) ? sig.special : {};
    var opp = tptc.opp;
    var oppTopic = (PALACE_META[opp.cungKey] && PALACE_META[opp.cungKey].topic) || opp.cungKey;
    var meta = PALACE_META[key] || { plain: key, summaryDesc: key };

    // 1. Thế sáng chính tinh / Vô Chính Diệu gắn với đúng mảng của cung
    var subjInline = (subj === 'Bạn') ? 'bạn' : subj;
    var brightDesc = '';
    if (ev.isVCD) {
      brightDesc = 'Mảng ' + meta.plain + ' không đóng khung cố định mà vận hành linh hoạt theo ' + oppTopic + '.';
    } else if (tptc.minBright >= 3) {
      brightDesc = 'Nền lực ở mảng ' + meta.plain + ' khá sáng vượng, giúp ' + subjInline + ' chủ động phát huy sở trường trong ' + meta.summaryDesc + '.';
    } else if (tptc.minBright === 2) {
      brightDesc = 'Mảng ' + meta.plain + ' giữ thế đắc địa ổn định, tạo nền tảng vững để triển khai ' + meta.summaryDesc + '.';
    } else if (tptc.minBright === 1) {
      brightDesc = 'Nền tảng mảng ' + meta.plain + ' ở mức trung hòa, kết quả phụ thuộc nhiều vào môi trường và kỷ luật thực tế.';
    } else {
      brightDesc = 'Nền lực ban đầu ở mảng ' + meta.plain + ' đang hơi nén thế, cần đi chậm mà chắc để tích lũy thành quả dần.';
    }

    // 2. Nét cốt lõi riêng của từng cung (đã làm sạch tên sao cho Đọc suôn)
    var coreLine = '';
    if (key === 'Mệnh') {
      var traitGood = (sp.goods && sp.goods.length) ? sp.goods[0] : 'giữ chữ tín, suy xét thực tế và có trách nhiệm';
      var auraTxt = sp.aura ? sp.aura.split(';')[0] : 'điềm đạm và đáng tin cậy';
      coreLine = subj + ' toát lên phong thái ' + auraTxt + ', nổi bật ở ' + traitGood + '.';
    } else if (key === 'Quan Lộc') {
      var topCareer = (sp.topCareers && sp.topCareers.length) ? lcFirst(sp.topCareers[0]) : 'chuyên môn độc lập và quản trị thực tế';
      var rule = sp.ownershipRule;
      if (rule && rule.matched && rule.verdict) {
        // Khi đạt quy tắc Độ số Quan Lộc (>=60%, TB Tài+Điền >65%, có Lộc/Thân), dùng đúng kết luận chuẩn thay cho ownerHint cũ
        coreLine = 'Hướng sự nghiệp thuận nhất nghiêng về ' + topCareer + '; định hướng: ' + rule.verdict + '.';
      } else {
        var ownerHint = /Làm Chủ/i.test(sp.ownerVsEmployee || '')
          ? 'có tố chất tự chủ điều hành hoặc đứng ra quản lý riêng'
          : (/Chuyên gia/i.test(sp.ownerVsEmployee || '')
            ? 'hợp phát triển thành chuyên gia sâu hoặc vai trò tham mưu trong tổ chức bài bản'
            : 'dễ kết hợp làm chuyên môn tích lũy kinh nghiệm rồi từng bước mở rộng tự chủ');
        coreLine = 'Hướng sự nghiệp thuận nhất nghiêng về ' + topCareer + ', phong cách làm việc ' + ownerHint + '.';
      }
    } else if (key === 'Tài Bạch') {
      var taiVsQ = /Tài Bạch.*trội hơn/i.test(sp.taiVsQuan || '')
        ? 'thuận mở rộng nguồn thu kinh doanh, thương mại hoặc đa kênh ngoài lương cứng'
        : (/Quan Lộc.*trội hơn/i.test(sp.taiVsQuan || '')
          ? 'tiền bạc đến bền vững nhất từ uy tín chuyên môn và vị thế nghề nghiệp'
          : 'hợp giữ song song nguồn thu chuyên môn ổn định với kênh tích lũy an toàn');
      var taiKkTrait = classifyPalaceKK(R, c, sig);
      var taiDungPhrase = taiKkTrait.isMitigatedByPhanViKy
        ? '; đòn bẩy vốn vay và tài sản xoay vòng được kiểm soát chặt nên kết quả có lợi'
        : ((taiKkTrait.effectiveTier === 1 && taiKkTrait.hasKKLocal)
          ? '; quản lý dòng vốn tốt thì dễ vay ngân hàng để vay đầu tư'
          : '');
      coreLine = 'Dòng tiền chính đến từ ' + plainBriefClean(sp.primarySource || 'năng lực chuyên môn thực tế') + '; ' + taiVsQ + taiDungPhrase + '.';
    } else if (key === 'Phu Thê') {
      coreLine = 'Tình trạng gắn bó ' + lcFirst(plainBriefClean(sp.statusLabel || 'tương đối ổn định')) + '; người bạn đời dễ mang nét ' + plainBriefClean(sp.spouseProfile || 'chín chắn, có trách nhiệm') + '.';
    } else if (key === 'Tật Ách') {
      var organTxt = (sp.chinhRisks && sp.chinhRisks[0])
        ? plainBriefClean(sp.chinhRisks[0].replace(/^[^:]+:\s*/, ''))
        : ('hệ cơ quan nhạy cảm (' + (sp.chiOrgan || 'tiêu hóa, thần kinh') + ')');
      coreLine = 'Thể trạng cần ưu tiên giữ gìn ở ' + organTxt + (sp.hanhTang ? (' kết hợp dưỡng sinh ' + sp.hanhTang) : '') +
        (sp.hasDaiHongAn ? '; khả năng hồi phục tự nhiên khá tốt khi gặp đúng phương pháp.' : '; càng giữ giờ giấc sinh hoạt điều độ càng giảm rõ áp lực thể chất.');
    } else if (key === 'Điền Trạch') {
      var dienKkTrait = classifyPalaceKK(R, c, sig);
      var dienDungPhrase = dienKkTrait.isMitigatedByPhanViKy
        ? '; quá trình tạo dựng tài sản tuy vất vả lúc đầu nhưng tích lũy bền vững'
        : ((dienKkTrait.effectiveTier === 1 && dienKkTrait.hasKKLocal)
          ? '; biết quản trị dòng tiền sẽ dễ vay ngân hàng mua nhà, mua đất'
          : '');
      var giaDaoClean = lcFirst(plainBriefClean(sp.giaDaoLevel || 'ổn định, biết vun vén')).replace(/^(?:gia đạo|nền)\s+/i, '').replace(/^(?:nền|gia đạo)\s+/i, '');
      coreLine = 'Không gian sống hợp duyên nghiêng về ' + plainBriefClean(sp.houseDesc || 'môi trường thoáng sáng, yên ổn') + '; nền gia đạo ' + giaDaoClean + dienDungPhrase + '.';
    } else {
      var rawOther = (sp.highlights && sp.highlights[0]) ? sp.highlights[0] : (sp.a1 || sp.roleDesc || '');
      coreLine = capFirst(plainBriefClean(rawOther));
      if (coreLine && !/[.!?]$/.test(coreLine)) coreLine += '.';
    }

    return sanitizeBriefText(brightDesc + ' ' + coreLine);
  }

  /* Xây dựng nội dung Đôi dòng khái quát ở cột phải (~140–220 từ cho cả 2 chế độ) */
  function buildPersonalityBriefPro(R, c, ev, sig, tptc, bacPhai, isPlain, rawTlBrief) {
    var meta = PALACE_META[c.cungKey] || { plain: c.cungKey, topic: c.cungKey, summaryDesc: c.cungKey };
    var rawSubj = (R.name && R.name !== 'Đương Số' && R.name !== 'Nguyễn Văn A') ? String(R.name).trim() : '';
    var subj = rawSubj ? rawSubj.split(/\s+/).map(capFirst).join(' ') : 'Bạn';
    var sp = (sig && sig.special) ? sig.special : {};
    var opp = tptc.opp;
    var isThan = !!(c.cung && c.cung.indexOf('(Thân)') !== -1);
    var thanCell = R.cells.find(function (x) { return x && x.cung && x.cung.indexOf('(Thân)') !== -1; });

    // Helper chọn 1 nhịp Bắc Phái nổi bật nhất thực sự có trên lá số
    function pickTopBacPhaiHighlight(plainMode) {
      if (bacPhai.phiFlow && bacPhai.phiFlow.isMultiHopNgaFlow && c.cungKey !== 'Tật Ách') {
        if (plainMode) {
          var k1Top = (PALACE_META[bacPhai.phiFlow.ky1Cung] && PALACE_META[bacPhai.phiFlow.ky1Cung].topic) || bacPhai.phiFlow.ky1Cung;
          var k2Top = (PALACE_META[bacPhai.phiFlow.ky2Cung] && PALACE_META[bacPhai.phiFlow.ky2Cung].topic) || bacPhai.phiFlow.ky2Cung;
          return 'Nguồn lộc tự thân tại đây chuyển qua ' + k1Top + ' (nên hơi lo nghĩ, vất vả tự gánh) rồi thu trọn về ' + k2Top + ', hoàn toàn không bị xung phá nên tích lũy chắc chắn.';
        }
        return 'Mạch Phi Tinh 2 bước về Ngã cung: ' + c.cungKey + ' Tự Hóa Lộc chuyển Kỵ (' + bacPhai.phiFlow.ky1Star + ') → ' + bacPhai.phiFlow.ky1Cung + ' (Ngã cung) → chuyển Kỵ (' + bacPhai.phiFlow.ky2Star + ') → ' + bacPhai.phiFlow.ky2Cung + ' (Ngã cung), 0 Kỵ xung chiếu nên giữ trọn Lộc tự thân.';
      }
      if (bacPhai.hasSongKyXung && bacPhai.clashKy.length) {
        if (plainMode) {
          var cTopics = bacPhai.clashKy.slice(0, 2).map(function (k) { return (PALACE_META[k] && PALACE_META[k].topic) || k; }).join(' cùng ');
          return 'Áp lực từ ' + cTopics + ' dễ dội sang mảng này khi vào vận nên cần tách bạch ranh giới thật rõ.';
        }
        return 'Mạch Phi Hóa nổi bật có Song Kỵ xung qua ' + opp.cungKey + ' từ ' + bacPhai.clashKy.slice(0, 2).join(', ') + ', cần rạch ròi ranh giới khi vào vận.';
      }
      if (bacPhai.xuyenLien && bacPhai.xuyenLienTarget) {
        if (plainMode) {
          var xTopic = (PALACE_META[bacPhai.xuyenLienTarget] && PALACE_META[bacPhai.xuyenLienTarget].topic) || bacPhai.xuyenLienTarget;
          return 'Đặc biệt có sự tương tác qua lại ăn ý với ' + xTopic + ', càng đầu tư đúng chỗ càng dễ khép vòng thành quả.';
        }
        return 'Hình thành Xuyến liên hai chiều với ' + bacPhai.xuyenLienTarget + ' (' + bacPhai.xuyenLienMode + ' hồi ứng), giúp công sức dễ khép vòng thành quả.';
      }
      if (bacPhai.tuHoaSelf.length) {
        var t0 = bacPhai.tuHoaSelf[0];
        if (plainMode) {
          var tuMap = {
            'Lộc': 'Tâm lý ở mảng này dễ tự mở ra cơ hội và hào hứng nhưng cần kỷ luật khóa giữ thành quả kẻo trôi đi.',
            'Quyền': 'Bạn có xu hướng tự thúc ép bản thân làm chủ và đặt tiêu chuẩn cao trong mảng này.',
            'Khoa': 'Bạn biết tự điều chỉnh cảm xúc điềm tĩnh và tìm cách gỡ rối nhẹ nhàng khi phát sinh việc.',
            'Kỵ': 'Bạn hay tự ôm nhiều suy nghĩ và đặt áp lực vào chính mình trong mảng này, càng cởi mở chia sẻ càng nhẹ gánh.'
          };
          return tuMap[t0.type] || '';
        }
        return 'Bản cung có Tự Hóa ' + t0.type + ' (' + t0.star + '), thể hiện cơ chế tự xoay chuyển nội tại rất rõ ở mảng ' + c.cungKey + '.';
      }
      if (bacPhai.huongTam.length) {
        var h0 = bacPhai.huongTam[0];
        if (plainMode) {
          return h0.type === 'Kỵ'
            ? ('Hoàn cảnh từ chuyện ' + ((PALACE_META[opp.cungKey] && PALACE_META[opp.cungKey].topic) || opp.cungKey) + ' dễ dồn áp lực ngược về mảng này.')
            : ('Mảng này nhận được lực kéo hỗ trợ thiết thực từ chuyện ' + ((PALACE_META[opp.cungKey] && PALACE_META[opp.cungKey].topic) || opp.cungKey) + '.');
        }
        return 'Có Hướng tâm ' + h0.type + ' từ đối cung ' + opp.cungKey + ' (' + h0.star + ') kéo lực trực tiếp về bản cung.';
      }
      if (bacPhai.nienSelf.length) {
        var s672 = SACH672_BY_PALACE[c.cungKey] || {};
        var n0 = bacPhai.nienSelf[0];
        var entry = s672[n0];
        if (plainMode) {
          return entry ? ('Nét bẩm sinh đáng chú ý cho thấy ' + entry.plain + '.') : '';
        }
        return entry ? entry.stars + '.' : ('Có Sinh Niên ' + n0 + ' tọa bản cung.');
      }
      if (bacPhai.pLoc && bacPhai.pLoc.cell && bacPhai.pKy && bacPhai.pKy.cell) {
        if (plainMode) {
          var lT = (PALACE_META[bacPhai.pLoc.cell.cungKey] && PALACE_META[bacPhai.pLoc.cell.cungKey].topic) || bacPhai.pLoc.cell.cungKey;
          var kT = (PALACE_META[bacPhai.pKy.cell.cungKey] && PALACE_META[bacPhai.pKy.cell.cungKey].topic) || bacPhai.pKy.cell.cungKey;
          return bacPhai.pLoc.cell.idx === bacPhai.pKy.cell.idx
            ? ('Cả động lực hào hứng lẫn nỗi bận tâm lớn nhất từ mảng này đều dồn mạnh vào ' + lT + '.')
            : ('Động lực phát triển từ đây hướng sang ' + lT + ', trong khi nỗi bận tâm và trách nhiệm lại dồn về ' + kT + '.');
        }
        return 'Phi Hóa từ ' + c.cungKey + ' đưa Phi Lộc (' + bacPhai.pLoc.star + ') → ' + bacPhai.pLoc.cell.cungKey + ' và Phi Kỵ (' + bacPhai.pKy.star + ') → ' + bacPhai.pKy.cell.cungKey + '.';
      }
      return '';
    }

    // -----------------------------------------------------------------------
    // CHẾ ĐỘ ĐỌC CÓ GIẢI THÍCH VỀ SAO (!isPlain)
    // -----------------------------------------------------------------------
    if (!isPlain) {
      // Nếu là cung Quan Lộc và khớp quy tắc Độ số, chuẩn bị kết luận ngắn gọn kèm số liệu để nối vào cả fast-path lẫn fallback builder
      var qlRule = (c.cungKey === 'Quan Lộc' && sp.ownershipRule && sp.ownershipRule.matched && sp.ownershipRule.verdict)
        ? sp.ownershipRule
        : null;
      var qlRuleConclusion = '';
      if (qlRule) {
        var avgNum = (typeof qlRule.taiDienAvg === 'number')
          ? qlRule.taiDienAvg
          : ((Number(qlRule.taiPct) + Number(qlRule.dienPct)) / 2);
        var avgStr = isFinite(avgNum)
          ? (Math.abs(avgNum - Math.round(avgNum)) < 0.05 ? String(Math.round(avgNum)) : avgNum.toFixed(1).replace(/\.0$/, ''))
          : '';
        var basisParts = [];
        if (Array.isArray(qlRule.locPalaces) && qlRule.locPalaces.length) {
          basisParts.push('có ' + qlRule.locPalaces.join(', '));
        }
        if (qlRule.thanCuQuanOrTai) {
          basisParts.push('Thân cư Quan/Tài');
        }
        var basisTxt = basisParts.length ? basisParts.join(' & ') : (qlRule.reasonSummary || 'đủ điều kiện Lộc/Thân');
        qlRuleConclusion = 'Kết luận Độ số: Quan Lộc ' + qlRule.quanPct + '%, TB Tài (' + qlRule.taiPct + '%) + Điền (' + qlRule.dienPct + '%) = ' + avgStr + '% > 65%, ' + basisTxt + ' → ' + qlRule.verdict + '.';
      }

      var kkStarNote = buildPalaceKKInsight(R, c, sig, false, true);
      var cleanedRaw = rawTlBrief ? sanitizeBriefText(rawTlBrief) : '';
      var rawWords = cleanedRaw ? countWords(cleanedRaw) : 0;
      if (cleanedRaw && rawWords >= 140 && rawWords <= 235) {
        if (kkStarNote && !/Dụng Không Kiếp|Tầng 1|Tầng 2|Tầng 3|vay đầu tư|vay tiền mua nhà|Phản Vi Kỳ Cách/i.test(cleanedRaw)) {
          cleanedRaw = sanitizeBriefText(cleanedRaw + (/[.!?]$/.test(cleanedRaw) ? ' ' : '. ') + kkStarNote + '.');
        }
        if (bacPhai.phiFlow && bacPhai.phiFlow.isMultiHopNgaFlow && c.cungKey !== 'Tật Ách' && !/Mạch Phi Tinh 2 bước/i.test(cleanedRaw)) {
          var bpFast = pickTopBacPhaiHighlight(false);
          if (bpFast) {
            var fastSentsPhi = cleanedRaw.split(/(?<=\.)\s+/);
            var bpWc = countWords(bpFast);
            while (fastSentsPhi.length > 3 && (countWords(fastSentsPhi.join(' ')) + bpWc) > 235) {
              var dropFastIdx = fastSentsPhi.length - 1;
              while (dropFastIdx > 1 && /Phản Vi Kỳ Cách/i.test(fastSentsPhi[dropFastIdx])) dropFastIdx--;
              if (dropFastIdx <= 0) break;
              fastSentsPhi.splice(dropFastIdx, 1);
            }
            var joinedFastPhi = fastSentsPhi.join(' ');
            cleanedRaw = sanitizeBriefText(joinedFastPhi + (/[.!?]$/.test(joinedFastPhi) ? ' ' : '. ') + bpFast);
          }
        }
        if (qlRuleConclusion) {
          var fastSep = /[.!?]$/.test(cleanedRaw) ? ' ' : '. ';
          var fastCombined = sanitizeBriefText(cleanedRaw + fastSep + qlRuleConclusion);
          if (countWords(fastCombined) > 255) {
            // Cắt bớt các câu cuối của phần thân (giữ tối thiểu 3 câu) để không làm vượt giới hạn từ mà vẫn giữ nguyên kết luận Độ số
            var fastSents = cleanedRaw.split(/(?<=\.)\s+/);
            var concWcFast = countWords(qlRuleConclusion);
            while (fastSents.length > 3 && (countWords(fastSents.join(' ')) + concWcFast) > 245) {
              fastSents.pop();
            }
            var trimmedFast = fastSents.join(' ');
            fastCombined = sanitizeBriefText(trimmedFast + (/[.!?]$/.test(trimmedFast) ? ' ' : '. ') + qlRuleConclusion);
          }
          return fastCombined;
        }
        return cleanedRaw;
      }

      var chinhDescStar = ev.chinh.length
        ? tptc.brightLevels.map(function (b) { return b.star + ' (' + b.label + ')'; }).join(' – ')
        : ('Vô Chính Diệu (mượn ' + ((opp.chinh && opp.chinh.length) ? opp.chinh.join(' – ') : 'chính tinh đối cung') + ' tại ' + opp.cungKey + ')');
      var topGoodStar = pickTopCombo(tptc.goodCombos);
      var topBadStar = pickTopCombo(tptc.badCombos);

      var sParts = [];
      if (cleanedRaw && rawWords > 0 && rawWords < 140) {
        sParts.push(cleanedRaw);
      } else {
        sParts.push('Tại cung ' + c.cungKey + ' (' + meta.plain + '), nền tảng chính tinh là ' + chinhDescStar + ', phản ánh trực tiếp ' + meta.summaryDesc + '.');
      }

      if (topGoodStar && (!cleanedRaw || cleanedRaw.indexOf(topGoodStar.name) === -1)) {
        sParts.push('Điểm sáng nổi bật nhất là bộ ' + topGoodStar.name + ' [' + (topGoodStar.relation || 'Tam hợp') + ']: ' + lcFirst(sanitizeBriefText(topGoodStar.desc)) + '.');
      } else if (tptc.selfCats.length && (!cleanedRaw || cleanedRaw.indexOf(tptc.selfCats[0]) === -1)) {
        sParts.push('Bản cung hội cát tinh ' + tptc.selfCats.slice(0, 3).join(', ') + ' giúp tăng độ thuận lợi và khả năng gặp quý nhân hỗ trợ.');
      }

      if (topBadStar && (!cleanedRaw || cleanedRaw.indexOf(topBadStar.name) === -1)) {
        sParts.push('Điểm nghẽn cần lưu ý nằm ở ' + topBadStar.name + ' [' + (topBadStar.relation || 'Đồng cung') + ']: ' + lcFirst(sanitizeBriefText(topBadStar.desc)) + '.');
      } else if (tptc.selfSats.length && (!cleanedRaw || cleanedRaw.indexOf(tptc.selfSats[0]) === -1)) {
        sParts.push('Cần chú ý sát tinh ' + tptc.selfSats.slice(0, 3).join(', ') + ' tại cung để kiểm soát áp lực và biến động bất ngờ.');
      }
      if (kkStarNote && !/Dụng Không Kiếp|Tầng 1|Tầng 2|Tầng 3|vay đầu tư|vay tiền mua nhà/i.test(sParts.join(' '))) {
        sParts.push(kkStarNote + '.');
      }

      if ((c.tuan || c.triet) && (!cleanedRaw || (!/Tuần/.test(cleanedRaw) && !/Triệt/.test(cleanedRaw)))) {
        sParts.push(c.tuan && c.triet
          ? 'Tuần – Triệt đồng cung tạo nhịp hãm và gọt giũa ở chặng đầu, càng về hậu vận càng chắc chắn.'
          : (c.tuan ? 'Có Tuần án ngữ giúp tiết chế nóng vội và giữ nhịp chín chắn dần theo thời gian.' : 'Có Triệt đóng tại cung tạo bước chuyển hướng rõ rệt ở chặng đầu trước khi ổn định.'));
      }

      var thanLaiStar = [];
      if (isThan && (!cleanedRaw || cleanedRaw.indexOf('Thân') === -1)) thanLaiStar.push('cung Thân an tại đây định hình rõ nét hậu vận');
      if (c.isLaiNhan && (!cleanedRaw || cleanedRaw.indexOf('Lai Nhân') === -1)) thanLaiStar.push('giữ vai trò Lai Nhân Cung gốc nhân duyên toàn bàn');
      if (thanLaiStar.length) {
        sParts.push('Đặc biệt, cung này ' + thanLaiStar.join(' và ') + '.');
      }

      var bpStar = pickTopBacPhaiHighlight(false);
      if (bpStar && (!cleanedRaw || cleanedRaw.indexOf(bpStar.slice(0, 18)) === -1)) {
        sParts.push(bpStar);
      }

      var actStar = PALACE_ACTION_ORIENTATION[c.cungKey] || '';
      if (actStar && (!cleanedRaw || countWords(sParts.join(' ')) < 185)) {
        sParts.push(actStar);
      }

      var starOut = sanitizeBriefText(sParts.join(' '));
      if (countWords(starOut) < 150) {
        var tptcStarLine = 'Tam hợp hội ' + tptc.th1.cungKey + ' (' + describeCellCompact(tptc.th1) + ') và ' +
          tptc.th2.cungKey + ' (' + describeCellCompact(tptc.th2) + '), đối chiếu ' + opp.cungKey + '.';
        if (starOut.indexOf(tptc.th1.cungKey) === -1) {
          starOut = sanitizeBriefText(starOut + ' ' + tptcStarLine);
        }
      }
      if (countWords(starOut) < 150 && bacPhai.pLoc && bacPhai.pLoc.cell && bacPhai.pKy && bacPhai.pKy.cell) {
        var phiStarLine = (bacPhai.role.nga ? 'Đây là Ngã cung tự chủ' : 'Đây là Tha cung tương tác hai chiều') +
          '; Phi Lộc (' + bacPhai.pLoc.star + ') → ' + bacPhai.pLoc.cell.cungKey +
          ', Phi Kỵ (' + bacPhai.pKy.star + ') → ' + bacPhai.pKy.cell.cungKey + '.';
        if (starOut.indexOf('Phi Lộc') === -1) {
          starOut = sanitizeBriefText(starOut + ' ' + phiStarLine);
        }
      }
      if (countWords(starOut) < 150) {
        var giapStarExtra = tptc.giap.good[0] ? tptc.giap.good[0].stars : (tptc.giap.bad[0] ? tptc.giap.bad[0].stars : '');
        if (giapStarExtra) starOut = sanitizeBriefText(starOut + ' ' + giapStarExtra + '.');
      }
      if (qlRuleConclusion) {
        // Cắt bớt câu phần thân trước khi nối qlRuleConclusion để câu kết luận Độ số không bao giờ bị pop mất
        var concWc = countWords(qlRuleConclusion);
        if (countWords(starOut) + concWc > 250) {
          var starSentsTrim = starOut.split(/(?<=\.)\s+/);
          while (starSentsTrim.length > 3 && (countWords(starSentsTrim.join(' ')) + concWc) > 240) {
            starSentsTrim.pop();
          }
          starOut = sanitizeBriefText(starSentsTrim.join(' '));
        }
        var starSep = /[.!?]$/.test(starOut) ? ' ' : '. ';
        starOut = sanitizeBriefText(starOut + starSep + qlRuleConclusion);
      } else if (countWords(starOut) > 230) {
        var starSents = starOut.split(/(?<=\.)\s+/);
        while (starSents.length > 3 && countWords(starSents.join(' ')) > 225) {
          // Bảo toàn câu Mạch Phi Tinh 2 bước về Ngã cung & Phản Vi Kỳ Cách khi rút gọn độ dài
          var dropIdx = starSents.length - 1;
          while (dropIdx > 1 && /Mạch Phi Tinh 2 bước|Phản Vi Kỳ Cách/i.test(starSents[dropIdx])) {
            dropIdx--;
          }
          if (dropIdx <= 0) break;
          starSents.splice(dropIdx, 1);
        }
        starOut = sanitizeBriefText(starSents.join(' '));
      }
      return starOut;
    }

    // -----------------------------------------------------------------------
    // CHẾ ĐỘ ĐỌC SUÔN (isPlain === true) — ~140–220 TỪ, SÁT TỪNG CUNG & SẠCH SAO
    // -----------------------------------------------------------------------
    // Phần 1: Chính tinh / Vô Chính Diệu + độ sáng + bản chất riêng của đúng cung
    var sec1 = buildDomainTraitLinePlain(R, c, ev, sig, tptc, subj);

    // Phần 2: Điểm thuận lợi mạnh nhất & Điểm nghẽn/rủi ro lớn nhất + Tuần/Triệt
    var topGood = pickTopCombo(tptc.goodCombos);
    var topBad = pickTopCombo(tptc.badCombos);
    var goodTxt = '';
    if (topGood && topGood.desc) {
      goodTxt = lcFirst(plainBriefClean(String(topGood.desc).replace(/\.$/, '')));
    } else if (tptc.selfCats.length && CAT_PLAIN_EFFECTS[tptc.selfCats[0]]) {
      goodTxt = CAT_PLAIN_EFFECTS[tptc.selfCats[0]];
    } else if (tptc.giap.good.length) {
      goodTxt = lcFirst(tptc.giap.good[0].plain);
    } else if (tptc.oppCats.length && CAT_PLAIN_EFFECTS[tptc.oppCats[0]]) {
      goodTxt = CAT_PLAIN_EFFECTS[tptc.oppCats[0]];
    } else {
      goodTxt = 'nền tảng giữ được nhịp tương đối hài hòa khi đi theo lộ trình ổn định';
    }

    var kkPlainCompact = buildPalaceKKInsight(R, c, sig, true, true);
    var kkCtxBrief = classifyPalaceKK(R, c, sig);
    var frBriefPlain = (kkCtxBrief.isMitigatedByPhanViKy && c.cungKey !== 'Tật Ách')
      ? evalPhanViKyFrictionPro(R, c, kkCtxBrief.phanViKy)
      : null;
    if (frBriefPlain && frBriefPlain.active) {
      var extraGoodPlain = (topGood && topGood.desc && topGood.id !== 'phan_vi_ky' && !/Phản Vi Kỳ/i.test(topGood.name || ''))
        ? ('; ' + lcFirst(plainBriefClean(String(topGood.desc).replace(/\.$/, ''))))
        : '';
      goodTxt = 'biết tính toán kiểm soát rủi ro nên vẫn gây dựng được cơ ngơi vững' + extraGoodPlain;
    }
    var badTxt = '';
    if (frBriefPlain && frBriefPlain.active) {
      var frPlainBadBits = [];
      if (frBriefPlain.hasDebtPressure) frPlainBadBits.push('phải xoay vốn vay và chịu áp lực trả nợ chứ không nhàn hạ');
      if (frBriefPlain.hasTrietMobility && c.cungKey !== 'Điền Trạch') {
        frPlainBadBits.push('chặng đầu dễ phải xoay chuyển hướng làm ăn hoặc nơi làm việc');
      }
      if (frBriefPlain.hasLivingFlaw) frPlainBadBits.push('nơi ở đôi lúc dễ vướng chút bất như ý như hàng xóm ồn ào hoặc nhà hay bừa bộn dù chăm dọn');
      badTxt = frPlainBadBits.join(', ') || kkPlainCompact;
    } else if (!kkCtxBrief.isMitigatedByPhanViKy && kkPlainCompact && (c.cungKey === 'Tài Bạch' || c.cungKey === 'Điền Trạch' || c.cungKey === 'Quan Lộc' || c.cungKey === 'Mệnh')) {
      badTxt = kkPlainCompact;
    } else if (topBad && topBad.desc) {
      badTxt = lcFirst(plainBriefClean(String(topBad.desc).replace(/\.$/, '')));
    } else if (tptc.selfSats.length && SAT_PLAIN_EFFECTS[tptc.selfSats[0]]) {
      badTxt = SAT_PLAIN_EFFECTS[tptc.selfSats[0]];
    } else if (tptc.giap.bad.length) {
      badTxt = lcFirst(tptc.giap.bad[0].plain);
    } else if (tptc.oppSats.length && SAT_PLAIN_EFFECTS[tptc.oppSats[0]]) {
      badTxt = SAT_PLAIN_EFFECTS[tptc.oppSats[0]];
    } else if (sp.bads && sp.bads[0]) {
      badTxt = plainBriefClean(sp.bads[0]);
    } else {
      badTxt = 'dễ nảy sinh sự chủ quan hoặc thiếu kiên nhẫn khi mọi việc đang trôi chảy';
    }

    var sec2 = 'Điểm thuận lợi lớn nhất là ' + goodTxt + '; trong khi điểm nghẽn cần lưu tâm là ' + badTxt + '.';
    var secTuanTriet = '';
    if (c.tuan && c.triet) {
      secTuanTriet = 'Mảng này trải qua nhịp hãm và tái cấu trúc ở chặng đầu nên càng đi đường dài càng vững vàng.';
    } else if (c.tuan) {
      secTuanTriet = 'Giai đoạn đầu có độ chững vừa phải giúp bạn bớt nóng vội và chín chắn hơn trước khi chốt việc lớn.';
    } else if (c.triet) {
      secTuanTriet = (frBriefPlain && frBriefPlain.active && c.cungKey === 'Điền Trạch')
        ? 'Yếu tố cản trở đầu đời là chiếc van giảm nhiệt: vừa hãm bớt xung đột mạnh, vừa dễ khiến bạn chuyển trọ hay đổi chỗ ở nhiều lần mới an cư.'
        : 'Chặng đầu thường có một bước chuyển hướng rõ rệt để tách khỏi lối mòn cũ trước khi vào quỹ đạo bền vững.';
    }

    // Phần 3: Dấu ấn cung Thân / Lai Nhân Cung (nếu đóng tại c) + 1 nhịp Bắc Phái nổi bật
    var secThanLai = '';
    if (isThan && c.isLaiNhan) {
      secThanLai = 'Đáng chú ý, đây vừa là điểm tụ hậu vận định hình con người bạn về sau, vừa là gốc nhân duyên trung tâm chi phối nhiều mặt đời sống.';
    } else if (isThan) {
      secThanLai = 'Đây còn là mảng định hình rõ nét bản lĩnh của bạn từ trung vận trở đi, càng trưởng thành càng dồn nhiều tâm sức.';
    } else if (c.isLaiNhan) {
      secThanLai = 'Đặc biệt, đây là gốc nhân duyên khởi phát của cả lá số nên các lựa chọn tại mảng này tạo hiệu ứng dây chuyền rất rõ.';
    } else if (c.cungKey === 'Mệnh' && thanCell) {
      secThanLai = 'Từ trung vận trở đi, hướng phát triển thực tế của bạn sẽ gắn chặt với chuyện ' + ((PALACE_META[thanCell.cungKey] && PALACE_META[thanCell.cungKey].topic) || thanCell.cungKey) + '.';
    }

    var bpPlain = pickTopBacPhaiHighlight(true);

    // Phần 4: Định hướng hành động trọng tâm cho đúng mảng
    var actionLine = PALACE_ACTION_ORIENTATION[c.cungKey] || 'Hãy giữ kỷ luật đều đặn và kiểm soát rủi ro chủ động để phát huy trọn vẹn điểm mạnh của mảng này.';

    var pParts = [sec1, sec2, secTuanTriet, secThanLai, bpPlain, actionLine].filter(Boolean);

    // Cân chỉnh độ dài chuẩn [145..215] từ, luôn bảo toàn secThanLai, bpPlain và actionLine
    var out = sanitizeBriefText(pParts.join(' '));
    var wc = countWords(out);

    if (wc > 215 && secTuanTriet) {
      var shortTt = (c.tuan && c.triet) ? 'Nhờ có nhịp thử thách sớm nên càng về sau càng vững.'
        : (c.tuan ? 'Nhịp mở đầu chậm lại giúp bạn chín chắn hơn.'
          : ((frBriefPlain && frBriefPlain.active && c.cungKey === 'Điền Trạch')
            ? 'Yếu tố cản trở ban đầu như van giảm nhiệt, dễ chuyển trọ hay đổi chỗ ở nhiều lần mới yên.'
            : 'Chặng đầu có bước chuyển hướng rõ để ổn định dài lâu.'));
      pParts = [sec1, sec2, shortTt, secThanLai, bpPlain, actionLine].filter(Boolean);
      out = sanitizeBriefText(pParts.join(' '));
      wc = countWords(out);
    }

    if (wc > 215 && sec2.indexOf(';') !== -1) {
      // Rút gọn nhẹ phần vế phụ sau dấu phẩy trong goodTxt/badTxt nếu vượt 215 từ (không cắt giữa cụm từ)
      var shortGood = goodTxt.split(';')[0].trim();
      var shortBad = badTxt.split(';')[0].trim();
      sec2 = 'Điểm thuận lợi lớn nhất là ' + shortGood + '; trong khi điểm nghẽn cần lưu tâm là ' + shortBad + '.';
      pParts = [sec1, sec2, shortTt || secTuanTriet, secThanLai, bpPlain, actionLine].filter(Boolean);
      out = sanitizeBriefText(pParts.join(' '));
      wc = countWords(out);
    }

    if (wc < 145 && bacPhai.pLoc && bacPhai.pLoc.cell && bacPhai.pKy && bacPhai.pKy.cell) {
      var lT2 = (PALACE_META[bacPhai.pLoc.cell.cungKey] && PALACE_META[bacPhai.pLoc.cell.cungKey].topic) || bacPhai.pLoc.cell.cungKey;
      var kT2 = (PALACE_META[bacPhai.pKy.cell.cungKey] && PALACE_META[bacPhai.pKy.cell.cungKey].topic) || bacPhai.pKy.cell.cungKey;
      var phiFlowExtra = bacPhai.pLoc.cell.idx === bacPhai.pKy.cell.idx
        ? ('Cả sự hào hứng lẫn nỗi lo ở mảng này đều dồn mạnh vào ' + lT2 + '.')
        : ('Động lực từ đây hướng nhiều sang ' + lT2 + ', còn điều khiến bạn bận tâm lại tập trung ở ' + kT2 + '.');
      if (out.indexOf(lT2) === -1 || out.indexOf(kT2) === -1) {
        pParts.splice(pParts.length - 1, 0, phiFlowExtra);
        out = sanitizeBriefText(pParts.join(' '));
        wc = countWords(out);
      }
    }
    if (wc < 145) {
      var roleExtra = bacPhai.role.nga
        ? 'Vì đây là mảng thuộc quyền tự chủ cá nhân, kết quả sau cùng vẫn nằm trong tay lựa chọn và sự bền bỉ của chính bạn.'
        : 'Vì đây là mảng tương tác hai chiều với người khác, sự lắng nghe và ranh giới rõ ràng sẽ quyết định độ bền vững.';
      pParts.splice(pParts.length - 1, 0, roleExtra);
      out = sanitizeBriefText(pParts.join(' '));
      wc = countWords(out);
    }
    if (wc < 145 && (tptc.giap.good.length || tptc.giap.bad.length)) {
      var giapOne = tptc.giap.good.length ? tptc.giap.good[0].plain : tptc.giap.bad[0].plain;
      pParts.splice(pParts.length - 1, 0, giapOne + '.');
      out = sanitizeBriefText(pParts.join(' '));
    }
    return out;
  }

  /* Xây dựng trọn bộ nội dung cho Panel Phải (Tầng 1 + Tầng 2 + Advice + Q&A) */
  function buildPalaceProContent(params) {
    var R = params.R;
    var c = params.c;
    var ev = params.ev;
    var rich = params.rich;
    var sig = params.sig;
    var enrichment = params.enrichment;
    var yrEval = params.yrEval;
    var pEval = params.pEval;
    var isYearly = !!params.isYearly;
    var yearNum = params.yearNum || (R && R.nx) || 2026;
    var readMode = (params.readMode === 'stars') ? 'stars' : 'plain';
    var isPlain = (readMode === 'plain');
    var helpers = params.helpers || {};

    var meta = PALACE_META[c.cungKey] || { plain: c.cungKey, icon: '✨', dom: 'core', summaryDesc: c.cungKey };
    var tptc = analyzeTptcAndGiap(R, c, ev, rich, sig);
    if (isPlain && tptc && Array.isArray(tptc.combos)) {
      var cleanComboPlain = function (cb) {
        if (!cb) return cb;
        return Object.assign({}, cb, {
          name: toPlainRealLife(String(cb.name || '').replace(/Mạch Phi Tinh Ngã Cung/gi, 'Mạch tài lộc tự chủ')),
          desc: toPlainRealLife(cb.desc || '')
        });
      };
      tptc = Object.assign({}, tptc, {
        combos: tptc.combos.map(cleanComboPlain),
        goodCombos: (tptc.goodCombos || []).map(cleanComboPlain),
        badCombos: (tptc.badCombos || []).map(cleanComboPlain),
        mixedCombos: (tptc.mixedCombos || []).map(cleanComboPlain)
      });
    }
    var bacPhai = analyzeBacPhaiFlows(R, c, sig);
    var opp = tptc.opp;
    var natalPct = rich.pct;
    var pct = pEval ? pEval.pct : natalPct;

    // -----------------------------------------------------------------------
    // CHẾ ĐỘ XEM TỪNG NĂM (YEARLY)
    // -----------------------------------------------------------------------
    if (isYearly && pEval) {
      var yearChiUpper = helpers.getYearChiUpper ? helpers.getYearChiUpper(R, yearNum) : '';
      var dvLabel = helpers.resolveCurrentDvLabel ? helpers.resolveCurrentDvLabel(R) : ('Đại vận ' + c.hang + ' tuổi');
      var thCell = R.cells.find(function (x) { return x && x.tieuHanChi === yearChiUpper; });
      var isYrTh = (c.tieuHanChi === yearChiUpper);
      var luuArr = Array.isArray(c.luu) ? c.luu : [];
      var oppLuuArr = (opp && Array.isArray(opp.luu)) ? opp.luu : [];
      var nhCell = sig.nhiHopCell || R.cells[M12(1 - c.idx)];
      var moodTxt = pEval.pct >= 70 ? 'khá thuận lợi' : (pEval.pct <= 48 ? 'cần giữ nhịp an toàn' : 'cân bằng ổn định');
      var topNote = (pEval.notes && ((pEval.notes.kt && pEval.notes.lp[0]) || (pEval.notes.kt && pEval.notes.kt[0]) || (pEval.notes.lp && pEval.notes.lp[0]))) || '';
      var plainNote = helpers.normalizeYearlyNotePlain ? helpers.normalizeYearlyNotePlain(topNote, c, meta) : topNote;

      var yHook = isPlain
        ? cleanSentence(
          'Năm ' + yearNum + ', mảng ' + meta.plain + ' (' + c.cungKey + ') đạt ' + pEval.pct + '/100 (' + moodTxt + ' so với nền gốc ' + natalPct + '/100): ' +
          (toPlainRealLife(plainNote) || ('vận trình vận hành sát nền tảng gốc của bạn')) + '. ' +
          'Trọng tâm năm rơi vào tháng ' + c.nguyetHanThang + ' ÂL trong bối cảnh ' + dvLabel + '.'
        )
        : cleanSentence(
          'Năm ' + yearNum + ', cung ' + c.cungKey + ' (' + (ev.chinh.join(' – ') || 'Vô Chính Diệu') + ') đạt ' + pEval.pct + '/100 (' + moodTxt + ' so với gốc ' + natalPct + '/100). ' +
          dvLabel + ', Tiểu hạn tại ' + (thCell ? (thCell.cungKey + ' [' + thCell.chi + ']') : yearChiUpper) +
          (luuArr.length ? (', Lưu tinh tại cung: ' + luuArr.join(', ')) : '') + '.'
        );

      var yLuuPlain = luuArr.length
        ? luuArr.slice(0, 2).map(function (s) { return LUU_PLAIN_WORDING[s] || s; }).join('; ')
        : 'không có biến động trực diện lớn từ lưu niên, vận hành êm theo nền gốc';
      var yLuuStar = luuArr.length ? luuArr.join(', ') : 'không có sao Lưu đóng trực tiếp';

      var lpStr = (typeof pEval.lpPct === 'number') ? (pEval.lpPct + '%') : 'ổn định';
      var tktStr = (typeof pEval.tktPct === 'number') ? (pEval.tktPct + '%') : 'ổn định';
      var ktStr = (typeof pEval.ktPct === 'number') ? (pEval.ktPct + '%') : 'ổn định';

      var yCoreBullets = [
        makeBullet(
          'Tín hiệu năm ' + yearNum + ' (Nam Phái)',
          isPlain
            ? cleanSentence((isYrTh ? 'Đây là mảng trọng tâm trực tiếp của năm ' + yearNum + ', ' : 'Mảng này chịu điều phối theo bối cảnh năm ' + yearNum + ', ') + 'nổi bật với ' + yLuuPlain + '.')
            : cleanSentence((isYrTh ? ('Tiểu hạn năm ' + yearNum + ' đóng trực tiếp tại ' + c.cungKey + '. ') : ('Tiểu hạn năm tại ' + (thCell ? thCell.cungKey : yearChiUpper) + '. ')) + 'Sao Lưu bản cung: ' + yLuuStar + '; đối cung ' + opp.cungKey + (oppLuuArr.length ? (' có ' + oppLuuArr.slice(0, 2).join(', ')) : ' êm') + '.')
        ),
        makeBullet(
          'Mốc thời gian & Tương tác xung quanh',
          isPlain
            ? cleanSentence('Tháng ' + c.nguyetHanThang + ' ÂL là mốc mảng ' + meta.plain + ' kích hoạt rõ nhất; kết quả chịu tác động qua lại từ chuyện ' + lcFirst((PALACE_META[opp.cungKey] && PALACE_META[opp.cungKey].plain) || opp.cungKey) + '.')
            : cleanSentence('Nguyệt hạn rơi vào tháng ' + c.nguyetHanThang + ' ÂL; tương tác trục ' + c.cungKey + ' – ' + opp.cungKey + ', Tam hợp ' + tptc.th1.cungKey + ' – ' + tptc.th2.cungKey + ' và Nhị hợp ' + nhCell.cungKey + '.')
        ),
        makeBullet(
          'Góc nhìn Bắc Phái & 3 Trường Phái',
          isPlain
            ? cleanSentence(bacPhai.plainSummary + ' Đánh giá đồng thuận năm ' + yearNum + ': Lương Phái ' + lpStr + ', Nam Phái TK ' + tktStr + ', Khâm Thiên ' + ktStr + '.')
            : cleanSentence(bacPhai.starSummary + ' Đối chiếu 3 phái năm ' + yearNum + ': Lương Phái ' + lpStr + ', Nam Phái TK ' + tktStr + ', Khâm Thiên ' + ktStr + '.')
        ),
        helpers.buildYearlyActionBullet
          ? helpers.buildYearlyActionBullet(R, c, meta, pEval, yearNum, isPlain)
          : makeBullet('Hành động nên làm', cleanSentence('Năm ' + yearNum + ' (' + pEval.pct + '/100): tập trung rà soát mục tiêu mảng ' + meta.plain + ' trước tháng ' + c.nguyetHanThang + ' ÂL.'))
      ];

      var yGroupA = [
        makeBullet(
          'Kích hoạt năm ' + yearNum + ' tại Cung ' + c.cungKey,
          isPlain
            ? cleanSentence('Trong ' + dvLabel + ', mảng ' + meta.plain + ' đạt ' + pEval.pct + '/100 (' + yLuuPlain + '), điểm chuyển động rõ nhất nằm ở tháng ' + c.nguyetHanThang + ' ÂL.')
            : cleanSentence('Năm ' + yearNum + ' (' + (R.namXemCC || yearChiUpper) + ') trên nền ' + dvLabel + '; bản cung có ' + yLuuStar + ', biên độ ' + pEval.pct + '/100 so với gốc ' + natalPct + '/100.')
        ),
        makeBullet(
          'Bối cảnh Tam Phương & Giáp cung năm ' + yearNum,
          buildNamPhaiSynthesis(R, c, ev, rich, sig, tptc, isPlain)
        )
      ];

      var lpNotes = (pEval.notes && pEval.notes.lp) ? pEval.notes.lp.map(function (n) { return helpers.normalizeYearlyNotePlain ? helpers.normalizeYearlyNotePlain(n, c, meta) : n; }).join(' ') : '';
      var ktNotes = (pEval.notes && pEval.notes.kt) ? pEval.notes.kt.map(function (n) { return helpers.normalizeYearlyNotePlain ? helpers.normalizeYearlyNotePlain(n, c, meta) : n; }).join(' ') : '';

      var yGroupB = [
        makeBullet(
          'Lưu Tứ Hóa & Nguyệt hạn tại ' + c.cungKey,
          cleanSentence((toPlainRealLife(plainNote) ? toPlainRealLife(plainNote) + '. ' : '') + 'Nguyệt hạn tháng ' + c.nguyetHanThang + ' ÂL là mốc cần theo dõi sát tiến độ của mảng ' + meta.plain + ' trong năm ' + yearNum + '.')
        ),
        makeBullet(
          'Tam phương tứ chính & Nhị hợp năm ' + yearNum,
          isPlain
            ? cleanSentence('Môi trường xung quanh và các mảng liên quan cùng hỗ trợ điều tiết nguồn lực cho ' + meta.plain + ' suốt năm ' + yearNum + '.')
            : cleanSentence('Trục Tam hợp ' + tptc.th1.cungKey + ' – ' + tptc.th2.cungKey + ', đối cung ' + opp.cungKey + ' và Nhị hợp ' + nhCell.cungKey + ' điều tiết nguồn lực cho ' + c.cungKey + ' năm ' + yearNum + '.')
        ),
        helpers.buildYearlyTransitBullet ? helpers.buildYearlyTransitBullet(R, c, yearNum) : makeBullet('Vận hạn & Sao Lưu năm ' + yearNum, yLuuStar),
        makeBullet(
          'Phi Tinh & Khâm Thiên năm ' + yearNum,
          cleanSentence(
            'Lương Phái ' + lpStr + ', Nam Phái TK ' + tktStr + ', Khâm Thiên ' + ktStr + '. ' +
            (isPlain ? bacPhai.plainSummary : bacPhai.starSummary) +
            (lpNotes && !/giữ nhịp điều hòa/i.test(lpNotes) ? (' Phi Tinh: ' + (isPlain ? toPlainRealLife(lpNotes) : lpNotes)) : '') +
            (ktNotes && !/mức trung bình/i.test(ktNotes) ? (' Khâm Thiên: ' + (isPlain ? toPlainRealLife(ktNotes) : ktNotes)) : '')
          )
        )
      ];

      return {
        meta: meta,
        pct: pct,
        rich: rich,
        pEval: pEval,
        isYearly: true,
        hook: yHook,
        personalityBrief: '',
        coreBullets: yCoreBullets,
        deepGroups: [
          { title: 'Nhóm A — Kích hoạt năm ' + yearNum + ' tại Cung ' + c.cungKey, items: yGroupA },
          { title: 'Nhóm B — Tam Phương, Phi Tinh & Khâm Thiên năm ' + yearNum, items: yGroupB }
        ],
        advice: null, // fallback to standard advice builder
        qas: null     // fallback to standard Q&A builder
      };
    }

    // -----------------------------------------------------------------------
    // CHẾ ĐỘ LÁ SỐ GỐC (NATAL) — NÂNG CẤP CHUYÊN SÂU NAM PHÁI & BẮC PHÁI
    // -----------------------------------------------------------------------
    var stShort = helpers.getPalaceShortStatus
      ? helpers.getPalaceShortStatus(c.cungKey, natalPct, rich.badLevel >= 2 || rich.localLucSat >= 2, rich.goodLevel >= 2)
      : { text: natalPct >= 75 ? 'Vững vàng' : (natalPct < 60 ? 'Cần lưu ý' : 'Ổn định') };

    var balanceHint = natalPct >= 78
      ? 'nền lực khá vững để chủ động phát triển lâu dài'
      : (natalPct >= 62
        ? 'có nền ổn định, càng giữ kỷ luật càng tiến chắc'
        : 'cần nhận diện sớm điểm nghẽn để đi từng bước chắc chắn');

    var chinhTxtHead = ev.chinh.length ? ev.chinh.join(' – ') : 'Vô Chính Diệu';
    var hookKk = classifyPalaceKK(R, c, sig);
    var hookPvkFr = (hookKk.isMitigatedByPhanViKy && c.cungKey !== 'Tật Ách') ? evalPhanViKyFrictionPro(R, c, hookKk.phanViKy) : null;
    var specialTags = [];
    if (c.cung && c.cung.indexOf('(Thân)') !== -1) specialTags.push('đồng thời là cung Thân định hình hậu vận');
    if (c.isLaiNhan) specialTags.push(isPlain ? 'là điểm khởi phát nhân duyên trọng tâm của cả lá số' : 'giữ vai trò Lai Nhân Cung gốc nhân duyên');
    if (c.tuan && c.triet) specialTags.push(isPlain ? 'có nhịp thử thách sớm nên càng về sau càng vững' : 'có Tuần – Triệt đóng nên càng về sau càng vững');
    else if (c.tuan) specialTags.push(isPlain ? 'có độ chững vừa phải giúp chín chắn dần' : 'có Tuần giữ nhịp chín chắn dần');
    else if (c.triet) {
      if (hookPvkFr && hookPvkFr.active && c.cungKey === 'Điền Trạch') {
        specialTags.push(isPlain
          ? 'có nhịp chuyển đổi chỗ ở nhiều lần ở chặng đầu như chiếc van giảm nhiệt trước khi an cư'
          : 'có Triệt làm van giảm nhiệt kìm hung sát nhưng dễ đổi chỗ ở nhiều lần ở chặng đầu');
      } else {
        specialTags.push(isPlain ? 'có bước chuyển hướng rõ rệt ở chặng đầu' : 'có Triệt tạo bước chuyển hướng ở chặng đầu');
      }
    }

    var hook = isPlain
      ? cleanSentence(
        'Mảng ' + meta.plain + ' (Cung ' + c.cungKey + ' · ' + natalPct + '/100 — ' + stShort.text + '): ' +
        'phản ánh ' + meta.summaryDesc + ', với ' + balanceHint + '. ' +
        'Mảng này tác động qua lại trực tiếp với ' + ((PALACE_META[opp.cungKey] && PALACE_META[opp.cungKey].topic) || opp.cungKey) +
        (specialTags.length ? (' (' + specialTags.join(', ') + ')') : '') + '.'
      )
      : cleanSentence(
        'Cung ' + c.cungKey + ' [' + c.can + ' ' + c.chi + '] (' + chinhTxtHead + (ev.isVCD ? ' mượn đối cung' : '') + ' · ' +
        (tptc.brightLevels[0] ? tptc.brightLevels[0].label : 'Linh hoạt') + ', ' + natalPct + '/100 — ' + stShort.text + '): ' +
        'Tam phương hội ' + describeCellCompact(tptc.th1) + ' & ' + describeCellCompact(tptc.th2) + '; đối xung ' + opp.cungKey + ' (' + describeCellCompact(opp) + ')' +
        (specialTags.length ? (' · ' + specialTags.join(', ')) : '') + '.'
      );

    var rawTlBrief = (helpers.getPersonalityBriefRaw) ? helpers.getPersonalityBriefRaw(R, c.idx) : '';
    var personalityBrief = buildPersonalityBriefPro(R, c, ev, sig, tptc, bacPhai, isPlain, rawTlBrief);

    // Tầng 1 (#pa5-detail-bullets): đã có "Đôi dòng khái quát" phía trên nên bỏ "Đặc trưng mảng..." để tránh lặp, chỉ giữ Lưu ý & Hướng đi thực tế
    var challengeActionBullet = helpers.buildChallengeActionText
      ? helpers.buildChallengeActionText(R, c, ev, rich, sig, tptc, bacPhai, isPlain)
      : '';
    if (hookPvkFr && hookPvkFr.active && !/van giảm nhiệt|chuyển trọ|bừa bộn|hàng xóm/i.test(challengeActionBullet)) {
      var pvkBulletExtra = buildPalaceKKInsight(R, c, sig, isPlain, true);
      if (pvkBulletExtra) {
        challengeActionBullet = cleanSentence((challengeActionBullet ? (challengeActionBullet.replace(/\.$/, '') + '. ') : '') + capFirst(pvkBulletExtra) + '.');
      }
    }

    var coreBullets = [
      makeBullet(isPlain ? 'Lưu ý & Hướng đi thực tế' : 'Thử thách cần phòng & Hành động', challengeActionBullet)
    ];

    // Tầng 2: Chỉ giữ 1 nhóm duy nhất (Chuyên đề Đời thực & Cục diện của lá số)
    var groupAItems = helpers.buildGroupAItems
      ? helpers.buildGroupAItems(R, c, ev, rich, sig, enrichment, tptc, isPlain)
      : [];

    function takeFirstSentences(txt, maxCount) {
      var clean = cleanSentence(txt || '');
      if (!clean) return '';
      var parts = clean.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [clean];
      return parts.slice(0, maxCount).join(' ').replace(/\s+/g, ' ').trim();
    }

    function cleanPlainXuHuong(txt) {
      var s = cleanSentence(txt || '');
      if (!s) return '';
      s = s.replace(/bạn tự làm tự hưởng rất rõ ràng/gi, 'bạn tự mình tạo ra và đón nhận kết quả');
      s = s.replace(/tự làm tự hưởng rất rõ ràng/gi, 'tự mình tạo ra và đón nhận kết quả');
      s = s.replace(/tự làm tự hưởng/gi, 'tự tạo ra và tự đón nhận');
      s = s.replace(/hồi ứng hai chiều/gi, 'qua lại gắn kết');
      s = s.replace(/xuyến liên 2 chiều/gi, 'tương tác qua lại');
      s = s.replace(/Lai Nhân Cung gốc nhân duyên/gi, 'điểm khởi phát nhân duyên trọng tâm');
      s = s.replace(/Thể[–-]Dụng 1[–-]6|Cộng Tông 1[–-]6/gi, 'gắn kết trực tiếp');
      s = s.replace(/thế áp lực kép/gi, 'áp lực dồn về');
      s = s.replace(/\b(Ngã cung|Tha cung)\b/gi, function (m) {
        return /ngã/i.test(m) ? 'mảng tự chủ' : 'mảng tương tác bên ngoài';
      });
      return cleanSentence(s);
    }

    // Tìm đúng mục "Xu hướng Tâm lý & Hành động..." trong groupAItems (nếu chưa có thì tạo)
    var xuHuongIdx = -1;
    for (var gi = 0; gi < groupAItems.length; gi++) {
      if (groupAItems[gi] && groupAItems[gi].label && groupAItems[gi].label.indexOf('Xu hướng Tâm lý & Hành động') === 0) {
        xuHuongIdx = gi;
        break;
      }
    }
    if (xuHuongIdx === -1) {
      var fallbackPhiTxt = (sig && sig.phiPlainSummary)
        ? (isPlain ? toPlainRealLife(sig.phiPlainSummary) : cleanSentence(sig.phiPlainSummary))
        : takeFirstSentences(isPlain ? bacPhai.plainSummary : bacPhai.starSummary, 2);
      groupAItems.push(makeBullet('Xu hướng Tâm lý & Hành động (Phi Tứ Hóa từ ' + c.cungKey + ')', fallbackPhiTxt));
      xuHuongIdx = groupAItems.length - 1;
    }

    var xuHuongItem = groupAItems[xuHuongIdx];
    var xuHuongBase = takeFirstSentences(
      isPlain ? cleanPlainXuHuong(xuHuongItem.text || '') : cleanSentence(xuHuongItem.text || ''),
      2
    );
    if (isPlain && countWords(xuHuongBase) > 65) {
      xuHuongBase = cleanSentence(
        xuHuongBase
          .replace(/—\s*nói dễ hiểu là\s+/gi, ', ')
          .replace(/nói dễ hiểu là\s+/gi, '')
          .replace(/Về cách hành xử hằng ngày:\s*/gi, '')
          .replace(/Về hành động thực tế:\s*/gi, '')
          .replace(/\s*\((?:Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ)\)/g, '')
      );
    }

    // Tổng hợp toàn bộ văn bản các bullet khác trong groupAItems để chống trùng lặp tuyệt đối
    var otherGroupALower = groupAItems.map(function (it, idxA) {
      if (idxA === xuHuongIdx || !it) return '';
      return String(it.text || '') + ' ' + String(it.html || '').replace(/<[^>]+>/g, ' ');
    }).join(' ').toLowerCase();
    var seenCorpusLower = (xuHuongBase + ' ' + otherGroupALower).toLowerCase();

    var SHORT_PLAIN_TOPIC = {
      'Mệnh': 'bản thân',
      'Phụ Mẫu': 'cha mẹ, cấp trên',
      'Phúc Đức': 'tinh thần, phúc phần',
      'Điền Trạch': 'nhà đất, gia đạo',
      'Quan Lộc': 'công việc',
      'Nô Bộc': 'bạn bè, cộng sự',
      'Thiên Di': 'môi trường bên ngoài',
      'Tật Ách': 'sức khỏe',
      'Tài Bạch': 'tài chính',
      'Tử Tức': 'con cái',
      'Phu Thê': 'hôn nhân',
      'Huynh Đệ': 'anh em'
    };

    function topicOfPalace(k) {
      return SHORT_PLAIN_TOPIC[k] || (PALACE_META[k] && PALACE_META[k].topic) || k;
    }

    function hasAnyPhrase(haystack, needles) {
      for (var ni = 0; ni < needles.length; ni++) {
        if (haystack.indexOf(needles[ni].toLowerCase()) !== -1) return true;
      }
      return false;
    }

    // Chọn tối đa 2 ý đắt giá nhất (1 điểm thuận/đón nhận + 1 lưu ý/cơ chế điều chỉnh nội tại), ngôn ngữ đời thường ở Đọc suôn
    var positiveNote = '';
    var cautionNote = '';

    // A. Điểm thuận / đón nhận (chọn 1 ý nổi bật nhất chưa trùng)
    var freshInLoc = bacPhai.incomingLoc.filter(function (srcK) {
      if (srcK === 'Nô Bộc' && c.cungKey === 'Phu Thê' && hasAnyPhrase(seenCorpusLower, ['bạn bè hoặc đồng nghiệp', 'môi trường bạn bè'])) return false;
      return !hasAnyPhrase(seenCorpusLower, ['nhận phi lộc từ: ' + srcK, 'từ ' + srcK.toLowerCase() + ' mang lại cơ hội']);
    });
    var freshInKhoa = bacPhai.incomingKhoa.filter(function (srcK) {
      return !hasAnyPhrase(seenCorpusLower, ['nhận phi khoa từ: ' + srcK]);
    });
    var all16Links = (bacPhai.nhatLucLinks || []).concat(bacPhai.nhatLucIncoming || []);
    var first16 = all16Links[0] || null;
    var partner16 = first16 ? (first16.target || first16.source) : '';
    var ktS672 = SACH672_BY_PALACE[c.cungKey] || {};
    var freshNien = bacPhai.nienSelf.filter(function (h) {
      return !hasAnyPhrase(seenCorpusLower, ['sinh niên ' + h.toLowerCase(), 'bẩm sinh tại cung có ' + h.toLowerCase()]);
    });

    if (freshInLoc.length || freshInKhoa.length) {
      if (isPlain) {
        var inBits = [];
        if (freshInLoc.length) inBits.push('cơ hội từ ' + freshInLoc.slice(0, 2).map(topicOfPalace).join(', '));
        if (freshInKhoa.length) inBits.push('hỗ trợ từ ' + freshInKhoa.slice(0, 2).map(topicOfPalace).join(', '));
        positiveNote = 'Điểm thuận: nhận ' + inBits.slice(0, 2).join('; ') + '.';
      } else {
        var inS = [];
        if (freshInLoc.length) inS.push('nhận Phi Lộc từ ' + freshInLoc.slice(0, 2).join(', '));
        if (freshInKhoa.length) inS.push('nhận Phi Khoa từ ' + freshInKhoa.slice(0, 2).join(', '));
        positiveNote = 'Đón nhận: ' + inS.join('; ') + '.';
      }
    } else if (bacPhai.xuyenLien && bacPhai.xuyenLienTarget && !hasAnyPhrase(seenCorpusLower, ['xuyến liên', 'hồi ứng hai chiều', 'qua lại gắn kết'])) {
      positiveNote = isPlain
        ? ('Điểm thuận: tương tác ăn ý với ' + topicOfPalace(bacPhai.xuyenLienTarget) + ' giúp dễ thành quả.')
        : ('Xuyến liên 2 chiều với ' + bacPhai.xuyenLienTarget + ' (' + bacPhai.xuyenLienMode + ' hồi ứng).');
    } else if (freshNien.length && ktS672[freshNien[0]]) {
      positiveNote = isPlain
        ? ('Nét bẩm sinh: ' + ktS672[freshNien[0]].plain + '.')
        : (ktS672[freshNien[0]].stars + '.');
    } else if (c.isLaiNhan && !hasAnyPhrase(seenCorpusLower, ['lai nhân cung', 'gốc nhân duyên', 'khởi phát nhân duyên'])) {
      positiveNote = isPlain
        ? 'Đây là mảng then chốt dễ tạo bước ngoặt cho nhiều phương diện khác.'
        : ('Lai Nhân Cung tọa tại ' + c.cungKey + ' (gốc nhân duyên toàn bàn).');
    } else if (partner16 && !hasAnyPhrase(seenCorpusLower, ['cộng tông 1–6', '1–6 cộng tông', 'gắn kết trực tiếp'])) {
      positiveNote = isPlain
        ? ('Mảng này gắn kết và nâng đỡ trực tiếp với ' + topicOfPalace(partner16) + '.')
        : ('Liên kết Cộng Tông 1–6: ' + (first16.dir === 'in' ? (partner16 + ' phi ' + first16.type + ' → ' + c.cungKey) : (c.cungKey + ' phi ' + first16.type + ' → ' + partner16)) + '.');
    }

    // B. Lưu ý / cơ chế điều chỉnh nội tại (chọn 1 ý đắt giá nhất chưa trùng)
    var freshTuHoa = bacPhai.tuHoaSelf.filter(function (t) {
      return !hasAnyPhrase(seenCorpusLower, ['tự hóa ' + t.type.toLowerCase(), 'tự ' + t.type.toLowerCase() + ' (' + t.star.toLowerCase()]);
    });
    var freshHuongTam = bacPhai.huongTam.filter(function (t) {
      return !hasAnyPhrase(seenCorpusLower, ['hướng tâm ' + t.type.toLowerCase()]);
    });
    var freshClashKy = bacPhai.clashKy.filter(function (srcK) {
      if (srcK === 'Nô Bộc' && c.cungKey === 'Phu Thê' && hasAnyPhrase(seenCorpusLower, ['bạn bè, đối tác bên ngoài', 'hiểu lầm vào đời sống vợ chồng'])) return false;
      return !hasAnyPhrase(seenCorpusLower, ['áp lực từ phía ' + srcK.toLowerCase(), 'dòng kỵ từ ' + srcK.toLowerCase(), 'xung qua ' + opp.cungKey.toLowerCase() + ' từ ' + srcK.toLowerCase()]);
    });
    var freshInKy = bacPhai.incomingKy.filter(function (srcK) {
      return !hasAnyPhrase(seenCorpusLower, ['phi kỵ từ: ' + srcK.toLowerCase(), 'phi kỵ từ ' + srcK.toLowerCase()]);
    });

    if (freshTuHoa.length || freshHuongTam.length) {
      if (isPlain) {
        var dungTxt = [];
        freshTuHoa.forEach(function (t) {
          if (t.type === 'Lộc') dungTxt.push('tự mở cơ hội nhưng cần giữ kỷ luật');
          else if (t.type === 'Quyền') dungTxt.push('đặt chuẩn cao và làm chủ hành vi quyết liệt');
          else if (t.type === 'Khoa') dungTxt.push('tự điều chỉnh bình tĩnh bằng lý lẽ');
          else if (t.type === 'Kỵ') dungTxt.push('dễ tự ôm suy nghĩ khi chưa vừa ý');
        });
        freshHuongTam.forEach(function (t) {
          dungTxt.push(t.type === 'Kỵ'
            ? ('áp lực từ ' + topicOfPalace(opp.cungKey) + ' dễ dội ngược về')
            : ('có lực hỗ trợ từ ' + topicOfPalace(opp.cungKey)));
        });
        if (dungTxt.length) cautionNote = 'Tự điều chỉnh: ' + dungTxt[0] + '.';
      } else {
        var dungStarParts = freshTuHoa.map(function (t) { return 'Tự ' + t.type + ' (' + t.star + ')'; })
          .concat(freshHuongTam.map(function (t) { return 'Hướng tâm ' + t.type + ' từ ' + opp.cungKey + ' (' + t.star + ')'; }));
        cautionNote = 'Dụng (Tự Hóa / Hướng Tâm): ' + dungStarParts.slice(0, 2).join(', ') + '.';
      }
    } else if (freshClashKy.length || freshInKy.length) {
      if (freshClashKy.length) {
        cautionNote = isPlain
          ? ('Lưu ý: áp lực từ ' + freshClashKy.slice(0, 2).map(topicOfPalace).join(', ') + ' dễ dội sang.')
          : ((bacPhai.hasSongKyXung ? 'Song Kỵ xung qua ' : 'Phi Kỵ xung qua ') + opp.cungKey + ' từ ' + freshClashKy.slice(0, 2).join(', ') + '.');
      } else {
        cautionNote = isPlain
          ? ('Lưu ý: dễ gánh thêm trách nhiệm từ ' + freshInKy.slice(0, 2).map(topicOfPalace).join(', ') + '.')
          : ('Nhận Phi Kỵ từ ' + freshInKy.slice(0, 2).join(', ') + '.');
      }
    } else if (bacPhai.dongTo && bacPhai.dongTo.length && !hasAnyPhrase(seenCorpusLower, ['đồng tổ'])) {
      cautionNote = isPlain
        ? ('Lưu ý: ' + bacPhai.dongTo[0].plain + '.')
        : (bacPhai.dongTo[0].stars + '.');
    }

    // Hard guard <= 85 từ cho chế độ Đọc suôn (~3–4 dòng trên Desktop)
    var mergedNotes = [positiveNote, cautionNote].filter(Boolean);
    if (isPlain) {
      if (countWords(xuHuongBase + (mergedNotes.length ? (' ' + mergedNotes.join(' ')) : '')) > 85) {
        var sortedByLen = mergedNotes.slice().sort(function (a, b) { return countWords(a) - countWords(b); });
        if (sortedByLen.length && countWords(xuHuongBase + ' ' + sortedByLen[0]) <= 85) {
          mergedNotes = [sortedByLen[0]];
        } else {
          mergedNotes = [];
        }
      }
      if (!mergedNotes.length && countWords(xuHuongBase) > 85) {
        var sParts = xuHuongBase.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [xuHuongBase];
        if (sParts.length >= 2 && sParts[1].indexOf('làm chủ hành vi') !== -1) {
          var s1Words = cleanSentence(sParts[0]).split(/\s+/);
          var s2Clean = cleanSentence(sParts[1]);
          var maxS1 = Math.max(12, 82 - countWords(s2Clean));
          var s1Trim = s1Words.length > maxS1 ? (s1Words.slice(0, maxS1).join(' ').replace(/[,:;—-]+$/, '') + '.') : cleanSentence(sParts[0]);
          xuHuongBase = cleanSentence(s1Trim + ' ' + s2Clean);
        } else {
          var wArr = xuHuongBase.split(/\s+/);
          xuHuongBase = cleanSentence(wArr.slice(0, 82).join(' ').replace(/[,:;—-]+$/, '') + '.');
        }
      }
    }

    var mergedXuHuongTxt = sanitizeBriefText(xuHuongBase + (mergedNotes.length ? (' ' + mergedNotes.join(' ')) : ''));
    if (bacPhai.phiTinhTech) {
      var xuHuongHtml = '<span>' + escHtml(mergedXuHuongTxt) + '</span>' +
        '<div class="pa5-tech-toggle-wrap">' +
          '<button type="button" class="pa5-tech-toggle-btn" data-pa5-tech-toggle="1" aria-expanded="false">Xem kỹ thuật</button>' +
          '<div class="pa5-tech-box" hidden>' + escHtml(bacPhai.phiTinhTech) + '</div>' +
        '</div>';
      groupAItems[xuHuongIdx] = makeRichBullet(xuHuongItem.label, xuHuongHtml, false);
    } else {
      groupAItems[xuHuongIdx] = makeBullet(xuHuongItem.label, mergedXuHuongTxt);
    }

    // Gộp Sức bật nội tại & Nhịp cân bằng trực tiếp vào cuối nhóm chính (bỏ Nhóm B & bỏ Tổng hợp Cục diện)
    if (helpers.buildTuHoaBrightnessBullet) {
      var brightBullet = helpers.buildTuHoaBrightnessBullet(R, c, ev, sig, tptc, isPlain);
      if (brightBullet) groupAItems.push(brightBullet);
    }

    var deepGroups = [
      {
        title: 'Chuyên đề Đời thực & Cục diện của lá số',
        items: groupAItems
      }
    ];

    return {
      meta: meta,
      pct: pct,
      rich: rich,
      pEval: null,
      isYearly: false,
      hook: hook,
      personalityBrief: personalityBrief,
      coreBullets: coreBullets,
      deepGroups: deepGroups,
      tptc: tptc,
      bacPhai: bacPhai
    };
  }

  return {
    PALACE_META: PALACE_META,
    GIAP_CUNG_RULES: GIAP_CUNG_RULES,
    SACH672_BY_PALACE: SACH672_BY_PALACE,
    BAC_PHAI_ROLE: BAC_PHAI_ROLE,
    detectGiapCung: detectGiapCung,
    analyzeTptcAndGiap: analyzeTptcAndGiap,
    analyzeBacPhaiFlows: analyzeBacPhaiFlows,
    toPlainRealLife: toPlainRealLife,
    buildPalaceProContent: buildPalaceProContent
  };
});
