/* ============================================================================
 * NAM PHÁI MỚI — HỢP NHẤT (TỬ VI NAM PHÁI · BỬU ĐÌNH · TỬ VI HIỆN ĐẠI)
 * Chưng cất từ Nam Phái (Thái Thứ Lang, 100h Nam Phái, Sơ đồ Gốc, Cổ kiếm Can–Chi,
 * 9 Sao Lưu & Tam Tài), Tử Vi Ứng Dụng Bửu Đình & Tử Vi Hiện Đại.
 * Cung cấp API chuẩn cho panel #tv-namphai-moi-panel trên trang chủ.
 * ============================================================================ */
(function () {
  'use strict';
  if (typeof window !== 'undefined' && window.__VQV_NAM_PHAI_MOI) return;

  const MOD12 = n => ((n % 12) + 12) % 12;
  const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const NHI_HOP_IDX = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2]; // Tý-Sửu, Dần-Hợi, Mão-Tuất, Thìn-Dậu, Tỵ-Thân, Ngọ-Mùi
  const SO_DO_GOC = ['Mệnh', 'Thiên Di', 'Tài Bạch', 'Quan Lộc', 'Tật Ách', 'Phúc Đức'];
  const HN = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];
  const TH_PHO = [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
    ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
    ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
    ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
    ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
    ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
    ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
    ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
    ['Thiên Lương', 'Tử Vi', 'Tả Phụ', 'Vũ Khúc'],
    ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang']
  ];

  // Độ sáng 14 chính tinh (0:Hãm .. 4:Miếu) đồng bộ với động cơ an sao lá số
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
  const BR_LBL = ['Hãm địa', 'Bình hòa', 'Đắc địa', 'Vượng địa', 'Miếu địa'];

  const TRANG_SINH_DESC = {
    'Trường Sinh': 'nền sinh sôi bền bỉ, dồi dào sức bật và phục hồi tốt',
    'Mộc Dục': 'ưa đổi mới, học nhanh nhưng dễ dao động ban đầu',
    'Quan Đới': 'khí thế cầu tiến, trọng danh dự và chuẩn mực',
    'Lâm Quan': 'sung sức, tự chủ, lập uy tín bằng thực lực',
    'Đế Vượng': 'khí lực cực thịnh, bản lĩnh gánh vác lớn',
    'Suy': 'điềm tĩnh, thận trọng, thích làm chắc hơn phô trương',
    'Bệnh': 'nhạy cảm với hoàn cảnh, suy xét nội tâm sâu sắc',
    'Tử': 'chiều sâu tĩnh tại, hợp chuyên môn nghiên cứu kín kẽ',
    'Mộ': 'giữ của kín đáo, tích lũy nguồn lực bền lâu',
    'Tuyệt': 'dễ khép lối cũ để tái cấu trúc lại từ đầu',
    'Thai': 'giàu ý tưởng khởi phát, nhiều dự định mới mẻ',
    'Dưỡng': 'ôn hòa, tích tụ âm thầm và bền bỉ từ bên trong'
  };

  const TRAIT_CORE = {
    'Tử Vi': 'tự trọng, tầm nhìn bao quát, tố chất chữ CHỦ định đoạt và gánh vác',
    'Thiên Cơ': 'nhanh nhạy, tư duy phân tích đa kịch bản, giỏi mưu lược nhưng hay lo xa',
    'Thái Dương': 'quang minh, hào sảng, nhiệt tâm gánh vác việc chung và trọng danh dự',
    'Vũ Khúc': 'cương nghị, thực tế, trọng kỷ luật giải quyết việc dứt khoát và quản trị tiền bạc',
    'Thiên Đồng': 'hiền hòa, dễ thích nghi, giàu lòng trắc ẩn và có khả năng hóa giải xung đột',
    'Liêm Trinh': 'nguyên tắc kỷ cương, liêm khiết, nội tâm sâu và bền bỉ theo đuổi dài lâu',
    'Thiên Phủ': 'điềm đạm, vững chãi như kho tàng, trọng chữ tín và che chở gia đạo',
    'Thái Âm': 'tinh tế, kín đáo quan sát, nội tâm sâu sắc và giàu trực giác thẩm mỹ',
    'Tham Lang': 'đa tài, giàu khát vọng, quảng giao và nhạy bén với cơ hội thị trường',
    'Cự Môn': 'sắc sảo, tư duy phản biện sâu, giỏi biện luận và đào tới gốc rễ vấn đề',
    'Thiên Tướng': 'nghĩa hiệp, chu đáo, trọng lễ nghĩa và giỏi hàn gắn kết nối các bên',
    'Thiên Lương': 'chín chắn, nhân hậu, trọng đạo lý và đóng vai trò cố vấn che chở',
    'Thất Sát': 'độc lập, quyết liệt, bản lĩnh thực chiến và dám mở đường mới',
    'Phá Quân': 'táo bạo, tiên phong tháo gỡ cái cũ lỗi thời để tái cấu trúc từ gốc'
  };

  // Tâm thức cốt lõi vs điểm mù tâm lý (Tử Vi Hiện Đại + Bửu Đình)
  const TRAIT_BLIND = {
    'Tử Vi': ['giữ trọn uy tín lãnh đạo, bao bọc người dưới và điều phối toàn cục', 'xu hướng tự cô lập và ôm hết phần khó vào mình vì ngại mất thể diện'],
    'Thiên Cơ': ['xoay chuyển chiến lược linh hoạt, nắm bắt thời cơ rất nhanh', 'tâm lý suy tính quá mức dễ gây mất ngủ hoặc đổi kế hoạch giữa chừng'],
    'Thái Dương': ['nhiệt thành, minh bạch, truyền cảm hứng rộng rãi cho tập thể', 'tình trạng cho nhiều nhận ít, dễ lao tâm gánh việc thay cho người khác'],
    'Vũ Khúc': ['dứt khoát từng chặng, quản trị tài sản và kỷ luật thực thi chuẩn xác', 'sự khô khan, nguyên tắc cứng nhắc dễ làm quan hệ tình cảm xa cách'],
    'Thiên Đồng': ['khoan dung, hòa đồng và biết chuyển hóa áp lực thành hòa khí chung', 'tính trì hoãn quyết định hoặc cả nể nhận phần thiệt về mình'],
    'Liêm Trinh': ['giữ kỷ cương chuẩn mực, kiên trì bền bỉ trên đường dài', 'sự giằng xé nội tâm giữa lý trí kỷ luật và cảm xúc cá nhân'],
    'Thiên Phủ': ['vững chãi như kho tàng, ưu tiên an toàn và tích lũy dài hạn', 'tâm lý bảo thủ quá mức hoặc ngại mở lòng đón cơ hội mới'],
    'Thái Âm': ['trực giác tinh tế, kín đáo giữ của và khéo thu vén hậu phương', 'thói quen giấu ưu tư, tự suy diễn vào ban đêm gây mệt mỏi tinh thần'],
    'Tham Lang': ['đa tài, giàu khát vọng và nhạy bén nắm bắt thị hiếu mới', 'sự phân tán mục tiêu và dễ chán nản khi công việc lặp lại'],
    'Cự Môn': ['lập luận sắc sảo, thuyết phục và giữ vững chữ tín', 'lời nói dễ sắc cạnh, đa nghi và chuốc thị phi không đáng'],
    'Thiên Tướng': ['đoan chính, nghĩa hiệp và giữ cân bằng lợi ích giữa các bên', 'tình trạng tiến thoái lưỡng nan vì quá giữ thể diện cho người khác'],
    'Thiên Lương': ['điềm đạm, cố vấn thấu đáo và có duyên gặp may thoát hiểm', 'tính cứng nhắc đạo lý hoặc tự ôm nỗi lo thay cho cả gia đình'],
    'Thất Sát': ['gan góc thực chiến, càng gặp bài toán khó càng phát huy bản lĩnh', 'sự đơn độc và phản ứng trực diện gây căng thẳng trong quan hệ'],
    'Phá Quân': ['cải tổ mạnh mẽ, dứt khoát bỏ cái lỗi thời để lập chuẩn mới', 'xu hướng đập bỏ quá nhanh trước khi kịp dựng nền tảng thay thế']
  };

  const JOB_MODERN = {
    'Tử Vi': 'quản trị điều hành, chiến lược tổ chức, chuyên gia cao cấp, lãnh đạo dự án',
    'Thiên Cơ': 'hoạch định chiến lược, công nghệ thông tin, cơ khí – tự động hóa, tư vấn phân tích',
    'Thái Dương': 'truyền thông, ngoại giao, giáo dục, thương mại quốc tế, năng lượng, quản lý công',
    'Vũ Khúc': 'tài chính – ngân hàng, kế toán – kiểm toán, bảo hiểm, đầu tư, gia công chính xác',
    'Thiên Đồng': 'dịch vụ khách hàng, ẩm thực, du lịch, truyền thông trải nghiệm, công tác xã hội',
    'Liêm Trinh': 'pháp chế – thanh tra, kiểm soát rủi ro, điện – điện tử, nghệ thuật – thẩm mỹ',
    'Thiên Phủ': 'bất động sản, quản lý quỹ – kho vận, tài chính doanh nghiệp, chuỗi bán lẻ',
    'Thái Âm': 'bất động sản, kiến trúc – nội thất, quản trị tài sản cá nhân, nghệ thuật – làm đẹp',
    'Tham Lang': 'kinh doanh – môi giới, tiếp thị, giải trí, ẩm thực, kết nối đối tác đa ngành',
    'Cự Môn': 'luật, giảng dạy, báo chí – biên tập, quan hệ công chúng, nghiên cứu chuyên sâu',
    'Thiên Tướng': 'điều phối nhân sự, trợ lý điều hành, ngoại giao, y dược, dịch vụ cao cấp',
    'Thiên Lương': 'y – dược, giáo dục, kiểm toán, bảo hiểm, tư vấn pháp lý và thiện nguyện',
    'Thất Sát': 'an ninh – kỷ luật, y khoa ngoại – kỹ thuật nặng, khai phá thị trường, xử lý khủng hoảng',
    'Phá Quân': 'xây dựng – cải tạo, xuất nhập khẩu, vận tải, tái cấu trúc doanh nghiệp, đổi mới sản phẩm'
  };

  const WEALTH_SRC = {
    'Tử Vi': 'thu nhập gắn với vị thế điều hành, uy tín chuyên môn và nguồn lực tổ chức',
    'Thiên Cơ': 'kiếm tiền bằng tri thức, công nghệ, hoạch định kế hoạch và giải pháp tư vấn',
    'Thái Dương': 'tạo tài lộc qua danh tiếng, đối ngoại, thương hiệu cá nhân và sự xông xáo',
    'Vũ Khúc': 'tích lũy bền từ tài chính, quản trị dòng tiền chặt và năng lực thực thi dứt khoát',
    'Thiên Đồng': 'thu nhập từ dịch vụ, sự kết nối cộng đồng và môi trường ổn định lâu dài',
    'Liêm Trinh': 'tài lộc gắn với kỷ cương pháp chế, quan hệ đối tác và nghề giữ uy tín dài hạn',
    'Thiên Phủ': 'khả năng giữ kho và tích sản vững chắc, ưu tiên bảo toàn vốn gốc',
    'Thái Âm': 'tích lũy âm thầm, có duyên với bất động sản, thiết kế và tài sản sinh lời dài hạn',
    'Tham Lang': 'đa dạng nguồn thu, nhạy với thương mại, giải trí và cơ hội thị trường mới',
    'Cự Môn': 'tạo thu nhập bằng năng lực ngôn ngữ, lập luận, giảng dạy và chữ tín thương mại',
    'Thiên Tướng': 'nguồn thu ổn định qua hợp tác uy tín, đại diện thương hiệu và điều phối dịch vụ',
    'Thiên Lương': 'tài lộc bền nhờ chuyên môn y – giáo – kiểm toán và sự tín nhiệm lâu năm',
    'Thất Sát': 'bứt phá tài chính bằng bản lĩnh tự lập và giải quyết bài toán khó ít người làm',
    'Phá Quân': 'dòng tiền luân chuyển mạnh, hợp mô hình đổi mới – cải tạo kèm quỹ dự phòng kỷ luật'
  };

  const HEALTH_BODY = {
    'Tử Vi': 'quả tim, cột sống, tỳ vị và huyết áp khi chịu áp lực cao',
    'Thiên Cơ': 'hệ thần kinh trung ương, giấc ngủ, gan mật và gân cốt tay chân',
    'Thái Dương': 'đôi mắt (thị giác), vùng đầu, tim mạch và huyết áp',
    'Vũ Khúc': 'phổi, phế quản, xương khớp và nguy cơ chấn thương cắt mổ',
    'Thiên Đồng': 'dạ dày, hệ tiêu hóa, thận – bàng quang và chuyển hóa',
    'Liêm Trinh': 'hệ tuần hoàn mao mạch, máu huyết, tim và viêm nhiễm kéo dài',
    'Thiên Phủ': 'dạ dày, tỳ vị, khoang bụng và cân bằng dinh dưỡng',
    'Thái Âm': 'thận, bàng quang, mắt phải, thính giác, nội tiết tố và giấc ngủ',
    'Tham Lang': 'gan, mật, hệ bài tiết, nội tiết và nhịp sinh hoạt điều độ',
    'Cự Môn': 'miệng, họng, thực quản, răng lợi và dạ dày',
    'Thiên Tướng': 'da mặt, diện mạo, bàng quang và vùng lưng thận',
    'Thiên Lương': 'vùng đầu, sống lưng, tỳ vị và hệ miễn dịch tự nhiên',
    'Thất Sát': 'phổi, hô hấp, xương cốt và an toàn va chạm cơ học',
    'Phá Quân': 'đại tràng, bàng quang, tiết niệu và an toàn vận động'
  };

  const DIEN_HOUSE = {
    'Tử Vi': 'nhà cửa khang trang, vị trí cao ráo, có nền tảng điền sản tốt',
    'Thiên Cơ': 'chỗ ở hay được sắp xếp, ngăn sửa công năng gọn gàng theo nhịp việc',
    'Thái Dương': 'không gian sống nhiều ánh sáng tự nhiên, mặt tiền thoáng rộng',
    'Vũ Khúc': 'nhà cửa ngăn nắp, kết cấu chắc chắn, tích lũy bằng tiền thật',
    'Thiên Đồng': 'không gian yên tĩnh, gần công viên hoặc khu dân cư thân thiện',
    'Liêm Trinh': 'cần chú ý hệ thống điện, phòng cháy và hồ sơ sở hữu minh bạch',
    'Thiên Phủ': 'kho điền sản vững chãi, giữ đất giữ nhà bền theo thời gian',
    'Thái Âm': 'nhà ở thanh nhã, mát mẻ, có duyên tích lũy bất động sản dài hạn',
    'Tham Lang': 'gần khu thương mại dịch vụ sầm uất, dễ luân chuyển chỗ ở hay đầu tư',
    'Cự Môn': 'cửa cổng nhiều lớp, cần soi kỹ ranh giới đất và hợp đồng mua bán',
    'Thiên Tướng': 'nhà cửa chỉnh chu đối xứng, khu dân cư có trật tự nề nếp',
    'Thiên Lương': 'có duyên nhà đất gia tộc để lại hoặc khu ở lâu đời yên ấm',
    'Thất Sát': 'chỗ ở độc lập, gần trục giao thông lớn, giao dịch mua bán dứt khoát',
    'Phá Quân': 'hợp nhà đã cải tạo mới hoặc mua đất sửa sang nâng cấp giá trị'
  };

  const DIEN_SHAPE = {
    'Tử Vi': 'thế nhà cao ráo bề thế, kín đáo, ít ồn ào',
    'Thiên Cơ': 'bố cục nhiều phòng nhỏ hoặc hay ngăn sửa công năng theo nhu cầu',
    'Thái Dương': 'nhiều cửa sổ đón nắng, mặt tiền thoáng rộng',
    'Vũ Khúc': 'kết cấu chắc, gần khu kỹ thuật, kim khí hoặc hạ tầng đang thi công',
    'Thiên Đồng': 'không gian yên ả, gần công viên, hàng quán thân thiện',
    'Liêm Trinh': 'kiến trúc hiện đại nhiều thiết bị điện tử, gần cơ quan công quyền',
    'Thiên Phủ': 'khuôn đất vuông vắn rộng rãi, có kho chứa hoặc sân thoáng',
    'Thái Âm': 'tĩnh lặng, gần cây xanh hoặc mặt nước, nội thất thanh lịch',
    'Tham Lang': 'gần chợ, khu dịch vụ, giải trí hoặc tuyến phố sầm uất',
    'Cự Môn': 'cửa cổng lớn hoặc nhiều lớp cửa; nếu hãm dễ gần ngõ sâu cần thông thoáng',
    'Thiên Tướng': 'mặt ngoài chỉnh chu, đối xứng, khu dân cư có trật tự',
    'Thiên Lương': 'nhà lâu năm, gần trường học, bệnh viện hoặc khu ở ổn định',
    'Thất Sát': 'vị trí độc lập, gần trục giao thông lớn, mua bán dứt khoát',
    'Phá Quân': 'thường sửa chữa nâng cấp từ nhà cũ hoặc ở khu đang chỉnh trang đô thị'
  };

  const LOVE_STYLE = {
    'Tử Vi': 'bạn đời tự trọng, có vị thế và chính kiến rõ ràng',
    'Thiên Cơ': 'bạn đời thông minh, tinh tế, hay suy tính và thích trao đổi',
    'Thái Dương': 'bạn đời cởi mở, nhiệt tình, hay gánh vác việc chung ngoài xã hội',
    'Vũ Khúc': 'bạn đời thực tế, thẳng thắn, chăm lo tài chính hơn lời ngọt ngào',
    'Thiên Đồng': 'bạn đời hiền hòa, dễ chịu, coi trọng không khí ấm êm',
    'Liêm Trinh': 'tình cảm sâu đậm, nguyên tắc cao, cần giữ sự tin cậy minh bạch',
    'Thiên Phủ': 'bạn đời điềm đạm, chu toàn nề nếp và ổn định kinh tế gia đình',
    'Thái Âm': 'bạn đời dịu dàng, giàu cảm xúc và tinh tế trong chăm sóc',
    'Tham Lang': 'bạn đời đa tài, giao tiếp khéo, thu hút nên cần giữ ranh giới rõ',
    'Cự Môn': 'bạn đời sắc sảo, thẳng lời, cần lắng nghe để tránh tranh luận kéo dài',
    'Thiên Tướng': 'bạn đời đoan chính, chu đáo, trọng nghĩa tình và giữ chữ tín',
    'Thiên Lương': 'bạn đời chín chắn, biết nhường nhịn và che chở cho gia đình',
    'Thất Sát': 'bạn đời bản lĩnh, độc lập, phù hợp kết hôn khi cả hai đã trưởng thành',
    'Phá Quân': 'bạn đời cá tính mạnh, ưa đổi mới, cần không gian tôn trọng lẫn nhau'
  };

  // Bản đồ Tạng Phủ theo Địa Chi Nam Phái & Lớp cơ thể theo Thiên Can
  const CHI_ORGAN = {
    'Tý': 'Mật & hệ bài tiết', 'Sửu': 'Gan & tỳ vị', 'Dần': 'Phổi & hô hấp', 'Mão': 'Đại tràng & gân cốt',
    'Thìn': 'Dạ dày & tỳ thổ', 'Tỵ': 'Vị (tiêu hóa trên) & tuần hoàn', 'Ngọ': 'Tim & huyết áp', 'Mùi': 'Ruột non & tỳ vị',
    'Thân': 'Bàng quang & phế khí', 'Dậu': 'Thận & nội tiết', 'Tuất': 'Màng bao tim & tiêu hóa', 'Hợi': 'Tam tiêu & thận thủy'
  };
  const CAN_LAYER = {
    'Giáp': 'Kinh mạch & Khí', 'Ất': 'Kinh mạch & Khí',
    'Bính': 'Thần kinh & Thần', 'Đinh': 'Thần kinh & Thần',
    'Mậu': 'Da thịt & Cơ nhục', 'Kỷ': 'Da thịt & Cơ nhục',
    'Canh': 'Xương cốt & Răng', 'Tân': 'Xương cốt & Răng',
    'Nhâm': 'Huyết dịch & Tuần hoàn', 'Quý': 'Huyết dịch & Tuần hoàn'
  };

  const CAN_HANH = {
    'Giáp': 5, 'Ất': 5, 'Bính': 3, 'Đinh': 3, 'Mậu': 4, 'Kỷ': 4,
    'Canh': 1, 'Tân': 1, 'Nhâm': 2, 'Quý': 2
  };
  const CHI_HANH = {
    'Tý': 2, 'Hợi': 2, 'Dần': 5, 'Mão': 5, 'Tỵ': 3, 'Ngọ': 3,
    'Thân': 1, 'Dậu': 1, 'Thìn': 4, 'Tuất': 4, 'Sửu': 4, 'Mùi': 4
  };
  const HANH_NAME = { 1: 'Kim', 2: 'Thủy', 3: 'Hỏa', 4: 'Thổ', 5: 'Mộc' };
  const HANH_ID_BY_TEN = { 'Kim': 1, 'Thủy': 2, 'Hỏa': 3, 'Thổ': 4, 'Mộc': 5 };
  const SINH_MAP = { 1: 2, 2: 5, 5: 3, 3: 4, 4: 1 }; // a sinh b
  const KHAC_MAP = { 1: 5, 5: 4, 4: 2, 2: 3, 3: 1 }; // a khắc b

  const CUC_THAN_AGE = {
    'Thủy nhị cục': 22, 'Mộc tam cục': 23, 'Kim tứ cục': 24, 'Thổ ngũ cục': 25, 'Hỏa lục cục': 26
  };

  const NAM_TINH = ['Tử Vi', 'Thái Dương', 'Thất Sát', 'Liêm Trinh', 'Thiên Tướng', 'Vũ Khúc', 'Phá Quân', 'Thiên Lương', 'Cự Môn'];
  const NU_TINH = ['Thái Âm', 'Thiên Cơ', 'Thiên Đồng', 'Thiên Phủ', 'Tham Lang'];
  const TU_DUC = ['Thiên Đức', 'Nguyệt Đức', 'Long Đức', 'Phúc Đức'];

  const CAT_6 = ['Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt'];
  const SAT_6 = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
  const SAT_7 = SAT_6.concat(['Thiên Hình']);
  const CAT_ALL = CAT_6.concat(['Lộc Tồn', 'Thiên Mã', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Thiên Quan', 'Thiên Phúc', 'Long Trì', 'Phượng Các', 'Tam Thai', 'Bát Tọa', 'Thai Phụ', 'Phong Cáo', 'Quốc Ấn']);
  const SAT_ALL = SAT_6.concat(['Thiên Không', 'Thiên Hình', 'Hóa Kỵ', 'Đại Hao', 'Tiểu Hao']);
  const TU_STARS = ['Lộc Tồn', 'Hóa Lộc', 'Thiên Phủ', 'Vũ Khúc', 'Thái Âm'];
  const TAN_STARS = ['Đại Hao', 'Tiểu Hao', 'Địa Không', 'Địa Kiếp', 'Thiên Không', 'Hóa Kỵ'];
  const NE_TUAN_TRIET = ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Thái Dương', 'Thái Âm', 'Thiên Lương', 'Lộc Tồn', 'Tam Thai', 'Bát Tọa', 'Thiên Mã', 'Đại Hao', 'Tiểu Hao', 'Tướng Quân', 'Quốc Ấn', 'Đào Hoa'];

  // 12 sao Vòng Bác Sĩ chia 4 cụm Tam Hợp (Bửu Đình)
  const BAC_SI_INFO = {
    'Bác Sĩ': { group: 'Tồn–Tướng–Phù', note: 'học thức, đôn hậu, y thuật và khả năng hóa giải' },
    'Lực Sĩ': { group: 'Lực–Tấu–Đại', note: 'nỗ lực thực hành bền bỉ, gánh vác việc lớn' },
    'Thanh Long': { group: 'Phi–Phục–Thanh', note: 'hanh thông, phát ngôn truyền cảm, chuyển nguy thành an' },
    'Tiểu Hao': { group: 'Tiểu–Hỉ–Phủ', note: 'tính toán chi tiết nhỏ, xoay vòng tiểu ngạch' },
    'Tướng Quân': { group: 'Tồn–Tướng–Phù', note: 'uy phong thực quyền, dám dẫn đầu chịu trách nhiệm' },
    'Tấu Thư': { group: 'Lực–Tấu–Đại', note: 'văn bản khéo léo, đơn từ thuyết phục và bằng sắc' },
    'Phi Liêm': { group: 'Phi–Phục–Thanh', note: 'tốc độ nhanh, san sẻ lợi ích, chớp cơ hội' },
    'Hỷ Thần': { group: 'Tiểu–Hỉ–Phủ', note: 'tin vui, giao lưu cởi mở và giải tỏa áp lực' },
    'Bệnh Phù': { group: 'Tồn–Tướng–Phù', note: 'lời nhắc giữ sức khỏe và cân đối nhịp lao động' },
    'Đại Hao': { group: 'Lực–Tấu–Đại', note: 'luân chuyển dòng vốn lớn, đổi mới quy mô' },
    'Phục Binh': { group: 'Phi–Phục–Thanh', note: 'kín kẽ phòng thủ, cần rạch ròi cam kết tránh ẩn ý' },
    'Quan Phù': { group: 'Tiểu–Hỉ–Phủ', note: 'chuẩn mực quy chế, giấy tờ và ranh giới pháp lý' }
  };

  // Bảng 28 sao đối chiếu bộ phận cơ thể trọng yếu (Bửu Đình)
  const BD_28_ORGAN = {
    'Thái Dương': 'đôi mắt, não và tim mạch',
    'Thái Âm': 'thận, nội tiết và tuần hoàn',
    'Thiên Đồng': 'dạ dày, ruột và tiêu hóa',
    'Cự Môn': 'miệng, họng và thực quản',
    'Tử Vi': 'quả tim, cột sống và thần kinh trung khu',
    'Vũ Khúc': 'phổi, xương cốt và vết cắt mổ',
    'Liêm Trinh': 'mao mạch, máu huyết và chứng viêm kéo dài',
    'Thiên Phủ': 'tỳ vị, dạ dày và khoang bụng',
    'Thiên Tướng': 'da mặt và bàng quang',
    'Thất Sát': 'xương cốt, phổi và thương tích',
    'Phá Quân': 'đại tràng, bàng quang và vùng chậu',
    'Tham Lang': 'gan, mật và tuyến sinh dục',
    'Thiên Cơ': 'thần kinh, gân cốt tứ chi và giấc ngủ',
    'Thiên Lương': 'vùng đầu, sống lưng và miễn dịch',
    'Kình Dương': 'xương nhọn, vết cắt hở và sỏi',
    'Đà La': 'tai, màng nhĩ và bệnh mãn tính kéo dài',
    'Hỏa Tinh': 'nhiệt độ cơ thể, tim mạch và huyết áp',
    'Linh Tinh': 'thần kinh thực vật và giấc ngủ',
    'Địa Không': 'não bộ và choáng váng hư nhược',
    'Địa Kiếp': 'viêm nhiễm sâu và biến cố bất ngờ',
    'Hóa Kỵ': 'khí huyết ứ trệ và dị ứng',
    'Thiên Hình': 'vết sẹo phẫu thuật và dao kéo',
    'Bệnh Phù': 'sức đề kháng suy giảm và ốm vặt',
    'Thiên Y': 'sức phục hồi và gặp thầy thuốc hợp',
    'Hồng Loan': 'máu huyết và tĩnh mạch',
    'Bạch Hổ': 'xương cốt, răng và tai nạn giao thông',
    'Thiên Mã': 'chân tay, khớp gối và dây chằng',
    'Phi Liêm': 'lông tóc và đường hô hấp trên'
  };

  // Ý nghĩa thực tế cô đọng cho mọi bàng tinh để cả 2 chế độ đọc đều rõ ràng
  const STAR_NOTE = {
    'Tả Phụ': 'có cộng sự đồng hành',
    'Hữu Bật': 'có người âm thầm hỗ trợ',
    'Văn Xương': 'tư duy mạch lạc, trọng văn bản',
    'Văn Khúc': 'khéo ăn nói, giàu thẩm mỹ',
    'Thiên Khôi': 'quý nhân bề trên nâng đỡ',
    'Thiên Việt': 'quý nhân mở lối lúc khó',
    'Lộc Tồn': 'giữ của chắc, tích lũy bền',
    'Thiên Mã': 'năng động mở rộng giao thương',
    'Ân Quang': 'trọng ân nghĩa, hay gặp may',
    'Thiên Quý': 'nhân hậu, được người tin cậy',
    'Thiên Quan': 'trách nhiệm, được giao trọng trách',
    'Thiên Phúc': 'thiện lương, có phúc che chở',
    'Long Trì': 'gu thẩm mỹ, nếp sống chỉn chu',
    'Phượng Các': 'thanh lịch, giữ uy tín hình ảnh',
    'Tam Thai': 'bài bản, phong thái đĩnh đạc',
    'Bát Tọa': 'vững vàng, giữ vị thế ổn định',
    'Thai Phụ': 'được ghi nhận bằng danh hiệu',
    'Phong Cáo': 'thuận chứng chỉ và thăng tiến',
    'Quốc Ấn': 'nắm quyền ký duyệt, uy tín cao',
    'Hóa Lộc': 'khơi mở cơ hội và nguồn lợi',
    'Hóa Quyền': 'tự chủ quyết đoán, uy tín mạnh',
    'Hóa Khoa': 'sáng trí, giải họa êm đẹp',
    'Kình Dương': 'quyết liệt cạnh tranh nhưng dễ nóng',
    'Đà La': 'kiên trì nhưng hay trăn trở kéo dài',
    'Hỏa Tinh': 'nhiệt huyết nhanh, tránh vội vàng',
    'Linh Tinh': 'nhạy bén sâu, dễ căng thẳng ngầm',
    'Địa Không': 'ý tưởng đột phá, tránh viển vông',
    'Địa Kiếp': 'dám làm lớn nhưng dễ biến động',
    'Thiên Không': 'biết buông đúng lúc tránh rủi ro',
    'Thiên Hình': 'kỷ luật nghiêm, trọng pháp lý',
    'Hóa Kỵ': 'chuyên sâu nhưng dễ lo âu, thị phi',
    'Đại Hao': 'xoay vòng vốn mạnh, chi tiêu lớn',
    'Tiểu Hao': 'hay chi lặt vặt, cần giữ ngân sách',
    'Đào Hoa': 'có sức hút và duyên giao tiếp',
    'Hồng Loan': 'tinh tế, thuận kết nối nhân duyên',
    'Thiên Hỷ': 'cởi mở vui vẻ, hay đón tin mừng',
    'Thiên Diêu': 'nhạy cảm xúc, cần giữ ranh giới',
    'Cô Thần': 'ưa độc lập nhưng dễ khép lòng',
    'Quả Tú': 'kỹ tính, đề cao sự an toàn',
    'Kiếp Sát': 'xử lý nhanh nhưng tránh va chạm',
    'Bệnh Phù': 'nhắc giữ sức bền và nghỉ ngơi',
    'Thiên Y': 'có duyên gặp thầy thuốc hợp',
    'Thiên Thọ': 'sức bền dẻo dai, hậu vận điềm tĩnh',
    'Thiên Giải': 'tháo gỡ rắc rối kịp thời',
    'Địa Giải': 'giảm nhẹ áp lực môi trường',
    'Giải Thần': 'khéo hóa giải hiểu lầm',
    'Thiên Đức': 'thiện tâm nên hay được che chở',
    'Nguyệt Đức': 'hòa nhã, giữ ấm êm gia đạo',
    'Long Đức': 'nhẫn nại giữ đức, càng sau càng thuận',
    'Phúc Đức': 'phúc hậu giúp giữ hòa khí bền',
    'Đường Phù': 'có duyên mặt bằng, giấy tờ nhà đất',
    'Phục Binh': 'cẩn trọng ngầm, rạch ròi cam kết',
    'Lưu Hà': 'nói năng mềm mại, cẩn thận sông nước',
    'Phi Liêm': 'triển khai nhanh, tránh hấp tấp',
    'Tang Môn': 'hay lo xa trước biến động',
    'Bạch Hổ': 'rắn rỏi chịu áp lực, cần mềm lời',
    'Quan Phù': 'chú trọng quy chế, hồ sơ pháp lý',
    'Quan Phủ': 'nguyên tắc công minh, rõ thủ tục',
    'Thái Tuế': 'chính trực, giữ vững lập trường',
    'Tuế Phá': 'thẳng thắn phản biện, tự lập',
    'Điếu Khách': 'khéo giao lưu, kiểm soát chi tiêu',
    'Tử Vi': 'chủ động điều phối, giữ uy tín',
    'Thiên Cơ': 'tư duy linh hoạt, mưu lược',
    'Thái Dương': 'quang minh, nhiệt tâm gánh vác',
    'Vũ Khúc': 'quản trị tiền bạc dứt khoát',
    'Thiên Đồng': 'ôn hòa, giữ phúc khí bền',
    'Liêm Trinh': 'nguyên tắc kỷ cương, bền bỉ',
    'Thiên Phủ': 'giữ kho vững, ưu tiên an toàn',
    'Thái Âm': 'kín đáo tích sản, tinh tế',
    'Tham Lang': 'đa tài, nhạy cơ hội thị trường',
    'Cự Môn': 'sắc sảo, trọng lý lẽ rõ ràng',
    'Thiên Tướng': 'đoan chính, giữ chữ tín',
    'Thiên Lương': 'nhân hậu, che chở và cố vấn',
    'Thất Sát': 'quyết liệt thực chiến, tự lập',
    'Phá Quân': 'dám cải tổ, xoay chuyển mạnh'
  };

  // Ý nghĩa đời thực cô đọng của 12 cung (dùng cho chế độ Đọc suôn)
  const CUNG_PLAIN_LIFE = {
    'Mệnh': 'bản thân',
    'Phụ Mẫu': 'cha mẹ, cấp trên',
    'Phúc Đức': 'tinh thần, gia phong',
    'Điền Trạch': 'nhà đất, tích sản',
    'Quan Lộc': 'công việc, chức vụ',
    'Nô Bộc': 'đối tác, bạn bè',
    'Thiên Di': 'giao tế bên ngoài',
    'Tật Ách': 'sức khỏe, thể lực',
    'Tài Bạch': 'dòng tiền lưu động',
    'Tử Tức': 'con cái, hậu bối',
    'Phu Thê': 'hôn nhân, bạn đời',
    'Huynh Đệ': 'anh em, quỹ dự phòng'
  };

  // Trọng tâm mỗi giai đoạn 10 năm theo cung (chế độ Đọc suôn)
  const CUNG_DV_THEME = {
    'Mệnh': 'bản sắc cốt lõi',
    'Phụ Mẫu': 'học tập, giấy tờ',
    'Phúc Đức': 'tinh thần, gia phong',
    'Điền Trạch': 'nhà đất, tích sản',
    'Quan Lộc': 'sự nghiệp, chức vụ',
    'Nô Bộc': 'đối tác, bạn bè',
    'Thiên Di': 'giao thương bên ngoài',
    'Tật Ách': 'sức khỏe, giảm áp lực',
    'Tài Bạch': 'dòng tiền, doanh số',
    'Tử Tức': 'gia đình, sáng tạo',
    'Phu Thê': 'hôn nhân, gia đạo',
    'Huynh Đệ': 'anh em, dự phòng'
  };

  // Ý nghĩa Niên Tứ Hóa cố định trên 12 cung lá số gốc (Nam Phái)
  const NIEN_HOA_ROLE = {
    'Hóa Lộc': 'khơi mở nguồn lợi, duyên lành và dòng tiền tự nhiên',
    'Hóa Quyền': 'tập trung quyền tự quyết, uy tín và năng lực điều phối',
    'Hóa Khoa': 'tạo danh tiếng chuẩn mực, trí tuệ và giải họa đúng lúc',
    'Hóa Kỵ': 'rèn kỹ tính chuyên sâu và giữ cảnh giác phòng thị phi'
  };

  // Wrapper 2 chế độ đọc: .vqv-star-ref (ẩn ở Đọc suôn), .vqv-plain-only (ẩn ở Đọc sao)
  const starRef = s => (s ? `<span class="vqv-star-ref">${s}</span>` : '');
  const plainOnly = s => (s ? `<span class="vqv-plain-only">${s}</span>` : '');

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function subjName(R) {
    if (typeof window !== 'undefined' && window.VQV && typeof window.VQV.getSubjectName === 'function') {
      return window.VQV.getSubjectName(R);
    }
    const n = R && R.name ? String(R.name).trim() : '';
    return (!n || /^(\u0111\u01b0\u01a1ng s\u1ed1|nguy\u1ec5n v\u0103n a|b\u1ea1n|nh\u1eadt v\u01b0\u1ee3ng)$/i.test(n)) ? 'Bạn' : n;
  }

  function starsOf(c) {
    if (!c) return [];
    return [].concat(Array.isArray(c.chinh) ? c.chinh : [], Array.isArray(c.phu) ? c.phu : []);
  }

  function hasStar(c, name) {
    return starsOf(c).indexOf(name) >= 0;
  }

  function catIn(c) {
    return starsOf(c).filter(s => CAT_ALL.indexOf(s) >= 0);
  }

  function satIn(c) {
    return starsOf(c).filter(s => SAT_ALL.indexOf(s) >= 0);
  }

  function effMain(R, c) {
    if (!c) return { stars: [], borrowed: false, fromIdx: 0 };
    if (c.chinh && c.chinh.length) return { stars: c.chinh.slice(), borrowed: false, fromIdx: c.idx };
    const opp = R.cells[MOD12(c.idx + 6)];
    return { stars: (opp && opp.chinh) ? opp.chinh.slice() : [], borrowed: true, fromIdx: opp ? opp.idx : c.idx };
  }

  function tptcParts(R, idx) {
    const main = R.cells[MOD12(idx)];
    const tri1 = R.cells[MOD12(idx + 4)];
    const tri2 = R.cells[MOD12(idx + 8)];
    const opp = R.cells[MOD12(idx + 6)];
    return { main, tri1, tri2, opp, all: [main, tri1, tri2, opp].filter(Boolean) };
  }

  function tptcStars(R, idx) {
    const out = [];
    tptcParts(R, idx).all.forEach(c => starsOf(c).forEach(s => { if (out.indexOf(s) < 0) out.push(s); }));
    return out;
  }

  function nhiHopCell(R, idx) {
    return R.cells[NHI_HOP_IDX[MOD12(idx)]] || R.cells[idx];
  }

  function giapCells(R, idx) {
    return { prev: R.cells[MOD12(idx - 1)], next: R.cells[MOD12(idx + 1)] };
  }

  function brightDesc(R, c) {
    const em = effMain(R, c);
    if (!em.stars.length) return 'Vô Chính Diệu (linh hoạt theo môi trường và vận hạn)';
    const parts = em.stars.map(st => {
      const b = BRIGHT[st] ? BRIGHT[st][em.fromIdx] : 1;
      return `${st} (${BR_LBL[b] || 'Bình hòa'})`;
    });
    return em.borrowed ? `Vô Chính Diệu mượn ${parts.join(' – ')}` : parts.join(' – ');
  }

  function shortMain(R, c) {
    const em = effMain(R, c);
    if (!em.stars.length) return 'Vô Chính Diệu';
    return em.borrowed ? `Vô Chính Diệu mượn ${em.stars.join(' – ')}` : em.stars.join(' – ');
  }

  function brightScore(R, c) {
    const em = effMain(R, c);
    if (!em.stars.length) return 1.0;
    const sum = em.stars.reduce((acc, st) => acc + (BRIGHT[st] ? BRIGHT[st][em.fromIdx] : 1), 0);
    return sum / em.stars.length;
  }

  // Lấy ID Ngũ hành Bản mệnh (1..5) từ R.hanhMenhTen (tách biệt hoàn toàn với R.hanh là Cục)
  function getBanMenhHanhId(R) {
    if (R && R.hanhMenhTen && HANH_ID_BY_TEN[R.hanhMenhTen]) {
      return HANH_ID_BY_TEN[R.hanhMenhTen];
    }
    if (R && R.napAmMenh) {
      const hit = Object.keys(HANH_ID_BY_TEN).find(k => String(R.napAmMenh).indexOf(k) >= 0);
      if (hit) return HANH_ID_BY_TEN[hit];
    }
    return 0;
  }

  // Xác định Vòng Thái Tuế (Nam Phái 4 nhóm + Bửu Đình Tam Minh / Nhị Đức / Phượng Các)
  function evalHangChi(R, idx) {
    const tri = [R.cells[MOD12(idx)], R.cells[MOD12(idx + 4)], R.cells[MOD12(idx + 8)]];
    const st = [];
    tri.forEach(c => starsOf(c).forEach(s => { if (st.indexOf(s) < 0) st.push(s); }));
    const hasPhuong = st.indexOf('Phượng Các') >= 0;
    const hasDong = st.indexOf('Thiên Đồng') >= 0;
    if (st.indexOf('Thái Tuế') >= 0 || st.indexOf('Bạch Hổ') >= 0 || st.indexOf('Quan Phủ') >= 0) {
      return {
        name: 'Tuế – Hổ – Phù',
        desc: hasPhuong
          ? 'chính danh, trọng đạo lý và đủ Tứ Linh nên dễ tạo uy tín chính thống'
          : 'chính trực, tự chủ cao và trọng nguyên tắc (nên mềm mỏng lời nói khi lý luận)'
      };
    }
    if (st.indexOf('Tang Môn') >= 0 || st.indexOf('Điếu Khách') >= 0 || st.indexOf('Tuế Phá') >= 0) {
      return {
        name: 'Tang – Tuế – Điếu',
        desc: hasDong
          ? 'bôn ba đổi mới nhưng có Thiên Đồng phúc tinh hóa giải nhọc nhằn thành thành quả'
          : (hasPhuong ? 'giàu nghị lực tự lập, càng qua thử thách càng bật sáng danh vị' : 'giàu nghị lực phá cách, tự lực bươn chải và trưởng thành qua va chạm')
      };
    }
    if (st.indexOf('Thiếu Âm') >= 0 || st.indexOf('Long Đức') >= 0 || st.indexOf('Trực Phù') >= 0) {
      return {
        name: 'Âm – Long – Trực',
        desc: 'nhân hậu, giữ đức nhường nhịn, lấy sự điềm tĩnh và chữ tín làm nền bền vững'
      };
    }
    const tamMinh = ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ'].filter(s => st.indexOf(s) >= 0).length >= 2;
    return {
      name: 'Dương – Tử – Phúc (Đào–Không–Sát)',
      desc: tamMinh
        ? 'linh hoạt sáng tạo, hội Tam Minh duyên lành nhưng cần biết buông đúng lúc để giữ cân bằng'
        : 'nhanh nhạy, khéo xoay xở và dễ có sáng kiến linh hoạt trong hoàn cảnh mới'
    };
  }

  // Lấy sao Vòng Bác Sĩ đang tọa tại cung (Bửu Đình 4 cụm Tam Hợp)
  function getBacSiAt(c) {
    const hit = starsOf(c).find(s => BAC_SI_INFO[s]);
    if (!hit) return '';
    const info = BAC_SI_INFO[hit];
    return ` ${starRef(`Vòng Bác Sĩ tọa <b>${esc(hit)}</b> (nhóm ${info.group}: `)}${plainOnly('Nét phụ trợ nổi bật là ')}${info.note}${starRef(')')}.`;
  }

  // Phân tích Vòng Tràng Sinh tại cung (đồng bộ mẫu Đọc suôn vs Đọc sao)
  function evalTrangSinh(c) {
    if (!c || !c.ts) return '';
    const d = TRANG_SINH_DESC[c.ts];
    return d
      ? `${starRef(`Vòng Tràng Sinh tại <b>${esc(c.ts)}</b> (`)}${d}${starRef(')')}`
      : `${starRef(`Vòng Tràng Sinh tại <b>${esc(c.ts)}</b>`)}${plainOnly('vận hành tự nhiên')}`;
  }

  // Phân tích Giáp cung (Kẹp hai bên idx-1 và idx+1)
  function evalGiap(R, idx) {
    const { prev, next } = giapCells(R, idx);
    if (!prev || !next) return '';
    const hasPair = (a, b) => (hasStar(prev, a) && hasStar(next, b)) || (hasStar(prev, b) && hasStar(next, a));
    const pairs = [];
    if (hasPair('Thái Dương', 'Thái Âm')) pairs.push(`${starRef('<b>Nhật Nguyệt giáp</b> (')}hoàn cảnh hai phía sáng sủa, dễ được quý nhân và cấp trên đề bạt${starRef(')')}`);
    if (hasPair('Tả Phụ', 'Hữu Bật')) pairs.push(`${starRef('<b>Tả Hữu giáp</b> (')}có người đồng hành và lực lượng phò trợ hai bên${starRef(')')}`);
    if (hasPair('Văn Xương', 'Văn Khúc')) pairs.push(`${starRef('<b>Xương Khúc giáp</b> (')}tư duy mạch lạc, trọng tri thức và văn bản chuẩn mực${starRef(')')}`);
    if (hasPair('Thiên Khôi', 'Thiên Việt')) pairs.push(`${starRef('<b>Khôi Việt giáp</b> (')}có quý nhân âm thầm mở lối khi gặp bước ngoặt${starRef(')')}`);
    if (hasPair('Hóa Lộc', 'Lộc Tồn')) pairs.push(`${starRef('<b>Song Lộc giáp</b> (')}hai phía đều có nguồn lộc và cơ hội tài chính bao bọc${starRef(')')}`);
    if (hasPair('Kình Dương', 'Đà La')) {
      const cur = R.cells[MOD12(idx)];
      pairs.push(hasStar(cur, 'Lộc Tồn')
        ? `${starRef('<b>Kình Đà kẹp Lộc Tồn</b> (')}giữ của chắc nhưng chịu sức ép cạnh tranh từ hai phía${starRef(')')}`
        : `${starRef('<b>Kình Đà giáp</b> (')}áp lực cạnh tranh từ hai phía rèn bản lĩnh vượt trở ngại${starRef(')')}`);
    }
    if (hasPair('Địa Không', 'Địa Kiếp')) pairs.push(`${starRef('<b>Không Kiếp giáp</b> (')}biến động bất ngờ từ hai phía, luôn cần phương án dự phòng${starRef(')')}`);
    if (hasPair('Hỏa Tinh', 'Linh Tinh')) pairs.push(`${starRef('<b>Hỏa Linh giáp</b> (')}áp lực thúc giục nhanh từ hoàn cảnh, cần giữ bình tĩnh${starRef(')')}`);

    const pCat = catIn(prev).length + catIn(next).length;
    const pSat = satIn(prev).length + satIn(next).length;
    const baseStar = `Hai cung kẹp <b>${esc(prev.cungKey)} (${esc(prev.chi)})</b>–<b>${esc(next.cungKey)} (${esc(next.chi)})</b>`;
    if (pairs.length) return `${starRef(`${baseStar} tạo `)}${plainOnly('Bối cảnh xung quanh cho thấy ')}${pairs.join('; ')}.`;
    if (pCat > pSat) return `${starRef(`${baseStar} nghiêng cát khí (${pCat} cát), tạo `)}${plainOnly('Hoàn cảnh hai phía tạo ')}hậu thuẫn ổn định.`;
    if (pSat > pCat) return `${starRef(`${baseStar} nhiều sát khí (${pSat} sát), nhắc `)}${plainOnly('Hoàn cảnh hai phía nhiều áp lực, nhắc ')}giữ kỷ luật rõ ràng.`;
    return `${starRef(`${baseStar} `)}${plainOnly('Hoàn cảnh xung quanh ')}cân bằng trung tính.`;
  }

  // Phân tích Nhị Hợp (hậu thuẫn ngầm hoặc vướng bận đi kèm)
  function evalNhiHop(R, idx, roleCtx) {
    const nh = nhiHopCell(R, idx);
    const em = effMain(R, nh);
    const cN = catIn(nh);
    const sN = satIn(nh);
    const hoaN = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].filter(h => hasStar(nh, h));
    const balance = (cN.length > sN.length)
      ? 'bổ trợ âm thầm'
      : (sN.length > cN.length ? 'kéo theo bận tâm gián tiếp' : 'tương tác hài hòa');
    const starShow = em.stars.length ? em.stars.join('–') : 'Vô Chính Diệu';
    const extra = hoaN.length ? `, thêm ${hoaN.join(', ')}` : '';
    const plainRole = CUNG_PLAIN_LIFE[nh.cungKey] || nh.cungKey;
    return `${starRef(`<b>Nhị Hợp</b> nối ngầm <b>${esc(nh.cungKey)} (${esc(nh.chi)})</b> (${esc(starShow)}${extra}), `)}${plainOnly(`Liên kết ngầm với <b>${esc(plainRole)}</b> giúp `)}${balance}${roleCtx ? ', ' + roleCtx : ''}.`;
  }

  // Phân tích Tuần / Triệt (Nam Phái: tiền-trung vận & đúng/sai cách + Bửu Đình: sao Ẩn giữ gìn vs sao Lộ sàng lọc)
  function evalTuanTriet(R, c) {
    const parts = tptcParts(R, c.idx);
    const satHere = satIn(c);
    const notes = [];
    if (c.tuan || c.triet) {
      if (c.tuan && c.triet) {
        notes.push(!c.chinh || !c.chinh.length
          ? `${starRef('<b>Tuần</b> (sao Ẩn) và <b>Triệt</b> (sao Lộ) đồng thủ giúp Vô Chính Diệu tụ khí, ')}${plainOnly('Đầu đời có hàng rào tự bảo vệ và sàng lọc liên tục, ')}tạo bản lĩnh giữ nguyên tắc chặt chẽ.`
          : `${starRef('<b>Tuần</b> và <b>Triệt</b> đồng thủ vừa giữ kỷ cương vừa thanh lọc rào cản; ')}${plainOnly('Đầu đời vừa rèn kỷ luật vừa sàng lọc sai sót; ')}tiền vận cần trải nghiệm thực tế để mở thông.`);
      } else if (c.tuan) {
        notes.push(!c.chinh || !c.chinh.length
          ? `${starRef('<b>Tuần</b> (sao Ẩn — giữ bên trong) bọc cung Vô Chính Diệu giúp ')}${plainOnly('Bạn có hàng rào tự bảo vệ, giúp ')}tự chủ vững vàng.`
          : (satHere.length >= 2
            ? `${starRef(`<b>Tuần</b> (sao Ẩn) nén bớt xung khí của ${satHere.slice(0, 3).join(', ')}, giúp `)}${plainOnly('Nội lực được giữ chặt, tiết chế xung đột để ')}giữ bền nề nếp dài lâu.`
            : `${starRef('<b>Tuần</b> (sao Ẩn) tạo độ nén chậm mà chắc, giúp ')}${plainOnly('Nhịp đầu đi chậm mà chắc, giúp ')}giữ nội tâm kín đáo và hướng đi bền.`));
      } else {
        notes.push(!c.chinh || !c.chinh.length
          ? `${starRef('<b>Triệt</b> (sao Lộ — sàng lọc cắt bỏ) đóng Vô Chính Diệu giúp thanh lọc tạp khí; ')}${plainOnly('Đầu đời nhiều biến chuyển để lọc hướng sai; ')}càng va chạm thực tế càng vững.`
          : (satHere.length >= 2
            ? `${starRef(`<b>Triệt</b> (sao Lộ) cắt bớt hung khí của ${satHere.slice(0, 3).join(', ')}, `)}${plainOnly('Xung đột được tiết giảm sớm, ')}sàng lọc sai sót từ cửa ngõ.`
            : `${starRef('<b>Triệt</b> (sao Lộ) mạnh trước 30 tuổi, nhắc ')}${plainOnly('Trước 30 tuổi dễ có bước ngoặt đổi hướng, nhắc ')}phải va chạm thực tế để mở hậu vận.`));
      }
    }
    const opp = parts.opp;
    if (opp && (opp.tuan || opp.triet) && !(c.tuan || c.triet)) {
      notes.push(`${starRef(`Đối cung <b>${esc(opp.cungKey)} (${esc(opp.chi)})</b> có ${opp.tuan ? 'Tuần' : ''}${opp.tuan && opp.triet ? ' và ' : ''}${opp.triet ? 'Triệt' : ''}, giúp `)}${plainOnly('Tác động bên ngoài được giảm xóc, giúp ')}giảm xung lực bất ngờ.`);
    }
    if (!notes.length) {
      const triHas = [parts.tri1, parts.tri2].filter(x => x && (x.tuan || x.triet)).map(x => `${x.cungKey} (${x.tuan ? 'Tuần' : 'Triệt'})`);
      notes.push(triHas.length
        ? `${starRef(`Bản cung thông thoáng; hai cánh Tam Hợp có ${triHas.join(', ')} điều tiết nhịp biến chuyển.`)}${plainOnly('Mảng này thông thoáng, chỉ điều tiết nhẹ theo hoàn cảnh.')}`
        : `${starRef('Cung chính và trục xung chiếu thông thoáng, khí sao bộc lộ trực tiếp.')}${plainOnly('Mảng này thông thoáng, ít rào cản bên ngoài.')}`);
    }
    return notes.join(' ');
  }

  // Niên Tứ Hóa cố định tại Tam Phương Tứ Chính của cung xét (thuần Nam Phái, không Phi Hóa 4 chiều)
  function evalNienHoaTptc(R, c) {
    const parts = tptcParts(R, c.idx);
    const hits = [];
    parts.all.forEach(p => {
      ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].forEach(h => {
        if (hasStar(p, h)) {
          const posTag = p.idx === c.idx ? 'tọa thủ' : (p.idx === parts.opp.idx ? 'xung chiếu' : `tam hợp tại ${p.cungKey}`);
          hits.push(`${starRef(`<b>${h}</b> ${posTag} (`)}${NIEN_HOA_ROLE[h]}${starRef(')')}`);
        }
      });
    });
    return hits.length
      ? `${starRef('Niên Tứ Hóa Tam Phương có ')}${plainOnly('Xu hướng tự nhiên: ')}${hits.join('; ')}.`
      : `${starRef('Tam Phương không tụ Niên Tứ Hóa trực tiếp, cát hung dựa vào Chính tinh và Bàng tinh.')}${plainOnly('Phát triển bình ổn theo thực lực tự thân.')}`;
  }

  // Ngũ hành Bản mệnh (hạt giống) – Cục (môi trường) – Mùa sinh (khí hậu) – Âm Dương Lý
  function evalMenhCucSeason(R) {
    const m = R.lunar && R.lunar.m ? Number(R.lunar.m) : 0;
    const seasonMap = [
      '', 'tháng Giêng (Xuân)', 'tháng Hai (Xuân)', 'tháng Ba (cuối Xuân)',
      'tháng Tư (Hạ)', 'tháng Năm (Hạ)', 'tháng Sáu (cuối Hạ)',
      'tháng Bảy (Thu)', 'tháng Tám (Thu)', 'tháng Chín (cuối Thu)',
      'tháng Mười (Đông)', 'tháng Một (Đông)', 'tháng Chạp (cuối Đông)'
    ];
    const muaTxt = (m >= 1 && m <= 12) ? `sinh ${seasonMap[m]}` : 'theo tiết khí sinh';
    const isThuan = R.amDuongLyText === 'Âm dương thuận lý';
    const adPrefix = isThuan ? 'Âm Dương thuận lý (' : 'Âm Dương nghịch lý (';
    const adBody = isThuan
      ? 'vào đời thuận đà, dễ hòa nhịp hoàn cảnh'
      : 'trưởng thành qua va chạm thực tế, càng rèn càng bản lĩnh';
    const hCucTen = R.hanhCucTen || HANH_NAME[R.hanh] || '';
    const hMenhTen = R.hanhMenhTen || '';
    const starPart = `<b>${esc(R.napAmMenh || '')}</b> (hành ${esc(hMenhTen)} — hạt giống gốc) đặt trong môi trường <b>${esc(R.cucTen || '')}</b> (hành ${esc(hCucTen)}: ${esc(R.menhCucText || '')}), ${muaTxt}; ${adPrefix}`;
    return `Bản mệnh ${starRef(starPart)}${adBody}${starRef(')')}.`;
  }

  // Tâm thức cốt lõi vs điểm mù tâm lý (cô đọng, tránh trùng lặp ý)
  function evalMainInsight(R, c, maxStars) {
    const em = effMain(R, c);
    if (!em.stars.length) {
      return `${starRef('Cung Vô Chính Diệu ')}${plainOnly('Nền tảng mảng này ')}linh hoạt thích nghi theo hoàn cảnh${starRef(' và chính tinh đối cung')}, cần giữ lập trường riêng.`;
    }
    const satList = satIn(c).concat(hasStar(c, 'Hóa Kỵ') ? ['Hóa Kỵ'] : []).filter((v, i, a) => a.indexOf(v) === i);
    const hasSatKy = satList.length > 0;
    return em.stars.slice(0, maxStars || 2).map(st => {
      const tb = TRAIT_BLIND[st];
      const core = TRAIT_CORE[st] || '';
      if (!tb) return `${starRef(`<b>${esc(st)}</b> chủ `)}${core}`;
      const b = BRIGHT[st] ? BRIGHT[st][em.fromIdx] : 1;
      if (b >= 2 && !hasSatKy) {
        return `${starRef(`<b>${esc(st)}</b> (${BR_LBL[b]}) chủ `)}${plainOnly('Bạn nổi bật nét ')}${tb[0]}`;
      }
      const reason = `${b < 2 ? `tọa thế ${BR_LBL[b] || 'Bình hòa'}` : ''}${b < 2 && hasSatKy ? ' kèm ' : ''}${hasSatKy ? `${satList.slice(0, 2).join(', ')}` : ''}`;
      return `${starRef(`<b>${esc(st)}</b> (${BR_LBL[b] || 'Bình hòa'}) — `)}${plainOnly('Bạn mang nét ')}${core.split(',')[0]}${starRef(` (${reason})`)} nhưng cần tránh ${tb[1]}`;
    }).join('. ') + '.';
  }

  // Đối chiếu Nam/Nữ tinh với giới tính
  function evalAmDuongStarGender(R, M) {
    const ad = String(R.amduong || '');
    const isMale = ad.indexOf('Nam') >= 0;
    const isFemale = ad.indexOf('Nữ') >= 0;
    const ms = effMain(R, M).stars;
    if (!ms.length || (!isMale && !isFemale)) return '';
    const hasNam = ms.some(s => NAM_TINH.indexOf(s) >= 0);
    const hasNu = ms.some(s => NU_TINH.indexOf(s) >= 0);
    if (isMale && hasNu && !hasNam) {
      return `${starRef(`<b>Âm dương tinh đẩu:</b> Nam mệnh tọa Nữ tinh (${ms.join(' – ')}) nên `)}${plainOnly('<b>Khí chất ứng xử:</b> Dù là nam giới nhưng bạn ')}xử sự tinh tế, khéo léo chi tiết và sâu sắc nội tâm hơn là phô trương cứng rắn.`;
    }
    if (isFemale && hasNam && !hasNu) {
      return `${starRef(`<b>Âm dương tinh đẩu:</b> Nữ mệnh tọa Nam tinh (${ms.join(' – ')}) nên `)}${plainOnly('<b>Khí chất ứng xử:</b> Dù là nữ giới nhưng bạn có ')}bản lĩnh độc lập, tự chủ gánh vác như trụ cột và rất trọng sự công bằng.`;
    }
    return `${starRef(`<b>Âm dương tinh đẩu:</b> Khí chất ${ms.join(' – ')} thuận chiều ${esc(ad)}, giúp `)}${plainOnly('<b>Khí chất ứng xử:</b> Nét tính cách bộc lộ thuận tự nhiên, giúp ')}biểu hiện bên ngoài và nội tâm đồng pha.`;
  }

  // Cổng tâm lý (Mệnh – Thân – Phúc – Tật theo Tử Vi Hiện Đại)
  function evalPsychGate(R, M, Th, Pd, Tt) {
    const cues = [];
    if (M.ts === 'Bệnh' || Th.ts === 'Bệnh') cues.push('Mệnh/Thân an vòng Tràng Sinh tại Bệnh');
    if (hasStar(M, 'Bệnh Phù') || hasStar(Th, 'Bệnh Phù')) cues.push('có Bệnh Phù thủ Mệnh/Thân');
    if ((!M.chinh || !M.chinh.length) && M.tuan) cues.push('Mệnh Vô Chính Diệu gặp Tuần');
    if (tptcStars(R, M.idx).filter(s => ['Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'].indexOf(s) >= 0).length >= 3) {
      cues.push('Tam Phương Mệnh hội từ 3 sao Không Kiếp Hỏa Linh trở lên');
    }
    if ((hasStar(M, 'Thái Âm') || hasStar(Pd, 'Thái Âm')) && (hasStar(M, 'Hóa Kỵ') || hasStar(Pd, 'Hóa Kỵ') || hasStar(M, 'Cô Thần') || hasStar(Pd, 'Quả Tú'))) {
      cues.push('Thái Âm đi kèm Kỵ hoặc Cô Quả tại Mệnh–Phúc');
    }
    if (cues.length) {
      return `${starRef(`Ghi nhận tín hiệu nhạy cảm nội tâm (${cues.join('; ')}): `)}${plainOnly('Về tâm lý, bạn có xu hướng nhạy cảm nội tâm: ')}dễ suy nghĩ sâu hoặc tự thu mình khi chịu dồn nén, cần giải tỏa cảm xúc qua vận động và chia sẻ đúng người.`;
    }
    return `${starRef(`Cổng tâm lý Mệnh (${esc(M.chi)}) – Phúc (${esc(Pd.chi)}) – Tật (${esc(Tt.chi)}) tương đối thoáng, `)}${plainOnly('Tâm lý và khả năng cân bằng cảm xúc của bạn tương đối thoáng, nên ')}khả năng tự phục hồi tinh thần tốt khi giữ nhịp sinh hoạt đều.`;
  }

  // Giải thích ý nghĩa đời thực của một cung Tam Phương (dùng cho Tính cách Phần 2)
  function explainDomainStars(R, cell, domain) {
    const em = effMain(R, cell);
    if (!em.stars.length) {
      if (domain === 'external') return 'linh hoạt thích nghi theo từng nhóm người và môi trường';
      if (domain === 'money') return 'ứng biến thực tế với dòng tiền theo nghề nghiệp';
      return 'xử lý công việc mềm dẻo theo tổ chức';
    }
    return em.stars.slice(0, 1).map(s => {
      if (domain === 'external') {
        const t = TRAIT_CORE[s] || '';
        return `${starRef(`<b>${esc(s)}</b> (`)}${t.split(',').slice(0, 2).join(',')}${starRef(')')}`;
      }
      if (domain === 'money') {
        return `${starRef(`<b>${esc(s)}</b> (`)}${(WEALTH_SRC[s] || 'quản trị tiền bạc').split(',')[0]}${starRef(')')}`;
      }
      return `${starRef(`<b>${esc(s)}</b> (`)}hợp ${(JOB_MODERN[s] || 'chuyên môn').split(',').slice(0, 2).join(',')}${starRef(')')}`;
    }).join('');
  }

  // Diễn giải danh sách sao kèm ý nghĩa đời thực (không bao giờ chỉ liệt kê tên sao trơ ở Đọc suôn)
  function describeStarsDual(list, limit, emptyPlain) {
    const picked = (list || []).filter(Boolean).slice(0, limit || 4);
    if (!picked.length) return emptyPlain || 'nền tảng ổn định';
    return picked.map(s => {
      const note = STAR_NOTE[s];
      if (note) return `${starRef(`<b>${esc(s)}</b> (`)}${note}${starRef(')')}`;
      return `${starRef(`<b>${esc(s)}</b> (`)}bổ sung sắc thái riêng cho cung${starRef(')')}`;
    }).join(', ');
  }

  const PVK_PALACES_CUTU = { 'Điền Trạch': 1, 'Tài Bạch': 1, 'Mệnh': 1, 'Quan Lộc': 1 };

  function detectSongLocNhiHopCuTu(R, idx) {
    if (!R || !Array.isArray(R.cells) || R.cells.length < 12) {
      return { hasSongLoc: false, mode: 'none', clean: false, nhCung: '' };
    }
    const i = MOD12(idx);
    const cell = R.cells[i];
    const tptc = [R.cells[i], R.cells[MOD12(i + 4)], R.cells[MOD12(i + 8)], R.cells[MOD12(i + 6)]];
    const nh = nhiHopCell(R, i);
    const ltT = tptc.find(c => hasStar(c, 'Lộc Tồn')) || null;
    const hlT = tptc.find(c => hasStar(c, 'Hóa Lộc')) || null;
    const ltN = hasStar(nh, 'Lộc Tồn') ? nh : null;
    const hlN = hasStar(nh, 'Hóa Lộc') ? nh : null;
    const bothTptc = !!(ltT && hlT);
    const viaNhiHop = !bothTptc && !!((ltT && hlN) || (hlT && ltN));
    const ltCell = bothTptc ? ltT : (ltT || ltN || null);
    const hlCell = bothTptc ? hlT : (hlT || hlN || null);
    const hasRaw = bothTptc || viaNhiHop;
    const clean = !!(
      hasRaw && cell && !(cell.tuan && cell.triet) &&
      (!viaNhiHop || (nh && !(nh.tuan && nh.triet))) &&
      ltCell && !hasStar(ltCell, 'Hóa Kỵ') && !(ltCell.tuan && ltCell.triet) &&
      hlCell && !hasStar(hlCell, 'Hóa Kỵ') && !(hlCell.tuan && hlCell.triet)
    );
    return {
      hasSongLoc: !!(hasRaw && clean),
      mode: bothTptc ? 'tptc' : (viaNhiHop ? 'nhi_hop' : 'none'),
      clean,
      nhCung: nh ? nh.cungKey : ''
    };
  }

  function detectPhanViKyCuTu(R, cell, isBD) {
    if (!R || !cell || !Array.isArray(R.cells) || R.cells.length < 12 || !PVK_PALACES_CUTU[cell.cungKey]) {
      return { isPhanViKy: false, isStrongest: false, songLocInfo: { hasSongLoc: false, mode: 'none', nhCung: '' }, hasKhoaSelf: false };
    }
    const idx = MOD12(cell.idx);
    const tptc = [R.cells[idx], R.cells[MOD12(idx + 4)], R.cells[MOD12(idx + 8)], R.cells[MOD12(idx + 6)]];
    const nh = nhiHopCell(R, idx);
    const kkStars = isBD ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'] : ['Địa Không', 'Địa Kiếp'];
    const hasTuanTptc = tptc.some(c => !!(c && c.tuan));
    const hasTrietTptc = tptc.some(c => !!(c && c.triet));
    const hasKKTptc = tptc.some(c => kkStars.some(s => hasStar(c, s)));
    const hasSelfKhong = !!(cell.tuan || cell.triet || ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'].some(s => hasStar(cell, s)));
    const songLocInfo = detectSongLocNhiHopCuTu(R, idx);
    const hasKhoaSelf = hasStar(cell, 'Hóa Khoa');
    const hasKhoaTptc = tptc.some(c => hasStar(c, 'Hóa Khoa')) || hasStar(nh, 'Hóa Khoa');
    const chinh = Array.isArray(cell.chinh) ? cell.chinh : [];
    const brightAvg = chinh.length
      ? chinh.reduce((acc, st) => acc + (BRIGHT[st] ? BRIGHT[st][idx] : 1), 0) / (4 * chinh.length)
      : 0.30;
    const hasMainBright = !!(chinh.length > 0 && (hasKhoaSelf || brightAvg >= 0.50));
    const hasSupport = tptc.some(c => ['Ân Quang', 'Thiên Quý', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc'].some(s => hasStar(c, s)));
    const notBroken = !(cell.tuan && cell.triet) && !(Array.isArray(cell.tuHoa) && cell.tuHoa.some(t => t.type === 'Kỵ' || t.code === 'D'));
    const isPhanViKy = !!(hasTuanTptc && hasTrietTptc && hasKKTptc && hasSelfKhong && songLocInfo.hasSongLoc && hasKhoaTptc && hasMainBright && hasSupport && notBroken);
    return { isPhanViKy, isStrongest: !!(isPhanViKy && hasKhoaSelf), songLocInfo, hasKhoaSelf };
  }

  // Phân tầng 3 cấp Không Kiếp cho Nam Phái (Địa Không + Địa Kiếp) & Bửu Đình (Thiên Không (BĐ) + Địa Kiếp)
  function classifyKhongKiepCuTu(R, idx) {
    const api = (typeof window !== 'undefined') ? (window.VQV_TONG_LUAN || window.VQV_TONG_LUAN_KT) : null;
    if (api && typeof api.classifyKhongKiepTier === 'function') {
      return api.classifyKhongKiepTier(R, idx);
    }
    const cur = R && R.cells ? R.cells[MOD12(idx)] : null;
    if (!cur) return { tier: 0, effectiveTier: 0, hasKK: false, hasKKLocal: false, kkStars: [], kkLocalStars: [], otherSatStars: [], haoBaiStars: [], kyHinhStars: [], phanViKy: { isPhanViKy: false }, isMitigatedByPhanViKy: false };
    const localStars = starsOf(cur);
    const tp = tptcStars(R, cur.idx);
    const isBD = !!(R && (R.isBuuDinh || R.school === 'buudinh' || R.mode === 'buudinh') || tp.indexOf('Thiên Không (BĐ)') >= 0 || tp.indexOf('Thiên Không(BĐ)') >= 0);
    const kkList = isBD ? ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)', 'Thiên Không'] : ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'];
    const kkLocalStars = kkList.filter(s => localStars.indexOf(s) >= 0);
    const kkStars = kkList.filter(s => tp.indexOf(s) >= 0);
    if (!kkLocalStars.length && !kkStars.length) {
      return { tier: 0, effectiveTier: 0, hasKK: false, hasKKLocal: false, kkStars: [], kkLocalStars: [], otherSatStars: [], haoBaiStars: [], kyHinhStars: [], phanViKy: { isPhanViKy: false }, isMitigatedByPhanViKy: false };
    }
    const otherSatList = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'];
    const songHaoList = ['Đại Hao', 'Tiểu Hao'];
    const haoBaiList = ['Đại Hao', 'Tiểu Hao', 'Phá Toái', 'Thiên Hư'];
    const otherSatStars = otherSatList.filter(s => tp.indexOf(s) >= 0);
    const localOtherSat = otherSatList.filter(s => localStars.indexOf(s) >= 0);
    const songHaoStars = songHaoList.filter(s => tp.indexOf(s) >= 0);
    const haoBaiStars = haoBaiList.filter(s => tp.indexOf(s) >= 0);
    const localHaoBai = haoBaiList.filter(s => localStars.indexOf(s) >= 0);
    const kyHinhStars = ['Hóa Kỵ', 'Thiên Hình'].filter(s => tp.indexOf(s) >= 0);
    const localKyHinh = ['Hóa Kỵ', 'Thiên Hình'].filter(s => localStars.indexOf(s) >= 0);

    const hasSatHao = (otherSatStars.length >= 1 && songHaoStars.length >= 1) ||
      (otherSatStars.length >= 2 && haoBaiStars.length >= 1) ||
      (localOtherSat.length >= 1 && haoBaiStars.length >= 1);
    const hasBothKyHinh = tp.indexOf('Hóa Kỵ') >= 0 && tp.indexOf('Thiên Hình') >= 0;
    const hasKyOrHinh = kyHinhStars.length >= 1;
    const hasLocalKyHinhWithPressure = kkLocalStars.length > 0 && localKyHinh.length >= 1 &&
      (otherSatStars.length >= 1 || haoBaiStars.length >= 1 || localHaoBai.length >= 1);

    let tier = 1;
    if ((hasSatHao && hasKyOrHinh) || hasBothKyHinh || hasLocalKyHinhWithPressure) tier = 3;
    else if (hasSatHao) tier = 2;

    const phanViKy = detectPhanViKyCuTu(R, cur, isBD);
    const isMitigatedByPhanViKy = !!(phanViKy.isPhanViKy && PVK_PALACES_CUTU[cur.cungKey]);
    const effectiveTier = isMitigatedByPhanViKy ? 1 : tier;

    return {
      tier,
      effectiveTier,
      hasKK: true,
      hasKKLocal: kkLocalStars.length > 0,
      isBuuDinh: isBD,
      kkStars,
      kkLocalStars,
      otherSatStars,
      haoBaiStars,
      kyHinhStars,
      phanViKy,
      isMitigatedByPhanViKy
    };
  }

  // Đánh giá Tụ vs Tán ("Lộc là tiền, Không là túi") — áp dụng 3 tầng Không Kiếp & Dụng Không Kiếp
  function evalTinhKhong(R, idx) {
    const tp = tptcStars(R, idx);
    const cur = R.cells[MOD12(idx)];
    const kkInfo = classifyKhongKiepCuTu(R, idx);
    const hasHoaLoc = tp.indexOf('Hóa Lộc') >= 0;
    const hasLocTon = tp.indexOf('Lộc Tồn') >= 0;
    const tkStars = kkInfo.kkStars.slice();
    if (!kkInfo.isBuuDinh && tp.indexOf('Thiên Không') >= 0 && !tkStars.length) tkStars.push('Thiên Không');
    const haoStars = tp.filter(s => ['Đại Hao', 'Tiểu Hao'].indexOf(s) >= 0);
    const hasTriet = !!(cur && cur.triet);
    const hasTuan = !!(cur && cur.tuan);
    const hasTuongAn = tp.indexOf('Thiên Tướng') >= 0 && (tp.indexOf('Quốc Ấn') >= 0 || tp.indexOf('Tướng Quân') >= 0);
    const canPlayKK = (tp.indexOf('Phá Quân') >= 0 && (hasTriet || hasTuan || tp.indexOf('Hóa Khoa') >= 0 || tp.indexOf('Thiên Hình') >= 0))
      || (tp.indexOf('Thái Âm') >= 0 || tp.indexOf('Thiên Lương') >= 0)
      || (hasTuongAn && (tp.indexOf('Tang Môn') >= 0 || tp.indexOf('Bạch Hổ') >= 0));

    const locRole = (hasHoaLoc && hasLocTon)
      ? `có ${starRef('Song Lộc (<b>Hóa Lộc + Lộc Tồn</b>) ')}hút cơ hội và giữ gốc`
      : (hasLocTon
        ? `có ${starRef('<b>Lộc Tồn</b> ')}tích lũy chắc, giữ vốn`
        : (hasHoaLoc
          ? `có ${starRef('<b>Hóa Lộc</b> ')}hút dòng tiền tự nhiên`
          : 'thu nhập từ thực lực chuyên môn'));

    const haoNote = haoStars.length
      ? ` ${starRef(`Có <b>${haoStars.join('–')}</b>: `)}${plainOnly('Tiền ')}ra vào nhanh, cần tách quỹ.`
      : ' Ít hao vặt nên dễ giữ ngân sách.';

    const cungKey = cur ? cur.cungKey : '';
    const effTier = (cungKey === 'Tật Ách') ? kkInfo.tier : (kkInfo.effectiveTier != null ? kkInfo.effectiveTier : kkInfo.tier);

    if (!tkStars.length && !hasTriet && effTier === 0) {
      return `<b>Tụ – Tán (Lộc &amp; Không):</b> Trục tiền ${locRole}; ${starRef('không vướng Không Kiếp hay Triệt')}${plainOnly('ít biến động sốc')} nên hợp tích lũy đều.${haoNote}`;
    }

    const activeCat = (hasHoaLoc && hasLocTon)
      || (['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].filter(h => tp.indexOf(h) >= 0).length >= 2)
      || tp.indexOf('Hóa Quyền') >= 0 || hasHoaLoc || canPlayKK;
    const tagList = tkStars.concat(hasTriet ? ['Triệt'] : []).join(', ');
    const dungHint = cungKey === 'Điền Trạch'
      ? 'vay ngân hàng mua nhà đất'
      : (cungKey === 'Tài Bạch' ? 'vay ngân hàng đầu tư xoay vốn' : 'vay vốn ngân hàng đầu tư');

    // Khi cung tài sản/sự nghiệp (không phải Tật Ách) đạt Phản Vi Kỳ Cách, ưu tiên diễn giải đòn bẩy có kiểm soát
    if (kkInfo.isMitigatedByPhanViKy && cungKey !== 'Tật Ách') {
      return `<b>Tụ – Tán (Phản Vi Kỳ Cách):</b> Trục tiền ${locRole}; ${starRef(`${tagList} đắc Song Lộc + Hóa Khoa chế sát giúp `)}khéo vay vốn ngân hàng mua nhà hoặc đầu tư, mua bán sửa chữa nhiều lần mà tụ tài có lợi.${haoNote}`;
    }
    if (effTier === 1) {
      return `<b>Tụ – Tán (Không Kiếp Tầng 1):</b> Trục tiền ${locRole}; ${starRef(`${tagList} đơn thuần (chưa tụ Lục sát + Hao Bại hay Kỵ/Hình) `)}<b>chưa hẳn xấu</b> — ban đầu vất vả, đổ mồ hôi mới bền; biết ${activeCat ? '<b>Dụng Không Kiếp</b> ' : ''}quản lý vốn dễ <b>${dungHint}</b>.${haoNote}`;
    }
    if (effTier === 2) {
      return `<b>Tụ – Tán (Không Kiếp Tầng 2):</b> Trục tiền ${locRole}; tụ ${starRef(`Lục sát (${kkInfo.otherSatStars.join(', ')}) + Hao Bại (${kkInfo.haoBaiStars.join(', ')}) `)}mới xấu: dễ biến động, hao tán nếu đầu cơ — nên khóa lãi vào tài sản cố định.${haoNote}`;
    }
    if (effTier === 3) {
      return `<b>Tụ – Tán (Không Kiếp Tầng 3):</b> Trục tiền ${locRole}; hội ${starRef(`Lục sát + Hao Bại + ${kkInfo.kyHinhStars.join('/')} `)}ở mức xấu nhất: tránh hùn hạp mập mờ, bất chấp làm liều dễ tranh chấp, vi phạm pháp luật.${haoNote}`;
    }

    const passiveBad = tp.filter(s => ['Hóa Kỵ', 'Thiên Hình', 'Đà La', 'Kình Dương'].indexOf(s) >= 0).length >= 2;
    if (activeCat && !passiveBad) {
      return `<b>Tụ – Tán (Lộc &amp; Không Chủ Động):</b> Trục tiền ${locRole}; có đòn bẩy${starRef(` (${tagList})`)} được chế hóa → dám xoay vốn nhưng nên <b>chốt lãi từng chặng</b>.${haoNote}`;
    }
    return `<b>Tụ – Tán (Không Bị Động):</b> Trục tiền ${locRole}; biến động mạnh${starRef(` (${tagList})`)} dễ rò rỉ nếu thiếu giữ gốc → tránh hùn hạp cảm tính, khóa vốn vào tài sản cố định.${haoNote}`;
  }

  // Đánh giá 3 Kho Tài – Huynh – Điền chi tiết từng kho (thuần Nam Phái & Bửu Đình, không Phi Hóa)
  function evalTamKho(R, Tb, Hu, D, Pd) {
    const evalOneKho = (c, title, descIfTu, descIfTan, descNeutral) => {
      const tu = starsOf(c).filter(s => TU_STARS.indexOf(s) >= 0);
      const tan = starsOf(c).filter(s => TAN_STARS.indexOf(s) >= 0);
      const sat = satIn(c);
      const cat = catIn(c);
      let verdict = descNeutral;
      if (tu.length > tan.length && sat.length <= cat.length) {
        verdict = `${descIfTu} (${describeStarsDual(tu, 1, 'giữ gốc')})`;
      } else if (tan.length > tu.length || sat.length > cat.length + 1) {
        const warns = tan.concat(sat).filter((v, i, a) => a.indexOf(v) === i);
        verdict = `${descIfTan} (${describeStarsDual(warns, 1, 'giữ kỷ luật')})`;
      }
      const ttTag = c.tuan || c.triet ? ` [${c.tuan ? 'Tuần' : ''}${c.tuan && c.triet ? '+' : ''}${c.triet ? 'Triệt' : ''}]` : '';
      return `<b>${title}</b>${starRef(` (${esc(c.cungKey)} · ${esc(c.chi)}: ${esc(shortMain(R, c))}${ttTag})`)}: ${verdict}`;
    };

    const k1 = evalOneKho(Tb, 'Kho 1 — Tiền lưu động', 'tiền vào tụ lực, dễ dư', 'xoay nhanh, dễ hao chi phí phát sinh', 'thu chi cân bằng theo công sức');
    const k2 = evalOneKho(Hu, 'Kho 2 — Quỹ dự phòng/tiết kiệm', 'giữ quỹ dự phòng tốt', 'dễ hao vì chung vốn hoặc giúp người thân — cần tách tài khoản riêng', 'trích đều 20% thu nhập vào quỹ riêng');
    const k3 = evalOneKho(D, 'Kho 3 — Tài sản cố định (BĐS)', 'có duyên tích lũy nhà đất bền', 'đi chậm chắc, tránh vay quá sức', 'tích sản từng bước khi đủ lớp đệm tiền mặt');

    const tpTb = tptcStars(R, Tb.idx);
    const dong = tpTb.filter(s => ['Hóa Lộc', 'Hóa Quyền', 'Thiên Mã', 'Đại Hao'].indexOf(s) >= 0).length;
    const tinh = tpTb.filter(s => ['Hóa Khoa', 'Hóa Kỵ', 'Lộc Tồn', 'Thiên Hình', 'Bệnh Phù'].indexOf(s) >= 0).length;
    const style = dong >= tinh
      ? `<b>Khí Động – Thế Xây:</b> ${starRef('Lộc/Quyền/Mã trội — ')}hợp xoay vòng vốn thương mại, mở rộng sản phẩm.`
      : `<b>Khí Tĩnh – Thế Sửa:</b> ${starRef('Khoa/Tồn/Hình trội — ')}hợp tích lũy chậm chắc và chuyên môn sâu (y, luật, kỹ thuật).`;
    const phucSource = `Nền từ ${starRef(`<b>Phúc Đức (${esc(Pd.chi)})</b>`)}${plainOnly('tinh thần gia đạo ')}nuôi độ bền kiếm tiền.`;
    return {
      list: [k1, k2, k3],
      flowNote: `${phucSource} ${style}`
    };
  }

  // Phân định Làm Chủ (tự kinh doanh/điều hành) hay Làm Công (lương ổn định/quản lý/chuyên môn) và Lý do
  function evalChuVsCong(R, M, Q, Tb, Di, N) {
    const kkM = classifyKhongKiepCuTu(R, M.idx);
    const kkQ = classifyKhongKiepCuTu(R, Q.idx);
    const kkTb = classifyKhongKiepCuTu(R, Tb.idx);
    // Không Kiếp Tầng 1 đơn thuần không bị trừ oan như hung sát phá cách
    const adjSatCount = (cell, kkInfo) => {
      const rawSat = satIn(cell);
      if (kkInfo && kkInfo.tier === 1) {
        return rawSat.filter(s => ['Địa Không', 'Địa Kiếp', 'Thiên Không (BĐ)', 'Thiên Không(BĐ)'].indexOf(s) < 0).length;
      }
      return rawSat.length;
    };
    const sM = brightScore(R, M) + (catIn(M).length - adjSatCount(M, kkM)) * 0.35;
    const sQ = brightScore(R, Q) + (catIn(Q).length - adjSatCount(Q, kkQ)) * 0.35;
    const sTb = brightScore(R, Tb) + (catIn(Tb).length - adjSatCount(Tb, kkTb)) * 0.35;
    const allMQ = tptcStars(R, M.idx).concat(tptcStars(R, Q.idx));
    const allMTQ = allMQ.concat(tptcStars(R, Tb.idx));
    const bossSignals = ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thất Sát', 'Phá Quân', 'Tham Lang', 'Thái Dương', 'Hóa Quyền', 'Hóa Lộc', 'Quốc Ấn', 'Lộc Tồn', 'Thiên Mã'].filter(s => allMTQ.indexOf(s) >= 0);
    const proSignals = ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương', 'Văn Xương', 'Văn Khúc', 'Hóa Khoa', 'Thiên Khôi', 'Thiên Việt'].filter(s => allMQ.indexOf(s) >= 0);

    const thanAtTaiOrQuan = (Tb.cung && Tb.cung.indexOf('(Thân)') >= 0) || (Q.cung && Q.cung.indexOf('(Thân)') >= 0);
    const hasDungKKBoss = (kkTb.tier === 1 || kkQ.tier === 1 || kkM.tier === 1) &&
      (allMTQ.indexOf('Hóa Lộc') >= 0 || allMTQ.indexOf('Lộc Tồn') >= 0) &&
      (thanAtTaiOrQuan || !!Q.isLaiNhan || allMTQ.indexOf('Thiên Mã') >= 0 || (allMTQ.indexOf('Tả Phụ') >= 0 && allMTQ.indexOf('Hữu Bật') >= 0));

    const hasBossCore = bossSignals.length >= 4 || (sTb > sQ + 0.4 && sM >= 1.5) || hasDungKKBoss;
    const strongSystem = !hasDungKKBoss && sQ > sTb + 0.35 && proSignals.length >= bossSignals.length;

    if (hasBossCore && !strongSystem) {
      return `<b>Làm Chủ vs Làm Công:</b> Nghiêng về <b>tự làm cho mình, tự kinh doanh, làm chủ dòng tiền hoặc đầu tư/điều hành riêng</b>${starRef(` (${hasDungKKBoss ? 'Dụng Không Kiếp Tầng 1 + Lộc/Mã/Thân' : (sTb >= sQ ? 'Tài trội Quan' : 'Mệnh–Quan vững')}, ${bossSignals.slice(0, 3).join(', ')})`)}. Lý do: tố chất tự quyết cao, thích tự xoay vốn đầu tư và hưởng lợi nhuận trực tiếp; ban đầu vất vả mới bền nhưng dễ bứt phá hơn khuôn khổ làm thuê.`;
    }
    if (strongSystem) {
      return `<b>Làm Chủ vs Làm Công:</b> Thuận hướng <b>làm công chuyên môn cao, hưởng lương ổn định hoặc quản lý trong tổ chức</b>${starRef(` (Quan vững hơn Tài, ${proSignals.slice(0, 3).join(', ')})`)}. Lý do: uy tín tổ chức và chức danh mang lại dòng tiền bền, an toàn hơn tự ôm rủi ro thương trường.`;
    }
    return `<b>Làm Chủ vs Làm Công:</b> Hợp thế <b>“trong công ngoài chủ” — lấy chuyên môn làm bệ phóng rồi mở kênh kinh doanh song song</b>${starRef(` (Mệnh–Tài–Quan cân bằng)`)}. Lý do: đầu giai đoạn cần tổ chức tích vốn, đủ chín mới tách làm chủ.`;
  }

  // Xác định Tiền đến từ cung nào & mảng việc gì cụ thể (6 kênh: Quan, Di, Tài, Điền, Nô, Phúc)
  function evalIncomeChannels(R, M, Q, Tb, Di, D, N, Pd) {
    const defs = [
      {
        cell: Q,
        plainName: 'Chức vụ, quản lý hệ thống & chuyên môn',
        workDetail: em => (em.stars.slice(0, 1).map(s => JOB_MODERN[s]).filter(Boolean).join('') || 'lương thưởng tổ chức và uy tín nghề nghiệp')
      },
      {
        cell: Di,
        plainName: 'Giao thương bên ngoài, đi xa & khách thị trường mở',
        workDetail: em => (em.stars.slice(0, 1).map(s => WEALTH_SRC[s]).filter(Boolean).join('') || 'đối ngoại, thương mại liên vùng')
      },
      {
        cell: Tb,
        plainName: 'Giao dịch trực tiếp & dịch vụ chuyên môn',
        workDetail: em => (em.stars.slice(0, 1).map(s => WEALTH_SRC[s]).filter(Boolean).join('') || 'thu nhập trực tiếp theo năng suất')
      },
      {
        cell: D,
        plainName: 'Bất động sản, cho thuê & tích sản',
        workDetail: em => (em.stars.slice(0, 1).map(s => DIEN_HOUSE[s]).filter(Boolean).join('') || 'nhà đất cho thuê hoặc kinh doanh tại cơ sở cố định')
      },
      {
        cell: N,
        plainName: 'Đối tác, đội nhóm & mạng lưới khách quen',
        workDetail: () => 'hoa hồng kết nối, cộng tác dự án hoặc doanh số từ cộng sự'
      },
      {
        cell: Pd,
        plainName: 'Nền tảng gia tộc & đầu tư dài hạn kín đáo',
        workDetail: () => 'nguồn lực gia đình hoặc đầu tư giá trị dài hạn'
      }
    ];
    const scored = defs.map(d => {
      const c = d.cell;
      const em = effMain(R, c);
      let sc = brightScore(R, c) * 2 + catIn(c).length * 1.1 - satIn(c).length * 0.9;
      if (hasStar(c, 'Hóa Lộc') || hasStar(c, 'Lộc Tồn')) sc += 2.2;
      if (hasStar(c, 'Hóa Quyền') || hasStar(c, 'Hóa Khoa') || hasStar(c, 'Thiên Mã')) sc += 1.0;
      if (hasStar(c, 'Hóa Kỵ') || hasStar(c, 'Đại Hao')) sc -= 0.7;
      if (c.triet) sc -= 0.6;
      return { def: d, c, em, sc };
    }).sort((a, b) => b.sc - a.sc);

    const top2 = scored.slice(0, 2).map(item => `${starRef(`<b>${esc(item.c.cungKey)} (${esc(item.c.chi)} · ${esc(shortMain(R, item.c))})</b>: `)}<b>${item.def.plainName}</b> (${item.def.workDetail(item.em)})`);
    const weak = scored[scored.length - 1];
    return `<b>Tiền đến từ nguồn nào:</b> Sáng nhất từ (1) ${top2[0]}; (2) ${top2[1]}. Tránh dồn vốn vội vào ${starRef(`cung <b>${esc(weak.c.cungKey)}</b> — `)}${weak.def.plainName.toLowerCase()}.`;
  }

  // Cảnh báo mẫu hình tài chính rủi ro (Nam Phái + Bửu Đình, không Phi Hóa)
  function evalMoneyWarnings(R, Tb, D) {
    const warns = [];
    const tpTb = tptcStars(R, Tb.idx);
    const satTp = tpTb.filter(s => SAT_7.indexOf(s) >= 0);
    if (satTp.length >= 3) warns.push(`${starRef(`Tam sát hội Tam Phương Tài Bạch (${satTp.slice(0, 4).join(', ')}): `)}${plainOnly('Có dấu hiệu áp lực cạnh tranh và rủi ro pháp lý cao: ')}tránh ký hợp đồng vội hay bảo lãnh nợ.`);
    if (['Linh Tinh', 'Văn Xương', 'Đà La', 'Vũ Khúc'].filter(s => tpTb.indexOf(s) >= 0).length >= 3) {
      warns.push(`${starRef('Xuất hiện tổ hợp Linh–Xương–Đà–Vũ trong trục Tài: ')}${plainOnly('Lưu ý rủi ro giấy tờ tài chính: ')}kiểm tra kỹ điều khoản pháp lý và dòng tiền trước khi giải ngân.`);
    }
    if (tpTb.indexOf('Lưu Hà') >= 0 && tpTb.indexOf('Phi Liêm') >= 0 && tpTb.indexOf('Phục Binh') >= 0) {
      warns.push(`${starRef('Hội bộ Tam Ám Hà–Phi–Phục trên trục Tài: ')}${plainOnly('Lưu ý thất lạc chứng từ: ')}kiểm soát chặt sổ sách, hợp đồng tránh bị quên nợ hoặc nhầm lẫn.`);
    }
    if ((tpTb.indexOf('Đại Hao') >= 0 || tpTb.indexOf('Tiểu Hao') >= 0) && tpTb.indexOf('Thiên Không') >= 0 && tpTb.indexOf('Hóa Lộc') >= 0) {
      warns.push(`${starRef('Gặp bộ Hao–Không–Lộc: ')}${plainOnly('Dòng tiền đến nhanh nhưng dễ chi lớn: ')}tiền kiếm được dễ tán nhanh qua dự án mới, phải khóa lãi vào tài sản an toàn.`);
    }
    [Tb, D].forEach(c => {
      if (hasStar(c, 'Hóa Kỵ')) {
        const g = giapCells(R, c.idx);
        const sPrev = SAT_6.some(s => hasStar(g.prev, s));
        const sNext = SAT_6.some(s => hasStar(g.next, s));
        if (sPrev && sNext) warns.push(`${starRef(`Lưỡng sát kẹp Hóa Kỵ tại ${c.cungKey}: `)}${plainOnly(`Rủi ro ở mảng ${CUNG_PLAIN_LIFE[c.cungKey] || c.cungKey}: `)}không nên hùn vốn miệng hoặc đầu cơ ngắn hạn.`);
      }
    });
    return warns.length ? warns.join(' ') : `${starRef('Không vướng mẫu hình Tam sát hay Hà–Phi–Phục phá tài nặng; ')}${plainOnly('Không có tín hiệu phá tài cực đoan; ')}chỉ cần giữ kỷ luật tách bạch quỹ dự phòng 6–12 tháng.`;
  }

  // Phân loại 4 hệ nghề nghiệp (Tử Vi Hiện Đại), Bàng tinh Bửu Đình & Rủi ro công sở
  function evalCareerSystem(R, M, Q, Tt, N, P, Di) {
    const tpM = tptcStars(R, M.idx);
    const tpQ = tptcStars(R, Q.idx);
    const allMQ = Array.from(new Set(tpM.concat(tpQ)));
    let sysName = 'Hệ Vô Chính Diệu / Linh Hoạt Đa Ngành';
    let sysPlain = 'nhóm nghề linh hoạt đa ngành theo môi trường';
    let sysDesc = 'điều phối linh hoạt theo đối cung Thiên Di và khả năng thích ứng từng giai đoạn';
    const cTpv = ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'].filter(s => allMQ.indexOf(s) >= 0).length;
    const cSpt = ['Thất Sát', 'Phá Quân', 'Tham Lang'].filter(s => allMQ.indexOf(s) >= 0).length;
    const cCdcl = ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương', 'Cự Môn', 'Thái Dương'].filter(s => allMQ.indexOf(s) >= 0).length;
    if (cTpv >= 3 && cSpt >= 2) {
      sysName = 'Hệ Tử Phủ Vũ Tướng Liêm phối Sát Phá Tham';
      sysPlain = 'nhóm nghề quản trị hệ thống kết hợp khai phá mở rộng';
      sysDesc = 'vừa có nền quản trị hệ thống vững chắc vừa có sức khai phá quyết liệt, hợp điều hành doanh nghiệp quy mô lớn';
    } else if (cSpt >= 2) {
      sysName = 'Hệ Sát Phá Tham';
      sysPlain = 'nhóm nghề khai phá thực chiến, tái cấu trúc và tự khởi nghiệp';
      sysDesc = 'mạnh thực chiến khai phá, thị trường mới, tái cấu trúc và tự khởi nghiệp; cần cộng sự giỏi phân tích giữ hậu cần';
    } else if (cTpv >= 3) {
      sysName = 'Hệ Tử Phủ Vũ Tướng Liêm';
      sysPlain = 'nhóm nghề quản trị tổ chức, tài chính và điều hành chuẩn mực';
      sysDesc = 'hợp quản trị hệ thống, tài chính doanh nghiệp, điều hành chuẩn mực và giữ vị thế bền lâu';
    } else if (cCdcl >= 3) {
      sysName = 'Hệ Cơ Nguyệt Đồng Lương & Cự Nhật';
      sysPlain = 'nhóm nghề tham mưu, chuyên môn sâu và dịch vụ tri thức';
      sysDesc = 'xuất sắc về tham mưu, chuyên môn sâu, ngôn ngữ, giáo dục, y dược và dịch vụ tri thức';
    }

    const tags = [];
    if (allMQ.indexOf('Văn Xương') >= 0 || allMQ.indexOf('Văn Khúc') >= 0) tags.push(`${starRef('Xương/Khúc (')}văn bản, giáo dục, truyền thông${starRef(')')}`);
    if (allMQ.indexOf('Thiên Khôi') >= 0 || allMQ.indexOf('Thiên Việt') >= 0) tags.push(`${starRef('Khôi/Việt (')}được bề trên nâng đỡ, hợp tổ chức lớn và đấu thầu${starRef(')')}`);
    if (allMQ.indexOf('Tả Phụ') >= 0 || allMQ.indexOf('Hữu Bật') >= 0) tags.push(`${starRef('Tả/Hữu (')}làm việc đội nhóm, đa nguồn thu${starRef(')')}`);
    if (allMQ.indexOf('Thiên Hình') >= 0 || allMQ.indexOf('Kiếp Sát') >= 0) tags.push(`${starRef('Hình/Kiếp Sát (')}pháp chế, kiểm toán, ngoại khoa, kỹ thuật chính xác${starRef(')')}`);
    if (allMQ.indexOf('Thiên Diêu') >= 0 && allMQ.indexOf('Thiên Y') >= 0) tags.push(`${starRef('Diêu–Y (')}y dược, thẩm mỹ, chăm sóc tâm lý${starRef(')')}`);
    if (allMQ.indexOf('Thiên Trù') >= 0 && (allMQ.indexOf('Hỏa Tinh') >= 0 || allMQ.indexOf('Linh Tinh') >= 0)) tags.push(`${starRef('Trù–Hỏa/Linh (')}F&B, ẩm thực, chế biến${starRef(')')}`);
    if ((allMQ.indexOf('Long Trì') >= 0 || allMQ.indexOf('Phượng Các') >= 0) && (allMQ.indexOf('Tam Thai') >= 0 || allMQ.indexOf('Bát Tọa') >= 0)) tags.push(`${starRef('Long Phượng–Thai Tọa (')}kiến trúc, nội thất, bất động sản${starRef(')')}`);
    if (allMQ.indexOf('Quốc Ấn') >= 0 && (allMQ.indexOf('Thiên Tướng') >= 0 || allMQ.indexOf('Tướng Quân') >= 0)) tags.push(`${starRef('Tướng–Ấn (')}được tín nhiệm nắm thực quyền điều hành${starRef(')')}`);

    // Rủi ro pháp lý / tranh chấp công sở (thuần Nam Phái & Bửu Đình)
    const legalFlags = [];
    [Q, M, P, N].forEach(c => {
      if (hasStar(c, 'Hóa Kỵ') && (hasStar(c, 'Kình Dương') || hasStar(c, 'Thiên Hình'))) {
        legalFlags.push(`${c.cungKey} gặp Hình/Kình–Kỵ`);
      }
      if (hasStar(c, 'Đà La') && hasStar(c, 'Hóa Kỵ') && hasStar(c, 'Đường Phù')) {
        legalFlags.push(`${c.cungKey} gặp Đà–Kỵ–Đường Phù`);
      }
      if ((hasStar(c, 'Quan Phù') || hasStar(c, 'Quan Phủ')) && (hasStar(c, 'Bạch Hổ') || hasStar(c, 'Thái Tuế')) && satIn(c).length) {
        legalFlags.push(`${c.cungKey} có Tuế–Quan Phù/Phủ–Bạch Hổ kèm sát`);
      }
      if (hasStar(c, 'Lưu Hà') && hasStar(c, 'Phi Liêm') && hasStar(c, 'Phục Binh')) {
        legalFlags.push(`${c.cungKey} tụ Tam Ám Hà–Phi–Phục`);
      }
    });
    if (hasStar(Di, 'Hóa Kỵ') && hasStar(N, 'Hóa Kỵ')) {
      legalFlags.push('cả Thiên Di và Nô Bộc cùng mang Kỵ');
    }

    return {
      sysName,
      sysPlain,
      sysDual: `${starRef(`<b>${sysName}</b>`)}${plainOnly(`<b>${sysPlain}</b>`)}`,
      sysDesc,
      tagsText: tags.length ? tags.join('; ') : 'tự lực xây dựng chuyên môn cốt lõi theo năng lực cá nhân',
      legalText: legalFlags.length
        ? `Cảnh báo chứng từ và tranh chấp ${starRef(`(${legalFlags.join('; ')})`)}: mọi thỏa thuận hợp tác, ủy quyền và thanh toán phải lưu văn bản ký tá minh bạch.`
        : `${starRef('Trục Quan – Phụ – Nô ')}${plainOnly('Hồ sơ công việc và quan hệ cộng sự ')}ít tín hiệu tranh chấp pháp lý nặng; vẫn nên chuẩn hóa hợp đồng khi ký dài hạn.`
    };
  }

  // Tuyến Cứu Giải Nam Phái & Hiện Đại (Thiên Lương, Đại Hồng Ân, Khoa sạch Kỵ, Tam Giải, Tứ Đức, Thiên Y)
  function rescueSummary(R, idx) {
    const cells = tptcParts(R, idx).all;
    const active = [];
    cells.forEach(c => {
      const kkC = classifyKhongKiepCuTu(R, c.idx);
      const blocked = c.triet || kkC.tier >= 2;
      if (hasStar(c, 'Thiên Lương') && !blocked && (BRIGHT['Thiên Lương'][c.idx] >= 2 || c.idx === idx)) {
        active.push(`${starRef('<b>Thiên Lương sáng</b> (')}phúc che chở, giải tai${kkC.tier === 1 ? ' [Không Kiếp Tầng 1 chỉ giảm nhẹ]' : ''}${starRef(')')}`);
      }
      if (hasStar(c, 'Hóa Khoa') && !blocked && !hasStar(c, 'Hóa Kỵ')) active.push(`${starRef('<b>Hóa Khoa sạch Kỵ</b> (')}tìm đúng phương pháp chữa${starRef(')')}`);
      if (hasStar(c, 'Ân Quang') && !blocked) active.push(`${starRef('<b>Ân Quang</b> (')}quý nhân nâng đỡ${starRef(')')}`);
      if (hasStar(c, 'Thiên Quý') && !blocked) active.push(`${starRef('<b>Thiên Quý</b> (')}gặp thầy thuốc hợp${starRef(')')}`);
      if ((hasStar(c, 'Đào Hoa') || hasStar(c, 'Hồng Loan')) && (hasStar(c, 'Ân Quang') || hasStar(c, 'Thiên Quý')) && (hasStar(c, 'Thiên Quan') || hasStar(c, 'Thiên Phúc'))) {
        active.push(`${starRef('<b>Đại Hồng Ân (Đào/Hồng + Quang Quý + Quan/Phúc)</b> (')}lực cứu giải lớn${starRef(')')}`);
      } else if ((hasStar(c, 'Đào Hoa') || hasStar(c, 'Hồng Loan')) && (hasStar(c, 'Ân Quang') || hasStar(c, 'Thiên Quý'))) {
        active.push(`${starRef('<b>Quang Quý hội Đào/Hồng</b> (')}hóa giải đúng lúc${starRef(')')}`);
      }
      if (hasStar(c, 'Thiên Giải')) active.push(`${starRef('<b>Thiên Giải</b> (')}tháo gỡ kịp thời${starRef(')')}`);
      if (hasStar(c, 'Địa Giải')) active.push(`${starRef('<b>Địa Giải</b> (')}giảm nhẹ rủi ro${starRef(')')}`);
      if (hasStar(c, 'Giải Thần')) active.push(`${starRef('<b>Giải Thần</b> (')}giải tỏa áp lực${starRef(')')}`);
      if (hasStar(c, 'Thiên Y') && !hasStar(c, 'Hóa Kỵ')) active.push(`${starRef('<b>Thiên Y sạch Kỵ</b> (')}hợp thuốc, mau hồi phục${starRef(')')}`);
      if (hasStar(c, 'Thiên Thọ')) active.push(`${starRef('<b>Thiên Thọ</b> (')}sức bền dẻo dai${starRef(')')}`);
      if (TU_DUC.filter(d => hasStar(c, d)).length >= 2) active.push(`${starRef('<b>Tứ Đức hội tụ</b> (')}sống thiện lành được che chở${starRef(')')}`);
    });
    const cur = R.cells[idx];
    if (cur && cur.tuan && !SAT_7.some(s => hasStar(cur, s)) && catIn(cur).length) {
      active.push(`${starRef('<b>Tuần đơn sạch sát kèm cát</b> (')}giữ sức bền ít phát bệnh nặng${starRef(')')}`);
    }
    if (cur && cur.triet && !cur.tuan && ((hasStar(cur, 'Thái Dương') && BRIGHT['Thái Dương'][cur.idx] <= 1) || (hasStar(cur, 'Thái Âm') && BRIGHT['Thái Âm'][cur.idx] <= 1))) {
      active.push(`${starRef('<b>Triệt đơn đảo sáng Nhật/Nguyệt hãm</b> (')}cải thiện thể lực sau tuổi trẻ${starRef(')')}`);
    }
    return Array.from(new Set(active));
  }

  // Sàng lọc 12 cách cục sức khỏe & tai nạn (Nam Phái + Hiện Đại + Bửu Đình)
  function evalHealthPatterns(R, M, Th, Pd, Tt, N) {
    const four = [M, Th, Pd, Tt];
    const alerts = [];
    const seen = {};
    const addAlert = (k, txt) => { if (!seen[k]) { seen[k] = 1; alerts.push(txt); } };

    four.forEach(c => {
      const tp = tptcStars(R, c.idx);
      const tsh = ['Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'].filter(s => tp.indexOf(s) >= 0);
      if (tsh.length >= 3) addAlert('tsh', `${starRef(`Tứ Sát Hỏa hội trên Tam Phương ${c.cungKey} (${tsh.join(', ')}): `)}${plainOnly(`Áp lực thần kinh tại mảng ${CUNG_PLAIN_LIFE[c.cungKey] || c.cungKey}: `)}dễ bộc phát triệu chứng cấp tính hoặc căng thẳng thần kinh khi lao lực.`);
      const tkh = ['Địa Không', 'Địa Kiếp'].filter(s => tp.indexOf(s) >= 0).concat(c.tuan ? ['Tuần'] : [], c.triet ? ['Triệt'] : []);
      if (tkh.length >= 3) addAlert('tkh', `${starRef(`Tam Không tụ tại ${c.cungKey} (${tkh.join(', ')}): lưu ý câu `)}${plainOnly('Lưu ý nguyên tắc: ')}“bệnh nhẹ gặp thoáng thì mau qua, bệnh nặng kéo dài dễ suy lực” — tránh làm việc kiệt sức.`);
      if ((hasStar(c, 'Thái Dương') && BRIGHT['Thái Dương'][c.idx] === 0 || hasStar(c, 'Thái Âm') && BRIGHT['Thái Âm'][c.idx] === 0) && tp.indexOf('Kình Dương') >= 0 && tp.indexOf('Đà La') >= 0) {
        addAlert('kdn', `${starRef(`Nhật/Nguyệt hãm gặp Kình–Đà trên trục ${c.cungKey}: `)}lưu tâm thị lực, tim mạch và giấc ngủ đều đặn.`);
      }
      if (c.chi === 'Ngọ' && hasStar(c, 'Kình Dương')) {
        addAlert('mdk', `${starRef(`Cách Mã Đầu Đới Kiếm (Kình Dương tại Ngọ ở ${c.cungKey}): `)}đề phòng va chạm cơ học và giữ bình tĩnh khi di chuyển.`);
      }
      if (tp.indexOf('Cự Môn') >= 0 && tp.indexOf('Hóa Kỵ') >= 0 && tp.indexOf('Kiếp Sát') >= 0) {
        addAlert('thuy', `${starRef(`Tổ hợp thủy tai trên trục ${c.cungKey} (Cự–Kỵ–Kiếp Sát): `)}thận trọng sông nước và đồ ăn uống lạnh.`);
      }
      if (['Linh Tinh', 'Văn Xương', 'Đà La', 'Vũ Khúc'].filter(s => tp.indexOf(s) >= 0).length >= 3) {
        addAlert('lxdv', `${starRef(`Tổ hợp Linh–Xương–Đà–Vũ tại trục ${c.cungKey}: `)}theo dõi tim mạch và hạn chế hoạt động nguy hiểm vùng sông nước.`);
      }
      if (tp.indexOf('Hóa Kỵ') >= 0 && tp.indexOf('Phục Binh') >= 0 && (tp.indexOf('Văn Xương') >= 0 || tp.indexOf('Văn Khúc') >= 0)) {
        addAlert('kbxk', `${starRef(`Tổ hợp Kỵ–Binh–Xương/Khúc tại trục ${c.cungKey}: `)}giữ nhịp tim mạch ổn định, tránh thức khuya dồn sức.`);
      }
      if ((tp.indexOf('Thất Sát') >= 0 || tp.indexOf('Phá Quân') >= 0) && (tp.indexOf('Đại Hao') >= 0 || tp.indexOf('Tiểu Hao') >= 0) && tp.indexOf('Hóa Kỵ') >= 0 && (tp.indexOf('Thiên Hình') >= 0 || tp.indexOf('Bệnh Phù') >= 0)) {
        addAlert('sang', `${starRef(`Sát/Phá + Hao + Kỵ + Hình/Bệnh tại trục ${c.cungKey}: `)}cần tầm soát định kỳ tiêu hóa, hạch hoặc khối u lành tính.`);
      }
      const kk2 = tp.indexOf('Địa Không') >= 0 && tp.indexOf('Địa Kiếp') >= 0;
      const sat3 = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'].filter(s => tp.indexOf(s) >= 0).length >= 3;
      if (kk2 && sat3 && tp.indexOf('Thiên Hình') >= 0) {
        addAlert('2k3s1h', `${starRef(`Hội “2 Không 3 Sát 1 Hình” tại trục ${c.cungKey}: `)}chú ý an toàn đi lại, kiểm tra sức khỏe định kỳ mỗi 6 tháng.`);
      }
    });

    // Kiểm tra Quế Sứ Hoa Thương (Văn Xương/Văn Khúc + Thiên Thương/Thiên Sứ tại cung hoặc giáp/Nô-Tật)
    const lm = R.lunar && R.lunar.m ? Number(R.lunar.m) : 0;
    const gioChi = R.gioChi || '';
    const qshtHours = {
      1: ['Dần', 'Thân'], 4: ['Tý', 'Sửu', 'Dần', 'Thìn', 'Ngọ', 'Mùi', 'Thân', 'Tuất'],
      8: ['Tý', 'Dần', 'Mão', 'Thìn', 'Ngọ', 'Thân', 'Dậu', 'Tuất'], 10: ['Sửu', 'Mão', 'Thìn', 'Tỵ', 'Mùi', 'Dậu', 'Tuất', 'Hợi'],
      12: ['Tý', 'Dần', 'Thìn', 'Tỵ', 'Ngọ', 'Thân', 'Tuất', 'Hợi']
    };
    const xuongNo = N && tptcStars(R, N.idx).indexOf('Văn Xương') >= 0;
    const khucTat = tptcStars(R, Tt.idx).indexOf('Văn Khúc') >= 0;
    if ((qshtHours[lm] || []).indexOf(gioChi) >= 0 || (xuongNo && khucTat)) {
      addAlert('qsht', `${starRef('Có dấu hiệu Quế Sứ Hoa Thương (Xương–Thương / Khúc–Sứ): ')}lưu ý dị ứng thuốc, phản ứng thuốc lạ và giữ sức khi làm việc quá tải.`);
    }

    // Sao Tử Vi ("trái tim lá số") bị sát kỵ xâm phạm
    const tvCell = R.cells.find(c => hasStar(c, 'Tử Vi'));
    if (tvCell) {
      const tvSat = tptcStars(R, tvCell.idx).filter(s => SAT_7.indexOf(s) >= 0 || s === 'Hóa Kỵ');
      if (tvSat.length >= 4) addAlert('tv', `${starRef(`Sao Tử Vi (“trái tim lá số”) tại ${tvCell.cungKey} gặp nhiều sát/kỵ (${tvSat.slice(0, 4).join(', ')}): `)}cần giữ nhịp tim mạch, cột sống và tiêu hóa ổn định.`);
    }

    return alerts;
  }

  // Ma trận BĐS & Không gian nhà ở (Nam Phái + Bửu Đình + Hiện Đại, không Phi Hóa)
  function evalDienMatrix(R, D, P, Hu, Tu, Pd, Q) {
    const tpD = tptcStars(R, D.idx);
    const shouldBuy = [];
    const avoid = [];

    if (hasStar(D, 'Hóa Lộc') || hasStar(D, 'Đường Phù') || (hasStar(D, 'Thái Dương') && BRIGHT['Thái Dương'][D.idx] >= 2)) {
      shouldBuy.push(`<b>Nhà mặt tiền / Shophouse:</b> ${starRef('Điền có Lộc khí hoặc Dương sáng/Đường Phù — ')}thuận khai thác kinh doanh, cho thuê thương mại.`);
    }
    if (hasStar(D, 'Thiên Phủ') || hasStar(D, 'Lộc Tồn') || hasStar(D, 'Thiên Đồng') || tpD.indexOf('Thái Âm') >= 0) {
      shouldBuy.push(`<b>Căn hộ / Nhà cho thuê dòng tiền:</b> ${starRef('Kho Điền bền vững (Phủ/Lộc Tồn/Thái Âm) — ')}hợp giữ tài sản sinh thu đều đặn.`);
    }
    if (['Dần', 'Thân', 'Tỵ', 'Hợi'].indexOf(D.chi) >= 0 && (tpD.indexOf('Tả Phụ') >= 0 || tpD.indexOf('Hữu Bật') >= 0)) {
      shouldBuy.push(`<b>Lô góc / Gộp thửa hai mặt thoáng:</b> ${starRef('Điền đóng Tứ Sinh hội Tả Hữu — ')}thuận mở rộng quy mô hoặc kinh doanh nhiều lối tiếp cận.`);
    }
    if ((hasStar(D, 'Phá Quân') || hasStar(D, 'Vũ Khúc') || tpD.indexOf('Đại Hao') >= 0 || tpD.indexOf('Tiểu Hao') >= 0) && (tpD.indexOf('Hóa Lộc') >= 0 || tpD.indexOf('Lộc Tồn') >= 0)) {
      shouldBuy.push(`<b>Nhà cũ cải tạo nâng cấp giá trị:</b> ${starRef('Phá/Vũ/Hao gặp Lộc — ')}sinh lời tốt qua sửa chữa, nâng cấp công năng.`);
    }
    if (hasStar(D, 'Thiên Cơ') || hasStar(D, 'Thái Âm') || tpD.indexOf('Long Trì') >= 0 || tpD.indexOf('Phượng Các') >= 0 || tpD.indexOf('Tam Thai') >= 0) {
      shouldBuy.push(`<b>Đất vườn / BĐS sinh thái:</b> ${starRef('Cơ/Âm/Long Phượng nâng đỡ không gian xanh — ')}hợp tích lũy trung–dài hạn, nghỉ dưỡng.`);
    }
    const kkDien = classifyKhongKiepCuTu(R, D.idx);
    const isPhanViKy = !!(kkDien && kkDien.isMitigatedByPhanViKy);
    const dienSongLoc = detectSongLocNhiHopCuTu(R, D.idx);
    const effDienTier = (kkDien && kkDien.effectiveTier != null) ? kkDien.effectiveTier : (kkDien ? kkDien.tier : 0);

    if (isPhanViKy) {
      shouldBuy.push(`<b>Phản Vi Kỳ Cách (Tam Không + Song Lộc + Hóa Khoa):</b> ${starRef('Điền đắc Song Lộc' + (dienSongLoc.mode === 'nhi_hop' ? ` (qua Nhị Hợp ${esc(dienSongLoc.nhCung)})` : '') + ' và Hóa Khoa chế sát — ')}tay trắng dựng cơ đồ, chấp nhận vất vả xoay vốn vay ngân hàng, áp lực nợ và mua bán cải tạo nhiều lần mà giàu nhờ nhà đất.`);
    } else if (kkDien.hasKKLocal && effDienTier === 1) {
      shouldBuy.push(`<b>Dụng Không Kiếp đòn bẩy BĐS (Tầng 1):</b> ${starRef('Điền có Không Kiếp đơn thuần (không Sát+Hao, không Kỵ/Hình) — ')}ban đầu tích lũy vất vả mới bền, biết quản trị dòng vốn thì dễ <b>vay tiền ngân hàng mua nhà, mua đất</b>.`);
    }
    if (!shouldBuy.length) {
      shouldBuy.push('<b>Nhà ở an cư thực tế vừa tầm vốn:</b> Ưu tiên hạ tầng hoàn chỉnh, pháp lý sạch và tỷ lệ vay an toàn.');
    }

    const dienHasLivingFlaw = isPhanViKy &&
      hasStar(D, 'Phá Quân') &&
      (tpD.indexOf('Địa Không') >= 0 || tpD.indexOf('Địa Kiếp') >= 0 || tpD.indexOf('Thiên Không (BĐ)') >= 0 || tpD.indexOf('Thiên Không(BĐ)') >= 0) &&
      (D.triet || tpD.indexOf('Triệt') >= 0) &&
      ['Hỏa Tinh', 'Linh Tinh', 'Thiên Hư', 'Tuế Phá', 'Thiên Hình'].some(s => tpD.indexOf(s) >= 0);

    if (!isPhanViKy) {
      if (effDienTier === 3) {
        avoid.push(`<b>Cảnh báo Không Kiếp Tầng 3 tại Điền (+ Sát + Hao + Kỵ/Hình — xấu nhất):</b> tuyệt đối tránh giao dịch giấy tay, lách luật hoặc đầu cơ liều lĩnh dễ vướng kiện tụng và vi phạm pháp luật.`);
      } else if (effDienTier === 2) {
        avoid.push(`<b>Không Kiếp Tầng 2 tại Điền (+ Lục sát + Hao Bại):</b> tránh vay nóng vượt quá sức trả nợ hoặc đầu cơ lướt sóng thiếu dự phòng.`);
      }
      if ((hasStar(D, 'Cự Môn') || hasStar(D, 'Thiên Hình') || D.triet) && satIn(D).length) {
        avoid.push(`Tránh đất đồng sở hữu, giấy tay hoặc vướng tranh chấp ranh giới${starRef(' (Điền có Hình/Cự/Triệt kèm sát)')}.`);
      }
      if (hasStar(D, 'Đà La') || hasStar(D, 'Bệnh Phù') || hasStar(nhiHopCell(R, D.idx), 'Địa Kiếp') || D.triet) {
        avoid.push(`Tránh nhà hẻm cụt, nền thấp ẩm hoặc khu quy hoạch treo${starRef(' (Đà/Bệnh/Triệt hoặc Nhị Hợp Kiếp)')}.`);
      }
    } else {
      avoid.push(`Giữ kỷ luật tính toán${starRef(' (nhờ Hóa Khoa chế sát)')} để kiểm soát áp lực trả nợ và hồ sơ pháp lý khi giao dịch nhiều vòng.${dienHasLivingFlaw ? ' Chọn môi trường sống yên tĩnh và giữ nếp gọn gàng (dễ vướng hàng xóm ồn ào hoặc nhà hay bừa bộn dù chăm dọn).' : ''}`);
    }
    if (tpD.indexOf('Lưu Hà') >= 0 && tpD.indexOf('Phi Liêm') >= 0 && tpD.indexOf('Phục Binh') >= 0) {
      avoid.push(`${starRef('Có Tam Ám Hà–Phi–Phục: ')}kiểm tra kỹ quy hoạch, công chứng sang tên rõ ràng tránh thất lạc giấy tờ.`);
    }
    if (!isPhanViKy && (hasStar(D, 'Hóa Khoa') || hasStar(D, 'Hóa Kỵ'))) {
      avoid.push(`${starRef('Điền mang khí Tĩnh (Khoa/Kỵ): ')}tránh lướt sóng dùng đòn bẩy vay nóng ngắn hạn.`);
    }

    const daAtPhu = hasStar(P, 'Đà La')
      ? `${starRef('Phụ Mẫu có Đà La (')}tránh mặt sau trũng thấp, đất yếu${starRef(')')}.`
      : `Mặt sau${starRef(' (Phụ Mẫu)')} kín gió, vững chãi.`;
    const fengshui6 = `<b>Mặt tiền</b>${starRef(` (Điền ${esc(D.chi)})`)} cần sáng thoáng; <b>mặt sau</b>${starRef(` (Phụ ${esc(P.chi)})`)}: ${daAtPhu} Hai cánh <b>trái – phải</b>${starRef(` (Huynh ${esc(Hu.chi)} – Tử ${esc(Tu.chi)})`)} cân đối ánh sáng; <b>gia phong</b>${starRef(` (Phúc ${esc(Pd.chi)})`)} và <b>góc làm việc</b>${starRef(` (Quan ${esc(Q.chi)})`)} giữ sinh khí.`;

    const ttDien = D.tuan && D.triet
      ? `${starRef('Tuần – Triệt tại Điền: ')}Trước 30–35t nên tích tiền mặt chờ cơ hội, tránh đứng tên vội.`
      : (D.tuan ? `${starRef('Tuần tại Điền: ')}Giữ đất chậm mà chắc, hợp nhà gần khoảng thoáng, cây xanh.`
        : (D.triet ? (isPhanViKy
            ? `${starRef('Triệt tại Điền (van giảm nhiệt): ')}Giảm bớt hung sát nhưng giai đoạn đầu dễ chuyển trọ, đổi chỗ ở nhiều lần mới an cư.`
            : `${starRef('Triệt tại Điền: ')}Hay chuyển chỗ ở thời trẻ hoặc mua sửa lại, cần soi kỹ quy hoạch.`)
          : `${starRef('Điền không vướng Tuần–Triệt: ')}Giao dịch nhà đất thuận đà khi đúng thời điểm.`));

    return { shouldBuy, avoid, fengshui6, ttDien, isPhanViKy, dienSongLoc };
  }

  // Tương quan Thiên Can trụ với Ngũ hành Bản mệnh (dùng R.hanhMenhTen, tách biệt với R.hanh là Cục)
  function evalCanHanhRel(canStr, hanhMenhId, hanhMenhLabel) {
    const hCan = CAN_HANH[canStr];
    const mName = hanhMenhLabel || HANH_NAME[hanhMenhId] || '';
    if (!hCan || !hanhMenhId) return 'tương tác trung hòa với bản mệnh';
    if (hCan === hanhMenhId) return `hành ${HANH_NAME[hCan]} đồng hòa bản mệnh ${mName}, khí thuận dễ tự chủ`;
    if (SINH_MAP[hCan] === hanhMenhId) return `hành ${HANH_NAME[hCan]} sinh bản mệnh ${mName}, được thiên thời nâng đỡ`;
    if (SINH_MAP[hanhMenhId] === hCan) return `hành ${HANH_NAME[hCan]} — được bản mệnh ${mName} sinh xuất cho, cần đầu tư công sức trước mới thu quả`;
    if (KHAC_MAP[hCan] === hanhMenhId) return `hành ${HANH_NAME[hCan]} khắc bản mệnh ${mName}, áp lực rèn luyện cao nên làm chắc từng bước`;
    return `hành ${HANH_NAME[hCan]} — bị bản mệnh ${mName} chế khắc, chủ động mở đường nhưng không được chủ quan`;
  }

  // Phép Cổ kiếm Can–Chi của chính trụ Đại vận hoặc Năm xem (Tử Vi Dễ Hiểu — Mục 51)
  function evalCoKiemCanChi(canStr, chiStr) {
    const hCan = CAN_HANH[canStr];
    const hChi = CHI_HANH[chiStr];
    if (!hCan || !hChi) return { name: 'Trung hòa', desc: 'Can và Chi vận hành cân bằng' };
    if (KHAC_MAP[hCan] === hChi) {
      return {
        name: 'Tài cách (Can khắc Chi)',
        desc: `${canStr} (${HANH_NAME[hCan]}) khắc ${chiStr} (${HANH_NAME[hChi]}) — chủ thắng được hoàn cảnh, đầu giai đoạn cần bỏ sức khai phá nhưng hậu vận thu thành tựu lớn`
      };
    }
    if (KHAC_MAP[hChi] === hCan) {
      return {
        name: 'Quan Sát cách (Chi khắc Can)',
        desc: `${chiStr} (${HANH_NAME[hChi]}) khắc ${canStr} (${HANH_NAME[hCan]}) — hoàn cảnh thử thách áp lực cao, cần kiên nhẫn giữ kỷ luật và tránh thị phi công luận`
      };
    }
    if (SINH_MAP[hChi] === hCan) {
      return {
        name: 'Ấn cách (Chi sinh Can)',
        desc: `${chiStr} (${HANH_NAME[hChi]}) sinh ${canStr} (${HANH_NAME[hCan]}) — gặp môi trường nâng đỡ, tự chủ nắm thế chủ động và càng về sau càng thuận`
      };
    }
    if (SINH_MAP[hCan] === hChi) {
      return {
        name: 'Thực Thương cách (Can sinh Chi)',
        desc: `${canStr} (${HANH_NAME[hCan]}) sinh ${chiStr} (${HANH_NAME[hChi]}) — thuận lòng đại chúng, hợp hợp tác tập thể nhưng cần nương theo xu thế chung`
      };
    }
    return {
      name: 'Kình Dương / Tỷ Kiếp cách (Can hòa Chi)',
      desc: `${canStr} và ${chiStr} đồng hành ${HANH_NAME[hCan]} — ý chí tự chủ rất mạnh, quyết liệt bứt phá nhưng cần tránh cực đoan nóng vội`
    };
  }

  // Chấm điểm 12 Đại vận thuần Nam Phái Mới (Chính tinh Miếu/Hãm + Cát/Sát + Tuần/Triệt + Tương hợp tinh hệ & Ngũ hành Bản mệnh)
  function evalDaiVanNPM(R, c, M, hanhMenhId) {
    const tp = tptcStars(R, c.idx);
    let sc = 52;
    // 1. Độ sáng Chính tinh tại cung Đại vận
    sc += (brightScore(R, c) - 1.5) * 9;
    // 2. Cát tinh vs Sát tinh tại bản cung & Tam Phương Tứ Chính
    const catHere = catIn(c).length;
    const satHere = satIn(c).length;
    const catTp = tp.filter(s => CAT_ALL.indexOf(s) >= 0).length;
    const satTp = tp.filter(s => SAT_ALL.indexOf(s) >= 0).length;
    sc += (catHere - satHere) * 3.5 + (catTp - satTp) * 1.6;

    // 3. Tuần / Triệt đúng hay sai cách tại Đại vận
    const neHit = NE_TUAN_TRIET.filter(s => hasStar(c, s));
    const isVcd = !c.chinh || !c.chinh.length;
    const isHam = (c.chinh || []).some(s => BRIGHT[s] && BRIGHT[s][c.idx] === 0);
    if (c.tuan || c.triet) {
      if (isVcd || isHam || satHere >= 2) sc += 4;
      else if (neHit.length) sc -= 5;
    }

    // 4. Tương hợp tinh hệ Hậu Thiên với Mệnh (12:10 Mục 54)
    const mStars = effMain(R, M).stars;
    const cStars = effMain(R, c).stars;
    const mTpvt = mStars.some(s => ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'].indexOf(s) >= 0);
    const mSpt = mStars.some(s => ['Thất Sát', 'Phá Quân', 'Tham Lang'].indexOf(s) >= 0);
    const cTpvt = cStars.some(s => ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'].indexOf(s) >= 0);
    const cSpt = cStars.some(s => ['Thất Sát', 'Phá Quân', 'Tham Lang'].indexOf(s) >= 0);
    let sysRel = 'đồng nhịp ổn định với bản tính cốt lõi';
    if (mTpvt && cSpt) { sc -= 3; sysRel = `${starRef('Mệnh Tử Phủ vào vận Sát Phá Tham (')}giai đoạn nhiều biến động thử thách buộc bạn đổi mới${starRef(')')}`; }
    else if (mSpt && cTpvt) { sc += 3; sysRel = `${starRef('Mệnh Sát Phá Tham vào vận Tử Phủ (')}giai đoạn lập trật tự và thu thành quả vững chắc${starRef(')')}`; }
    else if (isVcd && (c.tuan || c.triet) && tp.indexOf('Hóa Lộc') >= 0 && tp.indexOf('Lộc Tồn') >= 0) {
      sc += 8; sysRel = `${starRef('Vô Chính Diệu đắc Không hội Song Lộc (')}cơ hội bứt phá mạnh mẽ${starRef(')')}`;
    }

    // 5. Ngũ hành Địa Chi Đại vận với Bản mệnh (R.hanhMenhTen)
    const hChi = CHI_HANH[c.chi];
    if (hanhMenhId && hChi) {
      if (hChi === hanhMenhId || SINH_MAP[hChi] === hanhMenhId) sc += 3;
      else if (KHAC_MAP[hChi] === hanhMenhId) sc -= 3;
    }

    const score = Math.max(26, Math.min(93, Math.round(sc)));
    const badge = score >= 70 ? 'Thuận khí' : (score >= 56 ? 'Khá sáng' : (score >= 46 ? 'Trung bình' : 'Thận trọng'));
    const plainNote = score >= 70
      ? 'thuận mở rộng'
      : (score >= 56
        ? 'khá sáng, tiến đều'
        : (score >= 46
          ? 'đi chắc từng bước'
          : 'nên giữ gốc an toàn'));
    return { score, badge, sysRel, plainNote };
  }

  function describeStarsBrief(list, limit) {
    return list.slice(0, limit || 3).map(s => STAR_NOTE[s] ? `${s} (${STAR_NOTE[s]})` : s).join(', ');
  }

  function focusActionAdvice(R, focusPal) {
    const k = focusPal.cungKey;
    if (k === 'Tài Bạch') return 'tách riêng tài khoản thu – chi, trích quỹ dự phòng trước khi chi tiêu và tránh đầu tư cảm tính';
    if (k === 'Quan Lộc') return 'tập trung sâu vào một mũi nhọn chuyên môn, chuẩn hóa quy trình và tránh nhảy việc theo cảm xúc';
    if (k === 'Phu Thê') return 'giữ đối thoại bình tĩnh, không mang áp lực bên ngoài về nhà và tôn trọng ranh giới riêng của bạn đời';
    if (k === 'Điền Trạch') return 'ưu tiên giữ thanh khoản tiền mặt, rà soát kỹ giấy tờ sở hữu và tránh vay đòn bẩy quá sức';
    if (k === 'Phúc Đức') return 'giảm bớt suy diễn lo âu bằng thói quen thiền, đọc sách hoặc hoạt động thiện nguyện định kỳ';
    return 'khám sức khỏe định kỳ, ngủ đúng giờ và rèn kỷ luật nội tâm để giữ nền thể lực ổn định';
  }

  function cardSections(title, sections, klText, cls) {
    const body = (sections || []).map(sec => {
      const h = sec.h ? `<div class="npm-subh">${esc(sec.h)}</div>` : '';
      const ps = (sec.p || []).filter(Boolean).map(p => {
        if (typeof p === 'object' && p.html) {
          return `<p class="npm-prose${p.starRow ? ' vqv-star-row' : ''}">${p.html}</p>`;
        }
        return `<p class="npm-prose">${p}</p>`;
      }).join('');
      const lis = (sec.ul || []).filter(Boolean).map(x => {
        if (typeof x === 'object' && x.html) {
          return `<li${x.starRow ? ' class="vqv-star-row"' : ''}>${x.html}</li>`;
        }
        return `<li>${x}</li>`;
      }).join('');
      return `${h}${ps}${lis ? `<ul class="npm-ul">${lis}</ul>` : ''}`;
    }).join('');
    return `<div class="npm-card${cls ? ' ' + cls : ''}"><div class="npm-ct">${esc(title)}</div>${body}${klText ? `<div class="npm-kl">👉 <b>Tổng kết:</b> ${klText}</div>` : ''}</div>`;
  }

  function thLNForYear(R) {
    const bang = (R.opts && R.opts.bang) || 'luong';
    const lc = (((R.nx || 2026) - 4) % 10 + 10) % 10;
    const arr = TH_PHO[lc].slice();
    if (bang === 'luong' && lc === 6) { arr[2] = 'Thiên Đồng'; arr[3] = 'Thái Âm'; }
    return arr;
  }

  const NPM_TABS = [
    ['tinhcach', '🧠 Tính cách', 'Mệnh – Thân, Vòng Thái Tuế, Tuần – Triệt & Cổng tâm lý'],
    ['taichinh', '💰 Tài chính', '3 Kho Tài–Huynh–Điền, Tụ–Tán (Lộc và Không) & Dòng tiền'],
    ['congviec', '💼 Công việc sự nghiệp', '4 Hệ nghề nghiệp, Bàng tinh Bửu Đình & Pháp lý công sở'],
    ['tinhcam', '💞 Tình cảm', 'Phu Thê, Nô Bộc hậu vận, Phúc Đức & Ứng kỳ Tam Tài'],
    ['benhtat', '🩺 Bệnh tật', 'Tạng phủ, 28 sao cơ thể, Sát cục & Tuyến cứu giải'],
    ['khac', '🧩 Các vấn đề khác', 'Thiên Di, Nô Bộc & Mạng lưới Lục thân'],
    ['tongquan', '🏛️ Tổng quan & Cách cục', 'Sơ đồ Gốc 6 cung, Ngôi Tử Vi, Niên Hóa & Tuần – Triệt'],
    ['vanhan', '⏳ Đại vận & Lưu niên', '12 Đại vận, Cổ kiếm Can–Chi, 9 Sao Lưu & Lưu Tứ Hóa'],
    ['dientrach', '🏠 Nhà đất & Bất động sản', 'Điền Trạch, 6 phương vị không gian & Phân khúc BĐS'],
    ['caivan', '🌱 Cải vận & Ứng dụng', 'Mệnh do tâm tạo, Trụ Mệnh–Tài–Quan & Lộ trình 3 tầng']
  ];

  function buildModules(R) {
    if (!R || !Array.isArray(R.cells) || R.cells.length !== 12 || R.cells.some(c => !c || typeof c.chi !== 'string')) return null;
    const byKey = {};
    R.cells.forEach(c => { if (c && c.cungKey) byKey[c.cungKey] = c; });
    const M = byKey['Mệnh'] || R.cells[0];
    const P = byKey['Phụ Mẫu'] || R.cells[MOD12(M.idx + 1)];
    const Pd = byKey['Phúc Đức'] || R.cells[MOD12(M.idx + 2)];
    const D = byKey['Điền Trạch'] || R.cells[MOD12(M.idx + 3)];
    const Q = byKey['Quan Lộc'] || R.cells[MOD12(M.idx + 4)];
    const N = byKey['Nô Bộc'] || R.cells[MOD12(M.idx + 5)];
    const Di = byKey['Thiên Di'] || R.cells[MOD12(M.idx + 6)];
    const Tt = byKey['Tật Ách'] || R.cells[MOD12(M.idx + 7)];
    const Tb = byKey['Tài Bạch'] || R.cells[MOD12(M.idx + 8)];
    const Tu = byKey['Tử Tức'] || R.cells[MOD12(M.idx + 9)];
    const Pt = byKey['Phu Thê'] || R.cells[MOD12(M.idx + 10)];
    const Hu = byKey['Huynh Đệ'] || R.cells[MOD12(M.idx + 11)];
    const Th = R.cells.find(c => c.cung && c.cung.indexOf('(Thân)') >= 0) || M;
    const who = subjName(R);
    const whoHtml = esc(who);
    const hanhMenhId = getBanMenhHanhId(R);
    const thanAge = CUC_THAN_AGE[R.cucTen] || 24;

    const emM = effMain(R, M);
    const emTh = effMain(R, Th);
    const emTb = effMain(R, Tb);
    const emQ = effMain(R, Q);
    const emPt = effMain(R, Pt);
    const emTt = effMain(R, Tt);
    const emD = effMain(R, D);

    // ------------------------------------------------------------------
    // 1. TÍNH CÁCH
    // ------------------------------------------------------------------
    const tpM = tptcStars(R, M.idx);
    const hcM = evalHangChi(R, M.idx);
    const catM = catIn(M);
    const satM = satIn(M);
    const catTptcM = tpM.filter(s => CAT_6.indexOf(s) >= 0 || ['Lộc Tồn', 'Thiên Mã', 'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý'].indexOf(s) >= 0);
    const satTptcM = tpM.filter(s => SAT_6.indexOf(s) >= 0 || ['Thiên Hình', 'Hóa Kỵ'].indexOf(s) >= 0);
    const thanTraits = emTh.stars.slice(0, 2).map(s => (TRAIT_CORE[s] || '').split(',')[0]).filter(Boolean).join(' – ') || 'linh hoạt thực tế';
    const thanTxt = Th.idx === M.idx
      ? `${starRef(`<b>Thân Mệnh đồng cung</b> tại ${esc(M.chi)} giúp `)}${plainOnly('Từ trẻ tới hậu vận, ')}ý chí và hành động nhất quán một mạch, tự làm tự chịu.`
      : `Từ ngưỡng ${starRef('tuổi Cục (')}<b>${thanAge} tuổi</b>${starRef(` theo ${esc(R.cucTen || '')}`)}${starRef(')')}, ${starRef(`<b>Thân cư ${esc(Th.cungKey)} (${esc(Th.chi)})</b> tọa ${esc(brightDesc(R, Th))} tiếp nhận dần vai trò hậu vận từ Mệnh (Dương — khởi đầu) sang Thân (Âm — kết quả), pha nét `)}${plainOnly(`bạn chuyển trọng tâm hậu vận sang phương diện <b>${esc(CUNG_PLAIN_LIFE[Th.cungKey] || Th.cungKey)}</b>, bộc lộ rõ nét tính cách `)}${thanTraits}.`;
    const thanBlind = Th.idx !== M.idx ? evalMainInsight(R, Th, 1) : '';
    const menhTuanThanTriet = (M.tuan && Th.triet)
      ? `${starRef('Khẩu quyết Nam Phái <i>“Mệnh Tuần Thân Triệt cần Cơ Nguyệt Đồng Lương”</i> nhắc rằng ')}${plainOnly('Điểm sáng càng lớn về sau là ')}sự mềm mại, điềm tĩnh và bền bỉ sẽ càng về hậu vận càng tỏa sáng.`
      : ((M.triet && Th.tuan)
        ? `${starRef('Khẩu quyết Nam Phái <i>“Mệnh Triệt Thân Tuần cần Vô Chính Diệu”</i> cho thấy ')}${plainOnly('Giai đoạn đầu đời nhiều rèn giũa sẽ ')}giúp bản lĩnh thực tế trưởng thành rất rõ.`
        : '');
    const buuDinhPairM = [];
    if (hasStar(M, 'Hỏa Tinh')) buuDinhPairM.push(`${starRef('Hỏa Tinh: ')}nóng bùng nhanh — hạ nhiệt trước khi quyết`);
    if (hasStar(M, 'Linh Tinh')) buuDinhPairM.push(`${starRef('Linh Tinh: ')}trực giác sắc — tránh giữ ấm ức lâu`);
    if (hasStar(M, 'Kình Dương')) buuDinhPairM.push(`${starRef('Kình Dương: ')}phản ứng trực diện — cần mềm lời`);
    if (hasStar(M, 'Đà La')) buuDinhPairM.push(`${starRef('Đà La: ')}kiên trì — tránh do dự lỡ cơ hội`);

    const tinhcach = cardSections(`Bản Chất Tính Cách, Cổng Tâm Lý & Chuyển Pha Mệnh – Thân Của ${who}`, [
      {
        h: '1) Hạt Giống Bản Mệnh – Cục – Mùa Sinh & Chuyển Pha Mệnh – Thân',
        p: [
          `${evalMenhCucSeason(R)} <b>Mệnh</b> ${starRef(`tại <b>${esc(M.can)} ${esc(M.chi)}</b> tọa ${esc(brightDesc(R, M))}, `)}${evalTrangSinh(M)}. ${evalMainInsight(R, M)} ${starRef(`Hàng Chi Tam Hợp thuộc <b>${hcM.name}</b> — `)}${plainOnly('Cốt cách tự nhiên ')}${hcM.desc}.${getBacSiAt(M)}`,
          `${evalAmDuongStarGender(R, M)} ${thanTxt}${thanBlind ? ` ${starRef('Về hậu vận cung Thân: ')}${plainOnly('Hậu vận: ')}${thanBlind}` : ''}`
        ]
      },
      {
        h: '2) Tam Phương Tứ Chính, Nhị Hợp, Giáp Cung & Tuần – Triệt',
        p: [
          `${starRef('<b>Tam Phương Tứ Chính</b> gồm ')}${starRef(`đối cung <b>Thiên Di (${esc(Di.chi)})</b> — `)}${plainOnly('Khi ra giao tiếp bên ngoài, bạn ')}${explainDomainStars(R, Di, 'external')}. ${starRef(`Hai cánh <b>Tài Bạch (${esc(Tb.chi)})</b> và <b>Quan Lộc (${esc(Q.chi)})</b> định hình cách nghĩ thực tế: `)}${plainOnly('Cách nhìn tiền bạc hướng tới ')}${explainDomainStars(R, Tb, 'money')}; còn khi vào việc thì ${explainDomainStars(R, Q, 'work')}. ${starRef('Trên trục hội tụ có ')}${plainOnly('Yếu tố bổ trợ gồm ')}${catTptcM.length ? describeStarsDual(catTptcM, 2) : 'sự thanh tĩnh tự chủ'}${satTptcM.length ? `; xen kẽ ${describeStarsDual(satTptcM, 2)} tạo độ sắc bén` : '; ít xung đột nên tâm tính ôn hòa'}.`,
          `${[evalTuanTriet(R, M), menhTuanThanTriet, evalNhiHop(R, M.idx, 'hậu thuẫn tâm lý ngầm'), evalGiap(R, M.idx)].filter(Boolean).join(' ')}`
        ]
      },
      {
        h: '3) Cổng Tâm Lý, Phúc Đức & Bàng Tinh Định Đoạt Sắc Thái',
        p: [
          `${evalPsychGate(R, M, Th, Pd, Tt)} ${starRef(`Cung <b>Phúc Đức (${esc(Pd.chi)})</b> (${esc(shortMain(R, Pd))}) phản ánh `)}${plainOnly('Nền tinh thần gia đình cho thấy ')}${catIn(Pd).length >= satIn(Pd).length ? 'gốc tâm thức vững, biết tự cân bằng' : 'tâm trí dễ suy nghĩ sâu khi dồn nén'}: tâm an thì hành động sáng suốt.`
        ],
        ul: [
          `<b>Sắc thái bổ trợ${starRef(` (Bàng tinh Mệnh &amp; Phúc ${esc(Pd.chi)})`)}:</b> ${starRef('Mệnh có ')}${catM.length ? describeStarsDual(catM, 2) : 'khí thanh tĩnh'}${buuDinhPairM.length ? `; ${buuDinhPairM.slice(0, 2).join('; ')}` : (satM.length ? `; tiết chế ${describeStarsDual(satM, 2)}` : '; ít góc cạnh nặng')}. ${starRef('Phúc Đức có ')}${plainOnly('Nếp tinh thần: ')}${catIn(Pd).length ? describeStarsDual(catIn(Pd), 2) : 'nền ổn định'}${satIn(Pd).length ? `, tiết chế ${describeStarsDual(satIn(Pd), 1)}` : ''}.`,
          `<b>Xu hướng tự nhiên${starRef(' (Niên Tứ Hóa tại Tam Phương Mệnh)')}:</b> ${evalNienHoaTptc(R, M)}`
        ]
      }
    ], `Phát huy điểm sáng cốt cách ${starRef(`${hcM.name} (`)}${hcM.desc.split(',')[0]}${starRef(')')}, nương theo độ chín từ ngưỡng ${thanAge} tuổi${starRef(` của Thân cư ${esc(Th.cungKey)}`)} và kiểm soát điểm mù tính cách giúp ${whoHtml} vững từ nội tâm ra hành động.`);

    // ------------------------------------------------------------------
    // 2. TÀI CHÍNH (Làm chủ vs Làm công, Nguồn tiền, 3 Kho & Tụ–Tán)
    // ------------------------------------------------------------------
    const tpTb = tptcStars(R, Tb.idx);
    const hasSongLoc = tpTb.indexOf('Hóa Lộc') >= 0 && tpTb.indexOf('Lộc Tồn') >= 0;
    const hasLocMa = tpTb.indexOf('Thiên Mã') >= 0 && (tpTb.indexOf('Hóa Lộc') >= 0 || tpTb.indexOf('Lộc Tồn') >= 0);
    const hcTb = evalHangChi(R, Tb.idx);
    const satTb = satIn(Tb);
    const catTb = catIn(Tb);
    const tamKho = evalTamKho(R, Tb, Hu, D, Pd);
    const songHaoMaoDau = (['Mão', 'Dậu'].indexOf(Tb.chi) >= 0 && (hasStar(Tb, 'Đại Hao') || hasStar(Tb, 'Tiểu Hao')))
      ? `${starRef(`Tài Bạch tại <b>${Tb.chi}</b> gặp Song Hao (cách <i>“Chúng thủy triều Đông”</i> — rất ưa Cự Cơ xoay dòng tiền lớn, tối hiềm Hóa Lộc đồng cung gây xả vốn quá tay).`)}${plainOnly('Dòng tiền có lực luân chuyển rất lớn theo thị trường, nhưng tuyệt đối không mở rộng chi tiêu quá tay khi thấy lợi nhuận tăng nhanh.')}`
      : '';
    const trietTaiNote = Tb.triet
      ? (Th.idx !== Tb.idx
        ? `${starRef('Theo khẩu quyết cầu tài, <b>Triệt đóng Tài Bạch khi Thân không cư Tài</b> không mặc định nghèo — ngược lại ')}${plainOnly('Giai đoạn đầu giữ tiền dễ bị gián đoạn, nhưng nếu giữ kỷ luật ngân sách thì ')}giúp kiểm soát chi tiêu triệt để và tích lũy chắc dần.`
        : `${starRef('<b>Thân cư Tài Bạch lại gặp Triệt</b> nên ')}${plainOnly('Giai đoạn đầu tích lũy hay bị đứt quãng giữa chừng, ')}cần thiết lập trích quỹ tiết kiệm tự động ngay khi nhận thu nhập.`)
      : '';
    const isHangThien = (tpTb.indexOf('Thái Dương') >= 0 && tpTb.indexOf('Thái Âm') >= 0) || hasSongLoc || (['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].every(h => tpTb.indexOf(h) >= 0));
    const isHangDia = ['Thìn', 'Tuất', 'Sửu', 'Mùi'].indexOf(Tb.chi) >= 0 && ['Thiên Phủ', 'Vũ Khúc', 'Lộc Tồn', 'Hóa Lộc'].some(s => hasStar(Tb, s));
    const tierTxt = isHangThien
      ? `<b>Tầm vóc dòng tiền vĩ mô:</b> ${starRef('Hội song cát hoặc Nhật Nguyệt/Tam Kỳ sáng, ')}có khả năng kết nối đa ngành, làm thương hiệu và mở rộng quy mô tài chính lớn.`
      : (isHangDia
        ? `<b>Tầm vóc tích lũy kho tàng:</b> ${starRef('Đóng Tứ Mộ kết hợp tài tinh thực tế, ')}mạnh về nắm giữ tài sản, bất động sản và dòng tiền dài hạn.`
        : `<b>Tầm vóc thực lực chuyên môn:</b> Tài lộc đi lên vững chắc từ kỹ năng nghề nghiệp, chữ tín cá nhân và kỷ luật dòng tiền.`);

    const taichinh = cardSections(`Tài Chính, Làm Chủ vs Làm Công, 3 Kho & Tụ – Tán Của ${who}`, [
      {
        h: '1) Làm Chủ Hay Làm Công, Nguồn Tiền & Cấu Trúc Thu Nhập',
        p: [
          `${evalChuVsCong(R, M, Q, Tb, Di, N)} ${starRef(`Cung <b>Tài Bạch tại ${esc(Tb.can)} ${esc(Tb.chi)}</b> an ${esc(brightDesc(R, Tb))}, `)}${plainOnly('Nhịp dòng tiền mang tính ')}${evalTrangSinh(Tb)}. ${plainOnly('Cách tạo tiền gắn với ')}${emTb.stars.slice(0, 1).map(s => `${starRef(`<b>${esc(s)}</b> chủ `)}${WEALTH_SRC[s] || ''}`).join('') || 'sự linh hoạt nghề nghiệp'}.${getBacSiAt(Tb)}`,
          `${[evalIncomeChannels(R, M, Q, Tb, Di, D, N, Pd), tierTxt, trietTaiNote || evalTuanTriet(R, Tb), songHaoMaoDau, evalNhiHop(R, Tb.idx, 'cho thấy kênh hỗ trợ hoặc khoản chi liên đới'), evalGiap(R, Tb.idx)].filter(Boolean).join(' ')}`
        ]
      },
      {
        h: '2) Quy Tắc 3 Kho (Tài – Huynh – Điền) & Cơ Chế Tụ – Tán (Lộc và Không)',
        p: [
          `${tamKho.flowNote} ${starRef(`Trong <b>Tam Phương Tứ Chính</b>, Tài Bạch nối Phúc – Mệnh – Quan theo Hàng Chi <b>${hcTb.name}</b>.`)}`
        ],
        ul: [
          ...tamKho.list,
          evalTinhKhong(R, Tb.idx)
        ]
      },
      {
        h: '3) Đòn Bẩy Tăng Thu Nhập, Phân Bổ Vốn & Cảnh Báo Phá Tài',
        ul: [
          `<b>Động lực tài lộc${starRef(' (Lộc – Mã &amp; Niên Hóa)')}:</b> ${[
            `${hasSongLoc ? `${starRef('<b>Song Lộc</b> tạo ')}lực tụ tài mạnh` : (tpTb.indexOf('Hóa Lộc') >= 0 || tpTb.indexOf('Lộc Tồn') >= 0 ? `${starRef('Lộc tinh giúp ')}giữ nguồn thu ổn định` : 'Tích lũy bền theo chuyên môn')}${hasLocMa ? `; thêm ${starRef('<b>Lộc Mã giao trì</b> ')}thuận giao thương mở rộng xa.` : '.'}`,
            catTb.length ? `Điểm cộng: ${describeStarsDual(catTb, 1)}.` : '',
            satTb.length ? `Tiết chế: ${describeStarsDual(satTb, 1)}.` : '',
            evalNienHoaTptc(R, Tb)
          ].filter(Boolean).join(' ')}`,
          `<b>Phân bổ dòng tiền:</b> Dành 50–60% cho vận hành, tách cố định 20–30% vào quỹ dự phòng 6–12 tháng${starRef(' (Huynh Đệ)')} và khóa phần dư vào tài sản cố định${starRef(' (Điền Trạch)')}.`,
          `<b>Kiểm soát rủi ro mất tiền:</b> ${evalMoneyWarnings(R, Tb, D)}`
        ]
      }
    ], `Chọn đúng thế ${brightScore(R, Tb) > brightScore(R, Q) + 0.3 ? 'tự chủ doanh số/kinh doanh' : (brightScore(R, Q) > brightScore(R, Tb) + 0.3 ? 'phát triển qua chức vụ và hệ thống tổ chức' : 'kết hợp nền tổ chức vững với kênh tích sản riêng')}, giữ nguyên tắc 3 kho (lưu động – dự phòng – tích sản) và tuyệt đối không hùn vốn cảm tính khi thiếu chứng từ.`);

    // ------------------------------------------------------------------
    // 3. CÔNG VIỆC SỰ NGHIỆP
    // ------------------------------------------------------------------
    const tpQ = tptcStars(R, Q.idx);
    const hcQ = evalHangChi(R, Q.idx);
    const catQ = catIn(Q);
    const satQ = satIn(Q);
    const jobStars = Array.from(new Set(emQ.stars.concat(emM.stars))).slice(0, 2);
    const satTt = satIn(Tt);
    const careerSys = evalCareerSystem(R, M, Q, Tt, N, P, Di);
    const mqGap = Math.abs(brightScore(R, M) - brightScore(R, Q));
    const mqSyncTxt = mqGap <= 0.6
      ? `${starRef('Trục <b>Mệnh – Quan</b> đồng pha về nội lực, ')}${plainOnly('Năng lực cá nhân và môi trường công việc tương xứng nhau, ')}dễ biến tư duy cá nhân thành thành quả nghề nghiệp.`
      : (brightScore(R, Q) > brightScore(R, M)
        ? `${starRef('Cung Quan Lộc sáng hơn cung Mệnh: ')}Môi trường và tổ chức tốt hơn sức tự bươn, nên tận dụng bệ phóng hệ thống.`
        : `${starRef('Cung Mệnh vững hơn Quan Lộc: ')}Năng lực cá nhân vượt khuôn khổ chức danh, hợp tự xây thương hiệu hoặc chuyên gia độc lập.`);
    const maQue = (hasStar(Q, 'Thiên Mã') || hasStar(M, 'Thiên Mã')) && ((Q.tuan || Q.triet) || (M.tuan || M.triet))
      ? `${starRef('Ghi nhận thế <b>Thiên Mã gặp Tuần/Triệt (“Mã què”)</b>: ')}giai đoạn đầu dễ đổi hướng hoặc nhảy việc, nên bám chắc một chuyên môn lõi ít nhất 3–5 năm.`
      : '';

    const congviec = cardSections(`Sự Nghiệp, Định Hướng Nghề & Pháp Lý Công Sở Của ${who}`, [
      {
        h: '1) Định Vị Sự Nghiệp, Nhóm Nghề Cốt Lõi & Sự Phối Hợp Gia Đình',
        p: [
          `${starRef(`Cung <b>Quan Lộc tại ${esc(Q.can)} ${esc(Q.chi)}</b> tọa ${esc(brightDesc(R, Q))}, `)}${plainOnly('Nền công danh mang nhịp ')}${evalTrangSinh(Q)}. ${starRef(`Trong Tam Phương, Quan Lộc đối <b>Phu Thê (${esc(Pt.chi)})</b> (${esc(shortMain(R, Pt))}), liên thông <b>Mệnh (${esc(M.chi)})</b> – <b>Tài (${esc(Tb.chi)})</b> theo Hàng Chi <b>${hcQ.name}</b>.`)}${plainOnly(`Công việc gắn với hòa khí gia đình và cách xoay tiền; phong thái mang nét ${hcQ.desc}.`)}${getBacSiAt(Q)}`,
          `${starRef('Theo Tử Vi Hiện Đại: ')}${plainOnly('Định hướng phù hợp: ')}${careerSys.sysDual} — ${careerSys.sysDesc}. ${mqSyncTxt} ${evalTuanTriet(R, Q)} ${maQue}`
        ]
      },
      {
        h: '2) Đối Chiếu Nội Lực Cá Nhân, Sức Bền Thực Thi & Quan Hệ Công Danh',
        p: [
          `${starRef(`So nội lực <b>Mệnh (${esc(M.chi)})</b> với tổ chức <b>Quan (${esc(Q.chi)})</b> và sức bền <b>Tật Ách (${esc(Tt.chi)})</b>: `)}${plainOnly('Sức bền khi gánh việc: ')}${satTt.length >= 2 ? `có ${describeStarsDual(satTt, 2)} nên áp lực cao, cần chuẩn hóa quy trình và phân công rõ.` : 'nhịp làm việc và thể lực khá ổn định.'}`,
          `${evalNhiHop(R, Q.idx, 'tạo lực hỗ trợ ngầm hoặc đòi hỏi khéo léo trong quan hệ công danh')} ${evalGiap(R, Q.idx)}`
        ]
      },
      {
        h: '3) Ngành Nghề Mũi Nhọn, Tín Hiệu Chuyên Môn & An Toàn Pháp Lý',
        ul: [
          `<b>Ngành nghề phù hợp nhất:</b> ${jobStars.map(s => `${starRef(`<b>${esc(s)}</b> (`)}${JOB_MODERN[s] || ''}${starRef(')')}`).join(' | ') || 'linh hoạt theo cơ hội bên ngoài'}.`,
          `<b>Thế mạnh chuyên môn bổ trợ:</b> ${careerSys.tagsText}. ${catQ.length ? `Điểm sáng công danh: ${describeStarsDual(catQ, 2)}.` : `${starRef('Cát tinh Tam Phương: ')}${describeStarsDual(tpQ.filter(s => CAT_6.indexOf(s) >= 0), 2, 'tự lực phát triển')}.`}${satQ.length ? ` Lưu ý áp lực: ${describeStarsDual(satQ, 2)}.` : ''}`,
          `<b>Xu hướng phát triển &amp; An toàn pháp lý công sở:</b> ${evalNienHoaTptc(R, Q)} ${careerSys.legalText}`
        ]
      }
    ], `Chọn đúng ${careerSys.sysDual}, kết hợp thế mạnh chuyên môn và minh bạch mọi hồ sơ hợp tác giúp sự nghiệp của ${whoHtml} đi xa và bền.`);

    // ------------------------------------------------------------------
    // 4. TÌNH CẢM
    // ------------------------------------------------------------------
    const tpPt = tptcStars(R, Pt.idx);
    const daoStars = starsOf(Pt).filter(s => ['Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Thiên Diêu', 'Tham Lang'].indexOf(s) >= 0);
    const muStars = tpPt.filter(s => ['Cô Thần', 'Quả Tú', 'Thất Sát', 'Phá Quân', 'Vũ Khúc', 'Thiên Hình', 'Kình Dương', 'Đà La'].indexOf(s) >= 0);
    const satPt = satIn(Pt);
    const catPt = catIn(Pt);
    const hcPt = evalHangChi(R, Pt.idx);
    const isTuMoPt = ['Thìn', 'Tuất', 'Sửu', 'Mùi'].indexOf(Pt.chi) >= 0;
    const isTuSinhPt = ['Dần', 'Thân', 'Tỵ', 'Hợi'].indexOf(Pt.chi) >= 0;
    const diaChiLove = isTuMoPt
      ? `Nhân duyên chín chậm${starRef(` (Phu Thê đóng đất <b>Tứ Mộ ${esc(Pt.chi)}</b>)`)}, thử thách kỹ trước cưới nhưng đã gắn bó thì rất bền.`
      : (isTuSinhPt
        ? `Tình cảm năng động${starRef(` (Phu Thê đóng đất <b>Tứ Sinh ${esc(Pt.chi)}</b>)`)}, dễ gặp qua công việc hoặc di chuyển, cần giữ nhịp ổn định.`
        : `Tình cảm rõ ràng, trực diện${starRef(` (Phu Thê đóng đất <b>Tứ Chính ${esc(Pt.chi)}</b>)`)}, cần tránh cái tôi cứng khi tranh luận.`);
    const loveCtrl = (catIn(M).length + catIn(Pt).length) >= (catIn(Tt).length + catIn(N).length)
      ? `<b>Tín hiệu chủ động:</b> ${starRef('Cát khí tụ nhiều ở trục Mệnh – Phu Thê nên ')}bạn có quyền chủ động lựa chọn và định hình chất lượng hôn nhân.`
      : `<b>Tín hiệu ngoại cảnh:</b> ${starRef('Năng lượng giao tế tụ nhiều ở trục Tật – Nô, ')}bạn cần tỉnh táo chọn lọc đối tượng và không để cảm xúc nhất thời dẫn dắt.`;
    const singleTaHuu = (hasStar(Pt, 'Tả Phụ') !== hasStar(Pt, 'Hữu Bật'))
      ? `${starRef('Cung Phu Thê đơn thủ Tả Phụ hoặc Hữu Bật — ')}Cần giữ ranh giới minh bạch với các mối quan hệ ngoài luồng để tránh yếu tố thứ ba xen vào.`
      : '';
    const daoKyBad = [M, Pt, Q].filter(x => hasStar(x, 'Hóa Kỵ') && ['Tham Lang', 'Liêm Trinh', 'Thái Âm', 'Văn Xương', 'Văn Khúc'].some(s => hasStar(x, s)));
    const phucLoveTxt = `${starRef(`<b>Phúc Đức (${esc(Pd.chi)})</b> (${esc(shortMain(R, Pd))}) nằm Tam Hợp Phu Thê, giữ `)}${plainOnly('Hòa khí gia đạo là ')}“van điều áp” hôn nhân: ${catIn(Pd).length >= satIn(Pd).length ? 'nền phúc ấm tốt giúp dễ bao dung vượt va chạm.' : `có áp lực (${describeStarsDual(satIn(Pd), 2)}) nên cần hạ cái tôi và lắng nghe.`}`;

    const phuQuality = brightScore(R, Pt) >= 2 && catIn(Pt).length >= satIn(Pt).length;
    const noQuality = brightScore(R, N) >= 2 && catIn(N).length >= satIn(N).length;
    const phuNoCompare = (phuQuality && !noQuality)
      ? '<b>Đầu thuận lợi, hậu vận cần giữ lửa:</b> Giai đoạn đầu hòa hợp; về sau cần chủ động làm mới tình cảm và giữ ranh giới với bạn bè.'
      : ((!phuQuality && noQuality)
        ? '<b>Đầu thử thách nhưng hậu vận bền chặt:</b> Đôi lúc khắc khẩu chuyện vặt nhưng đại cục vững, càng lâu càng gắn bó.'
        : '<b>Đầu và hậu vận tương đối cân bằng:</b> Giữ sự tôn trọng và sẻ chia hằng ngày sẽ giúp tình cảm bền lâu.');

    const tinhcam = cardSections(`Tình Cảm, Chân Dung Bạn Đời & Hòa Khí Hôn Nhân Của ${who}`, [
      {
        h: '1) Chân Dung Phối Ngẫu, Độ Chín Hôn Nhân & Bối Cảnh Xung Quanh',
        p: [
          `${starRef(`Cung <b>Phu Thê tại ${esc(Pt.can)} ${esc(Pt.chi)}</b> đóng ${esc(brightDesc(R, Pt))}, `)}${plainOnly('Đời sống hôn nhân mang nhịp ')}${evalTrangSinh(Pt)}${starRef(`, Hàng Chi <b>${hcPt.name}</b>`)}. ${plainOnly('Mẫu người gắn bó: ')}${emPt.stars.slice(0, 2).map(s => `${starRef(`<b>${esc(s)}</b> gợi `)}${LOVE_STYLE[s] || ''}`).join('; ') || 'chịu ảnh hưởng rõ từ công việc'}. ${starRef(`Tam Phương nối <b>Quan (${esc(Q.chi)})</b> – <b>Phúc (${esc(Pd.chi)})</b> – <b>Di (${esc(Di.chi)})</b>.`)}${plainOnly('Tình cảm gắn chặt với áp lực việc và nếp gia phong.')}`,
          `${diaChiLove} ${loveCtrl} ${evalTuanTriet(R, Pt)} ${evalNhiHop(R, Pt.idx, 'gắn kết ngầm bên hôn nhân')} ${evalGiap(R, Pt.idx)}`
        ]
      },
      {
        h: '2) Giai Đoạn Đầu vs Độ Bền Hậu Vận & Van Điều Áp Hòa Khí',
        p: [
          `${starRef(`<b>Phu Thê</b> phản ánh giai đoạn đầu còn <b>Nô Bộc (${esc(N.chi)})</b> (${esc(shortMain(R, N))}) phản ánh độ bền hậu vận: `)}${phuNoCompare} ${starRef(`Gia đình phối ngẫu qua <b>Huynh Đệ (${esc(Hu.chi)})</b> mang nét ${esc(shortMain(R, Hu))}.`)}${plainOnly(`Quan hệ gia đình hai bên ${catIn(Hu).length >= satIn(Hu).length ? 'hòa nhã, tôn trọng' : 'nên giữ khoảng cách vừa phải, tránh vay mượn'}.`)}`,
          phucLoveTxt
        ]
      },
      {
        h: '3) Duyên Thu Hút, Độ Chín Tâm Lý & Nguyên Tắc Ứng Kỳ Kết Hôn',
        ul: [
          `<b>Duyên thu hút &amp; Độ chín hôn nhân:</b> ${daoStars.length ? describeStarsDual(daoStars, 2) : 'Tình cảm thực tế, chân thành'}; ${muStars.length >= 2 || Pt.tuan || Pt.triet || tpPt.indexOf('Thiên Không') >= 0 ? `xen kẽ tính độc lập cao (${describeStarsDual(muStars, 2, 'khoảng lặng tâm lý')}${Pt.tuan || Pt.triet ? `${starRef(' kèm Tuần/Triệt')}` : ''}) — nên kết hôn khi chín chắn (sau 28–30 tuổi) để bền vững.` : 'ít yếu tố cô khắc, dễ tìm tiếng nói chung.'}${singleTaHuu ? ' ' + singleTaHuu : ''}${daoKyBad.length ? ` Lưu ý dễ nhạy cảm ghen tuông${starRef(` (Đào Hoa Kỵ tại ${daoKyBad.map(x => x.cungKey).join(', ')})`)}.` : ''}`,
          `<b>Sắc thái bổ trợ hôn nhân${starRef(' &amp; Niên Tứ Hóa tại Phu Thê')}:</b> ${catPt.length ? `Điểm cộng: ${describeStarsDual(catPt, 2)}` : 'Tình cảm giản dị, thực tế'}${satPt.length ? `; điểm tiết chế: ${describeStarsDual(satPt, 2)}` : '; ít xung đột lớn'}. ${evalNienHoaTptc(R, Pt)}`,
          `<b>Nguyên tắc ứng kỳ cưới hỏi${starRef(' (Tam Tài)')}:</b> Chỉ kết luận năm thành hôn khi hội đủ cả bối cảnh thời vận chín muồi${starRef(' (Đại vận / Tiểu hạn / Lưu niên chạm Mệnh–Phu–Thân–Phúc)')}, tín hiệu cát lành kích hoạt chuyện hỷ${starRef(' (Đào Hoa, Hồng Loan, Thiên Hỷ, Thanh Long, Hóa Lộc)')} và sự đồng thuận thực tế.`
        ]
      }
    ], `Tách bạch áp lực công việc khỏi đời sống vợ chồng, giữ ranh giới lành mạnh với các mối quan hệ bên ngoài và bồi đắp hòa khí gia đình giúp hôn nhân của ${whoHtml} bền vững qua thời gian.`);

    // ------------------------------------------------------------------
    // 5. BỆNH TẬT
    // ------------------------------------------------------------------
    const rescuesTt = rescueSummary(R, Tt.idx);
    const rescuesMenh = rescueSummary(R, M.idx);
    const allRescues = Array.from(new Set(rescuesTt.concat(rescuesMenh)));
    const tpTt = tptcStars(R, Tt.idx);
    const nienKyIdx = R.cells.findIndex(x => hasStar(x, 'Hóa Kỵ'));
    const nienKyStar = (R.nienTH && R.nienTH[3]) || '';
    const healthAlerts = evalHealthPatterns(R, M, Th, Pd, Tt, N);
    const organ28Hits = Array.from(new Set(starsOf(Tt).concat(starsOf(M)).filter(s => BD_28_ORGAN[s] && emTt.stars.indexOf(s) < 0 && emM.stars.indexOf(s) < 0))).slice(0, 3)
      .map(s => `${starRef(`<b>${esc(s)}</b> (`)}${BD_28_ORGAN[s]}${starRef(')')}`);
    const hoaBenh = [];
    ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].forEach(h => {
      if (hasStar(Tt, h) || hasStar(M, h)) {
        const desc = h === 'Hóa Lộc' ? 'dễ dư thừa dinh dưỡng, cân bằng đường mỡ'
          : (h === 'Hóa Quyền' ? 'lưu ý huyết áp, áp lực máu huyết'
            : (h === 'Hóa Khoa' ? 'điều hòa chuyển hóa, hợp thầy thuốc'
              : 'khí huyết dễ ứ trệ, chú trọng bài tiết'));
        hoaBenh.push(`${starRef(`<b>${h}</b> (`)}${desc}${starRef(')')}`);
      }
    });

    const benhtat = cardSections(`Sức Khỏe, Bản Đồ Tạng Phủ & Khả Năng Phục Hồi Của ${who}`, [
      {
        h: '1) Bản Đồ Tạng Phủ, Cơ Địa Nền & Điểm Nhạy Cảm Sức Khỏe',
        p: [
          `${starRef(`Cung <b>Tật Ách tại ${esc(Tt.can)} ${esc(Tt.chi)}</b> an ${esc(brightDesc(R, Tt))}, `)}${plainOnly('Nền sức bền mang nhịp ')}${evalTrangSinh(Tt)}.${getBacSiAt(Tt)} ${starRef('Tạng phủ Nam Phái ứng trực tiếp với ')}${plainOnly('Vùng cần chăm sóc hàng đầu là ')}<b>${CHI_ORGAN[Tt.chi] || ''}</b> và lớp <b>${CAN_LAYER[Tt.can] || ''}</b>${starRef(`; phối hợp <b>Mệnh (${esc(M.can)} ${esc(M.chi)})</b> ứng `)}${plainOnly(', kết hợp vùng nền ')}${CHI_ORGAN[M.chi] || ''} – ${CAN_LAYER[M.can] || ''}.`,
          `Các vùng nhạy cảm khi giảm thể lực gồm ${emTt.stars.slice(0, 2).map(s => HEALTH_BODY[s] || '').filter(Boolean).join('; ') || 'thể trạng tổng quát'}${emM.stars.length ? `; nền thể chất chú ý ${emM.stars.slice(0, 1).map(s => HEALTH_BODY[s] || '').filter(Boolean).join('')}` : ''}.${organ28Hits.length ? ` ${starRef('28 sao cơ thể: ')}${plainOnly('Lưu ý thêm: ')}${organ28Hits.join('; ')}.` : ''}`
        ]
      },
      {
        h: '2) Yếu Tố Di Truyền, Nếp Sinh Hoạt Gia Đình & Sức Ép Bên Ngoài',
        p: [
          `${starRef(`Trong <b>Tam Phương Tứ Chính</b>, Tật Ách đối chiếu <b>Phụ Mẫu (${esc(P.chi)})</b> (${esc(brightDesc(R, P))}) về `)}${plainOnly('Nền tảng di truyền từ cha mẹ ')}${catIn(P).length >= satIn(P).length ? 'khá vững, sức đề kháng tốt' : 'có vài điểm nhạy cảm cần tầm soát'}; ${starRef(`còn <b>Huynh Đệ (${esc(Hu.chi)})</b> – <b>Điền Trạch (${esc(D.chi)})</b> phản ánh `)}${plainOnly('nếp ăn ngủ gia đình ảnh hưởng trực tiếp thể trạng, còn tinh thần ')}${starRef(`và tâm cảnh <b>Phúc Đức (${esc(Pd.chi)})</b> `)}tác động trực tiếp tới giấc ngủ và nội tiết.`,
          `${evalTuanTriet(R, Tt)} ${evalNhiHop(R, Tt.idx, 'liên đới thói quen ăn ngủ hằng ngày')} ${evalGiap(R, Tt.idx)}`
        ]
      },
      {
        h: '3) Điểm Cần Theo Dõi, Sàng Lọc Nguy Cơ & Tuyến Cứu Giải',
        ul: [
          `<b>Yếu tố gây áp lực thể chất${starRef(' &amp; Niên Hóa tại Tật Ách')}:</b> ${satIn(Tt).length ? describeStarsDual(satIn(Tt), 2) : 'Ít yếu tố xung phá'}${tpTt.filter(s => SAT_7.indexOf(s) >= 0 || s === 'Hóa Kỵ').length ? `; ${starRef('Tam Phương: ')}${plainOnly('lưu ý thêm ')}${describeStarsDual(tpTt.filter(s => SAT_7.indexOf(s) >= 0 || s === 'Hóa Kỵ'), 2)}` : ''}. ${hoaBenh.length ? `Chuyển hóa: ${hoaBenh.join('; ')}. ` : ''}${evalNienHoaTptc(R, Tt)}${nienKyIdx >= 0 ? ` ${starRef(`Niên Kỵ (${esc(nienKyStar)}) tại ${esc(R.cells[nienKyIdx].cungKey)}: `)}${plainOnly('Chú ý thêm ')}${HEALTH_BODY[nienKyStar] || 'sức bền'}.` : ''}`,
          `<b>Sàng lọc nguy cơ${starRef(' (12 cách cục Mệnh–Thân–Phúc–Tật)')}:</b> ${healthAlerts.length ? healthAlerts.join(' ') : `Không ghi nhận tổ hợp nguy cơ cực đoan${starRef(' (Tứ Sát Hỏa, Quế Sứ Hoa Thương, Linh Xương Đà Vũ, 2 Không 3 Sát 1 Hình)')}.`}`,
          `<b>Khả năng phục hồi &amp; Cứu giải:</b> ${allRescues.length ? `${allRescues.slice(0, 3).join('; ')} (giúp gặp đúng thầy thuốc).` : 'Trung tính — tầm soát định kỳ 6 tháng/lần và ngủ trước 23h.'}`
        ]
      }
    ], `Phòng bệnh chủ động ở tạng ${CHI_ORGAN[Tt.chi] || 'cơ địa'} và lớp ${CAN_LAYER[Tt.can] || 'nền tảng'}, giữ tinh thần nhẹ nhàng; nội dung tham khảo mệnh lý, không thay thế chẩn đoán y khoa.`);

    // ------------------------------------------------------------------
    // 6. CÁC VẤN ĐỀ KHÁC
    // ------------------------------------------------------------------
    const noVsMenh = (brightScore(R, N) + catIn(N).length * 0.4) > (brightScore(R, M) + catIn(M).length * 0.4 + 0.5)
      ? `${starRef('Theo phép Thái Thứ Lang đối chiếu Nô Bộc với Mệnh: Nô Bộc khá trội hơn Mệnh nên ')}${plainOnly('Về vị thế hợp tác: ')}bạn dễ gặp đối tác mạnh hoặc bạn giỏi, cần giữ thế tự chủ và hợp đồng rạch ròi để tránh bị lấn át.`
      : `${starRef('Theo phép Thái Thứ Lang đối chiếu Nô Bộc với Mệnh: Mệnh đủ sức làm chủ quan hệ, ')}${plainOnly('Về vị thế hợp tác: bạn đủ bản lĩnh làm chủ cuộc chơi, ')}biết chọn lọc cộng sự phù hợp để hợp tác lâu dài.`;

    const khacProse1 = [
      `${starRef(`<b>Thiên Di (${esc(Di.can)} ${esc(Di.chi)})</b> đóng ${esc(brightDesc(R, Di))}, `)}<b>Môi trường bên ngoài &amp; đi xa</b>${starRef(' (')}${plainOnly(' có nhịp ')}${evalTrangSinh(Di)}${starRef(')')}${plainOnly(',')} thể hiện hình ảnh xã hội, cơ hội đi xa và thị trường. ${starRef(`Thuộc Tam Phương Mệnh–Phúc–Phối và Nhị Hợp <b>${esc(nhiHopCell(R, Di.idx).cungKey)}</b>, `)}${catIn(Di).length >= satIn(Di).length ? 'Ra ngoài dễ gặp quý nhân và mở rộng khách hàng.' : `Khi đi xa nên giữ điềm tĩnh (${describeStarsDual(satIn(Di), 2)}).`} ${evalTuanTriet(R, Di)} ${evalGiap(R, Di.idx)} ${evalNienHoaTptc(R, Di)}`,
      `${starRef(`<b>Nô Bộc (${esc(N.can)} ${esc(N.chi)})</b> an ${esc(brightDesc(R, N))}, nối <b>Phụ (${esc(P.chi)})</b> – <b>Tử (${esc(Tu.chi)})</b> – <b>Huynh (${esc(Hu.chi)})</b> — `)}<b>Bạn bè &amp; đối tác:</b> ${catIn(N).length ? describeStarsDual(catIn(N), 2) : 'cần chọn lọc kỹ'}${satIn(N).length ? `; lưu ý ${describeStarsDual(satIn(N), 2)} nên rạch ròi tiền bạc, tránh bảo lãnh.` : ', hợp tác lành mạnh.'} ${noVsMenh} ${evalTuanTriet(R, N)} ${evalNhiHop(R, N.idx, 'ảnh hưởng giữ người')}`
    ];

    const khac = cardSections(`Giao Tế Xã Hội, Cộng Sự & Mạng Lưới Người Thân Quanh ${who}`, [
      {
        h: '1) Giao Tế Bên Ngoài (Thiên Di) & Cộng Sự – Bạn Bè (Nô Bộc)',
        p: khacProse1
      },
      {
        h: '2) Mạng Lưới Gia Đình & Người Thân: Cha Mẹ – Anh Em – Con Cái',
        ul: [
          `<b>Cha mẹ, cấp trên &amp; giấy tờ${starRef(` (Phụ Mẫu ${esc(P.can)} ${esc(P.chi)}: ${esc(brightDesc(R, P))}, Nhị Hợp ${esc(nhiHopCell(R, P.idx).cungKey)})`)}:</b> ${catIn(P).length >= satIn(P).length ? 'Được cha mẹ hoặc cấp trên nâng đỡ, thuận học tập và giấy tờ.' : `Có khác biệt quan điểm (${describeStarsDual(satIn(P), 2, 'áp lực thế hệ')}), cần trao đổi mềm mỏng và kỹ hợp đồng.`} ${evalTuanTriet(R, P)} ${evalNienHoaTptc(R, P)}`,
          `<b>Anh chị em &amp; Quỹ dự phòng${starRef(` (Huynh Đệ ${esc(Hu.can)} ${esc(Hu.chi)}: ${esc(brightDesc(R, Hu))}, Nhị Hợp ${esc(nhiHopCell(R, Hu.idx).cungKey)})`)}:</b> ${catIn(Hu).length >= satIn(Hu).length ? 'Tình nghĩa hòa nhã, dễ chia sẻ thông tin và hỗ trợ tinh thần.' : 'Giữ tình cảm ở mức thăm hỏi, hạn chế vay mượn chung hoặc đứng tên giúp.'}`,
          `<b>Con cái &amp; lớp kế cận</b>${starRef(` (Tử Tức ${esc(Tu.can)} ${esc(Tu.chi)}: ${esc(brightDesc(R, Tu))}, `)}${plainOnly(' mang nhịp ')}${evalTrangSinh(Tu)}${starRef(`, Nhị Hợp ${esc(nhiHopCell(R, Tu.idx).cungKey)})`)}<b>:</b> ${catIn(Tu).length >= satIn(Tu).length ? 'Con cái hoặc cộng sự kế cận sáng sủa, dễ tiếp nối.' : 'Cần kiên nhẫn lắng nghe, tránh áp đặt kỳ vọng cứng nhắc lên thế hệ sau.'} ${evalNienHoaTptc(R, Tu)}`
        ]
      }
    ], `Giữ chữ tín khi giao tế bên ngoài, chọn cộng sự minh bạch và tách bạch tiền bạc với người thân giúp mạng lưới quý nhân của ${whoHtml} bền lâu.`);

    // ------------------------------------------------------------------
    // 7. TỔNG QUAN & CÁCH CỤC
    // ------------------------------------------------------------------
    const tuViCell = R.cells.find(c => hasStar(c, 'Tử Vi')) || M;
    const tuViBr = BR_LBL[BRIGHT['Tử Vi'][tuViCell.idx]] || 'Bình hòa';
    const tuViSat = satIn(tuViCell);
    const tuViCat = catIn(tuViCell);
    const isVuaSang = [4, 5, 6, 7, 8, 9, 10].indexOf(tuViCell.idx) >= 0;
    const ccList = [];
    if (hasStar(M, 'Tử Vi') && hasStar(M, 'Thiên Phủ')) ccList.push(`${starRef('Tử Phủ đồng cung (')}nền tảng vững chãi, trọng thực lực và giữ chữ tín${starRef(')')}`);
    if (tpM.indexOf('Thiên Phủ') >= 0 && tpM.indexOf('Thiên Tướng') >= 0 && !(hasStar(M, 'Thiên Phủ') && hasStar(M, 'Thiên Tướng'))) ccList.push(`${starRef('Phủ Tướng triều viên (')}kho tàng gặp ấn tín, dễ được giao trọng trách${starRef(')')}`);
    if (['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].filter(s => tpM.indexOf(s) >= 0).length >= 3) ccList.push(`${starRef('Cơ Nguyệt Đồng Lương (')}giỏi mưu lược, chuyên môn sâu và vai trò tham mưu${starRef(')')}`);
    if (['Thất Sát', 'Phá Quân', 'Tham Lang'].filter(s => tpM.indexOf(s) >= 0).length >= 2) ccList.push(`${starRef('Sát Phá Tham (')}mạnh khai phá thực chiến, trưởng thành qua biến động${starRef(')')}`);
    if (tpM.indexOf('Thái Dương') >= 0 && tpM.indexOf('Thái Âm') >= 0) ccList.push(`${starRef('Nhật Nguyệt hội chiếu (')}tầm nhìn rộng, công danh và tài chính bổ trợ nhau${starRef(')')}`);
    if (hasStar(M, 'Cự Môn') && hasStar(M, 'Thiên Cơ')) ccList.push(`${starRef('Cự Cơ đồng lâm (')}tư duy phản biện sắc sảo, trung niên hưng thịnh${starRef(')')}`);
    if (['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].every(s => tpM.indexOf(s) >= 0)) ccList.push(`${starRef('Tam Kỳ gia hội (')}hội đủ cơ hội, uy tín và trí tuệ giải quyết vấn đề${starRef(')')}`);
    if (tpM.indexOf('Hóa Lộc') >= 0 && tpM.indexOf('Lộc Tồn') >= 0) ccList.push(`${starRef('Song Lộc tụ Mệnh (')}lực hút và tích lũy tài lộc mạnh${starRef(')')}`);
    if (tpM.indexOf('Thiên Khôi') >= 0 || tpM.indexOf('Thiên Việt') >= 0) ccList.push(`${starRef('Khôi Việt quý nhân (')}thường có người bề trên nâng đỡ mở lối${starRef(')')}`);
    if (!M.chinh || !M.chinh.length) ccList.push(`${starRef('Mệnh Vô Chính Diệu (')}linh hoạt mượn lực hoàn cảnh và thích ứng nhanh${starRef(')')}`);
    const gM = giapCells(R, M.idx);
    const hasGiapPair = (a, b) => (hasStar(gM.prev, a) && hasStar(gM.next, b)) || (hasStar(gM.prev, b) && hasStar(gM.next, a));
    if (hasGiapPair('Thái Dương', 'Thái Âm')) ccList.push(`${starRef('Nhật Nguyệt giáp Mệnh (')}được quý nhân và cấp trên hai phía nâng đỡ${starRef(')')}`);
    if (hasGiapPair('Tả Phụ', 'Hữu Bật')) ccList.push(`${starRef('Tả Hữu giáp Mệnh (')}có lực lượng cộng sự hỗ trợ hai bên${starRef(')')}`);
    if (hasGiapPair('Văn Xương', 'Văn Khúc')) ccList.push(`${starRef('Xương Khúc giáp Mệnh (')}nền tảng học vấn và văn bản mạch lạc${starRef(')')}`);
    if (hasGiapPair('Kình Dương', 'Đà La')) ccList.push(`${starRef('Kình Đà giáp Mệnh (')}cần kỷ luật vượt áp lực cạnh tranh hai bên${starRef(')')}`);
    if (hasGiapPair('Địa Không', 'Địa Kiếp')) ccList.push(`${starRef('Không Kiếp giáp Mệnh (')}cần giữ quỹ dự phòng trước biến động bất ngờ${starRef(')')}`);

    let omCungTxt = '';
    if (M.idx !== Th.idx) {
      const dOm = MOD12(Th.idx - M.idx);
      const midOm = dOm === 2 ? R.cells[MOD12(M.idx + 1)] : (dOm === 10 ? R.cells[MOD12(Th.idx + 1)] : null);
      if (midOm) omCungTxt = `${starRef(`<b>Mệnh – Thân ôm cung ${esc(midOm.cungKey)} (${esc(midOm.chi)})</b> nên `)}${plainOnly('Trục cuộc đời gắn bó sâu nặng nhất với phương diện ')}<b>${esc(CUNG_PLAIN_LIFE[midOm.cungKey] || midOm.cungKey)}</b>.`;
    }

    const ttCheck = R.cells.filter(c => c.tuan || c.triet).map(c => {
      const ne = NE_TUAN_TRIET.filter(s => hasStar(c, s));
      const isVcdC = !c.chinh || !c.chinh.length;
      const isHamC = (c.chinh || []).some(s => BRIGHT[s] && BRIGHT[s][c.idx] === 0);
      const okC = isVcdC || isHamC || satIn(c).length >= 2 || hasStar(c, 'Liêm Trinh') || hasStar(c, 'Cự Môn');
      const label = `${c.tuan ? 'Tuần' : ''}${c.tuan && c.triet ? '+' : ''}${c.triet ? 'Triệt' : ''} tại ${c.cungKey}`;
      if (ne.length) return `${label} (chạm ${ne.slice(0, 2).join(', ')} — cần nỗ lực chuyển hóa)`;
      if (okC) return `${label} (đúng cách: bọc Vô Chính Diệu hoặc chế hóa sát/hãm)`;
      return `${label} (trung tính)`;
    });

    const gocScores = SO_DO_GOC.map(k => {
      const c = byKey[k];
      return { k, c, sc: Math.round(50 + brightScore(R, c) * 8 + (catIn(c).length - satIn(c).length) * 4) };
    });
    const gocStrong = gocScores.filter(x => x.sc >= 62).length;
    const scoreList = [M, Tb, Q, D, Pd, Pt, Tt, Di].map(c => ({
      c,
      sc: Math.round(50 + brightScore(R, c) * 8 + (catIn(c).length - satIn(c).length) * 4)
    })).sort((a, b) => b.sc - a.sc);
    const top2Dual = scoreList.slice(0, 2).map(x => `${starRef(`<b>${esc(x.c.cungKey)} (${esc(x.c.chi)} · ${x.sc}%)</b>`)}${plainOnly(`<b>${esc(CUNG_PLAIN_LIFE[x.c.cungKey] || x.c.cungKey)}</b> (${x.sc}%)`)}`).join(' và ');
    const low2Dual = scoreList.slice(-2).map(x => `${starRef(`<b>${esc(x.c.cungKey)} (${esc(x.c.chi)} · ${x.sc}%)</b>`)}${plainOnly(`<b>${esc(CUNG_PLAIN_LIFE[x.c.cungKey] || x.c.cungKey)}</b> (${x.sc}%)`)}`).join(' và ');
    const dungCats = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].filter(h => tpM.indexOf(h) >= 0);
    const nienKyCell = R.cells.find(x => hasStar(x, 'Hóa Kỵ'));
    const nienKyLoc = nienKyCell
      ? (tpM.indexOf('Hóa Kỵ') >= 0
        ? (nienKyCell.idx === Di.idx ? `${starRef('Niên Kỵ tại Thiên Di xung thẳng Mệnh (')}cần thận trọng va chạm và thị phi từ bên ngoài${starRef(')')}` : `${starRef(`Niên Kỵ tại ${nienKyCell.cungKey} hội Tam Hợp Mệnh (`)}biến áp lực bên trong thành chuyên môn sâu${starRef(')')}`)
        : `${starRef(`Niên Kỵ tại ${nienKyCell.cungKey} không xung trực tiếp Tam Hợp Mệnh (`)}ít gây áp lực trực diện lên trục bản thân${starRef(')')}`)
      : 'Ít xung đột nội tại';
    const findAnchor = names => {
      const hits = [];
      R.cells.forEach(c => names.forEach(n => { if (hasStar(c, n)) hits.push(`${n} (${c.cungKey})`); }));
      return hits.length ? hits.join(', ') : 'không nổi trội';
    };
    const cmCell = R.chuMenh ? R.cells.find(x => hasStar(x, R.chuMenh)) : null;
    const ctCell = R.chuThan ? R.cells.find(x => hasStar(x, R.chuThan)) : null;
    const cmCtTxt = `<b>Mệnh chủ (${esc(R.chuMenh || '')})</b>${cmCell ? ` đóng tại ${esc(cmCell.cungKey)} (${esc(cmCell.chi)})` : ''} và <b>Thân chủ (${esc(R.chuThan || '')})</b>${ctCell ? ` đóng tại ${esc(ctCell.cungKey)} (${esc(ctCell.chi)})` : ''} chỉ điểm nơi năng lượng bản thể quy tụ.`;
    const dongCungHoa = [];
    (R.nienTH || []).forEach((s, k) => {
      for (let k2 = k + 1; k2 < (R.nienTH || []).length; k2++) {
        const c1 = R.cells.find(x => hasStar(x, s));
        const c2 = R.cells.find(x => hasStar(x, R.nienTH[k2]));
        if (c1 && c2 && c1.idx === c2.idx) dongCungHoa.push(`Hóa ${HN[k]} + Hóa ${HN[k2]} đồng cung ${c1.cungKey}`);
      }
    });

    const tongquan = cardSections(`Tổng Quan Nền Tảng, Điểm Mạnh Mũi Nhọn & Cách Cục Của ${who}`, [
      {
        h: '1) Bức Tranh Tổng Thể, 6 Trụ Cột Cốt Lõi & Độ Vững Uy Tín',
        p: [
          `Hồ sơ của <b>${whoHtml}</b> (${esc(R.amduong || '')}, tuổi ${esc(R.namCC || '')}${starRef(`, Mệnh <b>${esc(M.can)} ${esc(M.chi)}</b>, Thân <b>${esc(R.thanCung || Th.cungKey)} (${esc(Th.chi)})</b>`)} — hậu vận khởi từ <b>${thanAge} tuổi</b>). ${evalMenhCucSeason(R)}${starRef(` Tam Phương (${M.chi}–${Di.chi}–${Tb.chi}–${Q.chi}) · Hàng Chi <b>${hcM.name}</b> · Nhị Hợp <b>${esc(nhiHopCell(R, M.idx).cungKey)}</b>.`)}${omCungTxt ? ' ' + omCungTxt : ''}`,
          `${starRef('<b>Sơ đồ Gốc 6 cung:</b> ')}${plainOnly('<b>6 trụ cột cuộc đời:</b> ')}<b>${gocStrong}/6 trụ cột</b> vững lực${starRef(` (${gocScores.map(x => `${x.k}: ${x.sc}%`).join(', ')})`)}. ${starRef(`<b>Sao Tử Vi</b> tại <b>${esc(tuViCell.cungKey)} (${esc(tuViCell.chi)})</b> thuộc <b>${isVuaSang ? '7 ngôi sáng' : '5 ngôi chìm'}</b> (${tuViBr})${tuViCat.length ? `, phò tá ${tuViCat.slice(0, 2).join(', ')}` : ''}${tuViSat.length ? `, kèm ${tuViSat.slice(0, 2).join(', ')} nên giữ kỷ luật` : ', sạch sát'}. `)}${plainOnly(`Uy tín và năng lực điều phối ${isVuaSang ? 'sáng rõ khi giữ kỷ luật' : 'đi lên từ thực lực bền bỉ'}.`)}`
        ]
      },
      {
        h: '2) Cách Cục Nổi Bật, Điểm Mạnh Mũi Nhọn & Vùng Cần Gia Cố',
        ul: [
          `<b>Cấu trúc nổi bật:</b> ${ccList.length ? ccList.join('; ') : 'Cấu trúc cân bằng giữa nền tảng gốc và nỗ lực theo từng giai đoạn'}. ${starRef(`Tam Phương Mệnh hội ${dungCats.length ? `${dungCats.length}/3 hóa cát (${dungCats.join(', ')})` : 'cát hóa phân bổ ở các cung hỗ trợ'}; `)}${nienKyLoc}.`,
          { starRow: true, html: `<b>Tuần – Triệt &amp; Niên Tứ Hóa cố định:</b> ${ttCheck.length ? ttCheck.join('; ') : 'Không đóng Tuần – Triệt'}. Niên Tứ Hóa: ${(R.nienTH || []).map((s, k) => { const f = R.cells.find(x => hasStar(x, s)); return `Hóa ${HN[k]} (${s}${f ? ' tại ' + f.cungKey : ''})`; }).join(' · ')}.${dongCungHoa.length ? ` <b>Đồng cung Hóa:</b> ${dongCungHoa.join('; ')}.` : ''}` },
          { starRow: true, html: `<b>Mệnh chủ – Thân chủ &amp; Sao trụ cột:</b> ${cmCtTxt} Quý tinh (Khôi Việt – Xương Khúc – Lộc Tồn): ${findAnchor(['Thiên Khôi', 'Thiên Việt', 'Văn Xương', 'Văn Khúc', 'Lộc Tồn'])}. Sát tinh trọng yếu: ${findAnchor(['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Thiên Hình'])}.` },
          `<b>Thế cân bằng toàn cục:</b> Hai mũi nhọn sáng lực nhất để dồn tâm sức là ${top2Dual}; hai phương diện cần gia cố kỷ luật là ${low2Dual}.`
        ]
      }
    ], `Nền tảng gốc định sẵn sở trường và sức bền con tàu; chọn đúng mũi nhọn và phối hợp đúng nhịp thời vận quyết định thời điểm tăng tốc hay phòng thủ.`);

    // ------------------------------------------------------------------
    // 8. ĐẠI VẬN & LƯU NIÊN
    // ------------------------------------------------------------------
    const sortedDvs = R.cells.slice().sort((a, b) => ((typeof a.aStart === 'number' && isFinite(a.aStart)) ? a.aStart : 0) - ((typeof b.aStart === 'number' && isFinite(b.aStart)) ? b.aStart : 0));
    const curDh = R.cells.find(c => c.isDH) || null;
    const lyIdx = MOD12((R.nx || 2026) - 4);
    const lyCell = R.cells[lyIdx];
    const lyChiUpper = CHI[lyIdx].toUpperCase();
    const tieuHanCell = R.cells.find(c => c.tieuHanChi && String(c.tieuHanChi).toUpperCase() === lyChiUpper) || lyCell;
    const thLn = thLNForYear(R);
    const lyParts = R.namXemCC ? String(R.namXemCC).trim().split(/\s+/) : [];
    const lyCan = lyParts[0] || '';
    const lyChi = lyParts[1] || CHI[lyIdx];
    const hMenhTen = R.hanhMenhTen || HANH_NAME[hanhMenhId] || '';

    let dhProseLead = '';
    let dhDetailLine = '';
    const curDhStart = (curDh && typeof curDh.aStart === 'number' && isFinite(curDh.aStart)) ? curDh.aStart : 0;
    if (curDh) {
      const evCur = evalDaiVanNPM(R, curDh, M, hanhMenhId);
      const oppDh = R.cells[MOD12(curDh.idx + 6)];
      const coKiemDh = evalCoKiemCanChi(curDh.can, curDh.chi);
      dhProseLead = `${whoHtml} đang đi chặng 10 năm <b>${curDhStart}–${curDhStart + 9} tuổi</b>${starRef(` (<b>Đại vận</b> tại <b>${esc(curDh.cungKey)} · ${esc(curDh.can)} ${esc(curDh.chi)}</b>)`)} — thuận khí <b>${evCur.score}% (${evCur.badge})</b>, trọng tâm <b>${esc(CUNG_DV_THEME[curDh.cungKey] || '')}</b>. ${starRef(`Đóng ${esc(brightDesc(R, curDh))}, `)}${plainOnly('Chặng này mang nhịp ')}${evalTrangSinh(curDh)}${starRef(`, đối chiếu <b>${esc(oppDh.cungKey)}</b>, Nhị Hợp <b>${esc(nhiHopCell(R, curDh.idx).cungKey)}</b>`)}. Nhịp vận: <b>${evCur.sysRel}</b>. ${evalTuanTriet(R, curDh)}`;
      dhDetailLine = `${starRef(`<b>Cổ kiếm trụ Đại vận:</b> ${coKiemDh.name} (${coKiemDh.desc}). <b>Tương quan Bản mệnh (${esc(R.napAmMenh || hMenhTen)}):</b> Can <b>${esc(curDh.can)}</b> `)}${plainOnly('<b>Hoàn cảnh 10 năm:</b> Thời cuộc ')}${evalCanHanhRel(curDh.can, hanhMenhId, hMenhTen)}. ${evCur.score >= 60 ? 'Thuận mở rộng vị thế và tích lũy.' : 'Có lực nén: giữ chắc chuyên môn và dự phòng.'}`;
    } else {
      dhProseLead = `${whoHtml} đang ở giai đoạn thiếu thời trước chặng 10 năm đầu tiên, vận khí nương theo nền tảng gia đình và cha mẹ bảo bọc.`;
      dhDetailLine = 'Chưa bước vào giai đoạn tự lập chính thức nên tập trung vào nền tảng học tập, sức khỏe và nếp sinh hoạt gia đình.';
    }

    const luu9Names = ['L.Thái Tuế', 'L.Lộc Tồn', 'L.Kình Dương', 'L.Đà La', 'L.Thiên Mã', 'L.Thiên Khốc', 'L.Thiên Hư', 'L.Tang Môn', 'L.Bạch Hổ'];
    const luu9Hits = [];
    const luuOverlaps = [];
    luu9Names.forEach(lname => {
      const fc = R.cells.find(x => Array.isArray(x.luu) && x.luu.indexOf(lname) >= 0);
      if (fc) {
        const baseName = lname.replace(/^L\./, '');
        const dup = hasStar(fc, baseName);
        luu9Hits.push(`${lname}→${fc.cungKey}${dup ? ' (trùng cố định)' : ''}`);
        if (dup) luuOverlaps.push(`${lname} trùng ${baseName} tại ${fc.cungKey}`);
      }
    });
    const lTueCell = R.cells.find(x => Array.isArray(x.luu) && x.luu.indexOf('L.Thái Tuế') >= 0) || lyCell;
    const lLocCell = R.cells.find(x => Array.isArray(x.luu) && x.luu.indexOf('L.Lộc Tồn') >= 0);
    const lMaCell = R.cells.find(x => Array.isArray(x.luu) && x.luu.indexOf('L.Thiên Mã') >= 0);
    const tueLocMa = [];
    if (lLocCell && (lLocCell.idx === lTueCell.idx || hasStar(lTueCell, 'Lộc Tồn'))) tueLocMa.push('Tuế–Lộc hội');
    if (lLocCell && lMaCell && (lLocCell.idx === lMaCell.idx || hasStar(lLocCell, 'Thiên Mã') || hasStar(lMaCell, 'Lộc Tồn'))) tueLocMa.push('Lộc–Mã giao trì lưu niên');

    const lnDesc = thLn.map((s, k) => {
      const f = R.cells.find(x => hasStar(x, s));
      return `Lưu Hóa ${HN[k]} (${s}${f ? ' → ' + f.cungKey : ''})`;
    }).join(', ');
    const luuLocCell = R.cells.find(x => hasStar(x, thLn[0]));
    const luuKyCell = R.cells.find(x => hasStar(x, thLn[3]));
    let lnSyncTxt = '';
    if (curDh && luuKyCell) {
      if (luuKyCell.idx === MOD12(curDh.idx + 6)) lnSyncTxt = ` ${starRef('Lưu Kỵ xung Đại vận — ')}Năm nay có áp lực xung đột, giữ phòng thủ và tránh quyết vội.`;
      else if (luuLocCell && (luuLocCell.idx === curDh.idx || tpM.indexOf(thLn[0]) >= 0)) lnSyncTxt = ` ${starRef('Lưu Lộc hợp Đại vận/Mệnh — ')}Năm nay có cơ hội tài lộc và bước tiến rõ.`;
      else lnSyncTxt = ` ${starRef('Lưu Lộc – Kỵ cân bằng — ')}Làm chắc từng bước sẽ đạt kết quả ổn.`;
    }
    const coKiemLy = evalCoKiemCanChi(lyCan, lyChi);
    const lyCanTxt = lyCan
      ? ` ${starRef(`<b>Cổ kiếm năm xem:</b> ${coKiemLy.name}; Can năm <b>${esc(lyCan)}</b> `)}${plainOnly('Nhịp năm ')}${evalCanHanhRel(lyCan, hanhMenhId, hMenhTen)}.`
      : '';
    const vhProse2 = `<b>Năm ${esc(R.nx || '')} (${esc(R.namXemCC || '')}, ${esc(R.tuoi || '')}t ÂL):</b> Trọng tâm xoay quanh <b>${esc(CUNG_PLAIN_LIFE[tieuHanCell.cungKey] || tieuHanCell.cungKey)}</b>${starRef(` (Tiểu Hạn ${esc(tieuHanCell.tieuHanChi || lyChiUpper)} tại <b>${esc(tieuHanCell.cungKey)} · ${esc(tieuHanCell.chi)}</b> · ${esc(brightDesc(R, tieuHanCell))})`)} và kích phát tại <b>${esc(CUNG_PLAIN_LIFE[lyCell.cungKey] || lyCell.cungKey)}</b>${starRef(` (Lưu Thái Tuế tại <b>${esc(lyCell.cungKey)}</b>)`)}.${lyCanTxt}${lnSyncTxt}`;
    const vhStarTechRow = {
      starRow: true,
      html: `<b>9 Sao Lưu &amp; Lưu Tứ Hóa ${esc(R.nx || '')}:</b> ${luu9Hits.join(' · ') || 'đồng bộ'}.${tueLocMa.length ? ` <b>Cát tượng:</b> ${tueLocMa.join(', ')}.` : ''}${luuOverlaps.length ? ` <b>Trùng cố định:</b> ${luuOverlaps.join('; ')}.` : ''} <b>Lưu Tứ Hóa:</b> ${lnDesc}.`
    };

    const dvItems = sortedDvs.map(c => {
      const a0 = (typeof c.aStart === 'number' && isFinite(c.aStart)) ? c.aStart : 0;
      const ev = evalDaiVanNPM(R, c, M, hanhMenhId);
      const curTag = c.isDH ? ' <b>[Đang đi]</b>' : '';
      const ttTag = (c.tuan || c.triet) ? ` [${c.tuan ? 'Tuần' : ''}${c.tuan && c.triet ? '+' : ''}${c.triet ? 'Triệt' : ''}]` : '';
      return `<b>ĐV ${a0}–${a0 + 9}t</b>${starRef(` (${esc(c.cungKey)} · ${esc(c.can)} ${esc(c.chi)})${ttTag}`)}${curTag}: <b>${ev.score}%</b> (${ev.badge}${plainOnly(` · ${esc(CUNG_DV_THEME[c.cungKey] || 'tổng hợp')}`)}) — ${starRef(`${esc(brightDesc(R, c))}, `)}${ev.plainNote}.`;
    });

    const vanhan = cardSections(`Vận Trình Hiện Tại, Chu Kỳ 12 Giai Đoạn & Năm ${R.nx || ''}`, [
      {
        h: '1) Cục Diện Giai Đoạn 10 Năm & Nhịp Năm Xem',
        p: [dhProseLead, dhDetailLine, vhProse2, vhStarTechRow]
      },
      {
        h: '2) Toàn Cảnh 12 Giai Đoạn 10 Năm Cuộc Đời',
        ul: dvItems
      }
    ], `Thời vận chỉ là thời tiết làm hạt giống bản thân nảy mầm: năm thuận khí thì đẩy mạnh kế hoạch mở rộng, năm nhiều áp lực xung khắc thì giữ gốc và rà soát tài chính.`);

    // ------------------------------------------------------------------
    // 9. NHÀ ĐẤT & BẤT ĐỘNG SẢN
    // ------------------------------------------------------------------
    const tpD = tptcStars(R, D.idx);
    const hcD = evalHangChi(R, D.idx);
    const satD = satIn(D);
    const catD = catIn(D);
    const dienMx = evalDienMatrix(R, D, P, Hu, Tu, Pd, Q);
    const dienVsTt = brightScore(R, D) >= brightScore(R, Tt)
      ? `<b>An cư vs Mặt bằng kinh doanh:</b> ${starRef(`Điền Trạch (${esc(D.chi)}) vững hơn Tật Ách (${esc(Tt.chi)}), nên `)}Nên ưu tiên giữ nhà ở ổn định làm gốc trước khi mở rộng mặt bằng kinh doanh.`
      : `<b>An cư vs Mặt bằng kinh doanh:</b> ${starRef(`Tật Ách (${esc(Tt.chi)}) sáng lực hơn Điền Trạch (${esc(D.chi)}), `)}Thuận đầu tư nơi làm việc hoặc mặt bằng kinh doanh tạo dòng tiền trước rồi nâng cấp nhà ở sau.`;
    const locNienCell = R.nienTH && R.nienTH[0] ? R.cells.find(x => hasStar(x, R.nienTH[0])) : null;
    const kyNienCell = R.nienTH && R.nienTH[3] ? R.cells.find(x => hasStar(x, R.nienTH[3])) : null;
    const dongTinhTxt = `<b>Bố trí không gian Động / Tĩnh:</b> Mặt tiền và sảnh đón khách hợp sự thoáng mở sinh khí${starRef(` (khí Động Lộc/Quyền${locNienCell ? ` — phương ${locNienCell.chi} có Niên Lộc` : ''})`)}; khu nghỉ ngơi và phòng làm việc hợp sự yên tĩnh${starRef(` (khí Tĩnh Khoa/Kỵ${kyNienCell ? ` — phương ${kyNienCell.chi} có Niên Kỵ` : ''})`)}.`;
    const chiDienRole = ['Dần', 'Thân', 'Tỵ', 'Hợi'].indexOf(D.chi) >= 0
      ? `${starRef(`Đóng <b>Tứ Sinh (${esc(D.chi)})</b> nên `)}Nhà đất hay gắn với giao thông mở, luân chuyển hoặc gần ngã rẽ năng động.`
      : (['Thìn', 'Tuất', 'Sửu', 'Mùi'].indexOf(D.chi) >= 0
        ? `${starRef(`Đóng <b>Tứ Mộ (${esc(D.chi)})</b> nên `)}Hợp tích sản đất đai giữ lâu dài, quy mô rộng và kín đáo.`
        : `${starRef(`Đóng <b>Tứ Chính (${esc(D.chi)})</b> nên `)}Vị trí ngay ngắn, rõ hướng, thuận ổn định sinh hoạt.`);

    const dientrach = cardSections(`Nhà Đất, Dáng Nhà & Chiến Lược Bất Động Sản Của ${who}`, [
      {
        h: '1) Dáng Nhà, Độ Bền Tài Sản & Sự Nâng Đỡ Gia Đạo',
        p: [
          `${starRef(`Cung <b>Điền Trạch (${esc(D.can)} ${esc(D.chi)})</b>: ${esc(brightDesc(R, D))}, `)}${plainOnly('Nhà đất mang nhịp ')}${evalTrangSinh(D)}.${getBacSiAt(D)} Dáng nhà gắn với ${emD.stars.slice(0, 2).map(s => DIEN_SHAPE[s] || DIEN_HOUSE[s] || '').filter(Boolean).join('; ') || 'sự linh hoạt theo công việc'}. ${starRef(`Tam Phương nối <b>Tử (${esc(Tu.chi)})</b> – <b>Huynh (${esc(Hu.chi)})</b> – <b>Tật (${esc(Tt.chi)})</b> (${hcD.name}).`)}${plainOnly(`Độ bền nhà cửa gắn với nếp gia đình (${hcD.desc}).`)}`,
          `${chiDienRole} ${starRef(`Cung kẹp <b>Phúc (${esc(Pd.chi)})</b>–<b>Quan (${esc(Q.chi)})</b> phản ánh `)}${plainOnly('Phúc ấm gia tộc và thu nhập nghề quyết định ')}sức nuôi điền sản. ${dienMx.ttDien} ${evalGiap(R, D.idx)} ${evalNhiHop(R, D.idx, 'liên đới giữ đất')}`
        ]
      },
      {
        h: '2) Không Gian Nhà Ở & Chiến Lược Phân Khúc BĐS',
        p: [`${dienMx.fengshui6} ${dongTinhTxt}`, dienVsTt],
        ul: [
          `<b>Phân khúc BĐS nên ưu tiên:</b> ${dienMx.shouldBuy.join(' ')}`,
          `<b>Điểm cần tránh khi giao dịch:</b> ${dienMx.avoid.length ? dienMx.avoid.join(' ') : 'Kiểm tra chuẩn quy hoạch và tách bạch vốn vay dài hạn.'}`,
          `<b>Tài nguyên điền sản &amp; Xu hướng:</b> ${dienMx.isPhanViKy ? `Đạt <b>Phản Vi Kỳ Cách</b>${starRef(` (Tam Không đắc Song Lộc${dienMx.dienSongLoc && dienMx.dienSongLoc.mode === 'nhi_hop' ? ` qua Nhị Hợp ${esc(dienMx.dienSongLoc.nhCung)}` : ''} + Hóa Khoa chế sát)`)}, tuy khởi đầu vất vả nhưng kết quả có lợi.` : (catD.length >= satD.length ? `Có yếu tố nâng đỡ tích sản (${describeStarsDual(catD, 2, 'nền ổn định')}).` : `Có áp lực cần giữ thanh khoản dự phòng (${describeStarsDual(satD, 2)}).`)} ${starRef(`Sao điền sản Tam Phương: ${['Thái Âm', 'Thiên Phủ', 'Vũ Khúc', 'Lộc Tồn', 'Hóa Lộc'].filter(s => tpD.indexOf(s) >= 0).join(', ') || 'tích lũy từng bước'}. `)}${evalNienHoaTptc(R, D)}`
        ]
      }
    ], `Giữ nhà đất ổn định là giữ gốc tài sản; giao dịch bất động sản lớn nên chọn đúng phân khúc phù hợp vào năm tài chính sáng và tránh thời điểm nhiều áp lực.`);

    // ------------------------------------------------------------------
    // 10. CẢI VẬN & ỨNG DỤNG THỰC CHIẾN
    // ------------------------------------------------------------------
    const corePalaces = [M, Tb, Q, D, Pd, Pt];
    const ranked = corePalaces.slice().sort((a, b) => (brightScore(R, b) + catIn(b).length * 0.4 - satIn(b).length * 0.4) - (brightScore(R, a) + catIn(a).length * 0.4 - satIn(a).length * 0.4));
    const bestPal = ranked[0];
    const secondPal = ranked[1];
    const focusPal = ranked[ranked.length - 1];
    const hasActiveTK = tptcStars(R, Tb.idx).some(s => ['Địa Không', 'Địa Kiếp'].indexOf(s) >= 0) && (tptcStars(R, Tb.idx).indexOf('Hóa Lộc') >= 0 || tptcStars(R, Tb.idx).indexOf('Hóa Quyền') >= 0);

    const caivan = cardSections(`Cải Vận Thực Chiến, An Vui Tự Chủ & Lộ Trình 3 Tầng Cho ${who}`, [
      {
        h: '1) Nguyên Lý “Mệnh Do Tâm Tạo” & Ba Trụ Tự Chủ',
        p: [
          `Tinh thần cốt lõi là <b>“An vui và làm chủ vận trình”</b> — không sợ mê tín, không ỷ số mệnh. Ba trụ tự chủ gồm: <b>Thể lực &amp; Bản lĩnh</b>${starRef(' (Mệnh–Tinh)')}, <b>Nghề vững &amp; Kỷ luật tiền</b>${starRef(' (Tài–Khí)')}, và <b>Sống văn minh, giữ chữ tín</b>${starRef(' (Quan–Thần)')}.`,
          `Hai mũi nhọn sáng nhất là <b>${esc(CUNG_PLAIN_LIFE[bestPal.cungKey] || bestPal.cungKey)}</b>${starRef(` (${esc(bestPal.cungKey)} · ${esc(brightDesc(R, bestPal))})`)} và <b>${esc(CUNG_PLAIN_LIFE[secondPal.cungKey] || secondPal.cungKey)}</b>${starRef(` (${esc(secondPal.cungKey)} · ${esc(brightDesc(R, secondPal))})`)}: dồn 70% nguồn lực vào đây theo ${careerSys.sysDual}. Điểm cần gia cố là <b>${esc(CUNG_PLAIN_LIFE[focusPal.cungKey] || focusPal.cungKey)}</b>${starRef(` (${esc(focusPal.cungKey)}${satIn(focusPal).length ? ` · ${satIn(focusPal).slice(0, 2).join(', ')}` : ''})`)}: ${focusActionAdvice(R, focusPal)}.`
        ]
      },
      {
        h: '2) Kỷ Luật Thực Chiến & Lộ Trình 3 Tầng (Năm – 10 Năm – Hậu Vận)',
        ul: [
          `<b>Khóa rò rỉ quan hệ tiền bạc${starRef(' (Nô – Huynh)')}:</b> ${satIn(N).length || satIn(Hu).length ? `Do có tín hiệu rắc rối (${describeStarsDual(satIn(N).concat(satIn(Hu)), 2)}) nên mọi giao dịch phải lập văn bản, cấm bảo lãnh vay hộ.` : 'Giữ ranh giới tài chính rõ ràng khi hợp tác để giữ hòa khí.'}`,
          `<b>Kỷ luật 3 kho:</b> Duy trì quỹ dự phòng 6–12 tháng${starRef(' (Huynh Đệ)')}; ${hasActiveTK ? 'dùng đòn bẩy có kiểm soát vào năm thuận và chốt lãi về tài sản cố định.' : 'tích lũy đều, tránh vay quá 30% vốn.'}`,
          `<b>Điều hòa thể lực &amp; tâm trí:</b> Chăm sóc <b>${CHI_ORGAN[Tt.chi] || 'cơ địa'}</b> – <b>${CAN_LAYER[Tt.can] || 'thể lực'}</b>; phát huy cốt cách ${starRef(`${hcM.name} (`)}${hcM.desc.split(',')[0]}${starRef(`) và Nhị Hợp ${esc(nhiHopCell(R, M.idx).cungKey)}`)}. Giảm tải việc khi căng thẳng.`,
          `<b>Ghép cặp cộng sự:</b> ${careerSys.sysName.indexOf('Sát Phá Tham') >= 0 ? `${starRef('Nhóm Sát Phá Tham: ')}Xông pha thực chiến nên ghép cộng sự giỏi phân tích, hậu cần.` : (careerSys.sysName.indexOf('Cơ Nguyệt') >= 0 ? `${starRef('Nhóm Cơ Nguyệt Đồng Lương: ')}Giỏi tham mưu, nên ghép người quyết đoán thực thi.` : 'Điều phối hệ thống, chọn đối tác minh bạch văn bản.')}`,
          `<b>Lộ trình 3 tầng:</b> Ngắn hạn năm <b>${esc(R.nx || '')}</b> bám <b>${esc(CUNG_PLAIN_LIFE[tieuHanCell.cungKey] || tieuHanCell.cungKey)}</b>${starRef(` (Tiểu Hạn ${esc(tieuHanCell.cungKey)}, Lưu niên ${esc(lyCell.cungKey)})`)}; Trung hạn <b>${curDh ? `${curDhStart}–${curDhStart + 9}t` : 'hiện tại'}</b>${starRef(curDh ? ` (ĐV ${esc(curDh.cungKey)})` : '')}; Dài hạn lấy <b>${esc(CUNG_PLAIN_LIFE[Th.cungKey] || Th.cungKey)}</b>${starRef(` (Thân ${esc(Th.cungKey)},`)} từ ${thanAge}t${starRef(')')} làm trục hậu vận.`
        ]
      }
    ], `Lấy thế mạnh về ${esc(CUNG_PLAIN_LIFE[bestPal.cungKey] || bestPal.cungKey)}${starRef(` (${esc(bestPal.cungKey)})`)} làm bàn đạp, khóa chặt điểm yếu ở ${esc(CUNG_PLAIN_LIFE[focusPal.cungKey] || focusPal.cungKey)}${starRef(` (${esc(focusPal.cungKey)})`)} và giữ tâm an vui đi đúng nhịp thời vận là cách cải vận thực tế nhất.`);

    return {
      title: 'Nam Phái Mới (Nam Phái · Bửu Đình · Tử Vi Hiện Đại)',
      subtitle: `${who} · Mệnh ${M.chi} · Thân ${R.thanCung || Th.cungKey} · ${R.cucTen || ''}`,
      tabs: NPM_TABS,
      modules: { tinhcach, taichinh, congviec, tinhcam, benhtat, khac, tongquan, vanhan, dientrach, caivan }
    };
  }

  let npmStylesInjected = false;
  function injectNpmStyles() {
    if (npmStylesInjected || typeof document === 'undefined') return;
    npmStylesInjected = true;
    const st = document.createElement('style');
    st.id = 'vqv-npm-css';
    st.textContent = `
      .npm-wrap{width:100%;box-sizing:border-box;font-family:inherit;color:#111;overflow-wrap:anywhere}
      .npm-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;padding:10px 12px;background:#FFF8E7;border:1px solid #E5B84D;border-radius:8px 8px 0 0;border-bottom:2px solid #C9922E}
      .npm-title{font-weight:800;font-size:15.5px;color:#7a4f01}
      .npm-sub{font-size:12.5px;color:#4b5563;font-weight:600}
      .npm-tabs{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:10px;background:#fff;border:1px solid #E5B84D;border-top:0}
      @media(min-width:720px){.npm-tabs{grid-template-columns:repeat(5,1fr)}}
      .npm-tab{min-height:42px;padding:8px 12px;font:700 13.5px/1.3 inherit;border:1.5px solid #D9C382;border-radius:9px;background:#FFF8E7;color:#064E3B;cursor:pointer;text-align:center;display:inline-flex;align-items:center;justify-content:center;transition:all .15s}
      .npm-tab:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B}
      .npm-tab.active{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);color:#FEF3C7;border-color:#C9922E;font-weight:700}
      .npm-body{background:#fff;border:1px solid #E5B84D;border-top:0;border-radius:0 0 8px 8px;padding:12px}
      .npm-card{border-left:4px solid #C9922E;background:#FFFDF7;padding:12px 14px;border-radius:0 8px 8px 0;margin-bottom:10px;overflow-wrap:anywhere}
      .npm-ct{font-weight:800;font-size:15.5px;color:#0F172A;margin-bottom:8px;line-height:1.45}
      .npm-subh{font-weight:800;font-size:14px;color:#854d0e;margin:12px 0 6px;padding-bottom:3px;border-bottom:1px dashed #E5B84D;line-height:1.4}
      .npm-prose{margin:0 0 10px;line-height:1.75;font-size:15px;color:#111;text-align:justify;overflow-wrap:anywhere}
      @media(max-width:700px){.npm-prose{text-align:left}}
      .npm-ul{margin:6px 0 8px;padding-left:20px;line-height:1.7;font-size:14.5px}
      .npm-ul li{margin-bottom:6px}
      .npm-kl{margin-top:10px;padding:9px 12px;background:#eff6ff;border:1px solid #bfdbfe;border-left:4px solid #1565C0;border-radius:6px;color:#1e40af;font-size:14.5px;line-height:1.6}
      body.vqv-dark .npm-head,body.dark-mode .npm-head,html.vqv-dark .npm-head,html.dark .npm-head{background:#1E293B;border-color:#475569;color:#fef3c7}
      body.vqv-dark .npm-title,body.dark-mode .npm-title,html.vqv-dark .npm-title,html.dark .npm-title{color:#FDE68A}
      body.vqv-dark .npm-sub,body.dark-mode .npm-sub,html.vqv-dark .npm-sub,html.dark .npm-sub{color:#CBD5E1}
      body.vqv-dark .npm-tabs,body.vqv-dark .npm-body,body.dark-mode .npm-tabs,body.dark-mode .npm-body,html.vqv-dark .npm-tabs,html.vqv-dark .npm-body,html.dark .npm-tabs,html.dark .npm-body{background:#0F172A;border-color:#334155;color:#E2E8F0}
      body.vqv-dark .npm-tab,body.dark-mode .npm-tab,html.vqv-dark .npm-tab,html.dark .npm-tab{background:#FFF8E7;border-color:#D9C382;color:#064E3B}
      body.vqv-dark .npm-tab:hover,body.dark-mode .npm-tab:hover,html.vqv-dark .npm-tab:hover,html.dark .npm-tab:hover{background:#FEF3C7;border-color:#C9922E;color:#064E3B}
      body.vqv-dark .npm-tab.active,body.dark-mode .npm-tab.active,html.vqv-dark .npm-tab.active,html.dark .npm-tab.active{background:linear-gradient(135deg,#064E3B 0%,#0A5C46 100%);border-color:#C9922E;color:#FEF3C7}
      body.vqv-dark .npm-card,body.dark-mode .npm-card,html.vqv-dark .npm-card,html.dark .npm-card{background:#1E293B;border-left-color:#F59E0B;color:#E2E8F0}
      body.vqv-dark .npm-ct,body.dark-mode .npm-ct,html.vqv-dark .npm-ct,html.dark .npm-ct{color:#F8FAFC}
      body.vqv-dark .npm-subh,body.dark-mode .npm-subh,html.vqv-dark .npm-subh,html.dark .npm-subh{color:#FCD34D;border-bottom-color:#475569}
      body.vqv-dark .npm-prose,body.dark-mode .npm-prose,html.vqv-dark .npm-prose,html.dark .npm-prose{color:#E2E8F0}
      body.vqv-dark .npm-kl,body.dark-mode .npm-kl,html.vqv-dark .npm-kl,html.dark .npm-kl{background:#0F2942;border-color:#1E4D7A;border-left-color:#60A5FA;color:#7DD3FC}
    `;
    document.head.appendChild(st);
  }

  function renderPanel(container, R, opts) {
    if (!container) return;
    const data = buildModules(R || (typeof window !== 'undefined' ? window.TV_R : null));
    if (!data) {
      container.innerHTML = '<div class="npm-body">Đang chờ dữ liệu lá số để tổng hợp Nam Phái Mới…</div>';
      return;
    }
    injectNpmStyles();
    let activeKey = (opts && opts.activeTab && data.modules[opts.activeTab]) ? opts.activeTab : NPM_TABS[0][0];

    function paint() {
      const tabsHtml = NPM_TABS.map(t => `<button type="button" class="npm-tab${t[0] === activeKey ? ' active' : ''}" data-npm-tab="${t[0]}" title="${esc(t[2])}">${t[1]}</button>`).join('');
      container.innerHTML = `<div class="npm-wrap"><div class="npm-head"><span class="npm-title">🏛️ ${esc(data.title)}</span><span class="npm-sub">${esc(data.subtitle)}</span></div><div class="npm-tabs">${tabsHtml}</div><div class="npm-body">${data.modules[activeKey] || ''}</div></div>`;
      container.querySelectorAll('[data-npm-tab]').forEach(btn => {
        btn.addEventListener('click', function () {
          activeKey = this.getAttribute('data-npm-tab');
          paint();
        });
      });
      if (typeof window !== 'undefined' && window.VQV && typeof window.VQV.applyViewerName === 'function') {
        window.VQV.applyViewerName(container);
      }
    }
    paint();
  }

  function getPlainText(R) {
    const data = buildModules(R || (typeof window !== 'undefined' ? window.TV_R : null));
    if (!data) return '';
    return NPM_TABS.map(t => {
      const raw = String(data.modules[t[0]] || '')
        .replace(/<\/(li|p|div)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/[ \t]+/g, ' ').replace(/\n\s+/g, '\n').trim();
      return `=== ${t[1]} ===\n${raw}`;
    }).join('\n\n');
  }

  if (typeof window !== 'undefined') {
    window.__VQV_NAM_PHAI_MOI = {
      TABS: NPM_TABS,
      buildModules,
      renderPanel,
      getPlainText
    };
  }
})();
