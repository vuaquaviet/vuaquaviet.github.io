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
      id: 'giap_khong_kiep', a: 'Địa Không', b: 'Địa Kiếp', polarity: 'bad',
      name: 'Giáp Không – Kiếp',
      plain: 'Môi trường xung quanh dễ phát sinh biến động bất ngờ khiến bạn phải luôn giữ phương án dự phòng',
      stars: 'Hai bên kẹp Địa Không – Địa Kiếp (Giáp Không Kiếp): dễ chịu tác động bất ngờ từ ngoại cảnh, tránh quyết định mạo hiểm'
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
      'Hóa Quyền': { plain: 'bản tính tự tin, giàu chủ kiến, thích tự chủ cầm trịch và dám mở lối tiên phong', stars: 'Sinh Niên Hóa Quyền tọa Mệnh (Sách 672): chủ kiến mạnh, năng động tiên phong, tránh cứng nhắc quá mức' },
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
    'Phúc Đức':   { nga: true,  note: 'Cung tinh thần và phúc phần nội tại ("Ngã cung"); là 1–6 của Tật Ách và là chỗ làm việc/sự nghiệp của bạn đời' },
    'Điền Trạch': { nga: true,  note: 'Kho giữ tài sản cố định ("Thu tàng vị"); là 1–6 Cộng Tông với Tài Bạch (Tài là lưu thông, Điền là kho giữ)' },
    'Quan Lộc':   { nga: true,  note: 'Cung Khí Số sự nghiệp (1–9 Hợp Thập với Mệnh) và phản ánh diện mạo năng lực của bạn đời' },
    'Nô Bộc':     { nga: false, note: 'Cung giao tế bạn bè, khách hàng, đồng nghiệp ("Tha cung"); là 1–6 của Phu Thê và cung cạnh tranh thi cử' },
    'Thiên Di':   { nga: false, note: 'Cung sân khấu xã hội bên ngoài đối xung Mệnh ("Biểu tượng cung"), phản ánh tài chính của bạn đời' },
    'Tật Ách':    { nga: true,  note: 'Cung bản thể sức khỏe (1–6 Cộng Tông với Mệnh) và đồng thời là văn phòng/môi trường làm việc (Điền của Quan Lộc)' },
    'Tài Bạch':   { nga: true,  note: 'Cung tiền mặt lưu động ("Ngã cung"), đồng thời phản ánh cách đối đãi tình cảm trong hôn nhân (Phu Thê của Phu Thê)' },
    'Tử Tức':     { nga: false, note: 'Cung con cái, hợp tác cổ phần và thay đổi chỗ ở ("Tha cung"); là 1–6 của Phúc Đức' },
    'Phu Thê':    { nga: false, note: 'Cung người bạn đời và thiêu tiểu vận ("Tha cung"), tương tác trực tiếp trên trục công danh – gia đạo' },
    'Huynh Đệ':   { nga: false, note: 'Cung anh em và mẹ đẻ ("Tha cung" theo Khâm Thiên), nhưng giữ vai trò "Kinh tế vị" (túi tiền tiết kiệm) và 1–6 thành tựu của Quan Lộc' }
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

  /* Quét Giáp cung (prev + next) để phát hiện các cặp Cát/Sát giáp đặc biệt */
  function detectGiapCung(R, idx) {
    var prevCell = R.cells[M12(idx - 1)];
    var nextCell = R.cells[M12(idx + 1)];
    var prevSet = getCellStarSet(prevCell);
    var nextSet = getCellStarSet(nextCell);
    var good = [];
    var bad = [];

    GIAP_CUNG_RULES.forEach(function (rule) {
      var hitAB = hasAnyToken(prevSet, rule.a) && hasAnyToken(nextSet, rule.b);
      var hitBA = hasAnyToken(prevSet, rule.b) && hasAnyToken(nextSet, rule.a);
      if (hitAB || hitBA) {
        var entry = {
          id: rule.id,
          name: rule.name,
          polarity: rule.polarity,
          plain: rule.plain,
          stars: rule.stars,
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
      combos = [];
      if (tptc['Hóa Lộc'] && tptc['Lộc Tồn']) combos.push({ name: 'Song Lộc Triều Viên', polarity: 'good', relation: 'Tam hợp', impact: 'Rất mạnh', desc: 'Tài lộc và tích lũy cộng hưởng mạnh.' });
      if (tptc['Hóa Lộc'] && tptc['Hóa Quyền'] && tptc['Hóa Khoa']) combos.push({ name: 'Tam Kỳ Gia Hội', polarity: 'good', relation: 'Tam hợp', impact: 'Rất mạnh', desc: 'Hội đủ cơ hội, thực quyền và uy tín.' });
      if (tptc['Tả Phụ'] && tptc['Hữu Bật']) combos.push({ name: 'Tả Phụ – Hữu Bật', polarity: 'good', relation: 'Tam hợp', impact: 'Mạnh', desc: 'Có cộng sự và người nâng đỡ hai phía.' });
      if (tptc['Thiên Khôi'] && tptc['Thiên Việt']) combos.push({ name: 'Khôi – Việt Quý Nhân', polarity: 'good', relation: 'Tam hợp', impact: 'Mạnh', desc: 'Quý nhân bề trên dìu dắt lúc cần.' });
      if (tptc['Văn Xương'] && tptc['Văn Khúc']) combos.push({ name: 'Xương – Khúc Văn Tinh', polarity: 'good', relation: 'Tam hợp', impact: 'Đáng chú ý', desc: 'Sắc sảo tư duy, học thuật và giao tiếp.' });
      if (ban['Địa Không'] || ban['Địa Kiếp']) combos.push({ name: 'Không – Kiếp tác động', polarity: 'bad', relation: 'Đồng cung', impact: 'Rất mạnh', desc: 'Biến động bất ngờ, cần quỹ dự phòng.' });
      if (ban['Hóa Kỵ']) combos.push({ name: 'Hóa Kỵ bản cung', polarity: 'bad', relation: 'Đồng cung', impact: 'Rất mạnh', desc: 'Dễ bận tâm thị phi, cần minh bạch.' });
      if (ban['Kình Dương'] || ban['Đà La']) combos.push({ name: 'Kình – Đà áp lực', polarity: 'bad', relation: 'Đồng cung', impact: 'Mạnh', desc: 'Sức ép cạnh tranh cao, cần bền bỉ.' });
    }

    var goodCombos = combos.filter(function (x) { return x && x.polarity === 'good'; });
    var badCombos = combos.filter(function (x) { return x && x.polarity === 'bad'; });
    var mixedCombos = combos.filter(function (x) { return x && x.polarity !== 'good' && x.polarity !== 'bad'; });

    var selfCats = CAT_PRIORITY.filter(function (s) { return sig.banCungSet[s]; });
    var selfSats = SAT_PRIORITY.filter(function (s) { return sig.banCungSet[s]; });
    var oppCats = CAT_PRIORITY.filter(function (s) { return !sig.banCungSet[s] && sig.doiCungSet[s]; });
    var oppSats = SAT_PRIORITY.filter(function (s) { return !sig.banCungSet[s] && sig.doiCungSet[s]; });
    var thCats = CAT_PRIORITY.filter(function (s) { return !sig.banCungSet[s] && !sig.doiCungSet[s] && sig.tamHopOnlySet[s]; });
    var thSats = SAT_PRIORITY.filter(function (s) { return !sig.banCungSet[s] && !sig.doiCungSet[s] && sig.tamHopOnlySet[s]; });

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

    // 1–6 Cộng Tông check (±5 cung)
    var fwd6 = M12(idx + 5);
    var bwd6 = M12(idx - 5);
    var nhatLucLinks = [];
    if (pLoc && pLoc.cell && (pLoc.cell.idx === fwd6 || pLoc.cell.idx === bwd6)) {
      nhatLucLinks.push({ type: 'Lộc', target: pLoc.cell.cungKey });
    }
    if (pKy && pKy.cell && (pKy.cell.idx === fwd6 || pKy.cell.idx === bwd6)) {
      nhatLucLinks.push({ type: 'Kỵ', target: pKy.cell.cungKey });
    }

    // Song Kỵ xung check
    var oppPhiKyToSelf = !!(opp.phi && opp.phi[3] && opp.phi[3].to != null && M12(opp.phi[3].to) === idx);
    var hasSelfTuKy = tuHoaSelf.some(function (t) { return t.type === 'Kỵ' || t.code === 'D'; });
    var hasSongKyXung = (clashKy.length >= 2) || (oppPhiKyToSelf && (clashKy.length >= 1 || nienOpp.indexOf('Hóa Kỵ') !== -1 || hasSelfTuKy));

    // Xây dựng văn bản Đọc suôn (hạn chế thuật ngữ) và Có giải thích sao
    var plainParts = [];
    var starParts = [];

    // 1. Ngã / Tha + Lai Nhân
    plainParts.push(role.nga
      ? 'Đây là mảng bạn có thể chủ động cầm trịch và tự quyết định kết quả bằng hành động của mình'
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

    // 3. Phi Hóa 2 chiều (Đi & Đến)
    if (pLoc && pLoc.cell && pKy && pKy.cell) {
      var lTopic = (PALACE_META[pLoc.cell.cungKey] && PALACE_META[pLoc.cell.cungKey].topic) || pLoc.cell.cungKey;
      var kTopic = (PALACE_META[pKy.cell.cungKey] && PALACE_META[pKy.cell.cungKey].topic) || pKy.cell.cungKey;
      if (pLoc.cell.idx === idx) {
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
        plainParts.push('Đặc biệt có sự hồi ứng hai chiều giúp công sức bỏ ra dễ khép vòng thành quả.');
      }

      starParts.push(
        'Phi Hóa từ ' + c.cungKey + ' (' + c.can + '): Phi Lộc (' + pLoc.star + ') → ' + pLoc.cell.cungKey +
        (pLoc.cell.idx === idx ? ' [Tự Lộc]' : (NGA_CUNG.indexOf(pLoc.cell.cungKey) !== -1 ? ' [vào Ngã cung]' : ' [sang Tha cung]')) +
        '; Phi Kỵ (' + pKy.star + ') → ' + pKy.cell.cungKey +
        (xuyenLien ? ' · Có Xuyến liên hồi ứng hai chiều!' : '.')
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
      nienSelf: nienSelf,
      nienOpp: nienOpp,
      tuHoaSelf: tuHoaSelf,
      huongTam: huongTam,
      nhatLucLinks: nhatLucLinks,
      plainSummary: cleanSentence(plainParts.join(' ')),
      starSummary: cleanSentence(starParts.join(' ')),
      phiTinhTech: cleanSentence(phiTinhTech)
    };
  }

  /* Lọc bớt tên sao & thuật ngữ quá dày khi ở chế độ Đọc suôn (vẫn giữ nội dung đời thực sắc nét) */
  function toPlainRealLife(text, fallbackText) {
    var t = String(text || '').trim();
    if (!t) return fallbackText || '';
    // Bỏ cụm ngoặc đơn chỉ toàn tên sao, tên cung hoặc thuật ngữ kỹ thuật
    t = t.replace(/\s*\((?:Ngã cung|Tha cung|Hãm địa|Đắc địa|Miếu địa|Vượng địa|Bình hòa|mượn đối cung|Lương Phái|Khâm Thiên|Bửu Đình|Đa phái|Phi Tứ Hóa[^)]*|chú ý L\.[^)]*|Mệnh|Phụ Mẫu|Phúc Đức|Điền Trạch|Quan Lộc|Nô Bộc|Thiên Di|Tật Ách|Tài Bạch|Tử Tức|Phu Thê|Huynh Đệ|giao thoa nhiều bộ sao|Sát Phá Tham|Tử Phủ Vũ Tướng|Cơ Nguyệt Đồng Lương|Cự Nhật)\)/gi, '');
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
    return cleanSentence(t);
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
      if (isPlain) {
        var goodsP = (sp.goods && sp.goods.length) ? sp.goods.slice(0, 2).join('; ') : 'biết giữ chữ tín và thích nghi thực tế';
        return cleanSentence(
          'Khí chất tự nhiên toát lên nét ' + (sp.aura || 'điềm đạm, đáng tin') + '; điểm mạnh nổi bật là ' + goodsP + '.' +
          (thanPlain ? (' Về hậu vận, ' + thanPlain + '.') : '')
        );
      }
      return cleanSentence(
        'Cách cục ' + (sp.groupName || 'chính tinh') + ' — khí chất ' + (sp.aura || 'điềm đạm') +
        (sp.songTinh ? ('; ' + sp.songTinh) : '') +
        (thanCell ? ('. Thân cư ' + thanCell.cungKey + ' (' + thanCell.chi + '): ' + thanPlain + '.') : '.')
      );
    }

    if (key === 'Quan Lộc') {
      if (isPlain) {
        var topCareer = (sp.topCareers && sp.topCareers.length) ? sp.topCareers[0] : 'chuyên môn độc lập và quản trị thực tế';
        var ownerHint = /Làm Chủ/i.test(sp.ownerVsEmployee || '')
          ? 'có tố chất tự chủ quản lý hoặc đứng ra điều hành riêng'
          : (/Chuyên gia/i.test(sp.ownerVsEmployee || '')
            ? 'rất hợp phát triển thành chuyên gia sâu hoặc vai trò tham mưu trong tổ chức bài bản'
            : 'có thể linh hoạt kết hợp tích lũy kinh nghiệm rồi từng bước tự chủ');
        return cleanSentence(
          'Hướng công việc thuận nhất nghiêng về ' + lcFirst(topCareer) + '; phong cách phát triển ' + ownerHint + '.' +
          (/áp lực/i.test(sp.workEnv || '') ? ' Môi trường làm việc đòi hỏi kỷ luật và tiến độ cao nên càng giữ quy trình chuẩn càng dễ thăng tiến.' : '')
        );
      }
      return cleanSentence((sp.topCareers ? sp.topCareers[0] : 'Chuyên môn lõi') + '. ' + (sp.ownerVsEmployee || '') + '. ' + (sp.workEnv || '') + '.');
    }

    if (key === 'Tài Bạch') {
      if (isPlain) {
        var taiVsQ = /Tài Bạch.*trội hơn/i.test(sp.taiVsQuan || '')
          ? 'thuận lợi mở rộng thêm nguồn thu kinh doanh, thương mại hoặc đa kênh ngoài lương cứng'
          : (/Quan Lộc.*trội hơn/i.test(sp.taiVsQuan || '')
            ? 'tiền bạc đến bền vững nhất từ vị thế chuyên môn và uy tín nghề nghiệp thay vì đầu cơ lướt sóng'
            : 'nên giữ song song nguồn thu chuyên môn ổn định và tích lũy thêm kênh đầu tư an toàn');
        return cleanSentence(
          'Dòng tiền chính đến từ ' + toPlainRealLife(sp.primarySource || 'năng lực chuyên môn thực tế') + '; ' + taiVsQ + '. ' +
          'Lưu ý tách biệt rõ tiền xoay vòng hằng ngày với quỹ tích lũy nhà đất dài hạn.'
        );
      }
      return cleanSentence((sp.primarySource || '') + '. ' + (sp.taiVsQuan || '') + '. ' + (sp.threePoles || '') + '.');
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
      if (isPlain) {
        return cleanSentence(
          'Không gian sống hợp duyên: ' + toPlainRealLife(sp.houseDesc || 'ngôi nhà thoáng sáng, yên ổn') + '. ' +
          'Tình hình gia đạo: ' + (sp.giaDaoLevel || 'nền tảng ổn định') + '. ' +
          (sp.strategy ? ('Chiến lược tài sản phù hợp: ' + toPlainRealLife(sp.strategy.split(';')[0]) + '.') : '')
        );
      }
      return cleanSentence('Dáng nhà: ' + (sp.houseDesc || '') + '. Gia đạo: ' + (sp.giaDaoLevel || '') + '. Năm Chi thuận: ' + ((sp.goodChis || []).join(', ') || '—') + '; năm kỹ giấy tờ: ' + ((sp.badChis || []).join(', ') || '—') + '.');
    }

    // 6 cung còn lại (Phúc Đức, Phụ Mẫu, Nô Bộc, Thiên Di, Tử Tức, Huynh Đệ)
    if (isPlain) {
      var hl = (sp.highlights && sp.highlights[0]) ? toPlainRealLife(sp.highlights[0]) : toPlainRealLife(sp.a1 || sp.roleDesc);
      return cleanSentence(hl + (sp.a2 ? (' ' + toPlainRealLife(sp.a2)) : ''));
    }
    return cleanSentence(((sp.highlights && sp.highlights[0]) ? (sp.highlights[0] + '. ') : '') + (sp.a2 || sp.roleDesc || ''));
  }

  /* Xây dựng nội dung Luận tính cách & cách ứng xử ở cột phải */
  function buildPersonalityBriefPro(R, c, ev, sig, tptc, bacPhai, isPlain, rawTlBrief) {
    var meta = PALACE_META[c.cungKey] || { plain: c.cungKey };
    var subj = (R.name && R.name !== 'Đương Số' && R.name !== 'Nguyễn Văn A') ? R.name : 'Bạn';
    var sp = (sig && sig.special) ? sig.special : {};

    if (!isPlain) {
      // Ở chế độ Đọc có giải thích về sao: giữ bài luận tính cách chi tiết kèm sao/bộ sao
      if (rawTlBrief) return cleanSentence(rawTlBrief);
      var chinhNames = ev.chinh.length ? ev.chinh.join(' – ') : ('Vô Chính Diệu (mượn ' + ((tptc.opp.chinh || []).join(' – ') || 'đối cung') + ')');
      return cleanSentence(
        subj + ' tại cung ' + c.cungKey + ' (' + chinhNames + ') mang nét ' + (sp.aura || 'điềm đạm, chủ động') + '. ' +
        (tptc.combos[0] ? ('Hội ' + tptc.combos[0].name + ' [' + tptc.combos[0].relation + ']: ' + tptc.combos[0].desc + ' ') : '') +
        (bacPhai.nienSelf.length ? ('Có Sinh Niên ' + bacPhai.nienSelf.join(', ') + ' tạo dấu ấn bẩm sinh rõ nét.') : '')
      );
    }

    // Ở chế độ Đọc suôn: viết trực tiếp tâm lý, cách ứng xử đời thực, không liệt kê tên sao
    var mEv = (ev.chinh && ev.chinh.length) ? ev.chinh : (tptc.opp.chinh || []);
    var traitGood = (sp.goods && sp.goods.length) ? sp.goods.slice(0, 2).join(', ') : 'giữ chữ tín, suy xét thực tế và có trách nhiệm';
    var traitBad = (sp.bads && sp.bads.length) ? sp.bads[0] : 'đôi lúc ôm nhiều suy nghĩ vào lòng';
    var auraTxt = sp.aura || 'điềm đạm và đáng tin cậy';
    var groupBehavior = (sig && sig.thaiTueGroup && sig.thaiTueGroup.desc)
      ? lcFirst(sig.thaiTueGroup.desc)
      : 'chủ động và thực tế';

    var plainRoleByPalace = {
      'Mệnh':       subj + ' toát lên phong thái ' + auraTxt + ', nổi bật với ' + traitGood + '. Trong đời sống hằng ngày, bạn xử lý việc theo hướng ' + groupBehavior + ', có chính kiến rõ ràng trước các quyết định lớn.',
      'Quan Lộc':   'Trong công việc, ' + subj + ' thể hiện rõ sự ' + traitGood + ', làm việc theo hướng ' + groupBehavior + ' và không ngại nhận trách nhiệm khi đã nhận lời.',
      'Tài Bạch':   'Trước chuyện tiền bạc, ' + subj + ' mang tâm thế ' + auraTxt + ', vừa coi trọng giá trị thực tế vừa biết cân nhắc đường dài theo hướng ' + groupBehavior + '.',
      'Phu Thê':    'Trong tình cảm gia đình, ' + subj + ' thể hiện sự ' + traitGood + ', hướng tới mối quan hệ bình đẳng, có trách nhiệm và tôn trọng nhịp riêng của nhau.',
      'Tật Ách':    'Khi đối mặt áp lực, phản ứng tự nhiên của ' + subj + ' mang nét ' + auraTxt + '; bề ngoài giữ vẻ điềm tĩnh nhưng bên trong thường suy nghĩ kỹ nên cần chú ý xả stress đúng lúc.',
      'Phúc Đức':   'Trong đời sống tinh thần, ' + subj + ' là người trọng nghĩa tình, coi trọng sự bình an nội tâm và luôn tìm cách giữ cân bằng giữa bổn phận gia đình với lý tưởng cá nhân.',
      'Phụ Mẫu':    'Với gia đình và bậc đi trước, ' + subj + ' giữ thái độ tôn trọng nguyên tắc nhưng cũng có chính kiến riêng, dễ tiếp thu khi được trao đổi trên tinh thần bình đẳng.',
      'Điền Trạch': 'Trong nếp sống gia đình, ' + subj + ' coi trọng sự ngăn nắp, ổn định lâu dài và luôn muốn tạo dựng một không gian sống an toàn, ấm áp cho người thân.',
      'Nô Bộc':     'Trong giao tiếp xã hội, ' + subj + ' giữ phong thái ' + auraTxt + ', kết giao có chọn lọc và sẵn sàng hỗ trợ cộng sự khi thấy cùng chí hướng.',
      'Thiên Di':   'Khi bước ra môi trường bên ngoài, ' + subj + ' tạo ấn tượng bởi sự ' + auraTxt + ', dễ thích nghi với hoàn cảnh mới và biết giữ chừng mực trong giao tiếp.',
      'Tử Tức':     'Trong vai trò dẫn dắt con cái hoặc cộng sự trẻ, ' + subj + ' vừa có sự quan tâm sâu sắc vừa kỳ vọng sự tự lập, chín chắn.',
      'Huynh Đệ':   'Với anh chị em và người thân cận, ' + subj + ' sống tình cảm, thực tế và sẵn sàng chia sẻ kinh nghiệm khi mọi người cần điểm tựa.'
    };

    var baseP = plainRoleByPalace[c.cungKey] || (subj + ' mang sắc thái ' + auraTxt + ' ở mảng ' + lcFirst(meta.plain) + '.');
    return cleanSentence(baseP + ' Nếu biết tiết chế thói quen ' + traitBad + ', bạn sẽ phát huy trọn vẹn thế mạnh của mình và giữ được sự tin cậy bền vững.');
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
    var specialTags = [];
    if (c.cung && c.cung.indexOf('(Thân)') !== -1) specialTags.push('đồng thời là cung Thân định hình hậu vận');
    if (c.isLaiNhan) specialTags.push('giữ vai trò Lai Nhân Cung gốc nhân duyên');
    if (c.tuan && c.triet) specialTags.push('có Tuần – Triệt đóng nên càng về sau càng vững');
    else if (c.tuan) specialTags.push('có Tuần giữ nhịp chín chắn dần');
    else if (c.triet) specialTags.push('có Triệt tạo bước chuyển hướng ở chặng đầu');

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

    // 4 Bullets Tầng 1 (#pa5-detail-bullets)
    var namPhaiCoreTxt = buildNamPhaiSynthesis(R, c, ev, rich, sig, tptc, isPlain);
    var domainCoreTxt = buildDomainCoreText(R, c, ev, sig, tptc, isPlain);
    var bacPhaiCoreTxt = isPlain ? bacPhai.plainSummary : bacPhai.starSummary;
    var challengeActionBullet = helpers.buildChallengeActionText
      ? helpers.buildChallengeActionText(R, c, ev, rich, sig, tptc, bacPhai, isPlain)
      : '';

    var coreBullets = [
      makeBullet(isPlain ? 'Cục diện & Nền tảng (Nam Phái)' : 'Tam Phương Tứ Chính & Giáp Cung (Nam Phái)', namPhaiCoreTxt),
      makeBullet(isPlain ? ('Đặc trưng mảng ' + meta.plain) : ('Bản chất & Trọng tâm Cung ' + c.cungKey), domainCoreTxt),
      makeBullet(isPlain ? 'Dòng chảy Thể–Dụng & Nhân duyên (Bắc Phái)' : 'Thể–Dụng, Ngã/Tha & Phi Hóa (Bắc Phái)', bacPhaiCoreTxt),
      makeBullet(isPlain ? 'Lưu ý & Hướng đi thực tế' : 'Thử thách cần phòng & Hành động', challengeActionBullet)
    ];

    // Tầng 2: Nhóm A (Nam Phái chuyên sâu & Chuyên đề đời thực) + Nhóm B (Tam Phương, Bộ sao & Bắc Phái)
    var groupAItems = helpers.buildGroupAItems
      ? helpers.buildGroupAItems(R, c, ev, rich, sig, enrichment, tptc, isPlain)
      : [];
    // Đảm bảo Nhóm A luôn có ít nhất 2-3 mục sắc nét, bao gồm Tam Phương Tứ Chính & Giáp cung
    var giapSummaryTxt = '';
    var allGiapItems = tptc.giap.good.concat(tptc.giap.bad);
    if (allGiapItems.length) {
      giapSummaryTxt = allGiapItems.map(function (g) { return isPlain ? g.plain : g.stars; }).join('; ') + '.';
    } else {
      giapSummaryTxt = isPlain
        ? 'Hai mảng liền kề giữ thế bình hòa, không tạo sức ép kẹp chặt bất thường lên mảng này.'
        : ('Hai cung kẹp bên (' + tptc.giap.prevCell.cungKey + ' & ' + tptc.giap.nextCell.cungKey + ') không hình thành cặp sát/cát giáp đặc biệt, giữ thế bình hòa.');
    }
    groupAItems.push(makeBullet(
      isPlain ? 'Hoàn cảnh xung quanh & Hỗ trợ bốn phía' : 'Phân tích Tam Phương Tứ Chính & Giáp Cung',
      cleanSentence(
        (isPlain
          ? namPhaiCoreTxt + ' ' + giapSummaryTxt
          : 'Bản cung ' + c.cungKey + ' [' + c.chi + '] hội Tam hợp ' + tptc.th1.cungKey + ' – ' + tptc.th2.cungKey + ' và Xung chiếu ' + opp.cungKey + '. ' + giapSummaryTxt)
      )
    ));

    // Nhóm B: Tinh hoa Bắc Phái (Phi Tinh Lương Phái + Khâm Thiên Tứ Hóa) + Bộ sao & Độ sáng
    var phiTinhHtml = '<span>' + escHtml(isPlain ? bacPhai.plainSummary : bacPhai.starSummary) + '</span>' +
      '<div class="pa5-tech-toggle-wrap">' +
        '<button type="button" class="pa5-tech-toggle-btn" data-pa5-tech-toggle="1" aria-expanded="false">Xem kỹ thuật</button>' +
        '<div class="pa5-tech-box" hidden>' + escHtml(bacPhai.phiTinhTech) + '</div>' +
      '</div>';

    var ktLines = [];
    if (isPlain) {
      ktLines.push(bacPhai.role.nga
        ? 'Mảng này nằm trong nhóm quyền tự chủ cá nhân — kết quả phụ thuộc phần lớn vào lựa chọn và kỷ luật của bạn.'
        : 'Mảng này thuộc nhóm tương tác với người khác và ngoại cảnh — kết quả cần sự dung hòa khéo léo hai chiều.');
    } else {
      ktLines.push(bacPhai.role.nga
        ? ('Ngã cung (' + bacPhai.role.note + ').')
        : ('Tha cung (' + bacPhai.role.note + ').'));
    }
    if (bacPhai.nienSelf.length) {
      var ktS672 = SACH672_BY_PALACE[c.cungKey] || {};
      ktLines.push(bacPhai.nienSelf.map(function (h) {
        var entry = ktS672[h];
        return entry ? (isPlain ? entry.plain : entry.stars) : h;
      }).join(' '));
    }
    if (bacPhai.tuHoaSelf.length || bacPhai.huongTam.length) {
      ktLines.push(isPlain
        ? 'Cách tự điều chỉnh thực tế: ' + (bacPhai.tuHoaSelf.length ? 'bạn tự chủ động xoay chuyển theo tâm lý bên trong' : 'chịu kéo lực từ mảng đối diện') + '.'
        : ('Tự Hóa / Hướng Tâm: ' +
          bacPhai.tuHoaSelf.map(function (t) { return 'Tự ' + t.type + ' (' + t.star + ')'; }).concat(
            bacPhai.huongTam.map(function (t) { return 'Hướng tâm ' + t.type + ' từ ' + opp.cungKey + ' (' + t.star + ')'; })
          ).join(', ') + '.')
      );
    }
    if (c.isLaiNhan) {
      ktLines.push('Lai Nhân Cung tọa tại ' + c.cungKey + ' — điểm gốc quy tụ nhân duyên và nghiệp lực trọng tâm toàn lá số.');
    }

    var groupBItems = [];
    if (helpers.buildCombosCardBullet) {
      var comboBullet = helpers.buildCombosCardBullet(R, c, tptc, isPlain);
      if (comboBullet) groupBItems.push(comboBullet);
    }
    groupBItems.push(makeRichBullet('Phi Tinh Lương Phái — Ngã/Tha & Mạch Phi Hóa', phiTinhHtml, false));
    groupBItems.push(makeBullet('Khâm Thiên Tứ Hóa — Thể Dụng & Lập Cực', cleanSentence(ktLines.join(' '))));
    if (helpers.buildTuHoaBrightnessBullet) {
      groupBItems.push(helpers.buildTuHoaBrightnessBullet(R, c, ev, sig, tptc, isPlain));
    }

    var deepGroups = [
      {
        title: isPlain
          ? ('Nhóm A — Chuyên đề Đời thực & Cục diện Cung ' + c.cungKey)
          : ('Nhóm A — Chuyên đề Nam Phái, Tam Phương Tứ Chính & Giáp Cung ' + c.cungKey),
        items: groupAItems
      },
      {
        title: isPlain
          ? 'Nhóm B — Dòng chảy Nhân duyên & Tinh hoa Bắc Phái'
          : 'Nhóm B — Bộ sao Hội Tụ, Phi Tinh Lương Phái & Khâm Thiên Tứ Hóa',
        items: groupBItems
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
